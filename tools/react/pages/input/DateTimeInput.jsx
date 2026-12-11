// DateTimeInput 의 React 쪽: 생성 부품으로 components/DateTimeInput/preview.html 본문을 옮겼다. 입력 부품 묶음(0.2 7단계 input)
// 묶음 부품은 안쪽 부품을 부르지 않는다. 안쪽 DateInput·TimeInput 은 작성자가 줄(Row) 안에 놓고, 한 요소가 두 부품의 부위를 함께 맡게
// as 로 잇는다(바깥 묶음의 dateHost·dateField 부위 = 안쪽 부품의 뿌리·칸). 두 부위가 같은 클래스를 주면 한 번만 붙는다(cx).
// 장면 시험(tools/headless/input/DateTimeInput.mjs)이 미리보기와 같은 선택자로 누르도록 id·data-example 은 미리보기와 같다.
// data-cherrie 는 관찰(observe 의 inputs)이 뿌리를 미리보기와 같은 이름으로 적게 다는 표시다. React 에서 동작에 쓰이지 않는다.
import * as React from 'react';
import { DateTimeInput, DateInput, TimeInput } from '../../../../src/react/index.js';

const { useState } = React;

/** 날짜·시각 두 칸. 처음 값·꼴·빠른 고르기·걸음은 안쪽 부품의 옵션이다 */
function Row({ date = {}, time = {}, datePlaceholder = 'YYYY-MM-DD', timePlaceholder = '14:30' }) {
  return (
    <DateTimeInput.Row>
      <DateInput {...date}>
        <DateTimeInput.DateInput as={DateInput.Root} data-cherrie="date-input">
          <DateInput.InputGroup>
            <DateTimeInput.DateField as={DateInput.Input} aria-label="날짜" placeholder={datePlaceholder} />
          </DateInput.InputGroup>
        </DateTimeInput.DateInput>
      </DateInput>
      <TimeInput {...time}>
        <DateTimeInput.TimeInput as={TimeInput.Root} data-cherrie="time-input">
          <TimeInput.InputGroup>
            <DateTimeInput.TimeField as={TimeInput.Input} aria-label="시각" placeholder={timePlaceholder} />
          </TimeInput.InputGroup>
        </DateTimeInput.TimeInput>
      </TimeInput>
    </DateTimeInput.Row>
  );
}

// 저장된 값: 안쪽 두 칸은 제 처음 값을 갖고, 바깥 묶음은 그 두 값(dateValue·timeValue)에서 합친 값을 시작한다(미리보기의 data-value 와 같다)
const SAVED = { date: { defaultValue: '2026-10-17' }, time: { defaultValue: '14:30' } };
const SAVED_OUTER = { dateValue: '2026-10-17', timeValue: '14:30' };

export default function DateTimeInputDemo() {
  const [out, setOut] = useState('폼 값: (비어 있음)');
  return (
    <form className="pv-stack" onSubmit={e => e.preventDefault()}>
      <div className="pv-set" data-example="회의 일정">
        <div className="pv-cap">눌러 보기 — 회의 일정. 날짜와 시각을 모두 고르면 폼 값이 하나로 합쳐진다</div>
        <DateTimeInput name="starts_at" required onChange={d => setOut(`폼 값: starts_at=${d.value || '(비어 있음)'}`)}>
          <DateTimeInput.Root id="dt-meet" data-cherrie="datetime-input">
            <DateTimeInput.Label>회의 시작</DateTimeInput.Label>
            <Row date={{ quick: 'today,tomorrow' }} time={{ step: '30' }} />
            <DateTimeInput.Description>참석자 모두에게 이 시간대 기준으로 안내합니다.</DateTimeInput.Description>
          </DateTimeInput.Root>
        </DateTimeInput>
        <p className="pv-out" id="dt-out" role="status">{out}</p>
      </div>

      <DateTimeInput {...SAVED_OUTER} hour12 format="long">
        <DateTimeInput.Root data-cherrie="datetime-input" data-example="12시간 표시 · 긴 날짜 꼴">
          <DateTimeInput.Label>12시간 표시 · 긴 날짜 꼴</DateTimeInput.Label>
          <Row date={{ ...SAVED.date, format: 'long' }} time={{ ...SAVED.time, hour12: 'true' }} datePlaceholder="2026년 10월 17일" timePlaceholder="오후 2:30" />
        </DateTimeInput.Root>
      </DateTimeInput>

      <DateTimeInput {...SAVED_OUTER} disabled>
        <DateTimeInput.Root data-cherrie="datetime-input" data-example="꺼짐">
          <DateTimeInput.Label>꺼짐</DateTimeInput.Label>
          <Row {...SAVED} />
        </DateTimeInput.Root>
      </DateTimeInput>

      <DateTimeInput {...SAVED_OUTER} readOnly>
        <DateTimeInput.Root data-cherrie="datetime-input" data-example="읽기 전용">
          <DateTimeInput.Label>읽기 전용</DateTimeInput.Label>
          <Row {...SAVED} />
        </DateTimeInput.Root>
      </DateTimeInput>
    </form>
  );
}
