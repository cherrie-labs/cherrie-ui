# 접근성

문서 사이트 「접근성」 쪽(`foundations-accessibility.html`)의 규칙 글이다.

## 접근성

- 글자 대비는 두 테마 모두 4.5:1 이상(24px 이상 제목은 3:1), 포커스 링·뜻을 가진 아이콘은 3:1 이상이다.
- 체크박스·라디오·스위치·슬라이더 손잡이의 꺼진 윤곽은 `check-border`이고, 두 테마의 모든 바탕(`bg`·`bg-side`·`surface`·`surface-raised`·`surface-sunken`) 위 3:1 이상이다(WCAG 1.4.11).
- 입력 칸·선택 상자·보조 단추의 평소 테두리(`control-border`)는 3:1 이 되지 않는다. 사용자 결정에 따른 예외다(`docs/decisions.md` 「조작 요소 테두리를 3:1 로 두지 않는다」). 평소 경계는 WCAG 1.4.11 미충족이다. hover 선은 손가락·키보드 사용자에게 생기지 않으므로 이 예외를 대신 채우지 못한다. 포커스 윤곽(`focus-ring`)은 모든 바탕 위, 포커스 때 테두리(`accent`)는 칸이 놓이는 바탕 위 3:1 이상이다. `check_contrast.py`가 이 쌍을 검사한다. 값을 바꾸거나 테마를 더하면 같은 검사를 다시 돌린다.
- 고대비 모드(`forced-colors: active`)를 지원한다. 선택·켜짐 상태는 시스템 색 `SelectedItem` 윤곽으로, 포커스는 `Highlight`로 보인다. 바탕색에만 기댄 상태 표시가 사라지지 않게 한다.
- 손가락 화면(`pointer: coarse`)과 600px 미만 화면에서 기본 단추·입력 칸과 작은 컨트롤(`--sm` 단추·입력 칸·선택 상자, 분할 선택, 도구 줄·쪽 넘김 안 컨트롤)은 44px이다. 아이콘 단추와 `xs` 단추는 보이는 크기를 두고 누름 범위만 44×44px로 넓힌다. 남은 한계: 태그 지우기 단추(16px)와 슬라이더 손잡이(18px)는 이웃 요소와 겹쳐 누름 범위를 넓히지 않았다(각 부품 README).
- **정보를 `title` 말풍선에만 두지 않는다.** 마우스를 올려야 보이는 OS 기본 말풍선은 휴대폰에서 볼 길이 없다. 필요한 정보는 화면에 보이는 글자로 쓰고, 필요 없으면 지운다. 줄인 글자는 줄이지 않거나 줄을 바꿔 전체를 보이고, 줄여야 하면 전체를 펼친 행·상세처럼 보이는 자리에 둔다. 상대 시각은 하루 안은 「3시간 전」, 그보다 오래면 날짜(「12월 3일」)다(`Timestamp`). 부품 스크립트도 `title`을 달지 않는다. 예외는 셋이다. `iframe`의 `title`은 접근성 이름이라 둔다(`Example`). `<abbr title>`은 줄임말의 정식 풀이라 둔다. SVG `<title>`은 낭독기가 읽는 그림 이름이라 둔다(`Diagram`).
- 움직임 줄이기(`prefers-reduced-motion: reduce`)에서는 투명도·색 변화만 남는다(「움직임」).
- 누르는 것은 실제 `button`·`a`·`input`으로 만든다. `div`에 클릭을 달아야 하면 `role`, `tabindex="0"`, Enter·Space 처리를 함께 단다.
- 모든 입력 칸에는 보이는 `label`이 있다. 도움말과 오류는 `aria-describedby`로 칸에 잇는다. 화면 낭독기에만 읽힐 글자는 `cherrie-sr-only`로 단다.
- 대화상자·서랍·시트는 `<dialog>`를 `showModal()`로 열고 `aria-labelledby`(또는 `aria-label`)를 `<dialog>`에 단다. 뒤 문서 비활성, 포커스 가두기와 복귀, Esc는 브라우저가 한다.
- 토스트 영역은 `role="status"`(오류는 `role="alert"`)라 화면 낭독기가 읽는다.

