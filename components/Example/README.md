부품 예시를 보이는 틀이다. 위 막대에서 테마(밝음·어두움)와 폭(기본·넓게·390)을 바꾸고, 예시의 코드를 펼치거나 복사한다.

## 언제 쓰나

- 문서에서 부품의 한 쓰임을 실제 마크업으로 보이고, 같은 예시를 어둡게·좁게 바꿔 볼 때 쓴다.
- 화면 하나 전체를 보일 때는 `data-src`로 그 화면의 미리보기 문서를 iframe으로 넣는다.

### 쓰지 않을 때

- 코드만 보일 때는 `CodeBlock`이다. 예시 없이 규칙을 견줄 때는 `DoDont`다.

## 마크업

```html
<figure class="cherrie-example" data-cherrie="example">
  <figcaption class="cherrie-example__bar"><p class="cherrie-example__title">확인 대화상자의 단추</p></figcaption>
  <div class="cherrie-example__stage">
    <div class="cherrie-example__canvas">
      <div class="cherrie-cluster cherrie-cluster--8">
        <button type="button" class="cherrie-btn cherrie-btn--secondary">취소</button>
        <button type="button" class="cherrie-btn cherrie-btn--danger">계정 삭제</button>
      </div>
    </div>
  </div>
</figure>

<!-- 다른 문서를 iframe 으로: 테마는 주소의 ?theme= 로 넘긴다 -->
<figure class="cherrie-example" data-cherrie="example" data-src="components/Button/preview.html" data-code="off">
  <figcaption class="cherrie-example__bar"><p class="cherrie-example__title">Button 미리보기</p></figcaption>
</figure>
```

- 막대 오른쪽의 조작은 스크립트가 만든다. 테마 분할 선택(밝음·어두움), 폭 분할 선택(기본·넓게·390), 「코드」 펼치기 단추, 코드 복사 단추(`CopyButton`) 순서다. 모두 `sm`(32px)이다. 코드를 펼치면 막대의 복사 단추는 숨고 `CodeBlock` 머리줄의 「복사」 단추 하나만 남는다.
- 무대(`__stage`)는 쪽 테마의 `bg-subtle` 바탕이다. 그 안 캔버스(`__canvas`)에 고른 테마의 `data-theme`이 걸려 `bg` 바탕과 그 테마의 토큰으로 칠해진다. 테마별 부품 규칙(어두운 테마의 중립 `Badge` 바탕, `Mermaid` 색)도 가장 가까운 `data-theme`을 따르므로, 어두운 쪽 안의 밝은 캔버스는 밝은 규칙으로 그려진다. 쪽에 `data-preset`이 걸려 있으면 캔버스에도 그 프리셋이 다시 걸린다. 무대와 캔버스가 갈려 어두운 예시도 쪽 안에서 경계가 보인다.
- 폭 「기본」은 놓인 상자 폭이다(값 `wide`, 속성 없음). 폭 390을 고르면 루트에 `data-width="390"`이 붙고 캔버스가 390px(무대가 더 좁으면 무대 폭)이 된다.
- 폭 「넓게」를 고르면 루트에 `data-width="full"`이 붙는다. 옆 칸(목차)이 있는 읽는 쪽 틀(`cherrie-page[data-frame="read"]`) 안에서 쪽 틀이 옆 칸을 좁은 폭처럼 쪽 머리 아래 한 줄로 접는다(`Page`). 그리고 고른 예시만 놓인 칸에서 비워진 옆 칸 자리(`gap-aside` + 옆 칸 = 288px)만큼 오른쪽으로 더 편다. 문서 사이트(1440px, 왼쪽 탐색 240) 부품 상세에서 272~1120이 272~1408이 된다. 「기본」으로 돌리면 목차가 다시 옆에 선다.
- 본문 칸 폭은 그대로다. 그래서 같은 쪽의 다른 예시·표는 움직이지 않는다. 예시 묶음 같은 격자 안에서는 고른 예시가 한 줄을 다 차지해 옆 예시를 덮지 않는다. 전에 본문 칸을 넓혔을 때는 자동 열 격자(`cherrie-grid--auto`)의 열 수가 늘어, 1440px Button 상세 예시가 848 → 560으로 오히려 좁아지고 화면 위로 사라졌다.
- 폭을 바꾸면 목차가 접히거나 펴져 쪽 높이가 바뀐다. 스크립트는 누른 예시의 위 끝이 화면에서 같은 높이에 남도록 스크롤 상자(창 또는 앱 틀 본문)를 옮긴다.
- 예시가 목차 칸 위로 펴지지 않는다. 전에는 「넓게」 예시가 목차가 선 채로 목차 칸까지 펴졌고, 붙어 따라오는 목차가 스크롤하면 예시 위에 겹쳤다. 캡처 관문 「옆 칸 겹침」이 본문 요소가 옆 칸·왼쪽 탐색 칸에 들어가는지 잰다.
- 「넓게」 칸은 바꾸는 것이 있을 때만 보인다. 쪽 틀 밖, `content` 틀, 옆 칸 없는 읽는 쪽에서는 놓인 상자 폭이 이미 전체라 칸을 두지 않는다. 폭 선택이 「기본 · 390」 둘이다. 옆 칸이 이미 접힌 폭(쪽 안쪽 896px 미만, `fill` 쪽은 968px 미만 — 왼쪽 탐색이 있는 문서 사이트 1024~1271px)에서는 칸을 숨긴다. 쪽 틀 CSS가 예시에 `--_full-ok: 1`을 줄 때만 보인다. 넓게를 고른 채 좁아지면 기본으로 돌렸다가 다시 넓어지면 넓게로 되돌린다. 칸이 없는 예시에 `data-width-value="full"`을 주면 기본으로 연다.
- `data-width`는 쪽 틀의 `.cherrie-page[data-width="full"]`, 읽는 사이트의 `:root[data-width="read"]`와 같은 이름이다. 선택자가 각각 `.cherrie-page`·`:root`·`.cherrie-example`로 좁혀 있어 서로 걸리지 않는다.
- 코드는 `template.cherrie-example__source`의 글자다. 없으면 캔버스 안 마크업이고, 스크립트가 바꾼 아이콘은 `<i class="cherrie-icon" data-icon>` 꼴로 되돌려 보인다. 펼친 코드는 `CodeBlock`(`--wrap`, 긴 줄은 상자 폭에서 줄바꿈)이라 머리줄에 언어와 복사 단추가 있다. 언어는 `data-lang`(기본 `html`), 파일 이름은 `data-file`이다.
- 무대와 코드 사이에 한 줄 설명 `p.cherrie-example__note`를 둘 수 있다. 이 모양을 만드는 클래스·속성을 적는 자리다. `body-sm`, `text-2` 글자에 위 1px `border` 선이다. 코드 칸은 설명 아래에 붙는다.
- 상자는 `surface` 면, 1px `border`, `radius-lg` 모서리다. 막대·무대·코드는 1px 선으로 나뉜다.

