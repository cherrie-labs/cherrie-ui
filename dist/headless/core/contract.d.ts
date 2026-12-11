/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/headless/core/contract.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/*
 * Cherrie 헤드리스 계약 타입.
 *
 * 코어(src/headless/core), DOM 효과 실행기(src/headless/dom), 연결 층(src/headless/vanilla, 다음 단계의 react)이
 * 이 파일 하나만 보고 맞물린다. 글로 쓴 설명은 src/headless/CONTRACT.md 에 있다.
 * 코어의 JS 파일은 JSDoc 의 import("./contract").이름 으로 이 타입을 가져다 쓴다. 타입을 둘로 나눠 적지 않는다.
 */

/* ── 속성 묶음 ─────────────────────────────────────────────── */

/**
 * 속성 하나의 값.
 * - 문자열·숫자: 그 값으로 적는다(숫자는 문자열로 바꾼다).
 * - true: 값 없는 속성으로 적는다(data-open="" 꼴). React 연결 층은 "" 로 바꿔 넘긴다.
 * - false·null: 속성을 지운다.
 * - undefined: 건드리지 않는다(작성자가 적은 값을 그대로 둔다).
 */
export type AttrValue = string | number | boolean | null | undefined;

/**
 * 연결 층이 속성(attribute)이 아니라 요소의 살아 있는 값(property)으로 다루는 이름. React 에서는 제어되는 값이다.
 * 계약 변경(0.2 7단계 DataTable): 체크 상자의 checked·indeterminate(참·거짓). 사용자가 누른 뒤에는 checked 속성이 칸의 상태를 바꾸지 못하고,
 * indeterminate 는 속성이 없다
 */
export type LiveProp = "value" | "checked" | "indeterminate";

/** 표준 DOM 이벤트 이름. 코어는 이 이름으로만 듣개를 낸다. 연결 층이 프레임워크 꼴(onClick 등)로 바꾼다. */
export type EventName =
  | "click" | "keydown" | "pointerdown" | "mousedown" | "mousemove"
  | "focusin" | "focusout" | "input" | "toggle" | "cancel" | "close"
  /** 가리킴이 요소에 들어오고 나감(버블링하지 않는다). 호버 카드·말풍선·알림의 멈춤. 계약 변경(0.2 7단계 float) */
  | "pointerenter"
  /* 입력 부품 묶음(0.2 7단계 input)에서 더함. React 는 change 를 요소에 직접 단다(React 의 onChange 는 input 이다).
     pointermove·pointerup·pointercancel 은 하단 시트 끌기(0.2 7단계 float), pointerleave 는 호버 카드·말풍선도 쓴다 */
  /** popover 가 열리고 닫히기 직전(newState). 계약 변경(0.2 7단계 묶음 D 후속, Frame 서랍의 inert 를 닫기 전에 푼다) */
  | "beforetoggle"
  /* 입력 부품 묶음(0.2 7단계 input)에서 더함. React 는 change 를 요소에 직접 단다(React 의 onChange 는 input 이다) */
  | "change" | "paste" | "submit" | "pointerup" | "pointermove" | "pointerover" | "pointerleave" | "pointercancel"
  | "dragenter" | "dragover" | "dragleave" | "drop" | "compositionstart" | "compositionend"
  /* 거품이 없는 focus·blur: 그 요소 자신이 초점을 얻고 잃을 때만. React 는 onFocus·onBlur 에서 자손의 것을 걸러 넘긴다 */
  | "focus" | "blur"
  /** 계약 변경(7단계 묶음 A): 오른쪽 단추 메뉴 */
  | "contextmenu";

/**
 * 코어가 이벤트에서 읽는 것. 연결 층은 플랫폼 이벤트를 그대로 넘기고, 코어는 아래 이름만 읽는다.
 * 코어는 event.target 같은 요소를 읽지 않는다. 요소가 필요한 판단은 EventInfo 로 받는다.
 */
export interface NeutralEvent {
  readonly type: string;
  readonly key?: string;
  readonly isComposing?: boolean;
  /** 수정 키. 글자 찾기·단축키가 Alt·Ctrl·⌘ 조합을 가른다. 계약 변경(0.2 7단계 Select) */
  readonly altKey?: boolean;
  readonly ctrlKey?: boolean;
  readonly metaKey?: boolean;
  /** click 의 누른 횟수. 키보드로 누른 click 은 0 이다 */
  readonly detail?: number;
  /** toggle 이벤트(popover)의 새 상태 */
  readonly newState?: "open" | "closed";
  /** 가리킴 이벤트의 포인터 번호와 이벤트 시각(ms). 하단 시트 끌기가 읽는다(누른 단추·세로 자리·장치는 아래 칸). 계약 변경(0.2 7단계 float) */
  readonly pointerId?: number;
  readonly timeStamp?: number;
  readonly defaultPrevented?: boolean;
  /** 한글 조합을 끝내는 Enter 를 Safari 는 keyCode 229 로만 알린다. 계약 변경(0.2 7단계 input) */
  readonly keyCode?: number;
  /** Shift 키(Alt·Ctrl·⌘ 는 위의 것). 계약 변경(0.2 7단계 input) */
  readonly shiftKey?: boolean;
  /** pointerdown 의 누른 단추(0 은 주 단추). 계약 변경(0.2 7단계 input) */
  readonly button?: number;
  /** 계약 변경(7단계 묶음 A ContextMenu): 누른 자리(뷰포트 좌표), 누른 도구(mouse·touch·pen). 하단 시트 끌기도 clientY, 호버 카드는 손가락(touch)을 가린다(0.2 7단계 float) */
  readonly clientX?: number;
  readonly clientY?: number;
  readonly pointerType?: string;
  preventDefault(): void;
  stopPropagation(): void;
  /** 같은 요소의 다음 듣개도 막는다(폼 검사가 앱의 submit 처리를 막을 때). React 는 전파를 막는 것으로 대신한다. 계약 변경(0.2 7단계 input) */
  stopImmediatePropagation?(): void;
}

