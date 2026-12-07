#!/usr/bin/env python3
"""check_spacing.py 의 판정 여섯을 고정 글자로 시험한다.  python3 scripts/test_check_spacing.py"""
import contextlib
import io
import json
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import check_spacing as cs  # noqa: E402

ROLES = cs.role_decl_pattern(cs.role_names())


def scan(name: str, text: str, density: str | None = None) -> dict[str, int]:
    out: list[dict] = []
    path = Path("/tmp/fixture") / name
    if name.endswith(".html"):
        cs.check_html_density(path, text, out)
    cs.scan_file(path, text, ROLES, density, out)
    return cs.counts(out)


class CheckSpacing(unittest.TestCase):
    def test_density_attr(self):
        self.assertEqual(scan("a.html", "<html lang=ko><body></body></html>")["밀도 속성"], 1)
        self.assertEqual(scan("a.html", '<html data-density="dense">')["밀도 속성"], 1)
        self.assertEqual(scan("a.html", '<html lang="ko" data-density="compact">')["밀도 속성"], 0)

    def test_raw_px(self):
        self.assertEqual(scan("a.css", ".a { padding: 35px 0; }")["원시 간격"], 1)
        for ok in (".a { margin: -1px; }", ".a { gap: 0; }", ".a { padding-left: 44px; }", ".a { width: 35px; }"):
            self.assertEqual(scan("a.css", ok)["원시 간격"], 0, ok)
        self.assertEqual(scan("a.html", '<div style="gap: 20px">')["원시 간격"], 1)

    def test_skipped_role(self):
        self.assertEqual(scan("a.css", ".a { gap: var(--space-24); }")["역할 건너뛰기"], 1)
        self.assertEqual(scan("a.css", ".a { gap: var(--space-12); }")["역할 건너뛰기"], 0)
        self.assertEqual(scan("a.css", ".a { gap: var(--space-24); } /* spacing: 사진 격자 */")["역할 건너뛰기"], 0)
        self.assertEqual(scan("a.css", ".a { gap: var(--gap-section); }")["역할 건너뛰기"], 0)

    def test_numeric_variant(self):
        self.assertEqual(scan("a.html", '<div class="ui-stack ui-stack--24"><div class="ui-grid ui-grid--gap-16">')["숫자 변형"], 2)
        self.assertEqual(scan("a.html", '<div class="ui-stack--12 ui-grid--gap-8 ui-cluster--16">')["숫자 변형"], 0)
        self.assertEqual(scan("a.js", 'el.innerHTML = `<div class="ui-stack ui-stack--32">`')["숫자 변형"], 1)

    def test_role_override(self):
        self.assertEqual(scan("a.css", "main { --page-gutter: 24px; --gap-section: 8px; --heading-page-size: 30px; }")["역할 토큰 덮기"], 3)
        self.assertEqual(scan("a.css", ".a { --page-bottom: var(--space-64); padding: var(--page-gutter); }")["역할 토큰 덮기"], 0)
        self.assertEqual(scan("a.js", 'el.style.setProperty("--content-max", "900px")')["역할 토큰 덮기"], 1)
        self.assertEqual(scan("a.html", '<main style="--measure: 600px">')["역할 토큰 덮기"], 1)

    def test_legacy_page_bottom(self):
        # 옛 이름 --page-bottom 선언은 「옛 쪽 여백」 경고다. 읽기만 하는 자리(var(--page-bottom))는 세지 않는다
        self.assertEqual(scan("a.css", ".app-main { --page-bottom: var(--space-64); padding-bottom: var(--page-bottom); }")["옛 쪽 여백"], 1)
        self.assertEqual(scan("a.js", 'el.style.setProperty("--page-bottom", "64px")')["옛 쪽 여백"], 1)
        self.assertEqual(scan("a.css", ".a { margin-bottom: calc(-1 * var(--page-bottom, 0px)); --page-pad-bottom-x: 1; }")["옛 쪽 여백"], 0)
        # 샘플을 쪽 틀로 옮긴 뒤로는 샘플에서 실패다
        self.assertIn("옛 쪽 여백", cs.FAIL_IN_SAMPLES)

    def test_small_variant(self):
        html = '<button class="ui-btn ui-btn--sm"><table class="ui-table ui-table--compact">'
        self.assertEqual(scan("a.html", html, "compact")["작은 변형"], 2)
        self.assertEqual(scan("a.html", html, "regular")["작은 변형"], 0)

    def test_samples_fail_only_on_override(self):
        with tempfile.TemporaryDirectory() as d:
            root = Path(d)
            (root / "index.html").write_text('<html><body class="ui-stack--32"></body></html>', encoding="utf-8")
            (root / "app.css").write_text("main { --page-gutter: 8px; }", encoding="utf-8")
            self.assertEqual(cs.main(["--root", str(root)]), 0)  # 제품 폴더는 모두 경고
        self.assertEqual(cs.main([]), 0)  # 지금 샘플은 덮기가 없다



