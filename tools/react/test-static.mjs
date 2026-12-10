// 코어 없는 부품(순수 표현 부품: 대응표 "static": true)으로 생성한 React·Vue 부품이 지금 미리보기의 마크업과 같은 DOM 을 내는가.
//   npm ci --prefix tools/capture && npm ci --prefix tools/react && npm ci --prefix tools/react/r18   (처음 한 번)
//   node tools/react/test-static.mjs            전부(React 19·18, Vue)
//   node tools/react/test-static.mjs --quick    React 19 와 Vue 만
//   node tools/react/test-static.mjs --component Button,Card   고른 부품만
// 견주는 방법(서버 그리기 → 브라우저의 HTML 파서로 같은 모양의 값으로 바꿔 견준다)
//   1. 부위별: 모든 components/*/preview.html 의 요소 가운데 대응표 부위의 클래스(변형 클래스)를 단 것마다, 그 요소의 태그·클래스·속성에서
//      부품 prop 을 거꾸로 풀어(클래스 → 변형 prop, 속성 → prop, 다른 태그 → as) 부위를 그리고, 뿌리 요소가 같은지 본다.
//   2. 구조: 미리보기의 대표 마크업 몇 개를 부품을 겹쳐 짜서(DEEP) 하위 요소까지 같은지 본다. 글자는 견주지 않는다.
// 같은 모양 = 태그, 클래스 집합, 속성(class·style·id 의 값 제외: id 는 견준다, checked·value·data-example 은 뺀다), 자식(깊이 견줄 때). 아이콘(<i class="cherrie-icon">와 생성한 svg)은 같게 본다.
import assert from 'node:assert/strict';
import path from 'node:path';
import fs from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { launchBrowser } from '../capture/browser.mjs';
import { root, readPartmaps } from '../../scripts/gen/model.mjs';
import { build, OUT } from './build.mjs';
import { analyze } from './static-analyze.mjs';

const args = process.argv.slice(2);
const quick = args.includes('--quick');
const pickArg = args.includes('--component') ? args[args.indexOf('--component') + 1].split(',') : null;

/**
 * 의도한 차이(견주기에서 뺀다): "부품/부위: 까닭". 없어야 좋다. 지금은 비어 있다.
 * @type {Record<string, string>}
 */
const ALLOW = {};

