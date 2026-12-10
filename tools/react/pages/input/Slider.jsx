// Slider 의 React 쪽: 스타일 입힌 부품(src/react, 대응표에서 생성)으로 components/Slider/preview.html 본문을 옮겼다.
// 장면 시험(tools/headless/input/Slider.mjs)이 미리보기와 같은 선택자로 누르도록 id 는 미리보기와 같다. 입력 부품 묶음(0.2 7단계 input)
import * as React from 'react';
import { Slider } from '../../../../src/react/index.js';

/** 미리보기의 막대 하나. 범위(min·max)·단위·쉼표는 공급자에, 걸음(step)은 범위 칸에 준다. 처음 값은 비제어 defaultValue */
function Bar({ id, label, min, max, step, value, unit, format, scale, disabled }) {
  return (
    <Slider unit={unit} format={format} min={min} max={max} defaultValue={value}>
      <Slider.Root>
        <Slider.Header>
          <Slider.Label htmlFor={id}>{label}</Slider.Label>
          <Slider.Value htmlFor={id} />
        </Slider.Header>
        <Slider.Input id={id} step={step} disabled={disabled} />
        <Slider.Scale><span>{scale[0]}</span><span>{scale[1]}</span></Slider.Scale>
      </Slider.Root>
    </Slider>
  );
}

export default function SliderDemo() {
  return (
    <div className="pv-stack">
      <section data-example="끌어서 값이 바뀐다">
        <div className="pv-cap">끌어서 값이 바뀐다</div>
        <div className="cherrie-stack cherrie-stack--24">
          <Bar id="vol" label="볼륨" min="0" max="100" value={40} unit="%" scale={['0', '100']} />
          <Bar id="price" label="최대 가격" min="1000" max="50000" step="1000" value={20000} unit="원" format="comma" scale={['1,000원', '50,000원']} />
        </div>
      </section>
      <section data-example="꺼짐">
        <div className="pv-cap">꺼짐</div>
        <Bar id="off" label="밝기" min="0" max="100" value={70} unit="%" scale={['0', '100']} disabled />
      </section>
    </div>
  );
}
