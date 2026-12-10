// 입력 부품 묶음(0.2 7단계 input)의 React 쪽이 장면 시험에 명령형 API 를 내놓는 곳.
// 장면은 window.CherrieHeadless.get(<뿌리 id>) 로 API 를 부른다(바닐라 헤드리스 쪽과 같은 선택). demos.jsx 가 단 get 에 이 모음을 잇는다.
import * as React from 'react';

const apis = {};
let chained = false;

function chain() {
  if (chained || typeof window === 'undefined') return;
  chained = true;
  const prev = window.CherrieHeadless && window.CherrieHeadless.get;
  window.CherrieHeadless = { ...(window.CherrieHeadless || {}), get: id => (apis[id] && apis[id].current) || (prev ? prev(id) : null) };
}

/** 공급자의 apiRef 로 준다. 장면 시험이 id 로 찾을 수 있게 모아 둔다 */
export function useDemoApi(id) {
  const ref = React.useRef(null);
  apis[id] = ref;
  React.useEffect(chain, []);
  return ref;
}
