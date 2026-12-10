이름·값 옆에 붙는 작은 복사 단추다. 누르면 글자를 클립보드에 넣고, 아이콘이 체크로 바뀌며 단추 위에 「복사했습니다」가 잠깐 뜬다.

## 언제 쓰나

- 토큰 이름, 클래스 이름, 명령 한 줄처럼 그대로 가져다 붙일 짧은 글자 옆에 쓴다.

### 쓰지 않을 때

- 여러 줄 코드는 `CodeBlock`의 머리줄 복사 단추를 쓴다. 이 단추는 한 줄 글자용이다.
- 링크 주소를 나누는 「링크 복사」처럼 화면의 주 동작이면 글자가 있는 `Button`을 쓴다.

## 마크업

```html
<span class="cherrie-copy-text">
  <code class="cherrie-code">--cherrie-border-subtle</code>
  <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--xs cherrie-copy"
          data-cherrie="copy" data-copy="--cherrie-border-subtle" aria-label="--cherrie-border-subtle 복사"></button>
</span>
```

- 단추 모양은 `Button`이다. 이름 옆에서는 `cherrie-btn--xs`(24px, 아이콘 14px), 머리줄·도구 막대에서는 `cherrie-btn--sm`(32px)을 쓴다. 손가락 화면에서 누름 범위는 `Button` 규칙대로 44px로 넓어진다.
- 아이콘(`copy`·`check`)은 스크립트가 넣는다. 단추 안을 비워 둔다.
- `cherrie-copy-text`는 이름과 단추를 한 덩어리로 묶는다. 줄이 바뀌어도 단추만 다음 줄로 떨어지지 않는다. 이름과 단추 사이는 2px다.
- 복사할 글자는 `data-copy`다. 없으면 `data-copy-target="id"`가 가리키는 요소의 글자, 그것도 없으면 단추 바로 앞 형제의 글자다.
- 단추 이름(`aria-label`)이 없으면 스크립트가 「<글자> 복사」로 단다(40자 넘으면 「복사」).
- 말풍선 글자는 바꾸지 않는다. 성공은 `copy.md` 「성공 토스트」의 「복사했습니다」, 실패는 「오류 문장」 복사 줄의 「선택했습니다」다.

## 행동

- 누르면 `navigator.clipboard`로 글자를 넣는다. 성공하면 1.5초 동안 `data-copied`가 붙어 아이콘이 `success-text` 체크로 바뀌고, 단추 위에 말풍선이 뜬다. 화면 낭독기에는 「복사했습니다.」가 읽힌다.
- 권한이 막히거나 1초 안에 답이 없으면 대상 글자를 선택해 두고, 말풍선 「선택했습니다」와 낭독 「복사하지 못했습니다. 선택된 글자를 직접 복사해 주세요.」를 3초 보인다(`copy.md` 「오류 문장」의 복사 줄). `CodeBlock` 복사 실패와 같은 문구다.
- 말풍선은 최상위 층(`popover`)에 떠서 표 상자·스크롤 영역에 잘리지 않는다. 단추 위에 붙고, 위에 자리가 없으면 아래로 뒤집힌다.
- 끝나면 `cherrie-copy:done`(`detail.text`, `detail.ok`)이 오른다.
- 명령형: `Cherrie.copy.write(글자)`(Promise) · `Cherrie.copy.text(단추)`(복사할 글자).
- 키보드: Tab으로 단추에 가서 Enter·Space로 복사한다.

## 움직임

- 아이콘 교체: `duration-quick`, `scale-large`에서 1로, 투명도, `ease-smooth-out`. `CodeBlock` 복사 단추와 같다.
- 말풍선: 열림 `duration-quick`, `scale-small`에서 1로. 닫힘도 같은 길이다. 움직임 줄이기에서는 바로 나타나고 사라진다.

## 소비자가 주는 것

- 복사할 글자와 단추 이름.
- 클립보드를 쓸 수 있는 환경. `file://`나 권한이 없는 iframe에서는 실패 쪽(글자 선택)으로 간다.

## 해야 할 것

- 복사되는 글자와 보이는 글자를 같게 둔다. 보이는 이름이 `border-subtle`이면 `--cherrie-border-subtle`처럼 쓰는 꼴(변수 이름)을 복사해도 되지만, 그 규칙을 쪽 안에서 하나로 맞춘다.
- 이름 하나에 단추 하나다. 표에서는 이름 칸에만 둔다.

```html
<span class="cherrie-copy-text">
  <code class="cherrie-code">--cherrie-border-subtle</code>
  <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--xs cherrie-copy" data-cherrie="copy" data-copy="--cherrie-border-subtle" aria-label="--cherrie-border-subtle 복사"></button>
</span>
```

## 하지 말 것

- 글자 없는 단추를 이름(`aria-label`) 없이 두지 않는다.
- 복사 뒤에 토스트를 띄우지 않는다. 단추 옆 말풍선이 알린다(`copy.md`의 「복사」).
- 긴 문단을 이 단추로 복사하게 하지 않는다. 여러 줄은 `CodeBlock`이다.

```html
<span class="cherrie-copy-text">
  <code class="cherrie-code">--cherrie-border-subtle</code>
  <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--xs cherrie-copy" data-cherrie="copy" data-copy="--cherrie-border-subtle"></button>
</span>
```

