단추 옆에 뜨는 작은 상자이며, 필터 설정이나 짧은 설명을 담는다.

## 언제 쓰나

- 화면을 벗어나지 않고 짧은 설정을 고치거나 설명을 읽게 할 때 쓴다: 필터, 용어 설명.

### 쓰지 않을 때

- 이름만 알리면 `Tooltip`, 동작 목록이면 `Menu`다. 결정을 강제하면 `Dialog`다.

## 마크업

```html
<div class="cherrie-popover-anchor">
  <button class="cherrie-btn cherrie-btn--secondary" data-cherrie="popover" aria-controls="p1">필터</button>
  <div class="cherrie-popover" id="p1" aria-labelledby="p1-t" popover>
    <h2 class="cherrie-popover__title" id="p1-t">필터 설정</h2>
    <div class="cherrie-popover__body">…</div>
    <div class="cherrie-popover__foot">
      <button class="cherrie-btn cherrie-btn--primary cherrie-btn--sm" data-cherrie-close>적용</button>
    </div>
  </div>
</div>
```

- 상자는 `popover` 속성으로 최상위 층(top layer)에 뜨고, CSS anchor positioning으로 트리거에 붙는다. 부모의 `overflow`·`z-index`에 잘리거나 가려지지 않고, 스크롤해도 트리거를 따라간다.
- 위치: 기본은 트리거 아래·시작 끝. `--top`(위), `--end`(끝에 맞춤)로 바꾸며 함께 쓸 수 있다. 자리가 모자라면 CSS가 반대쪽으로 뒤집는다(`position-try-fallbacks`). 640px 미만 화면에서는 상자가 좌우 16px 쪽 여백선 안에 들어온다. 시작 맞춤은 왼쪽 여백선, `--end`는 오른쪽 여백선에 서고, 폭은 화면 − 32px를 넘지 않는다. `--top`과 `--end`를 함께 단 상자도 같다. 이 규칙은 Popover 상자에만 걸린다. 같은 `cherrie-popover` 클래스를 다는 DateInput·DateRangeInput·TimeInput의 펼침 상자(`cherrie-*__pop`)는 좁은 폭에서도 입력 칸 바로 아래에 붙는다.
- 부분: `__title`, `__body`, `__foot`.

## 행동

- 트리거는 `data-cherrie="popover"`와 `aria-controls`. 스크립트가 트리거에 `popovertarget`을, 상자에 `role="dialog"`를 단다. 열고 닫기는 브라우저가 한다.
- 키보드(Enter·Space)로 열면 상자 안 첫 조작 요소로, 포인터나 `Cherrie.get(트리거).open()`으로 열면 상자 자체(`tabindex=-1`, 윤곽 없음)로 포커스가 간다. 그래서 포인터로 연 목록의 첫 행에 초점 링이 서지 않고, Tab 한 번이면 첫 요소로 간다. 닫으면 트리거로 돌아온다. Esc·바깥 누르기는 브라우저(light dismiss)가, `data-cherrie-close`는 스크립트가 닫는다.
- 포커스를 가두지 않는다. 뒤 화면은 그대로 쓸 수 있다.
- 명령형: `Cherrie.get(트리거).open()`, `Cherrie.get(트리거).close()`. 뿌리는 `data-cherrie="popover"`를 단 트리거다.

## 움직임

- 열림 `duration-fast`, `scale-medium`→1, 투명도, 기준점은 붙은 쪽(위쪽 또는 아래쪽). `ease-smooth-out`. CSS `@starting-style`로 그린다.
- 닫힘 `duration-quick`, 1→`scale-tiny`. `display`를 `allow-discrete`로 넘겨 닫히는 동안에도 보인다.

## 소비자가 주는 것

- 제목, 본문, 발의 단추 글자. 적용한 값은 제품이 읽어 화면에 반영한다.

## 해야 할 것

- 값을 바꾸는 상자는 「적용」처럼 동작 이름을 단추에 쓴다.
- 폭 320px 안에서 끝나는 내용만 담는다.

```html
<div class="cherrie-popover" role="dialog" aria-label="필터 설정" style="inline-size: min(100%, 280px)">
  <h2 class="cherrie-popover__title">필터 설정</h2>
  <div class="cherrie-popover__body"><label class="cherrie-check"><input type="checkbox" checked><span class="cherrie-check__box"><svg class="cherrie-check__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg></span><span>완료한 항목 숨기기</span></label></div>
  <div class="cherrie-popover__foot"><button type="button" class="cherrie-btn cherrie-btn--primary cherrie-btn--sm">적용</button></div>
</div>
```

## 하지 말 것

- 꼭 읽어야 하는 경고를 팝오버에만 두지 않는다. `Alert`를 쓴다.
- 팝오버 안에 긴 폼이나 여러 단계를 넣지 않는다.
- 팝오버 위에 팝오버를 겹치지 않는다.

```html
<div class="cherrie-popover" role="dialog" aria-label="결제 안내" style="inline-size: min(100%, 280px)">
  <h2 class="cherrie-popover__title">결제 안내</h2>
  <div class="cherrie-popover__body">카드가 만료되어 내일 결제가 실패합니다.</div>
</div>
```

