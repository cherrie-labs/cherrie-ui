글 안에서 다른 곳으로 이어 주는 링크. 색은 `accent-text`이고 밑줄은 늘 긋는다. 평소 밑줄은 옅은 `border-hover`이고, 올리면 글자색으로 진해진다.

## 언제 쓰나

- 문장 속에서 다른 화면이나 문서로 안내할 때 쓴다.
- 눈에 띄는 이동 단추가 필요하면 `a`에 `cherrie-btn` 클래스를 입힌다.

### 쓰지 않을 때

- 동작을 일으키는 것(저장·삭제)은 링크가 아니라 `Button`이다.

## 마크업

```html
<a class="cherrie-link" href="/changelog">업데이트 기록</a>

<a class="cherrie-link cherrie-link--external" href="https://example.com"
   target="_blank" rel="noopener">이용 안내<span class="cherrie-link__ext"
   aria-hidden="true">↗</span><span class="cherrie-sr-only"> (새 탭에서 열림)</span></a>

<a class="cherrie-link cherrie-link--subtle" href="/settings">알림 설정 바꾸기</a>
```

- 바깥 링크(`cherrie-link--external`)는 끝에 ↗를 붙인다. 화살표는 장식이라 `aria-hidden`, 낭독용 「새 탭에서 열림」은 `cherrie-sr-only`다. `target="_blank"`에는 `rel="noopener"`를 함께 단다.
- 약한 링크(`cherrie-link--subtle`)는 `text-2` 글자다. hover에서 `text`가 된다.
- **더 보기 링크(`cherrie-link--more`)**: 절·카드 머리의 오른쪽 끝에서 「이 묶음 전체로 간다」를 말한다. 13px·`text-2`·밑줄 없음(올리면 밑줄)으로 제목보다 조용하다. 머리 줄 안에서 `margin-left: auto`로 오른쪽 끝에 붙고 제목과 기준선을 맞춘다.
  - 끝 표식은 하나다. 앱 안의 다른 화면으로 가면 `›`, 새 탭으로 바깥에 나가면(`cherrie-link--external`을 함께) `↗`다. 크기·자리가 같아 표식만 보고 「여기서 이동」과 「새 창」을 가른다.
  - 글자는 「전체 보기」「변화 전체」처럼 갈 곳을 말한다. 표식을 글자(→)로 다시 쓰지 않는다.

```html
<div class="cherrie-section__header">
  <h3 class="cherrie-section__title">지금 급한 P0 <span class="cherrie-section__count">17</span></h3>
  <a class="cherrie-link cherrie-link--more" href="/priorities">전체 보기</a>
</div>
<a class="cherrie-link cherrie-link--more cherrie-link--external" href="https://github.com/…/pulls" target="_blank" rel="noopener">GitHub에서 보기<span class="cherrie-sr-only"> (새 탭에서 열림)</span></a>
```
- 방문한 링크도 색이 그대로다.
- 글자 크기는 정하지 않고 둘레 글자를 따른다. 문장 밖에 혼자 둘 자리(`cherrie-section__actions`, `cherrie-heading-row__actions`)는 자리가 14px를 준다. 다른 자리에 혼자 둘 때는 감싸는 요소에 글자 크기를 주거나 글자 단추 `cherrie-btn cherrie-btn--text cherrie-btn--sm`을 쓴다.
- `<button class="cherrie-link">`에도 쓴다. 브라우저 기본 단추 테두리·바탕·안쪽 여백이 지워지고 글 속 링크와 같은 모양이 된다.

## 움직임

- 글자색 전환은 `duration-quick`, `ease-smooth-out`이다. 올렸을 때 밑줄 색은 바로 진해진다.

## 소비자가 주는 것

- 링크 글자와 `href`. 글자는 어디로 가는지 알 수 있게 쓴다.

## 해야 할 것

- 링크 글자만 읽어도 도착지가 보이게 쓴다(「업데이트 기록」).
- 밑줄 없이 `accent-text`만으로 구분되는 자리라도 본문 속에서는 주변 글자와 색이 달라야 한다.
- 새 탭으로 열리면 반드시 알린다.

```html
<p style="margin: 0">바뀐 점은 <a class="cherrie-link" href="#">업데이트 기록</a>에서 봅니다.</p>
```

## 하지 말 것

- 「여기」「클릭」처럼 도착지를 알 수 없는 글자를 링크로 걸지 않는다.
- 링크를 `div`나 `span`에 클릭 처리로 만들지 않는다.
- 링크 색을 `accent`로 쓰지 않는다. 글자는 `accent-text`다.

```html
<p style="margin: 0">바뀐 점을 보려면 <a class="cherrie-link" href="#">여기</a>를 누르세요.</p>
```

