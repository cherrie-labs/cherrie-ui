"""migrate.py 시험: 경계, 접두가 겹치는 이름, 두 번 돌려도 같은 결과, 파일 쓰기.

  python3 scripts/migrate/test_migrate.py
"""
import json
import re
import sys
import tempfile
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
sys.path.insert(0, str(HERE))

import migrate  # noqa: E402

# 규칙 목록과 무관하게 동작을 시험하도록 작은 규칙을 따로 만든다
SMALL = {
    "class": {"from": "ui-", "to": "cherrie-",
              "names": ["btn", "btn--lg", "dialog", "dialog__head", "dialog-in", "type-body", "dialog:open", "alert--text", "btn--surface-x", "alert"],
              "stems": ["stack--", "grid--gap-", "cal-", "type-"]},
    "attribute": {"from": "data-ui", "to": "data-cherrie", "names": ["", "-open", "-close"]},
    "cssVar": {"from": "--", "to": "--cherrie-",
               "tokens": ["text", "text-2", "surface", "radius-xl", "lines-max", "font-sans", "radius-md"],
               "layoutParams": ["lines-max"], "publicVars": ["page-bottom"],
               "stems": ["type-", "font-"], "internalPrefix": "--_",
               "anchorNameFrom": "--ui-", "anchorNameTo": "--cherrie-"},
    "layer": {"from": "armatura", "to": "cherrie"},
    "global": {"from": "Armatura", "to": "Cherrie"},
    "event": {"names": {"tree:select": "tree-list:select", "toggle:change": "toggle-button:change"}},
}


def run(text, **kw):
    return migrate.convert(text, migrate.Rules(SMALL), **kw)[0]


class ClassNames(unittest.TestCase):
    def test_known_class_in_markup_and_selector(self):
        self.assertEqual(run('<button class="ui-btn ui-btn--lg">'), '<button class="cherrie-btn cherrie-btn--lg">')
        self.assertEqual(run(".ui-dialog__head > .ui-btn:hover {}"), ".cherrie-dialog__head > .cherrie-btn:hover {}")

    def test_keyframes_container_event(self):
        self.assertEqual(run("animation: ui-dialog-in 1s; container: ui-dialog / inline-size;"),
                         "animation: cherrie-dialog-in 1s; container: cherrie-dialog / inline-size;")
        self.assertEqual(run('new CustomEvent("ui-dialog:open")'), 'new CustomEvent("cherrie-dialog:open")')

    def test_word_boundary(self):
        for s in ["gui-btn", "aui-btn", "build-ui-btn", "app-ui-btn", "x_ui-btn", "ui_btn", "UI-btn", "ui"]:
            self.assertEqual(run(s), s, s)

    def test_hyphen_before_blocks_modifier_like_match(self):
        self.assertEqual(run("ui-btn--lg"), "cherrie-btn--lg")
        self.assertEqual(run("app-btn--ui-btn"), "app-btn--ui-btn")  # 앞이 - 이면 단어 중간이다

    def test_dynamic_stems(self):
        self.assertEqual(run("`ui-stack--${n}` 'ui-grid--gap-' + g"), "`cherrie-stack--${n}` 'cherrie-grid--gap-' + g")
        self.assertEqual(run('className = "ui-" + name'), 'className = "cherrie-" + name')
        self.assertEqual(run('[class*="ui-"]'), '[class*="cherrie-"]')

    def test_unknown_left_unless_prefix_all(self):
        text, counts, unknown, _ = migrate.convert("a ui-mine b", migrate.Rules(SMALL))
        self.assertEqual(text, "a ui-mine b")
        self.assertEqual(dict(unknown), {"ui-mine": 1})
        self.assertEqual(run("a ui-mine b", prefix_all=True), "a cherrie-mine b")

    def test_name_is_read_whole(self):
        # btn 이 목록에 있어도 btn-extra 는 다른 이름이다
        self.assertEqual(run("ui-btn-extra"), "ui-btn-extra")
        self.assertEqual(run("ui-btn--lg-x"), "ui-btn--lg-x")


class DataAttributes(unittest.TestCase):
    def test_all_forms(self):
        self.assertEqual(run('<div data-ui="dialog" data-ui-open data-ui-close>'),
                         '<div data-cherrie="dialog" data-cherrie-open data-cherrie-close>')
        self.assertEqual(run("[data-ui], [data-ui-open]"), "[data-cherrie], [data-cherrie-open]")
        self.assertEqual(run("data-ui-future"), "data-cherrie-future")

    def test_boundary(self):
        for s in ["data-uis", "mydata-ui", "x-data-ui", "data-ui_x", "data-uix"]:
            self.assertEqual(run(s), s, s)


