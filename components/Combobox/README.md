검색되는 선택 상자. 입력 칸에 글자를 치면 목록이 걸러지고, 하나를 골라 폼 값으로 담는다.

## 언제 쓰나

- 고를 것이 열 개를 넘어 `Select`로는 찾기 어려울 때 쓴다(나라·도시·담당자).
- 서버에서 검색해야 하는 긴 목록도 같은 칸으로 쓴다(`data-async`).

### 쓰지 않을 때

- 열 개 이하라 찾을 필요가 없으면 `Select`를 쓴다(휴대폰에서는 바닥 시트로 열린다). 여러 개를 고르면 `MultiSelect`, 자유 입력이면 `TagInput`이다.

## 마크업

```html
<div class="cherrie-field">
  <label class="cherrie-field__label" for="country">나라</label>
  <div class="cherrie-combobox" data-cherrie="combobox" data-name="country">
    <div class="cherrie-combobox__control">
      <input class="cherrie-combobox__input" id="country" type="text" placeholder="나라 이름을 검색합니다">
    </div>
    <select class="cherrie-combobox__source" hidden>
      <option value="kr" selected>대한민국</option>
      <optgroup label="유럽"><option value="fr" data-meta="프랑스어">프랑스</option></optgroup>
    </select>
  </div>
</div>
```

- 옵션 원천은 `option`·`optgroup`이다. `data-icon`은 아이콘 이름, `data-meta`는 오른쪽 보조 글자, `disabled`는 꺼진 항목이다. 스크립트에서는 옵션 배열(`{ value, label, icon, meta, group, disabled }`)을 줘도 된다.
- 지우기·열기 단추와 숨은 `input`(폼 값)은 스크립트가 만든다. `data-name`(또는 칸의 `name`)이 폼 이름이 된다.

## 행동

- `data-async`: 거르지 않고 `cherrie-combobox:query`(`detail.q`)를 보낸다. 받은 쪽이 결과를 구해 `Cherrie.combobox.setOptions(el, options)`를 부르면 목록이 바뀐다. 그동안 목록에 스피너 행이 뜬다. 입력 뒤 150ms(`data-debounce`)를 기다린다.
- `data-creatable`: 일치하는 항목이 없으면 「“검색어” 새로 만들기」 행이 붙는다. `cherrie-combobox:create`(취소 가능)를 거쳐 새 항목이 선택된다.
- 선택하면 `cherrie-combobox:select`(`detail.value·label·option·created`)가 나가고, 숨은 칸에서 `change`가 난다.
- 명령형: `setOptions`·`setLoading`·`setValue(el, value, label)`·`getValue`·`open`·`close`·`clear`.
- 키보드: ↓·↑ 열고 옮김, Enter 고름, Esc 닫음(한 번 더 누르면 친 글자를 되돌림), Home·End는 목록이 열려 활성 항목이 있을 때 처음·끝으로(그 밖에는 글자 칸 커서). 활성 항목은 `aria-activedescendant`로 알린다. 포커스는 늘 입력 칸에 있다.
- 칸을 비우면 선택이 풀린다. 칸을 떠날 때 목록에서 고르지 않은 글자는 마지막 선택으로 되돌아간다.
- 검색은 포함 검색이다. 한글 초성 검색은 하지 않는다.
- **꺼짐과 읽기 전용은 뜻이 다르다(2026-12-06).** `disabled`는 「지금은 고를 수 없음」(다른 설정에 묶였을 때, 예: 거래를 나누면 분류는 나눈 줄에서 정한다)이다. 값은 `text-3`으로 읽히고 자리 표시는 `text-disabled`로 더 옅으며, ▾는 흐리게 남는다. 이유는 도움말에 쓴다. `readonly`는 「값이 정해져 바꿀 수 없음」(권한·확정된 기록)이다. 글자는 `text-2`이고 ▾ 대신 자물쇠가 보인다: 컨트롤 안에 `<i class="cherrie-icon cherrie-combobox__lock" data-icon="lock-simple" aria-hidden="true"></i>`를 두면 읽기 전용일 때만 나타난다.

## 움직임

목록은 `Menu`와 같다. 열림 `duration-fast`·`scale-medium`→1, 닫힘 `duration-quick`·1→`scale-tiny`, 곡선 `ease-smooth-out`. 열기 화살표는 `duration-quick`으로 돈다.

## 소비자가 주는 것

- 이름표(`label`)와 `id`. 도움말·오류는 `aria-describedby`로 잇는다.
- 옵션 목록, 비동기면 `query` 처리와 `setOptions` 호출. 늦게 온 옛 답은 소비자가 `q`를 비교해 버린다.
- 오류는 입력 칸에 `aria-invalid="true"`, 꺼짐은 `disabled`, 읽기 전용은 `readonly`.
- 「결과 없음」 문구가 다르면 `data-empty`, 로딩 문구는 `data-loading-text`.

## 해야 할 것

- 항목 이름은 고르는 사람이 아는 말로 쓴다. 보조 글자는 짧게 둔다.
- 목록에 없는 값을 받으려면 `data-creatable`을 켜고 새 항목의 저장은 소비자가 맡는다.

```html
<div class="cherrie-combobox" data-cherrie="combobox" data-name="country">
  <div class="cherrie-combobox__control">
    <input class="cherrie-combobox__input" type="text" aria-label="나라" placeholder="나라 이름을 검색합니다">
  </div>
  <select class="cherrie-combobox__source" hidden>
    <option value="kr" selected>대한민국</option>
    <option value="fr" data-meta="프랑스어">프랑스</option>
    <option value="de" data-meta="독일어">독일</option>
  </select>
</div>
```

## 하지 말 것

- 열 개 이하의 고정 목록에 쓰지 않는다. `Select`가 더 빠르다.
- 입력 칸 대신 `div`로 흉내 내지 않는다. 낭독기가 `combobox`로 읽을 수 있어야 한다.
- 비동기에서 로딩 중에 옛 목록을 계속 보이지 않는다. 스피너 행으로 바꾼다.

```html
<div class="cherrie-field">
  <label class="cherrie-field__label" for="dd-f4">성별</label>
  <input class="cherrie-input" id="dd-f4" type="text" placeholder="검색해서 고르세요">
</div>
```

## 좁은 폭·손가락 화면

- 손가락 화면(`pointer: coarse`)에서 기본 칸은 44px(밀도 역할 `control-h`), `--sm` 칸은 36px(`control-sm`)이다. 입력 글자는 16px 이상이라 iOS 가 포커스 때 화면을 확대하지 않는다(00-base.css).
- 테두리는 `control-border`다. 옅은 회색이라 바탕과 3:1 이 되지 않는다. 칸 경계는 칸 바탕(`surface`)과 이름표가 함께 알린다(`docs/foundations/color.md` 「색 — 두 층」). 마우스를 올렸을 때 진해지는 테두리(`border-hover`)는 마우스가 있는 화면에만 생긴다.
- 390px 화면에서 목록은 칸 아래로 펼쳐지고, 자리가 모자라면 위로 뒤집힌다. 고른 항목은 고대비 모드에서 `SelectedItem` 윤곽이다.
- 고대비 모드(`forced-colors: active`)에서는 포커스 윤곽을 시스템 강조색(`Highlight`)으로 그린다.