/** 연결 층이 요소를 보고 계산해 코어에 같이 넘기는 사실. 부품 이름과 상관없이 모든 이벤트에 같은 방법으로 채운다. */
export interface EventInfo {
  /** 이벤트 대상이 듣개를 단 요소 자신인가(막을 누른 것인지 가릴 때) */
  self: boolean;
  /** focusout·focusin 의 relatedTarget 이 이 부품의 뿌리(root) 안인가. relatedTarget 이 없으면 false */
  relatedInside: boolean;
  /** relatedTarget 이 없는가. focusout 이면 초점이 문서 밖(창 전환)이나 body(초점 없는 곳 누르기)로 갔다. 계약 변경(0.2 7단계 float) */
  relatedNone?: boolean;
  /** 이벤트 대상에서 듣개를 단 요소까지 올라가며 만난 이 부품의 부위 이름(가까운 것부터, 대상 자신 포함) */
  targetParts: string[];
  /** 이벤트 대상의 value(입력 칸). 없으면 undefined */
  value?: string;
  /* 아래는 입력 부품 묶음(0.2 7단계 input)에서 더함. 요소를 봐야 아는 사실이라 연결 층이 모든 이벤트에 같은 방법으로 채운다 */
  /** 이벤트 대상의 checked(체크 상자·라디오). 없으면 undefined */
  checked?: boolean;
  /** paste 이벤트의 붙여 넣은 글자(clipboardData 의 text). 없으면 undefined */
  text?: string;
  /** change 의 대상 files(파일 칸), drop 의 dataTransfer.files. 코어는 name·size·type 만 읽고 나머지는 그대로 넘긴다 */
  files?: Array<{ readonly name: string; readonly size: number; readonly type: string }>;
  /** submit 을 누른 단추가 formnovalidate 인가 */
  noValidate?: boolean;
  /** paste 때 대상 글자 칸의 고른 구간 [selectionStart, selectionEnd]. 구간이 없는 칸이면 undefined. 계약 변경(0.2 7단계 input) */
  selection?: [number, number];
  /** live 모음 부위(PartSpec.live)를 이벤트 처리 직전에 다시 읽은 항목. 부위 이름 → 항목. live.full 밖의 사건이면 대상과 그 묶음만 든다. 계약 변경(0.2 7단계 input) */
  items?: Record<string, Array<{ key: string; [field: string]: unknown }>>;
  /**
   * 대상에서 듣개를 단 요소까지 올라가며 만난 모음 부위(many) 항목의 열쇠. 부위 이름 → 가장 가까운 항목의 key.
   * 오른쪽 단추 메뉴가 어느 대상([data-context-target]) 위에서 열렸는지, 폼 검사가 어느 칸에서 사건이 났는지 알 때 쓴다. 계약 변경(7단계 묶음 A)
   */
  targetItems?: Record<string, string>;
  /** 이벤트 대상이 :focus-visible 인가(키보드로 온 초점). 포인터로 누른 초점에는 호버 카드를 열지 않는다. 계약 변경(0.2 7단계 float) */
  focusVisible?: boolean;
  /** 대상이 듣개 단 요소 안의 입력 칸(input·textarea·select·contenteditable·data-no-drag) 안인가. 끌기를 시작하지 않는다. 계약 변경(0.2 7단계 float) */
  inField?: boolean;
  /** 듣개 단 요소 안에 열린 popover(:popover-open)가 있는가. 그 안의 Esc 는 popover 가 먼저 받는다. 계약 변경(0.2 7단계 float 검토) */
  popoverInside?: boolean;
  /**
   * 계약 변경(0.2 7단계 DataTable): 이벤트 대상에서 듣개를 단 요소 바로 아래까지 사이에 조작 요소가 있는가(듣개를 단 요소 자신은 세지 않는다).
   * 조작 요소: a, button, input, select, textarea, label, summary, [popover], [contenteditable](false 빼고), 조작 역할(button·link·checkbox·radio·switch·tab·option·
   * combobox·textbox·searchbox·slider·spinbutton·menuitem·menuitemcheckbox·menuitemradio). 요소와 역할로만 가른다(부품 이름이 아니다: 행 안의 시각 표시 같은 부품은 조작 요소가 아니다).
   * 행을 누르면 여는 표가 행 안의 단추·체크 상자·메뉴를 누른 것은 열기로 보지 않을 때 쓴다
   */
  interactive?: boolean;
}

export type Handler = (event: NeutralEvent, info: EventInfo) => void;

/**
 * 부위 하나에 붙일 것의 묶음. 연결 층은 이것을 요소에 옮겨 적기만 한다.
 * attrs 에는 role, aria-*, 상태 data-*(값 없는 속성), data-cherrie-part, id, tabindex 같은 것이 든다.
 * class 는 담지 않는다. 클래스는 디자인 묶음의 몫이다.
 */
export interface PropBundle {
  attrs: Record<string, AttrValue>;
  on: Partial<Record<EventName, Handler>>;
  /** 동작에 꼭 필요한 모양만(화면 낭독기 전용 숨김, anchor 이름). 키는 CSS 속성 이름 그대로(케밥) */
  style?: Record<string, string | null>;
  /** 잡기 단계(capture)에서 들을 이벤트 이름. 같은 요소의 앱 듣개보다 먼저 불린다(폼 검사의 submit). 계약 변경(0.2 7단계 input) */
  capture?: EventName[];
}

/* ── 연결 층이 직접 만드는 요소 ───────────────────────────── */

/**
 * 연결 층이 만들어 넣는 내용(목록 상자 옵션, 지우기 단추의 아이콘 등)의 중립 꼴.
 * tag 가 "svg" 면 SVG 이름공간으로 만든다. children 이 undefined 면 연결 층은 그 요소의 자식을 건드리지 않는다
 * (아이콘처럼 디자인 묶음이 안을 채우는 요소).
 */
export interface VNode {
  tag: string;
  /** 형제 사이에서 요소를 다시 쓰기 위한 열쇠. 없으면 자리 순번을 쓴다 */
  key?: string;
  attrs?: Record<string, AttrValue>;
  style?: Record<string, string | null>;
  on?: Partial<Record<EventName, Handler>>;
  children?: Array<VNode | string>;
}

/* ── 요소 참조 ─────────────────────────────────────────────── */

/**
 * 코어가 요소를 가리키는 방법. 코어는 요소를 쥐지 않고 부위 이름(과 항목 열쇠)으로만 부른다.
 * 연결 층이 이것을 실제 요소로 바꾼다(vanilla: 찾아 둔 요소, React: ref 등록부).
 * many 부위를 key 없이 부르면 그 부위의 요소 전부다.
 */
export interface Ref {
  $part: string;
  /** 모음 부위면 항목 열쇠, 아니면 VNode 안 요소의 id. [ 로 시작하면 그 부위 안에서 찾는 속성 선택자(계약 변경 0.2 7단계 input) */
  key?: string;
  /** 계약 변경(0.2 7단계 Chat): 그 요소를 품은 가장 가까운 부위(data-cherrie-part). 메시지 안 단추 → 메시지 */
  closest?: string;
  /** 계약 변경(0.2 7단계 Chat): 그 안의 부위(data-cherrie-part). 없으면 요소 그대로 */
  inner?: string;
  /** 계약 변경(0.2 7단계 Chat): emit detail 에서만. 요소 대신 그 보이는 글자(innerText)를 넣는다 */
  text?: boolean;
}

/* ── 효과(코어가 내는 DOM 요청) ────────────────────────────── */

/** 첫 초점을 고르는 규칙 하나. 위에서부터 차례로 보고 처음 찾은 요소에 초점을 준다 */
export type FocusStrategy =
  /** within 안에서 data-autofocus·autofocus 가 달린 첫 요소 */
  | { match: "autofocus"; within?: Ref }
  /** within 안에서 Tab 으로 갈 수 있는 첫 요소. exclude 부위 안의 요소는 뺀다 */
  | { match: "tabbable"; within?: Ref; exclude?: Ref[] }
  /** ref 가 가리키는 요소 가운데 within 안에 있고 exclude 가 아닌 첫 요소. makeFocusable 이면 초점을 받지 못하는 요소(제목)에 그때 tabindex="-1" 을 단다 */
  | { match: "ref"; ref: Ref; within?: Ref; exclude?: Ref[]; makeFocusable?: boolean };