// ── 구조 견주기: 미리보기의 대표 마크업을 부품으로 짠 식 ──
const c = (p, props = {}, ...children) => ({ path: p, props, children });
const t = (tag, props = {}, ...children) => ({ tag, props, children });
const icon = name => ({ icon: name });
/** @type {Array<{ id: string, from: string, pick: string, node: any }>} */
const DEEP = [
  { id: 'Button 아이콘 + 글자', from: 'Button', pick: 'button.cherrie-btn--primary:has(> .cherrie-icon)', node: c('Button', { variant: 'primary' }, icon('plus'), '새 프로젝트') },
  { id: 'Button 아이콘 단추', from: 'Button', pick: 'button.cherrie-btn--secondary.cherrie-btn--icon', node: c('Button', { variant: 'secondary', iconOnly: true, 'aria-label': '검색' }, icon('magnifying-glass')) },
  { id: 'Alert 단계 줄(제목·글·단추)', from: 'Alert', pick: '.cherrie-alert--warning:has(.cherrie-alert__actions)', node: c('Alert', { tone: 'warning' }, icon('warning'), c('Alert.Body', {}, c('Alert.Title', {}, '제목'), c('Alert.Text', {}, '글'), c('Alert.Actions', {}, c('Button', { variant: 'secondary', size: 'sm' }, '단추')))) },
  { id: 'Alert 실패(role=alert)', from: 'Alert', pick: '.cherrie-alert--danger', node: c('Alert', { tone: 'danger', role: 'alert' }, icon('warning-circle'), c('Alert.Body', {}, c('Alert.Title', {}, '제목'), c('Alert.Text', {}, '글'))) },
  { id: 'Card 머리·본문·발', from: 'Card', pick: 'article.cherrie-card', node: c('Card', {}, c('Card.Header', {}, t('div', {}, c('Card.Title', {}, '제목'), c('Card.Meta', {}, '메타')), c('Badge', { tone: 'success' }, c('Badge.Dot'), '게시됨')), c('Card.Body', {}, '본문'), c('Card.Footer', {}, c('Button', { variant: 'text' }, '삭제'), c('Button', { variant: 'primary' }, '저장'))) },
  { id: 'Card 눌리는 카드(a)', from: 'Card', pick: 'a.cherrie-card--interactive:not(.cherrie-card--product)', node: c('Card', { as: 'a', interactive: true, href: '#' }, c('Card.Header', {}, c('Card.Title', {}, '제목')), c('Card.Body', {}, '본문')) },
  { id: 'Card 상품', from: 'Card', pick: 'a.cherrie-card--product', node: c('Card', { as: 'a', product: true, interactive: true, href: '#' }, c('AspectRatio', { ratio: '1:1', role: 'img', 'aria-label': '상품 사진 자리' }, c('AspectRatio.Placeholder', {}, icon('image'))), c('Card.Title', {}, '제목'), c('Card.Body', { as: 'p' }, '본문'), c('Card.Price', {}, '39,000원')) },
  { id: 'Avatar 묶음', from: 'Avatar', pick: '.cherrie-avatar-stack', node: c('Avatar.Group', { 'aria-label': '참여자 6명' }, c('Avatar', { size: 'lg', 'aria-label': '김' }, '김'), c('Avatar', { size: 'lg', 'aria-label': '이' }, '이'), c('Avatar', { size: 'lg', 'aria-label': '박' }, '박'), c('Avatar', { size: 'lg', more: true, 'aria-label': '외 3명' }, '+3')) },
  { id: 'Heading 줄(제목·배지·단추)', from: 'Heading', pick: '.cherrie-heading-row', node: c('Heading.Row', {}, c('Heading', { size: '1' }, '주문 현황'), c('Badge', { tone: 'success' }, c('Badge.Dot'), '정상'), c('Heading.Actions', {}, c('Button', { variant: 'secondary', size: 'sm' }, '내보내기'), c('Button', { variant: 'primary', size: 'sm' }, '새 주문'))) },
  { id: 'Table 머리 줄', from: 'Table', pick: '.cherrie-table--stack thead', node: c('Table.Head', {}, c('Table.Row', {}, c('Table.HeaderCell', {}, '주문'), c('Table.HeaderCell', {}, '고객'), c('Table.HeaderCell', {}, '결제 수단'), c('Table.HeaderCell', {}, '상태'), c('Table.HeaderCell', { column: 'num' }, '금액'))) },
  { id: 'Table 정렬 단추', from: 'Table', pick: '.cherrie-table__sort', node: c('Table.Sort', {}, '이름', t('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' }, t('polyline', { class: 'cherrie-table__sort-up', points: '7 9 12 4 17 9' }), t('polyline', { class: 'cherrie-table__sort-down', points: '7 15 12 20 17 15' }))) },
  { id: 'Progress 입력 줄', from: 'Progress', pick: '.cherrie-progress-field', node: c('Progress.Field', {}, c('Progress.FieldHead', {}, c('Progress.FieldLabel', { id: 'upload-label' }, '올리는 중'), c('Progress.FieldValue', { id: 'pv-v' }, '0%')), c('Progress', { id: 'pv-p', 'aria-labelledby': 'upload-label', 'aria-valuenow': '0' }, c('Progress.Bar'))) },
  { id: 'Progress 단계', from: 'Progress', pick: '.cherrie-progress-steps', node: c('Progress.Steps', { 'aria-label': '가입 단계' }, c('Progress.Step', { 'data-status': 'done' }, t('span', { class: 'cherrie-sr-only' }, '완료')), c('Progress.Step', { 'aria-current': 'step' }, t('span', { class: 'cherrie-sr-only' }, '진행 중')), c('Progress.Step', {}, t('span', { class: 'cherrie-sr-only' }, '전'))) },
  { id: 'Section 머리', from: 'Section', pick: '.cherrie-section__header', node: c('Section.Header', {}, c('Section.Heading', {}, c('Section.Eyebrow', {}, '이번 주'), c('Section.Titleline', {}, c('Section.Title', { id: 's-open' }, '열린 항목'), c('Section.Count', { id: 'open-count' }, '3')), c('Section.Description', {}, '설명')), c('Section.Actions', {}, c('Button', { variant: 'secondary', size: 'sm', id: 'add' }, '항목 추가'))) },
  { id: 'Timeline 항목', from: 'Timeline', pick: 'li.cherrie-timeline__item[aria-current]', node: c('Timeline.Item', { 'aria-current': 'step' }, c('Timeline.Dot'), c('Timeline.Body', {}, c('Timeline.Time', {}, '10-15 16:46'), c('Timeline.Title', {}, '결제 검토 중'), c('Timeline.Description', {}, '설명'), c('Timeline.Who', {}, c('Avatar', { size: 'sm', 'aria-hidden': 'true', role: undefined }, '김'), '김서연'))) },
  { id: 'StatusBar 범례', from: 'StatusBar', pick: '.cherrie-status-bar__legend', node: c('StatusBar.Legend', {}, c('StatusBar.Key', { tone: 'success' }, '완료 ', c('StatusBar.Count', {}, '199')), c('StatusBar.Key', { tone: 'info' }, '진행 ', c('StatusBar.Count', {}, '59')), c('StatusBar.Key', { tone: 'danger' }, '막힘 ', c('StatusBar.Count', {}, '29')), c('StatusBar.Key', {}, '시작 전 ', c('StatusBar.Count', {}, '27'))) },
  { id: 'StatusBar 막대', from: 'StatusBar', pick: '.cherrie-status-bar--lg', node: c('StatusBar', { size: 'lg', 'aria-label': '완료 199, 진행 59, 막힘 29, 시작 전 27' }, c('StatusBar.Segment', { tone: 'success' }), c('StatusBar.Segment', { tone: 'info' }), c('StatusBar.Segment', { tone: 'danger' }), c('StatusBar.Segment', {})) },
  { id: 'SelectableCard 몸', from: 'SelectableCard', pick: '.cherrie-selectable-card__body', node: c('SelectableCard.Body', {}, c('SelectableCard.Header', {}, '기본'), c('SelectableCard.Price', {}, '무료'), c('SelectableCard.Description', {}, '설명')) },
  { id: 'Checkbox 상자(체크·줄)', from: 'Checkbox', pick: '.cherrie-check__box', node: c('Checkbox.Box', {}, c('Checkbox.Tick', {}, t('polyline', { points: '20 6 9 17 4 12' })), c('Checkbox.Dash', {}, t('line', { x1: '5', y1: '12', x2: '19', y2: '12' }))) },
  { id: 'Switch', from: 'Switch', pick: 'label.cherrie-switch', node: c('Switch', {}, t('input', { type: 'checkbox', role: 'switch' }), c('Switch.Track'), t('span', {}, '꺼짐')) },
  { id: 'Radio', from: 'Radio', pick: 'label.cherrie-radio', node: c('Radio', {}, t('input', { type: 'radio', name: 'cycle' }), c('Radio.Dot'), t('span', {}, '월간')) },
  { id: 'Breadcrumb 항목', from: 'Breadcrumb', pick: '.cherrie-breadcrumb__item:has(.cherrie-breadcrumb__link)', node: c('Breadcrumb.Item', {}, c('Breadcrumb.Link', { href: '#' }, '프로젝트'), c('Breadcrumb.Separator', {}, icon('caret-right'))) },
  { id: 'Blockquote', from: 'Blockquote', pick: 'figure.cherrie-blockquote', node: c('Blockquote', {}, c('Blockquote.Mark', { 'data-icon': 'quotes', 'data-weight': 'fill' }), c('Blockquote.Body', {}, t('p', {}, '인용')), c('Blockquote.Cite', {}, '— 김하늘')) },
  { id: 'EmptyState', from: 'EmptyState', pick: 'section.cherrie-empty:not([class*="--"])', node: c('EmptyState', {}, c('EmptyState.Mark', {}, icon('tray')), c('EmptyState.Title', {}, '제목'), c('EmptyState.Text', {}, '글'), c('EmptyState.Actions', {}, c('Button', { variant: 'primary' }, icon('plus'), '새 프로젝트'))) },
  { id: 'Kbd 조합', from: 'Kbd', pick: '.cherrie-kbd-combo', node: c('Kbd.Combo', {}, c('Kbd', {}, '⌘'), c('Kbd.Separator', {}, '+'), c('Kbd', {}, 'K')) },
  { id: 'Page 머리 줄', from: 'Page', pick: '.cherrie-page-header__row', node: c('Page.HeaderRow', {}, c('Page.Title', {}, '간격과 밀도')) },
  { id: 'Tag 묶음', from: 'Tag', pick: '.cherrie-tag-group', node: c('Tag.Group', {}, c('Tag', {}, '디자인'), c('Tag', {}, '개발팀'), c('Tag', {}, '문서')) },
  { id: 'Link 바깥', from: 'Link', pick: 'a.cherrie-link--external', node: c('Link', { external: true, href: '#', target: '_blank', rel: 'noopener' }, '바깥 글', c('Link.ExternalMark', {}, '↗'), t('span', { class: 'cherrie-sr-only' }, '새 창')) },
  { id: 'Stack 안의 Cluster', from: 'Button', pick: '#pv-btn-row', node: c('Stack', { gap: 16, id: 'pv-btn-row' }, c('Text', {}, '글'), c('Cluster', { gap: 16 }, c('Button', { variant: 'text' }, '취소'), c('Button', { variant: 'primary' }, '저장')), c('Cluster', { gap: 16 }, c('Button', { variant: 'secondary' }, '초대'), c('Button', { variant: 'ghost', 'aria-label': '더보기' }, icon('dots-three-vertical')))) }
];

