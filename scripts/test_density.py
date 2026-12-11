"""밀도 빌드 검사(density.check) 시험: python3 scripts/test_density.py
tokens.json 을 메모리에서만 고쳐, 검사 일곱이 저마다 어긴 경우를 잡는지 본다. 낸 선택자와 블록 모양도 본다. 저장소 파일은 쓰지 않는다."""
import copy
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import density  # noqa: E402
from tokens_lib import load  # noqa: E402

DOC = load()


def errors(doc, lines_hook=None):
    """doc 으로 블록을 만들고 검사한다. lines_hook 은 낸 줄을 바꿔 순서 검사를 시험한다."""
    refs = density.check_refs(doc)
    if refs:
        return refs
    lines, blocks = density.build(doc)
    if lines_hook:
        lines = lines_hook(lines)
    return density.check(doc, lines, blocks)


def role(doc, name):
    return next(r for r in doc["density"]["roles"] if r["name"] == name)


class DensityCheckTest(unittest.TestCase):
    def broken(self, edit):
        doc = copy.deepcopy(DOC)
        edit(doc)
        return doc

    def assertCaught(self, errs, tag):
        self.assertTrue(any(e.startswith(tag) for e in errs), f"{tag} 를 잡지 못했다: {errs}")

    def test_current_tokens_pass(self):
        self.assertEqual(errors(DOC), [])

    def test_1_same_variable_set(self):
        # compact 기본 블록에서 변수 하나가 빠지면 :root 값이 compact 를 덮는다
        lines, blocks = density.build(DOC)
        cut = [(g, lv, [d for d in decls if d[0] != "--cherrie-gap-item"] if (g, lv) == ("base", "compact") else decls) for g, lv, decls in blocks]
        self.assertCaught(density.check(DOC, lines, cut), "[1 변수 집합]")

    def test_2_order(self):
        # data-width 규칙을 밀도 블록 앞으로 옮기면 실패한다
        def hook(lines):
            width = [l for l in lines if "data-width=" in l and "{" in l]
            rest = [l for l in lines if l not in width]
            return width + rest
        self.assertCaught(errors(DOC, hook), "[2 순서]")

    def test_3_missing_token_and_off_scale(self):
        self.assertCaught(errors(self.broken(lambda d: role(d, "gap-block")["values"].update(compact="{space-7}"))), "[3 참조]")
        self.assertCaught(errors(self.broken(lambda d: role(d, "gap-block")["values"].update(compact="14px"))), "[3 참조]")
        self.assertCaught(errors(self.broken(lambda d: role(d, "copy-body")["values"].update(compact="body-huge"))), "[3 참조]")

    def test_4_section_twice_block(self):
        self.assertCaught(errors(self.broken(lambda d: role(d, "gap-section")["values"].update(regular="{space-24}"))), "[4 1:2]")

    def test_5_heading_order(self):
        # 절 제목을 카드 제목보다 작게
        self.assertCaught(errors(self.broken(lambda d: role(d, "heading-section")["values"].update(regular="body-sm"))), "[5 제목 순서]")

    def test_5_heading_order_narrow(self):
        # heading-3 의 좁은 폭 값(17)이 없으면 compact 읽는 글 h3(16)와 좁은 폭 본문(16)이 같아진다. 넓은 폭은 통과한다
        def drop(d):
            st = next(s for g in d["type"]["groups"] for s in g["styles"] if s["name"] == "heading-3")
            del st["narrow"]
        errs = errors(self.broken(drop))
        self.assertCaught(errs, "[5 제목 순서] compact 좁은 폭")
        self.assertFalse(any("넓은 폭" in e for e in errs), errs)

    def test_6_floating_list(self):
        def drop(d):
            d["density"]["floating"]["selectors"] = [s for s in d["density"]["floating"]["selectors"] if s != ".cherrie-listbox"]
        self.assertCaught(errors(self.broken(drop)), "[6 뜨는 면]")
        self.assertCaught(errors(self.broken(lambda d: d["density"]["floating"]["selectors"].append(".cherrie-no-such-thing"))), "[6 뜨는 면]")

    def test_6_floating_outside_base_must_be_declared(self):
        # 00-base.css 목록에도 outsideBase 에도 없는 클래스(src/css 에는 있다)를 넣으면 실패한다
        errs = errors(self.broken(lambda d: d["density"]["floating"]["selectors"].append(".cherrie-card")))
        self.assertCaught(errs, "[6 뜨는 면] density.floating.selectors 의 .cherrie-card 가 00-base.css 목록에도")

    def test_7_read_lead_not_below_prose(self):
        def edit(d):
            d["density"]["frames"]["read"]["roles"]["copy-lead"] = {"compact": "body", "regular": "body-sm", "spacious": "body-xl"}
        self.assertCaught(errors(self.broken(edit)), "[7 읽는 쪽] regular")

    def test_7_reads_emitted_block(self):
        # 틀 블록을 tokens.css 에서 빼면 tokens.json 값이 맞아도 실패한다
        lines, blocks = density.build(DOC)
        cut = [l for l in lines if not l.startswith('.cherrie-page[data-frame="read"]')]
        self.assertCaught(density.check(DOC, cut, blocks), "[7 읽는 쪽] tokens.css 에")
        # 틀 블록이 copy-lead 를 바꿔 끼우지 않으면(낸 선언이 빠지면) regular 의 쪽 머리 설명(14)이 본문(16)보다 작다
        cut = [(g, lv, [x for x in decls if not x[0].startswith("--cherrie-copy-lead")] if g == "frame:read" else decls) for g, lv, decls in blocks]
        self.assertCaught(density.check(DOC, lines, cut), "[7 읽는 쪽] regular")

    def test_5_runs_in_read_frame(self):
        # read 틀의 절 제목을 compact 에서도 heading-prose-2 로 두면 쪽 제목(heading-2)과 같아진다
        def edit(d):
            d["density"]["frames"]["read"]["roles"]["heading-section"]["compact"] = "heading-prose-2"
        errs = errors(self.broken(edit))
        self.assertCaught(errs, "[5 제목 순서] compact read 틀 넓은 폭")
        self.assertFalse(any("read 틀" not in e for e in errs), errs)


