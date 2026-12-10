// 생성기 틀과 시험이 함께 쓰는 속성 이름 규칙(한 곳에서 정한다).

/** 태그에 묶인 HTML 속성: 기본 prop 이 이 이름이면 그 부위의 기본 태그일 때만 붙는다(<Button as="a"> 에는 type 이 없다). aria-*·role 은 태그와 무관해 늘 붙는다 */
export const TAG_BOUND = ['type', 'scope'];

/** 변형 prop 이름으로 쓸 수 없는 이름: 생성 코드가 쓰는 이름 */
export const RESERVED = ['as', 'className', 'class', 'children', 'h', 'cx', 'icon', 'style', 'key', 'ref', 'props', 'attrs', 'slots', 'vt', 'tag', 'kids'];

/** 변형 prop 이름으로 쓸 수 없는 이름: 네이티브 HTML 속성(부위의 속성과 겹쳐 타입이 never 가 된다). 부위의 allowNative 에 적으면 허용하고, 생성 타입이 그 네이티브 속성을 뺀다(TextField 의 size) */
export const NATIVE = ['type', 'value', 'name', 'width', 'height', 'color', 'hidden', 'title', 'id', 'lang', 'dir', 'href', 'src', 'alt', 'disabled', 'checked', 'open', 'label', 'for', 'rel', 'target', 'rows', 'cols', 'min', 'max', 'step', 'pattern', 'required', 'placeholder', 'role', 'tabindex', 'content', 'selected', 'multiple', 'readonly', 'draggable', 'translate', 'wrap', 'span', 'scope', 'form', 'list', 'download'];

/** size 는 변형 이름으로 늘 쓴다(크기). 단 input·select 의 네이티브 size 와 겹치므로 그 태그의 부위는 allowNative 에 적는다 */
export const SIZE_NATIVE_TAGS = ['input', 'select'];

/** HTML 의 소문자 속성 이름 → React prop 이름 */
export const REACT_RENAME = { for: 'htmlFor', tabindex: 'tabIndex', readonly: 'readOnly', colspan: 'colSpan', rowspan: 'rowSpan', popovertarget: 'popoverTarget', popovertargetaction: 'popoverTargetAction', novalidate: 'noValidate', datetime: 'dateTime', autocomplete: 'autoComplete', maxlength: 'maxLength', crossorigin: 'crossOrigin', srcset: 'srcSet', spellcheck: 'spellCheck', inputmode: 'inputMode' };

/** React 는 aria-·data- 가 아닌 속성을 낙타로 받는다(stroke-width → strokeWidth, for → htmlFor) */
export const reactProp = k => REACT_RENAME[k] || (/^(aria|data)-/.test(k) ? k : k.replace(/-([a-z])/g, (_, c) => c.toUpperCase()));

/** 자식을 가질 수 없는 요소 */
export const VOID_TAGS = ['input', 'hr', 'br', 'img', 'textarea'];
