# Calendar

Cherrie 템플릿(화면 견본, 분류: 도구, 밀도: `compact`). 왼쪽에 한 달 달력, 오른쪽에 고른 날의 일정 목록을 두고 대화상자로 새 일정을 만드는 달력 일정 견본이다.

- 사람이 보는 쪽: <https://yjun1806.github.io/armatura/examples/sample-site/system/component.html?name=TemplateCalendar>
- 원천: <https://yjun1806.github.io/armatura/components/TemplateCalendar/README.md>, <https://yjun1806.github.io/armatura/components/TemplateCalendar/preview.html>
- 짝 문서 전체 목록: <https://yjun1806.github.io/armatura/llms.txt>

## 이 템플릿 스타일로 만들기

1. 아래 「전체 마크업」을 새 HTML 파일로 저장한다. Cherrie 두 줄(`armatura.css`·`armatura.js`)은 공개 주소로 넣어 두었다.
2. 제품이면 두 줄을 「불러올 파일」의 이 템플릿 묶음 주소 두 줄(판 고정)로 바꾼다. 부품을 더 쓰면 그 부품까지 합친 묶음으로 바꾼다.
3. 바깥 틀은 그대로 둔다. 이 견본의 배치 부품은 [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md)이다.
4. 「화면 순서」의 자리마다 글과 데이터를 제품 것으로 바꿔 끼운다. 본문 글, 표·목록 행, `<script>` 안 데이터 배열이 바꿀 자리다.
5. 클래스 이름, `data-*`·`aria-*` 속성 이름과 키워드 값(`data-cherrie="…"`, `aria-expanded` 등), `<style>`의 배치 규칙은 바꾸지 않는다. 사람이 읽는 속성 값(`aria-label`, 오류 문구 `data-error-*`)은 제품 글로 바꾼다. 새 자리가 필요하면 아래 부품의 짝 문서에서 마크업을 옮긴다.
6. 쓰인 부품: [SidebarNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SidebarNav.md), [Icon](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Icon.md), [Button](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Button.md), [Avatar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Avatar.md), [FilterBar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FilterBar.md), [Tag](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tag.md), [Calendar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Calendar.md), [Drawer](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Drawer.md), [Dialog](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Dialog.md), [TextField](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TextField.md), [DateInput](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/DateInput.md), [Switch](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Switch.md), [TimeInput](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TimeInput.md), [Select](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Select.md), [Toast](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Toast.md), [List](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/List.md), [EmptyState](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/EmptyState.md). 부품마다 짝 문서의 「하지 말 것」을 지킨다.
7. 「바꿔 쓸 때 지킬 것」과 「하지 말 것」을 지킨다.
8. 「끝나면 확인할 것」을 돈다.

## 불러올 파일

쓰는 부품만 받는다. 제품 저장소에서는 CLI로 제품 폴더에 넣는다.

```bash
npx cherrie add TemplateCalendar
```

CLI는 제품 폴더 `cherrie/`에 고른 부품(과 그 부품이 쓰는 부품·아이콘)만 담은 `cherrie.css`·`cherrie.js`, 규칙 요약 `AGENTS.cherrie.md`, 받은 판과 부품을 적은 `cherrie.json`을 넣는다. Node 18 이상이 있어야 한다. 부품을 더하면 `add <이름>`, 빼면 `remove <이름>`, 판을 올리면 `update`를 같은 꼴로 돌린다. 두 파일은 기록으로 다시 만들므로 손으로 고치지 않는다. 미리보기 밖 아이콘은 `--icons <이름,…>`, 주석 없는 압축판은 `--min`을 붙인다. 화면은 `<link rel="stylesheet" href="cherrie/cherrie.css">`와 `<script src="cherrie/cherrie.js" defer></script>`로 부른다(경로는 제품에 맞춘다). 부품 짝 문서는 `npx cherrie docs <부품>`으로도 읽는다.

React 앱은 `npm i cherrie` 뒤 진입 파일에서 `import "cherrie/css";`로 CSS를 한 번 불러오고 `cherrie/react`의 부품을 쓴다(React 18 이상). 이 길에서는 바닐라 스크립트(`cherrie.js`)를 부르지 않는다. 생성 부품이 스스로 행동을 붙인다.

파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 묶음 주소로 부른다. 아래 두 줄은 이 템플릿이 쓰는 CSS 파일 50개(토큰 포함)와 스크립트 34개 · 아이콘 13개를 jsDelivr 가 차례대로 이어 한 주소로 보내는 묶음 주소다. 받는 크기는 brotli 로 CSS 약 49.4KB · JS 약 104.3KB다(전체 압축판은 CSS 42.4KB · JS 167.0KB). `<N>`은 모두 같은 판 번호로 바꾼다. 가장 새 판은 <https://github.com/yjun1806/armatura/releases>에 있다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/tokens.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/00-base.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/alert.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/app-shell.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/avatar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/badge.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/bottom-sheet.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/calendar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/card.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chart.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/chat.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/check.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/code-block.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/context-menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/copy-button.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/date-input.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/date-range-input.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/datetime-input.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/diagram.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/dialog.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/drawer.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/empty.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/example.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/field.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/filter-bar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/form-layout.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/icon.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/list.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/menu.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mermaid.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/mobile-nav.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/page.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/popover.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/prose.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/section-summary.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/section.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/segmented.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/select.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/sidebar.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/skeleton.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/switch.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/table.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tabs.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tag.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/text.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/time-input.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/toast.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/tooltip.min.css,gh/yjun1806/armatura@v0.2.<N>/dist/parts/css/zz-reduced-motion.min.css">
<script src="https://cdn.jsdelivr.net/combine/gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/00-core.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/bell.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/calendar-blank.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/calendar-plus.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/caret-down.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/check.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/columns.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/copy.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/house.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/list.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/trash.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/users.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/warning-circle.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/icons/x.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/01-icons.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/02-format.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/code-block.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/diagram-render.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/example.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/mermaid.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-runtime.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-stack.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-app-shell.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-dialog.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-bottom-sheet.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-date.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-calendar.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-channel.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-chart.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-chat-panel.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-chat.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-float.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-listbox.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-composer.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-copy-button.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-field-error.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-date-input.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-field-validate.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-filter-bar.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-segmented.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-select.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-sidebar.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-time-input.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-toast.min.js,gh/yjun1806/armatura@v0.2.<N>/dist/parts/js/h-start.min.js"></script>
```

이 묶음에 든 아이콘: `bell`, `calendar-blank`, `calendar-plus`, `caret-down`, `check`, `columns`, `copy`, `house`, `list`, `trash`, `users`, `warning-circle`, `x`. 묶음에 드는 아이콘은 부품 미리보기에 나온 것뿐이다. 제품 마크업이 다른 아이콘(`data-icon="<이름>"`)을 쓰면 CLI에는 `npx cherrie add --icons <이름,…>`을 돌리고, 묶음 주소에는 JS 묶음 주소의 `js/01-icons.min.js` 항목 바로 앞에 `gh/…/dist/parts/icons/<이름>.min.js` 항목을 같은 판으로 더한다(아이콘끼리는 이름 차례). 더하지 않으면 그 아이콘은 빈 `<i>`로 남고 콘솔에 경고(`Armatura: 없는 아이콘 <이름>`)만 찍힌다. 저장소에서는 `python3 scripts/parts.py <부품,…> --icons <이름,…> --tag v<판>`이 아이콘까지 넣은 주소를 만들고, 문서 사이트 시작하기 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸도 같다.

부품을 여럿 쓰면 부품마다 줄을 따로 넣지 않고 한 묶음으로 합친다. 각 부품 짝 문서의 묶음 주소에서 쉼표로 가른 `gh/…` 항목을 모아 같은 항목은 한 번만 두고, CSS 는 `tokens.min.css`를 맨 앞에 두고 나머지 `css/…`를 파일 이름 차례로, JS 는 `js/00-core.min.js`, `icons/…`(이름 차례), `js/01-icons.min.js`, 나머지 `js/…`(파일 이름 차례) 순으로 잇는다. 한 주소가 8,000자를 넘으면 차례를 지킨 채 두 주소로 나눠 `<link>`·`<script>`를 한 줄씩 더 둔다. CSS 와 JS 를 한 주소에 섞지 않는다(jsDelivr 가 400 을 돌려준다).

전체 파일은 시험하거나 여러 부품을 넓게 쓸 때 부른다. 공개 주소는 저장소 `main`을 내보내므로 PR이 병합될 때마다 바뀐다. 제품에는 판을 고정한 주소를 부르거나 그 판의 파일을 내려받는다.

판은 `v0.2.<N>` 꼴이고, PR이 병합될 때마다 N이 하나씩 오른다. 판 목록과 판마다 바뀐 내용은 <https://github.com/yjun1806/armatura/releases>에 있다. 판 고정 주소의 `<N>`에 고른 판 번호를 넣는다. 내려받으려면 `curl -fsSLO https://github.com/yjun1806/armatura/releases/download/v0.2.<N>/armatura.min.css`(스크립트는 `armatura.min.js`, 주석이 있는 원본은 `.min`을 뺀 이름)로 그 판의 릴리스 파일을 받는다. 릴리스 파일은 첫 줄에 판 머리(`/* Armatura @v0.2.<N> …`)가 찍혀 있다.

