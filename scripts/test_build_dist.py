"""build_dist.py 시험: python3 scripts/test_build_dist.py (임시 폴더에만 쓴다. 저장소 dist/ 는 건드리지 않는다)."""
import hashlib
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import build_bundle as bb  # noqa: E402
import build_dist as bd  # noqa: E402
import check_vars as cv  # noqa: E402


def run(*args):
    return subprocess.run([sys.executable, str(HERE / "build_dist.py"), *args], capture_output=True, text=True, check=True)


def dist_fingerprint():
    return {str(p.relative_to(bd.DIST)): hashlib.sha256(p.read_bytes()).hexdigest() for p in sorted(bd.DIST.rglob("*")) if p.is_file()} if bd.DIST.exists() else None


def tree(folder):
    """폴더 아래 파일 전부 → {상대 경로: 바이트}"""
    return {str(p.relative_to(folder)): p.read_bytes() for p in sorted(Path(folder).rglob("*")) if p.is_file()}


class PickTest(unittest.TestCase):
    def pick(self, names):
        with tempfile.TemporaryDirectory() as d:
            run("--pick", names, "-o", d)
            return (Path(d) / "USED.md").read_text(), (Path(d) / "armatura.css").read_text(), (Path(d) / "armatura.js").read_text()

    def test_switch_keeps_every_file_that_defines_it(self):
        used, css, _ = self.pick("Switch")
        for f in ("switch.css", "check.css"):  # check.css 는 .cherrie-switch input 의 숨김 규칙을 가진다
            self.assertIn(f"/* ── {f} ── */", css)

    def test_toast_keeps_js_api_and_attribute_trigger(self):
        _, css, js = self.pick("Toast")
        self.assertIn("/* ── toast.js ── */", js)
        self.assertIn("Cherrie.toast =", js)
        self.assertIn("/* ── toast.css ── */", css)

    def test_script_api_call_pulls_its_js(self):
        # TemplateError 의 미리보기는 <script> 에서 Cherrie.toast.show 만 부른다
        _, _, js = self.pick("TemplateError")
        self.assertIn("/* ── toast.js ── */", js)

    def test_context_selector_is_not_ownership(self):
        # chat.css 의 `.cherrie-chat__actions .cherrie-btn` 처럼 다른 부품 안에서 단추를 꾸미는 규칙은 Button 의 의존이 아니다.
        # 고치기 전에는 Button 의 css 가 27개 파일이었다. spinner.css 는 미리보기의 불러오는 단추(.cherrie-spinner)가 쓴다.
        css = set(bd.manifest()["Button"]["css"])
        self.assertEqual(css - set(bd.ALWAYS_CSS), {"button.css", "spinner.css"})

    def test_has_other_block_is_context_but_not_is_ownership(self):
        # :has(다른 부품) 은 그 부품을 담았을 때만 꾸미는 문맥이고, :not(다른 부품) 은 주어 자체를 꾸미는 소유다
        own, ctx = bd.subject_classes("body.cherrie-root:has(> .cherrie-page, > .cherrie-page-shell) { display: flex; }")
        self.assertNotIn("cherrie-root", own)
        self.assertIn("cherrie-root", ctx)
        own, _ = bd.subject_classes(".cherrie-x:not(.cherrie-y) { color: red; } .cherrie-z:not(:has(> .cherrie-y)) { color: red; }")
        self.assertEqual(own, {"cherrie-x", "cherrie-z"})
        own, _ = bd.subject_classes(".cherrie-page:has(> .cherrie-page__aside) { gap: 0; }")
        self.assertEqual(own, {"cherrie-page"})

    def test_preview_demo_controls_are_not_dependencies(self):
        # OverflowList 미리보기의 「목록 너비」 막대는 cherrie-slider 지만 <!-- pv-demo --> 안의 시연용이다. 부품 의존이 아니다
        need = bd.manifest()["OverflowList"]
        self.assertNotIn("slider.css", need["css"])
        self.assertNotIn("slider.js", need["js"])

    def test_every_used_class_and_api_has_its_definition(self):
        cidx, aidx = bd.css_index(), bd.api_index()
        man = bd.manifest()
        for comp, need in man.items():
            text = bd.preview_text(comp)
            for c in set(bd.CLASS_USE.findall(text)):
                if c in cidx:
                    self.assertTrue(cidx[c] & set(need["css"]), f"{comp}: .{c} 정의 파일 {sorted(cidx[c])} 중 하나도 없음")
            for a in set(bd.API_USE.findall(text)):
                if a in aidx:
                    self.assertTrue(aidx[a] & set(need["js"]), f"{comp}: Armatura.{a} 정의 파일 {sorted(aidx[a])} 중 하나도 없음")