## 좁은 폭

- 상자 폭이 480px보다 좁으면 제목이 한 줄을 차지하고, 조작 묶음은 그 아래 줄에서 왼쪽부터 놓인다.
- 캔버스 안 예시는 상자 폭을 따른다. 넓은 예시는 무대 안에서 가로로 민다.
- 인라인 예시의 폭 390은 상자 폭만 줄인다. 화면 폭(`@media`)에 걸린 규칙은 바뀌지 않는다. 컨테이너 쿼리로 짠 부품(표 쌓기, 위 막대 접기 등)은 바뀐다. 휴대폰 모양 전체를 보이려면 `data-src` iframe을 쓴다. iframe은 폭이 실제로 390px이 되어 `@media` 규칙까지 바뀐다.

## 행동

- 테마·폭을 바꾸면 `cherrie-example:change`(`detail.theme`, `detail.width`)가 오른다. 처음 테마는 `data-theme-value`, 없으면 쪽의 테마다. `data-theme-value`가 없는 예시는 쪽 테마(`html`의 `data-theme`, 없으면 운영체제 설정)가 바뀌면 따라 바뀐다. 사용자가 막대에서 테마를 고르거나 `set({ theme })`을 부르면 그 뒤로는 고른 값에 머문다. `data-src` 예시도 같고, 테마가 바뀌면 iframe을 새 주소로 다시 연다. 처음 폭은 `data-width-value`(`wide`·`full`·`390`), 없으면 기본(`wide`)이다.
- 「코드」 단추는 `aria-expanded`·`aria-controls`로 코드 칸을 펼치고 접는다. 펼치면 글자가 「코드 접기」로 바뀐다.
- 막대 복사 단추가 실패하면(`CopyButton` 실패 쪽) 코드 칸을 펼치고 그 글자를 선택해 둔다. 말풍선·낭독 문구는 `CopyButton`과 같다.
- `data-src`: 캔버스에 iframe을 넣고 주소 끝에 `?theme=light|dark`를 붙인다. 테마를 바꾸면 iframe을 새 주소로 다시 연다. iframe 안 문서가 `components/standalone.js`로 내용 높이를 `postMessage`(`armatura:preview-height`)로 알려 오면 그 높이에 맞춘다. 처음 높이는 320px이다. 미리보기 문서(`preview.html`) 주소에 `?example=<이름>`을 붙이면 `standalone.js`가 `data-example="<이름>"` 묶음 하나와 그 묶음의 `data-example-with`가 가리키는 짝 요소(대화상자·서랍 등)만 남기고, 묶음 이름표(`pv-cap`) 글은 숨긴다. 예전 주소 `?section=<번호>`(그 번째 이름표 절)도 그대로 열린다. iframe 안에서 누른 ⌘K·Ctrl+K는 `standalone.js`가 부모 문서로 넘긴다(`CommandPalette`). 부품의 변형 하나만 예시 틀에 담을 때 쓴다.
- 끄기: `data-themes="off"`(테마 선택 없음) · `data-widths="off"`(폭 선택 없음) · `data-code="off"`(코드 단추·복사 없음).
- 코드 칸을 처음부터 펼쳐 두려면 `data-code="open"`이다. 「코드」 단추는 「코드 접기」로 시작한다.
- 명령형: `Cherrie.example.set(el, { theme, width })` · `.state(el)` · `.source(el)` · `.code(el, open)`.
- 키보드: 분할 선택은 방향키, 단추는 Enter·Space다.

