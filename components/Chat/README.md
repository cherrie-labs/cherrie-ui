대화 목록이다. 내 말은 오른쪽 말풍선, 상대·AI의 말은 왼쪽에 말풍선 없이 글로 두고, 보내는 중·실패·입력 중·근거를 같은 틀로 보인다.

## 언제 쓰나

- 사람과 사람의 메시지, 사람과 AI의 질문·답처럼 시간 순서로 주고받는 글을 보일 때.

### 쓰지 않을 때

- 글 하나에 답글이 달리는 토론은 `List`나 댓글 목록이 맞다. 이 목록은 한 줄로 흐르는 대화다.

## 마크업

```html
<div class="cherrie-chat" data-cherrie="chat" role="log" aria-live="polite" aria-label="대화">
  <div class="cherrie-chat__day">10-19 월요일</div>

  <div data-cherrie-part="message" class="cherrie-chat__msg cherrie-chat__msg--mine">
    <div data-cherrie-part="text" class="cherrie-chat__text">막힌 요구 중에 기획 결정이 필요한 건 몇 개야?</div>
    <div class="cherrie-chat__foot"><time class="cherrie-chat__time">14:20</time></div>
  </div>

  <div data-cherrie-part="message" class="cherrie-chat__msg">
    <div class="cherrie-chat__avatar"><img src="bot.svg" alt=""></div>
    <div class="cherrie-chat__head"><span class="cherrie-chat__author">HQ Board</span><time class="cherrie-chat__time">14:20</time></div>
    <div data-cherrie-part="text" class="cherrie-chat__text">4개입니다. 인증 알림 보내기, 서류 인증 취소 위치, …</div>
    <div class="cherrie-chat__cites">
      <button type="button" class="cherrie-chat__cite" data-cite="req:212"><b>요구</b><span>인증 알림 보내기</span></button>
    </div>
    <div class="cherrie-chat__foot">
      <span class="cherrie-chat__actions"><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" data-chat-copy aria-label="답 복사"><i class="cherrie-icon" data-icon="copy"></i></button></span>
    </div>
  </div>

  <p class="cherrie-chat__note">김하늘 님이 대화에 들어왔습니다</p>
</div>
```

- 손으로 쓴 메시지에는 부위 이름표를 단다. 메시지 `data-cherrie-part="message"`, 글 `data-cherrie-part="text"`, 다시 보내기 단추 `data-cherrie-part="retry"`다. 복사 단추가 이 이름표로 자기 메시지와 글을 찾는다(`Cherrie.chat.append`로 지은 메시지에는 저절로 달린다). 0.1 마크업은 `scripts/migrate/migrate.py`가 달아 준다.
- 메시지는 `cherrie-chat__msg`, 내 말은 `--mine`이다. 상대 메시지는 얼굴(`__avatar`) · 머리(`__author`·`__time`) · 글(`__text`) · 근거(`__cites`) · 발(`__foot`) 순서다.
- 내 말에는 얼굴과 이름을 두지 않는다. 시각은 말풍선 아래 발에 둔다.
- 날짜 구분은 `cherrie-chat__day`, 들어옴·나감 같은 안내는 `cherrie-chat__note`다.
- 근거는 `cherrie-chat__cite` 단추다. 종류(`<b>`)와 이름을 함께 쓰고, 누르면 `cherrie-chat:cite`(`detail.cite`)가 난다.

## 행동

- `data-cherrie="chat"`: 바닥을 보고 있으면 새 메시지를 따라 내려간다. 위를 읽고 있으면 내려가지 않고 「새 메시지」 단추(`cherrie-chat__jump`)만 띄운다.
- `Cherrie.chat.append(list, { mine, author, avatar, time, text, status, cites })`가 메시지를 만든다. 글은 `textContent`로 들어간다. 서식이 있는 답은 소비자가 만든 노드를 그대로 넘긴다.
- 서식이 있는 답(문단·목록·코드 상자·접힌 도구 호출)은 `cherrie-chat__text`에 `cherrie-prose cherrie-prose--sm`을 함께 단다. 이 글은 줄바꿈 글자를 그대로 그리지 않고(`white-space: normal`), 덩어리 사이를 글 스타일(`gap-block`)이 정한다. 견본: `TemplateChat`·`TemplateAgentWork`.
- `Cherrie.chat.setStatus(msg, "sending" | "failed" | null)`: 「보내는 중…」, 「보내지 못했습니다 · 다시 보내기」. 다시 보내기는 `cherrie-chat:retry`를 낸다.
- `Cherrie.chat.typing(list, true, { author, avatar })`: 상대가 쓰는 중이면 점 셋을 끝에 둔다. 답이 오면 `false`로 지운다.
- 답이 흘러나오는 동안 글 끝에 `<span class="cherrie-chat__caret"></span>`을 둔다. 다 오면 지운다.
- `data-chat-copy` 단추는 그 메시지의 글을 복사하고 1.5초 동안 체크 아이콘을 보인다.

## 좁은 폭

- 손가락 화면과 640px 미만에서 근거 단추는 보이는 높이 24를 두고 누를 영역을 단추 사이 간격(4)의 절반씩 넓혀 28로 맞춘다. 근거가 두 줄로 접혀도 위아래 단추의 누를 영역이 겹치지 않는다.

## 움직임

- 입력 중 점은 1200ms로 차례로 떠오른다. 움직임 줄이기에서는 멈춘 점 셋이다.
- 따라 내려가기는 부드러운 스크롤이고, 움직임 줄이기에서는 바로 옮긴다.

## 소비자가 주는 것

- 메시지 데이터와 보내기·다시 보내기·근거 열기 처리. 이 컴포넌트는 모양과 스크롤만 맡는다.
- 시각은 제품의 한 꼴(`14:20`, 날이 바뀌면 `cherrie-chat__day`)로 준다.
- AI 답에 근거가 없으면 근거가 없다고 글로 말한다. 빈 근거 줄을 두지 않는다.

## 하지 말 것

- 상대 메시지에도 말풍선을 씌우지 않는다. 긴 답이 말풍선 안에 갇히면 읽기 어렵다.
- 내 말을 키 컬러나 진한 색으로 칠하지 않는다. 회색 말풍선 하나로 충분하다.
- 위를 읽는 사람을 새 메시지 때문에 바닥으로 끌어내리지 않는다.
- 오류를 토스트로만 알리지 않는다. 보내지 못한 메시지 아래에 그 자리에서 알린다.

```html
<div class="cherrie-chat" role="log" aria-label="대화">
  <div data-cherrie-part="message" class="cherrie-chat__msg cherrie-chat__msg--mine">
    <div data-cherrie-part="text" class="cherrie-chat__text">막힌 요구는 몇 개야?</div>
  </div>
  <div data-cherrie-part="message" class="cherrie-chat__msg cherrie-chat__msg--mine">
    <div data-cherrie-part="text" class="cherrie-chat__text">4개입니다. 인증 알림 보내기, 서류 인증 취소 위치, 반려 사유 문구, 재신청 기한입니다.</div>
  </div>
</div>
```

