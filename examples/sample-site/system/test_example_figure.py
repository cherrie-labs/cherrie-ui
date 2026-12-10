"""미리보기의 그림만 보이는 예시 묶음(data-example-figure)을 시험한다.

    python3 examples/sample-site/system/test_example_figure.py

열린 대화상자·토스트를 멈춘 채 그린 묶음은 상세 쪽에서 코드 칸 없이 그림만 보여야 한다.
코드를 내면 따라 쓴 사람이 닫기·포커스 가두기가 없는 가짜 부품을 만든다(Dialog 「열린 모양」에서 본 일)."""
import sys
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

from component_doc import preview_examples  # noqa: E402

ROOT = HERE.parents[2]
LIVE = ('<div class="pv-set" data-example="삭제 확인">'
        '<span class="pv-cap">삭제 확인 — 단추로 연다</span>'
        '<button type="button" class="cherrie-btn" data-cherrie-open="d">열기</button>'
        '<dialog class="cherrie-overlay" id="d" data-cherrie="dialog"><div class="cherrie-dialog">본문</div></dialog></div>')
FIGURE = ('<div class="pv-set" data-example="열린 모양" data-example-figure{attrs}>'
          '<span class="pv-cap">열린 모양</span>'
          '<div class="cherrie-overlay"><div class="cherrie-dialog" role="dialog">본문</div></div></div>')


def page(*groups):
    return "<!doctype html><html><body>" + "".join(groups) + "</body></html>"


class ExampleFigure(unittest.TestCase):
    def test_figure_has_no_code(self):
        """양성: 그림 묶음은 코드가 비고 figure 로 표시된다. 옆의 보통 묶음은 그대로 코드가 있다."""
        ok = ' inert aria-hidden="true" data-example-note="멈춘 채 그린 그림"'
        examples, problems = preview_examples(page(LIVE, FIGURE.format(attrs=ok)))
        self.assertEqual(problems, [])
        live, figure = examples
        self.assertIn('data-cherrie="dialog"', live["source"])
        self.assertNotIn("figure", live)
        self.assertEqual(figure["source"], "")
        self.assertTrue(figure["figure"])
        self.assertEqual(figure["note"], "멈춘 채 그린 그림")

    def test_figure_needs_note_and_hidden(self):
        """음성: 설명이 없거나 inert·aria-hidden 이 빠진 그림 묶음은 문제로 남는다."""
        _, problems = preview_examples(page(FIGURE.format(attrs="")))
        self.assertTrue(any("data-example-note" in p for p in problems), problems)
        self.assertTrue(any("inert" in p for p in problems), problems)
        _, problems = preview_examples(page(FIGURE.format(attrs=' inert data-example-note="설명"')))
        self.assertTrue(any("aria-hidden" in p for p in problems), problems)

    def test_overlay_previews_mark_static_specimens(self):
        """저장소의 겹침 부품 견본(Dialog·CommandPalette·Toast·Tooltip·HoverCard)은 멈춘 모양을 그림 묶음으로 둔다."""
        for name in ("Dialog", "CommandPalette", "Toast", "Tooltip", "HoverCard"):
            html = (ROOT / "components" / name / "preview.html").read_text()
            examples, problems = preview_examples(html)
            self.assertEqual(problems, [], name)
            figures = [e for e in examples if e.get("figure")]
            self.assertEqual(len(figures), 1, name)
            self.assertTrue(any(e["source"] for e in examples if not e.get("figure")), name)


if __name__ == "__main__":
    unittest.main()