## 상태 표시(조작 요소)

- hover는 바탕을 한 단계(`surface-hover`), 누름은 두 단계(`surface-pressed`) 바꾼다. 칠한 단추는 바탕 토큰마다 hover·누름 짝이 있다.

  | 단추 | 바탕 | hover | 누름 | 글자 |
  | --- | --- | --- | --- | --- |
  | 주(`--primary`) | `accent` | `accent-hover` | `accent-pressed` | `text-on-accent` |
  | 키(`--cherrie-key`) | `key-solid` | `key-solid-hover` | `key-solid-pressed` | `text-on-key` |
  | 위험(`--cherrie-danger`) | `danger` | `danger-hover` | `danger-pressed` | `text-on-danger` |

  카드는 바탕 대신 테두리(`border` → `border-strong`)로 알린다.
- **hover는 hover가 되는 기기에서만 그린다.** hover 바탕·테두리·밑줄은 `@media (hover: hover)` 안에 둔다. 손가락 화면은 누른 뒤에도 `:hover`가 남아, 감싸지 않으면 방금 누른 행이 계속 칠해져 보인다. 대신 손가락 화면에서도 누르는 동안(`:active`)의 모양은 보인다. 행·메뉴 항목·탭·날짜 칸은 누르는 동안 `surface-pressed`를 칠한다.
- **누름은 작게 줄어든다.** 단추(`cherrie-btn`)·토글 단추·분할 선택 칸·필터 칩은 `:active`에서 `scale: var(--cherrie-scale-medium)`(0.97)이다. 꺼진 단추와 `aria-busy="true"` 단추는 줄지 않는다.
- 키보드 포커스는 모든 요소가 같다: `focus-ring` 2px 실선, 오프셋 2px. `:focus-visible`에만 그리고, 지우지 않는다. 예외는 스크립트가 옮긴 포커스다. 오류 요약·결과 알림·절 제목처럼 `tabindex="-1"`로 포커스만 받는 자리(Tab으로 닿지 않는 곳)에는 링을 그리지 않는다. 낭독기에 읽을 자리를 알리는 포커스라 링이 뜻을 더하지 않고, 빨강·초록 알림 테두리 밖에 파란 테가 한 겹 더 생긴다.
- 꺼짐은 `text-disabled` 글자로 알린다. 흐리게(opacity) 만들지 않는다. 입력 칸(입력·선택 상자·태그 입력·숫자·OTP·기간)은 `control-disabled` 바탕을 더하고, 칸 안 태그는 흰 면(`surface`)으로 띄워 모양을 남긴다. 토글 단추는 바탕 없이 글자색만 낮춘다 — 회색 바탕을 두면 고른 칸(`accent-soft`)과 같은 회색이라 꺼짐이 고름처럼 보인다.
- **상태 면은 놓인 면과 1.1:1 이상이다(두 테마 모두).** 고른 알약·눌린 토글·지금 항목·꺼진 칸·옆 띠처럼 면으로 상태를 보이는 자리는 바탕 대비가 1.1:1 이상이거나 1px 고리(`border`)를 둔다. 어두운 테마에서 `surface`와 `surface-sunken`은 1.07:1 이라 이 둘만으로 고름·꺼짐을 가를 수 없다. `scripts/check_contrast.py`가 토큰 짝을, 캡처 검사의 「상태 면 대비」가 그린 화면을 잰다.
- 오류는 `aria-invalid="true"`로 걸고, 테두리 `danger`와 그 아래 `danger-text` 문장이 같이 간다.
- 불러오는 중은 자리 모양을 아는 곳이면 `Skeleton`, 단추 안이면 `cherrie-spinner`다. 진행률을 모르면 숫자를 지어내지 않는다.
