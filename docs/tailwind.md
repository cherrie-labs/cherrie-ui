# Tailwind와 함께 쓰기

`@cherrie-labs/ui/tailwind.css` 한 파일을 Tailwind v4 CSS에 불러오면 Cherrie 토큰이 `bg-surface`·`p-space-16`·`rounded-md` 같은 유틸리티가 되고, 상태 별칭 변형 `cherrie-open:`이 생긴다. Tailwind v4만 대상으로 한다. Cherrie 디자인 CSS는 Tailwind로 짜지 않은 일반 CSS이고, 층 순서로 Tailwind와 함께 선다.

쓰는 길은 둘이다. Cherrie 부품을 그대로 쓰고 유틸리티를 곁들이면 유틸리티가 이긴다. 헤드리스 부품만 쓰고 모양 전부를 유틸리티로 정해도 된다([헤드리스 층](headless.md)).

## 시작 CSS

층 순서 선언 `@layer theme, base, cherrie, components, utilities;`를 CSS 맨 앞, 모든 `@import`보다 앞에 둔다. 이 선언이 `cherrie` 층을 `utilities` 앞에 세운다. 층 순서는 처음 나온 선언이 정한다. 한 줄 꼴(`@import "tailwindcss"`)에서 이 선언이 import 뒤에 있거나 없으면 Cherrie 층이 `utilities` 뒤로 가서 Cherrie 부품이 유틸리티를 이긴다.

일반 한 줄 꼴을 쓰는 제품은 이렇게 쓴다.

```css
@layer theme, base, cherrie, components, utilities;   /* 반드시 import 앞 */

@import "tailwindcss";
@import "@cherrie-labs/ui/css";            /* 토큰 + 부품 CSS. 부품 CSS는 @layer cherrie 안에 있다 */
@import "@cherrie-labs/ui/tailwind.css";   /* @theme inline + 별칭 변형 */
```

층을 하나씩 나눠 쓰는 꼴은 이렇다.

```css
@layer theme, base, cherrie, components, utilities;

@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/preflight.css" layer(base);
@import "@cherrie-labs/ui/css";
@import "@cherrie-labs/ui/tailwind.css";
@import "tailwindcss/utilities.css" layer(utilities) source(none);
@source "./src";                  /* 클래스를 찾을 폴더는 제품이 정한다 */
```

`source(none)`은 Tailwind가 작업 폴더 전체를 훑지 않게 한다. `npx @cherrie-labs/ui init --tailwind`가 넣는 `cherrie/start.css`는 이 가운데 `@import` 다섯 줄만 담는다. 층 순서 선언 줄과 `source(none)`·`@source`는 없으므로, 층 순서는 `@import` 순서가 정하고 Tailwind는 작업 폴더에서 클래스를 찾는다. Tailwind 없이 쓰면 `@cherrie-labs/ui/tailwind.css`는 필요 없고, `@layer cherrie, product;`로 시작한다.

CLI로 고른 부품만 받은 제품은 `@import "@cherrie-labs/ui/css";` 대신 `@import "./cherrie.css";`를 쓴다. `@cherrie-labs/ui/tailwind.css`는 npm 패키지에만 있다.

## 이름공간 대응

`--cherrie-<토큰>`을 Tailwind 테마 변수에 `var()`로 잇는다. 값을 복사하지 않는다. 묶음 이름 접두(`radius-`, `shadow-` 따위)는 Tailwind 이름공간 이름과 같을 때만 뗀다. `space-8`은 `--spacing-8`이 아니라 `--spacing-space-8`이다. `--spacing-8`은 Tailwind의 숫자 `p-8`(32px)을 덮어 버린다.

