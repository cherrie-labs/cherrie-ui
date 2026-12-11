"""문서 사이트와 짝 문서에 싣는 글에서 Cherrie 저장소 개발용 내용을 걷어 낸다. guides.py · component_doc.py · agents.py 가 원천 마크다운을 읽을 때 부른다.

문서 사이트(examples/sample-site/system/ 의 쪽)와 짝 문서(agents/**/*.md, llms.txt)의 독자는 Cherrie 를 가져다 쓰는 사람과 에이전트다.
원천 문서(컴포넌트 README, docs/foundations/, USING.md, 샘플 사이트 README)는 저장소를 고치는 사람도 읽어서, 저장소의 빌드 · 시험 · 캡처 도구 이야기가 섞여 있다.
원천은 그대로 두고, 화면과 짝 문서로 옮기는 글에서만 아래 규칙으로 뺀다.
  - DEV_SECTIONS 의 절(제목 줄부터 같은 단계 이하 다음 제목 앞까지)
  - 개발용 이름(DEV)이 든 괄호 덧말은 괄호째, 그래도 개발용 이름이 남은 문장은 문장째
  - 문장이 모두 빠진 목록 항목(딸린 줄 포함) · 표 행 · 문단, 개발용 명령이 든 코드 블록(바로 앞 「…:」 소개 문단 포함), 본문이 빈 제목
가져다 쓰는 사람이 자기 제품이나 원본을 받은 폴더에서 돌리는 명령(brand.py · check_spacing.py · check_contrast.py · build_dist.py · build_tokens.py)은 남긴다.
tools/capture/test-public-scope.mjs 가 그린 쪽과 짝 문서에서 같은 이름을 다시 찾는다(그쪽 목록과 함께 고친다)."""
import re

# 저장소를 고치는 사람만 쓰는 이름: 개인 경로, 저장소 빌드·시험 스크립트, 캡처 도구, 저장소 유지 문서, 저장소 할 일 메모
DEV = re.compile("|".join([
    r"~/Documents", r"/Users/", r"\borca\b",
    r"\bbuild_(?!dist\.py|tokens\.py)[a-z_]+\.py", r"check_vars\.py", r"density\.py",
    r"\btest_[a-z0-9_]+\.py", r"check_js_syntax", r"(?<![\w-])build\.py",
    r"tools/capture", r"\b[\w-]+\.mjs\b", r"capture\.json", r"\bauditPage\b", r"\bPAGE_GATES\b", r"\bauditIconStart\b", r"--page-advisory",
    r"캡처 (?:관문|검사|도구)", r"캡처가 (?:실패|잡|잰)", r"쪽 단위 검사가", r"쪽 (?:단위 )?검사 「",
    r"docs/maintaining\.md", r"docs/repository\.md", r"CONTRIBUTING\.md",
    # 저장소 할 일 메모(「현재 상태:」 · 「… 일이 남았다」), 캡처 판정 전용 속성
    r"현재 상태:", r"바꾸는 일이 남았다", r"data-audit-",
]))

# 통째로 빼는 절: 샘플 사이트 README 의 저장소 점검 절차 · 검토 메모, 컴포넌트 README 의 저장소에 들이는 절차 · 캡처 판정 · 고친 기록, themes/README.md 의 저장소 검사
DEV_SECTIONS = ("점검 순서", "지금 보이는 결함", "새 아이콘 들이기", "저장소에서 만들고 검사하기", "시험", "캡처", "고친 기록")

# 캡처 판정만 읽는 속성(data-audit-skip="판정: 이유"). 복사해 가는 예시 코드에 들어가면 제품 마크업에 검사기 메모가 남는다
DEV_ATTR = re.compile(r'\s+data-audit-[a-z-]+(?:="[^"]*"|=\'[^\']*\')?')


def strip_dev_attrs(html):
    """예시 코드(복사용 마크업)에서 캡처 판정 전용 속성을 뺀다. 그려지는 미리보기는 원천 preview.html 그대로라 판정은 그대로 돈다"""
    return DEV_ATTR.sub("", html or "")


HEADING = re.compile(r"^(#{1,6})\s+(.*?)\s*$")
ITEM = re.compile(r"^(\s*)([-*]|(\d+)\.)\s+(.*)$")
FENCE = re.compile(r"^\s*(```|~~~)")
# 문서 예 시험이 코드 블록을 찾는 표지(코드 블록 바로 위 줄). 저장소 시험용이라 공개 쪽에 싣지 않는다
DOC_EXAMPLE = re.compile(r"^\s*<!-- doc-example: [\w-]+ -->\s*$")


def is_dev(text):
    return bool(DEV.search(text or ""))


def dev_section(title):
    t = re.sub(r"[`*]", "", title).strip()
    return any(t == s or t.startswith(s + "(") or t.startswith(s + " ") for s in DEV_SECTIONS)


def _parens(text):
    """괄호 덧말 (…) 의 (시작, 끝) — 한 겹 안쪽 괄호까지. 줄 안 코드(`…`) 속 괄호는 세지 않는다"""
    out, stack, code = [], [], False
    for i, ch in enumerate(text):
        if ch == "`":
            code = not code
        elif code:
            continue
        elif ch == "(":
            stack.append(i)
        elif ch == ")" and stack:
            start = stack.pop()
            if not stack:
                out.append((start, i + 1))
    return out


def _sentences(text):
    """문장 끝(. ! ?) 뒤 빈칸에서 나눈다. 줄 안 코드 속 마침표는 끝이 아니다"""
    out, cur, code = [], [], False
    i = 0
    while i < len(text):
        ch = text[i]
        cur.append(ch)
        if ch == "`":
            code = not code
        elif not code and ch in ".!?" and i + 1 < len(text) and text[i + 1] == " ":
            out.append("".join(cur))
            cur = []
            while i + 1 < len(text) and text[i + 1] == " ":
                i += 1
        i += 1
    if cur:
        out.append("".join(cur))
    return out


