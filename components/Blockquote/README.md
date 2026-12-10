다른 사람의 말을 따옴표 기호와 출처 줄로 보이는 인용. 옆줄 강조 대신 큰 따옴표 기호로 인용임을 알린다.

## 언제 쓰나

- 사용자 후기, 인터뷰 발췌, 문서 속 인용을 놓을 때 쓴다.
- 글 본문(`cherrie-prose`) 안의 `blockquote`는 `Markdown`이 이 부품과 같은 모양(따옴표 기호 + 들여쓴 본문, 바탕 없음)으로 입힌다. 글 안에 이 부품을 넣어도 본문 인용 규칙이 겹쳐 걸리지 않아 기호·본문·출처가 한 덩어리로 선다.

### 쓰지 않을 때

- 안내·주의 문장은 인용이 아니다. `Alert`를 쓴다.

## 마크업

```html
<figure class="cherrie-blockquote">
  <i class="cherrie-icon cherrie-blockquote__mark" data-icon="quotes" data-weight="fill"></i>
  <blockquote class="cherrie-blockquote__body"><p>처음 설정하는 데 10분이 걸리지 않았습니다.</p></blockquote>
  <figcaption class="cherrie-blockquote__cite">— 김하늘, 운영팀 리드</figcaption>
</figure>
```

- 기호는 Phosphor `quotes`(`text-3`)다. 본문은 들여 써서 기호 오른쪽에 정렬된다.
- 출처 줄은 `cherrie-blockquote__cite`다. 「— 이름, 직함」 꼴로 쓴다. 출처가 없으면 생략한다. 링크는 `Link`를 쓴다.
- `cherrie-blockquote--pull`은 강조 인용이다. 기호와 본문 시작선은 기본 인용과 같고, 본문만 `heading-3` 크기의 진한 글자가 된다. 기호를 따로 한 줄에 올리지 않는다. 기호가 내용과 떨어져 홀로 뜬다. 글 중간에 눈길을 모으는 한 줄에만 쓴다.
- 출처 주소가 있으면 `blockquote`에 `cite`를 단다.

## 움직임

없다.

## 소비자가 주는 것

- 인용 글, 말한 사람의 이름과 직함.
- 실제로 한 말인지 확인하는 일. 지어낸 인용을 넣지 않는다.

## 해야 할 것

- 인용은 `figure`+`blockquote`+`figcaption` 구조를 지킨다.
- 한 번에 한두 문단까지만 인용한다.
- 강조 인용은 한 화면에 하나다.

```html
<figure class="cherrie-blockquote">
  <i class="cherrie-icon cherrie-blockquote__mark" data-icon="quotes" data-weight="fill"></i>
  <blockquote class="cherrie-blockquote__body"><p>처음 설정하는 데 10분이 걸리지 않았습니다.</p></blockquote>
  <figcaption class="cherrie-blockquote__cite">— 김하늘, 운영팀 리드</figcaption>
</figure>
```

## 하지 말 것

- 왼쪽 색 막대를 만들지 않는다. 이 시스템은 옆줄 강조를 쓰지 않는다.
- 기호를 장식으로 따로 쓰지 않는다. 낭독기에서는 숨겨진다(`aria-hidden`).
- 강조 인용 안에 긴 글을 넣지 않는다.

```html
<blockquote style="border-left: 4px solid var(--cherrie-accent); padding-left: var(--cherrie-space-16); margin: 0">
  <p>처음 설정하는 데 10분이 걸리지 않았습니다.</p>
</blockquote>
```

