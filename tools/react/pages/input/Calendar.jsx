// Calendar 의 React 쪽: 생성 부품으로 components/Calendar/preview.html 본문을 옮겼다. 입력 부품 묶음(0.2 7단계 input)
// data-cherrie 는 장면 선택자와 관찰(observe 의 inputs)이 미리보기와 같게 읽도록 다는 표시다. React 에서 동작에 쓰이지 않는다.
import * as React from 'react';
import { Calendar } from '../../../../src/react/index.js';
import { today, toISO, parseISO, fullName } from '../../../../src/headless/core/date.js';

const { useState } = React;
/** 오늘(문서의 기준 시각을 따른다). 서버 그리기에서는 기기 시계 */
const todayISO = () => toISO(today({ now: typeof document !== 'undefined' ? document.documentElement.getAttribute('data-cherrie-now') : null }));

export default function CalendarDemo() {
  const [book, setBook] = useState('아직 없음');
  const [range, setRange] = useState('2026-10-12 ~ 2026-10-20');
  return (
    <div className="pv-stack">
      <div className="pv-row">
        <div className="pv-set" data-example="예약일 고르기">
          <div className="pv-cap">눌러 보기 — 예약일 고르기 (주말은 쉬고, 오늘부터 고를 수 있음)</div>
          <div className="pv-card">
            <Calendar weekends weekStart="1" min={todayISO()} onChange={d => setBook(fullName(parseISO(d.value)))}>
              <Calendar.Root id="cal-book" data-cherrie="calendar" />
            </Calendar>
          </div>
          <p className="pv-out" id="out-book" role="status">고른 날: <strong>{book}</strong></p>
        </div>

        <div className="pv-set" data-example="기간 고르기">
          <div className="pv-cap">눌러 보기 — 기간 고르기 (시작을 누르고 마우스를 옮기면 범위가 미리 보임)</div>
          <div className="pv-card">
            <Calendar mode="range" start="2026-10-12" end="2026-10-20" onChange={s => setRange(s.complete ? `${s.start} ~ ${s.end}` : `${s.start} ~ 종료일을 고르세요`)}>
              <Calendar.Root id="cal-range" data-cherrie="calendar" />
            </Calendar>
          </div>
          <p className="pv-out" id="out-range" role="status">기간: <strong>{range}</strong></p>
        </div>
      </div>

      <div className="pv-row">
        <div className="pv-set" data-example="선택된 날과 오늘 표시">
          <div className="pv-cap">선택된 날과 오늘 표시</div>
          <div className="pv-card"><Calendar defaultValue="2026-10-17"><Calendar.Root data-cherrie="calendar" /></Calendar></div>
        </div>
        <div className="pv-set" data-example="고를 수 있는 범위">
          <div className="pv-cap">고를 수 있는 범위 2026-10-08 ~ 10-28</div>
          <div className="pv-card"><Calendar defaultValue="2026-10-15" min="2026-10-08" max="2026-10-28"><Calendar.Root data-cherrie="calendar" /></Calendar></div>
        </div>
        <div className="pv-set" data-example="꺼짐">
          <div className="pv-cap">꺼짐</div>
          <div className="pv-card"><Calendar defaultValue="2026-10-17"><Calendar.Root data-cherrie="calendar" aria-disabled="true" /></Calendar></div>
        </div>
      </div>

      <div className="pv-set" data-example="두 달 나란히">
        <div className="pv-cap">두 달 나란히 (기간 고르기의 팝오버가 쓰는 모양). 화면 폭 600px 미만에서는 위아래로 쌓인다</div>
        <div className="pv-card"><Calendar mode="range" months="2" start="2026-10-27" end="2026-11-05"><Calendar.Root data-cherrie="calendar" /></Calendar></div>
      </div>
    </div>
  );
}
