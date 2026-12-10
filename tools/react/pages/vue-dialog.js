// Vue 증명: 대응표 + Vue 틀로 만든 스타일 입힌 Dialog(src/vue)로 Dialog 미리보기의 눌러 보는 두 예를 옮긴다.
// 템플릿 컴파일러 없이 h() 로 쓴다. 장면 시험의 선택자(id, data-cherrie-open, data-autofocus)는 미리보기와 같다.
import { createApp, h } from 'vue';
import { Dialog, addIcons } from '../../../src/vue/index.js';
import icons from '../.build/demo-icons.json';

addIcons(icons);

const SEGMENTED = '<span class="cherrie-segmented__thumb" aria-hidden="true"></span>'
  + '<label class="cherrie-segmented__item"><input class="cherrie-segmented__input" type="radio" name="dlg-full-w" value="wide" checked><span>넓게</span></label>'
  + '<label class="cherrie-segmented__item"><input class="cherrie-segmented__input" type="radio" name="dlg-full-w" value="390"><span>390</span></label>';

const DeleteDialog = () => h('div', { class: 'pv-set', 'data-example': '삭제 확인' }, [
  h('div', { class: 'pv-cap' }, '눌러 보기 — 단추를 누르면 열린다. Esc · 바깥 · 취소로 닫는다.'),
  h(Dialog, null, () => [
    h('div', { class: 'pv-row' }, [h(Dialog.Trigger, { class: 'cherrie-btn cherrie-btn--danger', 'data-cherrie-open': 'dlg' }, () => '프로젝트 삭제')]),
    h(Dialog.Overlay, { id: 'dlg', 'aria-labelledby': 'dlg-title', 'aria-describedby': 'dlg-desc' }, () => [
      h(Dialog.Content, null, () => [
        h(Dialog.Header, null, () => [
          h(Dialog.Title, { id: 'dlg-title' }, () => '프로젝트를 삭제할까요?'),
          h(Dialog.CloseIcon, { 'data-cherrie-close': '' })
        ]),
        h(Dialog.Body, { id: 'dlg-desc' }, () => '삭제하면 프로젝트와 안에 있는 파일 42개가 모두 사라지고 되돌릴 수 없습니다.'),
        h(Dialog.Footer, null, () => [
          h(Dialog.Close, { class: 'cherrie-btn cherrie-btn--secondary', 'data-cherrie-close': '', 'data-autofocus': '' }, () => '취소'),
          h(Dialog.Close, { class: 'cherrie-btn cherrie-btn--danger', 'data-cherrie-close': '' }, () => '프로젝트 삭제')
        ])
      ])
    ])
  ])
]);

const FullDialog = () => h('div', { class: 'pv-set', 'data-example': '거의 화면 전체' }, [
  h('div', { class: 'pv-cap' }, '눌러 보기 — 미리보기처럼 화면을 넓게 쓰는 내용을 연다.'),
  h(Dialog, null, () => [
    h('div', { class: 'pv-row' }, [h(Dialog.Trigger, { class: 'cherrie-btn cherrie-btn--secondary', 'data-cherrie-open': 'dlg-full' }, () => '크게 열기')]),
    h(Dialog.Overlay, { id: 'dlg-full', 'aria-labelledby': 'dlg-full-title' }, () => [
      h(Dialog.Content, { size: 'full' }, () => [
        h(Dialog.Header, null, () => [
          h(Dialog.Title, { id: 'dlg-full-title' }, () => '대시보드 미리보기'),
          h(Dialog.Tools, null, () => [
            h('div', { class: 'cherrie-segmented cherrie-segmented--sm', 'data-cherrie': 'segmented', role: 'radiogroup', 'aria-label': '미리보기 폭', innerHTML: SEGMENTED }),
            h('a', { class: 'cherrie-btn cherrie-btn--text cherrie-btn--sm', href: 'preview.html', target: '_blank', rel: 'noopener' }, '새 탭에서 열기')
          ]),
          h(Dialog.CloseIcon, { 'data-cherrie-close': '' })
        ]),
        h(Dialog.Body, null, () => [h('img', { class: 'pv-img', src: '../Catalog/thumbs/TemplateDashboard-light.jpg', alt: '대시보드 템플릿 화면의 위쪽', width: 880, height: 550 })])
      ])
    ])
  ])
]);

createApp({ render: () => h('div', { class: 'pv-col' }, [h(DeleteDialog), h(FullDialog)]) }).mount('#root');
setTimeout(() => document.documentElement.setAttribute('data-react-ready', ''), 50);