export type Effect =
  | { type: "focus"; target: Ref; preventScroll?: boolean; onlyIfFocusIn?: Ref[]; orBody?: boolean }
  | { type: "focus-initial"; strategies: FocusStrategy[]; fallback: Ref; preventScroll?: boolean }
  /** 지금 초점이 있는 요소를 id 로 기억한다(문서 몸통이면 기억하지 않는다). target 은 그 요소의 문서를 정한다 */
  | { type: "remember-focus"; id: string; target: Ref }
  /** prefer 가 있으면 그리로, 없으면 remember-focus 로 기억한 요소로 초점을 돌리고 기억을 지운다 */
  | { type: "restore-focus"; id: string; prefer?: Ref; preventScroll?: boolean }
  | { type: "show-modal"; target: Ref }
  | { type: "close-modal"; target: Ref }
  /** raise: 이미 떠 있어도 열린 모달이 있으면 닫았다 다시 띄워 모달 위로 올린다(토스트 영역). 계약 변경(0.2 7단계 float) */
  | { type: "show-popover"; target: Ref; raise?: true }
  /**
   * 바닐라 전용(실행기의 io.ownsDom 이 참일 때만 한다). 열린 모달이 있고 그 안에 같은 부품(data-cherrie 값) 뿌리가 없으면 대상을 모달 안으로 옮기고,
   * 모달이 없으면 옮겨 둔 대상을 원래 자리로 돌린다. 모달 밖 popover 는 눌리지 않기 때문이다(토스트 영역). 계약 변경(0.2 7단계 float)
   * 옮긴 모달이 닫히면 대상을 다음 맨 위 모달(없으면 원래 자리)로 옮기고, 떠 있었으면 다시 띄운다. 맨 위 모달은 열린 차례로 정한다.
   * 열린 모달 안에 같은 부품 뿌리가 따로 있으면 대상을 옮기지 않고 handoff 를 그 뿌리의 기계에 보내고(io.sendTo), 보냈으면 then 을 이 기계에 보낸다
   * (토스트를 모달 안 영역에 넘기고 이쪽에서는 거둔다). handoff·then 은 계약 변경(0.2 7단계 float 검토)
   */
  | { type: "into-modal"; target: Ref; handoff?: MachineEvent; then?: MachineEvent }
  /**
   * 바닐라 전용(실행기의 io.ownsDom 이 참일 때만 한다). target 요소(들)를 container 안 before 앞(없으면 끝)으로 옮긴다.
   * 이미 그 자리면 두어 초점이 빠지지 않게 한다. 넘침 목록이 원본 항목을 한 줄과 펼친 상자 사이로 옮긴다. 계약 변경(0.2 7단계 float)
   */
  | { type: "place"; target: Ref; container: Ref; before?: Ref }
  | { type: "hide-popover"; target: Ref }
  /** 나가는 움직임(CSS animation)이 끝나기를 기다렸다가 then 을 코어에 보낸다. 움직임 줄이기면 바로 보낸다 */
  | { type: "exit"; target: Ref; then: MachineEvent }
  /** 스크롤을 top(기본 0)으로. top 은 계약 변경(0.2 7단계 float, 하단 시트가 맨 위에서 위로 끈 손가락만큼 본문을 민다) */
  | { type: "scroll-top"; target: Ref; top?: number }
  /** 포인터 붙잡기(setPointerCapture). release 면 놓는다. 끌기 동안 포인터가 요소 밖으로 나가도 사건을 받는다. 계약 변경(0.2 7단계 float) */
  | { type: "pointer-capture"; target: Ref; pointerId: number; release?: true }
  /**
   * target 이 보이게 스크롤한다. container 가 있으면 그 칸의 scrollTop 만 맞추고(block 기본 nearest, margin 만큼 띄운다),
   * 없으면 브라우저 scrollIntoView 에 맡긴다(움직임 줄이기가 아니면 부드럽게).
   * block 과 container 생략은 계약 변경(0.2 7단계 input). 옛 reveal 효과와 center 를 이 하나로 합쳤다
   */
  | { type: "scroll-into-view"; target: Ref; container?: Ref; margin?: number; block?: "nearest" | "center" | "start" | "end" }
  /** anchor positioning 을 못 쓰는 브라우저에서만 target 을 anchor 아래(자리가 없으면 위)에 둔다 */
  | { type: "position"; target: Ref; anchor: Ref }
  /** 화면 낭독기 알림 칸의 글자를 비웠다가 다시 적는다(같은 문장도 다시 읽히게) */
  | { type: "announce"; target: Ref; text: string }
  /**
   * 이벤트를 낸다. native 면 new Event(name), 아니면 CustomEvent(name, { detail }).
   * cancelable 이면 막혔을 때 otherwise 를, 아니면 then 을 코어에 보낸다.
   * detail 의 최상위 값이 Ref 면 요소로 바꿔 넣는다.
   */
  | {
      type: "emit"; target: Ref; name: string; detail?: Record<string, unknown>;
      native?: boolean; cancelable?: boolean; then?: MachineEvent; otherwise?: MachineEvent;
    }
  | { type: "timer"; id: string; ms: number; then: MachineEvent }
  // 계약 변경(0.2 7단계 Chat): form 의 requestSubmit()
  | { type: "request-submit"; target: Ref }
  // 계약 변경(0.2 7단계 넘침 감시): 글 칸 높이를 글에 맞춘다(Composer)
  | { type: "autosize"; target: Ref }
  // 계약 변경(0.2 7단계 넘침 감시): 끝(맨 아래)으로 넘긴다. smooth 면 부드럽게(움직임 줄이기면 바로)
  | { type: "scroll-end"; target: Ref; smooth?: boolean }
  /**
   * 계약 변경(0.2 7단계 넘침 감시): target 의 크기·스크롤 치수를 사건 then 으로 보낸다. 처음 한 번(reason start), 넘길 때(scroll),
   * 크기가 바뀔 때(resize, children 이면 지금 있는 자식의 크기가 바뀔 때도), content 면 안에 요소·글자가 더해질 때(content). 같은 id 로 다시 내면 앞의 감시를 끊고 새로 건다.
   * 사건: { type: then, reason, scrollTop, scrollLeft, scrollWidth, scrollHeight, clientWidth, clientHeight }.
   * 넘침 표시(data-overflow-start·end·bottom)는 코어가 이 치수로 셈한다(Table.Wrap·코드 블록·탭 목록이 같이 쓴다)
   */
  // children: 자식의 크기도 본다. 자식이 더해지거나 바뀌면 새 자식으로 다시 건다(7단계 검토 반영)
  | { type: "observe-overflow"; id: string; target: Ref; then: string; content?: boolean; children?: boolean }
  | { type: "cancel-timer"; id: string }
  /* 아래는 입력 부품 묶음(0.2 7단계 input)에서 더함 */
  /** 입력 칸의 setCustomValidity(message). 빈 글자면 지운다. 폼 검사(Field)가 다른 부품이 건 오류를 알아본다 */
  | { type: "validity"; target: Ref; message: string }
  /** 한 번 도는 움직임(오류 흔들림)을 다시 돌린다: attr 를 지웠다가 다시 달고, animationend 에 지운다. 움직임 줄이기면 하지 않는다.
      closest 면 대상에서 가장 가까운 그 선택자의 조상(없으면 대상)에 단다(폼 검사의 칸 감싸개). closest 는 계약 변경(0.2 7단계 input) */
  | { type: "replay"; target: Ref; attr: string; closest?: string }
  /** 입력 칸의 글자를 모두 고른다(select()) */
  | { type: "select"; target: Ref }
  /**
   * 요소를 누른다(click()). 숨긴 파일 칸의 고르기 창을 연다.
   * select 가 있으면 target 요소(들) 안에서 그 선택자(태그·속성 조건)에 맞는 요소를 문서 차례로 모두 누른다(FilterBar 의 초기화가 칩을 눌러 되돌린다).
   * 맞는 요소는 효과를 시작할 때 한 번 찾는다. select 는 계약 변경(0.2 7단계 FilterBar)
   * among 이 있으면 그 id 로 mark 해 둔 요소 가운데 지금도 select 에 맞는 것만 누른다(0.2 7단계 FilterBar 반대 검토)
   */
  | { type: "pick"; target: Ref; select?: string; among?: string }
  /**
   * select 로 찾은 요소들을 id 이름으로 기억해 둔다(누르지 않는다). 뒤의 pick 이 among 으로 그 가운데서만 누른다.
   * 같은 id 의 mark 는 기억에 더한다. unmark 로 비운다. FilterBar 초기화가 첫 박자에 「되돌릴 칩」을 정해 두고, 둘째 박자에
   * 그 사이 사용자가 누른 칩은 건드리지 않는다. 계약 변경(0.2 7단계 FilterBar 반대 검토)
   */
  | { type: "mark"; id: string; target: Ref; select: string }
  | { type: "unmark"; id: string }
  /**
   * 다른 부품의 기계에 사건을 보낸다. target(select 가 있으면 그 안에서 맞는 요소들)이 그 부품의 뿌리여야 하고, 받는 부품은
   * 명세의 requests 에 그 사건 이름을 올려 둬야 받는다(바닐라·React·Vue 모두). 단추를 누르는 대신 쓴다(초점·가상 자판이 움직이지 않는다).
   * 계약 변경(0.2 7단계 FilterBar 반대 검토)
   */
  | { type: "request"; target: Ref; select?: string; event: MachineEvent }
  /** 작성자 마크업이 모자라 동작하지 못할 때 개발자 도구에 알린다(console.warn). 코어는 콘솔을 모른다. 계약 변경(0.2 7단계 FilterBar 반대 검토) */
  | { type: "warn"; message: string }
  /**
   * 폼 조작부를 처음 값으로 되돌린다. 처음 값은 연결 층이 정한다: 바닐라는 defaultSelected·defaultChecked·defaultValue
   * (form.reset() 과 같은 값), React·Vue 는 연결 층이 그 요소를 처음 본 때의 값(제어 칸은 프레임워크가 defaultValue 를 값에 맞춰 적는다).
   * 바뀐 것만 사용자 입력처럼 바꾼다: 체크 칸·라디오는 실제로 누르고(click, 프레임워크의 onChange 가 듣는 사건), select 는 change,
   * 그 밖의 칸은 원형 setter 로 값을 넣고 input 다음 change. select 가 있으면 target 안에서 그 선택자에 맞는 요소들이 대상이다.
   * 계약 변경(0.2 7단계 FilterBar)
   */
  | { type: "restore-default"; target: Ref; select?: string }
  /**
   * target 요소(들)를 듣개·상태째 into 요소의 끝으로 옮긴다. 원래 자리에는 표식을 남긴다. 옮겨 가 있는 동안 연결 층은 그 요소를
   * 여전히 그 부위의 요소로 본다(바닐라의 부위 찾기·문서 감시). 실행기를 없애면(부품을 떼면) 옮긴 요소는 원래 자리로 돌아가고,
   * 옮겨 간 곳이 든 열린 dialog 는 닫힌다. 좁은 폭의 FilterBar 가 거르기 묶음을 바닥 시트로 옮긴다. 계약 변경(0.2 7단계 FilterBar)
   * 프레임워크가 그린 요소는 그 프레임워크가 옮긴다: 실행기는 요소를 직접 옮기지 않고, 연결 층이 그 요소를 그려 둔 그릇
   * (movable 부위의 포털 대상, dom/move.js 의 holder)을 옮긴다. 그릇이 없는 프레임워크 요소는 옮기지 않는다
   */
  | { type: "move"; target: Ref; into: Ref }
  /** move 로 옮긴 target 요소(들)를 원래 자리로 되돌린다. 계약 변경(0.2 7단계 FilterBar) */
  | { type: "move-back"; target: Ref }
  /** 사용자가 친 것처럼 칸에 글자를 넣는다(value 를 바꾸고 input·change 를 낸다). 묶음 부품이 품은 다른 부품의 칸을 바꿀 때. 계약 변경(0.2 7단계 input) */
  | { type: "fill"; target: Ref; value: string }
  /**
   * target 이 든 문서 전체의 keydown 을 듣는다(초점이 부품 밖이어도 받는 Esc). keys 가운데 하나면 then 에 key 를 더해 보낸다.
   * prevent 면 기본 동작과 전파를 막는다. 같은 id 는 하나만 단다. unlisten 이나 실행기 destroy 로 뗀다. 계약 변경(0.2 7단계 float)
   */
  | { type: "listen-key"; id: string; target: Ref; keys: string[]; capture?: boolean; prevent?: boolean; then: MachineEvent }
  /**
   * 클립보드에 text 를 쓴다. 되면 then, 권한 거절·timeout ms(기본 1000) 안에 답이 없으면 otherwise. 계약 변경(0.2 7단계 float).
   * target 은 어느 창의 클립보드인지 정한다(없으면 지금 창). then·otherwise 가 없으면 보내지 않는다(0.2 7단계 data 묶음)
   */
  | { type: "clipboard"; target?: Ref; text: string; then?: MachineEvent; otherwise?: MachineEvent; timeout?: number }
  /**
   * text 대신 요소(from)의 글자를 줄 단위로 읽어 쓴다(블록 자식 줄마다 textContent 를 "\n" 으로 잇고 빈 줄도 남긴다).
   * 요소를 못 찾으면 otherwise. 계약 변경(0.2 7단계 code-block)
   */
  | { type: "clipboard"; from: Ref; then?: MachineEvent; otherwise?: MachineEvent; timeout?: number }
  /** target 의 글자를 고른다(입력 칸은 select()). 복사하지 못했을 때 사용자가 직접 복사하게. 계약 변경(0.2 7단계 float) */
  | { type: "select-text"; target: Ref }
  /**
   * target 의 지금 글자를 읽어 then 에 text 로 더해 보낸다. 입력 칸(value 가 있고 단추가 아닌 요소)은 value, 그 밖은 textContent.
   * 요소가 없으면 text 는 "". 누른 때의 값을 읽는다(복사 단추). 계약 변경(0.2 7단계 float 검토)
   */
  | { type: "read-text"; target: Ref; then: MachineEvent }
  /**
   * target 요소의 자리(into 의 안쪽 왼쪽 끝에서 잰 가로 자리, 스크롤 포함)와 폭을 into 의 CSS 변수(vars.left·vars.width)로 적는다.
   * 소수점 폭까지 잰다. reveal 이면 into 가 가로로 넘칠 때 target 이 into 의 scroll-padding(없으면 안쪽 여백, 최소 8px) 안에 보이게 스크롤한다.
   * 고른 칸을 따라가는 표시(Segmented 알약)가 쓴다. 계약 변경(0.2 7단계 list-b. nav 와 합칠 때 measure 에서 measure-into 로 이름을 바꿨다)
   */
  | { type: "measure-into"; target: Ref; into: Ref; vars: { left?: string; width?: string }; reveal?: boolean }
  /**
   * targets 의 크기가 바뀌거나 글꼴이 들어오면 then 을 보낸다. 같은 id 로 다시 내면 대상을 바꿔 다시 지켜본다(항목이 바뀌었을 때).
   * 실행기를 없애면 지켜보기도 끝난다. 계약 변경(0.2 7단계 list-b)
   */
  | { type: "observe-resize"; id: string; targets: Ref[]; then: MachineEvent }
  /**
   * 요소의 살아 있는 값(property)을 적는다(radio 의 checked). 다를 때만 적고, 이벤트는 내지 않는다.
   * 사용자 조작이 바꾸는 브라우저 상태를 명령형 API 가 바꿀 때 쓴다. 원본 select 의 selectedIndex 도 이것으로 한 번 쓴다
   * (다시 그릴 때 되쓰지 않으므로 앱이 바꾼 값을 덮지 않는다). target 이 모음 부위면 모두에 쓴다. 계약 변경(0.2 7단계 list-b·Select)
   */
  | { type: "set-prop"; target: Ref; prop: string; value: unknown }
  /**
   * 넘침 맞추기: items 를 모두 보이게 하고(alongside 도, reserve 도) container 가 가로로 넘치면 items 를 뒤에서부터 숨긴다
   * (앞의 keep 개는 남긴다. items[i] 를 숨길 때 alongside[i - 1] 도 숨긴다). 넘치지 않으면 reserve 를 숨긴다.
   * 숨긴 수를 { ...then, count } 로 보낸다. 코어는 그 수로 hidden 을 다시 적는다(같은 값이다).
   * Toolbar 가 뒤쪽 묶음을 「더보기」로 접을 때 쓴다. 계약 변경(0.2 7단계 list-b)
   */
  /** 가로 넘침 표시: target 이 앞·뒤로 더 있으면 data-overflow-start·data-overflow-end 를 단다(스크롤·크기 바뀜마다). 옛 00-core.js 기능. 계약 변경(0.2 7단계 list-b) */
  | { type: "watch-overflow"; id: string; target: Ref }
  | { type: "fit"; container: Ref; items: Ref; alongside?: Ref; reserve?: Ref; keep?: number; then: MachineEvent }
  /**
   * 계약 변경(7단계 묶음 A). target 을 뷰포트의 한 점(x, y. 또는 at 요소의 아래쪽: 왼쪽 + min(폭/2, 48), 아래)에 fixed 로 둔다.
   * 오른쪽·아래로 넘치면 점의 왼쪽·위로 뒤집고(가장자리 margin, 기본 8), 뒤집은 결과를 then 에 { flipX, flipY } 로 붙여 보낸다
   */
  | { type: "place-point"; target: Ref; x?: number; y?: number; at?: Ref; margin?: number; then: MachineEvent }
  /**
   * 계약 변경(7단계 묶음 A). 열린 target(하위 메뉴)의 상자를 재어 then 에 { flip, shift } 를 붙여 보낸다.
   * flip: 오른쪽으로 넘친다. shift: 위아래로 넘치지 않게 옮길 px(0 이면 그대로)
   */
  | { type: "measure-fit"; target: Ref; margin?: number; then: MachineEvent }
  /**
   * 계약 변경(7단계 묶음 A). target 부위가 든 문서·창에 듣개를 단다(부품 밖의 누르기, 창 크기·스크롤·초점 잃기, 전역 단축키).
   * outside 면 target 부위 밖에서 난 이벤트만, key 를 주면 그 키(mod: Ctrl 또는 ⌘, Alt·Shift 없이)만 받는다.
   * prevent 면 받은 이벤트의 기본 동작을 막는다. 받으면 then 을 보낸다. 같은 id 를 다시 달면 앞의 것을 뗀다
   */
  | {
      type: "listen"; id: string; target: Ref; on: "document" | "window"; events: string[]; capture?: boolean;
      outside?: boolean; key?: { key: string; mod?: boolean }; prevent?: boolean; then: MachineEvent;
      /** key 와 함께: 이 문서 안 iframe 이 postMessage({ type: "armatura:shortcut", key }) 로 넘긴 같은 키도 받는다(초점이 iframe 안이면 키가 이 문서까지 오지 않는다) */
      frames?: boolean;
    }
  | { type: "unlisten"; id: string }
  /**
   * 요소의 자리·크기와 고른 계산 스타일(css 의 이름들, 사용자 정의 속성도 된다)을 재서 then 에 boxes(target 요소마다 Measure)를 붙여 보낸다.
   * 탭 표시줄의 자리, 목차의 지난 절처럼 화면을 봐야 아는 판단에 쓴다. 계약 변경(0.2 7단계 nav)
   */
  | { type: "measure"; target: Ref; css?: string[]; then: MachineEvent }
  /**
   * 바깥 신호를 지켜보다가 올 때마다 then 을 보낸다. id 하나에 지켜보기 하나(같은 id 로 다시 내면 바꾼다). 계약 변경(0.2 7단계 nav)
   * - scroll: 스크롤 상자(scroller: "self" 기본 = target, "nearest" = target 에서 가장 가까운 스크롤 상자 없으면 창, "window")의 스크롤.
   *   then 에 scroll(ScrollState)을 붙인다. initial 이 false 가 아니면 붙이자마자 한 번 보낸다
   * - resize: target 요소들의 크기 바뀜(ResizeObserver). viewport 면 창 크기 바뀜도
   * - media: 미디어 질의(query)의 참·거짓. then 에 matches 를 붙이고, 붙이자마자 한 번 보낸다
   */
  /** orWindow: scroll 대상이 없으면(가리킨 id 가 없음) 이 부위가 든 창을 지켜본다 */
  | { type: "observe"; id: string; on: "scroll" | "resize" | "media"; target: Ref; scroller?: "self" | "nearest" | "window"; orWindow?: Ref; initial?: boolean; viewport?: boolean; query?: string; then: MachineEvent }
  /**
   * within(없으면 target 의 문서) 안의 제목(selector, 기본 "h2[id], h3[id]")을 읽어 then 에 items: [{ id, label, level }] 로 보낸다.
   * label 은 data-toc-label, 없으면 제목 글자(제목 자신을 가리키는 링크·aria-hidden 은 뺀다). 이름이 빈 제목은 뺀다
   */
  | { type: "read-headings"; target: Ref; within?: Ref; selector?: string; then: MachineEvent }
  /** 지켜보기 tab-loop: 걸린 동안 Tab·Shift+Tab 이 target 안 보이는 초점 자리의 끝과 처음에서 감아 돈다(popover 처럼 브라우저가 가두지 않는 칸) */
  | { type: "observe"; id: string; on: "tab-loop"; target: Ref }
  /** 같은 id 의 지켜보기를 끊는다(observe·observe-overflow·observe-resize·watch-overflow 가 한 표를 쓴다) */
  | { type: "unobserve"; id: string }
  /** 계약 변경(0.2 7단계 DataTable): 문서를 그 주소로 옮긴다(location.assign). 행 열기를 막지 않았을 때 data-href 로 간다 */
  | { type: "navigate"; href: string };

