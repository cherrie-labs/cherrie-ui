시각을 「3분 전」「12월 3일」처럼 읽기 쉬운 글자로 보이고 알아서 새로 고치는 `time` 요소.

## 언제 쓰나

<!-- 쓰지 않을 때: 없음 -->

- 활동 목록, 댓글, 알림처럼 얼마나 오래됐는지가 중요한 시각에 쓴다.
- 정확한 시각이 중요한 기록(감사 로그·결제 내역)은 `data-style="full"`로 고정한다.
- 시각의 꼴은 한 제품 안에서 한 곳(`Cherrie.format`)에서 만든다. 기본은 `10-15 16:46`이고, 연도가 필요한 기록만 `2026-10-15 16:46`이다.

## 마크업

```html
<time class="cherrie-timestamp" data-cherrie="timestamp" datetime="2026-10-17T05:30:00Z"></time>
<time class="cherrie-timestamp" data-cherrie="timestamp" data-style="datetime" datetime="2026-10-17T05:30:00Z"></time>
```

- `datetime`은 ISO 8601 값이다. 글자는 스크립트가 채운다. `title`은 달지 않는다. 마우스를 올려야 보이는 말풍선은 손가락 화면에서 볼 수 없어, 필요한 정보는 보이는 글자에 둔다.
- `data-style`: `relative`(기본) · `short`(`10-17`) · `datetime`(`10-17 14:30`) · `full`(`2026-10-17 14:30`).
- `relative` 규칙(`Cherrie.format.relative`):

  | 지금과의 차이 | 글자 |
  | --- | --- |
  | 1분 안 | 방금 |
  | 1시간 안 | 3분 전 (미래는 3분 후) |
  | 하루(24시간) 안 | 3시간 전 (미래는 3시간 후) |
  | 하루를 넘음, 같은 해 | 12월 3일 |
  | 하루를 넘음, 다른 해 | 2025년 12월 3일 |
  | 미래도 하루를 넘으면 | 12월 9일 · 2027년 1월 2일 (「후」 없이 날짜만) |

  「어제」「10일 전」은 쓰지 않는다. 날수를 세게 하지 않고, 하루가 지난 기록은 날짜로 바로 찾게 한다. 하루가 넘은 과거와 미래는 같은 날짜 글자라, 앞인지 뒤인지가 중요한 자리(마감·예약)는 「마감」「예약」 같은 낱말을 옆에 둔다.

  영어 로캘(`Cherrie.format.setLocale("en")`)에서도 하루 안 글자(「방금」「3분 전」)는 한국어다. 하루가 넘은 날짜만 `Dec 3`처럼 영어다. 한 화면에 두 언어가 섞이니, 영어 화면은 `relative` 대신 `datetime`(`10-17 14:30`)이나 `short`를 고른다.
- `cherrie-timestamp--body`는 본문 크기 변형이다.

## 행동

- 「지금」은 기기 시계다. 샘플·스크린샷처럼 기준 시각을 고정하려면 전역으로 `Cherrie.config({ now: "2026-12-04T14:00:00+09:00" })`(Date·밀리초·ISO 글자·함수) 또는 `<html data-cherrie-now="2026-12-04T14:00:00+09:00">`를 주고, 한 요소만이면 그 요소나 조상에 `data-now="…"`를 단다. 설정이 없으면 실제 시계다. 고정한 시각은 흐르지 않는다. 차례는 요소·조상의 `data-now` → `Cherrie.config({ now })` → `<html data-cherrie-now>` → 기기 시계다. 헤드리스 코어에서는 같은 설정을 `config({ now })`(`src/headless/core/index.js`)로 주고, React는 `<Timestamp now={…}>`(Date·글자)로도 준다.
- `relative`만 60초마다 다시 센다. 화면에 보일 때만 돌고, 가려지면 멈추며, 다시 보이면 바로 한 번 센다.
- 명령형: `Cherrie.timestamp.refresh(idOrEl)`. `datetime`을 바꾼 뒤 부른다.
- 새로 들어온 요소에도 자동으로 붙는다.

## 움직임

글자가 바뀔 때 새 글자가 아래에서 흐릿하게 들어온다(transitions.dev 글자 바꿈): `duration-quick`, `distance-micro`(4px), `blur-small`, `ease-in-out`. 처음 그릴 때는 움직이지 않는다.

## 소비자가 주는 것

- 서버가 준 ISO 시각. 시간대 변환은 `Cherrie.format.setLocale`이 맡는다.
- 쓸 꼴(`data-style`).

## 해야 할 것

- `time` 요소와 `datetime` 속성을 지킨다. 낭독기와 검색 엔진이 읽는다.
- 시각(몇 시 몇 분)까지 읽어야 하는 기록은 `relative` 대신 `datetime`·`full`을 고른다. `relative`는 하루가 넘으면 날짜만 보인다.
- 날짜 바로 아래에서 지난 날수를 세는 칸은 `relative`를 쓰지 않고 「N일 전」을 화면 코드가 직접 센다. 이때만 「N일 전」을 쓴다(`copy.md` 「날짜·숫자 꼴」).

```html
<time class="cherrie-timestamp" data-cherrie="timestamp" data-style="datetime" datetime="2026-10-17T05:30:00Z">2026-10-17 14:30</time>
```

## 하지 말 것

- 시각을 `span`에 손으로 적지 않는다.
- 「3분 전」을 서버에서 미리 만들어 넣지 않는다. 화면이 열려 있는 동안 어긋난다.
- 전체 시각을 `title`에 넣지 않는다. 휴대폰에서는 볼 길이 없다.
- 목록 수천 개에 각각 타이머를 쓰지 않는다. 가려진 것은 멈추지만, 그래도 필요한 만큼만 둔다.

```html
<span>2026-10-17 14:30</span>
```