/**
 * 기대값을 손으로 적은 식(미리보기에 없는 쓰임): 기본 prop 은 기본 태그일 때만 붙는다, 미리보기에 요소가 없는 부위
 * @type {Array<{ id: string, comp: string, node: any, expected: any, deep?: boolean }>}
 */
const LITERAL = [
  { id: 'as 가 기본 태그면 기본 prop(type)이 붙는다', comp: 'Button', node: c('Button', { variant: 'primary' }, 'x'), expected: { tag: 'button', cls: ['cherrie-btn', 'cherrie-btn--primary'], attrs: ['type=button'] } },
  { id: 'as="button" 도 기본 태그다', comp: 'Button', node: c('Button', { as: 'button' }, 'x'), expected: { tag: 'button', cls: ['cherrie-btn'], attrs: ['type=button'] } },
  { id: 'as="a" 에는 기본 prop(type)이 없다', comp: 'Button', node: c('Button', { as: 'a', variant: 'primary', href: '#' }, 'x'), expected: { tag: 'a', cls: ['cherrie-btn', 'cherrie-btn--primary'], attrs: ['href=#'] } },
  { id: 'as="a" 로 바꿔도 직접 준 속성은 간다', comp: 'Button', node: c('Button', { as: 'a', type: 'submit' }, 'x'), expected: { tag: 'a', cls: ['cherrie-btn'], attrs: ['type=submit'] } },
  { id: 'Avatar: aria-label 이 있으면 role=img', comp: 'Avatar', node: c('Avatar', { 'aria-label': '김' }, 'x'), expected: { tag: 'span', cls: ['cherrie-avatar'], attrs: ['aria-label=김', 'role=img'] } },
  { id: 'Avatar: aria-label 이 없으면 role 도 없다', comp: 'Avatar', node: c('Avatar', {}, 'x'), expected: { tag: 'span', cls: ['cherrie-avatar'], attrs: [] } },
  { id: 'Avatar: as="a" 이면 조건부 role=img 가 빠진다', comp: 'Avatar', node: c('Avatar', { as: 'a', href: '#', 'aria-label': '김' }, 'x'), expected: { tag: 'a', cls: ['cherrie-avatar'], attrs: ['aria-label=김', 'href=#'] } },
  { id: 'Button: as="span" 이어도 button 이 아니므로 type 이 없다', comp: 'Button', node: c('Button', { as: 'span' }, 'x'), expected: { tag: 'span', cls: ['cherrie-btn'], attrs: [] } },
  { id: 'Button: iconOnly 변형', comp: 'Button', node: c('Button', { iconOnly: true, 'aria-label': 'x' }, 'x'), expected: { tag: 'button', cls: ['cherrie-btn', 'cherrie-btn--icon'], attrs: ['aria-label=x', 'type=button'] } },
  { id: 'Table.HeaderCell: as="td" 이면 scope 가 없다(태그 묶음 속성)', comp: 'Table', node: c('Table.HeaderCell', { as: 'td' }, 'x'), expected: { tag: 'td', cls: [], attrs: [] } },
  { id: 'Table.HeaderCell: 기본 태그면 scope=col', comp: 'Table', node: c('Table.HeaderCell', {}, 'x'), expected: { tag: 'th', cls: [], attrs: ['scope=col'] } },
  { id: 'Progress: as="section" 이어도 role=progressbar 는 남는다(늘 붙는 속성)', comp: 'Progress', node: c('Progress', { as: 'section', 'aria-valuenow': '3' }, 'x'), expected: { tag: 'section', cls: ['cherrie-progress'], attrs: ['aria-valuenow=3', 'role=progressbar'] } },
  { id: 'Progress: 진행 값이 있으면 min·max 가 붙는다', comp: 'Progress', node: c('Progress', { 'aria-valuenow': '3' }, 'x'), expected: { tag: 'div', cls: ['cherrie-progress'], attrs: ['aria-valuemax=100', 'aria-valuemin=0', 'aria-valuenow=3', 'role=progressbar'] } },
  { id: 'Spinner: as="div" 이어도 aria-hidden 은 남는다', comp: 'Spinner', node: c('Spinner', { as: 'div' }), expected: { tag: 'div', cls: ['cherrie-spinner'], attrs: ['aria-hidden=true'] } },
  { id: 'StatusDot: 꾸밈이면 aria-hidden', comp: 'StatusDot', node: c('StatusDot', {}), expected: { tag: 'span', cls: ['cherrie-status-dot'], attrs: ['aria-hidden=true'] } },
  { id: 'StatusDot: aria-label 이 있으면 aria-hidden 이 없다', comp: 'StatusDot', node: c('StatusDot', { 'aria-label': '정상', role: 'img' }), expected: { tag: 'span', cls: ['cherrie-status-dot'], attrs: ['aria-label=정상', 'role=img'] } },
  { id: 'StatusDot: as="div" 이면 조건부 aria-hidden 이 빠진다', comp: 'StatusDot', node: c('StatusDot', { as: 'div' }), expected: { tag: 'div', cls: ['cherrie-status-dot'], attrs: [] } },
  { id: 'Breadcrumb.Current: as="a" 이어도 aria-current 는 남는다', comp: 'Breadcrumb', node: c('Breadcrumb.Current', { as: 'a', href: '#' }, 'x'), expected: { tag: 'a', cls: ['cherrie-breadcrumb__current'], attrs: ['aria-current=page', 'href=#'] } },
  { id: 'Breadcrumb.Separator: as="i" 이어도 aria-hidden 은 남는다', comp: 'Breadcrumb', node: c('Breadcrumb.Separator', { as: 'i' }, '/'), expected: { tag: 'i', cls: ['cherrie-breadcrumb__sep'], attrs: ['aria-hidden=true'] } },
  { id: 'Breadcrumb.More: button 이라 type=button', comp: 'Breadcrumb', node: c('Breadcrumb.More', {}, '…'), expected: { tag: 'button', cls: ['cherrie-breadcrumb__more'], attrs: ['type=button'] } },
  { id: 'Divider: 기본은 hr', comp: 'Divider', node: c('Divider', {}), expected: { tag: 'hr', cls: ['cherrie-divider'], attrs: [] } },
  { id: 'Divider: orientation=vertical 은 span(role=separator)', comp: 'Divider', node: c('Divider', { orientation: 'vertical' }), expected: { tag: 'span', cls: ['cherrie-divider', 'cherrie-divider--vertical'], attrs: ['aria-orientation=vertical', 'role=separator'] } },
  { id: 'Divider: labeled 는 div(role=separator)', comp: 'Divider', node: c('Divider', { labeled: true }, c('Divider.Label', {}, 'x')), expected: { tag: 'div', cls: ['cherrie-divider', 'cherrie-divider--label'], attrs: ['role=separator'] } },
  { id: 'Divider: as 를 직접 주면 변형이 정한 태그·속성이 빠진다', comp: 'Divider', node: c('Divider', { orientation: 'vertical', as: 'div' }), expected: { tag: 'div', cls: ['cherrie-divider', 'cherrie-divider--vertical'], attrs: [] } },
  { id: 'Switch.Input: role=switch', comp: 'Switch', node: c('Switch.Input', {}), expected: { tag: 'input', cls: [], attrs: ['role=switch', 'type=checkbox'] } },
  { id: 'Checkbox.Input', comp: 'Checkbox', node: c('Checkbox.Input', {}), expected: { tag: 'input', cls: [], attrs: ['type=checkbox'] } },
  { id: 'Radio.Input', comp: 'Radio', node: c('Radio.Input', {}), expected: { tag: 'input', cls: [], attrs: ['type=radio'] } },
  { id: 'SelectableCard.Input: 기본은 라디오', comp: 'SelectableCard', node: c('SelectableCard.Input', {}), expected: { tag: 'input', cls: ['cherrie-selectable-card__input'], attrs: ['type=radio'] } },
  { id: 'SelectableCard.Input: type 을 주면 그것(체크박스 카드)', comp: 'SelectableCard', node: c('SelectableCard.Input', { type: 'checkbox' }), expected: { tag: 'input', cls: ['cherrie-selectable-card__input'], attrs: ['type=checkbox'] } },
  { id: 'Prose.TitleNote', comp: 'Prose', node: c('Prose.TitleNote', {}, 'x'), expected: { tag: 'span', cls: ['cherrie-prose__title-note'], attrs: [] } },
  { id: 'SelectableCard.List', comp: 'SelectableCard', node: c('SelectableCard.List', {}, 'x'), expected: { tag: 'ul', cls: ['cherrie-selectable-card__list'], attrs: [] } },
  { id: 'Tag.Text', comp: 'Tag', node: c('Tag.Text', {}, 'x'), expected: { tag: 'span', cls: ['cherrie-tag__text'], attrs: [] } },
  { id: 'Page.Shell fold=lg', comp: 'Page', node: c('Page.Shell', { fold: 'lg' }, 'x'), expected: { tag: 'div', cls: ['cherrie-page-shell', 'cherrie-page-shell--fold-lg'], attrs: [] } },
  { id: 'Table.Head', comp: 'Table', node: c('Table.Head', {}, 'x'), expected: { tag: 'thead', cls: [], attrs: [] } },
  { id: 'Table.Body', comp: 'Table', node: c('Table.Body', {}, 'x'), expected: { tag: 'tbody', cls: [], attrs: [] } },
  { id: 'Table.Row', comp: 'Table', node: c('Table.Row', {}, 'x'), expected: { tag: 'tr', cls: [], attrs: [] } },
  { id: 'Badge: 글자 하나면 Badge.Text 로 감싼다', comp: 'Badge', deep: true, node: c('Badge', {}, '새 글'), expected: { tag: 'span', cls: ['cherrie-badge'], attrs: [], kids: [{ tag: 'span', cls: ['cherrie-badge__text'], attrs: [], kids: ['#text'] }] } },
  { id: 'Badge: count 변형은 감싸지 않는다', comp: 'Badge', deep: true, node: c('Badge', { count: true }, '3'), expected: { tag: 'span', cls: ['cherrie-badge', 'cherrie-badge--count'], attrs: [], kids: ['#text'] } },
  { id: 'Badge: 글자 덩어리가 둘이면 감싸지 않는다', comp: 'Badge', deep: true, node: c('Badge', {}, '가', c('Badge.Dot'), '나'), expected: { tag: 'span', cls: ['cherrie-badge'], attrs: [], kids: ['#text', { tag: 'span', cls: ['cherrie-badge__dot'], attrs: [], kids: [] }, '#text'] } },
  { id: 'Blockquote.Mark: 부위 자신이 fill 아이콘(svg)', comp: 'Blockquote', node: c('Blockquote.Mark', {}), expected: { tag: 'svg', cls: ['cherrie-blockquote__mark', 'cherrie-icon'], attrs: ['aria-hidden=true', 'data-icon=quotes', 'data-weight=fill', 'fill=currentColor', 'viewBox=0 0 256 256'] } },
  { id: 'Badge.Text(미리보기에 쓰인 곳이 없다)', comp: 'Badge', node: c('Badge.Text', {}, 'x'), expected: { tag: 'span', cls: ['cherrie-badge__text'], attrs: [] } },
  { id: 'Prose.Anchor(미리보기에 쓰인 곳이 없다)', comp: 'Prose', node: c('Prose.Anchor', { href: '#x' }, 'x'), expected: { tag: 'a', cls: ['cherrie-prose__anchor'], attrs: ['href=#x'] } },
  { id: 'Button.Label(표시 클래스)', comp: 'Button', node: c('Button.Label', {}, 'x'), expected: { tag: 'span', cls: ['cherrie-btn__label'], attrs: [] } }
];

