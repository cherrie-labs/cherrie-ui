시각을 「3분 전」처럼 읽기 쉬운 글자로 보이고 알아서 새로 고치는 `time` 요소.

## 언제 쓰나

- 활동 목록, 댓글, 알림처럼 얼마나 오래됐는지가 중요한 시각에 쓴다.
- 정확한 시각이 중요한 기록(감사 로그·결제 내역)은 `data-style="full"`로 고정한다.
- 시각의 꼴은 한 제품 안에서 한 곳(`Armatura.format`)에서 만든다. 기본은 `10-15 16:46`이고, 연도가 필요한 기록만 `2026-10-15 16:46`이다.

## 마크업

```html
<time class="ui-timestamp" data-ui="timestamp" datetime="2026-10-17T05:30:00Z"></time>
<time class="ui-timestamp" data-ui="timestamp" data-style="datetime" datetime="2026-10-17T05:30:00Z"></time>
```

- `datetime`은 ISO 8601 값이다. 글자는 스크립트가 채우고, `title`에는 전체 시각(`2026-10-17 14:30`)이 들어가 마우스를 올리면 보인다.
- `data-style`: `relative`(기본) · `short`(`10-17`) · `datetime`(`10-17 14:30`) · `full`(`2026-10-17 14:30`).
- `relative`는 방금·3분 전·2시간 전·어제·3일 전이고, 7일을 넘으면 `10-17`이다. 미래는 「3분 후」다.
- `ui-timestamp--body`는 본문 크기 변형이다.

## 행동

- `relative`만 60초마다 다시 센다. 화면에 보일 때만 돌고, 가려지면 멈추며, 다시 보이면 바로 한 번 센다.
- 명령형: `Armatura.timestamp.refresh(idOrEl)`. `datetime`을 바꾼 뒤 부른다.
- 새로 들어온 요소에도 자동으로 붙는다.

## 움직임

글자가 바뀔 때 새 글자가 아래에서 흐릿하게 들어온다(transitions.dev 글자 바꿈): `duration-quick`, `distance-micro`(4px), `blur-small`, `ease-in-out`. 처음 그릴 때는 움직이지 않는다.

## 소비자가 주는 것

- 서버가 준 ISO 시각. 시간대 변환은 `Armatura.format.setLocale`이 맡는다.
- 쓸 꼴(`data-style`).

## 해야 할 것

- `time` 요소와 `datetime` 속성을 지킨다. 낭독기와 검색 엔진이 읽는다.
- 오래된 기록은 상대 시각 대신 날짜 꼴을 고른다. 「10일 전」은 날짜를 찾기 어렵다.

## 하지 말 것

- 「3분 전」을 서버에서 미리 만들어 넣지 않는다. 화면이 열려 있는 동안 어긋난다.
- 시각을 `span`에 손으로 적지 않는다.
- 목록 수천 개에 각각 타이머를 쓰지 않는다. 가려진 것은 멈추지만, 그래도 필요한 만큼만 둔다.