class CssVars(unittest.TestCase):
    def test_token_that_prefixes_another(self):
        self.assertEqual(run("color: var(--text); background: var(--text-2);"),
                         "color: var(--cherrie-text); background: var(--cherrie-text-2);")
        self.assertEqual(run("--text: red;--text-2:blue"), "--cherrie-text: red;--cherrie-text-2:blue")

    def test_not_a_token(self):
        for s in ["--text-3", "--textual", "--surface-2", "--_text", "--strict", "a--text", "var(--sm)"]:
            self.assertEqual(run(s), s, s)

    def test_internal_vars_stay(self):
        self.assertEqual(run("--_h: var(--radius-xl); height: var(--_h)"), "--_h: var(--cherrie-radius-xl); height: var(--_h)")

    def test_js_strings_and_public_vars(self):
        self.assertEqual(run("getPropertyValue('--surface'); setProperty(\"--page-bottom\", x)"),
                         "getPropertyValue('--cherrie-surface'); setProperty(\"--cherrie-page-bottom\", x)")
        self.assertEqual(run("@property --lines-max { syntax: '*'; }"), "@property --cherrie-lines-max { syntax: '*'; }")

    def test_stems_and_anchor(self):
        self.assertEqual(run("`--type-${n}-size` '--font-' + k"), "`--cherrie-type-${n}-size` '--cherrie-font-' + k")
        self.assertEqual(run("`--type-*` 와 --type-"), "`--cherrie-type-*` 와 --cherrie-type-")
        self.assertEqual(run('name = "--ui-anchor-" + n'), 'name = "--cherrie-anchor-" + n')
        self.assertEqual(run("--type-body-size"), "--type-body-size")  # 줄기는 뒤가 이어지면 바꾸지 않는다(이름 목록이 맡는다)


class BareVarsAreNotTokens(unittest.TestCase):
    """글 속 클래스 변형 줄임말(--warning, --text 등)을 토큰으로 오인하지 않는다."""

    def conv(self, text):
        return migrate.convert(text, migrate.Rules(SMALL))

    def test_backticked_modifier_shorthand_stays(self):
        for s in ["`--text`", "`ui-alert--text`·`--text`", "변형 --text 는 클래스 뒤에 붙는다"]:
            out, _, _, notes = self.conv(s)
            self.assertNotIn("--cherrie-", out, s)
            self.assertEqual(out.replace("ui-alert", "cherrie-alert"), s.replace("ui-alert", "cherrie-alert"))
            self.assertTrue([k for k in notes if k.startswith("글 속 맨 --이름")], s)

    def test_modifier_class_still_converted_but_not_shorthand(self):
        out = migrate.convert("`ui-alert--text`·`--text`", migrate.Rules(SMALL))[0]
        self.assertEqual(out, "`cherrie-alert--text`·`--text`")

    def test_bare_token_not_a_modifier_is_converted_in_prose(self):
        self.assertEqual(run("토큰 `--surface` 와 `--radius-xl`"), "토큰 `--cherrie-surface` 와 `--cherrie-radius-xl`")

    def test_sure_contexts_are_converted(self):
        self.assertEqual(run("var(--text)  var( --surface, red)"), "var(--cherrie-text)  var( --cherrie-surface, red)")
        self.assertEqual(run("--text: red; --surface :blue"), "--cherrie-text: red; --cherrie-surface :blue")
        self.assertEqual(run("el.style.removeProperty(`--text`); getPropertyValue(\"--text\")"),
                         "el.style.removeProperty(`--cherrie-text`); getPropertyValue(\"--cherrie-text\")")

    def test_prose_declaration_example_in_backticks_is_not_declaration(self):
        out = run("`--text` 와 `--text-2`: 둘 다 줄임말")
        self.assertIn("`--text`", out)


class Notices(unittest.TestCase):
    def conv(self, text):
        return migrate.convert(text, migrate.Rules(SMALL))

    def test_bare_ui_in_prose_stays_and_is_noted(self):
        out, _, _, notes = self.conv("접두는 `ui-` 이고 ui-* 로 찾는다")
        self.assertEqual(out, "접두는 `ui-` 이고 ui-* 로 찾는다")
        self.assertEqual(notes["글 속 맨 ui-"]["ui-"], 2)

    def test_paths_stay_and_are_noted(self):
        for s in ["![x](/ui-btn.png)", "src/ui-dialog/x.css", "a ui-btn.png b", "href=\"ui-dialog.html\""]:
            out, _, _, notes = self.conv(s)
            self.assertEqual(out, s, s)
            self.assertIn("경로 속 이름", notes, s)

    def test_class_chain_is_not_a_path(self):
        self.assertEqual(run(".ui-btn.is-on .ui-btn.ui-btn--lg"), ".cherrie-btn.is-on .cherrie-btn.cherrie-btn--lg")

    def test_breakpoint_changes_are_noted(self):
        # 분기점 값이 바뀌었다(bp-sm 480→640, bp-xl 1440→1280)는 알림. 글은 그대로 둔다
        bp = "분기점 토큰 bp-sm(480→640px)·bp-xl(1440→1280px) 값이 바뀜"
        for s in ["max-width: var(--cherrie-bp-sm);", "max-width: var(--armatura-bp-sm);", "width: var(--bp-xl)", "tokens: bp-xl 를 쓴다"]:
            _, _, _, notes = self.conv(s)
            self.assertIn(bp, notes, s)
        for s in ["var(--cherrie-bp-md)", "var(--cherrie-bp-lg)", "--cherrie-bp-smx: 1px"]:
            _, _, _, notes = self.conv(s)
            self.assertNotIn(bp, notes, s)
        old = "옛 화면 폭 쿼리 599.98·600px(→ 639.98·640px)"
        for s in ["@media (max-width: 599.98px) { .a {} }", "@media (min-width: 600px) { .a {} }", "@media (pointer: coarse), (max-width: 600px) {}", "window.matchMedia('(max-width: 599px)')"]:
            out, _, _, notes = self.conv(s)
            self.assertIn(old, notes, s)
        for s in ["@media (max-width: 639.98px) { .a {} }", "@media (min-width: 640px) { .a {} }", "@container (max-width: 599.98px) { .a {} }", ".a { max-width: 600px; }"]:
            _, _, _, notes = self.conv(s)
            self.assertNotIn(old, notes, s)

    def test_unconvertible_forms_are_noted(self):
        cases = {
            "정규식 \\bui-": r're.compile(r"\bui-btn")',
            "dataset.ui*": "el.dataset.ui; el.dataset.uiClose",
            "조립하는 변수 이름": "`var(--${x})` '--' + x",
        }
        for kind, s in cases.items():
            out, _, _, notes = self.conv(s)
            self.assertIn(kind, notes, s)
        out = self.conv("el.dataset.uiClose")[0]
        self.assertEqual(out, "el.dataset.uiClose")


