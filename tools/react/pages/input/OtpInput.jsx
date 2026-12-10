// OtpInput 의 React 쪽: 스타일 입힌 부품(src/react, 대응표에서 생성)으로 components/OtpInput/preview.html 본문을 옮겼다.
// 장면 시험(tools/headless/input/OtpInput.mjs)이 미리보기와 같은 선택자로 누르도록 뿌리 id 는 미리보기와 같다. 입력 부품 묶음(0.2 7단계 input)
// 미리보기 끝의 예시 스크립트(확인 중·틀림·다시 보내기·붙여넣기 흉내)는 공급자의 on<사건> 과 apiRef 로 옮겼다.
import * as React from 'react';
import { OtpInput } from '../../../../src/react/index.js';
import { useDemoApi } from './api.js';
import { DEMO_BUTTON } from './chrome.js';

const { useState, useRef } = React;

/** 필드 묶음 하나. 이름표(cherrie-field__label)는 이 부품의 대응표 밖이라 손으로 적는다.
 * 뿌리 id 는 부위 요소(id)와 코어(ids.root, 칸 id 의 바탕)에 같이 준다 */
function Otp({ rootId, labelId, label, help, children, ...props }) {
  return (
    <OtpInput ids={rootId ? { root: rootId } : undefined} {...props}>
      <OtpInput.Field>
        <span className="cherrie-field__label" id={labelId}>{label}</span>
        <OtpInput.Root id={rootId} aria-labelledby={labelId}>{children}</OtpInput.Root>
        {help ? <div className="cherrie-field__help">{help}</div> : null}
      </OtpInput.Field>
    </OtpInput>
  );
}

export default function OtpInputDemo() {
  const [out6, setOut6] = useState('');
  const [out4, setOut4] = useState('');
  const six = useDemoApi('otp6');
  const four = useDemoApi('otp4');
  const tries = useRef(0);

  const onComplete6 = d => {
    setOut6('확인하는 중입니다.');
    setTimeout(() => {
      if (d.value === '123456') { setOut6('인증했습니다.'); return; }
      tries.current += 1;
      setOut6('');
      six.current.setError(`인증번호가 맞지 않습니다. 남은 시도는 ${Math.max(0, 5 - tries.current)}회입니다.`);
    }, 500);
  };
  const onResend6 = () => {
    setOut6('인증번호를 다시 보냈습니다.');
    six.current.reset();
    six.current.startTimer(180);
  };
  const onComplete4 = d => {
    if (d.value === '4829') { setOut4('확인했습니다.'); return; }
    setOut4('');
    four.current.setError('번호가 맞지 않습니다. 4자리를 다시 입력해 주세요.');
  };
  // 미리보기는 오류가 없을 때(data-error 가 없을 때) 알림을 지운다. 칸이 바뀌면 코어가 오류를 지우므로 바뀔 때마다 지운다
  const onChange4 = () => setOut4('');

  // 클립보드 권한 없이 붙여넣기를 시험해 볼 수 있게 한다. 칸 id 는 <뿌리 id>-c<n> 이다
  const fakePaste = () => {
    const cell = document.getElementById('otp6-c0');
    cell.focus();
    const dt = new DataTransfer();
    dt.setData('text', '123456');
    cell.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
  };

  return (
    <div className="pv-grid">
      <section data-example="6자리">
        <div className="pv-cap">눌러 보기 — 6자리. 숫자를 치면 다음 칸으로 넘어가고, 붙여넣으면 한 번에 채워진다. 맞는 번호는 123456이다.</div>
        <Otp rootId="otp6" length={6} name="code" timer={180} hasTimer apiRef={six} onComplete={onComplete6} onResend={onResend6}
          labelId="otp6-l" label="인증번호 6자리" help="문자로 받은 인증번호를 입력해 주세요.">
          <OtpInput.ResendRow>
            <span>남은 시간 <OtpInput.Timer>03:00</OtpInput.Timer></span>
            <OtpInput.Resend disabled>다시 보내기</OtpInput.Resend>
          </OtpInput.ResendRow>
        </Otp>
        <div className="pv-out" id="out-otp6" role="status">{out6}</div>
        <button type="button" className={DEMO_BUTTON} id="otp-fake-paste" onClick={fakePaste}>「123456」 붙여넣기 흉내</button>
      </section>

      <section data-example="4자리">
        <div className="pv-cap">눌러 보기 — 4자리. 번호는 4829다.</div>
        <Otp rootId="otp4" length={4} name="pin" apiRef={four} onComplete={onComplete4} onChange={onChange4} labelId="otp4-l" label="확인 번호 4자리" />
        <div className="pv-out" id="out-otp4" role="status">{out4}</div>
      </section>

      <section data-example="오류">
        <div className="pv-cap">오류</div>
        <Otp length={6} defaultValue="482915" invalid="인증번호가 맞지 않습니다. 다시 확인해 주세요." labelId="otp-err-l" label="인증번호 6자리" />
      </section>

      <section data-example="꺼짐 · 읽기 전용">
        <div className="pv-cap">꺼짐 · 읽기 전용</div>
        <div className="pv-stack">
          <Otp length={4} disabled labelId="otp-dis-l" label="인증번호 4자리" />
          <Otp length={4} defaultValue="7301" readOnly labelId="otp-ro-l" label="인증번호 4자리" />
        </div>
      </section>
    </div>
  );
}
