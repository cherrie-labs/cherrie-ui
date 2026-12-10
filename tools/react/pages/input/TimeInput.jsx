// TimeInput 의 React 쪽: 스타일 입힌 부품(src/react, 대응표에서 생성)으로 components/TimeInput/preview.html 본문을 옮겼다.
// 장면 시험(tools/headless/input/TimeInput.mjs)이 미리보기와 같은 선택자로 누르도록 id·data-* 는 미리보기와 같다.
// 목록 단추·목록 상자·폼 값 칸·오류 칸은 생성 부품이 스스로 그린다. 입력 부품 묶음(0.2 7단계 input)
import * as React from 'react';
import { TimeInput } from '../../../../src/react/index.js';
import { useDemoApi } from './api.js';

/** 칸 하나. 옵션(간격·범위·12시간)은 공급자에, 칸의 id·placeholder·꺼짐·읽기 전용은 입력 칸에 준다(미리보기 마크업처럼) */
function Time({ id, inputId, label, placeholder, disabled, readOnly, children, rootProps, ...options }) {
  return (
    <TimeInput {...options}>
      <TimeInput.Root id={id} {...rootProps}>
        <TimeInput.Label htmlFor={inputId}>{label}</TimeInput.Label>
        <TimeInput.InputGroup><TimeInput.Input id={inputId} placeholder={placeholder} disabled={disabled} readOnly={readOnly} /></TimeInput.InputGroup>
        {children}
      </TimeInput.Root>
    </TimeInput>
  );
}

export default function TimeInputDemo() {
  const [meet, setMeet] = React.useState('14:00');
  const errApi = useDemoApi('ti-err');
  // 미리보기는 불러온 뒤 잘못된 값(25:70)이 든 칸을 검사해 오류 문구를 붙인다
  React.useEffect(() => { if (errApi.current) errApi.current.validate(); }, [errApi]);
  return (
    <form className="pv-stack" onSubmit={e => e.preventDefault()}>
      <div className="pv-set" data-example="회의 시각">
        <div className="pv-cap">눌러 보기 — 회의 시각. 목록(30분 간격)에서 고르거나 14:30 · 오후 2:30 처럼 직접 입력한다</div>
        <Time id="ti-meet" inputId="ti-meet-in" label="회의 시각" placeholder="14:30"
          name="meeting_time" step="30" min="09:00" max="18:00" defaultValue="14:00" onValueChange={setMeet}>
          <div className="cherrie-field__help">업무 시간(09:00~18:00) 안에서 고릅니다.</div>
        </Time>
        <p className="pv-out" id="ti-out" role="status">폼 값: meeting_time={meet || '(비어 있음)'}</p>
      </div>

      <div className="pv-grid">
        <Time inputId="ti-12-in" label="12시간 표시 · 15분 간격" placeholder="오후 2:30" rootProps={{ 'data-example': '12시간 표시 · 15분 간격' }}
          hour12="" step="15" defaultValue="14:30" />
        <div data-example="오류" data-example-note="잘못된 값(25:70)이 든 칸에 Cherrie.timeInput.get(id).validate() 를 부르면 오류 문구가 붙는다">
          <Time id="ti-err" inputId="ti-err-in" label="시작 시각" inputValue="25:70" apiRef={errApi} />
        </div>
        <Time inputId="ti-dis-in" label="꺼짐" rootProps={{ 'data-example': '꺼짐' }} defaultValue="09:00" disabled />
        <Time inputId="ti-ro-in" label="읽기 전용" rootProps={{ 'data-example': '읽기 전용' }} defaultValue="09:00" readOnly />
      </div>
    </form>
  );
}
