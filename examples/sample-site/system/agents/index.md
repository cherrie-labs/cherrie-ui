# Armatura

프레임워크 없는 HTML 마크업과 `cherrie-` 클래스, CSS 변수 토큰으로 된 웹 디자인 시스템이다. 화면 견본(템플릿) 21종을 포함해 컴포넌트 122개가 있고, 설치하지 않고 복사해 가서 내 것으로 만든다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/index.html>
- 원천: <https://yjun1806.github.io/armatura/README.md>
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>
- 판: 개발 사본이라 판 번호가 없다. 공개 사이트는 배포할 때 이 줄에 판 번호를 찍는다. 판 목록과 바뀐 내용은 <https://github.com/yjun1806/armatura/releases>.

## 시작 순서

1. 받은 쪽의 짝 문서를 연다(「문서 사이트 주소 → 짝 문서」 표). 링크를 받지 않았으면 [템플릿](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/templates.md)에서 가장 가까운 화면 견본을 고른다.
2. 쓰는 부품만 받고 글꼴 두 줄을 넣는다. 제품 저장소에서는 설치 명령 `curl -fsSL https://yjun1806.github.io/armatura/install.sh | sh -s -- add <부품 이름…>`으로 제품 폴더 `armatura/`에 두 파일을 넣는다(짝 문서 「불러올 파일」 첫 코드). 파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 「불러올 파일」의 묶음 주소를 쓰고, 부품이 여럿이면 합치기 규칙대로 한 묶음으로 합친다. 전체 파일(`armatura.min.css`·`armatura.min.js`)은 시험하거나 여러 부품을 넓게 쓸 때 부른다.
3. 규칙 요약 <https://yjun1806.github.io/armatura/dist/AGENTS.armatura.md>를 읽는다. 설치 명령은 이 파일을 `armatura/AGENTS.armatura.md`에 함께 넣는다. 제품 `AGENTS.md`(없으면 `CLAUDE.md`)가 그 파일을 가리키게 한다.
4. 짝 문서의 마크업을 옮긴다. 쓰는 부품마다 그 부품 짝 문서의 「하지 말 것」을 지킨다. 원칙은 [원칙](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/principles.md), 문구는 [문구](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/content.md).
5. 짝 문서의 「끝나면 확인할 것」을 돈다.

## 문서 사이트 주소 → 짝 문서

문서 사이트 쪽마다 에이전트용 짝 문서가 하나씩 있다. 받은 쪽 주소를 아래 규칙으로 바꿔 연다.

| 받은 주소 | 열 짝 문서 |
| --- | --- |
| `…/system/component.html?name=<이름>` (컴포넌트) | `…/system/agents/components/<이름>.md` |
| `…/system/component.html?name=Template<이름>` (템플릿) | `…/system/agents/templates/<이름>.md` (앞의 `Template`을 뗀다) |
| `…/system/templates.html#preview=Template<이름>` (템플릿 보기 창) | `…/system/agents/templates/<이름>.md` (앞의 `Template`을 뗀다) |
| `https://yjun1806.github.io/armatura/components/<이름>/preview.html` (미리보기만 연 창) | `…/system/agents/components/<이름>.md`. 이름이 `Template`으로 시작하면 그 말을 뗀 `…/system/agents/templates/<이름>.md` |
| `…/system/foundations-<쪽>.html` (기초) | `…/system/agents/foundations/<쪽>.md` |
| `…/system/samples.html?site=<폴더>` (샘플 사이트 설명) | `…/system/agents/samples/<폴더>.md` |
| `https://yjun1806.github.io/armatura/examples/sample-site/<폴더>/<쪽>.html` (샘플 사이트의 쪽) | `…/system/agents/samples/<폴더>.md` |
| `…/system/component.html` (이름 없음) | `…/system/agents/components.md` |
| `…/system/theme-preview.html` (테마 쪽 안의 견본 화면) | `…/system/agents/themes.md` |
| `…/system/<쪽>.html` (위에 없는 쪽) | `…/system/agents/<쪽>.md` |
| `https://yjun1806.github.io/armatura/` · `https://yjun1806.github.io/armatura/examples/sample-site/` · `…/system/` (첫 화면) | `…/system/agents/index.md` |

`…/system/`은 `https://yjun1806.github.io/armatura/examples/sample-site/system/`이다. `file://`로 받은 저장소 안 주소도 같은 규칙으로 바꾸고, 그 저장소의 `examples/sample-site/system/agents/` 파일을 연다. `#preview=`는 그 값(템플릿 이름)만 쓰고 뒤의 `&width=`·`&theme=`는 뗀다. 그 밖의 `#…` 절 주소와 `scenario`·`theme`·`example` 같은 다른 쿼리는 떼고 연다.

전체 목록은 <https://yjun1806.github.io/armatura/llms.txt>에 종류별로 있다. 짝 문서는 152개다.

## 쓰는 법

### 1. 파일을 가져온다

