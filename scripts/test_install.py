"""install.sh 시험: python3 scripts/test_install.py (다른 셸로: SH=dash python3 scripts/test_install.py)

내려받는 대신 CHERRIE_SOURCE 로 이 저장소 폴더에서 복사하게 해, 임시 폴더에서만 돈다.
- 압축판(--min)으로 받은 두 파일이 scripts/parts.py 의 resolve 가 고른 dist/parts/ 파일을 같은 차례로 이은 것과 같다
  (그 묶음이 전체 파일과 같은 화면을 그리는지는 tools/capture/test-parts.mjs 가 본다)
- 원본으로 받은 CSS 는 같은 차례의 src/css 파일을 @layer cherrie 하나로 감싼다. JS 는 같은 차례의 src/js 파일이다(원본이 없는 헤드리스 조각 h-*.js 는 압축판)
- add 를 거듭하면 부품이 쌓이고, remove·update 가 기록(cherrie.json)대로 다시 만든다
- 모르는 부품·아이콘이면 아무것도 쓰지 않고 실패한다
- dist/parts.txt 가 parts.json 과 같다(빌드가 낡지 않았다)"""
import json
import os
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
sys.path.insert(0, str(HERE))
import build_dist as bd  # noqa: E402
import parts  # noqa: E402

DATA = parts.load()
failures = []


def check(ok, msg):
    if not ok:
        failures.append(msg)


def sh(cwd, *args):
    env = {**os.environ, "CHERRIE_SOURCE": str(ROOT)}
    return subprocess.run([os.environ.get("SH", "sh"), str(ROOT / "install.sh"), *args], cwd=cwd, env=env, capture_output=True, text=True)


def body(path, head_lines=3):
    """설치 머리(세 줄 주석)를 뗀 나머지"""
    return path.read_text().split("\n", head_lines)[head_lines]


def expected_min(names, icons=()):
    r = parts.resolve(names, DATA, icons)
    cat = lambda files: "".join((ROOT / DATA["dir"] / f).read_text() + "\n" for f in files)
    return cat(r["css"]), cat(r["js"])


def expected_src(names, icons=()):
    r = parts.resolve(names, DATA, icons)
    css = (ROOT / "tokens.css").read_text() + "\n\n@layer cherrie {\n\n"
    for p in r["css"][1:]:
        f = p.split("/")[1].replace(".min.css", ".css")
        css += f"/* ── {f} ── */\n" + (ROOT / "src/css" / f).read_text() + "\n"
    css += "} /* @layer cherrie */\n"
    js = ""
    for p in r["js"]:
        kind, name = p.split("/")
        f = name.replace(".min.js", ".js")
        # 헤드리스 조각(h-*.js)은 src/js 에 원본이 없어 원본으로 받아도 압축판이 온다
        if kind == "icons" or f == DATA["iconRuntime"] or f.startswith("h-"):
            js += (ROOT / DATA["dir"] / p).read_text() + "\n"
        else:
            js += f"/* ── {f} ── */\n" + (ROOT / "src/js" / f).read_text() + "\n"
    return css, js


def state(d):
    return json.loads((Path(d) / "cherrie/cherrie.json").read_text())


def test_parts_txt_fresh():
    icons = sorted(p.stem for p in (bd.VENDOR / "regular").glob("*.svg"))
    check((ROOT / "dist/parts.txt").read_text() == bd.parts_txt(DATA, icons), "dist/parts.txt 가 parts.json 과 다르다(build_dist.py 를 다시 돌린다)")


def test_same_as_parts():
    cases = [(["Button"], ()), (["Button", "Badge"], ()), (["Button", "Dialog", "Table"], ("arrow-right",)),
             (["TemplateDashboard"], ()), (["TextField", "Select", "DateInput"], ("x", "bell"))]
    for names, icons in cases:
        label = ",".join(names)
        for mode in ("min", "src"):
            with tempfile.TemporaryDirectory() as d:
                args = ["add", *names] + (["--icons", ",".join(icons)] if icons else []) + (["--min"] if mode == "min" else [])
                r = sh(d, *args)
                if r.returncode:
                    check(False, f"{label} {mode}: 실패 {r.stderr}")
                    continue
                css, js = (expected_min if mode == "min" else expected_src)(names, icons)
                out = Path(d) / "cherrie"
                check(body(out / "cherrie.css") == css, f"{label} {mode}: CSS 가 parts.py 차례와 다르다")
                check(body(out / "cherrie.js") == js, f"{label} {mode}: JS 가 parts.py 차례와 다르다")
                head = (out / "cherrie.css").read_text().split("\n")[0]
                check(head.startswith("/* Cherrie @local "), f"{label}: 머리 {head!r}")
                check((out / "AGENTS.cherrie.md").read_text() == (ROOT / "dist/AGENTS.cherrie.md").read_text(), "규칙 요약 파일")