def clean_text(text):
    """한 줄 글: 개발용 괄호 덧말을 빼고, 그래도 개발용 이름이 남은 문장을 뺀다. 남은 글이 없으면 빈 글"""
    if not is_dev(text):
        return text
    for a, b in reversed(_parens(text)):
        if is_dev(text[a:b]):
            text = text[:a].rstrip(" ") + text[b:] if text[:a].endswith(" ") else text[:a] + text[b:]
    sents = _sentences(text)
    # 첫 문장(그 글의 주제)이 개발용이면 뒤 문장은 그 검사·도구를 풀어 쓴 것이라 글째 뺀다
    if sents and is_dev(sents[0]):
        return ""
    kept = [s for s in sents if not is_dev(s)]
    out = " ".join(s.strip() for s in kept).strip()
    # 문장 앞 굵은 글자 머리(**…:**)만 남으면 뺀다
    return "" if re.fullmatch(r"(\*\*[^*]+\*\*\s*)?[:：]?", out) else out


def _row(line):
    cells = line.strip().strip("|").split("|")
    return [c.strip() for c in cells]


def clean_md(text):
    """마크다운 글 전체에 위 규칙을 건다"""
    if not text:
        return text
    lines = text.split("\n")
    out = []
    i, n = 0, len(lines)
    skip_level = 0          # 빼는 절의 제목 단계(0 이면 빼는 중이 아님)
    drop_indent = None      # 뺀 목록 항목의 들여쓰기: 이보다 깊은 딸린 줄을 함께 뺀다
    shift = {}              # 들여쓰기 → 앞에서 뺀 번호 목록 항목 수(뒤 항목 번호를 당긴다)
    while i < n:
        line = lines[i]
        if FENCE.match(line):
            j = i + 1
            while j < n and not FENCE.match(lines[j]):
                j += 1
            block = lines[i:j + 1]
            i = j + 1
            if skip_level or (drop_indent is not None and len(line) - len(line.lstrip()) > drop_indent):
                continue
            drop_indent = None
            # 개발용 명령이 한 줄이라도 든 코드 블록은 통째로 뺀다(일부 줄만 남기면 따라 할 수 없는 절차가 된다).
            # 바로 앞의 「…법:」 같은 소개 문단도 함께 뺀다
            if any(is_dev(l) for l in block[1:-1]):
                while out and not out[-1].strip():
                    out.pop()
                if out and out[-1].rstrip().endswith((":", "：")) and not ITEM.match(out[-1]) and not HEADING.match(out[-1]):
                    out.pop()
                out.append("")
                continue
            out += block
            continue
        if DOC_EXAMPLE.match(line):
            i += 1
            continue
        h = HEADING.match(line)
        if h:
            level = len(h.group(1))
            if skip_level and level > skip_level:
                i += 1
                continue
            skip_level = 0
            drop_indent = None
            shift = {}
            if dev_section(h.group(2)):
                skip_level = level
                i += 1
                continue
            out.append(line)
            i += 1
            continue
        if skip_level:
            i += 1
            continue
        indent = len(line) - len(line.lstrip())
        if drop_indent is not None:
            if not line.strip() or indent > drop_indent:
                if line.strip():
                    i += 1
                    continue
            else:
                drop_indent = None
        if not line.strip():
            out.append(line)
            i += 1
            continue
        m = ITEM.match(line)
        if m:
            body = clean_text(m.group(4))
            if not body:
                drop_indent = indent
                if m.group(3):
                    shift[indent] = shift.get(indent, 0) + 1
                i += 1
                continue
            marker = m.group(2)
            if m.group(3) and shift.get(indent):
                marker = f"{int(m.group(3)) - shift[indent]}."
            out.append(f"{m.group(1)}{marker} {body}")
            i += 1
            continue
        if indent == 0 and not line.startswith("|"):
            shift = {}
        if line.lstrip().startswith("|"):
            cells = _row(line)
            if all(re.fullmatch(r":?-{2,}:?", c) for c in cells if c):
                out.append(line)
            elif is_dev(cells[0]):
                pass
            elif is_dev(line):
                out.append(line[:indent] + "| " + " | ".join(clean_text(c) for c in cells) + " |")
            else:
                out.append(line)
            i += 1
            continue
        quote = re.match(r"^(\s*>\s?)(.*)$", line)
        if quote:
            body = clean_text(quote.group(2))
            if body or not quote.group(2).strip():
                out.append(quote.group(1) + body)
            i += 1
            continue
        body = clean_text(line.strip())
        if body:
            out.append(line[:indent] + body)
        i += 1
    return _drop_empty_headings("\n".join(out))


def _drop_empty_headings(text):
    lines = text.split("\n")
    keep = [True] * len(lines)
    fence = False
    heads = []
    for k, l in enumerate(lines):
        if FENCE.match(l):
            fence = not fence
        if not fence:
            h = HEADING.match(l)
            if h:
                heads.append((k, len(h.group(1))))
    for idx, (k, level) in enumerate(heads):
        nxt = next((kk for kk, lv in heads[idx + 1:] if lv <= level), len(lines))
        if not any(lines[j].strip() and not HEADING.match(lines[j]) for j in range(k + 1, nxt)):
            keep[k] = False
    out = [l for k, l in enumerate(lines) if keep[k]]
    return re.sub(r"\n{3,}", "\n\n", "\n".join(out))
