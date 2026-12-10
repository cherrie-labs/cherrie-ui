주문 상세처럼 이름과 값을 짝지어 읽는 목록이다. 세로·가로·두 열 배치를 지원하고 복사 단추의 성공 상태를 표시한다.

## 언제 쓰나

- 한 건의 상세 정보를 훑거나 주문 번호·담당자·결제 상태를 설명할 때 쓴다. 키와 값의 관계는 `dl`·`dt`·`dd`로 유지한다.

### 쓰지 않을 때

- 여러 건의 같은 열을 비교하는 일은 Table이 맡는다.

## 마크업

```html
<dl class="cherrie-metadata cherrie-metadata--horizontal" data-cherrie="metadata-list">
  <div class="cherrie-metadata__item">
    <dt>주문 번호</dt>
    <dd><span class="cherrie-metadata__value">
      <span>ORD-20481</span>
      <button type="button"
        class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm cherrie-metadata__copy"
        data-copy="ORD-20481" aria-label="주문 번호 복사">
        <i class="cherrie-icon" data-icon="copy"></i>
      </button>
    </span></dd>
  </div>
  <div class="cherrie-metadata__item">
    <dt>요청 사항</dt>
    <dd><span class="cherrie-metadata__empty" aria-label="없음">—</span></dd>
  </div>
</dl>
```

기본은 키 위에 값이 놓인다. `--horizontal`은 키를 왼쪽 열에 둔다. 키 열 폭은 가장 긴 키에 맞추되 목록 폭의 40%를 넘지 않는다(`fit-content(40%)`, 항목은 subgrid로 같은 열을 쓴다). 키 열은 키 글자 6자 폭(`6em`, 목록 폭의 40% 이하)보다 좁아지지 않는다. 그래서 키가 6자 이하인 가로형 목록을 아코디언 항목마다 하나씩 이어 두어도 값이 같은 선에서 시작한다. 최소 폭은 `--_key-min`으로 바꾼다. 고정 폭이 필요하거나 6자보다 긴 키가 섞인 목록을 이어 두면 `--_key-width`를 준다. 이 값은 상속되므로 목록들의 공통 부모에 한 번 주면 된다. 목록이 360px보다 좁으면 키를 값 위로 쌓는다. `--columns`는 두 열 격자다. 480px 미만에서는 가로 배치와 두 열 모두 한 열로 바뀐다. 값 안에는 Badge나 Link를 그대로 넣는다.
- 가로 배치(`cherrie-metadata--horizontal`)의 키와 값은 첫 글자의 기준선으로 맞는다. 값 칸의 복사 단추·배지는 위아래 음수 여백으로 줄 높이(20px)를 키우지 않아서, 단추가 있는 줄도 키와 값이 한 선에 놓이고 줄 간격이 고르다.

## 행동

`data-cherrie="metadata-list"`가 복사 단추를 연결한다. `data-copy`의 문자열을 Clipboard API로 복사하고 성공한 뒤에만 Phosphor `copy`를 `check`로 바꾼다. 1.5초 뒤 원래 아이콘과 접근 가능한 이름으로 돌아온다. 결과는 자동으로 만든 상태 영역에서도 알린다.

`Cherrie.metadataList.copy(buttonOrId)`는 성공 여부를 Promise로 돌려준다. Enter와 Space는 실제 단추의 기본 동작을 따른다. 포커스를 이동하지 않는다. HTTPS나 localhost의 보안 환경과 클립보드 권한이 필요하다. 실패 시 직접 복사하라는 안내를 읽는다.

## 움직임

값 배치와 아이콘 교체에는 크기·높이 애니메이션을 넣지 않는다. 1.5초는 성공 상태를 읽는 시간이며 모션 길이가 아니다.

## 소비자가 주는 것

키, 화면에 보일 값, 복사할 원문, 단추 이름을 준다. 날짜와 금액의 표기, 빈 값 여부도 데이터에서 결정한다. 링크 주소와 Badge의 상태 뜻은 소비자가 정한다.

## 해야 할 것

빈 값은 `cherrie-metadata__empty`의 대시로 표시한다. 긴 주소와 식별자는 줄바꿈을 허용한다. 복사 단추의 이름에 복사할 대상을 넣고, 표시 값과 실제 복사 문자열이 같은 뜻인지 확인한다.

## 하지 말 것

빈 값을 0이나 임의의 기본값으로 바꾸지 않는다. 단추를 누른 시점만으로 복사 성공을 표시하지 않는다. `dt`와 `dd`를 일반 `div`로 바꿔 키와 값의 관계를 없애지 않는다. 값을 낫표(「」)로 시작하지 않는다. 기본 글꼴에는 반각 낫표(`halt`)가 없어 그 값만 반 칸 오른쪽에서 시작한다. 이름을 묶어야 하면 「무료 요금제(가볍게)」처럼 괄호를 뒤에 둔다.
