현재 위치까지의 경로를 앞에서부터 보여 주고, 앞 항목으로 돌아가는 링크가 된다.

## 언제 쓰나

- 화면이 두 단계 이상 깊고, 사용자가 위 단계로 돌아갈 일이 있을 때 쓴다.

### 쓰지 않을 때

- 한 단계뿐인 화면에는 쓰지 않는다. 화면 제목만 둔다.
- 같은 층위 화면을 오가는 일은 `Tabs`나 `SidebarNav`가 맡는다.

## 마크업

```html
<nav class="cherrie-breadcrumb" aria-label="경로">
  <ol class="cherrie-breadcrumb__list">
    <li class="cherrie-breadcrumb__item">
      <a class="cherrie-breadcrumb__link" href="/projects">프로젝트</a>
      <span class="cherrie-breadcrumb__sep" aria-hidden="true"><i class="cherrie-icon" data-icon="caret-right"></i></span>
    </li>
    <li class="cherrie-breadcrumb__item">
      <span class="cherrie-breadcrumb__current" aria-current="page">작업 목록</span>
    </li>
  </ol>
</nav>
```

- 길 때는 가운데 항목을 `cherrie-breadcrumb__more` 단추(`aria-label`에 숨은 개수)로 줄인다. 누르면 숨은 항목을 펼친다. 미리보기의 스크립트가 한 예다.

## 움직임

- 링크 색과 단추 바탕은 `duration-quick`, `ease-smooth-out`으로 바뀐다. 그 밖의 움직임은 없다.

## 소비자가 주는 것

- 항목 글자와 주소. 마지막 항목은 링크가 아니라 글자다.
- 구분 갈매기 아이콘(선 아이콘 한 벌에서 고른 것).
- 줄임 단추가 펼칠 항목 목록.

## 해야 할 것

- `nav`에 `aria-label="경로"`를 달고, 항목은 `ol`로 묶는다.
- 마지막 항목에 `aria-current="page"`를 단다. 색(`text`)과 굵기가 앞 항목(`text-2`)과 다르다.
- 구분 갈매기는 장식이라 `aria-hidden="true"`다.
- 항목 이름은 화면 제목과 같은 말을 쓴다.

```html
<nav class="cherrie-breadcrumb" aria-label="경로">
  <ol class="cherrie-breadcrumb__list">
    <li class="cherrie-breadcrumb__item">
      <a class="cherrie-breadcrumb__link" href="#">프로젝트</a>
      <span class="cherrie-breadcrumb__sep" aria-hidden="true"><i class="cherrie-icon" data-icon="caret-right"></i></span>
    </li>
    <li class="cherrie-breadcrumb__item"><span class="cherrie-breadcrumb__current" aria-current="page">작업 목록</span></li>
  </ol>
</nav>
```

## 하지 말 것

- 마지막 항목을 링크로 만들지 않는다.
- 구분 기호를 글자(`>`·`/`)로 적어 화면 낭독기가 읽게 하지 않는다.
- 경로에 없는 화면(최근 본 것)을 섞지 않는다.

```html
<nav class="cherrie-breadcrumb" aria-label="경로">
  <ol class="cherrie-breadcrumb__list">
    <li class="cherrie-breadcrumb__item">
      <a class="cherrie-breadcrumb__link" href="#">프로젝트</a>
      <span class="cherrie-breadcrumb__sep" aria-hidden="true"><i class="cherrie-icon" data-icon="caret-right"></i></span>
    </li>
    <li class="cherrie-breadcrumb__item"><a class="cherrie-breadcrumb__link" href="#">작업 목록</a></li>
  </ol>
</nav>
```

## 좁은 폭과 넘침

- 경로는 한 줄이다. 줄을 바꾸면 꺾쇠만 첫 줄 끝에 남으므로, 대신 마지막 항목(현재 화면)이 말줄임표로 줄어든다. 앞 항목 링크는 16em에서 말줄임한다.