/** measure 효과가 재는 값. offset* 은 offsetParent 기준, rect 는 화면 기준(getBoundingClientRect) */
export interface Measure {
  offsetLeft: number; offsetTop: number; offsetWidth: number; offsetHeight: number;
  rect: { top: number; bottom: number; left: number; right: number; width: number; height: number };
  scrollTop: number; scrollLeft: number; scrollHeight: number; scrollWidth: number; clientHeight: number; clientWidth: number;
  /** 요청한 계산 스타일 값(앞뒤 공백 뺌) */
  css: Record<string, string>;
}

/** observe scroll 이 붙이는 값. 창이면 window 가 참이고 문서 전체의 값이다 */
export interface ScrollState {
  window: boolean;
  /** 상자의 화면 위 자리(getBoundingClientRect().top, 창은 0)와 계산 값 scroll-padding-top(px). 계약 변경(0.2 7단계 묶음 D 후속, 목차 기준선) */
  top: number; scrollPaddingTop: number;
  scrollTop: number; scrollLeft: number; clientHeight: number; clientWidth: number; scrollHeight: number; scrollWidth: number;
}

/* ── 상태 기계 ─────────────────────────────────────────────── */

/**
 * 코어에 보내는 사건. 연결 층이 보내는 것은 $ 로 시작한다($options, $items, $label — 뿌리의 이름이 바뀜,
 * $controlled { name, on } — 그 값을 바깥이 제어하는지, $control { name, value } — 바깥이 정한(승인한) 값).
 * $ 사건은 사실이라 제어 값 관문을 지나지 않는다
 */
