"""scripts/versioning.py 시험. 판 셈은 임시 git 저장소에서, 판 찍기는 이 저장소 파일을 임시 폴더에 복사해 본다.

  python3 scripts/test_versioning.py
"""
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
import versioning as v  # noqa: E402

failures = []


def check(cond, msg):
    if not cond:
        failures.append(msg)


def git(repo, *args):
    return subprocess.run(["git", *args], cwd=repo, check=True, capture_output=True, text=True).stdout.strip()


def commit(repo, msg):
    (repo / "f.txt").write_text(msg)
    git(repo, "add", "-A")
    git(repo, "-c", "user.name=t", "-c", "user.email=t@t", "commit", "-qm", msg)
    return git(repo, "rev-parse", "HEAD")


def run_next(repo, sha="HEAD"):
    """워크플로와 같이 CLI 로 부른다. (종료 코드, 출력 dict)"""
    p = subprocess.run([sys.executable, str(ROOT / "scripts/versioning.py"), "next", "--root", str(repo), "--sha", sha], capture_output=True, text=True)
    return p.returncode, dict(line.split("=", 1) for line in p.stdout.split())


def test_next():
    with tempfile.TemporaryDirectory() as d:
        repo = Path(d)
        git(repo, "init", "-q")
        (repo / "VERSION").write_text("0.1\n")
        a = commit(repo, "a")
        # 태그 0개 → v0.1.0
        check(run_next(repo) == (0, {"tag": "v0.1.0", "existing": "false"}), f"태그 0개: {run_next(repo)}")
        # v0.1.0~2 가 있고 HEAD 는 새 커밋 → v0.1.3
        for i in range(3):
            git(repo, "tag", f"v0.1.{i}", a if i == 0 else commit(repo, f"c{i}"))
        b = commit(repo, "b")
        check(run_next(repo) == (0, {"tag": "v0.1.3", "existing": "false"}), f"v0.1.0~2: {run_next(repo)}")
        # 같은 커밋 다시 실행 → 이미 단 태그를 그대로 돌려준다
        git(repo, "tag", "v0.1.3", b)
        check(run_next(repo) == (0, {"tag": "v0.1.3", "existing": "true"}), f"같은 커밋 재실행: {run_next(repo)}")
        check(run_next(repo, a) == (0, {"tag": "v0.1.0", "existing": "true"}), f"지난 커밋 재실행: {run_next(repo, a)}")
        # 수 비교는 숫자로 한다(v0.1.10 > v0.1.9). 판 꼴이 아닌 태그와 다른 부 판(v0.10.*)은 세지 않는다
        git(repo, "tag", "v0.1.10", commit(repo, "c10"))
        git(repo, "tag", "v0.1.9", commit(repo, "c9"))
        git(repo, "tag", "v0.1.99-beta", commit(repo, "beta"))
        git(repo, "tag", "v0.10.50", commit(repo, "other-minor"))
        git(repo, "tag", "release-7", commit(repo, "plain"))
        commit(repo, "d")
        check(run_next(repo) == (0, {"tag": "v0.1.11", "existing": "false"}), f"숫자 비교·다른 태그: {run_next(repo)}")
        # VERSION 을 0.2 로 바꾸면 N 은 0부터
        (repo / "VERSION").write_text("0.2\n")
        commit(repo, "bump")
        check(run_next(repo) == (0, {"tag": "v0.2.0", "existing": "false"}), f"0.2 로 바꿈: {run_next(repo)}")
        git(repo, "tag", "v0.2.0")
        commit(repo, "e")
        check(run_next(repo) == (0, {"tag": "v0.2.1", "existing": "false"}), f"0.2 다음: {run_next(repo)}")
        # 잘못된 VERSION 은 실패한다
        for bad in ("0.1.3", "v0.1", "", "0.x"):
            (repo / "VERSION").write_text(bad)
            check(run_next(repo)[0] == 1, f"VERSION {bad!r} 를 받아들였다")
        (repo / "VERSION").unlink()
        check(run_next(repo)[0] == 1, "VERSION 없음을 받아들였다")


STAMP_FILES = ["dist/armatura.css", "dist/armatura.js", "dist/armatura.min.css", "dist/armatura.min.js", "llms.txt", "examples/sample-site/system/llms.txt",
               "examples/sample-site/system/agents/index.md", "examples/sample-site/system/assets/app.js", "install.sh"]


def copy_site(dst: Path):
    for rel in STAMP_FILES:
        (dst / rel).parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(ROOT / rel, dst / rel)
    for f in (ROOT / "examples/sample-site/system").glob("*.html"):
        shutil.copy2(f, dst / "examples/sample-site/system" / f.name)


