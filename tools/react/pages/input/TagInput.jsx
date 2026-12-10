// TagInput 의 React 쪽: 스타일 입힌 부품(src/react, 대응표에서 생성)으로 components/TagInput/preview.html 본문을 옮겼다.
// 장면 시험(tools/headless/input/TagInput.mjs)이 미리보기와 같은 선택자로 누르도록 입력 칸·뿌리 id 는 미리보기와 같다. 입력 부품 묶음(0.2 7단계 input)
// 미리보기 끝의 예시 스크립트(저장될 주소 수, 키워드 목록, 붙여넣기 흉내)는 공급자의 onChange 와 apiRef 로 옮겼다.
import * as React from 'react';
import { TagInput } from '../../../../src/react/index.js';
import { DEMO_BUTTON } from './chrome.js';

const { useState, useRef } = React;

const KEYWORDS = ['디자인 시스템', '접근성', '성능', '다크 모드', '아이콘', '타이포그래피', '모션', '반응형'];

/** 필드 묶음 하나. 이름표·도움말(cherrie-field__label·__help)은 이 부품의 대응표 밖이라 손으로 적는다.
 * 자리 글자·설명 id 는 공급자 옵션이다(코어가 태그가 있으면 자리 글자를 비우고, 설명 id 에 오류 문장 id 를 잇는다).
 * 꺼짐·읽기 전용은 미리보기처럼 입력 칸에 단다(코어가 입력 칸의 disabled·readOnly 를 읽는다).
 * 입력 칸·뿌리 id 는 부위 요소(id)와 코어(ids, 오류·목록 id 의 바탕)에 같이 준다 */
function Tags({ rootId, inputId, label, help, helpId, placeholder, source, disabled, readOnly, ...props }) {
  return (
    <TagInput ids={rootId ? { root: rootId, input: inputId } : { input: inputId }} placeholder={placeholder} describedBy={helpId} {...props}>
      <TagInput.Field>
        <label className="cherrie-field__label" htmlFor={inputId}>{label}</label>
        <TagInput.Root id={rootId}>
          <TagInput.Control>
            <TagInput.Input id={inputId} disabled={disabled} readOnly={readOnly} />
          </TagInput.Control>
          {source ? <TagInput.Source>{source.map(k => <TagInput.Option key={k}>{k}</TagInput.Option>)}</TagInput.Source> : null}
        </TagInput.Root>
        {help ? <div className="cherrie-field__help" id={helpId}>{help}</div> : null}
      </TagInput.Field>
    </TagInput>
  );
}

export default function TagInputDemo() {
  const [mailOut, setMailOut] = useState('');
  const [kwOut, setKwOut] = useState('');
  const mail = useRef(null);

  const paste = () => {
    document.getElementById('ti-mail').focus();
    mail.current.add('choi@example.com, jung@example.com, han@example.com'.split(','));
  };

  return (
    <>
      <div className="pv-grid">
        <section data-example="이메일 초대">
          <div className="pv-cap">눌러 보기 — 이메일 초대. Enter·쉼표로 추가하고, 쉼표가 든 글을 붙여넣으면 나뉜다. 최대 5명이다.</div>
          <Tags name="invitees" max={5} validate="email" initial="kim@example.com,lee@example.com,park@example" apiRef={mail}
            onChange={d => setMailOut(`저장될 주소 ${d.values.length}개${d.invalid.length ? ` · 형식 오류 ${d.invalid.length}개` : ''}`)}
            inputId="ti-mail" label="초대할 사람" placeholder="이메일을 입력하고 Enter" helpId="ti-mail-help" help="잘못된 형식의 주소는 붉게 표시되고 저장에서 빠집니다." />
          <div className="pv-out" id="out-mail" role="status">{mailOut}</div>
          <button type="button" className={DEMO_BUTTON} id="ti-paste" onClick={paste}>쉼표 목록 붙여넣기 흉내</button>
        </section>

        <section data-example="키워드">
          <div className="pv-cap">눌러 보기 — 제안 목록이 있는 키워드. 중복은 막힌다.</div>
          <Tags rootId="ti-kw-root" name="keywords" max={8} source={KEYWORDS}
            onChange={d => setKwOut(d.values.length ? `키워드 ${d.values.length}개: ${d.values.join(', ')}` : '')}
            inputId="ti-kw" label="키워드" placeholder="키워드를 입력합니다" helpId="ti-kw-help" help="목록에서 고르거나 직접 입력해 Enter를 누릅니다. 최대 8개입니다." />
          <div className="pv-out" id="out-kw" role="status">{kwOut}</div>
        </section>

        <section data-example="꺼짐 · 읽기 전용">
          <div className="pv-cap">꺼짐 · 읽기 전용</div>
          <div className="pv-stack">
            <Tags initial="접근성,성능" disabled inputId="ti-dis" label="키워드" />
            <Tags initial="디자인 시스템,모션" readOnly inputId="ti-ro" label="키워드" />
          </div>
        </section>
      </div>
      <div className="pv-pad"></div>
    </>
  );
}