class LayerAndGlobal(unittest.TestCase):
    def test_layer(self):
        self.assertEqual(run("@layer armatura, product;\n@layer armatura {"), "@layer cherrie, product;\n@layer cherrie {")
        self.assertEqual(run("@layer product { } /* layer armatura */"), "@layer product { } /* layer cherrie */")
        for s in ["@layer product", "dist/armatura.css", "layer armatura.css", "layer armaturas"]:
            self.assertEqual(run(s), s, s)

    def test_event_names(self):
        # 목록의 사건 이름만 부품 이름 꼴로 바꾼다. 옛 앞부분 ui-·cherrie- 둘 다, 두 번 돌려도 같다
        self.assertEqual(run('el.addEventListener("ui-tree:select", f)'), 'el.addEventListener("cherrie-tree-list:select", f)')
        self.assertEqual(run("on('cherrie-toggle:change')"), "on('cherrie-toggle-button:change')")
        self.assertEqual(run('"cherrie-tree-list:select"'), '"cherrie-tree-list:select"')
        # 선택자·목록에 없는 사건·단어 중간은 그대로
        for s in [".cherrie-tree:hover {}", "cherrie-tree:focus", "my-cherrie-tree:select", ".cherrie-tree:select"]:
            self.assertEqual(run(s), s, s)

    def test_global(self):
        self.assertEqual(run("Armatura.dialog.open(el); window.Armatura && Armatura.register('a', f)"),
                         "Cherrie.dialog.open(el); window.Cherrie && Cherrie.register('a', f)")
        self.assertEqual(run("const Armatura = (() => {});\nwindow.Armatura = Armatura;"),
                         "const Cherrie = (() => {});\nwindow.Cherrie = Cherrie;")
        self.assertEqual(run(r"re.compile(r'Armatura\.register\(')"), r"re.compile(r'Cherrie\.register\(')")
        # 정규식 문자열 속 이스케이프된 점 뒤가 무엇이든, 따옴표로 끝나는 문자열, 자리표시 이름
        self.assertEqual(run(r"re.compile(r'Armatura\.([a-z]+)\s*=')"), r"re.compile(r'Cherrie\.([a-z]+)\s*=')")
        self.assertEqual(run('code.startswith("Armatura.")'), 'code.startswith("Cherrie.")')
        self.assertEqual(run("Armatura.<api> 호출"), "Cherrie.<api> 호출")

    def test_brand_text_stays(self):
        for s in ["Armatura 디자인 시스템", "# Armatura", "Armatura는 토큰", "<title>Armatura</title>", "armatura.css", "MyArmatura.x", "Armatura. 다음"]:
            self.assertEqual(run(s), s, s)


class OldEventNames(unittest.TestCase):
    """0.2 에서 뺀 접두 없는 옛 이벤트 이름(rules.json event)"""

    def setUp(self):
        self.rules = migrate.load_rules()

    def conv(self, s):
        return migrate.convert(s, self.rules)

    def test_bare_names_get_prefix(self):
        out, counts, _, _ = self.conv('el.addEventListener("time-input:change", f); on("datetime-input:change"); x.on(\'date-range-input:change\')')
        self.assertEqual(out, 'el.addEventListener("cherrie-time-input:change", f); on("cherrie-datetime-input:change"); x.on(\'cherrie-date-range-input:change\')')
        self.assertEqual(counts["event"], 3)

    def test_prefixed_and_longer_names_stay(self):
        for s in ["cherrie-time-input:change", "cherrie-datetime-input:change", "my-time-input:change", "time-input:changed", "a:time-input:change"]:
            self.assertEqual(self.conv(s)[0], s, s)

    def test_old_ui_prefix_becomes_cherrie_once(self):
        self.assertEqual(self.conv('"ui-time-input:change"')[0], '"cherrie-time-input:change"')


class Idempotent(unittest.TestCase):
    SAMPLE = ('<link rel="stylesheet" href="armatura.css"><div class="ui-dialog ui-btn--lg" data-ui="dialog" data-ui-open>'
              "<style>@layer armatura, product; .ui-dialog { color: var(--text); gap: var(--text-2); --_h: 1px; }"
              "@keyframes ui-dialog-in {}</style><script>Armatura.dialog.open(window.Armatura); "
              "x.className = `ui-stack--${n}`; style.setProperty('--page-bottom', 0)</script>")

    def test_twice_equals_once(self):
        once = run(self.SAMPLE)
        self.assertNotEqual(once, self.SAMPLE)
        self.assertEqual(run(once), once)

    def test_real_rules_twice_equals_once(self):
        rules = migrate.load_rules()
        text = (ROOT / "components" / "Button" / "preview.html").read_text(encoding="utf-8") if (ROOT / "components/Button/preview.html").exists() else self.SAMPLE
        once = migrate.convert(text, rules, prefix_all=True)[0]
        self.assertEqual(migrate.convert(once, rules, prefix_all=True)[0], once)


