// FormLayout 의 React 쪽: 생성 부품(src/react, 대응표에서 생성)으로 components/FormLayout/preview.html 본문을 옮겼다. 입력 부품 묶음(0.2 7단계 input)
// 장면 시험(tools/headless/input/FormLayout.mjs)이 미리보기와 같은 선택자로 누르도록 id 는 미리보기와 같다.
// data-cherrie 는 장면 선택자와 관찰이 미리보기와 같게 읽도록 다는 표시다. React 에서 동작에 쓰이지 않는다.
// 칸·선택 상자·체크 상자·단추는 이 부품의 것이 아니라 정적 마크업이다(각 부품의 클래스).
import * as React from 'react';
import { FormLayout, icon } from '../../../../src/react/index.js';
import { useDemoApi } from './api.js';

const { useState, useEffect } = React;

const CHECKS = [
  { id: 'fl-name', test: v => v.trim() !== '', msg: '이름을 입력해 주세요.' },
  { id: 'fl-mail', test: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), msg: '올바른 이메일 주소를 입력해 주세요.' }
];

/** 미리보기의 체크 상자(정적 마크업) */
function Check({ label, defaultChecked }) {
  return (
    <label className="cherrie-check">
      <input type="checkbox" defaultChecked={defaultChecked} />
      <span className="cherrie-check__box">
        <svg className="cherrie-check__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
        <svg className="cherrie-check__dash" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12" /></svg>
      </span>
      <span>{label}</span>
    </label>
  );
}

/** 붙은 뒤에야 참. 서버 그리기·수화 첫 그리기에서는 거짓이다 */
function useMounted() {
  const [on, set] = useState(false);
  useEffect(() => set(true), []);
  return on;
}

/**
 * 선택 상자(정적 마크업). Control 이면 요약의 순서·링크 이동 대상이 된다.
 * 아직 옮기지 않은 Select 의 옛 스크립트(legacy.js)가 서버 HTML 의 select 를 수화 전에 바꿔 수화가 어긋나므로, 붙은 뒤에 그린다
 */
function Select({ id, options, control }) {
  const Tag = control ? FormLayout.Control : 'select';
  if (!useMounted()) return null;
  return (
    <div className="cherrie-select-wrap">
      <Tag {...(control ? { as: 'select' } : {})} className="cherrie-select" id={id}>{options.map(o => <option key={o}>{o}</option>)}</Tag>
      {icon('caret-down')}
    </div>
  );
}

function Actions({ submit }) {
  return (
    <FormLayout.Actions>
      <button type="reset" className="cherrie-btn cherrie-btn--text">취소</button>
      <button type={submit ? 'submit' : 'button'} className="cherrie-btn cherrie-btn--primary">저장</button>
    </FormLayout.Actions>
  );
}

function ProfileForm() {
  const api = useDemoApi('fl-form');
  const [bad, setBad] = useState(/** @type {Record<string, boolean>} */ ({}));
  const [ok, setOk] = useState(false);
  const onSubmit = e => {
    e.preventDefault();
    const form = e.currentTarget;
    const errs = [];
    const next = {};
    CHECKS.forEach(c => {
      const b = !c.test(form.querySelector(`#${c.id}`).value);
      next[c.id] = b;
      if (b) errs.push({ id: c.id, message: c.msg });
    });
    setBad(next);
    setOk(errs.length === 0);
    if (errs.length) api.current.showSummary(errs);
    else api.current.hideSummary();
  };
  const onReset = () => { api.current.hideSummary(); setOk(false); setBad({}); };
  const invalid = id => (bad[id] ? 'true' : undefined);
  return (
    <FormLayout apiRef={api}>
      <FormLayout.Root data-cherrie="form-layout" id="fl-form" noValidate aria-label="프로필 편집" onSubmit={onSubmit} onReset={onReset}>
        <FormLayout.Summary>
          {icon('warning-circle')}
          <FormLayout.SummaryBody>
            <FormLayout.SummaryTitle>입력을 확인해 주세요</FormLayout.SummaryTitle>
            <FormLayout.SummaryList />
          </FormLayout.SummaryBody>
        </FormLayout.Summary>
        <FormLayout.Group>
          <FormLayout.Legend>기본 정보</FormLayout.Legend>
          <FormLayout.Description>이름과 이메일은 다른 멤버에게 보입니다.</FormLayout.Description>
          <div className="cherrie-field">
            <label className="cherrie-field__label" htmlFor="fl-name">이름</label>
            <FormLayout.Control className="cherrie-input" id="fl-name" name="name" type="text" autoComplete="name" required aria-describedby="fl-name-e" aria-invalid={invalid('fl-name')} />
            <div className="cherrie-field__error" id="fl-name-e" hidden={!bad['fl-name']}>{icon('warning-circle')}<span>이름을 입력해 주세요.</span></div>
          </div>
          <div className="cherrie-field">
            <label className="cherrie-field__label" htmlFor="fl-mail">이메일</label>
            <FormLayout.Control className="cherrie-input" id="fl-mail" name="mail" type="email" autoComplete="email" placeholder="name@example.com" required aria-describedby="fl-mail-h fl-mail-e" aria-invalid={invalid('fl-mail')} />
            <div className="cherrie-field__help" id="fl-mail-h">로그인과 알림에 쓰입니다.</div>
            <div className="cherrie-field__error" id="fl-mail-e" hidden={!bad['fl-mail']}>{icon('warning-circle')}<span>올바른 이메일 주소를 입력해 주세요.</span></div>
          </div>
          <FormLayout.Row>
            <div className="cherrie-field"><label className="cherrie-field__label" htmlFor="fl-role">역할</label>
              <Select id="fl-role" options={['편집자', '관리자', '보기 전용']} control /></div>
            <div className="cherrie-field"><label className="cherrie-field__label" htmlFor="fl-tz">시간대</label>
              <Select id="fl-tz" options={['서울 (UTC+9)', '도쿄 (UTC+9)', '런던 (UTC+0)']} control /></div>
          </FormLayout.Row>
        </FormLayout.Group>
        <FormLayout.Group>
          <FormLayout.Legend>알림</FormLayout.Legend>
          <FormLayout.Description>받을 알림을 고릅니다.</FormLayout.Description>
          <Check label="댓글이 달리면 알림" defaultChecked />
          <Check label="주간 요약 메일" />
        </FormLayout.Group>
        <Actions submit />
        <p className="pv-status" id="fl-ok" role="status" hidden={!ok}>저장했습니다.</p>
      </FormLayout.Root>
    </FormLayout>
  );
}