// ── 브라우저 쪽: 같은 모양의 값으로 바꾸는 함수 ──
const BROWSER_SIG = `(() => {
  // data-overflow-headless: 넘침 명세가 맡은 칸이라는 표시. 헤드리스로 그린 쪽에만 있어야 한다(미리보기에 있으면 바닐라 넘침 감시가 건너뛴다)
  const IGN = new Set(['class', 'style', 'checked', 'value', 'data-example', 'data-overflow-headless']);
  const sig = (el, deep) => {
    const o = { tag: el.tagName.toLowerCase(), cls: [...el.classList].sort(), attrs: [...el.attributes].filter(a => !IGN.has(a.name)).map(a => a.name + '=' + a.value).sort() };
    if (deep) {
      o.kids = [];
      el.childNodes.forEach(n => {
        if (n.nodeType === 1) o.kids.push(n.classList.contains('cherrie-icon') ? 'icon:' + n.getAttribute('data-icon') : sig(n, true));
        else if (n.nodeType === 3 && n.textContent.trim() && o.kids[o.kids.length - 1] !== '#text') o.kids.push('#text');
      });
    }
    return o;
  };
  window.__sig = sig;
  window.__fromHtml = html => { const tp = document.createElement('template'); tp.innerHTML = html; return tp.content.firstElementChild; };
  window.__descs = (html, picks) => {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    // 바닐라 스크립트 badge-text(src/js/00-core.js wrapBadgeText)가 쪽을 열 때 하는 일을 미리보기 원문에 똑같이 해 둔다.
    // 생성 부품은 그리는 때 같은 감싸기를 하므로(대응표 wrapText) 견주는 쪽도 감싼 모양이어야 한다
    doc.querySelectorAll('.cherrie-badge:not(.cherrie-badge--count)').forEach(el => {
      if (el.querySelector(':scope > .cherrie-badge__text')) return;
      const texts = [...el.childNodes].filter(n => n.nodeType === 3 && n.nodeValue.trim());
      if (texts.length !== 1) return;
      const span = doc.createElement('span'); span.className = 'cherrie-badge__text';
      texts[0].before(span); span.appendChild(texts[0]);
    });
    const all = [...doc.querySelectorAll('[class]')].map(el => ({ tag: el.tagName.toLowerCase(), cls: [...el.classList], attrs: Object.fromEntries([...el.attributes].map(a => [a.name, a.value])), sig: sig(el, false) }));
    const deep = picks.map(sel => { const el = doc.querySelector(sel); return el ? sig(el, true) : null; });
    return { all, deep };
  };
})()`;