class Events(unittest.TestCase):
    """옛 붙임표 이벤트 이름(rules.json event.names 의 tabs-change). 실제 규칙으로 본다."""

    def test_tabs_change_renamed(self):
        rules = migrate.load_rules()
        for old in ["ui-tabs-change", "cherrie-tabs-change"]:
            out, counts, _, _ = migrate.convert(f'el.addEventListener("{old}", f); new CustomEvent(\'{old}\')', rules)
            self.assertEqual(out, 'el.addEventListener("cherrie-tabs:change", f); new CustomEvent(\'cherrie-tabs:change\')', old)
            self.assertEqual(counts["event"], 2)

    def test_event_boundary_and_twice(self):
        rules = migrate.load_rules()
        for s in ["cherrie-tabs-changed", "my-cherrie-tabs-change", "cherrie-tabs:change", "cherrie-tabs-change-x"]:
            self.assertEqual(migrate.convert(s, rules)[0], s, s)


class AddAttribute(unittest.TestCase):
    """클래스로만 알리던 변형에 속성을 더한다(rules.json addAttribute). 실제 규칙으로 본다."""

    def test_segmented_tabs_get_variant(self):
        rules = migrate.load_rules()
        out, counts, _, _ = migrate.convert('<div class="cherrie-tabs cherrie-tabs--segmented" data-cherrie="tabs">', rules)
        self.assertEqual(out, '<div class="cherrie-tabs cherrie-tabs--segmented" data-variant="segmented" data-cherrie="tabs">')
        self.assertEqual(counts["addAttribute"], 1)
        # 옛 이름(ui-)도 클래스를 바꾼 뒤 더한다. 작은따옴표·JSX className 도 같은 따옴표로
        self.assertEqual(migrate.convert("<section class='ui-tabs ui-tabs--segmented'>", rules)[0],
                         "<section class='cherrie-tabs cherrie-tabs--segmented' data-variant='segmented'>")
        self.assertEqual(migrate.convert('<Tabs.Root className="cherrie-tabs--segmented x">', rules)[0],
                         '<Tabs.Root className="cherrie-tabs--segmented x" data-variant="segmented">')

    def test_old_bottom_sheet_parts(self):
        # 옛 바닥 시트(FilterBar 작성자 시트)의 부위에 data-cherrie-part. 헤드리스는 클래스로 부위를 찾지 않는다
        rules = migrate.load_rules()
        old = ('<dialog class="ui-bottom-sheet" id="fs" data-ui="bottom-sheet"><section class="ui-bottom-sheet__panel">'
               '<div class="ui-bottom-sheet__head"></div><div class="ui-bottom-sheet__body"></div></section></dialog>')
        out, counts, _, _ = migrate.convert(old, rules)
        self.assertEqual(out, '<dialog class="cherrie-bottom-sheet" id="fs" data-cherrie="bottom-sheet"><section class="cherrie-bottom-sheet__panel" data-cherrie-part="panel">'
                              '<div class="cherrie-bottom-sheet__head" data-cherrie-part="head"></div><div class="cherrie-bottom-sheet__body" data-cherrie-part="body"></div></section></dialog>')
        self.assertEqual(counts["addAttribute"], 3)
        self.assertEqual(migrate.convert(out, rules)[0], out)
        own = '<div class="cherrie-bottom-sheet__body" data-cherrie-part="list">'
        self.assertEqual(migrate.convert(own, rules)[0], own)

    def test_left_alone(self):
        rules = migrate.load_rules()
        for s in ['<div class="cherrie-tabs cherrie-tabs--segmented" data-variant="segmented">',
                  '<div data-variant="line" class="cherrie-tabs--segmented">',
                  '<div class="cherrie-tabs cherrie-tabs--segmented-x">',
                  '<div class="cherrie-tabs">',
                  'querySelector(".cherrie-tabs--segmented")']:
            self.assertEqual(migrate.convert(s, rules)[0], s, s)
        once = migrate.convert('<div class="cherrie-tabs--segmented">', rules)[0]
        self.assertEqual(migrate.convert(once, rules)[0], once)


class RulesFile(unittest.TestCase):
    def test_shape(self):
        data = json.loads((HERE / "rules.json").read_text(encoding="utf-8"))
        toks = data["cssVar"]["tokens"]
        self.assertEqual(len(toks), len(set(toks)))
        self.assertEqual(len(toks), 367)  # 토큰 357 + 배치 매개변수 10
        self.assertFalse([t for t in toks if t.startswith("_") or t.startswith("cherrie-")])
        self.assertTrue(set(data["cssVar"]["layoutParams"]) <= set(toks))
        self.assertFalse([n for n in data["class"]["names"] if n.startswith("ui-")])
        # 이름이 다른 이름의 앞부분이어도 긴 이름이 먼저 맞아야 한다
        rules = migrate.load_rules()
        self.assertEqual(migrate.convert("var(--space-16)", rules)[0], "var(--cherrie-space-16)")

    def test_tokens_match_built_tokens_css(self):
        """바꾼 뒤의 tokens.css 가 규칙의 토큰 목록과 같은 변수를 낸다(0.1 목록이 0.2 파일과 어긋나지 않았는지)."""
        css = (ROOT / "tokens.css").read_text(encoding="utf-8")
        data = json.loads((HERE / "rules.json").read_text(encoding="utf-8"))
        declared = set(re.findall(r"(?<![\w-])--(cherrie-[A-Za-z0-9_-]+)\s*:", css))
        declared |= set(re.findall(r"@property\s+--(cherrie-[\w-]+)", css))
        self.assertEqual(declared, {"cherrie-" + t for t in data["cssVar"]["tokens"]})