| 묶음 | Tailwind 변수 | 유틸리티 예 | 비고 |
| --- | --- | --- | --- |
| color | `--color-<이름>` | `bg-surface` · `text-text-2` · `border-border-strong` · `bg-surface/50` | 날것 단계 `neutral-*`·`brand-*`는 뺀다 |
| spacing | `--spacing-space-<n>` | `p-space-16` · `gap-space-8` | |
| 밀도 역할(space·size·sum) | `--spacing-<역할>` | `gap-gap-block` · `p-pad-box-block` · `h-control-h` · `max-w-read-max` | 역할 이름이 유틸리티 이름과 겹쳐 `gap-gap-…`꼴이 된다 |
| size | `--spacing-<이름>` | `h-control-md` · `w-side-width` · `max-w-measure` | `max-w`도 `--spacing-*`를 읽는다 |
| distance | `--spacing-distance-<이름>` | `translate-y-distance-small` | |
| radius | `--radius-<이름>` | `rounded-md` · `rounded-full` | `radius-` 뗌 |
| shadow | `--shadow-<이름>` | `shadow-md` · `shadow-photo-ring` | `shadow-` 뗌. 값이 `var()`라서 `shadow-md/50` 같은 불투명도 수식자와 `shadow-red-500` 같은 색 바꾸기는 효과가 없다 |
| font | `--font-<sans·display·mono>` | `font-sans` · `font-mono` | |
| 글자 스타일 | `--text-<이름>` + `--line-height`·`--font-weight`·`--letter-spacing` | `text-body` · `text-heading-1` · `text-caption` | 크기·줄 높이·굵기·자간을 한 번에. 글꼴(family)과 `font-variant-numeric`은 싣지 않는다 |
| 밀도 역할(type) | `--text-<역할>` | `text-copy-body` · `text-heading-page` | 크기·줄 높이·자간 |
| duration | `--transition-duration-<이름>` | `duration-fast` | `duration-` 뗌 |
| easing | `--ease-<이름>` | `ease-smooth-out` · `ease-out` | `ease-` 뗌 |
| scale | `--scale-<이름>` | `scale-small` | `scale-` 뗌 |
| blur | `--blur-<이름>` | `blur-small` · `backdrop-blur-large` | `blur-` 뗌 |
| zIndex | `--z-index-<이름>` | `z-modal` · `z-tooltip` | `z-` 뗌 |

### 왜 `@theme inline`인가

`@theme`(inline 없이)는 `--color-surface: var(--cherrie-surface)`를 `:root`에 내고 유틸리티는 `var(--color-surface)`를 읽는다. 이 값은 `:root`에서 한 번 정해지므로 안쪽 상자에 건 `data-theme="dark"`·`data-density="compact"`가 유틸리티에 닿지 않는다. `@theme inline`은 유틸리티가 `var(--cherrie-surface)`를 직접 쓰게 해서 쓰는 요소에서 값이 정해진다. 실제 빌드로 둘을 견줬다. inline이면 어두운 섬의 `bg-surface`가 어두운 값이고 촘촘 섬의 `p-pad-box-block`이 16px(여유 섬은 24px)이다. inline이 아니면 어두운 섬도 밝은 값이고 두 밀도 섬 모두 20px이다.

`@theme inline`을 쓰면 `--color-surface` 같은 Tailwind 변수는 CSS에 나오지 않는다. 제품 CSS에서 `var(--color-surface)`를 읽으면 `:root`의 값으로 굳어 테마 섬이 깨지므로 `var(--cherrie-surface)`를 쓴다.

### 이름이 겹치는 것

Tailwind 기본 테마와 같은 이름 13개는 Cherrie 값이 덮는다. 같은 이름이면 같은 자리를 맡으므로 이름을 바꾸지 않는다. 기본 테마의 나머지 이름(`rounded-2xl`, `shadow-xl`, `ease-in` 등)은 그대로 남는다.

| 묶음 | 덮는 이름 | Tailwind 기본 → Cherrie |
| --- | --- | --- |
| radius | xs · sm · md · lg · xl | 2 · 4 · 6 · 8 · 12px → 4 · 6 · 8 · 10 · 14px |
| shadow | xs · sm · md · lg | 검은 반투명 그림자 → 테마마다 다른 Cherrie 그림자 |
| font | sans · mono | 시스템 글꼴 → Pretendard · IBM Plex Mono 묶음 |
| ease | in-out · out | 베지어 → `ease-in-out` · `ease-out` 키워드 |

- 화면 분기점(`sm:`·`md:`·`lg:`·`xl:`)은 덮지 않는다. Tailwind 기본(640·768·1024·1280px)을 따른다. Cherrie CSS 안의 분기점(639.98px 등)과 값이 같다.
- 컨테이너 쿼리의 경계(표 쌓기 639.98px, 앱 틀 767·1023px 등)는 상자 폭 기준이라 부품마다 따로 정한다.
- Tailwind 의 분기점은 rem(`40rem` 등)이고 Cherrie 의 화면 분기점은 px 라서, 브라우저 기본 글자 크기가 16px 가 아니면 둘이 어긋난다. Cherrie CSS 는 em·rem 으로 폭 조건을 쓰지 않는다.
- `neutral-*`은 날것 회색이고 Tailwind 팔레트와 이름이 겹쳐 내지 않는다. 의미 토큰(`surface`, `text-3` …)을 쓴다.
- 접두를 붙이는 안(`rounded-cherrie-md`)은 택하지 않았다. 변수 이름 `--cherrie-*`가 이미 Cherrie 쪽 접두이고, Tailwind 쪽 이름은 「토큰 이름에서 묶음 접두를 뗀 것」이라는 한 규칙으로 읽히는 것이 낫다.
- 이 파일을 불러오는 것이 덮어쓰기에 동의하는 일이다. 덮어쓰기가 싫으면 이 파일을 불러오지 않고 `var(--cherrie-radius-md)`를 임의 값으로 쓴다(`rounded-[var(--cherrie-radius-md)]`).

