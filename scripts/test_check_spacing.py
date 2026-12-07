#!/usr/bin/env python3
"""check_spacing.py 의 판정 여섯을 고정 글자로 시험한다.  python3 scripts/test_check_spacing.py"""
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


if __name__ == "__main__":
    unittest.main()
