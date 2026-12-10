이 화면의 절마다 몇 건이 있는지 보이고, 누르면 그 절로 가는 목차 타일 줄이다.

## 언제 쓰나

- 한 화면이 종류별 절(`Section`) 여럿으로 나뉘고, 절마다 건수가 있을 때 맨 위에 둔다: 점검 화면, 받은 일 정리, 검토 대기 목록.
- 어느 절에 볼 것이 몰려 있는지 먼저 보여 주고, 눌러서 바로 그 절로 내려가게 한다.

### 쓰지 않을 때

- **`Stat`과의 차이.** `Stat`은 대시보드의 집계 숫자다(방문자 1,284명, 변화량, 추이선). 이 컴포넌트는 같은 화면 아래에 있는 절의 목차이고, 숫자는 그 절의 건수다. 숫자를 누르면 다른 화면으로 가지 않고 이 화면 안에서 움직인다.
- 절을 거르거나 바꾸는 것은 `Tabs`·`SegmentedControl`이다. 이 타일은 아래 절을 모두 둔 채 그 자리로 가기만 한다.

## 마크업

```html
<nav class="cherrie-section-summary" aria-label="이 화면 요약">
  <ul class="cherrie-section-summary__list">
    <li><a class="cherrie-section-summary__item cherrie-section-summary__item--danger" href="#conflict">
      <span class="cherrie-section-summary__count">3</span>
      <span class="cherrie-section-summary__label">문서끼리 충돌·확인 요청</span>
    </a></li>
    <li><a class="cherrie-section-summary__item cherrie-section-summary__item--danger cherrie-section-summary__item--empty" href="#diverge">
      <span class="cherrie-section-summary__count">0</span>
      <span class="cherrie-section-summary__label">결정과 다른 기획서</span>
    </a></li>
  </ul>
</nav>

<section class="cherrie-section" id="conflict" aria-labelledby="conflict-t">
  <div class="cherrie-section__header">…<h2 class="cherrie-section__title" id="conflict-t">문서끼리 충돌·확인 요청</h2><span class="cherrie-section__count">3</span>…</div>
  …
</section>
```

- 타일은 링크다. `href`는 아래 `cherrie-section`의 `id`를 가리킨다. 타일의 글자와 절 제목, 타일의 숫자와 절의 `cherrie-section__count`는 같게 둔다.
- 상태: `--cherrie-danger`·`--cherrie-warning`·`--cherrie-info`·`--cherrie-success`. 라벨 앞 점 하나만 그 색이 된다. 상태가 없는 절은 변형 없이 두면 회색 점이다. 뜻은 README의 상태 색 표를 따른다(먼저 고칠 것 `danger`, 결정이 필요한 것 `warning`, 기다리는 것 `info`).
- 0건: `--empty`를 더한다. 숫자가 흐려지고 점이 속 빈 점이 된다. 타일은 빼지 않는다. 절이 늘 같은 자리에 있어야 비교된다.
- 열 수는 타일 수와 요약이 놓인 칸의 폭으로 정한다(2026-12-07). 마지막 줄에 타일 하나만 외따로 남지 않게 하려는 것이다(8개를 일곱 열로 깔면 둘째 줄에 하나가 남았다). 기준은 화면 폭이 아니라 `cherrie-section-summary` 폭(컨테이너 쿼리)이라, 요약은 놓인 칸 폭을 다 쓰는 자리에 둔다.
  - 한 칸은 148px 밑으로 줄지 않는다. 그래서 칸 폭이 열 수의 상한을 정한다: 308px 미만 한 열, 468px 미만 두 열(390px 휴대폰의 칸 358px), 628px 미만 세 열, 788px 미만 네 열, 그 위 다섯 열.
  - 상한이 다섯 열이면 다섯 개까지 한 줄, 6·9개는 세 열, 10개와 13·17개(4로 나눠 하나 남는 수)는 다섯 열, 나머지는 네 열이다.
  - 상한이 그보다 작으면 마지막 줄이 하나로 끝나지 않는 열 수로 내린다(네 열 칸에서 5개 → 3 + 2, 세 열 칸에서 4개 → 2 + 2).
  - 어떤 열 수로도 하나가 남으면 마지막 타일이 그 줄을 다 쓴다. 두 열 칸의 홀수 개(3개 → 2 + 넓은 1), 세 열 칸의 7·13개가 그렇다. 라벨은 낱말 안에서 꺾지 않고 줄 길이를 고르게 나눈다(`text-wrap: balance`). 라벨이 두 줄이 되면 점은 첫 줄에 붙는다.

## 행동

- 스크립트가 없다. 누르면 브라우저가 그 절로 스크롤하고 주소에 `#id`가 붙는다. 뒤로 가기로 돌아온다.
- 움직임 줄이기가 아니면 문서(또는 `AppShell` 본문)가 미끄러지듯 스크롤한다(`scroll-behavior: smooth`).
- `id`가 있는 `cherrie-section`은 도착할 때 위에 `space-24`를 남긴다(`scroll-margin-top`). 위에 붙어 있는 막대가 더 높으면 제품이 스크롤 상자에 `scroll-padding-top`을 준다.
- 지금 보고 있는 절을 표시하려면 제품이 그 타일에 `aria-current="true"`를 단다(테두리가 `accent`).

## 움직임

- 테두리 색 전환만 `duration-quick`이다. 스크롤은 브라우저의 부드러운 스크롤이다.

## 소비자가 주는 것

- 절마다 타일 하나: 건수, 절 이름과 같은 라벨, 상태, 0건 표시.
- `nav`의 이름(`aria-label`). 링크 글자가 「3 문서끼리 충돌·확인 요청」으로 읽히므로 따로 설명을 달지 않는다.

## 해야 할 것

- 상태 색은 절의 종류마다 하나로 고정한다. 건수에 따라 색을 바꾸지 않는다(0건은 `--empty`로만 누른다).
- 타일 순서를 아래 절 순서와 같게 둔다.

```html
<nav class="cherrie-section-summary" aria-label="이 화면 요약" style="inline-size: min(100%, 360px)">
  <ul class="cherrie-section-summary__list">
    <li><a class="cherrie-section-summary__item cherrie-section-summary__item--danger" href="#">
      <span class="cherrie-section-summary__count">3</span>
      <span class="cherrie-section-summary__label">충돌·확인 요청</span>
    </a></li>
    <li><a class="cherrie-section-summary__item cherrie-section-summary__item--danger cherrie-section-summary__item--empty" href="#">
      <span class="cherrie-section-summary__count">0</span>
      <span class="cherrie-section-summary__label">결정과 다른 기획서</span>
    </a></li>
  </ul>
</nav>
```

## 하지 말 것

- 타일에 왼쪽 색 막대나 칠한 바탕을 쓰지 않는다. 상태는 점 하나로 말한다.
- 변화량·추이선을 넣지 않는다. 그것은 `Stat`이다.
- 다른 화면으로 가는 링크로 쓰지 않는다. 그럴 때는 `Stat --interactive`나 `Card --interactive`다.

```html
<nav class="cherrie-section-summary" aria-label="이 화면 요약" style="inline-size: min(100%, 360px)">
  <ul class="cherrie-section-summary__list">
    <li><a class="cherrie-section-summary__item cherrie-section-summary__item--danger" href="#" style="background: var(--cherrie-danger-soft); border-left: 4px solid var(--cherrie-danger)">
      <span class="cherrie-section-summary__count">3</span>
      <span class="cherrie-section-summary__label">충돌·확인 요청</span>
    </a></li>
  </ul>
</nav>
```

