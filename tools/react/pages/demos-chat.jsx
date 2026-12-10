// 대화 묶음(7단계)의 React 시범: Chat·Composer·ChatPanel. 미리보기의 본문을 스타일 입힌 React 부품으로 옮겼다.
// 미리보기 스크립트(Cherrie.chat.append·typing, Cherrie.composer.setStreaming)가 하던 일은 React 상태로 한다.
// 메시지·글 칸의 data-cherrie-part 는 바닐라 그리기(src/js/chat.js)가 다는 것과 같다. 메시지 단추가 품은 메시지를 이 이름표로 찾는다.
import * as React from 'react';
import { Chat, Composer, ChatPanel, icon } from '../../../src/react/index.js';

const { useState, useRef, useEffect } = React;

const Sparkle = () => <span className="cherrie-avatar cherrie-avatar--sm" aria-hidden="true">{icon('sparkle', 'fill')}</span>;

/** Cherrie.chat.message 가 짓는 메시지와 같은 꼴 */
function Msg({ m }) {
  return (
    <Chat.Message variant={m.mine ? 'mine' : undefined} data-cherrie-part="message" data-typing={m.typing ? '' : undefined}>
      {m.mine ? null : <Chat.Avatar><span className="cherrie-avatar cherrie-avatar--sm">{(m.author || '?').slice(0, 1)}</span></Chat.Avatar>}
      {m.mine ? null : <Chat.Head><Chat.Author>{m.author || ''}</Chat.Author><Chat.Time>{m.time || ''}</Chat.Time></Chat.Head>}
      <Chat.Text data-cherrie-part="text">
        {m.typing ? <Chat.Typing aria-label="답을 쓰는 중"><i></i><i></i><i></i></Chat.Typing> : m.text}
        {m.streaming ? <Chat.Caret /> : null}
      </Chat.Text>
      <Chat.Foot>{m.mine && m.time ? <Chat.Time>{m.time}</Chat.Time> : null}</Chat.Foot>
    </Chat.Message>
  );
}

function ComposerBar({ tools, keys }) {
  return (
    <div className="cherrie-composer__bar">
      <div className="cherrie-composer__tools">{tools}</div>
      {keys ? <span className="cherrie-composer__hint cherrie-composer__hint--keys">Enter 보내기 · Shift+Enter 줄바꿈</span> : null}
      <Composer.Send aria-label="보내기">{icon('arrow-up')}</Composer.Send>
      <Composer.Stop data-cherrie-part="stop">멈추기</Composer.Stop>
    </div>
  );
}
const Attach = () => <button type="button" className="cherrie-btn cherrie-btn--ghost cherrie-btn--sm cherrie-btn--icon" aria-label="파일 붙이기">{icon('paperclip')}</button>;

