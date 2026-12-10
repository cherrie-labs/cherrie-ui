제목·설명·앞 표시·뒤 동작을 한 행으로 묶는 목록이다. 알림이나 검색 결과처럼 같은 형태의 항목을 훑을 때 쓴다.

## 언제 쓰나

- 각 항목에 제목과 짧은 설명이 있고 열을 맞춰 비교할 필요가 없을 때 쓴다. 묶음 제목은 `cherrie-list__heading`으로 표시한다.

### 쓰지 않을 때

- 여러 열의 수치를 비교하려면 Table을 쓴다.

## 마크업

```html
<ul class="cherrie-list cherrie-list--card cherrie-list--divided">
  <li><a class="cherrie-list__row" href="/notice/42">
    <span class="cherrie-list__leading"><i class="cherrie-icon" data-icon="bell"></i></span>
    <span class="cherrie-list__body">
      <span class="cherrie-list__title">새 댓글이 등록됐습니다</span>
      <span class="cherrie-list__description">발송 일정 문서 · 댓글 2개</span>
    </span>
    <span class="cherrie-list__meta">3분 전</span>
  </a></li>
</ul>
<div class="cherrie-list" data-cherrie="list" role="listbox" aria-label="알림 분류">
  <div class="cherrie-list__row" role="option" aria-selected="true" data-value="all">전체</div>
  <div class="cherrie-list__row" role="option" aria-selected="false" data-value="mentions">언급</div>
</div>
```

`--divided`는 행 사이 선, `--card`는 바깥 테두리와 바탕이다. `__leading`에 Avatar를 넣을 수도 있다. 빈 목록은 `cherrie-empty cherrie-empty--compact`, 불러오는 중에는 `cherrie-skeleton`과 바깥의 `aria-busy="true"`를 재사용한다.
- 오른쪽 메타(`cherrie-list__meta`)는 한 덩어리다. 줄어들거나 줄을 바꾸지 않고(`flex: none`, `nowrap`, `tabular-nums`) 숫자·배지·「약 186,000원」이 통째로 보인다.
- 목록(`cherrie-list`가 컨테이너) 폭이 좁으면(아래 「좁은 폭」) 오른쪽 칸이 본문 아래 줄로 내려가 본문 시작선에 맞춘다. 동작(`__actions`)이 있는 행은 420px 미만, 짧은 메타(`__meta`)만 있는 행은 360px 미만에서 내려간다. 그래서 팝오버(약 380px) 안 알림 목록은 시간이 제목 첫 줄 옆에 남고, 390px 휴대폰의 본문 폭(약 358px)에서는 내려간다. 본문은 줄어들지 않는다.
- 설명이 있는 여러 줄 행에서는 메타와 아이콘 앞 표시가 제목 첫 줄 높이에 맞는다.
- 본문은 긴 낱말(이메일·주소)만 넘칠 때 꺾는다(`overflow-wrap: break-word`). 다 보이지 않아도 되는 제목·설명(전체가 누르면 열리는 화면에 있는 것)에만 한 줄 말줄임 `cherrie-list__title--truncate`·`cherrie-list__description--truncate`를 단다. 전체를 `title` 말풍선에만 두지 않는다. 행에서 읽어야 하는 설명은 줄이지 않고 꺾는다.
- 행 초점 링은 행 안쪽(`outline-offset: -2px`)에 그려 이웃 행·구분선에 가려지지 않는다.

## 행동

일반 목록의 링크와 단추는 기본 브라우저 동작을 따른다. `data-cherrie="list"`와 `role="listbox"`를 함께 쓰면 단일 선택을 연결한다. 위아래·Home·End는 포커스만 옮기고 Enter·Space·클릭은 선택한다. Tab으로는 현재 항목 하나만 방문한다. `data-value`는 소비자가 정한 값이다.

`Cherrie.list.select(rootOrId, value)`로 선택한다. `cherrie-list:select` 이벤트의 `detail`에는 `value`와 `option`이 있다. 처음부터 선택된 항목 또는 첫 항목이 Tab 진입점이다.

## 움직임

목록 자체에는 움직임이 없다. 로딩 자리의 맥박과 내용 전환은 기존 Skeleton의 규칙을 따른다. 포커스와 선택 바탕은 즉시 바뀐다.

## 소비자가 주는 것

제목·설명·시간·아이콘과 실제 링크 주소, 단추 동작을 준다. 선택 목록에는 보이는 제목과 연결한 `aria-labelledby` 또는 `aria-label`을 준다. 항목의 수와 로딩 상태도 소비자가 관리한다.

## 해야 할 것

선택된 행에는 `aria-selected="true"`를 쓴다. 행 안에 별도 동작이 있으면 일반 목록의 `div.cherrie-list__row` 안에 링크와 단추를 형제로 배치한다. 읽음 처리 결과처럼 바뀐 내용은 상태 영역으로 알린다.

## 하지 말 것

링크나 단추 안에 다른 단추를 넣지 않는다. `role="option"` 안에 조작 요소를 넣지 않는다. 일반 알림 목록에 선택 목적 없이 listbox 역할을 붙이지 않는다. 보조 설명이 길 때 한 줄 말줄임으로 정보를 숨기지 않는다.

## 좁은 폭

목록(`cherrie-list`)이 컨테이너다. 행 폭이 좁아지면 오른쪽 칸을 본문 아래 줄로 내린다. 390px 휴대폰의 목록 폭(약 358px)에서는 두 조건이 모두 걸린다.

