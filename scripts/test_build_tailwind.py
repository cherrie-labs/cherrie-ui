"""build_tailwind.py 시험: python3 scripts/test_build_tailwind.py (저장소 파일은 읽기만 한다).
tokens.json 을 메모리에서만 고쳐, 생성기가 값을 복사하지 않고 var() 로 잇는지, 이름이 겹치지 않는지, 상태 변형이 사전과 맞는지 본다."""
import copy
import re
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import build_tailwind as bt  # noqa: E402
from tokens_lib import ROOT, load  # noqa: E402

DOC = load()
TEXT = bt.build(DOC)

# Tailwind v4 기본 테마가 이미 쓰는 변수 이름은 설치된 tailwindcss/theme.css 에서 읽는다(손으로 옮긴 목록은 Tailwind 판이 오르면 낡는다)
THEME_CSS = ROOT / "tools" / "tailwind-check" / "node_modules" / "tailwindcss" / "theme.css"
# 의도해서 덮는 이름. 늘거나 줄면 docs/tailwind.md 「이름이 겹치는 것」을 함께 고친다
EXPECTED_OVERRIDES = {
    "--radius-xs", "--radius-sm", "--radius-md", "--radius-lg", "--radius-xl",
    "--shadow-xs", "--shadow-sm", "--shadow-md", "--shadow-lg",
    "--font-sans", "--font-mono", "--ease-in-out", "--ease-out",
}


def declarations(text):
    """@theme 블록 안의 (변수, 값) 목록."""
    block = text[text.index("@theme inline {"):text.index("\n}\n")]
    return re.findall(r"^\s+(--[a-z0-9-]+):\s*(.+);$", block, re.M)


def tokens_css_vars():
    return set(re.findall(r"(--cherrie-[a-z0-9-]+):", (ROOT / "tokens.css").read_text()))


class FileTest(unittest.TestCase):
    def test_dist_file_is_current(self):
        # dist/tailwind.css 가 tokens.json 에서 다시 만든 글과 같아야 한다(생성기를 돌리지 않고 토큰만 고친 경우)
        self.assertEqual(bt.OUT.read_text(), TEXT)


class ReferenceTest(unittest.TestCase):
    def test_values_are_var_references(self):
        # 값을 복사하면 data-theme·data-density 가 바뀌어도 유틸리티가 따라가지 않는다
        copied = [(k, v) for k, v in declarations(TEXT) if not re.fullmatch(r"var\(--cherrie-[a-z0-9-]+\)", v)]
        self.assertEqual(copied, [])

    def test_every_referenced_variable_exists_in_tokens_css(self):
        # 가리키는 --cherrie-* 가 tokens.css 에 없으면 유틸리티가 빈 값이 된다
        declared = tokens_css_vars()
        missing = sorted({m for _, v in declarations(TEXT) for m in re.findall(r"var\((--cherrie-[a-z0-9-]+)\)", v)} - declared)
        self.assertEqual(missing, [])

    def test_breakpoints_are_not_emitted(self):
        # 화면 분기점은 Tailwind 기본을 따른다. 덮으면 sm:·xl: 폭이 달라진다
        self.assertNotIn("--breakpoint-", TEXT)

    def test_theme_is_inline(self):
        # inline 이 아니면 :root 에서 값이 정해져 안쪽 상자의 테마·밀도가 유틸리티에 닿지 않는다
        self.assertIn("@theme inline {", TEXT)
        self.assertNotRegex(TEXT, r"@theme \{")


