목록·표 위의 도구 한 줄이다. 찾기·거르기·정렬과 동작을 성격별로 묶고, 묶음 사이를 간격으로 갈라 「무엇을 보고 있나」와 「무엇을 할 수 있나」가 섞이지 않게 한다.

## 언제 쓰나

- 표·목록·카드 묶음 위에서 검색, 필터 칩, 정렬, 내보내기 같은 동작을 한 줄에 둘 때.

### 쓰지 않을 때

- 글 서식처럼 아이콘 단추가 이어지는 편집 도구는 `Toolbar`다.

## 마크업

```html
<div class="cherrie-section__header">
  <h3 class="cherrie-section__title">열린 할 일 <span class="cherrie-section__count">83</span></h3>
</div>
<div class="cherrie-filter-bar" role="group" aria-label="할 일 도구" data-cherrie="filter-bar">
  <div class="cherrie-input-wrap cherrie-filter-bar__search"><i class="cherrie-icon" data-icon="magnifying-glass"></i><input class="cherrie-input cherrie-input--sm" type="search" aria-label="할 일 찾기"></div>
  <div class="cherrie-tag-group cherrie-filter-bar__group" role="group" aria-label="상태" data-narrow="sheet">
    <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="true" data-default>전체 <span class="cherrie-tag__n">83</span></button>
    <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="false">막힘 <span class="cherrie-tag__n">29</span></button>
  </div>
  <div class="cherrie-filter-bar__actions">
    <button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm"><i class="cherrie-icon" data-icon="export"></i><span class="cherrie-filter-bar__action-label">내보내기</span></button>
  </div>
</div>
```

- 묶음은 셋이다: 찾기(`__search`), 거르기·정렬(`__group`, 칩끼리 4px), 동작(`__actions`). 묶음 사이는 16px다.
- 동작 묶음은 `margin-left: auto`로 오른쪽 끝에 붙는다. 거르기 칩과 같은 줄에 있어도 맥락이 다르다는 것을 자리로 말한다.
- 정렬처럼 이름이 필요한 묶음은 앞에 `cherrie-filter-bar__label`(「정렬」)을 둔다. 거르기와 정렬 사이를 더 갈라야 하면 `<hr class="cherrie-filter-bar__sep">`(세로 1px)을 둔다.
- 절 제목과 한 줄에 둘 때는 제목 바로 뒤에 둔다. 제목과 24px 떨어진다.
- 한 줄 안의 컨트롤은 높이와 글자가 같다. 바가 줄 안의 `cherrie-input`·`cherrie-select`·`cherrie-btn`·`cherrie-segmented`·칩·복합 입력 칸(MultiSelect 등)을 `control-sm`(32px) 높이와 `body-sm`(13px) 글자로 맞추므로 `--sm` 수식어를 빠뜨려도 섞이지 않는다.
- 손가락 화면(`pointer: coarse`)과 640px 미만 화면에서는 바가 `control-sm`을 44px로 올려 줄 안의 모든 컨트롤이 44px다. 「필터 N」 단추·검색 칸·정렬 칸·분할 선택·아이콘 단추가 한 높이로 선다. 「필터」 시트(`cherrie-filter-bar__sheet`)로 옮겨 간 칩과 입력 칸도 바 밖이지만 같은 44px다.
- 테두리는 모두 `control-border` 하나다(입력 칸·선택 상자·보조 단추·칩·+N).

## 주의 띠

```html
<div class="cherrie-attention" role="status">
  <span class="cherrie-attention__count">분류 대기 <b>7</b></span>
  <p class="cherrie-attention__text">과제가 정해지지 않은 할 일이 있다. 영역 담당이 과제를 고른다.</p>
  <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="false">분류 대기만 보기</button>
</div>
```

- 목록 위, FilterBar 아래에 둔다. 위아래 선으로 목록과 가른다. 건수가 0이면 그리지 않는다.
- 칩을 누르면 그것만 보이고 글자가 「분류 대기만 보는 중」으로 바뀐다.

