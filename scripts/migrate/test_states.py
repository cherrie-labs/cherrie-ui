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
    def test_chat_part_labels(self):
        # 헤드리스 대화 묶음이 클래스 없이 찾는 부위 이름표를 단다(이미 있으면 그대로, 변형 클래스는 아니다)
        self.assertEqual(conv('<div class="cherrie-chat__msg cherrie-chat__msg--user">'), '<div data-cherrie-part="message" class="cherrie-chat__msg cherrie-chat__msg--user">')
        self.assertEqual(conv('<p class="cherrie-chat__text">안녕</p>'), '<p data-cherrie-part="text" class="cherrie-chat__text">안녕</p>')
        self.assertEqual(conv('<button type="button" class="cherrie-btn cherrie-btn--sm cherrie-composer__stop">'), '<button type="button" data-cherrie-part="stop" class="cherrie-btn cherrie-btn--sm cherrie-composer__stop">')
        self.assertEqual(conv('<button class="cherrie-chat__retry">'), '<button data-cherrie-part="retry" class="cherrie-chat__retry">')
        done = '<div data-cherrie-part="message" class="cherrie-chat__msg">'
        self.assertEqual(conv(done), done, '두 번 돌려도 같다')
        for other in ['<div class="cherrie-chat__msg--user">', '<div class="cherrie-chat__meta">', '.cherrie-chat__msg { x: y }']:
            self.assertEqual(conv(other), other)
        self.assertEqual(states.convert_states('<div class="cherrie-chat__msg"><p class="cherrie-chat__text">', RULES)[1]["part"], 2)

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
        self.assertEqual(conv(".cherrie-listbox__option[data-active] { x: y }"), ".cherrie-listbox__option[data-highlighted] { x: y }")
        self.assertEqual(conv('o.setAttribute("data-active", ""); // option'), 'o.setAttribute("data-highlighted", ""); // option')
        self.assertEqual(conv("data-active-color"), "data-active-color")

    def test_stepper_root_number_becomes_step(self):
        self.assertEqual(conv('<ol class="cherrie-stepper" data-current="2">'), '<ol class="cherrie-stepper" data-step="2">')
        self.assertEqual(conv("el.setAttribute('data-current', '1')"), "el.setAttribute('data-current', '1')")
        for text in ('<li aria-current="step">', '<li data-current>', '<li data-current="page">'):
            self.assertEqual(conv(text), text, text)

    def test_alertdialog_without_cancel_part(self):
        bad = '<dialog class="cherrie-overlay" role="alertdialog"><button class="cherrie-btn--danger">x</button></dialog>'
        self.assertEqual(states.notices(bad, RULES), {"alertdialog-cancel": 1})
        ok = bad.replace('<button', '<button data-cherrie-part="cancel">c</button><button')
        self.assertEqual(states.notices(ok, RULES), {})

    def test_active_converts_only_in_listbox_context(self):
        self.assertEqual(conv('.cherrie-select__option[data-active] { x: y }'), '.cherrie-select__option[data-highlighted] { x: y }')
        self.assertEqual(conv('<li role="option" data-active>'), '<li role="option" data-highlighted>')
        for line in ('n.setAttribute("data-active", "")', '.bar[data-active] { x: y }'):
            self.assertEqual(conv(line), line, line)
            self.assertEqual(states.notices(line, RULES), {"data-active": 1})

    def test_filter_toggle_active_is_left_and_reported(self):
        line = '<button class="cherrie-filter-bar__sheet-toggle" data-active>필터 2</button>'
        self.assertEqual(conv(line), line)
        self.assertEqual(states.notices(line, RULES), {"filter-toggle-active": 1})

    def test_dataset_reads_are_reported_not_changed(self):
        for text in ('const s = el.dataset.state;', 'row.dataset.loading = "1"', "n.dataset['active']", 'el.dataset["state"]'):
            self.assertEqual(conv(text), text, text)
            self.assertEqual(states.notices(text, RULES), {"dataset": 1}, text)
        self.assertEqual(states.notices("el.dataset.statusText", RULES), {})

    def test_get_attribute_reads_are_reported(self):
        for text in ('el.getAttribute("data-state") === "closing"', 'el.removeAttribute("data-state")'):
            self.assertEqual(states.notices(text, RULES), {"data-state": 1}, text)

    def test_valued_data_open_is_reported(self):
        for text in ('<i data-open="false">', 'tip.setAttribute("data-open", String(on))', "tip.setAttribute('data-open', 'false')"):
            self.assertEqual(states.notices(text, RULES), {"data-open-value": 1}, text)
        for ok in ('<i data-open>', 'tip.toggleAttribute("data-open", on)', '<i data-open-delay="300">'):
            self.assertEqual(states.notices(ok, RULES), {}, ok)

    def test_tooltip_side_class_is_reported(self):
        self.assertEqual(states.notices('<span class="cherrie-tooltip cherrie-tooltip--bottom cherrie-tooltip--end">', RULES), {"tooltip-side-class": 2})
        for ok in ('<span class="cherrie-tooltip" data-side="bottom">', '.cherrie-tooltip--bottomish', 'cherrie-tooltip-anchor'):
            self.assertEqual(states.notices(ok, RULES), {}, ok)

    def test_idempotent(self):
        once = conv('<li role="option" data-state="done" data-active><b data-state="closing"></b>')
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
        bad = '<dialog class="cherrie-overlay"><div><button class="cherrie-btn cherrie-btn--danger">삭제</button><i data-cherrie-part="cancel"></i></div></dialog>'
        self.assertEqual(states.notices(bad, RULES), {"alertdialog-missing": 1})
        ok = bad.replace('<dialog class="cherrie-overlay">', '<dialog class="cherrie-overlay" role="alertdialog">')
        self.assertEqual(states.notices(ok, RULES), {})
        plain = '<dialog class="cherrie-overlay"><button class="cherrie-btn">확인</button></dialog>'
        self.assertEqual(states.notices(plain, RULES), {})

    def test_two_dialogs_counted_separately(self):
        one = '<dialog><b class="cherrie-btn--danger" data-cherrie-part="cancel"></b></dialog>'
        self.assertEqual(states.notices(one + one, RULES), {"alertdialog-missing": 2})


class ThroughMigrate(unittest.TestCase):
    def test_convert_counts_state_changes(self):
        rules = migrate.load_rules()
        out, counts, _, _ = migrate.convert('<li role="option" data-state="done" data-active>', rules)
        self.assertEqual(out, '<li role="option" data-status="done" data-highlighted>')
        self.assertEqual(counts["state"], 2)

    def test_leftover_goes_to_notes(self):
        rules = migrate.load_rules()
        out, _, _, notes = migrate.convert('el.getAttribute("data-state")', rules)
        self.assertEqual(out, 'el.getAttribute("data-state")')
        self.assertEqual(sum(sum(c.values()) for k, c in notes.items() if k.startswith("상태 속성")), 1)


if __name__ == "__main__":
    unittest.main()