class CoverageTest(unittest.TestCase):
    def test_every_semantic_color_is_mapped_and_raw_ramps_are_not(self):
        got = dict(declarations(TEXT))
        for tok in DOC["color"]["tokens"]:
            n = tok["name"]
            if re.match(r"^(neutral|brand)-\d+$", n):
                self.assertNotIn(f"--color-{n}", got, f"날것 색 {n} 을 내면 안 된다(neutral-* 는 Tailwind 팔레트와 겹친다)")
            else:
                self.assertEqual(got[f"--color-{n}"], f"var(--cherrie-{n})", n)

    def test_namespace_prefixes(self):
        got = dict(declarations(TEXT))
        # 묶음 이름 접두는 이름공간이 같으면 떼고, 아니면 둔다
        for want in ("--spacing-space-8", "--spacing-control-md", "--spacing-gap-block", "--spacing-pad-box-block", "--spacing-read-max",
                     "--radius-md", "--shadow-md", "--shadow-photo-ring", "--transition-duration-fast", "--ease-smooth-out",
                     "--scale-small", "--blur-small", "--z-index-modal", "--font-sans",
                     "--text-body", "--text-body--line-height", "--text-body--font-weight", "--text-copy-body", "--text-copy-body--letter-spacing"):
            self.assertIn(want, got)

    def test_every_type_style_has_size_line_height_and_weight(self):
        got = dict(declarations(TEXT))
        for group in DOC["type"]["groups"]:
            for st in group["styles"]:
                n = st["name"]
                for suffix in ("", "--line-height", "--font-weight"):
                    self.assertIn(f"--text-{n}{suffix}", got)
                self.assertEqual("--text-%s--letter-spacing" % n in got, "letterSpacing" in st, n)

    @unittest.skipUnless(THEME_CSS.exists(), f"{THEME_CSS.relative_to(ROOT)} 가 없어 겹침 시험을 건너뛴다(npm ci --prefix tools/tailwind-check 를 돌리면 시험한다)")
    def test_overlaps_with_tailwind_defaults_are_the_intended_ones(self):
        defaults = set(re.findall(r"^\s+(--[a-z0-9-]+):", THEME_CSS.read_text(), re.M))
        self.assertGreater(len(defaults), 300, "theme.css 에서 변수를 못 읽었다")
        mine = {k for k, _ in declarations(TEXT)}
        self.assertEqual(mine & defaults, EXPECTED_OVERRIDES)

    def test_a_variable_defined_twice_fails(self):
        # 같은 Tailwind 변수가 두 번 나가면 뒤의 것이 앞의 것을 조용히 덮는다
        with self.assertRaises(ValueError):
            bt.check_names([("a", "--x-1: 1;"), ("b", "--x-1: 2;")])


class GuardTest(unittest.TestCase):
    def test_same_name_in_color_and_text_fails(self):
        # color 'body' 와 글자 스타일 'body' 가 겹치면 text-body 가 모호하다
        doc = copy.deepcopy(DOC)
        doc["color"]["tokens"].append({"name": "body", "value": "oklch(0% 0 0)", "usage": ""})
        with self.assertRaisesRegex(ValueError, "색과 글자 크기"):
            bt.build(doc)

    def test_spacing_name_equal_to_container_name_fails(self):
        doc = copy.deepcopy(DOC)
        doc["spacing"]["tokens"].append({"name": "3xl", "value": "99px", "usage": ""})
        with self.assertRaisesRegex(ValueError, "container"):
            bt.build(doc)

    def test_unknown_token_family_fails(self):
        doc = copy.deepcopy(DOC)
        doc["opacity"] = {"tokens": []}
        with self.assertRaisesRegex(ValueError, "묶음을 모른다"):
            bt.build(doc)

    def test_unknown_density_kind_fails(self):
        doc = copy.deepcopy(DOC)
        doc["density"]["roles"][0]["kind"] = "weird"
        with self.assertRaisesRegex(ValueError, "kind"):
            bt.build(doc)

    def test_every_family_in_tokens_json_is_mapped_or_skipped(self):
        known = {f for f, *_ in bt.NAMESPACES} | bt.HANDLED_ELSEWHERE | set(bt.DELIBERATELY_SKIPPED)
        self.assertEqual(set(DOC) - known, set())


class VariantTest(unittest.TestCase):
    def test_boolean_states_follow_the_dictionary(self):
        # 상태 사전의 값 없는 data-* 열두 개
        want = {"open", "closing", "expanded", "selected", "checked", "indeterminate", "pressed", "current", "highlighted", "disabled", "invalid", "busy"}
        self.assertEqual(set(bt.BOOLEAN_STATES), want)

    def test_aliases_are_unique_and_selectors_are_single_data_attributes(self):
        vs = bt.variants()
        self.assertEqual(len({a for a, _ in vs}), len(vs))
        for alias, sel in vs:
            self.assertRegex(alias, r"^cherrie-[a-z-]+$")
            self.assertRegex(sel, r'^&\[data-[a-z]+(="[a-z]+")?\]$', alias)
            self.assertNotIn("data-state", sel, "data-state 는 폐지된 속성이다")

    def test_valued_states_cover_each_value(self):
        sels = dict(bt.variants())
        for side in ("top", "bottom", "left", "right"):
            self.assertEqual(sels[f"cherrie-side-{side}"], f'&[data-side="{side}"]')
        for align in ("start", "center", "end"):
            self.assertEqual(sels[f"cherrie-align-{align}"], f'&[data-align="{align}"]')

    def test_every_variant_is_emitted(self):
        for alias, sel in bt.variants():
            self.assertIn(f"@custom-variant {alias} ({sel});", TEXT)


if __name__ == "__main__":
    unittest.main()