class Files(unittest.TestCase):
    def test_dry_run_writes_nothing_and_real_run_writes(self):
        with tempfile.TemporaryDirectory() as d:
            f = Path(d) / "a.html"
            f.write_text('<p class="ui-btn">x</p>\n', encoding="utf-8")
            skipped = Path(d) / "vendor"
            skipped.mkdir()
            (skipped / "b.css").write_text(".ui-btn{}", encoding="utf-8")
            png = Path(d) / "c.png"
            png.write_bytes(b"\x89PNG\x00\xff")
            rules = HERE / "rules.json"
            self.assertEqual(migrate.main(["--dry-run", "--rules", str(rules), d]), 0)
            self.assertEqual(f.read_text(encoding="utf-8"), '<p class="ui-btn">x</p>\n')
            self.assertEqual(migrate.main(["--rules", str(rules), d]), 0)
            self.assertEqual(f.read_text(encoding="utf-8"), '<p class="cherrie-btn">x</p>\n')
            self.assertEqual((skipped / "b.css").read_text(encoding="utf-8"), ".ui-btn{}")  # vendor 는 건드리지 않는다
            self.assertEqual(png.read_bytes(), b"\x89PNG\x00\xff")


class PreservedStandardNames(unittest.TestCase):
    """CSS 표준 ui- 글꼴 키워드와 사용자 Tailwind 테마는 바꾸지 않는다."""

    def test_css_ui_font_keywords_stay(self):
        rules = migrate.load_rules()
        text = "font-family: ui-monospace, ui-sans-serif, ui-serif, ui-rounded, monospace;"
        self.assertEqual(migrate.convert(text, rules, prefix_all=True)[0], text)
        self.assertEqual(migrate.convert(text, rules)[0], text)

    def test_monospace_is_not_a_class_name(self):
        data = json.loads((HERE / "rules.json").read_text(encoding="utf-8"))
        self.assertNotIn("monospace", data["class"]["names"])

    def test_tailwind_theme_vars_stay(self):
        text = "@theme {\n  --font-sans: Inter;\n  --radius-md: 4px;\n}\n.a { font-family: var(--font-sans); border-radius: var(--radius-md); color: var(--text); }"
        out, counts, _, notes = migrate.convert(text, migrate.Rules(SMALL))
        self.assertIn("--font-sans: Inter;", out)
        self.assertIn("var(--font-sans)", out)
        self.assertIn("var(--radius-md)", out)
        self.assertIn("var(--cherrie-text)", out)  # 테마에 없는 토큰은 바꾼다
        self.assertTrue(any("Tailwind" in k for k in notes), notes)

    def test_repo_dry_run_changes_nothing(self):
        # 이미 새 이름인 이 저장소에는 바꿀 파일이 없다(ui-monospace 같은 표준 키워드를 건드리지 않는다)
        rules = migrate.load_rules()
        changed = []
        for f in migrate.iter_files([str(ROOT / d) for d in ("src", "components", "tokens.css")]):
            try:
                text = f.read_text(encoding="utf-8")
            except (UnicodeDecodeError, OSError):
                continue
            if migrate.convert(text, rules)[0] != text:
                changed.append(str(f))
        self.assertEqual(changed, [])


REAL = migrate.load_rules()
CALL_NOTES = ("스크립트 호출(rules.json call 참고): ", "사건 이름(rules.json call.eventNotify 참고): ")


def real(text):
    """실제 규칙으로 바꾼다: (새 글, 개수, 스크립트 호출·사건 이름 알림 {글: 횟수})"""
    new, counts, _, notes = migrate.convert(text, REAL)
    calls = {}
    for kind, c in notes.items():
        if kind.startswith(CALL_NOTES):
            for what, n in c.items():
                calls[what] = calls.get(what, 0) + n
    return new, counts, calls