def run(argv: list[str]) -> tuple[int, str]:
    out = io.StringIO()
    with contextlib.redirect_stdout(out), contextlib.redirect_stderr(io.StringIO()):
        code = cs.main(argv)
    return code, out.getvalue()


class ProductRoot(unittest.TestCase):
    """--root <다른 폴더>: 저장소 밖 임시 폴더의 HTML·CSS 를 읽는다. 시작하기 「내 코드가 규칙을 지키나」가 안내하는 쓰임"""

    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        root = Path(self.tmp.name) / "my-app"
        (root / "styles").mkdir(parents=True)
        (root / "index.html").write_text(
            '<html lang="ko" data-density="compact"><body class="ui-root">'
            '<div class="ui-stack ui-stack--24"><button class="ui-btn ui-btn--sm">저장</button></div>'
            '<div style="gap: 20px"></div></body></html>', encoding="utf-8")
        (root / "about.html").write_text("<html lang=ko><body></body></html>", encoding="utf-8")
        (root / "styles" / "app.css").write_text(
            "@layer product {\n  .app-card { padding: 35px; }\n  .app-hero { gap: var(--space-32); }\n"
            "  main { --page-gutter: 8px; --page-bottom: 4px; }\n}\n", encoding="utf-8")
        (root / "styles" / "list.scss").write_text(".app-list { margin: 12px 0; }", encoding="utf-8")
        (root / "Card.tsx").write_text('export const Card = () => <div className="ui-grid ui-grid--gap-16" />;', encoding="utf-8")
        # 보지 않는 것: 바깥 라이브러리 · 빌드 결과 · 복사해 온 Armatura 묶음(역할 토큰을 선언한다)
        for skip in ("node_modules/pkg", "dist", "vendor/armatura"):
            (root / skip).mkdir(parents=True)
            (root / skip / "x.css").write_text(".a { padding: 35px; --page-gutter: 1px; }", encoding="utf-8")
        (root / "styles" / "armatura.css").write_text(":root { --page-gutter: 32px; }", encoding="utf-8")
        (root / "styles" / "kit.css").write_text("/* Armatura @abc1234 */\n:root { --gap-section: 32px; }", encoding="utf-8")
        self.root = root

    def tearDown(self):
        self.tmp.cleanup()

    def test_counts_in_other_folder(self):
        code, out = run(["--root", str(self.root), "--json"])
        self.assertEqual(code, 0)  # 제품 폴더는 모두 경고
        counts = json.loads(out)["my-app"]
        self.assertEqual(counts, {
            "밀도 속성": 1,      # about.html
            "원시 간격": 3,      # app.css 35px · list.scss 12px · index.html style 20px
            "역할 건너뛰기": 1,  # --space-32
            "숫자 변형": 2,      # ui-stack--24 · Card.tsx ui-grid--gap-16
            "역할 토큰 덮기": 1, # --page-gutter
            "작은 변형": 1,      # compact 사이트의 ui-btn--sm
            "옛 쪽 여백": 1,     # --page-bottom
        })

    def test_paths_are_relative_to_root(self):
        _, out = run(["--root", str(self.root), "--verbose"])
        self.assertIn("경고 원시 간격: styles/app.css:2", out)
        self.assertIn("경고 밀도 속성: about.html:1", out)
        for skipped in ("node_modules", "dist/", "vendor/", "armatura.css", "kit.css"):
            self.assertNotIn(skipped, out)

    def test_strict_fails_on_warnings(self):
        code, out = run(["--root", str(self.root), "--strict"])
        self.assertEqual(code, 1)
        self.assertIn("실패 10 · 경고 0", out)
        clean = Path(self.tmp.name) / "clean"
        clean.mkdir()
        (clean / "index.html").write_text('<html data-density="regular"><body class="ui-root"></body></html>', encoding="utf-8")
        (clean / "app.css").write_text(".app-x { gap: var(--gap-block); padding: var(--space-12); }", encoding="utf-8")
        self.assertEqual(run(["--root", str(clean), "--strict"])[0], 0)

    def test_missing_root(self):
        self.assertEqual(run(["--root", str(Path(self.tmp.name) / "없는 폴더")])[0], 2)

    def test_check_notes_cover_every_check(self):
        notes = cs.check_notes()
        self.assertEqual(set(notes), set(cs.CHECKS))
        self.assertTrue(all(notes.values()))


if __name__ == "__main__":
    unittest.main()