## 상태 별칭 변형

헤드리스 코어가 ARIA·브라우저 상태와 같은 뜻으로 함께 내는 값 없는 `data-*`를 읽는다([헤드리스 층](headless.md) 「상태 속성」). 별칭은 열아홉 개다.

| 별칭 | 선택자 | 별칭 | 선택자 |
| --- | --- | --- | --- |
| `cherrie-open:` | `&[data-open]` | `cherrie-invalid:` | `&[data-invalid]` |
| `cherrie-closing:` | `&[data-closing]` | `cherrie-busy:` | `&[data-busy]` |
| `cherrie-expanded:` | `&[data-expanded]` | `cherrie-side-top:` | `&[data-side="top"]` |
| `cherrie-selected:` | `&[data-selected]` | `cherrie-side-bottom:` | `&[data-side="bottom"]` |
| `cherrie-checked:` | `&[data-checked]` | `cherrie-side-left:` | `&[data-side="left"]` |
| `cherrie-indeterminate:` | `&[data-indeterminate]` | `cherrie-side-right:` | `&[data-side="right"]` |
| `cherrie-pressed:` | `&[data-pressed]` | `cherrie-align-start:` | `&[data-align="start"]` |
| `cherrie-current:` | `&[data-current]` | `cherrie-align-center:` | `&[data-align="center"]` |
| `cherrie-highlighted:` | `&[data-highlighted]` | `cherrie-align-end:` | `&[data-align="end"]` |
| `cherrie-disabled:` | `&[data-disabled]` | | |

- 이 변형이 읽는 `data-*`는 헤드리스 코어가 붙은 요소에만 생긴다. 스크립트가 없는 부품(Button, Card 같은 표현 부품)과 스크립트가 붙기 전의 마크업에는 없다. 그런 자리는 `aria-selected:`·`disabled:` 같은 Tailwind 내장 변형으로 읽는다.
- 값 없는 상태는 속성 존재로, `side`·`align`은 값으로 가른다. `data-status`는 값이 부품마다 달라 별칭을 만들지 않는다. `data-[status=error]:`로 쓴다.
- Tailwind 내장 `data-open:`도 같은 일을 한다. 별칭의 값은 이름이 `cherrie-`로 모여 찾기 쉽고, 속성 이름이 바뀌어도 이 파일 한 곳만 고치면 된다는 점이다.
- 변형은 `group-cherrie-open:` · `peer-cherrie-selected:` · `not-cherrie-open:` · `has-cherrie-open:`과 겹쳐 쓸 수 있다. 열아홉 별칭 × 다섯 꼴(단독 · group · peer · not · has)을 켜짐·꺼짐 모두 실제 빌드로 확인했다. `@custom-variant`는 `&`를 쓰는 중첩 꼴이면 Tailwind v4가 `group-`·`peer-` 같은 복합 변형 앞에 그대로 붙여 준다. 별도 `@variant` 정의가 필요 없다.

## 층 순서의 결과

`@layer theme, base, cherrie, components, utilities;`로 빌드해 확인했다.

- **유틸리티가 이긴다.** Cherrie 부품에 유틸리티를 곁들이면 `hover`·`:disabled`·`:focus`에서도 유틸리티가 이긴다. 선택자 무게는 상관없다. `cherrie` 층이 `utilities` 층보다 앞이기 때문이다.
- **애니메이션이 도는 동안은 진다.** CSS 애니메이션은 층 안의 평범한 선언보다 우선한다. `cherrie-dialog-in`이 도는 250ms 동안 `opacity-50`·`scale-small`은 적용되지 않고, 끝나면 적용된다. 끝없이 도는 애니메이션(`cherrie-skeleton`의 `cherrie-pulse`)은 끝나지 않으므로 그 속성의 유틸리티가 계속 진다. 동안에도 이기려면 뒤에 `!`를 붙인다(`opacity-50!`). `!important`는 애니메이션을 이긴다.