class ScriptCalls(unittest.TestCase):
    """rules.json call: 부품별 전역 호출을 Cherrie.get(뿌리)?.<메서드>(…)로 옮긴다"""

    def test_converts_after_global_rename(self):
        new, counts, notes = real('Armatura.dialog.open("dlg"); Cherrie.stepper.set(el, 2);')
        self.assertEqual(new, 'Cherrie.get("dlg")?.open(); Cherrie.get(el)?.set(2);')
        self.assertEqual(counts["call"], 2)
        self.assertEqual(notes, {})

    def test_first_argument_is_cut_at_top_level_comma(self):
        cases = {
            'Cherrie.dialog.open(document.getElementById("a"), { x: [1, 2] })':
                'Cherrie.get(document.getElementById("a"))?.open({ x: [1, 2] })',
            "Cherrie.pagination.set(`p-${f(\")\", [1, 2])}`, ',', 3)":
                "Cherrie.get(`p-${f(\")\", [1, 2])}`)?.set(',', 3)",
            "Cherrie.toc.build( nav ,\n  [{ id: 'a', label: \"(\" }]\n)":
                "Cherrie.get(nav)?.build([{ id: 'a', label: \"(\" }]\n)",
            "Cherrie.bottomSheet.snap(sheets[i], 'full')": "Cherrie.get(sheets[i])?.snap('full')",
            # 인자 안의 옛 호출도 바꾼다
            "Cherrie.dialog.open(Cherrie.stepper.get(s) ? a : b)": "Cherrie.get(Cherrie.get(s)?.get() ? a : b)?.open()",
            "Cherrie.chat.scrollToEnd(list, false)": "Cherrie.get(list)?.scrollToEnd(false)",
        }
        for old, want in cases.items():
            self.assertEqual(real(old)[0], want, old)

    def test_renamed_method(self):
        rules = migrate.Rules({**SMALL, "call": {"convert": {"calendar": {"mark": "setMarks"}}}})
        new, counts, _, _ = migrate.convert("Armatura.calendar.mark(cal, { '2026-12-05': 3 }, opts)", rules)
        self.assertEqual(new, "Cherrie.get(cal)?.setMarks({ '2026-12-05': 3 }, opts)")
        self.assertEqual(counts["call"], 1)

    def test_unreadable_calls_are_notified(self):
        for s in ["Cherrie.dialog.open()", "Cherrie.dialog.open(...args)", "Cherrie.dialog.open(a, (b)",
                  "Cherrie.dialog.open('a)", "btn.onclick = Cherrie.dialog.close;"]:
            new, counts, notes = real(s)
            self.assertEqual(new, s, s)
            self.assertNotIn("call", counts, s)
            self.assertTrue(any(w.startswith("Cherrie.dialog.") for w in notes), (s, notes))

    def test_changed_meaning_is_notified(self):
        cases = {
            "Cherrie.accordion.toggle(details, true)": "Cherrie.accordion.toggle",
            "Cherrie.sidebar.select(item)": "Cherrie.sidebar.select",
            "Cherrie.toc.fromHeadings(nav, main)": "Cherrie.toc.fromHeadings",
            "Cherrie.contextMenu.open(area, 10, 20, row)": "Cherrie.contextMenu.open",
            "Cherrie.appShell.setDetail(panel, true, btn)": "Cherrie.appShell.setDetail",
            "Cherrie.treeList.expand(item, false)": "Cherrie.treeList.expand",
            "Cherrie.select.open(sel, { focus: false })": "Cherrie.select.open",
            "Cherrie.upload.progress(row, 0.5)": "Cherrie.upload.progress",
            "Cherrie.copy.write(text)": "Cherrie.copy.write",
            "Cherrie.metadataList.copy(btn)": "Cherrie.metadataList.copy",
            "const U = Cherrie.dateUtil;": "Cherrie.dateUtil",
            "Cherrie.calendar.mount(el, {})": "Cherrie.calendar.mount",
            "Cherrie.numberInput.getValue(input)": "Cherrie.numberInput.getValue",
            "Cherrie.modal.open(dlg)": "Cherrie.modal.open",
            "Cherrie.nowFor(el)": "Cherrie.nowFor",
            "const t = Cherrie.toast.show({ text: 'a' })": "Cherrie.toast.show",
            "const D = Cherrie.dialog;": "Cherrie.dialog",
            'el.addEventListener("ui-dialog-open", f)': "cherrie-dialog-open",
            "on('cherrie-dialog-close', f)": "cherrie-dialog-close",
        }
        for old, what in cases.items():
            new, counts, notes = real(old)
            self.assertNotIn("call", counts, old)
            self.assertIn(what, notes, (old, notes))

    def test_toast_statement_only(self):
        self.assertEqual(real("Cherrie.toast.show({ text: '저장했습니다' });")[0], "Cherrie.toast({ text: '저장했습니다' });")
        self.assertEqual(real("if (ok) {\n  Cherrie.toast.show(opts)\n}\n")[0], "if (ok) {\n  Cherrie.toast(opts)\n}\n")
        self.assertEqual(real("if (ok) { Cherrie.toast.show(opts) }")[0], "if (ok) { Cherrie.toast(opts) }")
        for s in ["const t = Cherrie.toast.show(opts);", "return Cherrie.toast.show(opts);", "f(Cherrie.toast.show(opts))",
                  "Cherrie.toast.show(opts).close();", "x => Cherrie.toast.show(opts)", "Cherrie.toast.show(opts)\n  .close()"]:
            self.assertEqual(real(s)[0], s, s)

    def test_running_twice_changes_nothing(self):
        old = ('Armatura.dialog.open(document.getElementById("a"), { x: [1, 2] });\nArmatura.toast.show(o);\n'
               "Cherrie.accordion.toggle(d); Cherrie.dialog.open(Cherrie.pagination.get(p));")
        once = real(old)[0]
        new, counts, _ = real(once)
        self.assertEqual(new, once)
        self.assertNotIn("call", counts)

    def test_remaining_globals_untouched(self):
        s = ('Cherrie.icon("x"); Cherrie.format.number(1); Cherrie.byId("a"); Cherrie.config({ now }); Cherrie.now();'
             " Cherrie.motion.reduced(); Cherrie.onRemove(el, f); Cherrie.register('a', f); Cherrie.init(el);"
             " Cherrie.datatable.setRows(t, html); Cherrie.chat.append(list, m); Cherrie.chart.render(el, d);"
             " Cherrie.markdown.render(s); Cherrie.mermaid.render(el); Cherrie.codeBlock.highlight(el); Cherrie.diagram.render(el);"
             " Cherrie.example.mount(el); Cherrie.get('a')?.open(); Cherrie.sync(sel); Cherrie.machine(el); Cherrie.stop();"
             " Cherrie.toast({ text: 'a' }); Cherrie.dialogs.open(x); MyCherrie.dialog.open(x);")
        new, counts, notes = real(s)
        self.assertEqual(new, s)
        self.assertNotIn("call", counts)
        self.assertEqual(notes, {})