def test_check_spacing_skips():
    """제품 쪽 간격 검사가 받은 파일을 복사해 온 Armatura 파일로 알아보고 건너뛴다"""
    import check_spacing as cs
    with tempfile.TemporaryDirectory() as d:
        sh(d, "add", "Button")
        line = (Path(d) / "cherrie/cherrie.css").read_text().split("\n")[0]
        check(bool(cs.ARMATURA_MARK.match(line)), f"check_spacing 이 설치 머리를 못 알아본다: {line!r}")


def test_add_remove_update():
    with tempfile.TemporaryDirectory() as d:
        check(sh(d, "add", "Button,Dialog").returncode == 0, "첫 add")
        check(sh(d, "add", "Table", "Button", "--icons", "arrow-right").returncode == 0, "둘째 add")
        s = state(d)
        check(s == {"tag": "local", "min": False, "components": ["Button", "Dialog", "Table"], "icons": ["arrow-right"]}, f"쌓인 기록 {s}")
        check(sh(d, "remove", "Dialog").returncode == 0, "remove")
        check(state(d)["components"] == ["Button", "Table"], "remove 뒤 기록")
        css, js = expected_src(["Button", "Table"], ("arrow-right",))
        check(body(Path(d) / "cherrie/cherrie.css") == css and body(Path(d) / "cherrie/cherrie.js") == js, "remove 뒤 두 파일")
        check(sh(d, "update", "--min").returncode == 0, "update --min")
        s = state(d)
        check(s["min"] is True and s["components"] == ["Button", "Table"], f"update 뒤 기록 {s}")
        check(sh(d, "add", "Badge").returncode == 0 and state(d)["min"] is True, "압축판 기록이 다음 add 에도 남는다")
        check(sh(d, "add", "Badge", "--tag", "v0.2.99").returncode != 0, "기록된 판과 다른 --tag 를 add 가 받아들였다")
        check(sh(d, "remove", "Button", "Table", "Badge", "--icons", "arrow-right").returncode != 0, "다 빼기를 받아들였다")


def test_moves_a_0_1_folder():
    """0.1 판 기록(armatura/armatura.json)이 있으면 add 는 거절하고, update --from-armatura 가 cherrie/ 에 새로 만든 뒤 옛 파일에 .bak 을 붙인다"""
    with tempfile.TemporaryDirectory() as d:
        old = Path(d) / "armatura"
        old.mkdir()
        files = {"armatura.css": "/* 손으로 고침 */", "armatura.js": "mine()", "AGENTS.armatura.md": "옛 규칙",
                 "armatura.json": '{\n  "tag": "v0.1.9",\n  "min": false,\n  "components": ["Button", "Table"],\n  "icons": ["arrow-right"]\n}\n'}
        for name, text in files.items():
            (old / name).write_text(text)
        for args in (["add", "Dialog"], ["remove", "Button"], ["update"]):
            r = sh(d, *args)
            check(r.returncode != 0 and "--from-armatura" in r.stderr, f"0.1 기록이 있는데 {args} 를 받아들였다: {r.stderr}")
        r = sh(d, "list")
        check(r.returncode == 0 and "  Button\n" in r.stdout, f"0.1 기록이 있으면 list 도 거절했다: {r.stderr}")
        check(sorted(p.name for p in old.iterdir()) == sorted(files), "거절한 뒤 옛 파일이 바뀌었다")
        check(not (Path(d) / "cherrie").exists(), "거절했는데 새 폴더를 만들었다")
        r = sh(d, "update", "--from-armatura")
        check(r.returncode == 0, f"update --from-armatura 실패: {r.stderr}")
        s = state(d)
        check(s["components"] == ["Button", "Table"] and s["icons"] == ["arrow-right"] and s["tag"] == "local", f"옮긴 기록 {s}")
        for name, text in files.items():
            check(not (old / name).exists() and (old / f"{name}.bak").read_text() == text, f"{name} 을 .bak 으로 남기지 않았다")
        check((Path(d) / "cherrie/cherrie.css").exists() and (Path(d) / "cherrie/AGENTS.cherrie.md").exists(), "새 폴더에 파일이 없다")
        check("「화면 규칙은 cherrie/AGENTS.cherrie.md 를 따른다」를 더한다" in r.stdout, f"AGENTS.md 가 없는데 더할 줄을 안내하지 않았다: {r.stdout}")
        check(sh(d, "update", "--from-armatura").returncode != 0, "0.1 기록이 없는데 --from-armatura 를 받아들였다")
        check(sh(d, "add", "Dialog").returncode == 0 and "Dialog" in state(d)["components"], "옮긴 뒤 add 가 이어지지 않는다")


