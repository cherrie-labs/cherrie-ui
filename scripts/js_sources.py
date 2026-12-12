"""묶음(components/bundle.js, dist/)에 싣는 스크립트 목록. build_bundle.py 와 build_dist.py 가 함께 쓴다.

싣는 것은 두 갈래다.
  1. src/js/*.js — 디자인 층 스크립트(전역 Cherrie, 아이콘, 서식, 차트·표·코드·그림 그리기). 이름 차례로 싣는다.
  2. 헤드리스 조각 — 코어 명세·바닐라 연결 층·꾸미기를 scripts/build_classic.mjs 가 조각으로 묶은 것(h-runtime.js, h-<모듈>.js, h-start.js).
     조각은 src/js 뒤에, 그 스크립트가 돌려준 차례(의존이 먼저, 시작 조각이 맨 뒤)로 싣는다.
이름은 모두 「<줄기>.js」다. dist/parts/js/<줄기>.min.js 와 parts.json 의 order.js 가 이 이름을 쓴다.
전체 묶음(components/bundle.js → dist/cherrie.js·cherrie.min.js)은 조각 대신 통째 조각 하나(h-headless.js)를 싣는다(bundle_names).
조각을 모두 이은 것과 같은 모듈을 같은 차례로 등록하고 시작하되, 조각마다 붙는 등록부 읽기와 IIFE 껍데기가 없다."""
import json
import subprocess
import sys
from functools import lru_cache

from tokens_lib import ROOT

SRC_JS = ROOT / "src" / "js"
BUILD = ROOT / "scripts" / "build_classic.mjs"
RUNTIME = "h-runtime.js"


def shipped_js():
    """묶음에 싣는 src/js 파일(이름 순)"""
    return sorted(SRC_JS.glob("*.js"))


@lru_cache(maxsize=1)
def _build():
    """build_classic.mjs 의 출력 {chunks, whole}. 한 번 만들어 프로세스 안에서 다시 쓴다"""
    if not (ROOT / "tools/capture/node_modules/esbuild").exists():
        sys.exit("esbuild 가 없다. npm ci --prefix tools/capture 로 개발 의존을 설치한다(tools/capture/README.md)")
    r = subprocess.run(["node", str(BUILD)], capture_output=True, text=True, cwd=ROOT)
    if r.returncode:
        sys.exit("build_classic.mjs 실패:\n" + r.stderr)
    return json.loads(r.stdout)


def chunks():
    """헤드리스 조각 [{name, key, text, specs, deps}]. 실을 차례다"""
    return _build()["chunks"]


def whole():
    """전체 묶음이 싣는 통째 조각 {name, text}"""
    return _build()["whole"]


def chunk_map():
    return {c["name"]: c for c in chunks()}


def js_names():
    """묶음에 싣는 스크립트 이름 전부(실을 차례)"""
    return [p.name for p in shipped_js()] + [c["name"] for c in chunks()]


def js_text(name):
    """이름 → 실을 글. src/js 파일이면 그 글, 헤드리스 조각이면 묶은 글"""
    if name == whole()["name"]:
        return whole()["text"]
    c = chunk_map().get(name)
    return c["text"] if c else (SRC_JS / name).read_text()


def bundle_names():
    """전체 묶음에 싣는 스크립트 이름(실을 차례): src/js 다음에 통째 조각 하나"""
    return [p.name for p in shipped_js()] + [whole()["name"]]