| 무엇 | 공개 주소(시험용) | 판 고정 주소(제품용) | 원본 저장소 안 경로 |
| --- | --- | --- | --- |
| CSS(토큰 포함) | https://yjun1806.github.io/armatura/dist/armatura.css | https://cdn.jsdelivr.net/gh/yjun1806/armatura@v0.2.<N>/dist/armatura.css | `dist/armatura.css` |
| 스크립트 | https://yjun1806.github.io/armatura/dist/armatura.js | https://cdn.jsdelivr.net/gh/yjun1806/armatura@v0.2.<N>/dist/armatura.js | `dist/armatura.js` |
| CSS 압축판(토큰 포함, 주석·빈칸 없음) | https://yjun1806.github.io/armatura/dist/armatura.min.css | https://cdn.jsdelivr.net/gh/yjun1806/armatura@v0.2.<N>/dist/armatura.min.css | `dist/armatura.min.css` |
| 스크립트 압축판 | https://yjun1806.github.io/armatura/dist/armatura.min.js | https://cdn.jsdelivr.net/gh/yjun1806/armatura@v0.2.<N>/dist/armatura.min.js | `dist/armatura.min.js` |
| 본문 글꼴 Pretendard | https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css | 왼쪽과 같다 | 없음(CDN) |
| 코드 글꼴 IBM Plex Mono | https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap | 왼쪽과 같다 | 없음(CDN) |