## 소비자가 주는 것

- 묶음 이름(`aria-label`). 칩 안의 건수는 화면 코드가 센 값이다(`cherrie-tag__n`).
- 동작은 많아야 둘이다. 더 많으면 `Menu`로 접는다.

## 해야 할 것

- 거르기 칩은 고르지 않은 상태가 조용하다(글자 400·`text-2`). 동작 단추(글자 500·`text`)와 나란히 있어도 선택지와 동작이 갈린다.
- 줄이 좁아지면 줄바꿈한다. 동작 묶음은 줄이 바뀌어도 오른쪽 끝에 남는다.

```html
<div class="cherrie-filter-bar" role="group" aria-label="할 일 도구">
  <div class="cherrie-tag-group cherrie-filter-bar__group" role="group" aria-label="상태">
    <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="true">전체 <span class="cherrie-tag__n">83</span></button>
    <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="false">막힘 <span class="cherrie-tag__n">29</span></button>
  </div>
  <div class="cherrie-filter-bar__actions">
    <button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm">내보내기</button>
  </div>
</div>
```

## 하지 말 것

- 주 단추(검정)를 이 줄에 두지 않는다. 화면의 주 동작은 화면 머리(`cherrie-heading-row__actions`)에 둔다.
- 동작 단추를 거르기 칩 바로 옆에 같은 간격으로 붙이지 않는다. 칩 하나처럼 읽힌다.

```html
<div class="cherrie-filter-bar" role="group" aria-label="할 일 도구">
  <div class="cherrie-tag-group cherrie-filter-bar__group" role="group" aria-label="상태">
    <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="true">전체 <span class="cherrie-tag__n">83</span></button>
    <button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="false">막힘 <span class="cherrie-tag__n">29</span></button>
  </div>
  <div class="cherrie-filter-bar__actions">
    <button type="button" class="cherrie-btn cherrie-btn--primary cherrie-btn--sm">새 할 일</button>
  </div>
</div>
```

## 칩이 많은 묶음

칩이 한 줄에 들지 않을 만큼 많으면(주문 상태 14개) 묶음 안에 `OverflowList`를 넣는다. 넓은 폭에서는 검색 칸 옆 남은 폭에 드는 칩만 보이고, 나머지는 +N 단추 뒤 펼친 상자에 접힌다. 칩이 두 줄로 늘어 목록이 아래로 밀리지 않는다.

```html
<div class="cherrie-tag-group cherrie-filter-bar__group" role="group" aria-label="상태" data-narrow="sheet">
  <div class="cherrie-overflow" data-cherrie="overflow-list">
    <div class="cherrie-overflow__track" data-cherrie-part="track">
      <span class="cherrie-overflow__item" data-cherrie-part="item"><button type="button" class="cherrie-tag cherrie-tag--filter" aria-pressed="false">입금 대기</button></span>
      …
      <button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm cherrie-overflow__more" data-cherrie-part="more" hidden>더 보기</button>
    </div>
    <div class="cherrie-popover cherrie-overflow__panel" data-cherrie-part="panel" popover><div class="cherrie-overflow__panel-list" data-cherrie-part="list"></div></div>
  </div>
</div>
```

- 자주 쓰는 묶음(전체·처리 필요·진행 중처럼 칩 여럿을 한 번에 고르는 것)은 칩 줄 밖의 `SegmentedControl`이나 탭에 둔다. 접히는 것은 개별 칩뿐이어야 자주 쓰는 거르기가 +N 뒤에 숨지 않는다.
- 바가 `OverflowList`를 담은 묶음의 기본 폭을 160px로 잡는다. 칩 전체 폭을 기본 폭으로 두면 묶음이 통째로 다음 줄로 내려간다.
- 고른 칩이 +N 뒤에 있으면 +N이 고른 칩과 같은 모양(`accent-soft` 바탕, `accent` 테두리)이 된다. 줄만 봐도 거르기가 걸려 있다는 것을 안다.
- 칩 처리는 묶음에 위임한다. 펼친 상자도 묶음 안에 있어 상자 안 칩의 클릭이 묶음까지 올라온다.
- 칩을 갈아 끼우면 `Cherrie.get(루트).refresh()`를 부른다(루트는 `data-cherrie="overflow-list"`가 달린 요소).
- 640px 미만의 「필터 N」 시트 안에서는 바가 `OverflowList`를 풀어 칩을 모두 줄바꿈해 펼치고 +N을 숨긴다(CSS `display: contents`).

