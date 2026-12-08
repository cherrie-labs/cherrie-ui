#!/usr/bin/env python3
"""build_rules.py 시험: python3 scripts/test_build_rules.py (임시 폴더에만 쓴다. 저장소 dist/ 는 건드리지 않는다)."""
import re
import sys
import tempfile
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import build_rules as br  # noqa: E402
import check_spacing as cs  # noqa: E402

ROOT = HERE.parent


class RenderTest(unittest.TestCase):
    def test_every_source_section_is_found(self):
        text = br.render()
        for _, title, _, label, _ in br.SOURCES:
            self.assertIn(f"\n## {label}\n", text, title)
        self.assertTrue(text.startswith("# Armatura 규칙 요약\n"))
        self.assertIn(br.GENERATED, text.split("\n")[2])

    def test_using_sections_are_verbatim(self):
        # USING.md 의 절은 원본 경로 표시만 붙여 그대로 옮긴다. 3단계의 넣는 법 표도 들어간다
        text = br.render()
        using = (ROOT / "USING.md").read_text(encoding="utf-8")
        for title, level in (("먼저 읽을 것", 2), ("3. 프로젝트에 넣는다", 3), ("4. 밀도와 폭을 고른다", 3), ("5. 화면을 짠다", 3), ("하지 말 것", 2)):
            self.assertIn(br.origin_paths(br.section(using, title, level, "USING.md")), text, title)
        self.assertIn("| React·Vue·Svelte |", text)

    def test_readme_spacing_and_state_color_are_included(self):
        text = br.render()
        for token in ("gap-tight", "gap-item", "gap-group", "gap-block", "gap-section", "pad-box-block", "pad-box-inline", "pad-row-block",
                      "success-soft", "danger-text"):
            self.assertIn(f"`{token}`", text, token)
        self.assertIn("\n## 글자\n", text)
        self.assertIn("| `body-sm` | 13/20 |", text)  # 「글자」 항목 안 표도 옮긴다

    def test_repo_paths_are_marked_as_origin(self):
        # 제품 루트에 놓이는 파일이라 원본 경로는 「<Armatura 원본>/」으로 시작한다. 제품 쪽 경로·이름은 그대로다
        text = br.render()
        reading = text.split("\n## 먼저 읽을 것\n", 1)[1].split("\n## ", 1)[0]
        for path in ("docs/principles.md", "docs/foundations/", "components/<이름>/README.md", "components/Template*/", "patterns.md", "copy.md"):
            self.assertIn(f"`{br.ORIGIN}/{path}`", reading, path)
        self.assertNotIn("1. `docs/principles.md`", text)
        for kept in ("`vendor/armatura/`", "`armatura.css`", "`preview.html`", "`https://cdn.jsdelivr.net/"):
            self.assertIn(kept, text)
        self.assertEqual(br.origin_paths("```\nscripts/build_dist.py `README.md`\n```"), "```\nscripts/build_dist.py `README.md`\n```")

    def test_readme_principles_keep_first_sentence_only(self):
        self.assertEqual(br.first_sentence("- 첫 문장은 서른 자를 넘기려고 이렇게 길게 늘여서 쓴 문장이다. 둘째 문장이다."),
                         "- 첫 문장은 서른 자를 넘기려고 이렇게 길게 늘여서 쓴 문장이다.")
        # 코드·낫표·괄호 안의 마침표에서 자르지 않는다
        self.assertEqual(br.first_sentence("- `a.b` 를 쓰는 자리는 모두 이렇게 길게 적어서 서른 자를 넘긴다. 끝."),
                         "- `a.b` 를 쓰는 자리는 모두 이렇게 길게 적어서 서른 자를 넘긴다.")
        self.assertEqual(br.first_sentence("- 「맞지 않습니다. 확인해 주세요.」로 쓰고 사과로 끝내지 않는 문장이다. 끝."),
                         "- 「맞지 않습니다. 확인해 주세요.」로 쓰고 사과로 끝내지 않는 문장이다.")
        # 굵은 머리말만으로는 규칙이 안 읽히니 다음 문장까지
        self.assertEqual(br.first_sentence("- **머리말.** 설명이다. 덧붙임."), "- **머리말.** 설명이다.")
        # 이어지는 줄은 한 줄로 붙인다
        self.assertEqual(br.first_sentence("- 앞 문장을 두 줄에 걸쳐 쓰고 서른 자를 넘기게\n  뒤를 잇는다. 끝."),
                         "- 앞 문장을 두 줄에 걸쳐 쓰고 서른 자를 넘기게 뒤를 잇는다.")

    def test_short_or_exception_sentence_brings_the_next(self):
        # 짧은 첫 문장은 따를 행동이 없으니 둘째 문장까지
        self.assertEqual(br.first_sentence("- 주제에서 출발한다. 색은 제품의 세계에서 가져온다. 셋째."),
                         "- 주제에서 출발한다. 색은 제품의 세계에서 가져온다.")
        # 둘째 문장이 예외를 말하면 함께 옮긴다(docs/foundations/accessibility.md 접근성 control-border)
        src = (ROOT / "docs/foundations/accessibility.md").read_text(encoding="utf-8")
        item = next(i for i in br.items(br.section(src, "접근성", 2, "docs/foundations/accessibility.md")) if "control-border" in i)
        self.assertIn("사용자 결정에 따른 예외다", br.first_sentence(item))
        text = br.render()
        for line in ("- 사람이 아는 이름으로 부른다. 「웹훅 설정」 대신 「알림 받을 곳」.", "- 주제에서 출발한다. 색, 사진, 글꼴 변형은 그 제품의 세계에서 가져온다."):
            self.assertIn(line, text)

    def test_sample_only_notes_stay_out(self):
        text = br.render()
        for sample in ("샘플 README", "샘플에서 실패", "CHANGELOG 「글자 단추"):
            self.assertNotIn(sample, text)

    def test_every_spacing_check_is_listed(self):
        text = br.render()
        for name in cs.CHECKS:
            self.assertIn(f"- **{name}** — ", text)

    def test_missing_source_heading_fails(self):
        with self.assertRaises(br.SourceError):
            br.section("# 제목\n\n## 다른 절\n", "없는 절", 2, "시험.md")
        # 코드 블록 안의 「## 」 줄은 제목이 아니다
        body = br.section("## 가\n```\n## 나\n```\n본문\n## 다\n", "가", 2, "시험.md")
        self.assertIn("본문", body)