- `class="cherrie-root"`를 앱 바깥 요소에 단다. `data-theme`은 `light`·`dark`이고, 없으면 시스템 설정을 따른다.
- `data-density`는 `compact` · `regular` · `spacious`다. 사이트 하나에 밀도 하나다([간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)).
- 견본 테마(`ink`(먹) · `forest`(숲) · `plum`(자두))를 쓰려면 Cherrie CSS 뒤에 `https://yjun1806.github.io/armatura/themes/<id>.css`를 더 불러온다([테마](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/themes.md)).
- 묶음 주소에 든 원천 파일. CSS 조각: `00-base.css`, `alert.css`, `app-shell.css`, `avatar.css`, `badge.css`, `bottom-sheet.css`, `button.css`, `calendar.css`, `card.css`, `chart.css`, `chat.css`, `check.css`, `code-block.css`, `context-menu.css`, `copy-button.css`, `date-input.css`, `date-range-input.css`, `datetime-input.css`, `diagram.css`, `dialog.css`, `drawer.css`, `empty.css`, `example.css`, `field.css`, `filter-bar.css`, `form-layout.css`, `icon.css`, `list.css`, `menu.css`, `mermaid.css`, `mobile-nav.css`, `page.css`, `popover.css`, `prose.css`, `section-summary.css`, `section.css`, `segmented.css`, `select.css`, `sidebar.css`, `skeleton.css`, `switch.css`, `table.css`, `tabs.css`, `tag.css`, `text.css`, `time-input.css`, `toast.css`, `tooltip.css`, `zz-reduced-motion.css`. 전용 스크립트: `00-core.js`, `01-icons.js`, `02-format.js`, `chart.js`, `chat.js`, `code-block.js`, `diagram-render.js`, `example.js`, `h-app-shell.js`, `h-bottom-sheet.js`, `h-calendar.js`, `h-channel.js`, `h-chart.js`, `h-chat-panel.js`, `h-chat.js`, `h-composer.js`, `h-copy-button.js`, `h-date-input.js`, `h-date.js`, `h-dialog.js`, `h-field-error.js`, `h-field-validate.js`, `h-filter-bar.js`, `h-float.js`, `h-listbox.js`, `h-runtime.js`, `h-segmented.js`, `h-select.js`, `h-sidebar.js`, `h-stack.js`, `h-start.js`, `h-time-input.js`, `h-toast.js`, `mermaid.js`. 아이콘: `bell`, `calendar-blank`, `calendar-plus`, `caret-down`, `check`, `columns`, `copy`, `house`, `list`, `trash`, `users`, `warning-circle`, `x`.
- 토큰은 CSS 변수로 읽는다: 토큰 이름 앞에 `--cherrie-`를 붙여 `var(--cherrie-space-16)`·`var(--cherrie-border)`·`var(--cherrie-text-2)`처럼 쓴다. 아래 역할 토큰 밖의 이름(`control-md` 같은 원시 크기, 색)의 값과 쓰임은 [토큰](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/tokens.md)에서 가는 기초 쪽 짝 문서의 토큰 표에 있다.
- 화면을 조립하는 간격·여백·높이·글자는 밀도 역할 토큰 28개다: `gap-tight` · `gap-item` · `gap-group` · `gap-block` · `gap-section` · `gap-aside` · `page-pad-top` · `page-pad-bottom` · `page-gutter` · `band-pad` · `pad-box-block` · `pad-box-inline` · `pad-row-block` · `control-h` · `control-icon` · `control-h-row` · `row-h` · `copy-body` · `copy-prose` · `copy-lead` · `copy-cell` · `copy-card` · `heading-page` · `heading-section` · `heading-card` · `heading-prose-2` · `heading-prose-3` · `read-max`. 원시 간격(`space-*`)은 부품 안쪽 고정 치수에만 쓴다([간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md)).
- 배치 분류 부품: [Accordion](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Accordion.md), [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [AspectRatio](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AspectRatio.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Cluster](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Cluster.md), [Container](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Container.md), [Divider](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Divider.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md), [Frame](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Frame.md), [Grid](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Grid.md), [Lines](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Lines.md), [Link](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Link.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [ScrollArea](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/ScrollArea.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [Stack](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Stack.md), [Table](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Table.md), [Tabs](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tabs.md). 가로 줄은 `cherrie-cluster`, 세로 쌓기는 `cherrie-stack`, 칸 나누기는 `cherrie-grid`이고, 클래스와 변형은 각 짝 문서에 있다.
- 아이콘(`<i class="cherrie-icon" data-icon="<이름>"></i>`)은 Cherrie 스크립트(`cherrie.js`)가 svg 로 바꾼다. `cherrie/react`의 부품은 svg 를 직접 그린다. 스크립트를 빼면 아이콘이 비어 보인다. 묶음 주소로 받았으면 그 묶음에 든 아이콘만 그려지므로, 다른 이름은 「불러올 파일」 첫 절대로 묶음에 더한다. 쓸 수 있는 이름 118개: `archive` · `arrow-clockwise` · `arrow-counter-clockwise` · `arrow-down` · `arrow-left` · `arrow-right` · `arrow-u-up-left` · `arrow-u-up-right` · `arrow-up` · `article` · `bell` · `bounding-box` · `brackets-curly` · `calendar-blank` · `calendar-plus` · `calendar-x` · `cards` · `caret-down` · `caret-left` · `caret-right` · `caret-up` · `chart-bar` · `chat-circle` · `chat-text` · `check` · `check-circle` · `check-square` · `clock` · `clock-counter-clockwise` · `columns` · `compass` · `copy` · `corners-in` · `cube` · `cursor-click` · `dots-three` · `dots-three-vertical` · `download-simple` · `export` · `eye` · `eye-slash` · `file` · `file-text` · `folder` · `folder-open` · `funnel` · `gear` · `git-pull-request` · `github-logo` · `globe-hemisphere-east` · `globe-simple` · `heart` · `house` · `image` · `info` · `layout` · `link-simple` · `list` · `list-bullets` · `lock-simple` · `magnifying-glass` · `magnifying-glass-minus` · `magnifying-glass-plus` · `map-pin` · `minus` · `moon` · `palette` · `paperclip` · `pause` · `pencil-simple` · `person-arms-spread` · `play` · `plus` · `puzzle-piece` · `question` · `quotes` · `receipt` · `rocket-launch` · `ruler` · `shapes` · `shield-check` · `shopping-bag` · `shopping-cart` · `sidebar-simple` · `sign-out` · `signpost` · `sort-ascending` · `sparkle` · `squares-four` · `stack` · `star` · `storefront` · `sun` · `swatches` · `table` · `text-aa` · `text-align-center` · `text-align-left` · `text-align-right` · `text-b` · `text-italic` · `text-underline` · `textbox` · `timer` · `trash` · `tray` · `truck` · `upload-simple` · `user` · `user-circle` · `users` · `wallet` · `warning` · `warning-circle` · `wave-sine` · `wifi-slash` · `x` · `x-circle`.

## 푸는 문제

- 「이번 달 어느 날이 바쁜가」를 달력의 점으로 훑고, 날을 누르면 그날 일정을 옆에서 읽는다. 화면을 옮기지 않아 고른 달과 거르기가 그대로 남는다.
- 새 일정은 지금 고른 날로 날짜가 채워진 대화상자에서 만든다. 만든 일정은 달력 점과 목록에 바로 더해진다.

## 화면 순서

1. **앱 틀(`AppShell --rail`):** 사이드 메뉴(홈 · 보드 · 일정 · 팀원)와 상단 막대(`h1` 「일정」 · 알림 · 내 아바타).
2. **쪽 머리(`Page`):** 「팀 일정」(`h2`)과 주 동작 「새 일정」 하나. 설명 한 줄은 보고 있는 달의 일정 수를 센다.
3. **거르기 줄(`FilterBar`):** 분류 칩 셋(회의 · 팀 · 휴가). 칩 안 수는 보고 있는 달의 그 분류 일정 수다. 처음에는 모두 켜져 있고, 누르면 그 분류를 숨긴다.
4. **달력 카드(`Card` + `Calendar --fill`):** 카드 폭을 다 채우는 한 달 달력. 일정이 있는 날에 점(셋까지)이 찍히고, 오늘과 고른 날이 표시된다.
5. **옆 칸:** 「12월 4일 금요일 · 오늘」 절(그날 일정 `List --card`, 행마다 제목 · 시각 · 장소 · 인원 · 분류 `Tag`)과 「다가오는 일정」 절(고른 날 뒤 넷). 비면 `EmptyState --compact`.
6. **새 일정 대화상자(`Dialog --sheet` + `FormLayout`):** 제목 · 날짜(`DateInput`) · 「하루 종일」(`Switch`) · 시작과 끝(`TimeInput` 두 칸) · 분류(`Select`)와 장소(두 칸). 바닥은 「취소」와 「일정 만들기」.

## 쓰는 부품

`AppShell` · `SidebarNav` · `Page` · `Button` · `FilterBar` · `Tag` · `Card` · `Calendar` · `Section` · `List` · `EmptyState` · `Dialog` · `FormLayout` · `TextField` · `DateInput` · `Switch` · `TimeInput` · `Select` · `Field`(제출 검사) · `Toast`.

## 행동

- 날을 누르면(`cherrie-calendar:change`) 옆 칸의 두 절이 그날 기준으로 바뀐다. 달을 넘기면 쪽 머리 설명과 칩 수가 그 달 기준으로 바뀐다. 달력은 보는 달을 격자의 `data-pane-month`에 적으므로 이 값이 바뀔 때 다시 그린다.
- 날마다 점은 `Cherrie.get(달력).setMarks({ 날짜: 개수 }, { label: "일정 {n}개" })`로 단다. 날 단추의 낭독 이름 뒤에 「, 일정 3개」가 붙는다. 분류 칩으로 숨긴 일정은 점에서도 빠진다.
- 「새 일정」은 대화상자를 열면서 날짜 칸을 고른 날로, 시각을 10:00–11:00으로 채운다. 제목이 비면 제출 검사(`data-cherrie="field-validate"`)가 「일정 제목을 입력해 주세요.」를 건다. 끝 시각이 시작보다 이르면 끝 칸에 「끝 시각이 시작 시각보다 늦어야 합니다.」를 건다(`setCustomValidity`).
- 시각은 「하루 종일」을 켜야만 비울 수 있다. 켜면 두 시각 칸의 `input`이 꺼지고(`disabled`) 일정은 「하루 종일」로 저장된다. 끈 채로 시작이나 끝을 비우면 제출 검사가 「시작 시각을 입력하거나 「하루 종일」을 켜 주세요.」를 건다. 시각 하나만 비운 일정이 말없이 하루 종일이 되지 않는다.
- 만들면 대화상자를 닫고, 달력이 그 날로 옮겨 가고, 토스트로 「일정을 만들었습니다」와 날짜·시각·제목을 알린다. 숨겨 둔 분류의 일정을 만들면 그 분류 칩이 다시 켜진다.
- 다른 달 날짜로 만들면 달력이 그 달로 넘어가고 쪽 머리 설명과 칩 수도 그 달 기준이 된다. `setValue`로 날을 옮겨도 보고 있는 달은 제출 처리에서 함께 바꾼다.
- 「오늘」은 기기 시계가 아니라 기준 시각이다(`<html data-cherrie-now>`). 견본은 2026-12-04 14:00으로 고정했다.

## 바꿔 쓸 때 지킬 것

- 일정 목록 하나에서 점 · 칩 수 · 두 절 · 설명 수를 모두 센다. 손으로 적은 수를 두지 않는다.
- 날짜는 `YYYY-MM-DD`, 시각은 `HH:MM`(24시간) 글자로 주고받는다. `Date`를 UTC 자정으로 만들어 넘기지 않는다(`Calendar` 「하지 말 것」).
- 하루 종일 일정은 시각 대신 「하루 종일」로 쓰고, 그날 목록에서 시각 있는 일정보다 앞에 둔다.

## 해야 할 것

README에 「해야 할 것」 절이 없다. 공통 규칙은 [원칙](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/principles.md)와 규칙 요약 <https://yjun1806.github.io/armatura/dist/AGENTS.armatura.md>를 따른다.

## 하지 말 것

- 일정 화면의 달력을 기본 폭(400px)으로 두지 않는다. 넓은 카드에서 달력이 400px에서 멈춰 가운데에 서고 좌우가 빈다. `cherrie-calendar--fill`로 채운다.
- 달력 칸 안에 일정 제목을 욱여넣지 않는다. 날 칸은 점으로 바쁨만 말하고, 제목은 옆 목록이 맡는다.
- 분류를 색 점으로만 가르지 않는다. 목록 행에 분류 이름(`Tag`)을 글자로 둔다.
- 새 일정을 다른 화면으로 옮겨 만들지 않는다. 고른 날과 거르기가 사라진다.

## 좁은 폭

### 반응형

- 밀도는 `compact`다. 일정을 훑고 고치는 업무 화면이다.
- 1024px 이상(앱 틀 폭): 달력 3 : 목록 2 두 칸. 그보다 좁으면 달력 아래에 목록이 쌓인다(`@container cherrie-app-shell`). 쪽 머리 설명은 「날짜를 누르면 그날 일정이 보입니다」처럼 방향(오른쪽·아래)을 쓰지 않는다.
- 두 칸일 때 달력 카드와 옆 칸은 본문 아래 끝까지 같은 높이로 선다. 높이는 창이 정한다(쪽이 본문 높이를 채우고 두 칸 줄이 남는 높이를 받는다). 달력은 날 칸 줄을 늘려 카드를 채우고, 옆 칸은 넘치면 혼자 스크롤한다. 옆 칸 길이(고른 날의 일정 수에 따라 230~680px)에 카드를 맞추면 날을 누를 때마다 달력 높이가 출렁이고, 카드를 내용 높이에 두면 1440px에서 카드 아래가 140px 넘게 빈다.
- 달력은 `cherrie-calendar--fill`이라 카드 폭을 다 채운다. 기본 달력처럼 400px에서 멈춰 카드 오른쪽만 비지 않는다.
- 480px 미만에서 새 일정 대화상자는 아래에서 올라오는 시트다(`cherrie-overlay--sheet`). 두 칸 줄(`cherrie-form-layout__row`)은 폼 상자가 480px 미만이면 한 칸씩 쌓인다.
- 640px 미만에서 일정 목록(`cherrie-list--card`)은 화면 끝까지 붙고, 행 글자가 쪽 제목과 같은 선(16px)에서 시작한다.

## 접근성

부품마다의 키와 낭독 규칙은 각 부품 짝 문서의 「접근성」에 있다. 공통 규칙은 [접근성](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/accessibility.md).

## 쓰인 부품의 하지 말 것

부품마다 README 「하지 말 것」 항목의 첫 문장이다. 전문과 예시는 그 부품의 짝 문서에 있다.

### AppShell

- 본문 말고 `body`가 스크롤하게 하지 않는다.
- 서랍 안 사이드바에 데스크톱과 다른 항목을 두지 않는다.

### Page

- 쪽 머리 1번 자리에 경로와 분류 라벨을 함께 두지 않는다.
- 제품 CSS로 쪽 틀의 여백이나 `--cherrie-page-gutter`·`--cherrie-page-pad-*`를 다시 선언하지 않는다.
- `read` 묶음을 가운데에 놓지 않는다.
- 옆 칸으로 튀어나오는 넓은 덩어리를 두지 않는다.

### Card

- 눌리는 카드 안에 단추나 링크를 또 넣지 않는다.
- 평소 카드에 그림자를 주지 않는다.
- `div`에 클릭만 달아 눌리는 카드를 만들지 않는다.
- 제목 없이 내용만 담은 카드를 만들지 않는다.

### Section

- 제목 옆에 상태 색 배지를 건수 대신 쓰지 않는다.
- 누르지 않는 묶음을 카드로 감싸지 않는다.
- 보조 문장을 두 줄 넘게 쓰지 않는다.

### FormLayout

- 제출 줄에 「확인」「예」 같은 단추 글자를 쓰지 않는다.
- 칸 사이 간격을 칸마다 margin으로 주지 않는다.

### SidebarNav

- 항목마다 개수 배지를 달지 않는다.
- 하위 목록을 두 단계 넘게 겹치지 않는다.
- 선택 표시를 클래스로 따로 만들지 않는다.

### Icon

- 이모지를 아이콘 대신 쓰지 않는다.
- 다른 아이콘 세트를 섞지 않는다.
- 아이콘을 손으로 그리지 않는다.

### Button

- 「확인」「예」처럼 무슨 일인지 알 수 없는 글자를 쓰지 않는다.
- 꺼짐을 `opacity`로 흐리게 만들지 않는다.
- 글자 단추에 바탕이나 좌우 여백을 따로 주지 않는다.
- 아이콘 도구 단추(`cherrie-btn--ghost`)에 글자를 넣지 않는다.
- 위험 단추를 주 단추처럼 화면 곳곳에 쓰지 않는다.
- 키 단추를 목록의 행마다 두거나 한 화면에 둘 이상 두지 않는다.
- `div`나 `span`에 클릭을 달아 단추를 흉내 내지 않는다.
- 글자 없는 단추에 `aria-label`을 빼먹지 않는다.

### Avatar

- 머리글자를 세 글자 이상 넣지 않는다.
- 상태 점을 장식으로 쓰지 않는다.
- 아바타를 눌러 동작하게 하려면 `button`으로 감싼다.

### FilterBar

- 주 단추(검정)를 이 줄에 두지 않는다.
- 동작 단추를 거르기 칩 바로 옆에 같은 간격으로 붙이지 않는다.

### Tag

- 태그에 상태 색을 입히지 않는다.
- 일반 태그를 눌러 동작하게 만들지 않는다.
- 긴 문장을 태그에 넣지 않는다.

### Calendar

- 달력만 보여 주고 키보드 입력 칸을 빼지 않는다.
- `Date`를 UTC 자정으로 만들어 넘기지 않는다.

### Drawer

- 한 화면에서 끝나는 짧은 확인을 서랍에 담지 않는다.
- 4단 이상 쌓지 않는다.
- 머리 높이를 바꾸지 않는다.
- 서랍 위에 `Dialog`를 겹치지 않는다.

### Dialog

- 「확인」「예」 같은 단추 글자를 쓰지 않는다.
- 대화상자 위에 대화상자를 겹치지 않는다.
- 긴 폼이나 여러 단계 흐름을 담지 않는다.

### TextField

- 자리표시 글자(`placeholder`)로 label을 대신하지 않는다.
- 오류를 빨간 테두리만으로 알리지 않는다.
- 꺼진 칸을 `opacity`로 흐리지 않는다.
- 칸마다 `margin`으로 간격을 주지 않는다.

### DateInput

- 입력 칸을 읽기 전용으로 막고 달력만 쓰게 하지 않는다.
- 서버 검증을 이 칸의 검증으로 갈음하지 않는다.

### Switch

- 글자를 「켜기」「끄기」로 뒤집지 않는다.
- 저장해야 반영되는 항목에 쓰지 않는다.
- 꺼짐을 `opacity`로 흐리지 않는다.
- 트랙 색만으로 상태를 말하지 않는다.

### TimeInput

- 시각에 시간대를 붙이지 않는다.
- 목록 간격이 곧 입력 제한인 것처럼 안내하지 않는다.

### Select

- label 없이 쓰지 않는다.
- 동작을 일으키는 용도로 쓰지 않는다.
- 트리거(`cherrie-select__trigger`)를 마크업에 직접 쓰지 않는다.
- 꺼진 칸을 `opacity`로 흐리지 않는다.

### Toast

- 읽어야만 하는 안내나 경고를 Toast에 넣지 않는다.
- 같은 결과를 토스트 여러 개로 반복하지 않는다.
- 토스트 안에 입력 칸이나 긴 글을 넣지 않는다.

### EmptyState

- 「데이터가 없습니다」처럼 이유도 다음 동작도 없는 문구로 끝내지 않는다.
- 빈 상태 제목과 같은 말을 쪽 제목·쪽 머리 설명·바로 위 절 제목에 되풀이하지 않는다(쪽 제목 「아직 올린 글이 없습니다」 + 빈 상태 「첫 글을 준비하고 있습니다」).
- 오류를 비었음과 같은 모양으로 그리지 않는다.
- 일러스트나 이모지로 마크를 대신하지 않는다.
- 제목을 낫표(「」)로 시작하거나 낫표 뒤에 조사를 붙여 끝내지 않는다.

## 전체 마크업

`components/TemplateCalendar/preview.html` 그대로다. 미리보기용 `standalone.js` 한 줄만 Cherrie 두 줄로 바꾸고, 상대 주소를 공개 주소로 바꿨다. 그려진 모양: <https://yjun1806.github.io/armatura/components/TemplateCalendar/preview.html>

```html
<!doctype html>
<html lang="ko" data-density="compact" data-cherrie-now="2026-12-04T14:00:00+09:00"><head>
<meta charset="utf-8"><title>TemplateCalendar — preview</title><meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap">
<link rel="stylesheet" href="https://yjun1806.github.io/armatura/dist/armatura.css">
<script src="https://yjun1806.github.io/armatura/dist/armatura.js"></script>
<style>
  /* 배치만 둔다. 앱 틀이 창 높이를 채운다 */
  body { margin: 0; height: 100dvh; background: var(--cherrie-bg); }
  /* 달력(왼쪽, 넓게)과 그날 일정 목록(오른쪽). 1024px 미만 앱 틀에서는 한 열로 쌓는다.
     달력은 cherrie-calendar--fill 로 카드 폭을 다 채운다(달력이 최대 폭에서 멈춰 카드 오른쪽만 비지 않게) */
  .app-cal { display: grid; grid-template-columns: minmax(0, 3fr) minmax(0, 2fr); gap: var(--cherrie-gap-section); align-items: start; }
  .app-cal__side { display: grid; align-content: start; gap: var(--cherrie-gap-section); }
  @container cherrie-app-shell (max-width: 1023px) { .app-cal { grid-template-columns: minmax(0, 1fr); } }
  /* 1024px 이상(두 칸): 달력 카드와 옆 칸이 쪽 아래 끝까지 같은 높이로 선다(왼쪽 카드만 일찍 끝나 아래가 비지 않게).
     높이는 창이 정한다 — 쪽이 본문 높이를 채우고, 두 칸 줄이 남는 높이를 받는다. 달력은 줄(날 칸)을 늘려 카드를 채운다.
     옆 칸 길이는 고른 날의 일정 수에 따라 바뀌므로 줄 높이를 정하지 않는다(height 0 + min-height 100%). 넘치면 옆 칸만 스크롤한다.
     옆 칸 길이에 카드를 맞추면 날을 누를 때마다 달력 높이가 출렁인다 */
  @container cherrie-app-shell (min-width: 1024px) {
    .cherrie-page:has(> .app-cal) { min-height: 100%; grid-template-rows: auto auto minmax(0, 1fr); }
    .app-cal { align-items: stretch; }
    .app-cal__side { height: 0; min-height: 100%; overflow: auto; }
    .app-cal > .cherrie-card { display: grid; }
    .app-cal .cherrie-calendar { height: 100%; grid-template-rows: auto minmax(0, 1fr); }
    .app-cal :is(.cherrie-calendar__body, .cherrie-calendar__panes, .cherrie-calendar__grid) { height: 100%; }
    .app-cal .cherrie-calendar__grid td { height: auto; }
    .app-cal .cherrie-calendar__day { height: 100%; min-height: var(--cherrie-control-md); }
  }
</style></head>
<body class="cherrie-root">
<div class="cherrie-app-shell cherrie-app-shell--rail" data-cherrie="app-shell">
  <a class="cherrie-app-shell__skip" href="#cal-main">본문으로 건너뛰기</a>
  <div class="cherrie-app-shell__grid">
    <div class="cherrie-app-shell__side">
      <nav class="cherrie-sidebar" data-cherrie="sidebar" aria-label="주 메뉴">
        <p class="cherrie-sidebar__brand">팀 작업</p>
        <div class="cherrie-sidebar__group">
          <ul class="cherrie-sidebar__list">
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="house"></i><span class="cherrie-sidebar__label">홈</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="columns"></i><span class="cherrie-sidebar__label">보드</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#" aria-current="page"><i class="cherrie-icon" data-icon="calendar-blank" data-weight="fill"></i><span class="cherrie-sidebar__label">일정</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="users"></i><span class="cherrie-sidebar__label">팀원</span></a></li>
          </ul>
        </div>
      </nav>
    </div>
    <header class="cherrie-app-shell__top">
      <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-app-shell__menu" data-cherrie-open="cal-nav" aria-label="메뉴 열기" aria-haspopup="dialog"><i class="cherrie-icon" data-icon="list"></i></button>
      <h1 class="cherrie-app-shell__title">일정</h1>
      <div class="cherrie-app-shell__spacer"></div>
      <div class="cherrie-app-shell__actions">
        <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" aria-label="알림"><i class="cherrie-icon" data-icon="bell"></i></button>
        <span class="cherrie-avatar cherrie-avatar--sm" role="img" aria-label="김하늘">김</span>
      </div>
    </header>
    <main class="cherrie-app-shell__main" id="cal-main" tabindex="-1">
      <div class="cherrie-page">
        <header class="cherrie-page-header">
          <div class="cherrie-page-header__row">
            <h2 class="cherrie-page-header__title">팀 일정</h2>
            <div class="cherrie-page-header__actions">
              <button type="button" class="cherrie-btn cherrie-btn--primary" id="cal-new" data-cherrie-open="cal-dlg"><i class="cherrie-icon" data-icon="calendar-plus"></i>새 일정</button>
            </div>
          </div>
          <p class="cherrie-page-header__desc" id="cal-summary"></p>
        </header>

        <div class="cherrie-filter-bar" data-cherrie="filter-bar" role="group" aria-label="일정 거르기">
          <div class="cherrie-tag-group cherrie-filter-bar__group" role="group" aria-label="분류" id="cal-kinds"></div>
        </div>

        <div class="app-cal">
          <section class="cherrie-card" aria-label="달력">
            <div class="cherrie-calendar cherrie-calendar--fill" id="cal" data-cherrie="calendar" data-week-start="0"></div>
          </section>
          <div class="app-cal__side">
            <section class="cherrie-section" aria-labelledby="cal-day-t">
              <div class="cherrie-section__header"><div class="cherrie-section__titleline"><h3 class="cherrie-section__title" id="cal-day-t"></h3><span class="cherrie-section__count" id="cal-day-n"></span></div></div>
              <div id="cal-day-list"></div>
            </section>
            <section class="cherrie-section" aria-labelledby="cal-next-t">
              <div class="cherrie-section__header"><h3 class="cherrie-section__title" id="cal-next-t">다가오는 일정</h3></div>
              <div id="cal-next-list"></div>
            </section>
          </div>
        </div>
      </div>
    </main>
  </div>

  <dialog class="cherrie-overlay cherrie-overlay--drawer cherrie-app-shell__drawer" id="cal-nav" data-cherrie="drawer" aria-label="주 메뉴">
    <section class="cherrie-drawer cherrie-drawer--left" data-cherrie-part="panel">
      <div class="cherrie-drawer__head"><h2 class="cherrie-drawer__title">팀 작업</h2><button type="button" class="cherrie-drawer__close" data-cherrie-close aria-label="메뉴 닫기"><i class="cherrie-icon" data-icon="x"></i></button></div>
      <div class="cherrie-drawer__body" data-cherrie-part="body">
        <nav class="cherrie-sidebar" data-cherrie="sidebar" aria-label="주 메뉴">
          <div class="cherrie-sidebar__group"><ul class="cherrie-sidebar__list">
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="house"></i><span class="cherrie-sidebar__label">홈</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="columns"></i><span class="cherrie-sidebar__label">보드</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#" aria-current="page"><i class="cherrie-icon" data-icon="calendar-blank" data-weight="fill"></i><span class="cherrie-sidebar__label">일정</span></a></li>
            <li><a class="cherrie-sidebar__item" href="#"><i class="cherrie-icon" data-icon="users"></i><span class="cherrie-sidebar__label">팀원</span></a></li>
          </ul></div>
        </nav>
      </div>
    </section>
  </dialog>
</div>

<dialog class="cherrie-overlay cherrie-overlay--sheet" id="cal-dlg" data-cherrie="dialog" data-sheet-form aria-labelledby="cal-dlg-t">
  <div class="cherrie-dialog"><form id="cal-form" data-cherrie="field-validate" novalidate>
    <div class="cherrie-dialog__head">
      <h2 class="cherrie-dialog__title" id="cal-dlg-t">새 일정</h2>
      <button type="button" class="cherrie-dialog__close" aria-label="닫기" data-cherrie-close data-cherrie-part="close"><i class="cherrie-icon" data-icon="x"></i></button>
    </div>
    <div class="cherrie-dialog__body cherrie-form-layout">
      <div class="cherrie-field">
        <label class="cherrie-field__label" for="cal-f-title">제목</label>
        <input class="cherrie-input" id="cal-f-title" name="title" required maxlength="60" autocomplete="off" data-error-missing="일정 제목을 입력해 주세요.">
      </div>
      <div class="cherrie-field cherrie-date-input" data-cherrie="date-input" data-name="date" id="cal-f-date-host">
        <label class="cherrie-field__label" for="cal-f-date">날짜</label>
        <div class="cherrie-input-wrap cherrie-date-input__box" data-cherrie-part="box"><input class="cherrie-input" id="cal-f-date" placeholder="YYYY-MM-DD" required data-error-missing="날짜를 입력해 주세요."></div>
      </div>
      <label class="cherrie-switch"><input type="checkbox" role="switch" id="cal-f-allday" name="allday"><span class="cherrie-switch__track"></span><span>하루 종일</span></label>
      <div class="cherrie-form-layout__row">
        <div class="cherrie-field cherrie-time-input" data-cherrie="time-input" data-name="start" data-step="30" data-value="10:00" id="cal-f-start-host">
          <label class="cherrie-field__label" for="cal-f-start">시작</label>
          <div class="cherrie-input-wrap cherrie-time-input__box" data-cherrie-part="box"><input class="cherrie-input" id="cal-f-start" placeholder="10:00" required data-error-missing="시작 시각을 입력하거나 「하루 종일」을 켜 주세요."></div>
        </div>
        <div class="cherrie-field cherrie-time-input" data-cherrie="time-input" data-name="end" data-step="30" data-value="11:00" id="cal-f-end-host">
          <label class="cherrie-field__label" for="cal-f-end">끝</label>
          <div class="cherrie-input-wrap cherrie-time-input__box" data-cherrie-part="box"><input class="cherrie-input" id="cal-f-end" placeholder="11:00" required data-error-missing="끝 시각을 입력하거나 「하루 종일」을 켜 주세요."></div>
        </div>
      </div>
      <div class="cherrie-form-layout__row">
        <div class="cherrie-field">
          <label class="cherrie-field__label" for="cal-f-kind">분류</label>
          <div class="cherrie-select-wrap" data-cherrie="select"><select class="cherrie-select" id="cal-f-kind" name="kind"><option>회의</option><option>팀</option><option>휴가</option></select><i class="cherrie-icon" data-icon="caret-down"></i></div>
        </div>
        <div class="cherrie-field">
          <label class="cherrie-field__label" for="cal-f-place">장소 <span class="cherrie-field__opt">(선택)</span></label>
          <input class="cherrie-input" id="cal-f-place" name="place" maxlength="40" autocomplete="off">
        </div>
      </div>
    </div>
    <div class="cherrie-dialog__foot">
      <button type="button" class="cherrie-btn cherrie-btn--secondary" data-cherrie-close>취소</button>
      <button type="submit" class="cherrie-btn cherrie-btn--primary" id="cal-submit">일정 만들기</button>
    </div>
  </form></div>
</dialog>

<div class="cherrie-toast-region" data-cherrie="toast" id="toast-region"></div>
<script>
(() => {
  // 12월 일정. 화면의 개수·점·목록은 모두 이 목록에서 센다. 장소와 이름은 지어낸 예시다
  let events = [
    { date: "2026-12-01", start: "15:00", end: "16:00", title: "앱 3.2 범위 정하기", place: "3층 큰 회의실", kind: "회의", people: 5 },
    { date: "2026-12-03", start: "11:00", end: "11:30", title: "새 팀원 첫날 안내", place: "2층 라운지", kind: "팀", people: 3 },
    { date: "2026-12-04", start: "10:00", end: "10:30", title: "출시 준비 점검", place: "온라인", kind: "회의", people: 4 },
    { date: "2026-12-04", start: "14:00", end: "15:00", title: "결제 화면 디자인 검토", place: "3층 작은 회의실", kind: "회의", people: 3 },
    { date: "2026-12-04", start: "17:00", end: "17:30", title: "주간 회고", place: "온라인", kind: "팀", people: 6 },
    { date: "2026-12-07", start: "10:00", end: "10:30", title: "주간 계획 회의", place: "3층 큰 회의실", kind: "회의", people: 6 },
    { date: "2026-12-08", title: "박지우 휴가", kind: "휴가", people: 1 },
    { date: "2026-12-09", start: "13:00", end: "14:00", title: "고객 인터뷰 정리", place: "온라인", kind: "팀", people: 3 },
    { date: "2026-12-11", start: "16:00", end: "17:00", title: "3.2 출시 전 마지막 점검", place: "3층 큰 회의실", kind: "회의", people: 6 },
    { date: "2026-12-14", start: "10:00", end: "10:30", title: "주간 계획 회의", place: "3층 큰 회의실", kind: "회의", people: 6 },
    { date: "2026-12-16", title: "팀 워크숍", place: "외부", kind: "팀", people: 6 },
    { date: "2026-12-18", start: "15:00", end: "16:30", title: "분기 회고", place: "3층 큰 회의실", kind: "회의", people: 6 },
    { date: "2026-12-21", start: "10:00", end: "10:30", title: "주간 계획 회의", place: "3층 큰 회의실", kind: "회의", people: 6 },
    { date: "2026-12-24", title: "최민재 휴가", kind: "휴가", people: 1 },
    { date: "2026-12-28", start: "10:00", end: "10:30", title: "주간 계획 회의", place: "3층 큰 회의실", kind: "회의", people: 6 },
    { date: "2026-12-31", title: "연말 휴무", kind: "휴가", people: 6 },
  ];
  const KINDS = ["회의", "팀", "휴가"];
  const WEEK = ["일", "월", "화", "수", "목", "금", "토"];
  // 날짜 계산: 달력 전용 도우미(로컬 날짜 기준)
  const pad2 = n => String(n).padStart(2, "0");
  const U = {
    today() { const n = Cherrie.now(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); },
    toISO(d) { return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`; },
    parseISO(s) { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s); return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : null; },
  };
  const off = new Set();
  let picked, month, cal;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const todayISO = () => U.toISO(U.today());
  const day = iso => { const d = U.parseISO(iso); return `${d.getMonth() + 1}월 ${d.getDate()}일 ${WEEK[d.getDay()]}요일`; };
  const shortDay = iso => { const d = U.parseISO(iso); return `${d.getMonth() + 1}월 ${d.getDate()}일(${WEEK[d.getDay()]})`; };
  const when = e => e.start ? `${e.start}–${e.end}` : "하루 종일";
  const order = (a, b) => (a.date + (a.start || "00:00")).localeCompare(b.date + (b.start || "00:00"));
  const visible = () => events.filter(e => !off.has(e.kind)).sort(order);

  function row(e, withDay) {
    const bits = [withDay ? `${shortDay(e.date)} ${when(e)}` : when(e), e.place, e.people > 1 ? `${e.people}명` : ""].filter(Boolean).map(esc).join(" · ");
    return `<li><a class="cherrie-list__row" href="#"><span class="cherrie-list__body"><span class="cherrie-list__title">${esc(e.title)}</span><span class="cherrie-list__description">${bits}</span></span><span class="cherrie-list__meta"><span class="cherrie-tag">${e.kind}</span></span></a></li>`;
  }
  function empty(title, text) {
    return `<section class="cherrie-empty cherrie-empty--compact"><div class="cherrie-empty__mark"><i class="cherrie-icon" data-icon="calendar-blank"></i></div><h4 class="cherrie-empty__title">${title}</h4><p class="cherrie-empty__text">${text}</p></section>`;
  }
  function draw() {
    const list = visible();
    const inMonth = list.filter(e => e.date.slice(0, 7) === month);
    const onDay = list.filter(e => e.date === picked);
    const next = list.filter(e => e.date > picked).slice(0, 4);
    const [y, m] = month.split("-").map(Number);
    // 방향(오른쪽·아래)을 쓰지 않는다. 1024px 미만에서는 목록이 달력 아래로 쌓인다
    document.getElementById("cal-summary").textContent = `${y}년 ${m}월 일정 ${Cherrie.format.number(inMonth.length)}개. 날짜를 누르면 그날 일정이 보입니다.`;
    document.getElementById("cal-day-t").textContent = `${day(picked)}${picked === todayISO() ? " · 오늘" : ""}`;
    document.getElementById("cal-day-n").textContent = onDay.length;
    document.getElementById("cal-day-list").innerHTML = onDay.length ? `<ul class="cherrie-list cherrie-list--divided cherrie-list--card">${onDay.map(e => row(e, false)).join("")}</ul>` : empty("이날 일정이 없습니다", "새 일정을 만들거나 달력에서 점이 있는 날을 고르세요.");
    document.getElementById("cal-next-list").innerHTML = next.length ? `<ul class="cherrie-list cherrie-list--divided cherrie-list--card">${next.map(e => row(e, true)).join("")}</ul>` : empty("뒤에 잡힌 일정이 없습니다", "다음 달로 넘기거나 새 일정을 만드세요.");
    // 날마다 점: 그날 일정 수(점은 셋까지). 낭독은 「일정 2개」
    const marks = {};
    list.forEach(e => { marks[e.date] = (marks[e.date] || 0) + 1; });
    Cherrie.get("cal").setMarks(marks, { label: "일정 {n}개" });
    document.getElementById("cal-kinds").innerHTML = KINDS.map(k => `<button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="${!off.has(k)}" data-kind="${k}">${k} <span class="cherrie-tag__n">${events.filter(e => e.kind === k && e.date.slice(0, 7) === month).length}</span></button>`).join("");
  }

  function start() {
    picked = todayISO(); month = picked.slice(0, 7);
    const calEl = document.getElementById("cal");
    cal = Cherrie.get(calEl);
    cal.setValue(picked);
    calEl.addEventListener("cherrie-calendar:change", e => { picked = e.detail.value; draw(); });
    // 달 넘김: 달력은 보는 달을 격자의 data-pane-month 로 알린다. 달이 달라질 때만 다시 그린다
    new MutationObserver(() => {
      const pane = calEl.querySelector("[data-pane-month]");
      const shown = pane && pane.getAttribute("data-pane-month");
      if (shown && shown !== month) { month = shown; draw(); }
    }).observe(calEl, { subtree: true, childList: true, attributes: true, attributeFilter: ["data-pane-month"] });
    draw();
    // 분류 칩: 누르면 그 분류를 숨기고 다시 누르면 보인다. 처음에는 모두 켜져 있다
    document.getElementById("cal-kinds").addEventListener("click", e => {
      const b = e.target.closest("[data-kind]"); if (!b) return;
      const k = b.dataset.kind; off.has(k) ? off.delete(k) : off.add(k); draw();
    });
    document.getElementById("cal-main").addEventListener("click", e => { if (e.target.closest(".cherrie-list__row")) e.preventDefault(); });

    // 새 일정: 대화상자를 열 때 날짜 칸을 고른 날로 채운다. 끝 시각이 시작보다 이르면 끝 칸에 오류를 건다.
    // 시각은 「하루 종일」을 켜야만 비울 수 있다. 켜면 두 시각 칸을 끄고(제출 검사에서 빠진다), 끄면 두 칸 모두 필수다
    const form = document.getElementById("cal-form");
    const endInput = document.getElementById("cal-f-end");
    const allDay = document.getElementById("cal-f-allday");
    const val = name => (form.querySelector(`input[type="hidden"][name="${name}"]`) || {}).value || "";
    function checkTimes() { endInput.setCustomValidity(!allDay.checked && val("start") && val("end") && val("end") <= val("start") ? "끝 시각이 시작 시각보다 늦어야 합니다." : ""); }
    function syncAllDay() {
      ["cal-f-start-host", "cal-f-end-host"].forEach(id => { document.getElementById(id.replace("-host", "")).disabled = allDay.checked; });
      checkTimes();
    }
    form.addEventListener("cherrie-time-input:change", checkTimes);
    allDay.addEventListener("change", syncAllDay);
    document.getElementById("cal-new").addEventListener("click", () => {
      form.reset();
      Cherrie.get("cal-f-date-host").setValue(picked);
      Cherrie.get("cal-f-start-host").setValue("10:00");
      Cherrie.get("cal-f-end-host").setValue("11:00");
      syncAllDay();
    });
    form.addEventListener("submit", e => {
      e.preventDefault();
      const timed = !allDay.checked;
      const ev = { date: val("date"), start: timed ? val("start") : "", end: timed ? val("end") : "", title: form.elements.title.value.trim(), place: form.elements.place.value.trim(), kind: form.elements.kind.value, people: 1 };
      events = [...events, ev];
      off.delete(ev.kind);
      // 다른 달 날짜로 만들면 달력이 그 달로 넘어간다. setValue 는 onView 를 부르지 않으므로 보고 있는 달(month)도 여기서 바꾼다
      picked = ev.date; month = ev.date.slice(0, 7); cal.setValue(picked);
      Cherrie.get("cal-dlg").close();
      draw();
      Cherrie.get("toast-region").show({ tone: "success", title: "일정을 만들었습니다", text: `${shortDay(ev.date)} ${when(ev)} ${ev.title}` });
    });
  }
  if (window.Cherrie && document.readyState !== "loading") start(); else window.addEventListener("DOMContentLoaded", start);
})();
</script>
</body></html>
```

## 관련

- 쓰인 부품: [AppShell](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/AppShell.md), [Page](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Page.md), [Card](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Card.md), [Section](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Section.md), [FormLayout](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FormLayout.md), [SidebarNav](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/SidebarNav.md), [Icon](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Icon.md), [Button](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Button.md), [Avatar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Avatar.md), [FilterBar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/FilterBar.md), [Tag](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Tag.md), [Calendar](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Calendar.md), [Drawer](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Drawer.md), [Dialog](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Dialog.md), [TextField](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TextField.md), [DateInput](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/DateInput.md), [Switch](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Switch.md), [TimeInput](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/TimeInput.md), [Select](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Select.md), [Toast](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/Toast.md), [List](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/List.md), [EmptyState](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/components/EmptyState.md)
- 기초 규칙: [레이아웃](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/layout.md) · [간격과 밀도](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/space.md) · [접근성](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/foundations/accessibility.md)
- 다른 템플릿: [템플릿](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/templates.md) · 원칙: [원칙](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/principles.md) · 패턴: [패턴](https://yjun1806.github.io/armatura/examples/sample-site/system/agents/patterns.md)

## 끝나면 확인할 것

1. 콘솔 오류가 0개인지 본다.
2. 아이콘 자리가 모두 그려졌는지 본다. 콘솔에서 `document.querySelectorAll('i.cherrie-icon[data-icon]').length`가 `0`이면 Cherrie 스크립트가 모두 svg 로 바꿨다. 0이 아니거나 콘솔에 경고 `Armatura: 없는 아이콘 <이름>`이 있으면, 묶음 주소에 그 아이콘(`icons/<이름>.min.js`)이 빠진 것이다. 「불러올 파일」의 아이콘 더하기대로 더한다.
3. `<html data-theme>`을 `light`와 `dark`로 바꿔 한 번씩 연다. 글자가 바탕에 묻히지 않는지 본다.
4. 색을 Cherrie 토큰(`var(--cherrie-text)` 같은)으로만 칠했는지 본다. 토큰끼리의 대비는 원본 검사 `scripts/check_contrast.py`(글자 4.5:1, 선·큰 글자 3:1)를 통과한 값이다. 제품이 새 색을 더했으면 그 글자·바탕 쌍을 같은 기준으로 잰다.
5. 창 폭을 390px로 줄여 연다. 콘솔에서 `document.documentElement.scrollWidth <= innerWidth`가 `true`여야 가로 넘침이 없다. 이 문서의 「좁은 폭」 절대로 배치가 바뀌는지 본다.
6. 키보드 Tab 으로 조작 요소를 모두 지나가 본다. 포커스 윤곽(2px `focus-ring`)이 보이고, 글자 없는 단추에는 `aria-label`이 있어야 한다.
7. 간격 규칙을 검사한다. 검사기는 `tokens.json`을 한 폴더 위에서 읽는다:

   ```sh
   mkdir -p .cherrie-check/scripts
   curl -fsSL -o .cherrie-check/scripts/check_spacing.py https://yjun1806.github.io/armatura/scripts/check_spacing.py
   curl -fsSL -o .cherrie-check/tokens.json https://yjun1806.github.io/armatura/tokens.json
   python3 .cherrie-check/scripts/check_spacing.py --root <화면 폴더> --verbose
   ```

   나온 경고(원시 간격 `padding: 13px`, `data-density` 없음 등)를 고친다.
8. 「화면 순서」의 자리가 모두 있고, 바꿔 끼운 글이 `copy.md` 문구 규칙(동사 단추, 「확인」 단추 금지)을 따르는지 본다.
9. 넓은 폭(1440px)과 390px에서 각각 「반응형」·「좁은 폭」 절에 적힌 대로 배치가 바뀌는지 본다.

브라우저나 웹을 쓸 수 없어 위 번호 가운데 돌리지 못한 것이 있으면, 그 대신 글로 대조한다. 쓴 `cherrie-` 클래스가 모두 이 문서나 관련 짝 문서에 나오는지, `style`과 `<style>`의 색·간격이 모두 `var(--…)`인지, 글자 없는 단추에 `aria-label`이 있는지 본다. 돌리지 못한 확인은 결과 보고에 적는다.
