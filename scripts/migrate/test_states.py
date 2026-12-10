"""states.py 시험: 상태 속성 변환 규칙과 알림. 실제 rules.json 을 읽는다.

  python3 scripts/migrate/test_states.py
"""
import sys
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

import migrate  # noqa: E402
import states  # noqa: E402

RULES = migrate.load_rules().state


def conv(text):
    return states.convert_states(text, RULES)[0]


class ConvertStates(unittest.TestCase):
    def test_closing_attribute_becomes_valueless(self):
        self.assertEqual(conv('<dialog data-state="closing">'), "<dialog data-closing>")
        self.assertEqual(conv(".a[data-state=\"closing\"] .b { x: y }"), ".a[data-closing] .b { x: y }")
        self.assertEqual(conv("<i data-state='closing'>"), "<i data-closing>")

    def test_closing_call_in_script(self):
        self.assertEqual(conv('el.setAttribute("data-state", "closing");'), 'el.setAttribute("data-closing", "");')
        self.assertEqual(conv("el.setAttribute('data-state','closing')"), "el.setAttribute('data-closing','')")

    def test_progress_values_move_to_status(self):
        self.assertEqual(conv('<li data-state="done">'), '<li data-status="done">')
        self.assertEqual(conv('<li data-state="error"><li data-state="new">'), '<li data-status="error"><li data-status="new">')
        self.assertEqual(conv('.a[data-state="current"] { x: y }'), '.a[data-status="current"] { x: y }')
        self.assertEqual(conv('s.setAttribute("data-state", "streaming")'), 's.setAttribute("data-status", "streaming")')

    def test_error_and_closing_stay_separate(self):
        # 같은 요소에 두 상태가 함께 남는다
        self.assertEqual(conv('<li data-state="error" class="x">'), '<li data-status="error" class="x">')

    def test_unlisted_values_and_name_only_reads_are_left(self):
        for text in ('<li data-state="weird">', 'el.getAttribute("data-state")', 'el.removeAttribute("data-state")', 'el.setAttribute("data-state", s)'):
            self.assertEqual(conv(text), text, text)

    def test_value_prefix_does_not_match(self):
        self.assertEqual(conv('<li data-state="doneness">'), '<li data-state="doneness">')

    def test_other_attributes_with_the_same_stem_are_left(self):
        for text in ('<a data-state-x="done">', '<a data-statement="done">', '<a x-data-state="done">'):
            self.assertEqual(conv(text), text, text)

    def test_active_becomes_highlighted(self):
        self.assertEqual(conv(".o[data-active] { x: y }"), ".o[data-highlighted] { x: y }")
        self.assertEqual(conv('n.setAttribute("data-active", "")'), 'n.setAttribute("data-highlighted", "")')
        self.assertEqual(conv("data-active-color"), "data-active-color")

    def test_stepper_root_number_becomes_step(self):
        self.assertEqual(conv('<ol class="cherrie-stepper" data-current="2">'), '<ol class="cherrie-stepper" data-step="2">')
        self.assertEqual(conv("el.setAttribute('data-current', '1')"), "el.setAttribute('data-current', '1')")
        for text in ('<li aria-current="step">', '<li data-current>', '<li data-current="page">'):
            self.assertEqual(conv(text), text, text)

    def test_filter_toggle_active_is_left_and_reported(self):
        line = '<button class="cherrie-filter-bar__sheet-toggle" data-active>필터 2</button>'
        self.assertEqual(conv(line), line)
        self.assertEqual(states.notices(line, RULES), {"filter-toggle-active": 1})
        self.assertEqual(conv(line + '\n<li data-active>'), line + '\n<li data-highlighted>')

    def test_idempotent(self):
        once = conv('<li data-state="done" data-active><b data-state="closing"></b>')
        self.assertEqual(conv(once), once)


class Notices(unittest.TestCase):
    def test_leftover_data_state_is_reported(self):
        self.assertEqual(states.notices('el.getAttribute("data-state")', RULES), {"data-state": 1})
        self.assertEqual(states.notices('<li data-state="done">', RULES), {"data-state": 1})
        self.assertEqual(states.notices('<li data-status="done">', RULES), {})

    def test_data_loading_is_reported_but_not_its_text_attribute(self):
        self.assertEqual(states.notices("<div data-loading>", RULES), {"data-loading": 1})
        self.assertEqual(states.notices('<div data-loading-text="x">', RULES), {})

    def test_danger_dialog_without_alertdialog(self):
        bad = '<dialog class="cherrie-overlay"><div><button class="cherrie-btn cherrie-btn--danger">삭제</button></div></dialog>'
        self.assertEqual(states.notices(bad, RULES), {"alertdialog-missing": 1})
        ok = bad.replace('<dialog class="cherrie-overlay">', '<dialog class="cherrie-overlay" role="alertdialog">')
        self.assertEqual(states.notices(ok, RULES), {})
        plain = '<dialog class="cherrie-overlay"><button class="cherrie-btn">확인</button></dialog>'
        self.assertEqual(states.notices(plain, RULES), {})

    def test_two_dialogs_counted_separately(self):
        one = '<dialog><b class="cherrie-btn--danger"></b></dialog>'
        self.assertEqual(states.notices(one + one, RULES), {"alertdialog-missing": 2})


class ThroughMigrate(unittest.TestCase):
    def test_convert_counts_state_changes(self):
        rules = migrate.load_rules()
        out, counts, _, _ = migrate.convert('<li data-state="done" data-active>', rules)
        self.assertEqual(out, '<li data-status="done" data-highlighted>')
        self.assertEqual(counts["state"], 2)

    def test_leftover_goes_to_notes(self):
        rules = migrate.load_rules()
        out, _, _, notes = migrate.convert('el.getAttribute("data-state")', rules)
        self.assertEqual(out, 'el.getAttribute("data-state")')
        self.assertEqual(sum(sum(c.values()) for k, c in notes.items() if k.startswith("상태 속성")), 1)


if __name__ == "__main__":
    unittest.main()
