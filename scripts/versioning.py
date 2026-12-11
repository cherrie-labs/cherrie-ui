"""판 번호(v<주>.<부>.<N>)를 셈하고, 공개 사이트에 올릴 사본에 판을 찍는다.

저장소 루트의 VERSION 파일이 주·부 판(「0.1」)을 정한다. N 은 사람이 정하지 않는다. main 에 PR 하나가 병합될 때마다
.github/workflows/release.yml 이 같은 주·부 판의 태그(v0.1.*) 가운데 가장 큰 N 에 1을 더해(없으면 0) 그 커밋에 태그를 단다.
VERSION 을 0.2 로 바꾸면 v0.2.* 태그가 아직 없으므로 N 은 0부터 다시 센다.

저장소에 커밋된 파일에는 판을 적지 않는다. 판마다 파일이 바뀌면 만든 파일 검사(test-built-fresh)가 깨지고, 판 올림 커밋을
보호된 main 에 밀어 넣을 수도 없어서다. 대신 커밋된 파일에는 자리표시(아래 DEV_*)를 두고, 배포 작업이 올릴 사본에서만 바꾼다.

  python3 scripts/versioning.py next [--sha <커밋>]       # tag=v0.1.N 과 existing=true|false 를 찍는다
  python3 scripts/versioning.py stamp <사본 폴더> <태그> <커밋>   # 사본의 자리표시를 판으로 바꾼다(Pages 사본)
  python3 scripts/versioning.py stamp-dist <폴더> <태그> <커밋>  # <폴더>/dist/ 네 파일(원본·압축판)에만 판 머리(릴리스 첨부 파일)
  python3 scripts/versioning.py npm-version <태그> [--root <폴더>]  # publish=true|false 와 version=0.2.N 을 찍는다(npm 게시 여부)

npm 판은 git 태그에서 앞의 v 만 뗀 값이다(v0.2.7 ↔ 0.2.7). 게시는 VERSION 이 0.2 이상일 때만 한다(NPM_MIN_LINE).
"""
import argparse
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REPO = "cherrie-labs/cherrie-ui"
RELEASES = f"https://github.com/{REPO}/releases"

# 문서 사이트 스크립트(app.js)의 판 상수. 이 값이면 판 표기를 그리지 않는다(로컬 사본, file://)
DEV_JS = '"__CHERRIE_VERSION__"'
# 문서 사이트 쪽 HTML 의 정적 위 막대(shell.py)에서 판 표기가 설 자리
DEV_HTML = "<!-- cherrie-version -->"
# install.sh 의 기본 판 줄. Pages 사본에서 이 판으로 바뀌어, 판 없이 받으면 배포한 판을 받는다
DEV_INSTALL = 'DEFAULT_TAG=""'
# llms.txt 와 짝 문서 index.md 의 판 줄(agents.py 가 쓴다)
DEV_LINE = (f"판: 개발 사본이라 판 번호가 없다. 공개 사이트는 배포할 때 이 줄에 판 번호를 찍는다. "
            f"판 목록과 바뀐 내용은 <{RELEASES}>.")

# npm 게시를 시작하는 주·부 판. 이보다 낮은 VERSION(0.1)의 병합은 태그와 릴리스만 만들고 npm 에는 올리지 않는다
NPM_MIN_LINE = (0, 2)

VERSION_RE = re.compile(r"^(\d+)\.(\d+)$")
TAG_RE = re.compile(r"^v(\d+)\.(\d+)\.(\d+)$")


class VersionError(Exception):
    pass


# ── 판 셈 ──

def read_version(root: Path) -> str:
    """VERSION 파일의 주·부 판. 「0.1」 꼴이 아니면 멈춘다"""
    path = root / "VERSION"
    if not path.exists():
        raise VersionError("VERSION 파일이 없다. 저장소 루트에 「0.1」 꼴로 둔다")
    text = path.read_text(encoding="utf-8").strip()
    if not VERSION_RE.match(text):
        raise VersionError(f"VERSION 이 「주.부」(예 0.1) 꼴이 아니다: {text!r}")
    return text


def git(root: Path, *args: str) -> str:
    return subprocess.run(["git", *args], cwd=root, check=True, capture_output=True, text=True).stdout


def tag_key(tag: str):
    return tuple(int(x) for x in TAG_RE.match(tag).groups())


