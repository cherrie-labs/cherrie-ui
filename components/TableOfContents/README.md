쪽 안의 절로 건너가는 목차다. 넓은 폭에서는 본문 옆에 붙어 따라오며 지금 읽는 절을 표시하고, 좁은 폭에서는 본문 위의 접힌 단추 한 줄이 된다.

## 언제 쓰나

- 한 쪽이 화면 서너 개보다 길고 `h2` 절이 셋 이상일 때 쓴다. 문서·설정 안내·긴 상세 쪽이 여기에 든다.

### 쓰지 않을 때

- 쪽 사이를 오가는 탐색은 `SidebarNav`다. 이 목차는 한 쪽 안에서만 움직인다.
- 절마다 건수를 보이며 그 절로 가는 타일 줄은 `SectionSummary`다. 목차는 글자 목록이다.
- 같은 자리의 내용을 바꾸는 일은 `Tabs`다. 목차는 스크롤 자리만 옮긴다.

## 마크업

```html
<nav class="cherrie-toc cherrie-toc--sticky" data-cherrie="toc" data-fold="1200" aria-label="이 쪽 목차">
  <p class="cherrie-toc__title">이 쪽 목차</p>
  <ol class="cherrie-toc__list">
    <li><a class="cherrie-toc__link" href="#s-color">색</a>
      <ol class="cherrie-toc__list">
        <li><a class="cherrie-toc__link" href="#s-color-text">글자</a></li>
      </ol>
    </li>
    <li><a class="cherrie-toc__link" href="#s-type">글자</a></li>
  </ol>
</nav>
```

```js
// 본문 제목(h2[id]·h3[id])으로 목록을 만든다. 만든 항목 수를 돌려준다
Cherrie.toc.fromHeadings(toc, document.getElementById("view"));
```

- 목록은 왼쪽 1px `border-subtle` 선 위에 선다. 링크는 `body-sm`(14/20) `text-2`이고, 하위 절은 24px 들여 쓴다. 두 단계(`h2`·`h3`)까지만 쓴다.
- 지금 읽는 절의 링크는 `aria-current="location"`이다. 글자가 `text` 600으로 오르고 왼쪽 선 위에 2px `key` 막대가 선다.
- `cherrie-toc--sticky`는 머리 막대(`--cherrie-bar`) 아래 24px에 붙어 따라온다. 목록이 화면보다 길면 목차 안에서 스크롤하고, 지금 링크가 보이도록 목차만 움직인다. 붙는 높이는 `--_top`으로 바꾼다.
- 제목(`cherrie-toc__title`)은 `overline` `text-3`이다. 제목이 없으면 `nav`의 `aria-label`이 이름이다.
- 제목에 `data-toc-label`을 달면 `fromHeadings`가 그 글자를 목차 이름으로 쓴다. 긴 제목을 목차에서만 줄일 때 쓴다.

## 좁은 폭

- `data-fold="1200"`이면 화면 폭이 1200px보다 좁을 때 접힌다(`data-folded`). `cherrie-toc--fold`는 폭과 상관없이 늘 접힌다.
- 읽는 쪽 틀의 옆 칸(`.cherrie-page[data-frame="read"] > .cherrie-page__aside`) 안에 두면 `data-fold` 없이 쪽 틀이 접힘을 정한다. 쪽 안쪽 폭이 896px보다 좁으면 접혀 본문 위로 오고, 쪽 틀 폭이 바뀔 때마다 다시 본다(`Page`). 앱 틀 본문 안에서는 목차가 본문 위 여백(`page-pad-top`) 높이에 멈춘다.
- 접힌 목차는 테두리 상자 안의 단추 한 줄이다. 단추에는 목차 이름, 「·」 뒤에 지금 읽는 절 이름(말줄임), 갈매기가 놓인다. 누르면 목록이 단추 아래로 펼쳐지고 갈매기가 180도 돈다.
- 펼친 목록에서 링크를 누르면 목록이 닫힌다. Esc도 닫고 포커스를 단추로 돌려준다.
- 접힌 목록의 지금 링크는 선 막대 대신 `accent-soft` 바탕 + `accent-text`다.
- 손가락 화면(`pointer: coarse`)에서 접힌 목록의 링크와 단추는 한 줄 44px다.