def test_committed_placeholders():
    """커밋된 파일에는 판이 아니라 자리표시만 있다(test-built-fresh 가 판 때문에 깨지지 않는다)"""
    app = (ROOT / "examples/sample-site/system/assets/app.js").read_text()
    check(app.count(v.DEV_JS) == 1, "app.js 에 판 자리표시가 하나가 아니다")
    check((ROOT / "install.sh").read_text().count(v.DEV_INSTALL) == 1, "install.sh 에 기본 판 줄이 하나가 아니다")
    for rel in ("llms.txt", "examples/sample-site/system/llms.txt", "examples/sample-site/system/agents/index.md"):
        check((ROOT / rel).read_text().count(v.DEV_LINE) == 1, f"{rel} 에 판 줄(DEV_LINE)이 하나가 아니다")
    framed = [f for f in (ROOT / "examples/sample-site/system").glob("*.html") if 'data-shell="frame"' in f.read_text()]
    check(framed and all(v.DEV_HTML in f.read_text() for f in framed), "겉 틀이 있는 쪽 가운데 위 막대 판 자리가 없는 쪽이 있다")
    for rel in ("dist/armatura.css", "dist/armatura.js", "dist/armatura.min.css", "dist/armatura.min.js"):
        check("/* Armatura @v" not in (ROOT / rel).read_text()[:500], f"{rel} 에 판 머리가 커밋돼 있다")
    # app.js 의 판 링크 마크업이 versioning.version_link 와 같다(정적 뼈대와 그린 뒤가 같은 자리에 선다)
    m = re.search(r"\? `(<a class=\"cherrie-btn cherrie-btn--text cherrie-btn--sm app-top-version\".*?</a>)`", app)
    # 저장소 주소는 app.js 가 data.js 의 repo.url(= https://github.com/<REPO>)에서 읽는다
    check(m and m.group(1).replace("${REPO_URL}", f"https://github.com/{v.REPO}").replace("${SITE_VERSION}", "v0.1.7") == v.version_link("v0.1.7"),
          "app.js 판 링크와 version_link 가 다르다")


def test_stamp():
    sha = "e2f1db7e09b3a61ba35ec41924b7acc8186d7975"
    with tempfile.TemporaryDirectory() as d:
        site = Path(d)
        copy_site(site)
        done = v.stamp(site, "v0.1.12", sha)
        check('DEFAULT_TAG="v0.1.12"' in (site / "install.sh").read_text(), "install.sh 기본 판")
        check(done["app.js"] == 1 and done["install.sh"] == 1 and done["md"] == 3 and done["html"] >= 20, f"바꾼 곳 수: {done}")
        css = (site / "dist/armatura.css").read_text()
        check(css.startswith("/* Armatura @v0.1.12 (e2f1db7e09b3) — https://github.com/yjun1806/armatura/releases/tag/v0.1.12 */\n"), "CSS 첫 줄 판 머리")
        js = (site / "dist/armatura.js").read_text().split("\n")
        check(js[0].startswith("/* @ds-bundle") and js[1].startswith("/* Armatura @v0.1.12 "), "JS 는 @ds-bundle 다음 줄에 판 머리")
        for rel in ("dist/armatura.min.css", "dist/armatura.min.js"):
            t = (site / rel).read_text()
            check(t.startswith("/* Armatura @v0.1.12 (e2f1db7e09b3) ") and t.split("\n", 1)[1] == (ROOT / rel).read_text(), f"{rel}: 첫 줄 판 머리, 나머지는 그대로")
        # check_spacing.py 가 판을 찍은 배포본도 복사해 온 Armatura 파일로 알아본다
        import check_spacing as cs
        check(bool(cs.ARMATURA_MARK.match(css.split("\n")[0])), "check_spacing 이 판 머리를 Armatura 파일로 못 알아본다")
        app = (site / "examples/sample-site/system/assets/app.js").read_text()
        check('const SITE_VERSION = "v0.1.12";' in app and v.DEV_JS not in app, "app.js 판 상수")
        for f in (site / "examples/sample-site/system").glob("*.html"):
            t = f.read_text()
            check(v.DEV_HTML not in t, f"{f.name}: 판 자리가 남았다")
            if 'data-shell="frame"' in t:
                check(v.version_link("v0.1.12") in t, f"{f.name}: 위 막대 판 링크가 없다")
        for rel in ("llms.txt", "examples/sample-site/system/agents/index.md"):
            t = (site / rel).read_text()
            check(v.DEV_LINE not in t and "판: v0.1.12(커밋 `e2f1db7e09b3`)" in t
                  and "https://cdn.jsdelivr.net/gh/yjun1806/armatura@v0.1.12/dist/armatura.css" in t, f"{rel}: 판 줄")
        # 두 번 찍으면 멈춘다(자리표시가 이미 없다)
        try:
            v.stamp(site, "v0.1.13", sha)
            check(False, "두 번 찍기를 받아들였다")
        except v.VersionError:
            pass
    # 잘못된 태그·커밋은 받지 않는다
    for tag, s in (("0.1.12", sha), ("v0.1", sha), ("v0.1.12", "main"), ("v0.1.12", "")):
        with tempfile.TemporaryDirectory() as d:
            copy_site(Path(d))
            try:
                v.stamp(Path(d), tag, s)
                check(False, f"잘못된 인자 {tag!r} {s!r} 를 받아들였다")
            except v.VersionError:
                pass
    # 자리표시가 빠진 사본(빌드가 낡음)은 멈춘다 — 판 없는 사이트가 올라가지 않는다
    with tempfile.TemporaryDirectory() as d:
        site = Path(d)
        copy_site(site)
        p = site / "llms.txt"
        p.write_text(p.read_text().replace(v.DEV_LINE, ""))
        try:
            v.stamp(site, "v0.1.12", sha)
            check(False, "판 줄 없는 llms.txt 를 받아들였다")
        except v.VersionError:
            pass


