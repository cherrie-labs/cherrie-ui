<h1><picture><source media="(prefers-color-scheme: dark)" srcset="docs/brand/mark-dark.svg"><img src="docs/brand/mark-light.svg" width="40" height="40" alt="" align="absmiddle"></picture> Armatura</h1>

프레임워크 없는 HTML 마크업과 `ui-` 클래스, CSS 변수 토큰으로 된 웹 디자인 시스템이다. 화면 견본(템플릿) <!-- count:templates -->21<!-- /count -->종을 포함해 컴포넌트 <!-- count:components -->122<!-- /count -->개가 있고, 설치하지 않고 복사해 가서 내 것으로 만든다.

개인 용도로 만든 디자인 시스템이다. MIT 라이선스로 자유롭게 가져다 써도 되지만, 이슈·PR 같은 기여는 받지 않는다.

![반은 철사 뼈대, 반은 체리색으로 칠해진 동그란 친구가 붓을 들고 웃는다](docs/armatura-hero.svg)

**문서 사이트: https://yjun1806.github.io/armatura/** — 컴포넌트·템플릿·기초 규칙·패턴을 눌러 보며 읽는다. 규칙과 사용법의 상세는 모두 문서 사이트에 있다.

## 쓰는 법

### 1. 파일을 가져온다

두 길 중 하나를 고른다.

- **복사(권하는 길):** 이 저장소의 `dist/armatura.css`(토큰 포함)와 `dist/armatura.js`를 제품 저장소에 넣는다. 필요한 컴포넌트만 담으려면 `python3 scripts/build_dist.py --pick Button,Badge,Table -o <폴더>`로 만든다.
- **공개 주소(시험용):** 시험 삼아 쓸 때는 `https://yjun1806.github.io/armatura/dist/armatura.css`와 `…/dist/armatura.js`를 바로 불러도 된다. 공개 주소는 `main`을 내보내므로 PR이 병합될 때마다 바뀐다.
- **판 고정 주소(제품용):** PR이 병합될 때마다 판 `v0.1.<N>`이 하나씩 오른다([릴리스 목록](https://github.com/yjun1806/armatura/releases)). 제품은 `https://cdn.jsdelivr.net/gh/yjun1806/armatura@v0.1.<N>/dist/armatura.css`(`…/dist/armatura.js`)처럼 판을 고정해 부르거나, 그 판의 릴리스 파일(`https://github.com/yjun1806/armatura/releases/download/v0.1.<N>/armatura.css`)을 내려받아 넣는다.

### 2. 불러온다

```html
<!doctype html>
<html lang="ko" data-theme="light" data-density="regular">
<head>
  <link rel="stylesheet" href="armatura.css">
  <style>
    @layer armatura, product;
    @layer product { /* 제품 스타일 */ }
  </style>
</head>
<body class="ui-root">
  <button class="ui-btn ui-btn--primary">저장</button>
  <span class="ui-badge ui-badge--success">완료</span>
  <script src="armatura.js"></script>
</body>
</html>
```

- `class="ui-root"`를 앱 바깥 요소에 단다. 움직임 줄이기와 한글 줄바꿈 규칙이 이 아래에서 돈다.
- `data-theme`은 `light`·`dark`다. 속성이 없으면 시스템 설정을 따른다.
- `data-density`는 `compact`(업무 화면)·`regular`(기본값)·`spacious`(읽는 글·랜딩)다. 사이트 하나에 밀도 하나다.
- 마크업은 각 컴포넌트의 `components/<이름>/preview.html`에서 옮긴다. 새 화면은 가장 가까운 템플릿 `components/Template*/`에서 시작한다.

다른 프로젝트에 붙이는 전체 절차(프레임워크별 넣는 법, 아티팩트, 글꼴, 검사)는 [`USING.md`](USING.md)에 있다.

## 에이전트에게 맡길 때

문서 사이트 쪽 링크를 에이전트에게 주면 된다. 에이전트는 [`AGENTS.md`](AGENTS.md)의 순서대로 그 쪽의 짝 문서(에이전트용 마크다운)를 열고, 짝 문서 전체 목록은 [`llms.txt`](llms.txt)에 있다. 제품 저장소에서 계속 쓸 때는 아래 셋을 더 한다.

1. [`USING.md`](USING.md) 「AI 도구에 붙여 넣기」의 안내문을 Claude Code·Codex 같은 도구에 붙여 넣는다.
2. 그 도구가 [`dist/AGENTS.armatura.md`](dist/AGENTS.armatura.md)(규칙 요약 파일)를 제품 루트에 복사한다.
3. 제품의 `AGENTS.md`(없으면 `CLAUDE.md`)가 그 파일을 가리키게 한다.

## 저장소 구조

| 자리 | 무엇 |
| --- | --- |
| `dist/` | 한 파일 합본, 컴포넌트 목록 `components.json`, 규칙 요약 파일 |
| `components/` | 컴포넌트마다 `README.md`(언제 쓰나·마크업·하지 말 것)와 `preview.html` |
| `docs/` | 원칙(`principles.md`), 기초 규칙(`foundations/`), 고칠 때의 순서(`maintaining.md`) |
| `tokens.json`·`src/` | 토큰과 컴포넌트 원본. 만드는 명령은 [`docs/repository.md`](docs/repository.md) |

## 라이선스

[MIT](LICENSE).
