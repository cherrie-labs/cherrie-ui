페이지 맨 위에 붙는 띠. 점검 안내, 체험판 남은 기간, 오프라인 같은 화면 전체에 걸린 소식을 알린다.

## 언제 쓰나

- 지금 화면 어디에서나 알아야 하는 소식: 점검 예정, 체험판 종료, 오프라인.

### 쓰지 않을 때

- **`Alert`와의 차이.** Alert는 화면 안의 한 부분(폼·카드) 옆에 놓이는 상자이고, Banner는 화면 맨 위에 가로로 꽉 차는 띠다. 한 폼의 오류는 Alert, 서비스 전체의 상황은 Banner다.
- 동작의 결과를 잠깐 알리는 것은 `Toast`다.

## 마크업

```html
<div class="cherrie-banner cherrie-banner--warning" data-cherrie="banner" role="alert">
  <i class="cherrie-icon cherrie-banner__icon" data-icon="warning"></i>
  <p class="cherrie-banner__text">
    <span class="cherrie-banner__title">10월 20일 02:00~04:00 점검이 있습니다.</span>
    이 시간에는 저장이 되지 않습니다. <a class="cherrie-banner__link" href="#">자세히 보기</a>
  </p>
  <div class="cherrie-banner__actions"><button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm">알림 받기</button></div>
  <button type="button" class="cherrie-banner__close" data-cherrie-close aria-label="닫기"><i class="cherrie-icon" data-icon="x"></i></button>
</div>
```

- 상태: 기본(`info`) · `--cherrie-success` · `--cherrie-warning` · `--cherrie-danger` · `--brand`(`accent` 바탕, `text-on-accent` 글자).
- 여러 개는 `cherrie-banner-stack` 안에 쌓는다.
- 동작 단추는 `cherrie-btn--secondary cherrie-btn--sm`이 두 바탕 모두에 맞는다. 휴대폰(480px 이하)에서는 문장이 줄바꿈되고 단추는 문장 아래로 내려온다.

## 행동

- 닫기 단추(`data-cherrie-close`)를 누르면 `cherrie-banner:dismiss` 이벤트(`detail.banner`)가 오르고, 막히지 않으면 닫힘 움직임 뒤 `hidden`이 된다. 이벤트를 `preventDefault()`하면 닫히지 않는다.
- **닫았다는 기억은 저장하지 않는다.** `localStorage`도 쓰지 않는다. 다시 안 보이게 할지는 제품이 이벤트를 받아 정한다.
- 명령형: `Cherrie.banner.dismiss(el)` · `Cherrie.banner.show(el)`.

## 움직임

- 들어올 때 `duration-slow`, `ease-smooth-out`으로 위에서 `distance-base`만큼 내려오며 `blur-small`이 풀린다(transitions.dev의 배너 쌓임). 닫을 때는 반대로 `duration-quick`이다.

## 소비자가 주는 것

- 문장과 링크, 동작 단추.
- `role`: `info`·`success`·`brand`는 `status`, 급한 `warning`·`danger`는 `alert`.
- 닫음을 기억할지와 그 방법.

## 해야 할 것

- 문장은 무슨 일이고 무엇을 하면 되는지 한두 문장으로 쓴다.
- 아이콘과 글이 늘 함께 가게 한다. 색만으로 알리지 않는다.
- 쌓을 때는 급한 것(`danger`)을 위에 둔다.

```html
<div class="cherrie-banner cherrie-banner--warning" role="alert">
  <i class="cherrie-icon cherrie-banner__icon" data-icon="warning"></i>
  <p class="cherrie-banner__text">
    <span class="cherrie-banner__title">10월 20일 02:00~04:00 점검이 있습니다.</span>
    이 시간에는 저장이 되지 않습니다.
  </p>
</div>
```

## 하지 말 것

- 화면 한 부분에 관한 알림에 쓰지 않는다. 그건 `Alert`다.
- 닫을 수 없는 띠를 길게 두지 않는다. 계속 알려야 하면 닫기를 뺀 채 문장을 짧게 한다.
- 세 개 넘게 쌓지 않는다.

```html
<div class="cherrie-card">
  <div class="cherrie-banner cherrie-banner--warning" role="alert">
    <i class="cherrie-icon cherrie-banner__icon" data-icon="warning"></i>
    <p class="cherrie-banner__text">이 카드의 주소가 비었습니다.</p>
  </div>
  <div class="cherrie-card__body">배송지</div>
</div>
```