export interface MachineEvent {
  type: string;
  [field: string]: unknown;
}

/** 모음 부위(메뉴 항목, select 의 option)에서 읽은 항목 하나. key 는 연결 층이 정한다 */
export interface ItemData {
  key: string;
  [field: string]: unknown;
}

export interface MachineInit {
  /** 붙은 이름(data-cherrie 값). 이벤트 이름(cherrie-<name>:select)에 쓴다 */
  name: string;
  options: Record<string, unknown>;
  /** 부위별 id. 작성자가 적은 id 가 있으면 그것, 없으면 연결 층이 만든다 */
  ids: Record<string, string>;
  /** 모음 부위의 첫 항목 목록 */
  items: Record<string, ItemData[]>;
  /** 뿌리의 이름(aria-labelledby 가 가리키는 글자, 없으면 aria-label) */
  label?: string;
  /**
   * 연결 층 하나(바닐라 start() 한 번, React Provider 하나)가 나눠 주는 공유 저장소. 키가 처음 불릴 때 make() 로 만든다.
   * 부품끼리 나누는 기록(서랍 쌓임 "cherrie:drawer-stack")은 모듈 전역이 아니라 여기에 둔다.
   * 주지 않으면 기계 하나만의 저장소를 쓴다(다른 기계와 나누지 않는다). 계약 변경(0.2 3단계 검토 반영)
   */
  shared?: <T>(key: string, make: () => T) => T;
  /**
   * 코어가 짓는 이름(id, anchor 이름)의 접두. 있으면 코어는 모듈 전역 고유 번호 대신 이것으로 짓는다.
   * 서버에서 그린 HTML 과 브라우저에서 다시 그린 것이 같은 이름이어야 하는 연결 층(React 수화)이 useId 로 지어 준다. 바닐라는 주지 않는다.
   * CSS 이름(dashed ident)에 들어가므로 영문자·숫자·-·_ 만 쓴다.
   */
  idBase?: string;
}

