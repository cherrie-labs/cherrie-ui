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
    return set(re.findall(r"--cherrie-([a-z0-9-]+):", text))


class SourceTest(unittest.TestCase):
    def test_at_least_two_themes_with_name_and_summary(self):
        # 문서가 「themes.json 에 한 벌을 더한다」고 안내하므로 위 한도는 두지 않는다
        its = bt.items()
        self.assertGreaterEqual(len(its), 2, [i["id"] for i in its])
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
            fails, total, states, hue = cc.check_sample_themes(load())
        self.assertEqual((fails, states, hue), (0, 0, 0))
        self.assertGreater(total, 0)

    def test_red_brand_fails_hue_gap(self):
        # 위험 빨강(색상각 33)과 가까운 주황 대표색은 키 표시가 오류로 읽혀 실패해야 한다
        orange = {"id": "orange", "name": "주황", "summary": "시험용이다.", "brand": "#e8590c"}
        out = io.StringIO()
        with mock.patch.object(bt, "items", return_value=[orange]), redirect_stdout(out):
            _f, _t, _s, hue = cc.check_sample_themes(load())
        self.assertGreater(hue, 0)
        self.assertIn("견본 테마 orange", out.getvalue())

    def test_state_steps_collapse_fails(self):
        # 대표색 계산이 brand-500·600 을 같은 값으로 내면 consumer 프리셋 주 단추의 hover 가 평소와 같아진다 — 상태 짝 검사가 잡아야 한다
        ink = next(i for i in bt.items() if i["id"] == "ink")
        real = bt.brand_values

        def flat(item):
            v = dict(real(item))
            v["600"] = v["500"]
            return v
        out = io.StringIO()
        with mock.patch.object(bt, "items", return_value=[ink]), mock.patch.object(bt, "brand_values", side_effect=flat), redirect_stdout(out):
            _f, _t, states, _h = cc.check_sample_themes(load())
        self.assertGreater(states, 0)
        self.assertIn("견본 테마 ink·consumer: 상태 짝 값 같음", out.getvalue())


class StaleFileTest(unittest.TestCase):
    """themes.json 에 없는 themes/*.css 는 build_themes.py 가 만든 파일(머리줄이 있는 것)만 지운다. 손으로 둔 파일은 남기고 알린다."""

    def setUp(self):
        import tempfile
        self.tmp = Path(tempfile.mkdtemp())
        self.patch = mock.patch.object(bt, "DIR", self.tmp)
        self.patch.start()

    def tearDown(self):
        import shutil
        self.patch.stop()
        shutil.rmtree(self.tmp)

    def test_keeps_hand_made_and_removes_generated(self):
        mine = self.tmp / "my-brand.css"
        mine.write_text(":root { --cherrie-brand-400: #123456; }\n")
        old = self.tmp / "old.css"
        old.write_text(f'@import url("https://x");\n\n/* Armatura 견본 테마 「옛」(old) — {bt.MARK}. 손으로 고치지 않는다. */\n')
        out = io.StringIO()
        with redirect_stdout(out):
            bt.write({self.tmp / "ink.css": "x"})
        self.assertTrue(mine.exists(), "손으로 둔 테마가 지워졌다")
        self.assertFalse(old.exists(), "build_themes.py 가 만든 낡은 파일이 남았다")
        self.assertIn("my-brand.css", out.getvalue())


if __name__ == "__main__":
    unittest.main()
