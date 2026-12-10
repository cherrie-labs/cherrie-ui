// Vue 증명: 대응표 + Vue 틀로 만든 스타일 입힌 FilterBar(src/vue)로 FilterBar 미리보기를 옮긴다. React 데모(demos.jsx 의 FilterBarDemo)와 같은 마크업.
// 템플릿 컴파일러 없이 h() 로 쓴다. 칩은 Vue 상태(ref)로 하나만 눌린다. 시험 장면이 window.pvAddFilterControls 로 「조건」 묶음을 더한다.
import { createApp, h, ref, nextTick, defineComponent } from 'vue';
import { FilterBar, MultiSelect, addIcons, icon } from '../../../src/vue/index.js';
import icons from '../.build/demo-icons.json';

addIcons(icons);

/** 칩 묶음 하나(Vue 상태). items: [글자, 수?] */
const FilterChips = defineComponent({
  props: { items: { type: Array, required: true }, dflt: { type: Boolean, default: true } },
  setup(props) {
    const on = ref(0);
    return () => props.items.map(([t, n], i) => h('button', {
      key: t, type: 'button', class: 'cherrie-tag cherrie-tag--filter', 'aria-pressed': String(i === on.value),
      'data-default': props.dflt && i === 0 ? '' : undefined, onClick: () => { on.value = i; }
    }, n !== undefined ? [t, ' ', h('span', { class: 'cherrie-tag__n' }, n)] : [t]));
  }
});

const exportBtn = () => h('button', { type: 'button', class: 'cherrie-btn cherrie-btn--secondary cherrie-btn--sm' }, [icon('export'), h(FilterBar.ActionLabel, null, () => '내보내기')]);
const search = (ph, label) => h(FilterBar.Search, null, () => [icon('magnifying-glass'), h('input', { class: 'cherrie-input cherrie-input--sm', type: 'search', placeholder: ph, 'aria-label': label })]);

/** 시험 장면이 더하는 묶음(선택 상자·체크 칸·슬라이더·MultiSelect). 바닐라·React 쪽 마크업과 같다 */
const controls = () => h(FilterBar.Group, { 'aria-label': '조건', 'data-narrow': 'sheet' }, () => [
  h(FilterBar.Label, null, () => '조건'),
  h('select', { 'aria-label': '창고' }, [h('option', { selected: true }, '전체 창고'), h('option', null, '서울'), h('option', null, '부산')]),
  h('label', { class: 'cherrie-checkbox' }, [h('input', { type: 'checkbox', 'aria-label': '재고 있음만' }), ' 재고 있음만']),
  // 처음 값만 속성으로 준다. value 를 prop 으로 주면 Vue 가 다시 그릴 때마다 옮긴 값을 50 으로 되돌린다(바닐라·React 의 비제어 칸과 같게)
  h('input', { type: 'range', min: '0', max: '100', 'aria-label': '최소 금액', onVnodeBeforeMount: vn => { vn.el.setAttribute('value', '50'); } }),
  h(MultiSelect, { placeholder: '택배사', ids: { input: 'fb-ms' } }, () => [
    h(MultiSelect.Field, { id: 'fb-ms-root', 'data-cherrie': 'multi-select' }, () => [
      h(MultiSelect.InputGroup, null, () => [h(MultiSelect.Tags, null, () => [h(MultiSelect.Input, { id: 'fb-ms', 'aria-label': '택배사' })])]),
      h(MultiSelect.Source, null, () => [['c0', '한진'], ['c1', '우체국'], ['c2', '로젠']].map(([v, l]) => h(MultiSelect.Option, { key: v, value: v }, () => l)))
    ])
  ])
]);

