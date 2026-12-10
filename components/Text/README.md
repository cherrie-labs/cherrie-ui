본문 글자의 크기·색·굵기와 줄 자르기, 형광 강조. 날짜·숫자를 같은 꼴로 만드는 `Cherrie.format`도 이 폴더의 규칙이다.

## 언제 쓰나

- 문단, 보조 설명, 메타 정보처럼 읽는 글을 놓을 때 쓴다.
- 한두 문단의 화면 문구는 이 클래스를 쓴다.

### 쓰지 않을 때

- 읽는 긴 글(글 본문·약관)은 `Markdown`·`cherrie-prose`가 맡는다.

## 마크업

```html
<p class="cherrie-text cherrie-text--lg">읽는 글은 큰 본문이다.</p>
<p class="cherrie-text cherrie-text--sm cherrie-text--muted">최대 10MB까지 올릴 수 있습니다.</p>
<p class="cherrie-text cherrie-text--clamp-2">두 줄까지만 보인다 …</p>
<p class="cherrie-text">검색어 <mark class="cherrie-mark">결제</mark> 강조</p>
```

- 크기: 기본 `body`(14px) · `--lg`(16px) · `--sm`(13px) · `--caption`(12px).
- 색: `--muted`(`text-2`) · `--subtle`(`text-3`) · `--cherrie-danger` · `--cherrie-success`. 상태 색은 낱말이나 아이콘과 같이 쓴다.
- 굵기: `--medium` · `--strong`.
- 자르기: `--truncate`(한 줄 말줄임) · `--clamp-2` · `--clamp-3`. 자른 글은 전체를 화면에서 볼 길(펼치기, 누르면 열리는 상세)을 둔다. 전체를 `title` 말풍선에만 두지 않는다. 손가락 화면에는 마우스 올림이 없다.
- `--tabular`는 자릿수를 맞춘다. 숫자가 위아래로 놓일 때 쓴다. `--prose`는 `prose-max`에서 멈춘다.
- `cherrie-mark`는 `accent-soft` 바탕의 강조다. 검색어 표시에 쓴다.
- `--meta`는 가운뎃점으로 잇는 메타 줄(글쓴이 · 시각 · 조회 수, 번호 · 담당)이다. 항목마다 요소 하나로 감싸고 「 · 」 글자는 쓰지 않는다. 점은 스타일이 항목 앞에 그리고, 줄 첫머리 항목의 점은 숨긴다. 그래서 줄 끝에 「·」가 매달리지 않고, 남은 폭이 모자란 항목은 통째로 다음 줄로 넘어간다(「담당 / 선이안」으로 갈리지 않는다). 점은 화면 낭독기가 읽지 않는다. 다른 부품의 메타 글자(`cherrie-card__meta`, `cherrie-list__description`)에 함께 단다.

```html
<p class="cherrie-text cherrie-text--sm cherrie-text--muted cherrie-text--meta"><span>골목고양이</span><span>1시간 전</span><span>조회 141</span></p>
<div class="cherrie-card__meta cherrie-text--meta"><span>APP-139</span><span>결제 개편</span><span>담당 선이안</span></div>
```

- 글 문단은 `cherrie-root` 아래에서 `text-wrap-style: pretty`다. 마지막 줄에 「주세요.」 같은 한 어절만 남지 않게 앞 줄 끝을 조금 당긴다.

## 날짜·숫자는 한 함수에서

화면에 보이는 날짜·숫자는 손으로 짜지 않고 `Cherrie.format`에서 만든다. 로캘은 `ko-KR`, 시간대는 실행 환경이고 `Cherrie.format.setLocale(locale, timeZone)`로 바꾼다. 잘못된 값은 「—」이다. 이 폴더의 미리보기 하단에 결과표가 있다.

| 호출 | 결과 |
| --- | --- |
| `date(v, "short")` · `"datetime"` · `"full"` · `"long"` · `"time"` | `10-17` · `10-17 14:30` · `2026-10-17 14:30` · `2026년 10월 17일` · `14:30` |
| `relative(v, now?)` | 하루 안은 `방금` · `3분 전` · `2시간 전`(미래는 `3분 후`). 하루가 넘으면 과거·미래 모두 `day`와 같은 날짜다. 하루 안 글자는 영어 로캘에서도 한국어다 |
| `day(v, now?)` | `12월 3일`. 해가 다르면 `2025년 12월 3일`. 영어 화면은 `Dec 3`·`Dec 3, 2025` |
| `number(n, {decimals})` · `percent(n, {decimals})` | `1,284` · `25.6%`(n 은 비율, 0.256) |
| `currency(n, "KRW")` | `12,000원`. 그 밖의 통화는 Intl 통화 꼴 |
| `compact(n, {locale, style, decimals, trim})` | 큰 수 줄임. 한국어 `1.2만`·`3.5억`·`1.5조`, 영어 `1.2K`·`10.0K`·`2.5M`·`3.2B`. 기본 소수 한 자리, `trim: true` 면 `10K`. 반올림으로 단위가 넘어가면 올린다(999,950 → `1.0M`). `style: "latin"`은 한국어 화면에서도 K·M |
| `bytes(n)` · `duration(ms)` | `1.2MB`(1024 기준, 소수 한 자리, `.0`은 뗀다) · `1시간 5분` · `3분 20초` |

## 소비자가 주는 것

- 글. 숫자와 날짜는 데이터에서 `Cherrie.format`으로 만든다.

## 해야 할 것

- 줄을 자르는 곳은 부모 너비를 정해 준다.
- 색은 의미 토큰이 입혀 준다. 낱말이 상태를 말하게 둔다.

```html
<div style="inline-size: min(100%, 200px)">
  <p class="cherrie-text cherrie-text--clamp-2">주문하신 상품이 오늘 출발합니다. 도착 예정은 내일 오후이고, 받는 분이 없으면 문 앞에 둡니다.</p>
</div>
```

## 하지 말 것

- 연한 `--subtle`로 꼭 읽어야 할 문장을 쓰지 않는다. 메타 정보용이다.
- 새 글자 크기를 만들지 않는다. 위 네 크기에서 고른다.
- 화면마다 `toLocaleString`으로 날짜를 따로 짜지 않는다.

```html
<p class="cherrie-text cherrie-text--sm cherrie-text--subtle" style="margin: 0">결제가 실패했습니다. 카드를 바꿔 주세요.</p>
```