/** 명령형 API 의 가장 넓은 꼴. 부품마다의 정확한 꼴은 그 부품 모듈의 <부품>Api 다 */
export type ApiShape = Record<string, (...args: never[]) => unknown>;

/**
 * 명세의 첫 타입 인자(명령형 API)가 받는 꼴: 메서드를 가진 객체 타입이다(type 이든 interface 든).
 * 부위 이름("root" | "panel")은 여기에 오지 않는다. 부위는 셋째 타입 인자(부위 표: 부위 이름 → 기본 태그)에 적는다.
 * 옛 꼴 ComponentSpec<"root" | "panel"> 은 이 이름이 든 오류(does not satisfy the constraint 'ApiObjectNotPartNames')가 난다
 */
export type ApiObjectNotPartNames = object & ApiObjectMarker;
/** ApiObjectNotPartNames 가 오류 문구에 제 이름으로 보이게 하는 빈 표지. 아무 객체 타입이나 여기에 대입된다 */
export interface ApiObjectMarker {}

/** 타입 인자를 가리지 않고 명세를 받는 자리(바닐라 start 의 목록, 중첩 부품, 연결 층)의 타입. 타입을 적은 명세도 적지 않은 명세도 들어간다 */
export type AnySpec = ComponentSpec<object, object, Record<string, string>, object, object>;

/** 명령형 API 가 없는 부품의 <부품>Api */
export type NoApi = Record<never, never>;
/** 알리는 사건이 없는 부품의 <부품>Events */
export type NoEvents = Record<never, never>;

/**
 * 사건 표(사건 이름 → detail)에서 알림 효과 하나의 꼴. 코어가 emit 효과를 만드는 자리에 붙여(@satisfies) 이름과 detail 을 표와 맞춘다.
 * 이름은 `cherrie-<부품>:<사건>` 이고 표의 열쇠는 <사건> 이다.
 */
export type Emit<E, K extends keyof E & string> = {
  type: "emit"; target: Ref; name: `${string}:${K}`;
  cancelable?: boolean; then?: MachineEvent; otherwise?: MachineEvent;
} & ({} extends E[K] ? { detail?: EmitDetail<E[K]> } : { detail: EmitDetail<E[K]> });

/**
 * 표의 detail 꼴(받는 쪽이 보는 것)을 코어가 적는 꼴로 바꾼다. 연결 층이 최상위 Ref 를 요소로, Ref 배열을 요소 배열로,
 * text 표시가 있는 Ref 를 그 글자로 바꾸므로(dom/effects.js 의 emit), 코어는 요소 자리에 Ref 를 적는다
 */
export type EmitDetail<D> = { [P in keyof D]: EmitValue<D[P]> };
type EmitValue<V> =
  [V] extends [Element | null | undefined] ? Ref | Exclude<V, Element>
  : [V] extends [ReadonlyArray<Element | null>] ? Ref[]
  : [V] extends [string] ? V | (Ref & { text: true })
  : V;

export interface Machine<S = unknown, A = ApiShape> {
  getState(): S;
  /** 상태가 바뀌거나 효과가 쌓이면 부른다. 돌려준 함수를 부르면 구독을 끊는다 */
  subscribe(listener: () => void): () => void;
  send(event: MachineEvent): void;
  /** 부위의 속성 묶음. 만들어 넣는 부위가 지금 없어야 하면 null */
  props(part: string, key?: string): PropBundle | null;
  /**
   * 연결 층이 채울 자식. undefined 면 자식을 건드리지 않는다. 모음 부위(many)는 항목마다 key(항목 열쇠)를 주고 부른다:
   * 그 항목 요소 안의 자식(단계마다의 낭독 글자. 계약 변경 0.2 7단계 nav. 복사 단추 안의 아이콘·타이머 글자 칸도 같다)과, 항목마다 만드는 부위(generate.each)의 자식(0.2 7단계 input)
   */
  children(part: string, key?: string): Array<VNode | string> | undefined;
  /** 쌓인 효과를 꺼낸다. 연결 층은 속성을 다 옮겨 적은 뒤에 부른다 */
  takeEffects(): Effect[];
  /**
   * 쌓인 요청을 꺼낸다. 바깥이 제어하는 값($controlled)을 사용자 조작이 바꾸려 하면 코어는 그 전이를 하지 않고(효과도 없다)
   * 요청 { name, value } 만 쌓는다. 연결 층은 on<이름>Change(value) 를 부르고, 부모가 값을 바꾸면 $control 로 보낸다(요청-승인).
   * 같은 값의 요청이 여럿이면 마지막 것 하나다. 계약 변경(0.2 4단계 검토 반영)
   */
  takeRequests(): Array<{ name: string; value: unknown }>;
  /** 명령형 API(open, close, setOptions…). 부르면 send 로 바뀐다 */
  api: A;
  /**
   * 바깥(공유 저장소)을 구독한다. 연결 층은 붙일 때(바닐라 mount, React useEffect) 부르고, 뗄 때 돌려받은 함수를 부른다.
   * 만들기(create)는 바깥을 건드리지 않는다. 그래서 만들고 버린 기계(React StrictMode)는 새지 않는다.
   * 돌려받은 함수는 여러 번 불러도 한 번만 돈다. destroy 는 남은 연결을 모두 끊는다. 계약 변경(0.2 3단계 검토 반영)
   * 명세가 createMachine 에 mount: true 를 주면 connect 가 사건 { type: "$mount" } 를 한 번 보낸다(붙은 뒤에 할 일: 처음 change 알림, 타이머 시작).
   * $mount 는 $ 사건이라 제어 관문을 지나지 않는다. 계약 변경(0.2 7단계 input — OtpInput·TagInput·FileUpload)
   */
  connect(): () => void;
  destroy(): void;
}

/* ── 부품 명세(연결 층이 부품 이름 없이 일하게 하는 자료) ── */

/**
 * 요소 찾기. 연결 층은 부위마다 이 목록을 위에서부터 시도한다. 클래스는 읽지 않는다.
 * { part: true } 는 [data-cherrie-part="<부위 이름>"] 자리다. 목록에 없으면 맨 끝에 있다고 본다.
 */
