편집기 같은 화면의 도구 막대. 화살표 키로 옮기고, 넘치면 뒤쪽 묶음이 「더보기」 메뉴로 접힌다.

## 언제 쓰나

- 서식·정렬·삽입처럼 단추가 여럿 모인 줄: 글 편집기, 표 위의 도구 줄.

### 쓰지 않을 때

- 단추 둘셋이면 `cherrie-btn-group`이면 된다. 도구 막대는 Tab 정지점을 하나로 줄여 주는 값어치가 있을 때 쓴다.
- 화면 전체의 이동은 `SidebarNav`·`Tabs`가 맡는다.

## 마크업

```html
<div class="cherrie-toolbar" data-cherrie="toolbar" role="toolbar" aria-label="글 서식">
  <div class="cherrie-toolbar__items" data-cherrie-part="strip">
    <div class="cherrie-toolbar__group" data-cherrie-part="group">
      <button type="button" class="cherrie-toggle-button cherrie-toggle-button--sm cherrie-toggle-button--icon" data-cherrie="toggle-button" aria-pressed="false" aria-label="굵게">…</button>
    </div>
    <hr class="cherrie-toolbar__sep" role="separator" aria-orientation="vertical">
    <div class="cherrie-toolbar__group" data-cherrie-part="group">
      <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--sm cherrie-btn--icon" aria-label="링크">…</button>
    </div>
  </div>
</div>
```

- 묶음 사이는 세로선(`cherrie-toolbar__sep`, 1px `border`)이다. 묶음 안에 `ToggleButton`·`ToggleGroup`·아이콘 도구 단추(`cherrie-btn--ghost`)를 넣는다. 아이콘 도구 단추는 `text-2`이고 마우스를 올리면 `text`가 된다.
- 세로 막대는 `aria-orientation="vertical"`을 단다.

## 행동

- roving tabindex: 막대 전체에서 Tab 정지점은 하나다. 좌우 화살표(세로면 위아래)·Home·End로 옮기고 끝에서 처음으로 돈다.
- 넘침: `ResizeObserver`가 폭을 재서, 모자라면 뒤쪽 묶음부터 숨기고 막대 끝에 「더보기」 `Menu`를 띄운다. 접힌 단추는 `aria-label`·`title`·`data-label` 순으로 이름을 읽어 메뉴 항목이 된다. 켜짐이 있는 단추는 체크 표시가 붙은 항목이다.
- 첫 묶음은 접히지 않는다.
- 단추를 더하거나 뺀 뒤에는 `Cherrie.get(뿌리).update()`로 다시 잰다.

## 움직임

- 막대 자체는 움직이지 않는다. 더보기 메뉴는 `Menu`의 움직임(`duration-fast`, `scale-medium`)을 따른다.

## 소비자가 주는 것

- 막대 이름(`aria-label`)과 단추마다 이름.
- 묶음을 나누는 방식. 자주 쓰는 묶음을 앞에 둔다. 뒤쪽이 먼저 접힌다.
- 각 단추가 하는 일.

## 해야 할 것

- 글자 없는 단추에는 `aria-label`을 달고 `Tooltip`으로 이름을 보인다.
- 켜지는 단추는 `aria-pressed`, 하나만 고르는 묶음은 `ToggleGroup`의 `single`로 쓴다.

```html
<div class="cherrie-toolbar" role="toolbar" aria-label="글 서식">
  <div class="cherrie-toolbar__items" data-cherrie-part="strip">
    <div class="cherrie-toolbar__group" data-cherrie-part="group">
      <span class="cherrie-tooltip-anchor"><button type="button" class="cherrie-toggle-button cherrie-toggle-button--sm cherrie-toggle-button--icon" data-cherrie="toggle-button" aria-pressed="false" aria-label="굵게"><i class="cherrie-icon" data-icon="text-b"></i></button><span class="cherrie-tooltip" data-side="bottom" role="tooltip">굵게</span></span>
      <button type="button" class="cherrie-toggle-button cherrie-toggle-button--sm cherrie-toggle-button--icon" data-cherrie="toggle-button" aria-pressed="false" aria-label="기울임"><i class="cherrie-icon" data-icon="text-italic"></i></button>
    </div>
  </div>
</div>
```

## 하지 말 것

- 막대 안에 입력 칸을 넣지 않는다. 방향키가 입력과 겹친다.
- 막대 안에서 단추마다 `tabindex`를 직접 건드리지 않는다. 막대가 맡는다.
- 접힘을 피하려고 단추의 이름(`aria-label`)을 지우지 않는다. 접힌 항목의 이름으로 쓰인다.

```html
<div class="cherrie-toolbar" role="toolbar" aria-label="글 서식">
  <div class="cherrie-toolbar__items" data-cherrie-part="strip">
    <div class="cherrie-toolbar__group" data-cherrie-part="group">
      <button type="button" class="cherrie-toggle-button cherrie-toggle-button--sm cherrie-toggle-button--icon" data-cherrie="toggle-button" aria-pressed="false" aria-label="굵게"><i class="cherrie-icon" data-icon="text-b"></i></button>
      <input class="cherrie-input cherrie-input--sm" type="text" aria-label="글꼴 크기" value="15" style="inline-size: 56px">
    </div>
  </div>
</div>
```

