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
        self.assertEqual(scan("a.css", ".a { gap: var(--cherrie-space-24); }")["역할 건너뛰기"], 1)
        self.assertEqual(scan("a.css", ".a { gap: var(--cherrie-space-12); }")["역할 건너뛰기"], 0)
        self.assertEqual(scan("a.css", ".a { gap: var(--cherrie-space-24); } /* spacing: 사진 격자 */")["역할 건너뛰기"], 0)
        self.assertEqual(scan("a.css", ".a { gap: var(--cherrie-gap-section); }")["역할 건너뛰기"], 0)

    def test_numeric_variant(self):
        self.assertEqual(scan("a.html", '<div class="cherrie-stack cherrie-stack--24"><div class="cherrie-grid cherrie-grid--gap-16">')["숫자 변형"], 2)
        self.assertEqual(scan("a.html", '<div class="cherrie-stack--12 cherrie-grid--gap-8 cherrie-cluster--16">')["숫자 변형"], 0)
        self.assertEqual(scan("a.js", 'el.innerHTML = `<div class="cherrie-stack cherrie-stack--32">`')["숫자 변형"], 1)

    def test_role_override(self):
        self.assertEqual(scan("a.css", "main { --cherrie-page-gutter: 24px; --cherrie-gap-section: 8px; --cherrie-heading-page-size: 30px; }")["역할 토큰 덮기"], 3)
        self.assertEqual(scan("a.css", ".a { --cherrie-page-bottom: var(--cherrie-space-64); padding: var(--cherrie-page-gutter); }")["역할 토큰 덮기"], 0)
        self.assertEqual(scan("a.js", 'el.style.setProperty("--cherrie-content-max", "900px")')["역할 토큰 덮기"], 1)
        self.assertEqual(scan("a.html", '<main style="--cherrie-measure: 600px">')["역할 토큰 덮기"], 1)

    def test_legacy_page_bottom(self):
        # 옛 이름 --cherrie-page-bottom 선언은 「옛 쪽 여백」 경고다. 읽기만 하는 자리(var(--cherrie-page-bottom))는 세지 않는다
        self.assertEqual(scan("a.css", ".app-main { --cherrie-page-bottom: var(--cherrie-space-64); padding-bottom: var(--cherrie-page-bottom); }")["옛 쪽 여백"], 1)
        self.assertEqual(scan("a.js", 'el.style.setProperty("--cherrie-page-bottom", "64px")')["옛 쪽 여백"], 1)
        self.assertEqual(scan("a.css", ".a { margin-bottom: calc(-1 * var(--cherrie-page-bottom, 0px)); --page-pad-bottom-x: 1; }")["옛 쪽 여백"], 0)
        # 샘플을 쪽 틀로 옮긴 뒤로는 샘플에서 실패다
        self.assertIn("옛 쪽 여백", cs.FAIL_IN_SAMPLES)

    def test_small_variant(self):
        html = '<button class="cherrie-btn cherrie-btn--sm"><table class="cherrie-table cherrie-table--compact">'
        self.assertEqual(scan("a.html", html, "compact")["작은 변형"], 2)
        self.assertEqual(scan("a.html", html, "regular")["작은 변형"], 0)

    def test_samples_fail_only_on_override(self):
        with tempfile.TemporaryDirectory() as d:
            root = Path(d)
            (root / "index.html").write_text('<html><body class="cherrie-stack--32"></body></html>', encoding="utf-8")
            (root / "app.css").write_text("main { --cherrie-page-gutter: 8px; }", encoding="utf-8")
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
            '<html lang="ko" data-density="compact"><body class="cherrie-root">'
            '<div class="cherrie-stack cherrie-stack--24"><button class="cherrie-btn cherrie-btn--sm">저장</button></div>'
            '<div style="gap: 20px"></div></body></html>', encoding="utf-8")
        (root / "about.html").write_text("<html lang=ko><body></body></html>", encoding="utf-8")
        (root / "styles" / "app.css").write_text(
            "@layer product {\n  .app-card { padding: 35px; }\n  .app-hero { gap: var(--cherrie-space-32); }\n"
            "  main { --cherrie-page-gutter: 8px; --cherrie-page-bottom: 4px; }\n}\n", encoding="utf-8")
        (root / "styles" / "list.scss").write_text(".app-list { margin: 12px 0; }", encoding="utf-8")
        (root / "Card.tsx").write_text('export const Card = () => <div className="cherrie-grid cherrie-grid--gap-16" />;', encoding="utf-8")
        # 보지 않는 것: 바깥 라이브러리 · 빌드 결과 · 복사해 온 Armatura 묶음(역할 토큰을 선언한다)
        for skip in ("node_modules/pkg", "dist", "vendor/armatura"):
            (root / skip).mkdir(parents=True)
            (root / skip / "x.css").write_text(".a { padding: 35px; --cherrie-page-gutter: 1px; }", encoding="utf-8")
        (root / "styles" / "armatura.css").write_text(":root { --cherrie-page-gutter: 32px; }", encoding="utf-8")
        (root / "styles" / "kit.css").write_text("/* Armatura @abc1234 */\n:root { --cherrie-gap-section: 32px; }", encoding="utf-8")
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
            "역할 건너뛰기": 1,  # --cherrie-space-32
            "숫자 변형": 2,      # cherrie-stack--24 · Card.tsx cherrie-grid--gap-16
            "역할 토큰 덮기": 1, # --cherrie-page-gutter
            "작은 변형": 1,      # compact 사이트의 cherrie-btn--sm
            "옛 쪽 여백": 1,     # --cherrie-page-bottom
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
        (clean / "index.html").write_text('<html data-density="regular"><body class="cherrie-root"></body></html>', encoding="utf-8")
        (clean / "app.css").write_text(".app-x { gap: var(--cherrie-gap-block); padding: var(--cherrie-space-12); }", encoding="utf-8")
        self.assertEqual(run(["--root", str(clean), "--strict"])[0], 0)

    def test_missing_root(self):
        self.assertEqual(run(["--root", str(Path(self.tmp.name) / "없는 폴더")])[0], 2)

    def test_check_notes_cover_every_check(self):
        notes = cs.check_notes()
        self.assertEqual(set(notes), set(cs.CHECKS))
        self.assertTrue(all(notes.values()))
        # 제품용 설명에는 샘플 이야기가 없다. 샘플 메모는 samples=True 일 때만 붙는다
        for text in notes.values():
            self.assertNotIn("샘플", text)
        with_samples = cs.check_notes(samples=True)
        self.assertIn("샘플 README", with_samples["숫자 변형"])
        self.assertIn("샘플에서 실패", with_samples["옛 쪽 여백"])


