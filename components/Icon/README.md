Phosphor 아이콘 한 벌. 이름으로 고르고, 글자색을 따라 칠해지며, 세 굵기와 세 크기가 있다.

## 언제 쓰나

- 단추·메뉴·알림·빈 상태처럼 글자 옆에서 뜻을 거드는 작은 그림이 필요할 때 쓴다.
- 아이콘만으로 뜻이 갈릴 때는 글자를 같이 둔다. 글자 없는 단추는 아이콘 대신 단추에 이름을 준다.

### 쓰지 않을 때

- 바깥 링크 표시는 아이콘이 아니라 「↗」 글자를 쓴다.

## 마크업

```html
<i class="cherrie-icon" data-icon="trash"></i>
<i class="cherrie-icon cherrie-icon--lg" data-icon="bell" data-weight="fill"></i>
<i class="cherrie-icon" data-icon="warning-circle" aria-label="오류"></i>
```

`bundle.js`가 `<i>`를 `viewBox 0 0 256 256`, `fill="currentColor"`인 svg로 바꾼다. 원래 클래스는 svg에 그대로 남는다. 스크립트에서는 이렇게 만든다.

```js
const svg = Cherrie.icon("trash", { weight: "bold", label: "삭제", className: "cherrie-icon--sm" });
```

HTML 문자열에 `<i>`를 넣어도 된다. 문서에 들어온 뒤 자동으로 바뀐다.

## 굵기

- 기본은 `regular`다.
- 선택됨·켜짐을 아이콘으로 보일 때는 `data-weight="fill"`이다(현재 내비 항목 등).
- 16px 이하에서 선이 가늘어 보이면 `data-weight="bold"`로 올린다.

## 크기

`cherrie-icon`은 `icon-md`(20px)다. `cherrie-icon--sm`은 16px, `cherrie-icon--lg`는 24px이다. 단추·알림·메뉴 같은 컴포넌트는 안쪽 svg 크기를 스스로 정하니 따로 쓰지 않는다. 색은 `color`를 따르고, 흐린 색은 `cherrie-icon--muted`다.

## 접근성

- 장식이면 아무것도 쓰지 않는다. `aria-hidden="true"`가 자동으로 붙는다.
- 아이콘 자체가 뜻을 전하면 `aria-label`을 주면 `role="img"`가 된다.
- 글자 없는 단추의 이름은 아이콘이 아니라 단추의 `aria-label`로 준다.

## 묶음에 없는 아이콘

`data-icon`과 `Cherrie.icon()`은 Armatura 합본에 든 아이콘만 그린다. 든 이름은 기초 「아이콘」 쪽에 있다. 제품에 그 밖의 아이콘이 필요하면 phosphoricons.com에서 같은 2.x 계열의 SVG를 받아 `class="cherrie-icon"`을 붙여 그대로 넣는다. `viewBox="0 0 256 256"`과 `fill="currentColor"`는 지우지 않는다. 그래야 크기 클래스와 글자색을 따른다. 장식이면 `aria-hidden="true"`를 직접 단다.

## 새 아이콘 들이기

저장소에는 쓰는 아이콘만 `vendor/phosphor/`에 둔다. 이름은 phosphoricons.com 기준이다.

```sh
python3 scripts/build_icons.py add --from <@phosphor-icons/core 의 assets 폴더> trash caret-down
python3 scripts/build_bundle.py
```

`data-icon`에 쓴 이름이 vendor에 없으면 `build_bundle.py`가 빠진 이름을 알리며 실패한다.

## 다른 스택에서 쓰기

- React는 `@phosphor-icons/react`, Vue는 `@phosphor-icons/vue`를 쓴다.
- 프레임워크가 없으면 이 `bundle.js`나 `@phosphor-icons/web`을 쓴다.
- 버전은 이 저장소와 같은 2.x 계열로 맞춘다. 그래야 이름과 모양이 같다.

## 하지 말 것

- 이모지를 아이콘 대신 쓰지 않는다.
- 다른 아이콘 세트를 섞지 않는다. 선 굵기와 모서리가 어긋난다.
- 아이콘을 손으로 그리지 않는다. 없으면 Phosphor의 SVG를 가져다 쓴다(「묶음에 없는 아이콘」 절).

```html
<div class="cherrie-cluster cherrie-cluster--8">
  <button type="button" class="cherrie-btn cherrie-btn--secondary">🗑️ 삭제</button>
  <button type="button" class="cherrie-btn cherrie-btn--secondary">🔔 알림</button>
</div>
```

