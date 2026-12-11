프로젝트 폴더처럼 부모와 자식이 있는 자료를 탐색하는 트리다. 단일 선택과 부모의 일부 선택 상태를 표시하는 체크 트리를 제공한다.

## 언제 쓰나

- 파일 구조나 분류 계층을 탐색할 때 쓴다. 펼침 여부와 선택 여부는 서로 다른 상태다.

### 쓰지 않을 때

- 계층이 없는 항목은 List를 쓴다.

## 마크업

```html
<ul class="cherrie-tree" data-cherrie="tree-list" role="tree" aria-label="프로젝트 파일">
  <li role="treeitem" id="source" aria-expanded="true" aria-selected="false">
    <div class="cherrie-tree__row">
      <i class="cherrie-icon cherrie-tree__caret" data-cherrie-part="caret" data-icon="caret-right"></i>
      <i class="cherrie-icon cherrie-tree__folder cherrie-tree__folder--closed" data-icon="folder" data-weight="fill"></i><i class="cherrie-icon cherrie-tree__folder cherrie-tree__folder--open" data-icon="folder-open" data-weight="fill"></i>
      <span class="cherrie-tree__label" data-cherrie-part="label">src</span>
    </div>
    <ul role="group">
      <li role="treeitem" aria-selected="false">
        <div class="cherrie-tree__row">
          <i class="cherrie-icon cherrie-tree__file" data-icon="file"></i>
          <span class="cherrie-tree__label" data-cherrie-part="label">App.tsx</span>
        </div>
      </li>
    </ul>
  </li>
</ul>
```

이름은 한 줄 말줄임이 기본이다. `scheduleRecurringReminderWithTimezoneAwareness` 같은 긴 코드 이름이 좁은 사이드바에서 여러 줄로 쪼개지지 않는다. 잘린 이름을 `title` 말풍선으로 보이지 않는다. 손가락 화면에는 마우스 올림이 없어 볼 수 없다. 그래서 기본 말줄임은 항목을 고르면 본문 제목·편집기 탭처럼 다른 자리에 전체 이름이 보이는 트리에만 쓴다. 그런 자리가 없으면 루트에 `cherrie-tree--wrap`을 더해 여러 줄로 보인다(낱말 단위로 꺾고, 정 모자랄 때만 낱말 안에서 꺾는다).

폴더 아이콘은 닫힌 꼴(`cherrie-tree__folder--closed`, `folder`)과 열린 꼴(`cherrie-tree__folder--open`, `folder-open`) 둘을 나란히 두고, CSS가 항목의 `aria-expanded`로 하나만 보인다. 스크립트는 아이콘을 바꾸지 않는다. 펼침과 상관없는 아이콘은 표시 클래스 없이 `cherrie-tree__folder` 하나만 두면 늘 보인다.

들여쓰기 한 단계는 갈매기 칸 폭(`icon-sm`, 16px) 하나다. 갈매기는 16px이고 아이콘과 4px 떨어진다. 자식이 없는 항목은 갈매기 칸(16px + 4px)만큼만 비워 형제 폴더와 아이콘·이름의 시작선을 맞춘다. 트리 자체는 `min-width: 0`이라 격자·flex 부모를 이름 폭으로 밀어 넓히지 않는다.

체크 트리는 루트에 `data-checkable`, 각 항목에 `aria-checked`를 준다. 행 안에 `cherrie-check`의 숨긴 input과 상자·체크·가로줄을 넣는다. input은 `tabindex="-1"`, 바깥 표시는 `aria-hidden="true"`로 두고 treeitem이 선택을 알린다. 자세한 마크업은 preview를 따른다.

## 행동

위아래·Home·End는 보이는 노드 사이를 이동한다. 오른쪽은 펼치거나 첫 자식으로, 왼쪽은 접거나 부모로 간다. Enter·Space·행 클릭은 선택한다. 갈매기 클릭은 펼침만 바꾼다. 첫 글자 입력과 연속 입력으로 이름을 찾는다. 같은 글자를 반복하면 해당 글자로 시작하는 다음 항목으로 간다.

일반 트리는 `aria-selected` 하나를, 체크 트리는 `aria-checked`를 쓴다. 부모 체크는 자손에 전파되고 자식 일부만 체크하면 부모는 `mixed`, input은 `indeterminate`가 된다. `Cherrie.get(뿌리).expand(항목의 data-value, 열기)`와 `Cherrie.get(뿌리).select(항목의 data-value)`를 제공한다(열기가 `false`면 접는다. 체크 트리에서 `select`는 체크를 뒤집는다). `cherrie-tree-list:select`·`:check`·`:toggle` 이벤트의 detail은 `item`·`value`·`checked`다. React 부품의 제어 값은 단일 선택의 `value`와 펼침 `expanded`뿐이다. 체크 트리의 체크 값은 제어하지 않으므로 마크업의 `aria-checked`로 처음 값을 주고 `cherrie-tree-list:check` 사건으로 따라간다.

행 hover 바탕(`surface-hover`)은 `(hover: hover)` 기기에서만 칠한다. 손가락 화면에서는 누르는 동안만 눌림 바탕(`surface-pressed`)이 보이고, 손을 떼면 남지 않는다.

## 움직임

갈매기만 `duration-fast` 250ms와 `ease-smooth-out`으로 90도 회전한다. 자식은 `hidden`으로 즉시 바꾸며 높이를 움직이지 않는다. 체크 선은 Checkbox의 기존 모션을 재사용한다.

## 소비자가 주는 것

트리 이름, 노드 이름, 계층 구조와 `data-value`, 초기 펼침·선택 상태를 준다. 실제 파일 열기나 저장은 이벤트를 받아 처리한다.

## 해야 할 것

폴더에만 `aria-expanded`를 준다. 자식 그룹은 부모 treeitem 안에 둔다. 일반 트리와 체크 트리를 별도로 쓰고 초기 체크 값은 끝 노드에 준다. 키보드 포커스는 현재 노드 하나만 방문한다.

## 하지 말 것

단일 트리에 선택과 체크의 의미를 섞지 않는다. 접힌 자식으로 포커스를 보내지 않는다. 계층 들여쓰기를 공백 문자로 흉내 내지 않는다. 체크 input을 별도 Tab 순서에 넣지 않는다.