/* ── Chat ── */
function ChatDemo() {
  const [added, setAdded] = useState([]);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  // 공급자의 on<사건> 은 (detail, 이벤트)를 받는다
  function onSend({ text }) {
    setAdded(list => [...list.filter(m => !m.typing), { mine: true, text, time: '14:25' }, { author: '도우미', typing: true }]);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setAdded(list => [...list.filter(m => !m.typing), { author: '도우미', time: '14:25', text: '받았습니다. 미리보기라 실제 답은 하지 않습니다.' }]);
    }, 1200);
  }
  const typingFirst = !added.some(m => m.typing || m.mine);
  return (
    <div className="pv-box" data-example="대화와 입력 칸" data-example-unwrap>
      <Chat>
        <Chat.Root aria-label="대화" id="pv-chat" data-cherrie="chat">
          <Chat.Day>10-19 월요일</Chat.Day>
          <Chat.Message variant="mine" data-cherrie-part="message">
            <Chat.Text data-cherrie-part="text">막힌 요구 중에 기획 결정이 필요한 건 몇 개야?</Chat.Text>
            <Chat.Foot><Chat.Time>14:20</Chat.Time></Chat.Foot>
          </Chat.Message>
          <Chat.Message data-cherrie-part="message">
            <Chat.Avatar><Sparkle /></Chat.Avatar>
            <Chat.Head><Chat.Author>도우미</Chat.Author><Chat.Time>14:20</Chat.Time></Chat.Head>
            <Chat.Text data-cherrie-part="text">4개입니다. 인증 알림을 알림톡과 푸시 중 무엇으로 보낼지, 서류 인증 취소 단추를 어디에 둘지, 카테고리 이름 수정을 허용할지가 남았습니다.</Chat.Text>
            <Chat.Cites>
              <Chat.Cite data-cite="req:212"><b>요구</b><span>인증 알림 보내기</span></Chat.Cite>
              <Chat.Cite data-cite="req:230"><b>요구</b><span>서류 인증 취소</span></Chat.Cite>
              <Chat.Cite data-cite="dec:18"><b>결정</b><span>카테고리 이름 정책</span></Chat.Cite>
            </Chat.Cites>
            <Chat.Foot><Chat.Actions><Chat.Copy data-chat-copy="" aria-label="답 복사" /></Chat.Actions></Chat.Foot>
          </Chat.Message>
          <Chat.Note>김하늘 님이 대화에 들어왔습니다</Chat.Note>
          <Chat.Message data-cherrie-part="message">
            <Chat.Avatar><span className="cherrie-avatar cherrie-avatar--sm" role="img" aria-label="김하늘">김</span></Chat.Avatar>
            <Chat.Head><Chat.Author>김하늘</Chat.Author><Chat.Time>14:23</Chat.Time></Chat.Head>
            <Chat.Text data-cherrie-part="text">알림 방식은 내일 회의에서 정할게요.</Chat.Text>
            <Chat.Foot />
          </Chat.Message>
          <Chat.Message variant="mine" data-cherrie-part="message" data-status="failed">
            <Chat.Text data-cherrie-part="text">좋아요, 회의 뒤에 결정 기록 남겨 주세요.</Chat.Text>
            <Chat.Foot><Chat.Status tone="failed" role="alert">{icon('warning-circle')}보내지 못했습니다 · <Chat.Retry data-cherrie-part="retry">다시 보내기</Chat.Retry></Chat.Status></Chat.Foot>
          </Chat.Message>
          {typingFirst ? (
            <Chat.Message data-cherrie-part="message" data-typing="">
              <Chat.Avatar><Sparkle /></Chat.Avatar>
              <Chat.Head><Chat.Author>도우미</Chat.Author></Chat.Head>
              <Chat.Text data-cherrie-part="text"><Chat.Typing aria-label="답을 쓰는 중"><i></i><i></i><i></i></Chat.Typing></Chat.Text>
            </Chat.Message>
          ) : null}
          {added.map((m, i) => <Msg key={i} m={m} />)}
        </Chat.Root>
      </Chat>
      <div className="pv-foot">
        <Composer onSend={onSend}>
          <Composer.Root id="pv-comp" data-cherrie="composer">
            <Composer.Input placeholder="메시지 입력" aria-label="메시지" />
            <ComposerBar keys tools={<Attach />} />
          </Composer.Root>
        </Composer>
      </div>
    </div>
  );
}

/* ── Composer ── */
function ComposerDemo() {
  const block = (_d, e) => e.preventDefault();
  return (
    <div className="pv-stack">
      <section data-example="기본"><div className="pv-cap">기본 — 글이 길어지면 여덟 줄까지 늘어난다</div>
        <Composer onSend={block}>
          <Composer.Root data-cherrie="composer">
            <Composer.Input placeholder="무엇이든 물어보세요" aria-label="질문" />
            <ComposerBar keys tools={<><Attach /><button type="button" className="cherrie-btn cherrie-btn--ghost cherrie-btn--sm cherrie-btn--icon" aria-label="사진 붙이기">{icon('image')}</button></>} />
          </Composer.Root>
        </Composer>
      </section>
      <section data-example="답이 흘러나오는 중"><div className="pv-cap">답이 흘러나오는 중 — 보내기 대신 멈추기</div>
        <Composer streaming onSend={block}>
          <Composer.Root data-cherrie="composer">
            <Composer.Input placeholder="답을 기다리는 중에도 다음 글을 쓸 수 있습니다" aria-label="질문" />
            <ComposerBar />
          </Composer.Root>
        </Composer>
      </section>
      <section data-example="꺼짐"><div className="pv-cap">꺼짐</div>
        <Composer disabled onSend={block}>
          <Composer.Root data-cherrie="composer">
            <Composer.Input placeholder="보관된 대화에는 쓸 수 없습니다" aria-label="메시지" disabled />
            <div className="cherrie-composer__bar"><div className="cherrie-composer__tools"></div>
              <Composer.Send aria-label="보내기">{icon('arrow-up')}</Composer.Send>
            </div>
          </Composer.Root>
        </Composer>
      </section>
    </div>
  );
}

