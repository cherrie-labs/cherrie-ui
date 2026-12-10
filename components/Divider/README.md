영역과 항목을 가르는 선이다. 가로, 세로, 글자가 든 선이 있다.

## 언제 쓰나

- 문단·절 사이를 가볍게 가르거나, 한 줄 안의 항목(작성자·날짜)을 가를 때 쓴다.
- 「또는」처럼 두 갈래 동작 사이에는 글자가 든 선을 쓴다.

### 쓰지 않을 때

- 누르지 않는 묶음을 카드로 감싸서 나누지 않는다. 이 선과 절 제목으로 나누는 것이 기본이다.

## 마크업

```html
<hr class="cherrie-divider">
<hr class="cherrie-divider cherrie-divider--strong">

<span class="cherrie-divider cherrie-divider--vertical" role="separator" aria-orientation="vertical"></span>

<div class="cherrie-divider cherrie-divider--label" role="separator">
  <span class="cherrie-divider__label">또는</span>
</div>
```

- 기본은 `border` 색, `--strong`은 `border-strong` 색이다.
- 세로 선은 자식을 가로로 늘어놓은 줄 안에서 줄 높이만큼 늘어난다.
- 글자가 든 선은 양쪽 선 사이에 `cherrie-divider__label`이 놓인다.
- 글자가 든 선의 글자는 `text-3` 색이고 선 두 줄은 같은 길이로 늘어난다.
- 가로 선은 부모 폭을 다 채운다. 일부 폭만 쓰려면 부모가 폭을 제한한다.

## 움직임

없다.

## 소비자가 주는 것

- 글자가 든 선의 글자(짧은 낱말).

## 해야 할 것

- 선 위아래 간격은 부모의 `gap`(`Stack`)이 준다.
- 의미 있는 구분이면 `role="separator"`를 단다. 장식이면 `hr` 대신 `role="presentation"`이나 `aria-hidden="true"`를 쓴다.

```html
<div class="cherrie-stack cherrie-stack--12" style="inline-size: min(100%, 240px)">
  <span>이름 · 이메일</span>
  <span>연락처</span>
  <hr class="cherrie-divider">
  <span>결제 정보</span>
</div>
```

## 하지 말 것

- 모든 항목 사이에 선을 긋지 않는다. 간격으로 충분하면 선을 쓰지 않는다.
- 선을 색 띠나 두꺼운 줄로 꾸미지 않는다.

```html
<div class="cherrie-stack cherrie-stack--8" style="inline-size: min(100%, 240px)">
  <span>이름</span><hr class="cherrie-divider">
  <span>이메일</span><hr class="cherrie-divider">
  <span>연락처</span><hr class="cherrie-divider">
</div>
```

