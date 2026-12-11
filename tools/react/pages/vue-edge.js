// Vue 템플릿 꼴(문자열 템플릿을 런타임 컴파일러로): 케밥 이름(default-open), 값 없는 참(defaultOpen), v-model:open.
// 시험(test-react.mjs --only vue)이 window.T 를 읽는다. 묶을 때 vue 를 컴파일러가 든 판(vue.esm-bundler.js)으로 바꾼다
import { createApp, ref } from 'vue';
import { Dialog, CherrieRoot } from '../../../src/vue/index.js';
import { createComponent } from '../../../src/headless/vue/index.js';
import { numberInput } from '../../../src/headless/core/index.js';

const log = [];
window.T = { log };
const app = createApp({
  setup() {
    const open = ref(false);
    window.T.setOpen = v => { open.value = v; };
    return { open, log: v => log.push(`model:${v}`) };
  },
  template: `
    <cherrie-root>
      <c-dialog default-open><c-dialog-overlay id="v-kebab" aria-label="케밥"><button type="button">안</button></c-dialog-overlay></c-dialog>
      <c-dialog defaultOpen><c-dialog-overlay id="v-short" aria-label="값 없는 참"><button type="button">안</button></c-dialog-overlay></c-dialog>
      <c-dialog v-model:open="open" @update:open="log">
        <c-dialog-trigger id="v-model-open">열기</c-dialog-trigger>
        <c-dialog-overlay id="v-model" aria-label="v-model"><c-dialog-close id="v-model-close">닫기</c-dialog-close></c-dialog-overlay>
      </c-dialog>
      <output id="v-model-state">{{ open }}</output>
      <c-num><c-num-input id="v-inv-author" aria-invalid="true" aria-label="작성자가 틀렸다고 표시" /></c-num>
      <c-num><c-num-input id="v-inv-core" aria-label="표시 없음" /></c-num>
    </cherrie-root>`
});
app.component('CherrieRoot', CherrieRoot);
app.component('CDialog', Dialog);
// 부위 이름을 등록 이름으로 잇는다(Dialog.Overlay → c-dialog-overlay)
Object.entries(Dialog).forEach(([name, part]) => {
  if (/^[A-Z]/.test(name) && name !== 'Headless') app.component(`CDialog${name}`, part);
});
// aria-invalid 합치기(dom/attr-merge.js)를 보는 헤드리스 숫자 칸
const N = createComponent(numberInput);
app.component('CNum', N);
app.component('CNumInput', N.Input);
app.mount('#a');
setTimeout(() => document.documentElement.setAttribute('data-react-ready', ''), 100);

// 7단계 묶음 E: 생성 Vue 부품 Table.Wrap 의 넘침 표시(헤드리스 overflow)
import { h } from 'vue';
import { Table as VTable } from '../../../src/vue/index.js';
{
  const host = document.createElement('div');
  document.body.append(host);
  const box = { width: '200px', height: '120px', overflow: 'auto' };
  const wide = { width: '600px', height: '300px' };
  createApp({
    render: () => h(VTable.Wrap, { id: 'v-wo-wrap', style: box }, { default: () => [h(VTable, { style: wide }, { default: () => [h('tbody', null, [h('tr', null, [h('td', null, '넓은 표')])])] })] })
  }).mount(host);
}