def write(root: Path, files: dict[str, str]) -> None:
    for name, text in files.items():
        path = root / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(text, encoding="utf-8")


class ProductFrameworks(unittest.TestCase):
    """--root 로 프레임워크 제품 폴더를 볼 때: src/lib, 복사해 온 Armatura, 스크립트의 style 객체, .scss 주석, 밀도 찾기"""

    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.base = Path(self.tmp.name)

    def tearDown(self):
        self.tmp.cleanup()

    def counts(self, root: Path, *extra: str) -> dict[str, int]:
        code, out = run(["--root", str(root), "--json", *extra])
        self.assertEqual(code, 0)
        return json.loads(out)[root.name]

    def test_src_lib_is_read_and_build_folders_are_not(self):
        # SvelteKit: 화면 부품이 src/lib 에 있고 밀도는 프로젝트 루트의 src/app.html 에 단다
        app = self.base / "a"
        write(app, {
            "package.json": "{}",
            "src/app.html": '<!doctype html><html lang="ko" data-density="compact"><body>%sveltekit.body%</body></html>',
            "src/lib/Card.svelte": '<div class="cherrie-stack cherrie-stack--24" style="padding: 20px"><button class="cherrie-btn cherrie-btn--sm">저장</button></div>\n'
                                   "<style>\n  .card { padding: 35px; }\n</style>\n",
            ".svelte-kit/output/x.css": ".a { padding: 35px; }",
            ".next/static/x.css": ".a { padding: 35px; }",
            "src/.svelte-kit/y.css": ".a { padding: 35px; }",
        })
        c = self.counts(app / "src")
        self.assertEqual((c["원시 간격"], c["숫자 변형"], c["작은 변형"]), (2, 1, 1))
        _, out = run(["--root", str(app / "src"), "--verbose"])
        self.assertIn("경고 원시 간격: lib/Card.svelte:3", out)
        self.assertIn("밀도: compact (app.html 의 <html data-density>)", out)
        self.assertNotIn(".svelte-kit", out)

    def test_armatura_copies_are_skipped_by_header_or_layer(self):
        # USING 3단계처럼 tokens.css·bundle.css 를 따로 복사하거나, 이름을 바꿔 복사한 원본 파일
        app = self.base / "b"
        assets = app / "src" / "assets"
        assets.mkdir(parents=True)
        for src, name in (("tokens.css", "tokens.css"), ("components/bundle.css", "bundle.css"), ("components/bundle.js", "bundle.js"),
                          ("dist/cherrie.css", "cherrie.min.css"), ("dist/cherrie.js", "ds.js")):
            (assets / name).write_text((cs.ROOT / src).read_text(encoding="utf-8"), encoding="utf-8")
        # 머리를 떼고 이름도 바꾼 tokens.css 는 @layer cherrie { 블록으로 알아본다
        bare = (cs.ROOT / "tokens.css").read_text(encoding="utf-8").split("\n", 1)[1]
        (assets / "theme.css").write_text("/* 우리 테마 */\n" + bare, encoding="utf-8")
        # 0.1 판(@layer armatura)을 받아 머리를 뗀 복사본도 같은 표지로 알아본다
        (assets / "theme01.css").write_text("/* 우리 테마 */\n" + bare.replace("@layer cherrie {", "@layer armatura {"), encoding="utf-8")
        # 묶음 주소(jsDelivr combine)로 받은 스크립트는 jsDelivr 머리의 원래 파일 목록으로 알아본다
        (assets / "kit.js").write_text("/**\n * Combined by jsDelivr.\n * Original files:\n * - /gh/cherrie-labs/cherrie-ui@0.1.3/dist/parts/js/00-core.min.js\n */\n"
                                       "const s={padding:'35px'};el.style.padding='13px';", encoding="utf-8")
        # 제품 CSS 는 층 순서 선언(@layer cherrie, product;)이 있어도 센다
        write(app, {"src/app.css": "@layer cherrie, product;\n@layer product {\n  .app-x { padding: 35px; }\n}\n",
                    "src/kit.css": "/* MIT */\n/* Armatura @abc1234 */\n:root { --cherrie-gap-section: 32px; }"})
        c = self.counts(app / "src", "--density", "regular")
        self.assertEqual(sum(c.values()), 1, c)
        self.assertEqual(c["원시 간격"], 1)

    def test_script_style_objects_and_css_in_js(self):
        app = self.base / "c"
        write(app, {
            "App.tsx": "type P = { padding: number; margin?: string };\n"
                       "const s = { padding: '24px', gap: 20, margin: 0 };\n"
                       'export const A = () => <div style={{ padding: 16, marginTop: "12px" }} className="cherrie-grid cherrie-grid--gap-24" />;\n'
                       "const Box = styled.div`\n  padding: 30px;\n  gap: var(--cherrie-space-24);\n`;\n"
                       "const ok = { padding: 'var(--cherrie-pad-box-block)', rowGap: 'var(--cherrie-gap-item)' };\n",
            "Comp.vue": '<template><div :style="{ padding: \'13px\' }"></div></template>\n',
            "Row.svelte": '<div style:padding="20px" style:gap="var(--cherrie-gap-item)"></div>\n',
        })
        _, out = run(["--root", str(app), "--verbose", "--density", "regular"])
        for where in ("App.tsx:2  padding: 24px", "App.tsx:2  gap: 20px", "App.tsx:3  padding: 16px", "App.tsx:3  margin-top: 12px",
                      "App.tsx:5  padding: 30px", "Comp.vue:1  padding: 13px", "Row.svelte:1  padding: 20px"):
            self.assertIn(where, out)
        c = self.counts(app, "--density", "regular")
        self.assertEqual((c["원시 간격"], c["역할 건너뛰기"], c["숫자 변형"]), (7, 1, 1), c)

    def test_scss_line_comments_are_not_read(self):
        app = self.base / "d"
        write(app, {"styles/x.scss": "// padding: 99px; 옛 값\n.a { margin: 12px; } // --cherrie-page-gutter: 1px\n"
                                     ".b { background: url(//cdn.example/a.png); padding: 7px; }\n/* 막은 값 */ .c { gap: var(--cherrie-gap-item); }\n"})
        _, out = run(["--root", str(app), "--verbose", "--density", "regular"])
        self.assertNotIn("99px", out)
        self.assertIn("styles/x.scss:2  margin: 12px", out)
        self.assertIn("styles/x.scss:3  padding: 7px", out)
        c = self.counts(app, "--density", "regular")
        self.assertEqual((c["원시 간격"], c["역할 토큰 덮기"]), (2, 0))

    def test_density_from_parent_index_or_flag(self):
        app = self.base / "e"
        write(app, {"package.json": "{}", "index.html": '<html lang="ko" data-density="compact"><body></body></html>',
                    "src/Toolbar.jsx": 'export default () => <button className="cherrie-btn cherrie-btn--sm">저장</button>;'})
        self.assertEqual(self.counts(app / "src")["작은 변형"], 1)  # Vite·CRA: index.html 이 루트에 있다
        self.assertEqual(self.counts(app / "src", "--density", "regular")["작은 변형"], 0)
        # 위로 올라가다 package.json 이 있는 폴더에서 멈춘다. 못 찾으면 한 줄 알린다
        lone = self.base / "f"
        write(lone, {"package.json": "{}", "src/Toolbar.jsx": 'export default () => <button className="cherrie-btn cherrie-btn--sm" />;'})
        write(self.base, {"index.html": '<html data-density="compact">'})
        _, out = run(["--root", str(lone / "src")])
        self.assertIn("밀도: 모른다", out)
        self.assertEqual(self.counts(lone / "src")["작은 변형"], 0)


if __name__ == "__main__":
    unittest.main()
