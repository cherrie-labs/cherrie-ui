내용이 비었거나 불러오지 못했을 때 이유와 첫 동작을 보이는 상자다.

## 언제 쓰나

- 목록·검색 결과·화면이 비어 있을 때, 무엇이 비었는지와 다음에 할 일을 알린다.
- 불러오기에 실패해 내용을 보일 수 없을 때 `cherrie-empty--danger`로 알린다.

### 쓰지 않을 때

- 불러오는 중에는 쓰지 않는다. 그때는 `Skeleton`이다. Skeleton은 곧 채워질 자리를 보이고, EmptyState는 채워질 것이 없다고 말한다.

## 마크업

```html
<section class="cherrie-empty">
  <div class="cherrie-empty__mark"><i class="cherrie-icon" data-icon="tray"></i></div>
  <h3 class="cherrie-empty__title">아직 프로젝트가 없습니다</h3>
  <p class="cherrie-empty__text">프로젝트를 만들면 작업과 파일을 한곳에 모아 볼 수 있습니다.</p>
  <div class="cherrie-empty__actions"><button class="cherrie-btn cherrie-btn--primary">새 프로젝트</button></div>
</section>
```

- 변형: 기본, `cherrie-empty--danger`(마크가 `danger` 색), `cherrie-empty--compact`(카드나 패널 안에 들어가는 가로 배치).
- `cherrie-empty--compact`는 상자가 아니라 놓인 자리의 글 덩어리라 안쪽 여백이 0이다. 아이콘이 절 제목·카드 글자·표 칸 글자와 같은 x에서 시작하고, 위아래 간격은 놓인 절·카드의 간격 하나다. 목록 안(`cherrie-list`)에서는 행과 같은 위아래 여백(`pad-row-block`), 안쪽 여백 없는 테두리 상자(`cherrie-list--card`·`cherrie-menu`) 안에서는 좌우 `pad-box-inline`을 둔다. 쪽 검사 「절 안 시작선」이 아이콘 x를 잰다.
- 부분: `__mark`, `__title`, `__text`, `__actions`.
- `cherrie-empty--compact`의 동작 줄(`cherrie-empty__actions`)은 표 안이 아니어도 아이콘 오른쪽(두 번째 열)에서 왼쪽 정렬로 시작한다.
- 그림 자리: 제품의 캐릭터·일러스트를 아이콘 대신 넣으려면 `cherrie-empty__mark--art` 안에 `<img alt="">`를 둔다(48px, compact는 24px). 원 바탕이 빠진다. 그림은 장식이라 뜻은 제목이 말한다. 상태마다 그림을 하나씩 정해 겹치지 않게 쓴다(예: 비었음·오류·불러오는 중).
- 자리 모양을 모르는 곳의 불러오는 중에만 `cherrie-empty__mark--wiggle`을 더해 그림이 제자리에서 흔들리게 한다. 자리 모양을 알면 `Skeleton`이다. 움직임 줄이기에서는 멈춘다.

## 소비자가 주는 것

- 제목: 무엇이 비었는지. 본문: 왜 비었고 어떻게 채우는지 한두 문장.
- 아이콘 하나(`icon-lg`, compact는 `icon-sm`). 장식이면 `aria-hidden="true"`.
- 동작 단추: 비었음은 주 단추 하나, 오류는 「다시 시도」 보조 단추. 동작 이름은 동사로 쓴다.
- 오류 상태에는 `role="alert"`를 달아 낭독기가 읽게 한다.

## 해야 할 것

- 첫 동작이 있으면 반드시 단추로 준다.
- 검색 결과가 없을 때는 검색어를 바꿔 보라고 알린다.
- 쪽 안의 빈 상태·오류는 목록·본문 자리에만 넣는다. 쪽 머리(쪽 제목·설명·주 동작)는 정상 화면과 같게 둔다(`patterns.md` 「빈·불러오는 중·오류 세 상태 고르기」). 쪽 제목은 화면 이름이고, 상태는 빈 상태 제목 하나가 말한다.

```html
<section class="cherrie-empty">
  <div class="cherrie-empty__mark"><i class="cherrie-icon" data-icon="tray"></i></div>
  <h3 class="cherrie-empty__title">아직 프로젝트가 없습니다</h3>
  <p class="cherrie-empty__text">프로젝트를 만들면 작업과 파일을 한곳에 모아 볼 수 있습니다.</p>
  <div class="cherrie-empty__actions"><button type="button" class="cherrie-btn cherrie-btn--primary">새 프로젝트</button></div>
</section>
```

## 하지 말 것

- 「데이터가 없습니다」처럼 이유도 다음 동작도 없는 문구로 끝내지 않는다.
- 빈 상태 제목과 같은 말을 쪽 제목·쪽 머리 설명·바로 위 절 제목에 되풀이하지 않는다(쪽 제목 「아직 올린 글이 없습니다」 + 빈 상태 「첫 글을 준비하고 있습니다」). 오류 상태라고 쪽 머리를 지우지도 않는다. 쪽 검사 「제목 되풀이」가 잰다.
- 오류를 비었음과 같은 모양으로 그리지 않는다. 오류는 `--cherrie-danger`와 다시 시도 동작을 쓴다.
- 일러스트나 이모지로 마크를 대신하지 않는다.
- 제목을 낫표(「」)로 시작하거나 낫표 뒤에 조사를 붙여 끝내지 않는다. 반각 낫표(`halt`)가 없는 글꼴과 브라우저에서는 `text-spacing-trim`이 듣지 않고, 가운데 정렬 제목이 반 칸 밀리거나 「」 뒤에 빈 칸이 생긴다. 사용자가 입력한 검색어는 제목 대신 본문에 넣는다.

```html
<section class="cherrie-empty">
  <div class="cherrie-empty__mark"><i class="cherrie-icon" data-icon="tray"></i></div>
  <h3 class="cherrie-empty__title">데이터가 없습니다</h3>
</section>
```

## 좁은 폭과 넘침

- 설명 폭은 글자 단위다. 가운데 정렬형은 최대 36em에 두 줄 길이가 비슷하게(`text-wrap: balance`), 왼쪽 정렬 작은 형(`--compact`)은 읽기 폭(`prose-max`)까지 넓게(`text-wrap: pretty`) 잡는다. 짧은 낱말 하나만 다음 줄로 넘어가지 않는다.
