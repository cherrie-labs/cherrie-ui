"""템플릿 쪽의 목록(build.py folder_entries · template_categories)을 시험한다.

    python3 examples/sample-site/system/test_templates.py

임시 components/ 폴더에 견본을 만들어, 공용 목록 파일 없이 README 둘째 줄 분류 주석만으로
새 Template* 폴더가 목록·분류 탭에 들어가는지, 주석이 없거나 값을 모르면 build.py 가 멈추는지 본다."""
import sys
import tempfile
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

import build  # noqa: E402

PREVIEW = '<!-- @dsCard group="Templates" height=800 page -->\n<!doctype html>\n<html lang="ko"{density}><head></head><body></body></html>\n'
COMP_PREVIEW = '<!-- @dsCard group="Actions" -->\n<!doctype html>\n<html lang="ko"><body></body></html>\n'


def make(root, name, readme, preview):
    d = root / name
    d.mkdir()
    (d / "README.md").write_text(readme)
    (d / "preview.html").write_text(preview)


class TemplateEntries(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.root = Path(self.tmp.name)
        (self.root / "Catalog" / "thumbs").mkdir(parents=True)
        make(self.root, "Button", "단추다.\n\n## 언제 쓰나\n", COMP_PREVIEW)
        make(self.root, "TemplateAuth", "로그인 견본이다.\n<!-- template: category=auth -->\n\n## 푸는 문제\n", PREVIEW.format(density=""))

    def tearDown(self):
        self.tmp.cleanup()

    def test_new_folder_is_picked_up(self):
        make(self.root, "TemplateKanban", "칸반 보드 견본이다. 열과 카드를 둔다.\n<!-- template: category=tools -->\n\n## 화면 순서\n",
             PREVIEW.format(density=' data-density="compact"'))
        for theme in ("light", "dark"):
            (self.root / "Catalog" / "thumbs" / f"TemplateKanban-{theme}.jpg").write_bytes(b"x")
        comps, templates = build.folder_entries(self.root)
        self.assertEqual([c["name"] for c in comps], ["Button"])
        # 차례는 분류 차례(auth 가 tools 앞)
        self.assertEqual([t["name"] for t in templates], ["TemplateAuth", "TemplateKanban"])
        k = templates[1]
        self.assertEqual((k["category"], k["density"], k["densityLabel"], k["densitySet"], k["thumb"]), ("tools", "compact", "촘촘", True, True))
        # 요약은 첫 줄만(분류 주석은 요약 글이 아니다)
        self.assertEqual(k["summary"], "칸반 보드 견본이다. 열과 카드를 둔다.")
        a = templates[0]
        self.assertEqual((a["density"], a["densitySet"], a["thumb"]), ("regular", False, False))
        cats = build.template_categories(templates)
        self.assertEqual([(c["id"], c["count"]) for c in cats], [("auth", 1), ("tools", 1)])

    def test_label_drops_prefix(self):
        """화면에 보이는 이름은 폴더 이름에서 「Template」을 뗀 것이다. 폴더 이름(주소·썸네일 파일)은 그대로다."""
        _, templates = build.folder_entries(self.root)
        self.assertEqual([(t["name"], t["label"]) for t in templates], [("TemplateAuth", "Auth")])
        self.assertEqual(build.template_label("TemplateListDetail"), "ListDetail")
        # 접두어만 있는 이름은 빈 이름이 되지 않는다
        self.assertEqual(build.template_label("Template"), "Template")

    def test_missing_mark_stops(self):
        make(self.root, "TemplateNoMark", "분류 주석이 없는 견본이다.\n\n## 푸는 문제\n", PREVIEW.format(density=""))
        with self.assertRaises(SystemExit) as e:
            build.folder_entries(self.root)
        self.assertIn("TemplateNoMark", str(e.exception))

    def test_unknown_category_stops(self):
        make(self.root, "TemplateOdd", "모르는 분류 견본이다.\n<!-- template: category=poster -->\n", PREVIEW.format(density=""))
        with self.assertRaises(SystemExit) as e:
            build.folder_entries(self.root)
        self.assertIn("poster", str(e.exception))

    def test_repo_templates_all_marked(self):
        """저장소의 Template* 폴더는 모두 분류 주석이 있고 목록에 든다."""
        _, templates = build.folder_entries()
        names = sorted(p.name for p in build.COMP.iterdir() if p.name.startswith("Template") and (p / "preview.html").exists())
        self.assertEqual(sorted(t["name"] for t in templates), names)


if __name__ == "__main__":
    unittest.main()