/* ── ChatPanel ── */
const ANSWER = '미리보기라 실제 자료를 읽지는 않습니다. 답은 이렇게 한 글자씩 흘러나옵니다.'.split(' ');
function ChatPanelDemo() {
  const [msgs, setMsgs] = useState([]);
  const [streaming, setStreaming] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearInterval(timer.current), []);
  // 장면이 CherrieHeadless.get('ask') 로 명령형 API(open·close)를 부른다
  const api = useRef(null);
  useEffect(() => {
    if (!window.CherrieHeadless) return undefined;
    const prev = window.CherrieHeadless;
    window.CherrieHeadless = { ...prev, get: x => (x === 'ask' ? api.current : prev.get(x)) };
    return () => { window.CherrieHeadless = prev; };
  }, []);
  function stop() {
    clearInterval(timer.current);
    setStreaming(false);
    setMsgs(list => list.map(m => (m.streaming ? { ...m, streaming: false } : m)));
  }
  function onSend({ text }) {
    setMsgs(list => [...list, { mine: true, text, time: '14:25' }, { author: '도우미', time: '14:25', text: '', streaming: true }]);
    setStreaming(true);
    let i = 0;
    clearInterval(timer.current);
    timer.current = setInterval(() => {
      if (i >= ANSWER.length) { stop(); return; }
      const word = (i ? ' ' : '') + ANSWER[i++];
      setMsgs(list => list.map(m => (m.streaming ? { ...m, text: m.text + word } : m)));
    }, 140);
  }
  return (
    // 한 겹 감싼다: React 시험 쪽은 #root 바로 아래 .pv-page 에 묶음 간격을 주는데, 이 미리보기에는 그 규칙이 없다
    <div>
      <div className="pv-page"><h1>개발 현황</h1><p>오른쪽 아래 단추로 대화창을 열고 닫는다. 열려 있어도 이 화면은 그대로 쓸 수 있다.</p></div>
      <ChatPanel hidden={false} apiRef={api}>
        <ChatPanel.Launcher aria-controls="ask" data-cherrie="chat-launcher" data-example="여는 단추와 대화창"><Sparkle /> 물어보기</ChatPanel.Launcher>
        {' '}
        <ChatPanel.Root id="ask" data-cherrie="chat-panel" aria-labelledby="ask-t">
          <ChatPanel.Head>
            <Sparkle />
            <ChatPanel.Title id="ask-t">도우미에게 묻기<ChatPanel.Sub>이 화면의 자료로만 답합니다</ChatPanel.Sub></ChatPanel.Title>
            <ChatPanel.Close data-cherrie-close="" aria-label="닫기">{icon('x')}</ChatPanel.Close>
          </ChatPanel.Head>
          <Chat>
            <ChatPanel.List as={Chat.Root} aria-label="대화" id="pv-ask-log" data-cherrie="chat">
              {msgs.length ? null : (
                <Chat.Intro>
                  <p>막힌 곳, 할 일, 기획서에 대해 물어보세요. 모르는 것은 모른다고 답합니다.</p>
                  <Chat.Suggestions>
                    <ChatPanel.Suggest data-chat-suggest="">기획 결정을 기다리는 요구는?</ChatPanel.Suggest>
                    <ChatPanel.Suggest data-chat-suggest="">이번 주에 끝난 할 일은?</ChatPanel.Suggest>
                  </Chat.Suggestions>
                </Chat.Intro>
              )}
              {msgs.map((m, i) => <Msg key={i} m={m} />)}
            </ChatPanel.List>
          </Chat>
          <ChatPanel.Foot>
            <Composer streaming={streaming} onSend={onSend} onStop={stop}>
              <ChatPanel.Composer as={Composer.Root} data-cherrie="composer">
                <ChatPanel.Input as={Composer.Input} placeholder="무엇이든 물어보세요" aria-label="질문" />
                <ComposerBar />
              </ChatPanel.Composer>
            </Composer>
          </ChatPanel.Foot>
        </ChatPanel.Root>
      </ChatPanel>
    </div>
  );
}

export const chatDemos = { Chat: ChatDemo, Composer: ComposerDemo, ChatPanel: ChatPanelDemo };
