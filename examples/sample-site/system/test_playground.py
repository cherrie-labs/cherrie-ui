"""놀이터 데이터(playground.py)를 시험한다.

    python3 examples/sample-site/system/test_playground.py

임시 components/ 폴더에 템플릿 견본을 만들어, 목록 파일 없이 build.py 가 찾은 Template* 폴더가 놀이터 불러오기에 들어가는지,
템플릿 미리보기의 standalone.js 줄이 Armatura 세 줄로 바뀌고 상대 주소가 놀이터 쪽 기준으로 바뀌는지,
견본 테마 목록이 themes/themes.json 에서 오고 CSS 가 없는 테마는 빠지는지,
미리보기에 글로 넣을 파일(playground-assets.js)이 코드가 부르는 저장소 파일을 모두 담는지 본다."""
import json
import sys
import tempfile
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

import build  # noqa: E402
import playground  # noqa: E402

PREVIEW = """<!-- @dsCard group="Templates" height=800 page -->
<!doctype html>
<html lang="ko" data-density="compact"><head>
<script src="../standalone.js"></script><meta charset="utf-8"><title>{name} — preview</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<style>body {{ margin: 0; }}</style>
</head>
<body class="cherrie-root">
<a href="#top">위로</a><a href="https://example.com/x">바깥</a>
<script src="../../examples/sample-site/shared/images.js"></script>
<script>const tpl = p => `<img src="${{p.src}}">`;</script>
</body></html>
"""


def make(root, name, readme, preview):
    d = root / name
    d.mkdir()
    (d / "README.md").write_text(readme)
    (d / "preview.html").write_text(preview)