class StaleTest(unittest.TestCase):
    def test_repo_file_is_fresh(self):
        self.assertEqual(br.main(["--check"]), 0, "dist/AGENTS.armatura.md 가 낡았다. python3 scripts/build_rules.py")

    def test_check_catches_stale_and_missing(self):
        with tempfile.TemporaryDirectory() as d:
            self.assertEqual(br.main(["--check", "-o", d]), 1)  # 파일이 없다
            self.assertEqual(br.main(["-o", d]), 0)
            self.assertEqual(br.main(["--check", "-o", d]), 0)
            path = Path(d) / br.NAME
            path.write_text(path.read_text(encoding="utf-8").replace("하지 말 것", "하지 말 것(옛 글)"), encoding="utf-8")
            self.assertEqual(br.main(["--check", "-o", d]), 1)


class PasteTest(unittest.TestCase):
    """USING.md 「AI 도구에 붙여 넣기」 안내문이 가리키는 원본 파일이 실제로 있는지 본다"""

    def test_paste_paths_exist(self):
        using = (ROOT / "USING.md").read_text(encoding="utf-8")
        body = br.section(using, "AI 도구에 붙여 넣기", 2, "USING.md")
        prompt = re.search(r"```text\n(.*?)\n```", body, re.S)
        self.assertIsNotNone(prompt, "안내문 코드 블록(```text)이 없다")
        text = prompt.group(1)
        # 「~/Documents/projects/armatura/」 뒤나 낱말 앞의 원본 상대 경로(dist/…, components/…/, scripts/…)와 대문자 .md 파일
        text = text.replace("~/Documents/projects/armatura/", "")
        paths = set(re.findall(r"(?<![\w/~.:@])((?:[a-z_]+/)+[\w.*]*/?|[A-Z]+(?:\.[a-z]+)?\.md)", text))
        # 안내문의 네 단계(가져오기 · 규칙 읽기 · 견본에서 시작 · 검사)가 가리키는 파일
        for p in ("USING.md", "docs/principles.md", "docs/foundations/", "dist/AGENTS.armatura.md", "components/Template*/", "scripts/check_spacing.py"):
            self.assertIn(p.rstrip("/"), {x.rstrip("/") for x in paths} | {x.split("armatura/", 1)[-1] for x in paths}, p)
        for p in sorted(paths):
            if p in ("AGENTS.md", "CLAUDE.md", "AGENTS.armatura.md"):  # 가져다 쓰는 프로젝트 쪽 파일
                continue
            matches = list(ROOT.glob(p.rstrip("/") or p))
            self.assertTrue(matches, f"안내문의 {p} 가 원본에 없다")


class GettingStartedIdsTest(unittest.TestCase):
    """문서 사이트 시작하기 쪽의 절 id. 새로 더한 두 절은 고정 id 라 전부터 있던 절의 번호 id(밖에 남은 링크)가 밀리지 않는다"""

    def test_using_section_ids_are_stable(self):
        sys.path.insert(0, str(ROOT / "examples" / "sample-site" / "system"))
        import guides
        ids = {s["title"]: s["id"] for s in guides.using()["sections"]}
        self.assertEqual(ids, {"AI 도구에 붙여 넣기": "u-paste", "먼저 읽을 것": "u-1", "절차": "u-2",
                               "내 코드가 규칙을 지키나": "u-check", "아티팩트에서": "u-3", "하지 말 것": "u-4"})
        js = (ROOT / "examples" / "sample-site" / "system" / "assets" / "foundations.js").read_text(encoding="utf-8")
        self.assertIn("getting-started.html#u-check", js)


if __name__ == "__main__":
    unittest.main()