| 오른쪽 칸 | 내려가는 목록 폭 | 390px에서 |
| --- | --- | --- |
| 동작(`__actions`)이 있는 행 | 420px 미만 | 시간·동작이 본문 아래 한 줄에 놓인다. 시간은 본문 시작선, 동작은 행 끝에 서고 두 칸의 세로 가운데가 같다. 메타 없이 동작만 있으면 동작이 본문 시작선에 서고, 첫 동작이 바탕 없는 아이콘 단추면 아이콘의 왼쪽 끝을 시작선에 맞춘다(`Button`의 `cherrie-flush-start`와 같은 값). 앞 칸(`__leading` 또는 행에 바로 둔 `cherrie-avatar`)은 왼쪽 열에 남는다 |
| 짧은 메타(`__meta`)만 있는 행 | 360px 미만 | 시간이 본문 아래 줄로 내려간다 |

- 행 위아래 여백은 밀도 역할 `pad-row-block`, 좌우는 `pad-box-inline`(768px 이상 20, 미만 16), 칸 사이는 `gap-item`이다. 한 줄 행의 높이 하한은 `row-h − 1`(`compact` 32 · `regular` 44 · `spacious` 54px)이다.
- 단추·스위치·체크 상자가 든 한 줄 행은 위아래 여백을 `(row-h − 1 − control-h-row) ÷ 2`로 줄여 글자 행과 같은 높이다. 행 안 단추는 `control-h-row`(28 · 32 · 32px)이고 `cherrie-btn--sm`을 적어도 같다. 설명이 있는 두 줄 행과, 좁아서 단추가 본문 아래 줄로 내려간 행은 `pad-row-block` 그대로다.
- 화면 폭 480px 미만에서는 행 좌우 여백이 12, 칸 사이가 8이다.
- 테두리 상자 밖의 구분선 목록(`cherrie-list--divided`)은 행 좌우 여백이 0이다. 행 글자가 절 제목·구분선과 같은 x에서 시작하고, 첫 행 위·끝 행 아래 여백도 빠진다. 쪽 본문뿐 아니라 서랍·대화상자·앱 틀 상세 칸 본문도 같다(그 틀의 안쪽 여백이 행 여백을 대신한다). 테두리 상자(`cherrie-list--card`·`cherrie-card`·`cherrie-popover`·`cherrie-menu`) 안에서만 행 여백 `pad-box-inline`이 남는다. 묶음 머리(`cherrie-list__heading`)도 같은 조건에서 좌우 여백이 0이다.
- 앞 칸(`__leading`) 폭은 목록 단위로 같다. 목록에 아바타가 있으면 가장 큰 아바타 지름(24·32·40·64)이, 없으면 `icon-md`(20)가 앞 칸 폭이다. 앞 표시는 칸 왼쪽에 붙어 행의 시작선이 하나다. 행에 바로 넣은 작은 아바타도 뒤에 빈 폭을 두어 앞 칸 폭을 채운다.
- 앞 칸이 모두 아이콘·아바타인 목록에서는 앞 표시 없는 행의 본문을 앞 칸 폭 + 칸 사이만큼 밀어, 모든 행의 제목이 한 x에서 시작한다. 좁은 폭에서 본문 아래 줄로 내려간 메타·동작도 같이 밀려 본문과 같은 x에 선다. 앞 칸에 번호 글자·사진·썸네일처럼 폭을 모르는 것이 있으면 밀지 않고, 앞 표시 없는 행은 앞 표시와 같은 x(행 시작선)에 선다.
- 좁은 폭에서 행이 두 칸 격자로 바뀔 때 행에 바로 넣은 아바타도 앞 칸처럼 첫 칸에 남는다. 위로 쌓이지 않는다.
- 쪽 검사 「절 안 시작선」(`tools/capture/audit.mjs`)이 상자 밖 목록의 행·묶음 머리·목록 안 빈 상태마다 첫 글자·앞 표시의 x가 목록 왼쪽 끝과 같은지(허용 0.5px) 잰다. 카드·카드 목록 안 목록까지 모든 목록에서 앞 표시 있는 행끼리 제목 x가 같은지, 앞 표시 없는 행의 본문이 그 제목 x나 앞 표시 x에 서는지, 아래 줄 메타·동작이 본문 x에 서는지도 잰다.
- 화면 폭 640px 미만에서 카드 목록(`cherrie-list--card`)은 바깥 상자를 버리고 화면 끝까지 붙는다. 쪽 여백(`--cherrie-page-gutter`)만큼 음수 여백을 쓰고, 좌우 테두리·모서리·안쪽 여백을 없애고 위·아래 선만 `border-subtle`로 남긴다. 바탕은 페이지 바탕(`bg`)이다. 행 좌우 여백이 `--cherrie-page-gutter`와 같아져 행 글자가 쪽 제목과 같은 선(16px)에서 시작한다. 카드(`cherrie-card`)·대화상자·서랍·바닥 시트·팝오버·앱 틀 상세 안, 그리고 `data-bleed="off"`를 단 요소 안에서는 상자 그대로다.
- 눌리는 행(`a`·`button`·`role="option"`)은 포인터를 올리면(`hover: hover` 화면만) `surface-hover`, 누르는 동안 `surface-pressed`다.
- 390px 캡처에서 볼 것: 본문이 한 글자씩 꺾이지 않는가, 내려간 시간·동작이 본문 시작선에 맞는가.

## 선

- 구분선(`cherrie-list--divided`)은 묶음 안의 선이라 `border-subtle`이다. 카드 목록의 바깥 테두리(`border`)보다 한 단계 옅다.
- 구분선 카드 목록(`cherrie-list--card cherrie-list--divided`)은 안쪽 여백 0에 `overflow: hidden`이다. 행이 상자 끝까지 닿아 선이 가장자리에서 끊기지 않는다. 구분선 없는 카드 목록은 안쪽 여백 4px 그대로이고, 행 좌우 여백을 그만큼 덜어(`pad-box-inline` − 4) 행 글자가 카드 글자와 같은 x에서 시작한다.