const App = defineComponent({
  setup() {
    const extra = ref(false);
    // 바닐라 쪽은 바를 뺐다 넣는 사이에 더한다. Vue 는 상태를 바꾸고 그려질 때까지 기다리지 않는다(장면이 다음 걸음 전에 기다린다)
    window.pvAddFilterControls = () => { extra.value = true; return nextTick(); };
    // 경계(PR #118 반대 검토 1): 시트가 열린 채 「결제 수단」을 끄고, 옮겨 간 묶음 앞에 새 묶음을 넣는다. 묶음에 key 를 준다(없으면 Vue 가 자리 차례로 짝지어 옮겨 간 묶음의 인스턴스를 새 묶음에 다시 쓴다)
    const pay = ref(true), front = ref(false);
    window.pvFilterEdge = { hidePay: () => { pay.value = false; return nextTick(); }, front: () => { front.value = true; return nextTick(); } };
    return () => h('div', { class: 'pv-stack' }, [
      h('section', { 'data-example': '찾기 · 거르기 · 동작' }, [
        h('div', { class: 'pv-cap' }, '찾기 · 거르기 ←16→ … 동작은 오른쪽 끝'),
        h(FilterBar, null, () => [h(FilterBar.Root, { 'aria-label': '할 일 도구' }, () => [
          search('제목으로 찾기', '할 일 찾기'),
          h(FilterBar.Group, { class: 'cherrie-tag-group', 'aria-label': '상태로 거르기', 'data-narrow': 'sheet' }, () => [h(FilterChips, { items: [['전체', '83'], ['진행 중', '12'], ['막힘', '29']] })]),
          h(FilterBar.Actions, null, () => [exportBtn()])
        ])])
      ]),
      h('section', { 'data-example': '정렬 구분선' }, [
        h('div', { class: 'pv-cap' }, '거르기와 정렬을 세로선으로 더 가른다'),
        h('div', { class: 'cherrie-filter-bar', role: 'group', 'aria-label': '기획서 도구' }, [
          h('div', { class: 'cherrie-tag-group cherrie-filter-bar__group', role: 'group', 'aria-label': '거르기' }, [h(FilterChips, { items: [['전체'], ['막힘 있음'], ['P0 있음']] })]),
          h('hr', { class: 'cherrie-filter-bar__sep', 'aria-orientation': 'vertical' }),
          h('div', { class: 'cherrie-tag-group cherrie-filter-bar__group', role: 'group', 'aria-label': '정렬' }, [h('span', { class: 'cherrie-filter-bar__label' }, '정렬'), h(FilterChips, { items: [['기본'], ['막힘순']], dflt: false })]),
          h('div', { class: 'cherrie-filter-bar__actions' }, [
            h('button', { type: 'button', class: 'cherrie-btn cherrie-btn--text cherrie-btn--sm' }, '조건 지우기'),
            h('button', { type: 'button', class: 'cherrie-btn cherrie-btn--secondary cherrie-btn--sm' }, '내보내기')
          ])
        ])
      ]),
      h('section', { 'data-example': '390px 틀' }, [
        h('div', { class: 'pv-cap' }, '390px 틀 — 첫 줄에 [검색 칸][필터 N][동작 아이콘]만 남는다. 「필터」를 누르면 칩이 아래 시트로 옮겨 간다'),
        h('div', { class: 'pv-narrow' }, [h(FilterBar, null, () => [h(FilterBar.Root, { 'aria-label': '주문 도구' }, () => [
          search('주문 찾기', '주문 찾기'),
          ...(front.value ? [h(FilterBar.Group, { key: 'front', class: 'cherrie-tag-group', 'aria-label': '앞', 'data-narrow': 'sheet' }, () => [h(FilterChips, { items: [['모두'], ['새것']] })])] : []),
          h(FilterBar.Group, { key: 'state', class: 'cherrie-tag-group', 'aria-label': '상태', 'data-narrow': 'sheet' }, () => [h(FilterChips, { items: [['전체', '412'], ['결제 완료', '38'], ['배송 준비', '21'], ['배송 중', '57'], ['배송 완료', '270'], ['취소', '14'], ['반품', '12']] })]),
          ...(pay.value ? [h(FilterBar.Group, { key: 'pay', class: 'cherrie-tag-group', 'aria-label': '결제 수단', 'data-narrow': 'sheet' }, () => [h(FilterBar.Label, null, () => '결제 수단'), h(FilterChips, { items: [['전체'], ['카드'], ['계좌 이체'], ['간편 결제']] })])] : []),
          ...(extra.value ? [controls()] : []),
          h(FilterBar.Actions, null, () => [exportBtn()])
        ])])])
      ])
    ]);
  }
});

const app = createApp(App);
app.config.errorHandler = e => console.error(`Vue 오류: ${e && /** @type {Error} */ (e).message}`);
app.mount('#root');
setTimeout(() => document.documentElement.setAttribute('data-react-ready', ''), 50);