# 검토에서 나온 꼴(주석·정규식·문자열 안 호출·구조 분해·대상 없을 때 반환). JS 시험(cli/test/migrate.test.mjs)과 같은 사례다
SAFE_CONVERT = {
    "Cherrie.dialog.open(a /* ) */)": "Cherrie.get(a /* ) */)?.open()",
    "Cherrie.dialog.open(a // x, y\n, c)": "Cherrie.get(a // x, y\n)?.open(c)",
    "Cherrie.dialog.open(a, b /* , */)": "Cherrie.get(a)?.open(b /* , */)",
    "Cherrie.dialog.open(a / 2, b)": "Cherrie.get(a / 2)?.open(b)",
    "<button onclick=\"Armatura.dialog.open('d')\">": "<button onclick=\"Cherrie.get('d')?.open()\">",
    "/*\n * x\n */ Cherrie.dialog.open(y)": "/*\n * x\n */ Cherrie.get(y)?.open()",
    "f(\"a\"); Cherrie.dialog.open(`${a}`)": "f(\"a\"); Cherrie.get(`${a}`)?.open()",
}
LEFT_WITH_NOTE = [
    "Cherrie.dialog.open(/\\)/.test(s) ? a : b)",
    "Cherrie.dialog.open(a, /x/)",
    "Cherrie.dialog.open(a /* )",
    "x = \"Cherrie.dialog.open(x)\"",
    "x = 'Cherrie.dialog.open(x)'",
    "`Cherrie.dialog.open(x)`",
    "// Cherrie.dialog.open(x)",
    "/* Cherrie.dialog.open(x) */",
    "/**\n * Cherrie.dialog.open(x)\n */",
]
SHAPES = {
    "const { dialog } = Cherrie;": ("const { dialog } = Cherrie;", "{ dialog } = Cherrie"),
    "const {\n  dialog,\n  toast: T\n} = window.Armatura;": ("const {\n  dialog,\n  toast: T\n} = window.Cherrie;", "{ dialog, toast: T } = window.Cherrie"),
    "Cherrie?.dialog.open(x)": ("Cherrie?.dialog.open(x)", "Cherrie?.dialog"),
    "Cherrie['dialog'].open(x)": ("Cherrie['dialog'].open(x)", "Cherrie['dialog']"),
    "Armatura['dialog'].open(x)": ("Armatura['dialog'].open(x)", "Armatura['dialog']"),
    "Armatura?.[\"stepper\"].get(s)": ("Armatura?.[\"stepper\"].get(s)", "Armatura?.[\"stepper\"]"),
}
CHANGED_RESULT = {
    "n = Armatura.stepper.get(s)": ("n = Cherrie.get(s)?.get()", "Cherrie.stepper.get"),
    "p = Cherrie.pagination.get(el)": ("p = Cherrie.get(el)?.get()", "Cherrie.pagination.get"),
    "t = Cherrie.timer.state(el)": ("t = Cherrie.get(el)?.state()", "Cherrie.timer.state"),
    "on = Cherrie.toggleButton.isOn(b)": ("on = Cherrie.get(b)?.isOn()", "Cherrie.toggleButton.isOn"),
}


class ScriptCallShapes(unittest.TestCase):
    """인자 안 주석·정규식, 문자열·주석 안 호출, 구조 분해·?.·[…], 대상이 없을 때 반환이 바뀌는 호출"""

    def test_comments_inside_arguments_are_skipped(self):
        for old, want in SAFE_CONVERT.items():
            new, counts, notes = real(old)
            self.assertEqual(new, want, old)
            self.assertEqual(counts["call"], 1, old)
            self.assertEqual(notes, {}, old)

    def test_regex_and_literals_are_left_with_a_note(self):
        for s in LEFT_WITH_NOTE:
            new, counts, notes = real(s)
            self.assertEqual(new, s, s)
            self.assertNotIn("call", counts, s)
            self.assertIn("Cherrie.dialog.open", notes, s)

    def test_shapes_are_noted(self):
        for old, (want, what) in SHAPES.items():
            new, counts, notes = real(old)
            self.assertEqual(new, want, old)
            self.assertNotIn("call", counts, old)
            self.assertIn(what, notes, (old, notes))
        self.assertEqual(real("const { get, icon } = Cherrie;")[2], {})

    def test_changed_result_is_converted_and_noted(self):
        for old, (want, what) in CHANGED_RESULT.items():
            new, counts, notes = real(old)
            self.assertEqual(new, want, old)
            self.assertEqual(counts["call"], 1, old)
            self.assertIn(what, notes, old)

    def test_twice_equals_once(self):
        for s in [*SAFE_CONVERT, *LEFT_WITH_NOTE, *SHAPES, *CHANGED_RESULT]:
            once = real(s)[0]
            new, counts, _ = real(once)
            self.assertEqual(new, once, s)
            self.assertNotIn("call", counts, s)


