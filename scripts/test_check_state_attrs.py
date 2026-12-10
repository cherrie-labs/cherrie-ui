#!/usr/bin/env python3
"""check_state_attrs.py 의 판정을 고정 글자로 시험하고, 지금 저장소가 통과하는지 본다.  python3 scripts/test_check_state_attrs.py"""
import subprocess
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import check_state_attrs as cs  # noqa: E402


class CheckCss(unittest.TestCase):
    def test_aria_equivalents_are_flagged(self):
        for attr in ("selected", "checked", "indeterminate", "expanded", "pressed", "current", "invalid", "busy", "disabled"):
            hits = cs.check_css("a.css", f".a[data-{attr}] {{ color: red; }}")
            self.assertEqual(len(hits), 1, attr)
            self.assertEqual(hits[0][0], 1)

    def test_old_keyboard_highlight_is_flagged(self):
        self.assertEqual(len(cs.check_css("a.css", ".o[data-active] { color: red; }")), 1)
        self.assertEqual(cs.check_css("a.css", ".o[data-highlighted] { color: red; }"), [])

    def test_attribute_with_value_and_spacing(self):
        self.assertEqual(len(cs.check_css("a.css", '.a[ data-current="2"] { x: y }')), 1)
        self.assertEqual(len(cs.check_css("a.css", ".a:not([data-disabled]) { x: y }")), 1)

    def test_states_without_aria_are_allowed(self):
        for ok in ("data-open", "data-closing", 'data-status="done"', "data-highlighted", "data-side", "data-selected-count", "data-currency"):
            self.assertEqual(cs.check_css("a.css", f".a[{ok}] {{ x: y }}"), [], ok)

    def test_aria_selectors_are_allowed(self):
        self.assertEqual(cs.check_css("a.css", '.a[aria-selected="true"], .b:checked, dialog[open] { x: y }'), [])

    def test_comments_are_ignored_and_line_is_kept(self):
        text = "/* [data-selected] 는 쓰지 않는다 */\n.a { x: y }\n.b[data-pressed] { x: y }\n"
        hits = cs.check_css("a.css", text)
        self.assertEqual([h[0] for h in hits], [3])

    def test_listed_exception_only_for_its_file(self):
        css = ".box[data-disabled] { x: y }"
        self.assertEqual(cs.check_css("date-range-input.css", css), [])
        self.assertEqual(len(cs.check_css("other.css", css)), 1)
        self.assertEqual(len(cs.check_css("date-range-input.css", ".box[data-selected] { x: y }")), 1)


class CheckOldNames(unittest.TestCase):
    def test_data_state_is_flagged_with_line(self):
        hits = cs.check_old_names('<li>\n<b data-state="closing"></b>')
        self.assertEqual([h[0] for h in hits], [2])
        self.assertEqual(len(cs.check_old_names('el.getAttribute("data-state")')), 1)

    def test_data_loading_is_flagged_but_not_its_text_attribute(self):
        self.assertEqual(len(cs.check_old_names("root.setAttribute('data-loading', '')")), 1)
        self.assertEqual(cs.check_old_names('root.getAttribute("data-loading-text")'), [])

    def test_data_active_is_flagged_anywhere(self):
        self.assertEqual(len(cs.check_old_names("toggle.setAttribute('data-active', '')")), 1)
        self.assertEqual(cs.check_old_names("data-active-color"), [])

    def test_dataset_reads_are_flagged(self):
        for text in ('el.dataset.state', 'if (row.dataset.loading) {}', 'n.dataset.active = ""', "el.dataset['state']", 'el.dataset["loading"]'):
            self.assertEqual(len(cs.check_old_names(text)), 1, text)
        for ok in ('el.dataset.stateful', 'el.dataset.statusText', 'el.dataset.closing', 'el.dataset.highlighted'):
            self.assertEqual(cs.check_old_names(ok), [], ok)

    def test_valued_data_open_is_flagged(self):
        for text in ('<span class="cherrie-tooltip" data-open="true">', "<i data-open='false'>", "<i data-open=true>"):
            self.assertEqual(len(cs.check_old_names(text)), 1, text)
        for ok in ('<span data-open>', '<i data-open-delay="300">', 'tr.hasAttribute("data-open")'):
            self.assertEqual(cs.check_old_names(ok), [], ok)

    def test_scanned_folders_include_themes_and_headless(self):
        names = {f.relative_to(cs.ROOT).parts[0] for f in cs.source_files()}
        self.assertIn("themes", names)
        self.assertIn("tools", names)
        self.assertTrue(any(f.relative_to(cs.ROOT).as_posix().startswith("tools/headless/") for f in cs.source_files()))

    def test_scripts_test_files_are_skipped(self):
        self.assertFalse(any(f.name.startswith("test_") for f in cs.source_files() if f.parent.name == "scripts"))

    def test_new_names_are_allowed(self):
        self.assertEqual(cs.check_old_names('<li data-closing data-status="error" aria-busy="true" data-busy>'), [])


class WholeRepo(unittest.TestCase):
    def test_repo_passes(self):
        r = subprocess.run([sys.executable, str(Path(cs.__file__))], capture_output=True, text=True)
        self.assertEqual(r.returncode, 0, r.stdout + r.stderr)


if __name__ == "__main__":
    unittest.main()