class TemplateCode(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.root = Path(self.tmp.name)
        (self.root / "Catalog" / "thumbs").mkdir(parents=True)
        make(self.root, "TemplateKanban", "칸반 보드 견본이다.\n<!-- template: category=tools -->\n\n## 화면 순서\n", PREVIEW.format(name="TemplateKanban"))

    def tearDown(self):
        self.tmp.cleanup()

    def test_new_template_is_loadable(self):
        comps, templates = build.folder_entries(self.root)
        data = playground.build(templates, comps, {}, self.root, {})
        self.assertEqual([t["name"] for t in data["templates"]], ["TemplateKanban"])
        code = data["templates"][0]["code"]
        # 첫 줄(@dsCard)과 standalone.js 가 빠지고 Armatura 세 줄이 <style> 앞에 들어간다
        self.assertTrue(code.startswith("<!doctype html>"))
        self.assertNotIn("standalone.js", code)
        a = playground.ASSETS
        head = code[: code.index("</head>")]
        for url in (a["tokens"], a["bundleCss"], a["bundleJs"]):
            self.assertIn(f'"{url}"', head)
            self.assertLess(head.index(url), head.index("<style>"))
        self.assertEqual(a["tokens"], "../../../tokens.css")
        # 밀도는 그대로
        self.assertIn('data-density="compact"', code)

    def test_relative_urls_follow_playground(self):
        comps, templates = build.folder_entries(self.root)
        code = playground.build(templates, comps, {}, self.root, {})["templates"][0]["code"]
        # 임시 폴더 기준 components/TemplateKanban/../../examples/... → 놀이터 쪽 기준 상대 주소
        self.assertNotIn('src="../../examples/sample-site/shared/images.js"', code)
        # 쪽 안 이동·바깥 주소·스크립트 글 속 템플릿 자리는 그대로다
        self.assertIn('href="#top"', code)
        self.assertIn('href="https://example.com/x"', code)
        self.assertIn('src="${p.src}"', code)

    def test_rebase_in_repo(self):
        html = '<script src="../../examples/sample-site/shared/images.js"></script><img src="pic.png?x=1">'
        out = playground.rebase(html, build.COMP / "TemplateGallery")
        self.assertIn('src="../shared/images.js"', out)
        self.assertIn('src="../../../components/TemplateGallery/pic.png?x=1"', out)

    def test_missing_standalone_stops(self):
        with self.assertRaises(SystemExit):
            playground.template_code("TemplateX", "<!doctype html><html><head></head><body></body></html>", self.root)

    def test_examples_come_from_docs(self):
        comps = [{"name": "Button", "group": "Actions"}]
        # 그림만 보이는 묶음(figure)은 따라 쓸 코드가 없어 빠진다
        docs = {"Button": {"examples": [{"name": "변형", "title": "변형", "source": "<button class=\"cherrie-btn\">저장</button>"},
                                        {"name": "눌린 모양", "title": "눌린 모양", "source": "", "figure": True}]}}
        data = playground.build([], comps, docs, self.root, {"Actions": "동작"})
        self.assertEqual(data["examples"], [{"component": "Button", "group": "동작", "name": "변형", "title": "변형",
                                             "source": "<button class=\"cherrie-btn\">저장</button>"}])


class PreviewAssets(unittest.TestCase):
    """놀이터 미리보기는 sandbox srcdoc 이라 file:// 에서 저장소 파일을 부르지 못한다. 그 파일의 글을 미리 담는다."""

    def test_loaded_urls(self):
        html = ('<link rel="stylesheet" href="../../../tokens.css"><link rel="icon" href="x.png">'
                '<script src="../shared/images.js"></script><img src="../../../components/Catalog/thumbs/a.jpg">'
                '<link rel="stylesheet" href="https://cdn.example.com/f.css"><img src="${p.src}"><a href="../b.html">링크</a>')
        self.assertEqual(playground.loaded_urls(html),
                         ["../../../tokens.css", "../shared/images.js", "../../../components/Catalog/thumbs/a.jpg"])

    def test_repo_assets(self):
        data = {"templates": [{"code": '<script src="../shared/images.js"></script><script src="../shared/none.js"></script>'}],
                "examples": [{"source": '<img src="../../../components/Catalog/thumbs/TemplateDashboard-light.jpg">'}],
                "themes": playground.sample_themes()}
        out = playground.build_assets(data)
        a = playground.ASSETS
        for url in (a["tokens"], a["bundleCss"], a["bundleJs"], "../shared/images.js"):
            self.assertIn(url, out)
        self.assertEqual(out[a["tokens"]], (build.ROOT / "tokens.css").read_text())
        for t in data["themes"]:
            self.assertIn(t["href"], out)
        # 사진은 data: 주소, 저장소에 없는 파일은 뺀다
        self.assertTrue(out["../../../components/Catalog/thumbs/TemplateDashboard-light.jpg"].startswith("data:image/jpeg;base64,"))
        self.assertNotIn("../shared/none.js", out)

    def test_example_urls_follow_playground(self):
        comps = [{"name": "Dialog", "group": "Overlay"}]
        docs = {"Dialog": {"examples": [{"name": "큰", "title": "큰", "source": '<img src="../Catalog/thumbs/a.jpg"><a href="preview.html">새 탭</a>'}]}}
        src = playground.build([], comps, docs, build.COMP, {})["examples"][0]["source"]
        self.assertIn('src="../../../components/Catalog/thumbs/a.jpg"', src)
        self.assertIn('href="../../../components/Dialog/preview.html"', src)


class SampleThemes(unittest.TestCase):
    def test_none_without_source(self):
        with tempfile.TemporaryDirectory() as t:
            self.assertEqual(playground.sample_themes(Path(t)), [])

    def test_reads_items_with_css(self):
        with tempfile.TemporaryDirectory() as t:
            root = Path(t)
            (root / "themes").mkdir()
            (root / "themes" / "themes.json").write_text(json.dumps({"items": [
                {"id": "ink", "name": "먹", "summary": "남색이다."},
                {"id": "ghost", "name": "없음", "summary": "CSS 가 없다."},
            ]}, ensure_ascii=False))
            (root / "themes" / "ink.css").write_text(":root {}")
            out = playground.sample_themes(root)
            self.assertEqual([x["id"] for x in out], ["ink"])
            self.assertEqual(out[0]["href"], "../../../themes/ink.css")
            self.assertEqual(out[0]["name"], "먹")


if __name__ == "__main__":
    unittest.main()