## 좁은 폭

바 자신의 폭이 640px보다 좁으면(컨테이너 쿼리 `cherrie-filter-bar`) 거르기 묶음을 「필터 N」 단추 뒤 BottomSheet로 접는다. 390px 휴대폰(본문 358px)에서는 첫 줄에 [검색 칸][필터 N][동작 아이콘]만 남는다. 칩 14개가 네 줄을 차지하던 목록 위 공간이 한 줄(32px)로 줄어든다.

| 요소 | 640px 미만에서 |
| --- | --- |
| `__search` | 남은 폭을 다 쓴다(`flex: 1 1 auto`). 입력 글자는 `type-body`(16px)라 초점이 가도 휴대폰 화면이 확대되지 않는다 |
| `__group[data-narrow="sheet"]` | 숨는다. 「필터 N」 단추를 누르면 시트 본문으로 옮겨 간다 |
| `data-narrow`가 없는 `__group` | 그대로 남아 검색 칸·「필터 N」·동작 뒤에 이어진다. 검색 칸이 있으면 검색 칸이 첫 줄을 채워 둘째 줄로 가고, 없으면 자리가 남는 한 첫 줄에 남는다(상점 상품 목록의 정렬) |
| `__sep` | 숨는다 |
| `__actions` | 첫 줄 끝에 남는다. 글자를 `__action-label`에 담은 단추는 아이콘만 보이는 정사각 단추가 되고, 글자는 화면 낭독용 이름으로 남는다 |
| `__sheet-toggle` | 평소 `display: none`. 접을 묶음이 있으면 스크립트가 검색 칸 뒤에 만든다. 거르기가 하나라도 걸려 있으면 `aria-pressed="true"`, 없으면 `"false"`다 |

「필터 N」 시트는 이렇게 움직인다(`data-cherrie="filter-bar"`).

1. 단추를 누르면 `data-narrow="sheet"` 묶음 노드를 시트 본문으로 옮기고 시트를 연다. 시트는 `data-sheet`에 적은 id의 `cherrie-bottom-sheet`다. 없으면 스크립트가 `cherrie-bottom-sheet--adaptive`로 만들어 `body`에 붙인다.
2. 시트 본문에서 묶음은 세로로 쌓이고, `__label`(없으면 묶음의 `aria-label`)이 칩 위 제목 줄이 된다.
3. 바닥의 「초기화」(`data-filter-reset`)는 칩을 눌러서 기본값으로 되돌린다. 기본 칩은 `data-default`를 단 칩이고, 선택 상자는 처음 고른 값, 체크 칸은 처음 상태, 슬라이더는 `value` 속성 값이 기본값이다. 슬라이더를 되돌리면 `input`과 `change`가 차례로 난다. `MultiSelect`는 모두 지우고 `cherrie-multi-select:change`가 난다.
4. 「결과 보기」나 닫기로 시트가 닫히면 묶음을 원래 자리로 되돌린다.

