화면 오른쪽 아래에 떠 있는 대화창과 여는 단추다. 어느 화면에서든 같은 자리에서 열고, 열려 있어도 화면은 그대로 쓸 수 있다.

## 언제 쓰나

- 화면의 자료에 대해 말로 묻는 도우미, 상담·문의 창처럼 하던 일을 떠나지 않고 대화해야 할 때.

### 쓰지 않을 때

- 대화가 일의 중심인 화면(메신저)은 이 창이 아니라 본문에 `Chat`과 `Composer`를 둔다.

## 마크업

```html
<button type="button" class="cherrie-chat-launcher" data-cherrie="chat-launcher" aria-controls="ask" aria-expanded="false">
  <img src="bot.svg" alt="">물어보기
</button>

<section class="cherrie-chat-panel" id="ask" data-cherrie="chat-panel" role="dialog" aria-modal="false" aria-labelledby="ask-title" hidden>
  <header class="cherrie-chat-panel__head">
    <img src="bot.svg" alt="">
    <h2 class="cherrie-chat-panel__title" id="ask-title">HQ Board에 묻기<span class="cherrie-chat-panel__sub">모인 자료로만 답합니다</span></h2>
    <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--sm cherrie-btn--icon" data-cherrie-close aria-label="닫기"><i class="cherrie-icon" data-icon="x"></i></button>
  </header>
  <div class="cherrie-chat" data-cherrie="chat" role="log" aria-live="polite" aria-label="대화">
    <div class="cherrie-chat__intro">
      <p>막힌 곳, 할 일, 기획서에 대해 물어보세요.</p>
      <div class="cherrie-chat__suggest">
        <button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" data-chat-suggest>기획 결정을 기다리는 것은?</button>
      </div>
    </div>
  </div>
  <div class="cherrie-chat-panel__foot"><form class="cherrie-composer" data-cherrie="composer">…</form></div>
</section>
```

- 여는 단추(`cherrie-chat-launcher`)는 알약 모양이다. 떠 있는 단추는 동그란 것으로 보고, 화면의 다른 단추(사각 8)와 구별한다. 창이 열리면 단추는 숨는다.
- 창은 머리(`__head`, 높이는 상단 막대와 같은 56px) · 대화(`cherrie-chat`) · 발(`__foot`, `Composer`)이다.
- 첫 화면은 `cherrie-chat__intro`: 할 수 있는 일 한 문장과, 눌러서 바로 보내는 예시(`data-chat-suggest`)다.

## 행동

- 여는 단추가 창을 열고 닫는다(`aria-controls`·`aria-expanded`). `Cherrie.chatPanel.open(id)`·`close(id)`·`toggle(id)`도 있다.
- 모달이 아니다. 포커스를 가두지 않고 막도 없다. 창 안에 포커스가 있을 때 Esc가 창을 닫고, 닫으면 여는 단추로 포커스가 돌아간다.
- 열면 입력 칸에 포커스가 가고 대화의 바닥으로 내려간다.
- 열림은 창의 `hidden`을 따른다. 앱이 `panel.hidden = true`로 직접 숨기면 여는 단추가 `aria-expanded="false"`로 돌아와 다시 보이고, 누르면 창이 열린다. React의 `<ChatPanel hidden>`은 처음 값만 정한다.
- 500px 미만에서는 화면 전체를 덮는다.

## 움직임

- 열 때 오른쪽 아래를 기준으로 `distance-medium` 아래·`scale-medium`·`blur-small`에서 `duration-fast`로 떠오른다. 닫을 때는 `duration-quick`이다.

## 소비자가 주는 것

- 창 이름과, 무엇을 근거로 답하는지 한 문장(`__sub`). 근거 범위를 넘는 약속을 쓰지 않는다.
- 여는 단추의 얼굴(제품의 마크·캐릭터)과 낱말. 아이콘만 두면 무엇인지 알기 어렵다.

## 하지 말 것

- 한 화면에 떠 있는 창을 둘 이상 두지 않는다.
- 창이 열린다고 화면을 막지 않는다. 막아야 하는 일이면 `Dialog`다.
- 오른쪽 상세 서랍과 겹치게 두지 않는다. 서랍이 열려 있으면 소비자가 창을 서랍 왼쪽으로 옮긴다(`right` 값).

```html
<div class="cherrie-cluster cherrie-cluster--8">
  <button type="button" class="cherrie-chat-launcher" aria-expanded="false">물어보기</button>
  <button type="button" class="cherrie-chat-launcher" aria-expanded="false">고객 상담</button>
</div>
```

