// FileUpload 의 React 쪽: 생성 부품(src/react, 대응표에서 생성)으로 components/FileUpload/preview.html 본문을 옮겼다. 입력 부품 묶음(0.2 7단계 input)
// 장면 시험(tools/headless/input/FileUpload.mjs)이 미리보기와 같은 선택자로 누르도록 id 는 미리보기와 같다.
// data-cherrie 는 장면 선택자와 관찰이 미리보기와 같게 읽도록 다는 표시다. React 에서 동작에 쓰이지 않는다.
import * as React from 'react';
import { Upload, icon } from '../../../../src/react/index.js';
import { useDemoApi } from './api.js';

const { useCallback, useRef } = React;

/** 아이콘 그림(svg) 하나를 부위의 as 로 쓴다. 부위 클래스는 그림의 cherrie-icon 뒤에 붙는다(바닐라 아이콘 런타임과 같은 순서) */
const Glyph = React.forwardRef(function Glyph({ name, className, children, ...rest }, ref) {
  const el = icon(name);
  return React.cloneElement(el, { ...rest, ref, className: [el.props.className, className].filter(Boolean).join(' ') });
});

/** 마크업에 처음부터 있던 행(바닐라는 li 에서 읽는다). React 는 목록을 코어가 그리므로 처음 항목으로 준다 */
const FIRST = {
  row: [
    { key: 'r1', name: '분기 보고서.pdf', size: '2.4MB', progress: 60 },
    { key: 'r2', name: '현장 영상.mov', size: '48.2MB', status: 'error', error: '파일이 너무 큽니다. 10MB 이하로 올려 주세요.' }
  ]
};

function Drop({ title, tabIndex, multiple, dropRef }) {
  return (
    <Upload.Dropzone ref={dropRef}>
      <Upload.Input multiple={multiple} tabIndex={tabIndex} />
      <Upload.Icon as={Glyph} name="upload-simple" />
      <Upload.Title>{title}</Upload.Title>
      <Upload.Hint>PNG, JPG, PDF · 파일당 최대 10MB</Upload.Hint>
    </Upload.Dropzone>
  );
}

/**
 * 끌고 있을 때의 모습만 보이는 견본. 끌기 상태(data-dragging)는 코어가 정하므로 붙은 뒤 dragenter 를 한 번 낸다.
 * 기계가 (다시) 만들어질 때마다 apiRef 가 불린다(StrictMode 는 붙였다 떼었다 다시 붙이며 기계를 새로 만든다).
 * 그 그리기에서 단 처리기가 새 기계를 가리키므로 그때 낸다. 시간으로 기다리지 않는다
 */
function DraggingSample() {
  const drop = useRef(null);
  const onApi = useCallback(api => {
    if (!api) return;
    queueMicrotask(() => {
      if (drop.current) drop.current.dispatchEvent(new DragEvent('dragenter', { dataTransfer: new DataTransfer(), bubbles: true, cancelable: true }));
    });
  }, []);
  return <Upload apiRef={onApi}><Drop title="여기에 놓으세요" tabIndex={-1} dropRef={drop} /></Upload>;
}

export default function FileUploadDemo() {
  const api = useDemoApi('pv-up');
  /* 데모용 가짜 진행. 실제 올리기는 소비자가 onFiles 에서 한다 */
  const onFiles = d => {
    d.rows.forEach(row => {
      let f = 0;
      const t = setInterval(() => {
        if (!row.isConnected) { clearInterval(t); return; }
        f = Math.min(1, f + 0.06 + Math.random() * 0.1);
        api.current.progress(row, f);
        if (f >= 1) clearInterval(t);
      }, 350);
    });
  };
  return (
    <div className="pv-stack">
      <section data-example="파일 올리기">
        <div className="pv-cap">끌어다 놓거나 고른 파일이 목록 행이 된다 (10MB 초과는 오류 행)</div>
        <Upload maxSize={10485760} defaultItems={FIRST} apiRef={api} onFiles={onFiles}>
          <Upload.Root data-cherrie="upload" data-max-size="10485760" id="pv-up">
            <Drop title="파일을 끌어다 놓거나 고르세요" multiple />
            <Upload.List />
          </Upload.Root>
        </Upload>
      </section>
      <section data-example="끌고 있을 때">
        <div className="pv-cap">끌고 있을 때</div>
        <DraggingSample />
      </section>
    </div>
  );
}