## 행동

- `data-cherrie="toc"`가 링크의 `#id`가 가리키는 요소를 찾아, 스크롤할 때마다 기준선을 지난 마지막 절을 지금 절로 고른다. 기준선은 `data-offset`(px), 없으면 문서의 `scroll-padding-top` + 8px에 절 제목의 `scroll-margin-top`을 더한 선이다. 목차 링크로 간 제목이 멈추는 자리와 같아, 누른 절이 곧바로 지금 절이 된다. `TopNav`가 있는 문서는 `scroll-padding-top`이 `--cherrie-bar`라 따로 줄 것이 없다.
- 쪽 끝까지 내려오면 화면 안에 들어온 마지막 절을 고른다. 마지막 절이 짧아도 목차의 마지막 항목이 켜진다.
- 창이 아니라 상자 안에서 스크롤하면 `data-scroll-target="상자 id"`를 단다. 앱 틀 본문(`cherrie-app-shell__main`) 안의 목차는 따로 달지 않아도 본문을 스크롤 상자로 쓴다.
- 지금 절이 바뀌면 `cherrie-toc:change`(`detail.id`, `detail.link`)가 오른다.
- 명령형: `Cherrie.toc.build(el, [{ id, label, level }])` · `.fromHeadings(el, root, selector)` · `.refresh(el)`(본문이 바뀐 뒤 다시 찾기) · `.open(el)` · `.close(el)`.
- 키보드: Tab으로 링크를 옮기고 Enter로 그 절로 간다. 접힌 목차는 단추를 Enter·Space로 펼친다.

## 움직임

- 링크 글자색 전환은 `duration-quick`, `ease-smooth-out`이다. 접힌 단추의 갈매기는 `duration-fast`로 돈다. 목록 높이와 지금 막대 자리는 움직이지 않는다.

## 소비자가 주는 것

- 절 제목의 `id`와 목차에 보일 이름. 또는 `fromHeadings`로 만들 제목들.
- 쪽 배치 안의 자리. 넓은 폭에서 본문 오른쪽 칸, 좁은 폭에서 본문 위에 두는 일은 제품의 배치가 한다.

## 해야 할 것

- 목차 이름은 절 제목 그대로 쓴다. 다른 말로 바꾸면 눌러서 간 자리에서 같은 글자를 찾지 못한다.
- 절이 둘 이하인 쪽에는 목차를 두지 않는다. `fromHeadings`가 돌려준 수가 2 이하이면 목차를 숨긴다.

```html
<nav class="cherrie-toc" aria-label="이 쪽 목차" style="inline-size: min(100%, 200px)">
  <p class="cherrie-toc__title">이 쪽 목차</p>
  <ol class="cherrie-toc__list">
    <li><a class="cherrie-toc__link" href="#" aria-current="true">결제 수단 바꾸기</a></li>
    <li><a class="cherrie-toc__link" href="#">청구서 받기</a></li>
  </ol>
</nav>
```

## 하지 말 것

- 쪽 사이 링크를 섞지 않는다. 목차의 링크는 모두 같은 쪽의 `#id`다.
- 세 단계 넘게 겹치지 않는다. `h4`는 목차에 넣지 않는다.
- 지금 절 표시를 클래스로 따로 만들지 않는다. `aria-current`가 모양과 읽기를 함께 맡는다.

```html
<nav class="cherrie-toc" aria-label="이 쪽 목차" style="inline-size: min(100%, 200px)">
  <p class="cherrie-toc__title">이 쪽 목차</p>
  <ol class="cherrie-toc__list">
    <li><a class="cherrie-toc__link" href="#" aria-current="true">결제 수단 바꾸기</a></li>
    <li><a class="cherrie-toc__link" href="#">요금제 비교 (다른 쪽)</a></li>
  </ol>
</nav>
```