await build();
const browser = await launchBrowser();
const page = await browser.newPage();
await page.setContent('<!doctype html><body></body>');
await page.evaluate(BROWSER_SIG);

const maps = (await readPartmaps()).map(r => r.map).filter(m => m.static && (!pickArg || pickArg.includes(m.component)));
assert.ok(maps.length > 0, '코어 없는 부품이 없다');

// 1. 미리보기에서 요소 모으기
const previewDir = path.join(root, 'components');
const names = (await fs.readdir(previewDir, { withFileTypes: true })).filter(d => d.isDirectory()).map(d => d.name);
const previews = {};
for (const n of names) {
  const f = path.join(previewDir, n, 'preview.html');
  const html = await fs.readFile(f, 'utf8').catch(() => null);
  if (html) previews[n] = html;
}
const deepSelected = DEEP.filter(d => !pickArg || pickArg.includes(d.from));
const descs = {};
for (const [n, html] of Object.entries(previews)) {
  const picks = deepSelected.filter(d => d.from === n).map(d => d.pick);
  descs[n] = await page.evaluate(([h, p]) => window.__descs(h, p), [html, picks]);
}

// 2. 부위 식 만들기: 미리보기 요소를 대응표로 거꾸로 푼다(static-analyze.mjs). 풀지 못하는 요소·클래스는 문제로 센다(엄격)
const { cases: derived, problems, asUse, exercised } = analyze(maps, descs);
/** @type {Array<{ id: string, comp: string, node: any, expected: any, deep: boolean, from?: string }>} */
const cases = derived.map(d => ({ ...d, deep: false }));
let failed = false;
if (problems.length) {
  failed = true;
  console.log(`✗ 대응표가 미리보기를 설명하지 못하는 곳 ${problems.length}개`);
  problems.slice(0, 40).forEach(x => console.log(`  ✗ ${x}`));
  if (problems.length > 40) console.log(`  … 그 밖에 ${problems.length - 40}개`);
} else console.log('PASS: 미리보기의 모든 부품 클래스·반복 속성을 대응표가 설명한다');
// as 로 태그를 바꿔 쓰는 곳은 목록으로 고정한다(새로 생기면 의도한 것인지 사람이 본다)
const AS_ALLOWED = new Set(JSON.parse(await fs.readFile(path.join(path.dirname(new URL(import.meta.url).pathname), 'static-as-allowed.json'), 'utf8')));
const asNew = [...asUse.keys()].filter(k => !AS_ALLOWED.has(k));
const asGone = [...AS_ALLOWED].filter(k => !asUse.has(k) && !pickArg);
if (asNew.length || asGone.length) {
  failed = true;
  console.log(`✗ as 로 태그를 바꾼 곳이 허용 목록(tools/react/static-as-allowed.json)과 다르다`);
  asNew.forEach(k => console.log(`  + 새로 생김: ${k} (${asUse.get(k)}곳)`));
  asGone.forEach(k => console.log(`  - 이제 없음: ${k}`));
} else console.log(`PASS: as 로 태그를 바꾼 ${asUse.size}종이 허용 목록과 같다`);
// 3. 양성 대조: 대응표를 메모리에서 깨뜨리면 위 견주기가 잡아야 한다(못 잡으면 이 시험이 쓸모없다)
if (!pickArg) {
  const clone = () => structuredClone(maps);
  const part = (ms, comp, key) => ms.find(m => m.component === comp).parts[key];
  const MUTATIONS = [
    ['Button variant danger 를 지운다', ms => { delete part(ms, 'Button', 'root').variants.variant.danger; }, /cherrie-btn--danger/],
    ['Alert 의 outline 변형을 지운다', ms => { delete part(ms, 'Alert', 'root').variants.variant; }, /cherrie-alert--outline/],
    ['Tag 의 remove 부위를 지운다', ms => { delete ms.find(m => m.component === 'Tag').parts.remove; }, /cherrie-tag__remove/],
    ['Progress 의 기본 prop(role)을 지운다', ms => { delete part(ms, 'Progress', 'root').props; delete part(ms, 'Progress', 'root').propsWhen; }, /progressbar/],
    ['Table 의 정렬 아래 화살표 부위를 지운다', ms => { delete ms.find(m => m.component === 'Table').parts.sortDown; }, /sort-down/],
    ['Divider 가 태그를 정하는 규칙을 지운다', ms => { delete part(ms, 'Divider', 'root').variantTags; }, /Divider/]
  ];
  for (const [name, mutate, expect] of MUTATIONS) {
    const ms = clone();
    mutate(ms);
    const r = analyze(ms, descs);
    const caught = r.problems.some(x => expect.test(x)) || r.asUse.size !== asUse.size || [...r.asUse.keys()].some(k => !AS_ALLOWED.has(k) && expect.test(k));
    if (!caught) { failed = true; console.log(`✗ 양성 대조를 못 잡았다: ${name}`); } else console.log(`PASS: 양성 대조를 잡았다: ${name}`);
  }
}

