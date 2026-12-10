// TextField 의 React 쪽: 생성 부품 FieldValidate(src/react, 대응표에서 생성)로 components/TextField/preview.html 본문을 옮겼다. 입력 부품 묶음(0.2 7단계 input)
// 장면 시험(tools/headless/input/TextField.mjs)이 미리보기와 같은 선택자로 누르도록 id 는 미리보기와 같다.
// 위 가입 폼만 헤드리스 부품(폼 검사)이다. 아래 「칸 모양과 상태」는 정적 마크업이다(TextField 의 정적 부품은 cherrie/port-static 이 옮긴다).
// data-cherrie·data-cherrie-part="field" 는 헤드리스 쪽 미리보기와 같은 DOM 이 되게 다는 표시다. React 에서 오류 칸은 칸 바로 뒤에 그려진다.
import * as React from 'react';
import { FieldValidate, icon } from '../../../../src/react/index.js';

const { useState } = React;

export default function TextFieldDemo() {
  const [done, setDone] = useState('');
  const onSubmit = e => {
    // 틀린 칸이 있으면 폼 검사가 잡기 단계에서 멈춰 여기까지 오지 않는다
    if (e.defaultPrevented) { setDone(''); return; }
    e.preventDefault();
    setDone('가입 신청을 보냈습니다.');
  };
  return (
    <div className="pv-col">
      <FieldValidate>
        <FieldValidate.Form className="cherrie-stack cherrie-stack--16" id="pv-form" data-cherrie="field-validate" data-example="가입 폼 검사" onSubmit={onSubmit}>
          <div className="pv-cap" style={{ margin: 0 }}>가입 폼 검사 — 비워 두고 「가입하기」를 누르면 오류가 흔들리며 나타난다</div>
          <div className="cherrie-field" data-cherrie-part="field">
            <label className="cherrie-field__label" htmlFor="su-name">이름</label>
            <FieldValidate.Control className="cherrie-input" id="su-name" name="name" type="text" autoComplete="name" required />
          </div>
          <div className="cherrie-field" data-cherrie-part="field">
            <label className="cherrie-field__label" htmlFor="su-mail">이메일</label>
            <FieldValidate.Control className="cherrie-input" id="su-mail" name="mail" type="email" autoComplete="email" placeholder="name@example.com" required />
          </div>
          <div className="pv-row">
            <button type="submit" className="cherrie-btn cherrie-btn--primary">가입하기</button>
            <span className="pv-cap" id="pv-done" role="status">{done}</span>
          </div>
        </FieldValidate.Form>
      </FieldValidate>
      <section>
        <div className="pv-group">칸 모양과 상태 — 기본 · 선택 항목 · 오류 · 꺼짐 · 여러 줄 · 아이콘 · 폭</div>
        <div className="pv-fields">
          <div className="cherrie-field" data-example="기본">
            <label className="cherrie-field__label" htmlFor="tf-name">이름</label>
            <input className="cherrie-input" id="tf-name" type="text" placeholder="홍길동" />
          </div>

          <div className="cherrie-field" data-example="선택 항목과 도움말">
            <label className="cherrie-field__label" htmlFor="tf-help">이메일 <span className="cherrie-field__opt">(선택)</span></label>
            <input className="cherrie-input" id="tf-help" type="email" placeholder="name@example.com" aria-describedby="tf-help-d" />
            <div className="cherrie-field__help" id="tf-help-d">결제 영수증을 받을 주소입니다.</div>
          </div>

          <div className="cherrie-field" data-example="오류">
            <label className="cherrie-field__label" htmlFor="tf-err">이메일</label>
            <input className="cherrie-input" id="tf-err" type="email" defaultValue="name@" aria-invalid="true" aria-describedby="tf-err-d" />
            <div className="cherrie-field__error" id="tf-err-d">
              {icon('warning-circle')}
              <span>올바른 이메일 주소를 입력해 주세요.</span>
            </div>
          </div>

          <div className="cherrie-field" data-example="꺼짐">
            <label className="cherrie-field__label" htmlFor="tf-dis">조직 이름</label>
            <input className="cherrie-input" id="tf-dis" type="text" defaultValue="디자인팀" disabled aria-describedby="tf-dis-d" />
            <div className="cherrie-field__help" id="tf-dis-d">관리자만 바꿀 수 있습니다.</div>
          </div>

          <div className="cherrie-field" data-example="여러 줄과 글자 수">
            <label className="cherrie-field__label" htmlFor="tf-area">메모</label>
            <textarea className="cherrie-input" id="tf-area" rows={3} maxLength={200} aria-describedby="tf-area-c" defaultValue="회의 전에 자료를 먼저 공유합니다." />
            <div className="cherrie-field__count" id="tf-area-c">17 / 200</div>
          </div>

          <div className="cherrie-field" data-example="아이콘 든 칸">
            <label className="cherrie-field__label" htmlFor="tf-search">검색</label>
            <div className="cherrie-input-wrap">
              {icon('magnifying-glass')}
              <input className="cherrie-input" id="tf-search" type="search" placeholder="프로젝트 이름으로 찾기" />
            </div>
          </div>

          <div className="cherrie-field cherrie-field--short" data-example="짧은 칸(--short)">
            <label className="cherrie-field__label" htmlFor="tf-zip">우편번호</label>
            <input className="cherrie-input" id="tf-zip" inputMode="numeric" autoComplete="postal-code" />
          </div>

          <div className="cherrie-field cherrie-field--medium" data-example="중간 칸(--medium)">
            <label className="cherrie-field__label" htmlFor="tf-tel">휴대폰 번호</label>
            <input className="cherrie-input" id="tf-tel" type="tel" autoComplete="tel" />
          </div>
        </div>
      </section>
    </div>
  );
}