## Tailwind preflight와 Cherrie 부품

preflight는 `base` 층에 있고 `cherrie` 층이 그 뒤라서, Cherrie가 스스로 정한 속성은 그대로다. 부품 미리보기 스무 쪽을 preflight 있을 때와 없을 때로 1200px 밝은 테마와 390px 어두운 테마에서 찍어 견줬다. 마흔 장 가운데 서른한 장은 그림이 같다. 여덟 장은 아래 셋이 원인이고, 한 장(Menu 어두움 390px, 17화소)은 같은 CSS를 다시 찍어도 나오는 흔들림이다.

| 달라진 곳 | 원인 규칙 | 해결안(제안) |
| --- | --- | --- |
| Tabs 패널의 글줄 높이 (패널 본문이 5px 커지고 아래 요소가 밀린다) | `html { line-height: 1.5 }` 부품이 `line-height`를 안 정하면 `normal`이 1.5로 바뀐다 | `.cherrie-root`에 `line-height: normal`을 두거나, 글을 담는 부품마다 `line-height`를 정한다. 같은 원인의 계산값 차이가 부품 열두 종류 이상에 있으나 그림은 안 바뀐다 |
| Select·Markdown 쪽의 캡션 위 간격 | `* { margin: 0 }` 미리보기 자체의 `<p class="pv-cap">`가 브라우저 기본 위쪽 여백 12px을 믿었다 | 부품이 아니라 미리보기 틀의 문제. 미리보기가 간격을 스스로 정한다 |
| Table 셀과 캡션 안의 맨 `<code>` (글꼴이 Plex로, 크기가 주변 글자와 같게 바뀌어 쪽이 31px 짧아진다) | `code, kbd, samp, pre { font-family: mono; font-size: 1em }` 브라우저 기본은 13px이다 | 부품 CSS가 `code`의 크기와 글꼴을 직접 정한다(예: `.cherrie-root code`). 안 정한 채 두면 부품 안의 맨 `<code>`가 Tailwind 쪽 값을 따른다 |

- 위 셋 밖의 계산값 차이도 있다. 그림이 안 바뀌어 위 표에 넣지 않았다: 맨 `<input>`의 글꼴·색 물려받기(`button, input … { font: inherit; color: inherit }`), `svg`의 `display: block · vertical-align: middle`, `<hr>`의 `color: inherit`, `<option>`의 안쪽 여백. 부품 밖의 맨 요소에는 영향이 있을 수 있다.
- `border: 0 solid`로 모든 요소의 테두리 스타일이 `none`에서 `solid`가 된다. Cherrie는 `border: 1px solid …` 꼴이라 그림이 같았다.
- 규칙별로 하나씩 빼고 다시 찍어 원인을 가렸다.

## 저장소에서 만들고 검사하기

`dist/tailwind.css`는 `scripts/build_tailwind.py`가 `tokens.json`에서 만든다. 손으로 고치지 않는다. 어느 이름이 Tailwind 기본 테마와 겹치는지는 `scripts/test_build_tailwind.py`의 `EXPECTED_OVERRIDES`가 지킨다. 겹침이 늘면 시험이 실패한다. 화면 분기점의 px 값은 `check_media_widths.py`가 지킨다(컨테이너 쿼리는 보지 않는다).

실제 Tailwind 빌드로 확인한다: `npm ci --prefix tools/tailwind-check && npm ci --prefix tools/capture && node tools/tailwind-check/check.mjs`. `check.mjs`는 층 순서 선언이 없거나 import 뒤에 있을 때 깨지는 것, `@theme inline`과 아닌 것의 차이, 열아홉 별칭 × 다섯 꼴을 빌드해 본다. 층을 나눠 쓰는 시작 CSS 견본은 `tools/tailwind-check/starter.css`이고 패키지 경로 대신 `dist/` 상대 경로를 쓴다. preflight 원인 가리기 결과는 `out/tailwind-check/preflight-isolation.json`에 남는다.

`tools/tailwind-check/pages/menu-sample.html`은 `cherrie-*` 부품 클래스 없이 유틸리티와 별칭 변형만으로 꾸민 열린 메뉴다. `data-open`·`data-highlighted`·`data-checked`·`data-disabled`·`data-expanded`·`data-side`를 손으로 달았고, 밝은 테마와 어두운 테마가 `data-theme`만 다르다. `check.mjs`가 각 상태가 모양에 닿는지, 속성을 걷으면 돌아오는지, 390px에서 가로로 넘치지 않는지 확인한다.