for (const dc of deepSelected) {
  const expected = descs[dc.from].deep[deepSelected.filter(x => x.from === dc.from).indexOf(dc)];
  assert.ok(expected, `구조 견주기 「${dc.id}」: 미리보기(${dc.from})에서 ${dc.pick} 를 못 찾았다`);
  cases.push({ id: dc.id, comp: dc.from, node: dc.node, expected, deep: true, from: dc.from });
}

LITERAL.filter(l => !pickArg || pickArg.includes(l.comp)).forEach(l => cases.push({ id: l.id, comp: l.comp, node: l.node, expected: l.expected, deep: !!l.deep, from: '(글자 그대로)' }));

// 3. 틀마다 그리고 견준다
const frameworks = [
  { name: 'React 19', file: 'static-react.mjs' },
  ...(quick ? [] : [{ name: 'React 18', file: 'static-react-18.mjs' }]),
  { name: 'Vue 3', file: 'static-vue.mjs' }
];
for (const fw of frameworks) {
  const mod = await import(pathToFileURL(path.join(OUT, fw.file)).href);
  const nodes = cases.map(cs => cs.node);
  const warn = [];
  const origErr = console.error;
  // React 18 은 popoverTarget 을 모른다(19 부터). 그리는 쪽 시험 도구가 넘긴 속성이라 부품과 무관하다
  console.error = (...a) => { const m = a.join(' '); if (!(fw.name === 'React 18' && /popover/i.test(m))) warn.push(m); };
  let htmls;
  try { htmls = await mod.render(nodes); } finally { console.error = origErr; }
  const actual = await page.evaluate(list => list.map(([html, deep]) => { const el = window.__fromHtml(html); return el ? window.__sig(el, deep) : null; }), htmls.map((h, i) => [h, cases[i].deep]));
  const diffs = [];
  cases.forEach((cs, i) => {
    if (ALLOW[`${cs.comp}/${cs.id}`]) return;
    if (JSON.stringify(actual[i]) !== JSON.stringify(cs.expected)) diffs.push({ cs, html: htmls[i], actual: actual[i] });
  });
  const parts = new Set(cases.filter(cs => !cs.deep).map(cs => cs.id)).size;
  console.log(`${diffs.length ? '✗' : 'PASS:'} ${fw.name} — 견준 식 ${cases.length}개(부위 ${parts}종 + 구조 ${deepSelected.length}개), 다른 것 ${diffs.length}개${warn.length ? `, 경고 ${warn.length}개` : ''}`);
  for (const d of diffs.slice(0, 12)) {
    failed = true;
    console.log(`  ✗ ${d.cs.id} (${d.cs.from} 미리보기)\n      기대 ${JSON.stringify(d.cs.expected)}\n      실제 ${JSON.stringify(d.actual)}\n      html ${d.html.slice(0, 200)}`);
  }
  if (diffs.length > 12) { failed = true; console.log(`  … 그 밖에 ${diffs.length - 12}개`); }
  [...new Set(warn.map(w => w.replace(/\s+/g, ' ').slice(0, 400)))].forEach(w => console.log(`  경고: ${w}`));
}
// 미리보기에 요소가 없어 부위별 견주기를 못 한 부위는 손으로 적은 식(LITERAL·DEEP)이 덮어야 한다
const usedPaths = new Set();
const walk = n => { if (n && n.path) usedPaths.add(n.path); (n && n.children || []).forEach(walk); };
[...LITERAL, ...DEEP].forEach(x => walk(x.node));
const never = [...exercised].filter(([, n]) => n === 0).map(([k]) => k).filter(k => {
  const [comp, key] = k.split('/');
  const map = maps.find(m => m.component === comp);
  const part = map.parts[key];
  return !usedPaths.has(part.main ? comp : `${comp}.${part.name}`);
});
if (never.length && !pickArg) { failed = true; console.log(`✗ 미리보기에도 손으로 적은 식에도 안 나오는 부위 ${never.length}개: ${never.join(', ')}`); }
else console.log(`PASS: 모든 부위가 미리보기나 손으로 적은 식으로 견줘진다`);
await browser.close();
if (failed) process.exitCode = 1;