export type Finder =
  | { self: true }
  | { part: true }
  | { role: string[] }
  /** 네이티브 요소. 태그와 속성 조건만 쓴 CSS 선택자(예: input:not([type=hidden]), select, option) */
  | { native: string }
  /** 이 속성을 단 요소(data-cherrie-close 같은 Q9 속성). anywhere 면 뿌리 안이 아니라 문서 어디서든 찾는다(data-cherrie-toast 단추). 계약 변경(0.2 7단계 float)
   *  owner 는 anywhere 와 함께 쓴다: 요소의 owner 속성 값이 뿌리 id 면 그 뿌리 것. 값이 없으면 요소가 든 dialog(모달이 아닌 채 열린 <dialog open> 은 빼고)
   *  안의 같은 data-cherrie 뿌리 것, 그런 뿌리가 없으면 dialog 밖의 첫 뿌리 것(없으면 문서의 첫 뿌리) */
  | { attr: string; anywhere?: true; owner?: string }
  /** from 부위의 attr 값이 가리키는 id 의 요소(aria-controls, aria-labelledby) */
  | { idref: string; from?: string }
  /** within 부위(폼 조작부)의 이름표(브라우저의 labels: <label for>, 감싼 label). 계약 변경(0.2 7단계 Select) */
  | { labels: true }
  /** 문서 어디서든 attr 값이 뿌리의 id 와 같은 요소(data-cherrie-open="id") */
  | { opener: string }
  /** 뿌리 바로 앞 형제 요소(이름 옆 복사 단추의 대상 글자). 계약 변경(0.2 7단계 float)
   *  notParts: 앞 형제의 data-cherrie-part 가 이 가운데 하나면(앞 부품이 만들어 넣은 말풍선·알림 칸) 대상이 없다. 계약 변경(0.2 7단계 float 검토) */
  | { sibling: "previous"; notParts?: string[] }
  /** 문서 어디서든 href="#id" 의 id 가 linkTo 부위(모음이면 모두)의 id 인 링크(건너뛰기 링크). 계약 변경(0.2 7단계 묶음 D 후속, Frame) */
  | { linkTo: string }
  /** 뿌리(자신 포함)에서 가장 가까운, 이 선택자(태그·속성 조건만)에 맞는 조상. 계약 변경(0.2 7단계 input) */
  | { closest: string };

/** 만들어 넣는 요소의 자리: near 부위(에서 up 단계 위의 요소)를 기준으로 */
export interface Placement {
  near: string;
  up?: number;
  /**
   * body 는 near 요소가 든 문서의 body 끝이다(뿌리의 CSS 를 물려받지 않아야 하는 시트). 요소를 직접 그리는 연결 층은 문서 body 로 포털한다(React createPortal, Vue Teleport. React 포털 안 사건은 React 나무를 따라 올라오므로 처리기가 산다).
   * body 에 만든 요소는 뿌리 밖에 있어도 그 부품의 것이다. 계약 변경(0.2 7단계 FilterBar)
   */
  where: "append" | "prepend" | "before" | "after" | "body";
  /** 기준 요소에서 이 선택자(태그·속성 조건만)에 맞는 가장 가까운 조상(자신 포함)으로 옮긴다. 없으면 이 자리는 없다. 계약 변경(0.2 7단계 input) */
  closest?: string;
}

export interface GenerateSpec extends Placement {
  tag: string;
  /**
   * 이 모음 부위의 항목마다 하나씩 만든다(폼 검사의 칸마다 오류 상자). near 가 each 와 같으면 그 항목이 기준이다.
   * props(부위, 항목 열쇠)가 null 이면 그 항목의 요소는 없다. 바닐라만 그린다. 계약 변경(0.2 7단계 input)
   */
  each?: string;
  /** near 부위가 없을 때 차례로 볼 자리(예: 제목이 없는 서랍의 돌아가기 단추 → 머리 → 상자). 계약 변경(0.2 3단계 검토 반영) */
  fallback?: Placement[];
}

/** 요소에서 값 하나 읽기. 처음 붙을 때와 지켜보는 속성이 바뀔 때 연결 층이 읽는다 */
export interface ReadSpec {
  /** 어느 부위에서 읽나(기본 root). 모음 항목의 read 에서는 항목 자신 */
  part?: string;
  attr?: string;
  /** DOM 프로퍼티(disabled, readOnly, value). 점 경로(validity.valueMissing)도 된다(계약 변경 0.2 7단계 input) */
  prop?: string;
  /** 글자 내용(앞뒤 공백 뺌) */
  text?: true;
  /** 가장 가까운 조상 태그에서 읽기(option 의 optgroup label) */
  ancestor?: string;
  /** 안쪽의 처음 맞는 요소에서 읽기(단추 안 아이콘의 data-icon, 나무 항목의 이름표, 파일 올리기 행의 이름 span). ancestor 다음에 본다. 계약 변경(0.2 7단계 list-b) */
  descendant?: string;
  /** 그 선택자에 맞는 조상의 수(자신 제외). 나무 항목의 깊이. 있으면 다른 칸을 보지 않는다. 계약 변경(0.2 7단계) */
  depth?: string;
  /** 계약 변경(0.2 7단계): 처음 마크업에서만 읽는 값(고름·펼침·체크의 처음 상태). 그 뒤는 코어가 원천이라, 요소를 그리는 연결 층은 이 속성을 작성자 입력으로 보지 않는다(코어 묶음이 이긴다) */
  initial?: boolean;
  /** attr 값이 이것과 같으면 true */
  equals?: string;
  /** attr 이 있으면 true */
  present?: true;
  /** 수로 바꾼다 */
  number?: true;
  /** 모음에서 한 항목만 갖는 값(지금 쪽의 aria-current). 작성자가 한 항목에라도 주면 그 모음 전체를 작성자가 맡고, 코어는 다른 항목에 표시를 더하지 않는다 */
  exclusive?: true;
  /** 자식 요소 수(<wbr> 은 세지 않는다). 글자만 든 요소인지 가린다 */
  elements?: true;
  /**
   * 안쪽에서 이 선택자(태그·속성 조건)에 맞는 요소의 수. 계약 변경(0.2 7단계 FilterBar).
   * 선택자 안의 속성 이름은 지켜보는 속성이 된다. 속성이 아닌 값(selected·checked·value)의 바뀜은 사건 때 다시 읽기(PartSpec.live)로 본다
   */
  count?: string;
  /**
   * count 와 함께: 폼 조작부가 처음 값과 다른 것만 센다. select 는 꺼지지 않았고 옵션 고름이 defaultSelected 와 다를 때,
   * 체크 칸·라디오는 처음에 꺼져 있다가 켜졌을 때, 그 밖의 칸은 꺼지지 않았고 value 가 defaultValue 와 다를 때. 계약 변경(0.2 7단계 FilterBar)
   */
  changed?: true;
  /** 앞의 것이 비면 차례로 본다 */
  any?: ReadSpec[];
  default?: unknown;
  /**
   * 계약 변경(0.2 7단계 ChatPanel): 브라우저 상태가 원천인 옵션(창의 hidden). 요소를 직접 그리는 연결 층에서
   * 공급자 prop 은 처음 값만 정하고, 붙은 뒤로는 문서에서 읽는다(앱이 속성을 직접 바꾸면 그것을 따른다)
   */
  fact?: true;
  /** 계약 변경(0.2 7단계 검토 반영): 요소를 그리는 연결 층 prop 의 타입(TypeScript 꼴). 읽은 값 말고도 받는 꼴이 있을 때(Timestamp now: "Date | string") */
  propType?: string;
  /** 계약 변경(0.2 7단계 검토 반영): 연결 층·그리기가 적는 안쪽 값(Chart 의 count·drawn). 공개 prop 이 아니고 늘 문서에서 읽는다 */
  internal?: true;
}