- **설치 명령(권하는 길):** 제품 저장소에서 `curl -fsSL https://yjun1806.github.io/armatura/install.sh | sh -s -- add Button Dialog`를 돌리면 제품의 `armatura/` 폴더에 고른 부품만 담은 `armatura.css`·`armatura.js`가 생긴다. 부품을 더하거나(`add`) 빼거나(`remove`) 판을 올릴 때(`update`) 같은 명령을 다시 쓴다. npm 없이 `curl`과 `sh`만 쓴다([`USING.md`](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/getting-started.md) 2단계).
- **묶음 주소:** 파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 문서 사이트 부품 상세의 「이 부품만 불러오기」에 그 부품의 `<link>`·`<script>` 두 줄이 있다. 여럿이면 시작하기 쪽 「쓰는 부품만 불러오기」에서 함께 고른다. 판을 고정한 jsDelivr 묶음 주소라 제품에 그대로 쓴다. Button 하나면 약 11KB(brotli)다. 묶음에는 부품 미리보기에 나온 아이콘만 드니, 다른 아이콘은 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸에서 더한다([`USING.md`](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/getting-started.md) 2단계).
- **전체 파일:** 시험하거나 여러 부품을 넓게 쓸 때는 `dist/armatura.min.css`(토큰 포함)·`dist/armatura.min.js`를 쓴다. 판 고정 주소는 `https://cdn.jsdelivr.net/gh/yjun1806/armatura@v0.1.<N>/dist/armatura.min.css`이고, 판 목록은 [릴리스](https://github.com/yjun1806/armatura/releases)에 있다. 주석이 있는 원본은 `.min`을 뺀 이름이다.

크기는 [`dist/README.md`](https://yjun1806.github.io/armatura/dist/README.md)에 있다.

### 2. 불러온다

```html
<!doctype html>
<html lang="ko" data-theme="light" data-density="regular">
<head>
  <link rel="stylesheet" href="armatura/armatura.css">
  <style>
    @layer cherrie, product;
    @layer product { /* 제품 스타일 */ }
  </style>
</head>
<body class="cherrie-root">
  <button class="cherrie-btn cherrie-btn--primary">저장</button>
  <span class="cherrie-badge cherrie-badge--success">완료</span>
  <script src="armatura/armatura.js"></script>
</body>
</html>
```

- `class="cherrie-root"`를 앱 바깥 요소에 단다. 움직임 줄이기와 한글 줄바꿈 규칙이 이 아래에서 돈다.
- `data-theme`은 `light`·`dark`다. 속성이 없으면 시스템 설정을 따른다.
- `data-density`는 `compact`(업무 화면)·`regular`(기본값)·`spacious`(읽는 글·랜딩)다. 사이트 하나에 밀도 하나다.
- 마크업은 각 컴포넌트의 `components/<이름>/preview.html`에서 옮긴다. 새 화면은 가장 가까운 템플릿 `components/Template*/`에서 시작한다.

다른 프로젝트에 붙이는 전체 절차(프레임워크별 넣는 법, 아티팩트, 글꼴, 검사)는 [`USING.md`](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/getting-started.md)에 있다.

## 끝나면 확인할 것

1. 콘솔 오류가 0개인지 본다.
2. 아이콘 자리가 모두 그려졌는지 본다. 콘솔에서 `document.querySelectorAll('i.cherrie-icon[data-icon]').length`가 `0`이면 `armatura.js`가 모두 svg 로 바꿨다. 0이 아니거나 콘솔에 경고 `Armatura: 없는 아이콘 <이름>`이 있으면, 묶음 주소에 그 아이콘(`icons/<이름>.min.js`)이 빠진 것이다. 「불러올 파일」의 아이콘 더하기대로 더한다.
3. `<html data-theme>`을 `light`와 `dark`로 바꿔 한 번씩 연다. 글자가 바탕에 묻히지 않는지 본다.
4. 색을 Armatura 토큰(`var(--cherrie-text)` 같은)으로만 칠했는지 본다. 토큰끼리의 대비는 원본 검사 `scripts/check_contrast.py`(글자 4.5:1, 선·큰 글자 3:1)를 통과한 값이다. 제품이 새 색을 더했으면 그 글자·바탕 쌍을 같은 기준으로 잰다.
5. 창 폭을 390px로 줄여 연다. 콘솔에서 `document.documentElement.scrollWidth <= innerWidth`가 `true`여야 가로 넘침이 없다. 이 문서의 「좁은 폭」 절대로 배치가 바뀌는지 본다.
6. 키보드 Tab 으로 조작 요소를 모두 지나가 본다. 포커스 윤곽(2px `focus-ring`)이 보이고, 글자 없는 단추에는 `aria-label`이 있어야 한다.
7. 간격 규칙을 검사한다. 검사기는 `tokens.json`을 한 폴더 위에서 읽는다:

   ```sh
   mkdir -p .armatura-check/scripts
   curl -fsSL -o .armatura-check/scripts/check_spacing.py https://yjun1806.github.io/armatura/scripts/check_spacing.py
   curl -fsSL -o .armatura-check/tokens.json https://yjun1806.github.io/armatura/tokens.json
   python3 .armatura-check/scripts/check_spacing.py --root <화면 폴더> --verbose
   ```

   나온 경고(원시 간격 `padding: 13px`, `data-density` 없음 등)를 고친다.

브라우저나 웹을 쓸 수 없어 위 번호 가운데 돌리지 못한 것이 있으면, 그 대신 글로 대조한다. 쓴 `cherrie-` 클래스가 모두 이 문서나 관련 짝 문서에 나오는지, `style`과 `<style>`의 색·간격이 모두 `var(--…)`인지, 글자 없는 단추에 `aria-label`이 있는지 본다. 돌리지 못한 확인은 결과 보고에 적는다.