class DensityCssTest(unittest.TestCase):
    """낸 선택자와 블록 모양."""

    def test_page_roles_only_on_page_scope(self):
        # 섬(아무 요소의 data-density)은 쪽 여백 역할을 다시 선언하지 않는다
        _, blocks = density.build(DOC)
        page = {"--cherrie-page-gutter", "--cherrie-page-pad-top", "--cherrie-page-pad-bottom"}
        for g, lv, decls in blocks:
            names = {k.removesuffix("-narrow") for k, _ in decls}
            if g.endswith(":page"):
                self.assertTrue(names <= page, (g, lv, names - page))
            else:
                self.assertFalse(names & page, (g, lv, names & page))
        self.assertEqual(density.selector(DOC["density"], "compact", "page"),
                         'html[data-density="compact"],\n.cherrie-page[data-density="compact"]')

    def test_floating_selector_nearest_ancestor(self):
        sel = density.floating_selector(DOC["density"], "regular")
        self.assertEqual(len(sel), 1)
        # 자신에 data-density 를 단 뜨는 면과, spacious 안 다른 밀도 섬 속 뜨는 면은 빼고, 바깥(조상) compact 는 따지지 않는다
        self.assertTrue(sel[0].startswith('[data-density="spacious"] :is(.cherrie-dialog'))
        self.assertTrue(sel[0].endswith(':not([data-density]):not([data-density="spacious"] [data-density]:not([data-density="spacious"]) *)'))
        self.assertNotIn('[data-density="compact"] *', sel[0])
        self.assertEqual(density.floating_selector(DOC["density"], "compact"), [])

    def test_frame_block(self):
        lines, _ = density.build(DOC)
        at = lines.index('.cherrie-page[data-frame="read"] {')
        body = lines[at + 1:lines.index("}", at)]
        self.assertIn("  --cherrie-heading-section-size: var(--cherrie-read-heading-section-size);", body)
        self.assertIn("  --cherrie-copy-lead: var(--cherrie-read-copy-lead);", body)

if __name__ == "__main__":
    unittest.main(verbosity=2)
