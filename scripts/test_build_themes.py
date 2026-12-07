#!/usr/bin/env python3
"""build_themes.py 와 check_contrast.py 의 견본 테마 검사 시험: python3 scripts/test_build_themes.py (저장소 파일은 읽기만 한다)."""
import io
import json
import re
import sys
import unittest
from contextlib import redirect_stdout
from pathlib import Path
from unittest import mock

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import build_themes as bt  # noqa: E402
import check_contrast as cc  # noqa: E402
from tokens_lib import load  # noqa: E402

ALLOWED = {f"brand-{s}" for s in bt.STEPS} | {f"font-{f}" for f in bt.FONTS} | set(bt.RADIUS) | set(bt.SHADOW)


def declared(text):
    return set(re.findall(r"--([a-z0-9-]+):", text))


class SourceTest(unittest.TestCase):
    def test_two_or_three_themes_with_name_and_summary(self):
        its = bt.items()
        self.assertTrue(2 <= len(its) <= 3, [i["id"] for i in its])
        for it in its:
            self.assertTrue(it["name"] and it["summary"].endswith("다."), it["id"])

    def test_css_files_are_current(self):
        # themes/*.css 가 themes.json 에서 다시 만든 글과 같아야 한다(build_tokens.py 를 돌리지 않고 원천만 고친 경우)
        with redirect_stdout(io.StringIO()), mock.patch.object(sys, "argv", ["build_themes.py", "--check"]):
            self.assertEqual(bt.main(), 0)

    def test_css_only_overrides_four_groups(self):
        # 의미 토큰(bg·accent·key …)·간격·밀도를 덮어쓰면 견본 테마가 뼈대를 바꾼다
        doc = load()
        for it in bt.items():
            names = declared(bt.css(it, doc))
            self.assertTrue(names <= ALLOWED, f"{it['id']}: {sorted(names - ALLOWED)}")
            self.assertEqual({n for n in names if n.startswith("brand-")}, {f"brand-{s}" for s in bt.STEPS}, it["id"])

    def test_dark_shadow_follows_both_dark_selectors(self):
        # tokens.css 처럼 data-theme="dark" 와 시스템 어두운 테마(속성 없음) 두 자리에 같은 값을 쓴다
        it = next(i for i in bt.items() if i.get("shadow"))
        text = bt.css(it)
        self.assertIn('[data-theme="dark"] {', text)
        self.assertIn(":root:not([data-theme]) {", text)
        self.assertIn(it["shadow"]["shadow-lg"]["dark"], text.split('[data-theme="dark"] {')[1])

    def test_import_comes_first(self):
        # @import 는 다른 규칙보다 앞에 있어야 브라우저가 읽는다
        for it in bt.items():
            if it.get("import"):
                self.assertTrue(bt.css(it).startswith("@import url("), it["id"])


class RejectTest(unittest.TestCase):
    def run_items(self, item):
        src = {"items": [item]}
        with mock.patch.object(bt.SOURCE.__class__, "read_text", return_value=json.dumps(src)):
            return bt.items()

    def base(self, **kw):
        return {"id": "x", "name": "x", "summary": "x다.", "brand": "#2f9e44", **kw}

    def test_semantic_token_is_rejected(self):
        with self.assertRaises(SystemExit):
            self.run_items(self.base(radius={"radius-full": "4px"}))
        with self.assertRaises(SystemExit):
            self.run_items(self.base(fonts={"accent": "x"}))
        with self.assertRaises(SystemExit):
            self.run_items(self.base(accent="#000000"))

    def test_shadow_needs_both_themes(self):
        with self.assertRaises(SystemExit):
            self.run_items(self.base(shadow={"shadow-md": {"light": "0 1px 2px black"}}))


class ContrastTest(unittest.TestCase):
    def test_sample_themes_pass(self):
        with redirect_stdout(io.StringIO()):
            fails, total, hue = cc.check_sample_themes(load())
        self.assertEqual((fails, hue), (0, 0))
        self.assertGreater(total, 0)

    def test_red_brand_fails_hue_gap(self):
        # 위험 빨강(색상각 33)과 가까운 주황 대표색은 키 표시가 오류로 읽혀 실패해야 한다
        orange = {"id": "orange", "name": "주황", "summary": "시험용이다.", "brand": "#e8590c"}
        out = io.StringIO()
        with mock.patch.object(bt, "items", return_value=[orange]), redirect_stdout(out):
            _f, _t, hue = cc.check_sample_themes(load())
        self.assertGreater(hue, 0)
        self.assertIn("견본 테마 orange", out.getvalue())


if __name__ == "__main__":
    unittest.main()