/** 밀도 견본의 폼 하나(동작 없음. 미리보기는 onsubmit="return false") */
function DensityForm({ density }) {
  return (
    <FormLayout>
      <FormLayout.Root aria-label={`프로필 편집 (${density})`} onSubmit={e => e.preventDefault()}>
        <FormLayout.Group>
          <FormLayout.Legend>기본 정보</FormLayout.Legend>
          <FormLayout.Description>이름과 이메일은 다른 멤버에게 보입니다.</FormLayout.Description>
          <div className="cherrie-field">
            <label className="cherrie-field__label" htmlFor={`dn-name-${density}`}>이름</label>
            <input className="cherrie-input" id={`dn-name-${density}`} type="text" autoComplete="off" />
          </div>
          <div className="cherrie-field">
            <label className="cherrie-field__label" htmlFor={`dn-mail-${density}`}>이메일</label>
            <input className="cherrie-input" id={`dn-mail-${density}`} type="email" autoComplete="off" placeholder="name@example.com" aria-describedby={`dn-mail-h-${density}`} />
            <div className="cherrie-field__help" id={`dn-mail-h-${density}`}>로그인과 알림에 쓰입니다.</div>
          </div>
        </FormLayout.Group>
        <FormLayout.Group>
          <FormLayout.Legend>권한</FormLayout.Legend>
          <FormLayout.Description>이 멤버가 할 수 있는 일을 정합니다.</FormLayout.Description>
          <div className="cherrie-field"><label className="cherrie-field__label" htmlFor={`dn-role-${density}`}>역할</label>
            <Select id={`dn-role-${density}`} options={['편집자', '관리자', '보기 전용']} /></div>
        </FormLayout.Group>
        <Actions submit />
      </FormLayout.Root>
    </FormLayout>
  );
}

const DENSITY = [
  ['compact', 'compact · 촘촘 — 주문 목록·관리 화면'],
  ['regular', 'regular · 보통 — 속성이 없을 때와 같다'],
  ['spacious', 'spacious · 여유 — 블로그·랜딩']
];

export default function FormLayoutDemo() {
  return (
    <>
      <div className="pv-page">
        <section data-example="세로 쌓기">
          <p className="pv-cap">세로 쌓기 — 「저장」을 눌러 보면 오류 요약이 뜨고, 요약의 링크가 해당 칸으로 이동한다</p>
          <div className="cherrie-card"><ProfileForm /></div>
        </section>

        <section data-example="라벨 왼쪽 두 열">
          <p className="pv-cap">라벨 왼쪽 두 열 — 아래 상자의 오른쪽 아래 모서리를 끌어 폭을 줄이면 600px 미만에서 세로로 접힌다</p>
          <div className="pv-resize">
            <div className="cherrie-card">
              <FormLayout>
                <FormLayout.Root orientation="horizontal" aria-label="조직 설정">
                  <div className="cherrie-field"><label className="cherrie-field__label" htmlFor="fh-org">조직 이름</label><input className="cherrie-input" id="fh-org" defaultValue="디자인팀" /><div className="cherrie-field__help">멤버 모두에게 보입니다.</div></div>
                  <div className="cherrie-field"><label className="cherrie-field__label" htmlFor="fh-url">주소</label><input className="cherrie-input" id="fh-url" placeholder="design-team" /><div className="cherrie-field__help">영문 소문자와 숫자, 하이픈만 쓸 수 있습니다.</div></div>
                  <div className="cherrie-field"><label className="cherrie-field__label" htmlFor="fh-lang">언어</label><Select id="fh-lang" options={['한국어', 'English']} /></div>
                  <FormLayout.Actions><button type="button" className="cherrie-btn cherrie-btn--text">취소</button><button type="button" className="cherrie-btn cherrie-btn--primary">저장</button></FormLayout.Actions>
                </FormLayout.Root>
              </FormLayout>
            </div>
          </div>
        </section>
      </div>

      <div className="pv-density" data-example="밀도 세 단계" style={{ display: 'grid', gap: 'var(--cherrie-space-32)', marginTop: 'var(--cherrie-gap-section)', padding: '0 0 var(--cherrie-space-24)', minWidth: 0 }}>
        <p className="pv-cap pv-dcap">밀도 세 단계 · 묶음 사이(gap-section)·칸 사이(gap-block)·이름표와 칸 사이(gap-tight)·입력 칸 높이(control-h)가 함께 바뀐다</p>
        {DENSITY.map(([d, cap]) => (
          <section key={d} data-density={d} aria-label={`폼 ${d}`} className="pv-dset">
            <p className="pv-cap pv-dcap">{cap}</p>
            <DensityForm density={d} />
          </section>
        ))}
      </div>
    </>
  );
}