def run_npm_version(root, tag):
    """워크플로와 같이 CLI 로 부른다. (종료 코드, 출력 dict)"""
    p = subprocess.run([sys.executable, str(ROOT / "scripts/versioning.py"), "npm-version", tag, "--root", str(root)], capture_output=True, text=True)
    return p.returncode, dict(line.split("=", 1) for line in p.stdout.split())


def test_npm_version():
    """npm 게시 여부: VERSION 0.2 미만이면 막고, 0.2 이상이면 태그에서 v 를 뗀 판으로 게시한다"""
    with tempfile.TemporaryDirectory() as d:
        root = Path(d)
        for line, tag, want in (
            ("0.1", "v0.1.12", (0, {"publish": "false", "version": "0.1.12"})),
            ("0.2", "v0.2.0", (0, {"publish": "true", "version": "0.2.0"})),
            ("0.2", "v0.2.17", (0, {"publish": "true", "version": "0.2.17"})),
            ("0.10", "v0.10.3", (0, {"publish": "true", "version": "0.10.3"})),
            ("1.0", "v1.0.0", (0, {"publish": "true", "version": "1.0.0"})),
        ):
            (root / "VERSION").write_text(line + "\n")
            got = run_npm_version(root, tag)
            check(got == want, f"VERSION {line} 태그 {tag}: {got}")
        # 태그의 주·부 판이 VERSION 과 다르면 멈춘다(0.1 커밋에서 0.2 태그를 받아 온 경우)
        (root / "VERSION").write_text("0.1\n")
        check(run_npm_version(root, "v0.2.0")[0] == 1, "VERSION 0.1 에서 v0.2.0 태그를 받아들였다")
        # 태그 꼴이 아니거나 VERSION 이 없으면 멈춘다
        for bad in ("0.2.0", "v0.2", "v0.2.0-beta", ""):
            (root / "VERSION").write_text("0.2\n")
            check(run_npm_version(root, bad)[0] == 1, f"태그 {bad!r} 를 받아들였다")
        (root / "VERSION").unlink()
        check(run_npm_version(root, "v0.2.0")[0] == 1, "VERSION 없음을 받아들였다")
    # 이 저장소의 VERSION 으로도 돌아간다(지금 판이 0.2 이상이면 게시, 아니면 막힘)
    got = run_npm_version(ROOT, "v" + v.read_version(ROOT) + ".0")
    check(got[0] == 0 and got[1]["publish"] == ("true" if tuple(map(int, v.read_version(ROOT).split("."))) >= v.NPM_MIN_LINE else "false"), f"저장소 VERSION: {got}")
    # git 태그 ↔ npm 판 대응은 CLI 가 받는 태그 꼴(cli/source.mjs 의 TAG_RE)과 같은 꼴이다
    src = (ROOT / "cli/source.mjs").read_text(encoding="utf-8")
    check("export const TAG_RE = /^v\\d+\\.\\d+\\.\\d+$/;" in src, "cli/source.mjs 의 TAG_RE 가 v<주>.<부>.<N> 꼴이 아니다")


if __name__ == "__main__":
    test_next()
    test_npm_version()
    test_committed_placeholders()
    test_stamp()
    if failures:
        print("test_versioning: 실패\n- " + "\n- ".join(failures))
        sys.exit(1)
    print("test_versioning: npm 게시 여부와 판 셈(태그 0개·v0.1.0~2·같은 커밋 재실행·숫자 비교·0.2 로 바꿈·잘못된 VERSION)과 판 찍기 통과")
