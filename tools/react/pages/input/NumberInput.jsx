// NumberInput 의 React 쪽: 스타일 입힌 부품(src/react, 대응표에서 생성)으로 components/NumberInput/preview.html 본문을 옮겼다.
// 장면 시험(tools/headless/input/NumberInput.mjs)이 미리보기와 같은 선택자로 누르도록 id·data-* 는 미리보기와 같다.
// ＋·－ 단추·단위 글자·폼 값 칸·오류 칸은 생성 부품이 스스로 그린다. 입력 부품 묶음(0.2 7단계 input)
import * as React from 'react';
import { NumberInput } from '../../../../src/react/index.js';

const comma = n => (n == null ? '비어 있음' : String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','));

/** 필드 하나. 범위·단계·단위·이름은 공급자에, 칸의 id·꺼짐·읽기 전용·설명 연결은 입력 칸에 준다(미리보기 마크업처럼) */
function Num({ id, label, help, helpId, size, style, disabled, readOnly, ...options }) {
  return (
    <NumberInput {...options}>
      <NumberInput.Field>
        <label className="cherrie-field__label" htmlFor={id}>{label}</label>
        <NumberInput.Root size={size} style={style} data-name={options.name}>
          <NumberInput.Input id={id} type="text" aria-describedby={helpId} disabled={disabled} readOnly={readOnly} />
        </NumberInput.Root>
        {help ? <div className="cherrie-field__help" id={helpId}>{help}</div> : null}
      </NumberInput.Field>
    </NumberInput>
  );
}

export default function NumberInputDemo() {
  const [qty, setQty] = React.useState('');
  const [price, setPrice] = React.useState('');
  return (
    <div className="pv-grid">
      <section data-example="수량">
        <div className="pv-cap">눌러 보기 — 수량. 단추를 누르고 있으면 계속 변한다. 위아래 화살표·PageUp/Down·Home/End도 된다.</div>
        <Num id="ni-qty" label="수량" help="0개에서 20개까지 담을 수 있습니다." helpId="ni-qty-help"
          min="0" max="20" step="1" unit="개" name="qty" defaultValue={3}
          onChange={d => setQty(`값: ${comma(d.value)}개`)} />
        <div className="pv-out" id="out-qty" role="status">{qty}</div>
      </section>

      <section data-example="금액">
        <div className="pv-cap">눌러 보기 — 금액. 천 단위 쉼표는 칸을 벗어나면 붙고, 입력 중에는 원값이다. 범위 밖 값을 넣으면 값은 남고 오류가 보인다.</div>
        <Num id="ni-price" label="결제 금액" help="1,000원 단위로 바뀝니다." helpId="ni-price-help"
          min="1000" max="1000000" step="1000" pageStep="10000" unit="원" name="price" defaultValue={25000}
          onChange={d => setPrice(`값: ${comma(d.value)}${d.valid ? '' : ' (범위 밖)'}`)} />
        <div className="pv-out" id="out-price" role="status">{price}</div>
      </section>

      <section data-example="소수와 백분율">
        <div className="pv-cap">소수와 백분율</div>
        <Num id="ni-rate" label="할인율" min="0" max="100" step="0.5" unit="%" defaultValue={12.5} />
      </section>

      <section data-example="오류">
        <div className="pv-cap">오류 — 범위 밖 값이 들어 있다</div>
        <Num id="ni-err" label="최소 주문 금액" min="1000" max="1000000" step="1000" unit="원" defaultValue={200} />
      </section>

      <section data-example="크기">
        <div className="pv-cap">크기 — 작게</div>
        <Num id="ni-sm" label="인원" size="sm" style={{ maxWidth: '200px' }} min="1" max="10" unit="명" defaultValue={2} />
      </section>

      <section data-example="꺼짐 · 읽기 전용">
        <div className="pv-cap">꺼짐 · 읽기 전용</div>
        <div className="pv-stack">
          <Num id="ni-dis" label="수량" min="0" unit="개" defaultValue={5} disabled />
          <Num id="ni-ro" label="수량" min="0" unit="개" defaultValue={1200} readOnly />
        </div>
      </section>
    </div>
  );
}