export interface PartSpec {
  find?: Finder[];
  /**
   * 연결 층이 이 부위를 직접 그릴 때(React·Vue 의 부위 컴포넌트) 쓰는 기본 태그. 바닐라는 읽지 않는다.
   * generate 가 있는 부위는 generate.tag 를 쓴다.
   */
  tag?: string;
  /**
   * 이 부위의 요소는 이 부위들도 맡는다(머리의 X 단추 close 는 닫는 단추 closer 이기도 하다).
   * 요소를 직접 그리는 연결 층은 이 부위들의 묶음을 함께 합쳐 단다. 바닐라 마크업은 두 표시를 다 달므로 바닐라는 읽지 않는다.
   */
  also?: string[];
  /** 이 부위 안에서 찾는다(기본 root). opener·idref·self 는 무시 */
  within?: string;
  many?: boolean;
  /** 못 찾으면(또는 find 가 없으면) 연결 층이 만들어 넣는다 */
  generate?: GenerateSpec;
  /** many 부위의 항목마다 읽을 필드 */
  read?: Record<string, ReadSpec>;
  /**
   * many 부위의 항목이 값만 싣는 자료(원본 select 의 option)라, 연결 층이 붙기 전에 공급자의 자식에서 미리 훑어 읽어도 된다.
   * 서버 그리기는 앞에서부터 한 번만 그리므로, 항목보다 먼저 그려지는 부위(Combobox 의 입력 칸)가 고른 값의 글자를 알려면 이것이 필요하다
   */
  ahead?: boolean;
  /**
   * many 부위를 이벤트 처리 직전에 다시 읽어 EventInfo.items 로 넘긴다(폼 검사가 제출 순간의 validity 를 볼 때).
   * 브라우저 상태(validity)는 속성 변화로 알 수 없어 지켜볼 수 없다. 계약 변경(0.2 7단계 input)
   * true 면 모든 사건에서 항목 전부를 읽는다. 객체면 full 에 든 사건만 전부 읽고, 그 밖의 사건은 대상이 든 항목과
   * group 필드(read 의 이름) 값이 같은 항목만 읽는다(입력마다 모든 칸을 읽지 않는다). 대상이 항목 밖이면 빈 목록이다
   */
  live?: boolean | { full: EventName[]; group?: string };
  /**
   * 효과 move 의 대상이 될 수 있는 부위. 요소를 직접 그리는 연결 층(React·Vue)은 이 부위를 처음부터 연결 층이 가진 그릇
   * (display: contents, data-cherrie-holder) 안에 포털로 그리고, 제자리 표시(숨은 span, data-cherrie-anchor)를 둔다.
   * move 는 그 그릇을 옮기므로 프레임워크가 쥔 요소의 자리는 바뀌지 않고, 포털 대상이 그대로라 다시 붙지 않는다(안쪽 상태가 남는다).
   * 서버 그리기와 수화 중에는 제자리에 그리고, 수화가 끝나면 그릇으로 옮겨 그린다(이때 한 번 다시 붙는다). 바닐라는 읽지 않는다.
   * 계약 변경(0.2 7단계 FilterBar 반대 검토)
   */
  movable?: true;
}

/**
 * 바깥에서 제어할 수 있는 값 하나(React 의 open·onOpenChange, value·onValueChange 꼴).
 * 상태 모양은 부품마다 다르므로, 연결 층이 부품 이름 없이 값을 읽고 바꾸도록 코어가 읽기·바꾸기를 함께 낸다.
 */
export interface ControlSpec<S = unknown> {
  /**
   * 값의 꼴. 생성기가 타입을 쓸 때 읽는다(boolean → open: boolean, string → value: string | null, number → value: number | null,
   * string[] → value: readonly string[] | null. 받는 값은 null 도 된다). 동작에는 쓰지 않는다
   */
  type?: "boolean" | "string" | "number" | "string[]";
  /**
   * 알리는 값(on<이름>Change 의 인자)이 null 일 수 있다(고른 것 없음: List·TreeList value, 빈칸: NumberInput value). 생성기가 타입을 쓸 때만 읽는다.
   * 없으면 코어의 꼴 그대로다(Combobox value 는 고른 것이 없으면 "" 라 null 이 아니다. Slider value 는 늘 수다)
   */
  nullable?: boolean;
  /** 지금 상태에서 그 값. normalize 를 거친 꼴로 돌려준다. 연결 층은 values.js 의 sameValue 로 견준다(배열은 칸마다, 그 밖은 Object.is) */
  get(state: S): unknown;
  /** 그 값으로 바꾸는 사건. value 는 normalize 를 거친 값이다 */
  set(value: unknown): MachineEvent;
  /**
   * 바깥에서 받은 값을 코어의 꼴로(Combobox value: null·undefined → "", 숫자 → 문자열. open: 참·거짓).
   * 연결 층은 제어 값을 견줄 때 normalize(prop) 와 get(state) 를 sameValue(dom/instance.js: 배열은 칸마다, 그 밖은 Object.is)로 견준다.
   * 같은 값의 $control 은 같은 상태를 돌려줘야 한다(아니면 그릴 때마다 다시 맞춘다). 없으면 그대로다
   */
  normalize?(value: unknown): unknown;
  /**
   * 바깥이 제어하는 동안 사용자 조작이 이 값을 바꾸려 할 때, 전이를 통째로 버리지 않고 이 값만 되돌린다.
   * [이 값을 prev 로 되돌린 상태, 남길 효과]를 돌려준다. 없으면 전이를 버린다(상태·효과 모두).
   * 치는 글자처럼 함께 바뀐 다른 상태를 남겨야 할 때 쓴다(Combobox value·open)
   */
  keep?(next: S, prev: S, effects: Effect[]): [S, Effect[]];
}

/**
 * 부품 명세. 타입 인자 다섯은 타입 전용이다(실행 때는 없다). 코어가 내는 명세(index.d.ts)는 다섯을 모두 적어 두고(spec-types.d.ts),
 * 직접 만든 명세는 적지 않으면 가장 넓은 꼴이다.
 *   A: 명령형 API(<부품>Api). E: 사건 표(사건 이름 → detail). P: 부위 표(부위 이름 → 기본 태그).
 *   O: 옵션 표(옵션 이름 → prop 타입). C: 제어 값 표(제어 값 이름 → 알리는 값의 타입)
 */
export interface ComponentSpec<A extends ApiObjectNotPartNames = ApiShape, E extends object = Record<string, unknown>, P extends Record<string, string> = Record<string, string>, O extends object = Record<string, unknown>, C extends object = Record<string, unknown>> {
  name: string;
  parts: Record<keyof P & string, PartSpec>;
  options?: Record<string, ReadSpec>;
  /** 제어할 수 있는 값. 이름이 open 이면 React 는 open·defaultOpen·onOpenChange prop 을 받는다 */
  controls?: Record<string, ControlSpec>;
  /**
   * 중첩 부품: 이 부품의 VNode 안에 data-cherrie="<이름>" 으로 그리는 다른 부품의 명세(Toolbar 더보기의 Menu).
   * 요소를 직접 그리는 연결 층(React·Vue)은 VNode 내용을 그린 부위 요소 안에서 이 목록의 부품만 바닐라와 같은 규칙으로 붙인다
   * (생기면 붙이고, 다시 그려도 유지하고, 사라지면 뗀다). 바닐라는 문서 전체를 지켜보므로 이 칸을 읽지 않는다. 계약 변경(7단계 묶음 A Toolbar React)
   */
  nested?: AnySpec[];
  /**
   * 다른 부품이 효과 request 로 이 부품의 뿌리에 보내면 받는 사건 이름(MultiSelect 의 clear). 여기 없는 사건은 버린다.
   * 연결 층은 뿌리 요소에서 "cherrie:request" 사건(detail 이 MachineEvent)을 듣는다. 계약 변경(0.2 7단계 FilterBar 반대 검토)
   */
  requests?: string[];
  create(init: MachineInit): Machine<unknown, A>;
  /**
   * 타입 전용 표지: 사건 표·부위 표·옵션 표·제어 값 표를 싣는다. 실행 때는 없고 아무도 읽거나 쓰지 않는다.
   * React 연결 층의 createComponent 가 이 타입으로 on<사건> prop, 부위 컴포넌트(Root, Panel …), 옵션·제어 값 prop 의 타입을 만든다
   */
  __types?(events: E, parts: P, options: O, controls: C): void;
}

/** 명세의 명령형 API 타입 */
export type SpecApi<S> = S extends { create(init: MachineInit): Machine<unknown, infer A> } ? A : never;
/** 명세의 사건 표(사건 이름 → detail) */
export type SpecEvents<S> = S extends { __types?(events: infer E, parts: never, options: never, controls: never): void } ? E : never;
