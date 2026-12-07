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
        text = br.render()
        using = (ROOT / "USING.md").read_text(encoding="utf-8")
        self.assertIn(br.section(using, "4. 밀도와 폭을 고른다", 3, "USING.md"), text)
        for item in br.items(br.section(using, "하지 말 것", 2, "USING.md")):
            self.assertIn(item, text)

    def test_readme_principles_keep_first_sentence_only(self):
        self.assertEqual(br.first_sentence("- 첫 문장이다. 둘째 문장이다."), "- 첫 문장이다.")
        # 코드·낫표·괄호 안의 마침표에서 자르지 않는다
        self.assertEqual(br.first_sentence("- `a.b` 를 쓴다. 끝."), "- `a.b` 를 쓴다.")
        self.assertEqual(br.first_sentence("- 「맞지 않습니다. 확인해 주세요.」로 쓴다. 끝."), "- 「맞지 않습니다. 확인해 주세요.」로 쓴다.")
        # 굵은 머리말만으로는 규칙이 안 읽히니 다음 문장까지
        self.assertEqual(br.first_sentence("- **머리말.** 설명이다. 덧붙임."), "- **머리말.** 설명이다.")
        # 이어지는 줄은 한 줄로 붙인다
        self.assertEqual(br.first_sentence("- 앞\n  뒤다. 끝."), "- 앞 뒤다.")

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
        for p in ("USING.md", "README.md", "dist/AGENTS.armatura.md", "components/Template*/", "scripts/check_spacing.py"):
            self.assertIn(p.rstrip("/"), {x.rstrip("/") for x in paths} | {x.split("armatura/", 1)[-1] for x in paths}, p)
        for p in sorted(paths):
            if p in ("AGENTS.md", "CLAUDE.md", "AGENTS.armatura.md"):  # 가져다 쓰는 프로젝트 쪽 파일
                continue
            matches = list(ROOT.glob(p.rstrip("/") or p))
            self.assertTrue(matches, f"안내문의 {p} 가 원본에 없다")


if __name__ == "__main__":
    unittest.main()