class VarCheckTest(unittest.TestCase):
    def test_finds_var_without_declaration_or_fallback(self):
        css = ":root { --a: 1px; } .x { gap: var(--a); margin: var(--b); padding: var(--c, 4px); } /* var(--d) */"
        self.assertEqual(cv.undefined_vars(css), ["--b"])

    def test_script_set_names_count_as_declared(self):
        self.assertEqual(cv.undefined_vars(".x { left: var(--_x); }", {"--_x"}), [])

    def test_role_name_declared_only_in_another_rule(self):
        # 역할 이름을 한 부품 선택자 안에서만 선언하고 다른 선택자에서 폴백 없이 읽으면 걸린다
        css = ".a { --role-x: 4px; } .b { gap: var(--role-x); }"
        self.assertEqual(cv.undefined_vars(css), [])
        self.assertEqual(cv.local_only_vars(css), [("--role-x", ".b")])

    def test_role_name_global_or_same_rule_is_fine(self):
        css = (":root { --g: 1px; } [data-density=\"compact\"] { --d: 2px; } .t { --t: 3px; bottom: var(--t); } "
               "@media (max-width: 639.98px) { .t { --t: 4px; } .u { gap: var(--g) var(--d); } } .v { left: var(--_local); }")
        self.assertEqual(cv.local_only_vars(css), [])

    def test_only_set_property_names_count_as_script_vars(self):
        names = cv.script_vars()
        self.assertIn("--_y", names)  # bottom-sheet.js 의 setProperty
        self.assertNotIn("--cherrie-border-subtle", names)  # copy-button.js 주석 속 예시 글은 세지 않는다

    def test_check_exits_on_missing(self):
        with self.assertRaises(SystemExit):
            cv.check(".x { gap: var(--not-a-token-anywhere); }", "시험")

    def test_every_pick_declares_what_it_reads(self):
        # 부품마다 최소 묶음(tokens.css + 고른 CSS)에서 폴백 없는 var() 가 모두 선언돼 있다
        extra = cv.script_vars()
        for comp, need in bd.manifest().items():
            css, _ = bd.pack(need["css"], need["js"], need["icons"])
            self.assertEqual(cv.undefined_vars(css, extra), [], comp)


class FreshTest(unittest.TestCase):
    """커밋된 묶음이 src 와 같은지 본다. 어긋나면 build_bundle.py · build_dist.py 를 다시 돌려 함께 커밋한다."""

    def test_bundle_css_matches_src(self):
        self.assertEqual((bb.OUT / "bundle.css").read_text(), bb.css_text(), "components/bundle.css 가 src/css 와 다르다")

    def test_dist_matches_fresh_build(self):
        with tempfile.TemporaryDirectory() as d:
            run("-o", d)
            # AGENTS.armatura.md 는 USING.md·docs/ 에서 만든다. 원천만 고치고 다시 만들지 않으면 여기서 걸린다
            for name in ("armatura.css", "armatura.js", "armatura.min.css", "armatura.min.js", "components.json", "parts.json", "AGENTS.armatura.md"):
                self.assertEqual((bd.DIST / name).read_bytes(), (Path(d) / name).read_bytes(), f"dist/{name} 가 새로 묶은 결과와 다르다")
            # 부품별 압축 파일: 지운 원천의 파일이 남거나 새 원천의 파일이 빠지지 않았는지 목록째 견준다
            self.assertEqual(tree(bd.DIST / "parts"), tree(Path(d) / "parts"), "dist/parts/ 가 새로 만든 결과와 다르다")


class OutTest(unittest.TestCase):
    def test_full_build_respects_out(self):
        before = dist_fingerprint()
        with tempfile.TemporaryDirectory() as d:
            run("-o", d)
            self.assertEqual({p.name for p in Path(d).iterdir()}, {"armatura.css", "armatura.js", "armatura.min.css", "armatura.min.js", "components.json", "parts.json", "parts.txt", "parts", "AGENTS.armatura.md"})
        self.assertEqual(before, dist_fingerprint(), "저장소 dist/ 가 바뀌었다")


class HeadlessDrawTest(unittest.TestCase):
    """그리기 스크립트(헤드리스 코어용)와 그것이 대신할 옛 스크립트는 한 묶음에 함께 싣지 않는다(공개 API 가 덮인다)"""

    def test_no_bundle_ships_both(self):
        import js_sources as js
        shipped = {p.name for p in js.shipped_js()}
        for draw, old in js.HEADLESS_DRAW.items():
            self.assertFalse(draw in shipped and old in shipped, f"{draw} 와 {old} 를 함께 싣는다")
        for name, c in bd.manifest().items():
            for draw, old in js.HEADLESS_DRAW.items():
                self.assertFalse(draw in c["js"] and old in c["js"], f"{name}: {draw} 와 {old} 를 함께 싣는다")
        self.assertNotIn("/* ── datatable-draw.js ── */", bb.OUT.joinpath("bundle.js").read_text())

    def test_check_exclusive_stops_on_both(self):
        import js_sources as js
        with self.assertRaises(SystemExit):
            js.check_exclusive(["datatable.js", "datatable-draw.js"], "양성 대조")
        js.check_exclusive(["datatable.js"], "하나만")


if __name__ == "__main__":
    unittest.main()