## 움직임

- 분할 선택의 알약 이동은 `SegmentedControl`과 같다. 코드 단추의 갈매기는 `duration-fast`로 180도 돈다. 코드 칸 높이와 캔버스 폭은 움직이지 않는다.

## 소비자가 주는 것

- 예시 마크업과 제목. 코드로 보일 글자가 캔버스 마크업과 다르면 `template.cherrie-example__source`.
- 한 줄 설명(`__note`). 없으면 자리를 빼고 무대 아래에 바로 코드가 온다.
- `data-src` 예시의 문서. 그 문서는 `components/standalone.js`를 불러야 테마와 높이가 맞는다.

## 해야 할 것

- 예시 하나에 쓰임 하나를 보인다. 제목은 그 쓰임을 부른다(「확인 대화상자의 단추」).
- 예시는 실제 부품 마크업으로 짓는다. 코드 칸의 글자를 그대로 붙여 넣으면 같은 모양이 나와야 한다.

```html
<figure class="cherrie-example" data-cherrie="example" data-code="off" style="inline-size: min(100%, 280px)">
  <figcaption class="cherrie-example__bar"><p class="cherrie-example__title">확인 대화상자의 단추</p></figcaption>
  <div class="cherrie-example__stage">
    <div class="cherrie-example__canvas">
      <div class="cherrie-cluster cherrie-cluster--8"><button type="button" class="cherrie-btn cherrie-btn--secondary">취소</button><button type="button" class="cherrie-btn cherrie-btn--danger">계정 삭제</button></div>
    </div>
  </div>
</figure>
```

## 하지 말 것

- 한 상자에 여러 예시를 늘어놓지 않는다. 비교가 필요하면 상자를 나누거나 `DoDont`를 쓴다.
- 예시 안에 쪽 전용 CSS를 넣지 않는다. 복사한 코드가 다르게 보인다.
- 인라인 예시의 폭 390을 휴대폰 화면 확인으로 대신하지 않는다. 화면 폭 규칙은 `data-src` iframe에서 본다.

```html
<figure class="cherrie-example" data-cherrie="example" data-code="off" style="inline-size: min(100%, 280px)">
  <figcaption class="cherrie-example__bar"><p class="cherrie-example__title">단추 모음</p></figcaption>
  <div class="cherrie-example__stage">
    <div class="cherrie-example__canvas">
      <div class="cherrie-cluster cherrie-cluster--8"><button type="button" class="cherrie-btn cherrie-btn--primary">저장</button><span class="cherrie-badge">초안</span><input class="cherrie-input cherrie-input--sm" aria-label="이름" value="이름"></div>
    </div>
  </div>
</figure>
```