class BoundariesAndBytes(unittest.TestCase):
    def test_korean_particle_after_file_name_is_a_path(self):
        out, _, _, notes = migrate.convert("ui-alert.md에서 본다", migrate.Rules(SMALL))
        self.assertEqual(out, "ui-alert.md에서 본다")
        self.assertIn("경로 속 이름", notes)

    def test_more_path_extensions(self):
        for ext in ("scss", "sass", "less", "ts", "tsx", "jsx", "vue", "svelte", "mjs", "cjs", "json", "md"):
            s = f"import ui-btn.{ext} 를 본다"
            self.assertEqual(run(s), s, ext)

    def test_boundary_is_ascii_even_next_to_korean(self):
        self.assertEqual(run("한ui-btn"), "한cherrie-btn")
        self.assertEqual(run("var(--text)에서 --text: red"), "var(--cherrie-text)에서 --cherrie-text: red")

    def test_bom_and_crlf_survive(self):
        with tempfile.TemporaryDirectory() as d:
            f = Path(d) / "a.css"
            f.write_bytes(b"\xef\xbb\xbf.ui-btn {\r\n  color: red;\r\n}\r\n")
            g = Path(d) / "b.css"
            g.write_bytes(b".ui-btn {\n}\n")
            self.assertEqual(migrate.main(["--rules", str(HERE / "rules.json"), d]), 0)
            self.assertEqual(f.read_bytes(), b"\xef\xbb\xbf.cherrie-btn {\r\n  color: red;\r\n}\r\n")
            self.assertEqual(g.read_bytes(), b".cherrie-btn {\n}\n")


class SkipAndLimit(unittest.TestCase):
    def test_build_dirs_and_big_files_are_skipped(self):
        with tempfile.TemporaryDirectory() as d:
            for name in ("dist", "build", ".next", "coverage", "node_modules"):
                (Path(d) / name).mkdir()
                (Path(d) / name / "x.css").write_text(".ui-btn{}", encoding="utf-8")
            big = Path(d) / "big.css"
            big.write_text(".ui-btn{}" + " " * (migrate.MAX_BYTES + 1), encoding="utf-8")
            ok = Path(d) / "ok.css"
            ok.write_text(".ui-btn{}", encoding="utf-8")
            self.assertEqual(migrate.main(["--rules", str(HERE / "rules.json"), d]), 0)
            self.assertEqual(ok.read_text(encoding="utf-8"), ".cherrie-btn{}")
            self.assertTrue(big.read_text(encoding="utf-8").startswith(".ui-btn{}"))
            for name in ("dist", "build", ".next", "coverage", "node_modules"):
                self.assertEqual((Path(d) / name / "x.css").read_text(encoding="utf-8"), ".ui-btn{}", name)

    def test_install_dirs_are_skipped_and_noted(self):
        import contextlib
        import io
        with tempfile.TemporaryDirectory() as d:
            for name in ("armatura", "cherrie", "web/armatura"):
                (Path(d) / name).mkdir(parents=True)
                (Path(d) / name / "x.css").write_text(".ui-btn{}", encoding="utf-8")
            ok = Path(d) / "ok.css"
            ok.write_text(".ui-btn{}", encoding="utf-8")
            buf = io.StringIO()
            with contextlib.redirect_stdout(buf):
                self.assertEqual(migrate.main(["--rules", str(HERE / "rules.json"), d]), 0)
            self.assertEqual(ok.read_text(encoding="utf-8"), ".cherrie-btn{}")
            for name in ("armatura", "cherrie", "web/armatura"):
                self.assertEqual((Path(d) / name / "x.css").read_text(encoding="utf-8"), ".ui-btn{}", name)
            self.assertIn("설치 폴더라 건너뛴 폴더 3개", buf.getvalue())
            # 그 폴더를 경로로 직접 주면 node_modules 처럼 안을 본다
            with contextlib.redirect_stdout(io.StringIO()):
                self.assertEqual(migrate.main(["--rules", str(HERE / "rules.json"), str(Path(d) / "armatura")]), 0)
            self.assertEqual((Path(d) / "armatura" / "x.css").read_text(encoding="utf-8"), ".cherrie-btn{}")


class AtomicWrite(unittest.TestCase):
    def test_unwritable_target_stops_before_any_write(self):
        import os
        with tempfile.TemporaryDirectory() as d:
            a = Path(d) / "a.css"
            b = Path(d) / "b.css"
            a.write_text(".ui-btn{}", encoding="utf-8")
            b.write_text(".ui-btn{}", encoding="utf-8")
            os.chmod(b, 0o444)
            try:
                if os.access(b, os.W_OK):
                    self.skipTest("읽기 전용을 지킬 수 없는 환경(root)")
                rc = migrate.main(["--rules", str(HERE / "rules.json"), d])
                self.assertEqual(rc, 1)
                self.assertEqual(a.read_text(encoding="utf-8"), ".ui-btn{}")
            finally:
                os.chmod(b, 0o644)


if __name__ == "__main__":
    unittest.main(verbosity=1)
