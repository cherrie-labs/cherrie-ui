카운트다운과 스톱워치. 시작·멈춤·재설정, 끝났다는 이벤트, 「N초 뒤 다시」 작은 변형이 있다.

## 언제 쓰나

- 인증번호 유효 시간, 시험·작업 제한 시간, 경과 시간을 잴 때 쓴다.
- 서버가 정한 마감은 서버 시각을 기준으로 남은 시간을 넘겨 준다. 이 컴포넌트는 화면 안의 시계다.

### 쓰지 않을 때

- 진행률은 `Progress`가 맡는다.

## 마크업

```html
<div class="cherrie-timer" data-cherrie="timer" data-mode="countdown" data-duration="300">
  <output class="cherrie-timer__display" role="timer" data-timer-display></output>
  <div class="cherrie-timer__actions">
    <button type="button" class="cherrie-btn cherrie-btn--primary cherrie-btn--sm" data-timer-action="toggle">
      <span data-timer-when="idle ended">시작</span>
      <span data-timer-when="running" hidden>멈춤</span>
      <span data-timer-when="paused" hidden>계속</span>
    </button>
    <button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" data-timer-action="reset">재설정</button>
  </div>
</div>
```

- `data-mode`: `countdown`(기본, `data-duration` 초) · `stopwatch`. 한 시간이 넘으면 `hh:mm:ss`, 아니면 `mm:ss`이고 숫자는 `tabular-nums`다.
- 동작 단추는 `data-timer-action`: `toggle` · `reset` · `restart`(처음부터 다시 시작, 도는 동안은 꺼진다).
- `data-timer-when="idle running paused ended"`를 단 요소는 그 상태에서만 보인다. 단추 글자·아이콘을 바꿀 때 쓴다.
- `data-timer-autostart`, `data-warn-at`(주의로 바뀔 남은 초, 기본 60), `data-end-label`(낭독기 문구).
- `cherrie-timer--sm`은 작은 크기다. 상태는 루트의 `data-status`, 색은 `data-tone`(`warning` 1분 남음, `danger` 끝)이다.

### N초 뒤 다시

```html
<div class="cherrie-timer cherrie-timer-resend" data-cherrie="timer" data-duration="30" data-timer-autostart>
  <button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" data-timer-action="restart" disabled>인증번호 다시 보내기</button>
  <span class="cherrie-timer-resend__count" data-timer-when="running"><span class="cherrie-timer__display" data-timer-display data-format="seconds"></span>초 뒤 다시 보낼 수 있습니다</span>
</div>
```

## 행동

- 이벤트(`bubbles`): `cherrie-timer:start` · `pause` · `reset` · `end`. `detail`은 `{state, elapsed, remaining}`(ms)이다. 다시 보내기 단추의 일은 소비자가 `click`에서 한다.
- 명령형: `Cherrie.get(뿌리).start()`·`pause()`·`reset()`·`toggle()`, 상태는 `Cherrie.get(뿌리).state()`(`{ state, elapsed, remaining }`).
- 끝나면 숨은 `role="status"`가 문구를 읽어 준다. 시간 측정은 `Date.now` 기준이라 탭이 가려져도 어긋나지 않는다.

## 움직임

숫자는 매초 바뀌어도 움직이지 않는다. transitions.dev의 숫자 등장을 매초 걸면 화면이 시끄럽고 읽는 데 방해가 된다. 바뀌는 것은 끝 가까이의 색뿐이다.

## 소비자가 주는 것

- 시간(`data-duration`)과 단추 글자, 끝난 뒤 할 일(`cherrie-timer:end`를 듣는다).

## 해야 할 것

- 끝나면 색만 바꾸지 말고 문구나 단추 상태도 같이 바꾼다.
- 인증 시간은 서버가 최종 판정하고, 화면 시계는 안내일 뿐임을 지킨다.

```html
<div class="cherrie-cluster cherrie-cluster--8">
  <span class="cherrie-text cherrie-text--sm cherrie-text--danger">인증 시간이 끝났습니다</span>
  <button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm">다시 보내기</button>
</div>
```

## 하지 말 것

- 매초 낭독기가 읽게 `aria-live`를 켜지 않는다.
- 다시 보내기 제한을 화면 시계에만 맡기지 않는다. 서버도 막는다.

```html
<output class="cherrie-type-numeric" aria-live="polite">02:59</output>
```

