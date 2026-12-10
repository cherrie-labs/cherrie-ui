#!/usr/bin/env python3
"""check_media_widths.py 의 판정을 고정 글자로 시험한다.  python3 scripts/test_check_media_widths.py"""
import subprocess
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import check_media_widths as cm  # noqa: E402


def bad(text, rel="src/css/x.css"):
    return cm.violations(rel, text)


class CheckMediaWidths(unittest.TestCase):
    def test_allowed_screen_widths(self):
        for value in ("639.98", "640", "767.98", "768", "1023.98", "1024", "1279.98", "1280"):
            self.assertEqual(bad(f"@media (min-width: {value}px) {{ .a {{ gap: 0; }} }}"), [], value)

    def test_allowed_phone_widths(self):
        for value in ("479.98", "419.98", "359.98"):
            self.assertEqual(bad(f"@media (max-width: {value}px) {{ .a {{ gap: 0; }} }}"), [], value)

    def test_old_forms_fail(self):
        # 예전 경계(599.98·600·599)와 Tailwind 와 소수 폭에서 어긋나는 정수 꼴(767·1023·1279)은 실패다
        for value in ("599.98", "600", "599", "480", "767", "1023", "1279", "1440", "1439.98"):
            self.assertEqual(len(bad(f"@media (max-width: {value}px) {{ .a {{ gap: 0; }} }}")), 1, value)

    def test_compound_conditions(self):
        self.assertEqual(bad("@media (pointer: coarse), (max-width: 639.98px) { .a { gap: 0; } }"), [])
        self.assertEqual(bad("@media (min-width: 768px) and (max-width: 1023.98px) { .a { gap: 0; } }"), [])
        self.assertEqual(len(bad("@media (min-width: 600px) and (max-width: 1023px) { .a { gap: 0; } }")), 2)

    def test_container_is_not_checked(self):
        # 상자 폭 기준은 부품마다 값이 다르다
        self.assertEqual(bad("@container cherrie-table-stack (max-width: 599.98px) { .a { gap: 0; } }"), [])
        self.assertEqual(bad("@container (min-width: 880px) { .a { gap: 0; } }"), [])

    def test_prose_container_after_media_is_not_checked(self):
        text = "`@media (max-width: 767.98px)`를 본다. `@container shell (max-width: 767px)`도 본다."
        self.assertEqual(bad(text, "components/ActionBar/README.md"), [])

    def test_match_media_and_constants(self):
        self.assertEqual(len(bad('const mq = matchMedia("(max-width: 599.98px)");', "src/js/a.js")), 1)
        self.assertEqual(bad("const mq = window.matchMedia('(max-width: 767.98px)');", "src/js/a.js"), [])
        self.assertEqual(len(bad('const PHONE = "(max-width: 599.98px) and (pointer: coarse)";', "src/js/a.js")), 1)
        self.assertEqual(bad('NARROW_MEDIA = "(max-width: 639.98px)"', "scripts/a.py"), [])
        self.assertEqual(len(bad('{ "query": "(max-width: 600px)" }', "tokens.json")), 1)

    def test_other_media_features_are_ignored(self):
        self.assertEqual(bad("@media (prefers-reduced-motion: reduce) { .a { gap: 0; } }"), [])
        self.assertEqual(bad("@media (max-height: 600px) { .a { gap: 0; } }"), [])
        # 속성으로 쓴 max-width 는 화면 분기점이 아니다
        self.assertEqual(bad(".a { max-width: 600px; min-width: 599px; }"), [])

    def test_range_syntax(self):
        # 범위 문법: `<`·`>=` 는 경계 정수, `<=`·`>` 는 .98 꼴
        for ok in ("(width < 640px)", "(width >= 768px)", "(640px <= width)", "(width <= 639.98px)", "(width > 1023.98px)", "(768px <= width < 1024px)"):
            self.assertEqual(bad(f"@media {ok} {{ .a {{ gap: 0; }} }}"), [], ok)
        for no in ("(width < 600px)", "(width <= 640px)", "(width >= 600px)", "(600px <= width)", "(width > 640px)", "(400px <= width < 700px)"):
            self.assertGreaterEqual(len(bad(f"@media {no} {{ .a {{ gap: 0; }} }}")), 1, no)

    def test_em_units_fail(self):
        for q in ("(max-width: 40em)", "(min-width: 40rem)", "(width < 40em)"):
            self.assertEqual(len(bad(f"@media {q} {{ .a {{ gap: 0; }} }}")), 1, q)

    def test_optional_call_match_media(self):
        self.assertEqual(len(bad('const m = window.matchMedia?.("(max-width: 599.98px)");', "src/js/a.js")), 1)
        self.assertEqual(bad('const m = window.matchMedia?.("(max-width: 639.98px)");', "src/js/a.js"), [])
        self.assertEqual(len(bad('const m = matchMedia ("(width < 600px)");', "src/js/a.js")), 1)

    def test_object_property_and_argument_strings(self):
        self.assertEqual(len(bad('const q = { phone: "(max-width: 599.98px)" };', "src/js/a.js")), 1)
        self.assertEqual(len(bad("list.push('(max-width: 600px) and (pointer: coarse)');", "src/js/a.js")), 1)
        self.assertEqual(bad('const q = { phone: "(max-width: 639.98px)" };', "src/js/a.js"), [])
        self.assertEqual(len(bad("css`@media (min-width: 600px) { .a { gap: 0; } }`;", "src/js/a.js")), 1)

    def test_container_prose_is_not_checked(self):
        self.assertEqual(bad("`@container cherrie-app-shell (max-width: 767px)`도 본다.", "components/ActionBar/README.md"), [])
        self.assertEqual(bad("@container (width < 600px) { .a { gap: 0; } }"), [])

    def test_js_width_compare(self):
        for code in ("el.getBoundingClientRect().width < 600", "if (innerWidth < 600)", "view.clientWidth >= 600", "window.innerWidth <= 640"):
            self.assertEqual(len(bad(code, "src/js/a.js")), 1, code)
        for code in ("el.getBoundingClientRect().width < 640", "if (innerWidth < 1024)", "view.clientWidth >= 768", "w.innerWidth <= 639.98", "state.width < 480"):
            self.assertEqual(bad(code, "src/js/a.js"), [], code)
        # 폭이 아닌 숫자 비교는 보지 않는다
        self.assertEqual(bad("if (items.length < 600) {}", "src/js/a.js"), [])

    def test_js_width_constant(self):
        self.assertEqual(len(bad("const FOLD_BELOW = 600;", "examples/sample-site/system/assets/foundations.js")), 1)
        self.assertEqual(bad("const FOLD_BELOW = 640;", "examples/sample-site/system/assets/foundations.js"), [])
        self.assertEqual(bad("const NARROW_PX = 1100;", "src/js/a.js"), [])

    def test_exceptions_apply_to_one_file(self):
        self.assertEqual(bad("@media (max-width: 499.98px) { .a { gap: 0; } }", "src/css/chat.css"), [])
        self.assertEqual(len(bad("@media (max-width: 499.98px) { .a { gap: 0; } }", "src/css/other.css")), 1)

    def test_line_number(self):
        out = bad(".a { gap: 0; }\n\n@media (max-width: 600px) { .a { gap: 0; } }")
        self.assertTrue(out[0].startswith("src/css/x.css:3:"), out)

    def test_repository_is_clean(self):
        run = subprocess.run([sys.executable, str(Path(__file__).resolve().parent / "check_media_widths.py")], capture_output=True, text=True)
        self.assertEqual(run.returncode, 0, run.stdout)


if __name__ == "__main__":
    unittest.main()