def next_tag(root: Path, sha: str = "HEAD") -> tuple[str, bool]:
    """(태그, 이미 있었나). 그 커밋에 판 태그가 이미 있으면 그 태그를 돌려준다(다시 실행해도 같은 판)"""
    major_minor = read_version(root)
    commit = git(root, "rev-parse", "--verify", f"{sha}^{{commit}}").strip()
    here = sorted((t for t in git(root, "tag", "--points-at", commit).split() if TAG_RE.match(t)), key=tag_key)
    if here:
        same = [t for t in here if t.startswith(f"v{major_minor}.")]
        return (same or here)[-1], True
    ns = [tag_key(t)[2] for t in git(root, "tag", "--list", f"v{major_minor}.*").split() if TAG_RE.match(t) and t.startswith(f"v{major_minor}.")]
    return f"v{major_minor}.{max(ns) + 1 if ns else 0}", False


# ── 판 찍기 ──

def css_head(tag: str, sha: str) -> str:
    # 「/* Cherrie @」 머리는 USING.md 가 제품 쪽에 적으라는 꼴과 같다. check_spacing.py 가 복사해 온 파일로 알아본다
    return f"/* Cherrie @{tag} ({sha[:12]}) — {RELEASES}/tag/{tag} */\n"


def version_link(tag: str) -> str:
    """문서 사이트 위 막대의 판 표기. app.js 의 versionLink 와 같은 마크업이다"""
    return (f'<a class="cherrie-btn cherrie-btn--text cherrie-btn--sm app-top-version" href="{RELEASES}/tag/{tag}" '
            f'aria-label="{tag} 릴리스 노트">{tag}</a>')


def stamped_line(tag: str, sha: str) -> str:
    return (f"판: {tag}(커밋 `{sha[:12]}`). 이 판의 파일은 <https://cdn.jsdelivr.net/gh/{REPO}@{tag}/dist/cherrie.css>처럼 판을 고정해 받는다. "
            f"판 목록과 바뀐 내용은 <{RELEASES}>.")


def _replace(path: Path, old: str, new: str, *, at_least=1):
    text = path.read_text(encoding="utf-8")
    n = text.count(old)
    if n < at_least:
        raise VersionError(f"{path}: 자리표시 {old[:40]!r} 가 없다(빌드가 낡았거나 자리표시 이름이 바뀌었다)")
    path.write_text(text.replace(old, new), encoding="utf-8")
    return n


def check_args(tag: str, sha: str):
    if not TAG_RE.match(tag):
        raise VersionError(f"태그가 v<주>.<부>.<N> 꼴이 아니다: {tag!r}")
    if not re.fullmatch(r"[0-9a-f]{7,40}", sha):
        raise VersionError(f"커밋이 16진 sha 가 아니다: {sha!r}")


def stamp_dist(site: Path, tag: str, sha: str) -> int:
    """배포본 네 파일(dist/cherrie.css·cherrie.js와 압축판 cherrie.min.css·cherrie.min.js)에 판 머리를 단다.
    릴리스 첨부 파일과 Pages 사본이 같이 쓴다. CSS 와 압축판은 첫 줄, JS 는 @ds-bundle 머리(build_bundle.py 가 첫 줄에 둔다) 다음 줄이다.
    부품별 파일(dist/parts/)에는 달지 않는다 — jsDelivr 가 태그의 저장소 파일을 그대로 내보내고, 묶음 머리에 판을 적는다"""
    check_args(tag, sha)
    for name in ("cherrie.min.css", "cherrie.min.js"):
        f = site / "dist" / name
        text = f.read_text(encoding="utf-8")
        if text.startswith(("/* Cherrie @", "/* Armatura @")):
            raise VersionError(f"{f}: 판 머리가 이미 있다(두 번 찍었다)")
        f.write_text(css_head(tag, sha) + text, encoding="utf-8")
    css = site / "dist/cherrie.css"
    text = css.read_text(encoding="utf-8")
    if text.startswith(("/* Cherrie @", "/* Armatura @")):
        raise VersionError(f"{css}: 판 머리가 이미 있다(두 번 찍었다)")
    css.write_text(css_head(tag, sha) + text, encoding="utf-8")
    js = site / "dist/cherrie.js"
    first, rest = js.read_text(encoding="utf-8").split("\n", 1)
    if not first.startswith("/* @ds-bundle"):
        raise VersionError(f"{js}: 첫 줄이 @ds-bundle 머리가 아니다")
    js.write_text(first + "\n" + css_head(tag, sha) + rest, encoding="utf-8")
    return 4


