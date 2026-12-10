# 움직임

문서 사이트 「움직임」 쪽(`foundations-motion.html`)의 규칙 글이다.

## 움직임

움직임은 [transitions.dev](https://transitions.dev/)의 모션 토큰과 방식을 이름·값 그대로 따른다. 새 길이·곡선을 만들지 않고 아래 토큰에서 고른다.

- **길이:** `duration-stagger`(40ms, 항목 간격) · `duration-micro`(80ms) · `duration-quick`(150ms) · `duration-fast`(250ms) · `duration-medium`(350ms) · `duration-slow`(400ms) · `duration-very-slow`(500ms, 강조 순간).
- **곡선:** 기본은 `ease-smooth-out`이다. 제자리에서 바뀌는 것은 `ease-in-out`, 툴팁은 `ease-out`, 되풀이는 `ease-linear`, 한 번 튀어나오는 것은 `ease-bounce`다.
- **거리·크기·흐림:** 움직임은 `distance-*`(4·6·8·12·30px)만큼 옮기고, 떠오르는 것은 `scale-*`(0.96~0.99)에서 1로 커지며, 바뀌는 순간에 `blur-*`(2·3·8px)를 짧게 건다.

| 무엇 | 열림 | 닫힘 |
| --- | --- | --- |
| 대화상자 | `duration-fast`, `scale-large`→1, 투명도, `ease-smooth-out` | `duration-quick`, 1→`scale-large` |
| 메뉴·팝오버 | `duration-fast`, `scale-medium`→1, 위쪽 기준 | `duration-quick`, 1→`scale-tiny` |
| 서랍·패널 | `duration-slow`, 옆에서 들어옴, `blur-small` | `duration-medium` |
| 토스트 | `duration-medium`, 16px 아래·`scale-medium`·`blur-small`에서 | `duration-fast` |
| 툴팁 | `duration-micro` 기다린 뒤 `duration-quick`, `scale-small`→1, `ease-out` | 50ms |
| 탭 표시줄 | 선택 탭으로 미끄러짐 `duration-fast`, `ease-smooth-out` | — |
| 체크박스 | 상자 채움 `duration-quick`, 체크 선 그리기 `duration-medium` | `duration-quick` |
| 스위치 | 손잡이 이동 `duration-medium`, `ease-bounce` | 같음 |
| 개수 배지 | `duration-very-slow`, `ease-bounce`로 튀어나옴 | — |
| 입력 오류 | `distance-small`·`distance-base` 좌우 흔들림, `duration-micro` 토막 | — |
| 스켈레톤 | 맥박 1000ms `ease-linear`, 내용 드러남 `duration-slow`·`blur-small`·`ease-in-out` | — |

- 닫을 때가 열 때보다 빠르다. 사람은 닫은 뒤를 기다리지 않는다.
- `opacity`·`transform`·`filter`만 움직인다. 너비·높이·위치(레이아웃)를 직접 움직이지 않고, `transition: all`을 쓰지 않는다.
- 움직이는 것은 상태가 바뀐 것뿐이다. 데이터를 읽는 그림(차트·흐름도·표)은 움직이지 않는다. `prefers-reduced-motion: reduce`에서는 옮김·커짐·흐림을 끄고 투명도·색 변화만 남긴다. `cherrie-root`가 `distance-*`를 0, `scale-*`를 1, `blur-*`를 0으로 덮고 전환 길이를 `duration-quick` 하나로 맞춘다. 이 토큰을 읽는 부품은 따로 고치지 않아도 따라온다.
- 나가는 움직임은 `data-state="closing"`으로 건다. 스크립트는 `Cherrie.motion.leave(el, done)`으로 그 움직임이 끝난 뒤 요소를 치운다.