- N은 기본값과 다른 거르기 수다: `aria-pressed="true"`이면서 `data-default`가 아닌 칩, 처음 값과 다른 `select`, 처음과 달리 체크된 체크 칸·라디오, `value` 속성과 지금 값이 다른 슬라이더(`input[type="range"]`), 하나라도 고른 `MultiSelect`. 0이면 「필터」로만 적는다. 주소 질의로 거르기를 되살리는 화면은 거르지 않는 값을 속성(`value`·`checked`·`selected`)으로 그리고, 지금 값은 속성 대신 속성값(property)으로 넣는다. 그래야 N이 되살린 거르기도 센다.
- 노드를 옮기므로 묶음 안 요소에 직접 붙인 이벤트와 상태가 남는다. 바 바깥 조상에 위임한 클릭 처리는 시트 안에서 받지 못한다. 칩 처리는 묶음이나 칩에 붙인다.
- 바가 다시 640px 이상이 되어도 열린 시트는 닫힐 때까지 묶음을 품는다. 닫히면 제자리로 돌아간다.
- 헤드리스 판(바닐라 `data-cherrie="filter-bar"`, React·Vue `<FilterBar>`)도 같게 움직인다. 「초기화」는 두 박자다. 첫 박자에 눌린 칩을 기억해 두고 기본 칩을 누르고, 조작부를 처음 값으로 되돌리고, `MultiSelect`를 지운다(꺼지거나 읽기 전용인 상자도 지우고 초점은 옮기지 않는다). 둘째 박자는 기억한 칩 가운데 칩 처리가 그린 뒤에도 눌린 것만 누른다. 그 사이 사용자가 누른 칩은 그대로 둔다. 체크 칸·라디오는 click 으로 되돌려 `click`·`input`·`change`가 난다(옛 스크립트는 `change`만). 접을 묶음은 누를 때마다 다시 찾으므로 붙은 뒤 더한 묶음도 접힌다. 「필터 N」 단추와 만든 시트에는 `data-cherrie-part`가 붙는다. 시트의 여닫기·끌기·높이 단계는 바닥 시트 부품이 맡고, 「필터」 단추는 묶음을 옮긴 뒤에 시트를 연다.
- `data-sheet`로 시트를 직접 두면 본문에 `data-cherrie-part="body"`를 단다. 헤드리스 판은 클래스로 찾지 않으므로 이 표지가 없으면 「필터」를 눌러도 시트를 열지 않고 개발자 도구에 알린다. 헤드리스 판은 시트에 `data-filter-bar-sheet`를 달고, 시트 모양 CSS 는 클래스와 이 표지 둘 다에 걸린다. 「초기화」는 `data-filter-reset` 단추다. 「필터」 단추를 직접 두면 `data-cherrie-part="toggle"`을 단다. 시트가 열린 채 바가 문서에서 빠지면 시트도 닫힌다.
- React·Vue에서 만든 시트는 문서 body 로 포털한다. `FilterBar.Group`은 자리를 차지하지 않는 그릇(`data-cherrie-holder`)에 그려지고, 시트로 옮길 때는 그 그릇이 옮겨 간다. 그래서 시트가 열린 채 앱이 묶음을 넣고 빼도 되고, 옮겨 간 묶음 안 칸 값과 `onClick`이 그대로다. Vue 에서 묶음을 조건부로 그리면 `key`를 준다. 제어 조작부(`value`·`checked` + `onChange`)도 세고, 「초기화」는 `onChange`를 칸마다 한 번 불러 앱 상태까지 되돌린다. 기준은 붙을 때 본 값이다.
- 서버 그리기(SSR)에서는 묶음을 제자리에 그렸다가 수화가 끝나면 그릇으로 옮겨 다시 그린다. 그래서 수화가 끝나기 전에 사용자가 묶음 안 비제어 칸에 친 값이나 바꾼 체크 칸은 사라진다(제어 칸도 수화 전 입력은 앱 상태에 닿지 않아 같다). 수화 뒤 입력은 남는다.
- 390px 캡처에서 볼 것: 첫 줄 높이가 44px 하나인가, 동작 단추가 정사각인가, 「필터 2」처럼 수가 맞는가, 시트를 닫은 뒤 칩이 원래 순서로 돌아왔는가.