def stamp(site: Path, tag: str, sha: str) -> dict:
    """사본 폴더(site)의 자리표시를 판으로 바꾼다. 찾지 못한 자리표시가 있으면 멈춰, 판 없는 사이트가 올라가지 않게 한다.
    돌려주는 값: 파일 종류마다 바꾼 곳 수"""
    check_args(tag, sha)
    done = {"dist": stamp_dist(site, tag, sha)}
    system = site / "examples/sample-site/system"
    done["app.js"] = _replace(system / "assets/app.js", DEV_JS, f'"{tag}"')
    done["install.sh"] = _replace(site / "install.sh", DEV_INSTALL, f'DEFAULT_TAG="{tag}"')
    html = 0
    for f in sorted(system.glob("*.html")):
        if DEV_HTML in f.read_text(encoding="utf-8"):
            html += _replace(f, DEV_HTML, version_link(tag))
    if not html:
        raise VersionError(f"{system}: 위 막대 판 자리({DEV_HTML})가 있는 쪽이 없다")
    done["html"] = html
    done["md"] = sum(_replace(site / rel, DEV_LINE, stamped_line(tag, sha))
                     for rel in ("llms.txt", "examples/sample-site/system/llms.txt", "examples/sample-site/system/agents/index.md"))
    return done


def npm_version(root: Path, tag: str) -> tuple[bool, str, str]:
    """이 태그를 npm 에 게시할지 정한다. (게시 여부, npm 판, 건너뛰는 까닭)을 돌려준다.
    태그의 주·부 판이 VERSION 과 다르면 멈춘다 — 다른 판의 커밋에서 이 태그를 받아 온 것이다"""
    if not TAG_RE.match(tag):
        raise VersionError(f"태그가 v<주>.<부>.<N> 꼴이 아니다: {tag!r}")
    version = tag[1:]
    line = read_version(root)
    if line != ".".join(version.split(".")[:2]):
        raise VersionError(f"태그 {tag} 의 주·부 판이 VERSION({line})과 다르다")
    major, minor = (int(x) for x in line.split("."))
    if (major, minor) < NPM_MIN_LINE:
        return False, version, f"VERSION {line} 은 npm 게시 시작 판({'.'.join(map(str, NPM_MIN_LINE))}) 미만이라 게시하지 않는다"
    return True, version, ""


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    sub = ap.add_subparsers(dest="cmd", required=True)
    n = sub.add_parser("next", help="이 커밋의 판 태그를 셈한다")
    n.add_argument("--sha", default="HEAD")
    n.add_argument("--root", default=str(ROOT))
    for name, help_ in (("stamp", "사본 폴더(사이트 전체)에 판을 찍는다"), ("stamp-dist", "사본 폴더의 dist/ 네 파일(원본·압축판)에만 판 머리를 단다")):
        s = sub.add_parser(name, help=help_)
        s.add_argument("site")
        s.add_argument("tag")
        s.add_argument("sha")
    nv = sub.add_parser("npm-version", help="이 태그를 npm 에 게시할지 정한다")
    nv.add_argument("tag")
    nv.add_argument("--root", default=str(ROOT))
    args = ap.parse_args(argv)
    try:
        if args.cmd == "npm-version":
            publish, version, why = npm_version(Path(args.root), args.tag)
            print(f"publish={'true' if publish else 'false'}")
            print(f"version={version}")
            if why:
                print(f"versioning.py: {why}", file=sys.stderr)
        elif args.cmd == "next":
            tag, existing = next_tag(Path(args.root), args.sha)
            print(f"tag={tag}")
            print(f"existing={'true' if existing else 'false'}")
        elif args.cmd == "stamp-dist":
            stamp_dist(Path(args.site), args.tag, args.sha)
        else:
            done = stamp(Path(args.site), args.tag, args.sha)
            print(f"stamp {args.tag}: " + ", ".join(f"{k} {v}곳" for k, v in done.items()), file=sys.stderr)
    except (VersionError, subprocess.CalledProcessError) as e:
        print(f"versioning.py: {e}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