def test_relinks_agents_file():
    """update --from-armatura 는 제품 AGENTS.md·CLAUDE.md 의 <옛 폴더>/AGENTS.armatura.md 를 <새 폴더>/AGENTS.cherrie.md 로 고친다(CLI 와 같은 규칙)"""
    cases = [
        ([], "armatura", "cherrie"),
        (["--dir", "vendor/ui.v1"], "vendor/ui.v1", "vendor/ui.v1"),
    ]
    for extra, old_dir, new_dir in cases:
        with tempfile.TemporaryDirectory() as d:
            old = Path(d) / old_dir
            old.mkdir(parents=True)
            (old / "armatura.json").write_text('{\n  "tag": "v0.1.9",\n  "min": false,\n  "components": ["Button"],\n  "icons": []\n}\n')
            (old / "AGENTS.armatura.md").write_text("옛 규칙")
            agents = (f"# 제품\n화면 규칙은 {old_dir}/AGENTS.armatura.md 를 따른다.\r\n"
                      f"같은 줄 ./{old_dir}/AGENTS.armatura.md, 다른 경로 web/{old_dir}/AGENTS.armatura.md, 비슷한 이름 {old_dir}xAGENTS.armatura.md\n")
            dotless = f"점을 글자로 {old_dir.replace('.', 'x')}/AGENTS.armatura.md\n" if "." in old_dir else ""
            (Path(d) / "AGENTS.md").write_bytes((agents + dotless).encode())
            (Path(d) / "CLAUDE.md").write_text("@AGENTS.md\n")
            r = sh(d, "update", "--from-armatura", *extra)
            check(r.returncode == 0, f"{old_dir}: update --from-armatura 실패: {r.stderr}")
            want = (f"# 제품\n화면 규칙은 {new_dir}/AGENTS.cherrie.md 를 따른다.\r\n"
                    f"같은 줄 ./{new_dir}/AGENTS.cherrie.md, 다른 경로 web/{old_dir}/AGENTS.armatura.md, 비슷한 이름 {old_dir}xAGENTS.armatura.md\n")
            want += dotless
            got = (Path(d) / "AGENTS.md").read_bytes().decode()
            check(got == want, f"{old_dir}: AGENTS.md 를 다르게 고쳤다: {got!r}")
            check((Path(d) / "CLAUDE.md").read_text() == "@AGENTS.md\n", f"{old_dir}: 옛 경로가 없는 CLAUDE.md 를 고쳤다")
            check(f"AGENTS.md: {old_dir}/AGENTS.armatura.md 을(를) {new_dir}/AGENTS.cherrie.md 로 고쳤다" in r.stdout, f"{old_dir}: 고친 줄을 알리지 않았다: {r.stdout}")
            check("를 따른다」를 더한다" not in r.stdout, f"{old_dir}: 고쳤는데 더할 줄을 또 안내했다")


def test_layer_name_follows_the_fetched_version():
    """받은 판의 tokens.css 가 정한 층 이름을 쓴다(0.1 판은 armatura, 0.2 판은 cherrie)"""
    for layer in ("armatura", "cherrie"):
        with tempfile.TemporaryDirectory() as src, tempfile.TemporaryDirectory() as d:
            for name in ("src", "dist"):
                os.symlink(ROOT / name, Path(src) / name)
            css = (ROOT / "tokens.css").read_text()
            (Path(src) / "tokens.css").write_text(css.replace("@layer cherrie {", f"@layer {layer} {{"))
            env = {**os.environ, "CHERRIE_SOURCE": src}
            r = subprocess.run([os.environ.get("SH", "sh"), str(ROOT / "install.sh"), "add", "Button"], cwd=d, env=env, capture_output=True, text=True)
            check(r.returncode == 0, f"층 {layer}: 실패 {r.stderr}")
            out = (Path(d) / "cherrie/cherrie.css").read_text()
            other = "cherrie" if layer == "armatura" else "armatura"
            check(f"\n@layer {layer} {{\n\n" in out and out.rstrip().endswith(f"}} /* @layer {layer} */"), f"층 {layer}: 감싸는 층 이름이 받은 판과 다르다")
            check(f"@layer {other}" not in out, f"층 {layer}: 다른 판의 층 이름 {other} 이 섞였다")


def test_errors_write_nothing():
    with tempfile.TemporaryDirectory() as d:
        r = sh(d, "add", "Button", "Nope")
        check(r.returncode != 0 and "Nope" in r.stderr, "모르는 부품")
        r = sh(d, "add", "Button", "--icons", "no-such-icon")
        check(r.returncode != 0 and "no-such-icon" in r.stderr, "모르는 아이콘")
        check(not (Path(d) / "cherrie").exists(), "실패했는데 폴더를 만들었다")
        check(sh(d, "remove", "Button").returncode != 0, "기록 없이 remove")
        check(sh(d, "frobnicate").returncode != 0, "모르는 명령")
        check(sh(d, "add", "Button", "--tag", "latest").returncode != 0, "판 꼴이 아닌 --tag")
        r = sh(d, "list")
        check(r.returncode == 0 and "  Button\n" in r.stdout and "  TemplateTable\n" in r.stdout, "list")
        check(sh(d, "help").returncode == 0, "help")


if __name__ == "__main__":
    for t in (test_parts_txt_fresh, test_same_as_parts, test_check_spacing_skips, test_add_remove_update, test_moves_a_0_1_folder, test_relinks_agents_file, test_layer_name_follows_the_fetched_version, test_errors_write_nothing):
        t()
    if failures:
        print("test_install: 실패\n- " + "\n- ".join(failures))
        sys.exit(1)
    print("test_install: 부품 목록 최신, 압축판·원본 묶음이 parts.py 차례와 같음(5조합), add·remove·update 기록, 잘못된 입력 거절 통과")
