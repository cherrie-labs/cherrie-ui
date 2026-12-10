/* 생성물 — 고치지 않는다. 원천: src/partmap/*.json. 다시 만들기: node scripts/gen/build.mjs */
/** 헤드리스 부품 이름 → 부위 대응표 */
export const partmap = {
  "chart": {
    "component": "Chart",
    "headless": "chart",
    "parts": {
      "root": {
        "name": "Root",
        "tag": "div",
        "class": "cherrie-chart",
        "states": [
          "data-view",
          "data-chart-type",
          "data-chart-id"
        ],
        "variants": {
          "variant": {
            "spark": "cherrie-chart--spark"
          }
        },
        "note": "축·막대·선·툴팁·표는 디자인 층(그리기)이 그린다. 헤드리스는 범례 켜고 끄기와 키보드로 값 훑기만 한다. 무늬 채움(cherrie-chart--texture)도 그리기가 붙인다"
      },
      "head": {
        "name": "Head",
        "design": true,
        "class": "cherrie-chart__head",
        "in": "root"
      },
      "titles": {
        "name": "Titles",
        "design": true,
        "class": "cherrie-chart__titles",
        "in": "head"
      },
      "title": {
        "name": "Title",
        "design": true,
        "class": "cherrie-chart__title",
        "in": "titles"
      },
      "subtitle": {
        "name": "Subtitle",
        "design": true,
        "class": "cherrie-chart__subtitle",
        "in": "titles"
      },
      "legend": {
        "name": "Legend",
        "design": true,
        "class": "cherrie-chart__legend",
        "in": "root",
        "props": {
          "role": "group"
        }
      },
      "legend-item": {
        "name": "LegendItem",
        "class": "cherrie-chart__legend-item",
        "in": "legend",
        "props": {
          "type": "button"
        },
        "states": [
          "aria-pressed",
          "data-pressed",
          "aria-disabled"
        ],
        "note": "data-key 에 계열 이름을 단다. 누르면 켜고 끄고, Shift 와 함께면 그 계열만 남긴다. 마지막 하나는 끄지 않는다(aria-disabled)"
      },
      "key": {
        "name": "Key",
        "design": true,
        "tag": "span",
        "class": "cherrie-chart__key",
        "in": "legend-item",
        "variants": {
          "variant": {
            "line": "cherrie-chart__key--line",
            "rect": "cherrie-chart__key--rect"
          }
        },
        "note": "계열 색 견본. aria-hidden"
      },
      "legend-label": {
        "name": "LegendLabel",
        "design": true,
        "tag": "span",
        "class": "cherrie-chart__legend-label",
        "in": "legend-item"
      },
      "plot": {
        "name": "Plot",
        "class": "cherrie-chart__plot",
        "in": "root",
        "props": {
          "tabIndex": 0,
          "role": "group"
        },
        "note": "그림 칸. data-count 에 훑을 수 있는 점 수를 단다(훑기를 끈 차트는 0). 이 칸에서 ←→↑↓·Home·End 로 값을 훑고 Esc 로 푼다"
      },
      "tip": {
        "name": "Tip",
        "design": true,
        "class": "cherrie-chart__tip",
        "in": "plot",
        "note": "툴팁. aria-hidden. 낭독은 알림 칸이 맡는다"
      },
      "table": {
        "name": "Table",
        "design": true,
        "class": "cherrie-chart__table",
        "in": "root",
        "note": "표 보기"
      }
    },
    "iconSlots": []
  },
  "chat-panel": {
    "component": "ChatPanel",
    "headless": "chat-panel",
    "parts": {
      "root": {
        "name": "Root",
        "tag": "section",
        "class": "cherrie-chat-panel",
        "props": {
          "role": "dialog",
          "aria-modal": "false"
        },
        "states": [
          "data-closing"
        ],
        "note": "모달이 아니다. Esc 는 창 안에 초점이 있을 때만 닫는다"
      },
      "launcher": {
        "name": "Launcher",
        "class": "cherrie-chat-launcher",
        "props": {
          "type": "button"
        },
        "note": "aria-controls 로 창 id 를 가리킨다. 열림은 aria-expanded"
      },
      "head": {
        "name": "Head",
        "design": true,
        "tag": "header",
        "class": "cherrie-chat-panel__head",
        "in": "root"
      },
      "title": {
        "name": "Title",
        "design": true,
        "tag": "h2",
        "class": "cherrie-chat-panel__title",
        "in": "head"
      },
      "sub": {
        "name": "Sub",
        "design": true,
        "tag": "span",
        "class": "cherrie-chat-panel__sub",
        "in": "title"
      },
      "close": {
        "name": "Close",
        "class": "cherrie-btn cherrie-btn--ghost cherrie-btn--sm cherrie-btn--icon",
        "in": "head",
        "props": {
          "type": "button"
        },
        "note": "data-cherrie-close 를 단다"
      },
      "suggest": {
        "name": "Suggest",
        "class": "cherrie-btn cherrie-btn--secondary cherrie-btn--sm",
        "props": {
          "type": "button"
        },
        "note": "data-chat-suggest(값이 없으면 단추 글자)를 쓰는 칸에 넣고 보낸다. 대화 목록의 Suggestions 안에 둔다"
      },
      "foot": {
        "name": "Foot",
        "design": true,
        "class": "cherrie-chat-panel__foot",
        "in": "root"
      },
      "input": {
        "name": "Input",
        "class": null,
        "note": "안의 Composer 쓰는 칸. 열 때 첫 초점"
      },
      "composer": {
        "name": "Composer",
        "class": null,
        "note": "안의 Composer form. 제안 단추가 보낸다"
      },
      "list": {
        "name": "List",
        "class": null,
        "note": "안의 Chat 목록(role=log). 열 때 끝으로 넘긴다"
      }
    },
    "iconSlots": []
  },
  "chat": {
    "component": "Chat",
    "headless": "chat",
    "parts": {
      "root": {
        "name": "Root",
        "class": "cherrie-chat",
        "props": {
          "role": "log",
          "aria-live": "polite"
        },
        "note": "메시지 짓기(Cherrie.chat.message·append·setStatus·typing)는 디자인 층이다. 헤드리스는 따라가기·「새 메시지」 단추·메시지 단추만 한다"
      },
      "day": {
        "name": "Day",
        "design": true,
        "class": "cherrie-chat__day",
        "in": "root"
      },
      "note": {
        "name": "Note",
        "design": true,
        "tag": "p",
        "class": "cherrie-chat__note",
        "in": "root"
      },
      "intro": {
        "name": "Intro",
        "design": true,
        "class": "cherrie-chat__intro",
        "in": "root"
      },
      "suggestions": {
        "name": "Suggestions",
        "design": true,
        "class": "cherrie-chat__suggest",
        "in": "intro"
      },
      "message": {
        "name": "Message",
        "design": true,
        "class": "cherrie-chat__msg",
        "in": "root",
        "variants": {
          "variant": {
            "mine": "cherrie-chat__msg--mine"
          }
        },
        "note": "data-cherrie-part=\"message\". 메시지 단추가 이 부위를 찾아 이벤트의 message 로 넘긴다. data-status(sending·failed)·data-typing"
      },
      "avatar": {
        "name": "Avatar",
        "design": true,
        "class": "cherrie-chat__avatar",
        "in": "message"
      },
      "head": {
        "name": "Head",
        "design": true,
        "class": "cherrie-chat__head",
        "in": "message"
      },
      "author": {
        "name": "Author",
        "design": true,
        "tag": "span",
        "class": "cherrie-chat__author",
        "in": "head"
      },
      "time": {
        "name": "Time",
        "design": true,
        "tag": "time",
        "class": "cherrie-chat__time",
        "in": "message"
      },
      "text": {
        "name": "Text",
        "design": true,
        "class": "cherrie-chat__text",
        "in": "message",
        "note": "data-cherrie-part=\"text\". 복사는 이 칸의 보이는 글자를 쓴다"
      },
      "typing": {
        "name": "Typing",
        "design": true,
        "tag": "span",
        "class": "cherrie-chat__typing",
        "in": "text",
        "props": {
          "role": "status"
        }
      },
      "caret": {
        "name": "Caret",
        "design": true,
        "tag": "span",
        "class": "cherrie-chat__caret",
        "in": "text"
      },
      "cites": {
        "name": "Cites",
        "design": true,
        "class": "cherrie-chat__cites",
        "in": "message"
      },
      "cite": {
        "name": "Cite",
        "class": "cherrie-chat__cite",
        "in": "cites",
        "props": {
          "type": "button"
        },
        "note": "data-cite 에 근거 id. 누르면 cherrie-chat:cite { cite, message }"
      },
      "foot": {
        "name": "Foot",
        "design": true,
        "class": "cherrie-chat__foot",
        "in": "message"
      },
      "actions": {
        "name": "Actions",
        "design": true,
        "tag": "span",
        "class": "cherrie-chat__actions",
        "in": "foot"
      },
      "copy": {
        "name": "Copy",
        "class": "cherrie-btn cherrie-btn--ghost cherrie-btn--icon",
        "in": "actions",
        "props": {
          "type": "button"
        },
        "states": [
          "data-copied"
        ],
        "note": "data-chat-copy 를 단다. aria-label 은 작성자 것 그대로. 메시지 글을 복사하고 cherrie-chat:copy { text, message }. 안의 아이콘은 헤드리스가 copy·check 로 갈아 끼운다"
      },
      "status": {
        "name": "Status",
        "design": true,
        "tag": "span",
        "class": "cherrie-chat__status",
        "in": "foot",
        "variants": {
          "tone": {
            "failed": "cherrie-chat__status--failed"
          }
        }
      },
      "retry": {
        "name": "Retry",
        "class": "cherrie-chat__retry",
        "in": "status",
        "props": {
          "type": "button"
        },
        "note": "data-cherrie-part=\"retry\". 누르면 cherrie-chat:retry { message }"
      },
      "live": {
        "name": "Live",
        "class": "cherrie-sr-only",
        "in": "root",
        "note": "목록 바로 뒤에 헤드리스가 만드는 알림 칸. 복사하면 「복사했습니다.」"
      },
      "jump": {
        "name": "Jump",
        "class": "cherrie-btn cherrie-btn--secondary cherrie-btn--sm cherrie-chat__jump",
        "in": "root",
        "note": "목록 끝에 헤드리스가 만드는 「새 메시지」 단추"
      }
    },
    "iconSlots": [
      {
        "part": "jump",
        "icon": "arrow-down"
      },
      {
        "part": "copy",
        "icon": "copy"
      },
      {
        "part": "copy",
        "icon": "check"
      }
    ]
  },
  "code-block": {
    "component": "CodeBlock",
    "headless": "code-block",
    "parts": {
      "root": {
        "name": "Root",
        "tag": "figure",
        "class": "cherrie-code-block",
        "states": [
          "data-collapsed",
          "data-collapsible"
        ],
        "variants": {
          "numbered": {
            "true": "cherrie-code-block--numbered"
          },
          "wrapLines": {
            "true": "cherrie-code-block--wrap"
          }
        },
        "note": "줄 나누기·칠하기·머리줄·펼칠 만큼 긴지 재기는 디자인 층(그리기)이 맡는다. 헤드리스는 복사와 펼치기만 한다"
      },
      "head": {
        "name": "Head",
        "design": true,
        "tag": "figcaption",
        "class": "cherrie-code-block__head",
        "in": "root"
      },
      "file": {
        "name": "File",
        "design": true,
        "tag": "span",
        "class": "cherrie-code-block__file",
        "in": "head"
      },
      "lang": {
        "name": "Lang",
        "design": true,
        "tag": "span",
        "class": "cherrie-code-block__lang",
        "in": "head"
      },
      "copy": {
        "name": "Copy",
        "class": "cherrie-btn cherrie-btn--text cherrie-btn--sm cherrie-code-block__copy",
        "in": "head",
        "props": {
          "type": "button"
        },
        "states": [
          "data-copied"
        ]
      },
      "copyIcon": {
        "name": "CopyIcon",
        "design": true,
        "tag": "span",
        "class": "cherrie-code-block__copy-icon",
        "in": "copy"
      },
      "copy-label": {
        "name": "CopyLabel",
        "class": "cherrie-code-block__copy-label",
        "in": "copy",
        "note": "「복사」·「복사했습니다」·「선택했습니다」. 글자는 헤드리스가 쓴다"
      },
      "body": {
        "name": "Body",
        "design": true,
        "class": "cherrie-code-block__body",
        "in": "root"
      },
      "code": {
        "name": "Code",
        "class": null,
        "in": "body",
        "note": "pre. 복사는 이 칸의 보이는 글자를 쓴다"
      },
      "line": {
        "name": "Line",
        "design": true,
        "tag": "span",
        "class": "cherrie-code-block__line",
        "in": "code",
        "note": "줄 하나. data-diff(add·del·ctx·hunk)·data-hl(강조). 줄 나누기는 src/design/code-lines.js"
      },
      "sign": {
        "name": "Sign",
        "design": true,
        "tag": "span",
        "class": "cherrie-code-block__sign",
        "in": "line",
        "note": "diff 줄 앞 기호(+·-). aria-hidden"
      },
      "status": {
        "name": "Status",
        "class": "cherrie-code-block__status",
        "in": "root",
        "props": {
          "role": "status"
        }
      },
      "more": {
        "name": "More",
        "design": true,
        "class": "cherrie-code-block__more",
        "in": "root"
      },
      "expand": {
        "name": "Expand",
        "class": "cherrie-btn cherrie-btn--text cherrie-btn--sm",
        "in": "more",
        "props": {
          "type": "button"
        },
        "states": [
          "aria-expanded"
        ]
      },
      "expand-label": {
        "name": "ExpandLabel",
        "class": null,
        "in": "expand",
        "note": "「펼치기」·「접기」. 글자는 헤드리스가 쓴다"
      }
    },
    "iconSlots": []
  },
  "combobox": {
    "component": "Combobox",
    "headless": "combobox",
    "parts": {
      "root": {
        "name": "Field",
        "class": "cherrie-combobox",
        "states": [
          "aria-busy"
        ]
      },
      "control": {
        "name": "InputGroup",
        "design": true,
        "class": "cherrie-combobox__control",
        "in": "root"
      },
      "input": {
        "name": "Input",
        "class": "cherrie-combobox__input",
        "in": "control",
        "props": {
          "type": "text"
        },
        "states": [
          "aria-expanded",
          "aria-invalid",
          ":disabled",
          "[readonly]"
        ]
      },
      "source": {
        "name": "Source",
        "class": "cherrie-combobox__source",
        "in": "root",
        "props": {
          "hidden": true
        }
      },
      "sourceOption": {
        "name": "Option",
        "in": "source"
      },
      "hidden": {
        "name": "HiddenInput",
        "in": "root",
        "note": "헤드리스가 만드는 폼 값 칸"
      },
      "clear": {
        "name": "Clear",
        "class": "cherrie-combobox__clear",
        "in": "control",
        "states": [
          "[hidden]"
        ]
      },
      "toggle": {
        "name": "Trigger",
        "class": "cherrie-combobox__toggle",
        "in": "control"
      },
      "listbox": {
        "name": "Listbox",
        "class": "cherrie-listbox",
        "in": "root",
        "states": [
          ":popover-open",
          "aria-busy"
        ]
      },
      "live": {
        "name": "Live",
        "in": "root",
        "note": "결과 수를 읽어 주는 알림 칸. 화면에서 숨긴 모양은 헤드리스가 준다"
      },
      "option": {
        "vnode": true,
        "class": "cherrie-listbox__option",
        "in": "listbox",
        "states": [
          "aria-selected",
          "aria-disabled",
          "data-highlighted"
        ]
      },
      "create-option": {
        "vnode": true,
        "class": "cherrie-listbox__option",
        "in": "listbox",
        "states": [
          "data-highlighted"
        ]
      },
      "group": {
        "vnode": true,
        "class": "cherrie-listbox__groupbox",
        "in": "listbox"
      },
      "group-label": {
        "vnode": true,
        "class": "cherrie-listbox__group",
        "in": "group"
      },
      "separator": {
        "vnode": true,
        "class": "cherrie-listbox__sep",
        "in": "listbox"
      },
      "status": {
        "vnode": true,
        "class": "cherrie-listbox__status",
        "in": "listbox"
      },
      "spinner": {
        "vnode": true,
        "class": "cherrie-spinner",
        "in": "status"
      },
      "option-icon": {
        "vnode": true,
        "class": "cherrie-listbox__icon",
        "in": "option"
      },
      "create-icon": {
        "vnode": true,
        "class": "cherrie-listbox__icon cherrie-listbox__icon--create",
        "in": "create-option"
      },
      "option-label": {
        "vnode": true,
        "class": "cherrie-listbox__label",
        "in": "option"
      },
      "hit": {
        "vnode": true,
        "class": "cherrie-listbox__hit",
        "in": "option-label"
      },
      "option-meta": {
        "vnode": true,
        "class": "cherrie-listbox__meta",
        "in": "option"
      },
      "option-check": {
        "vnode": true,
        "class": "cherrie-listbox__check",
        "in": "option"
      }
    },
    "iconSlots": [
      {
        "part": "clear",
        "icon": "x"
      },
      {
        "part": "toggle",
        "icon": "caret-down"
      },
      {
        "part": "option-check",
        "icon": "check"
      },
      {
        "part": "create-icon",
        "icon": "plus"
      },
      {
        "part": "option-icon",
        "icon": "*",
        "note": "옵션의 data-icon 값. 앱이 쓰는 아이콘을 아이콘 등록부에 더한다"
      }
    ]
  },
  "composer": {
    "component": "Composer",
    "headless": "composer",
    "parts": {
      "root": {
        "name": "Root",
        "tag": "form",
        "class": "cherrie-composer",
        "states": [
          "data-status",
          "aria-disabled"
        ]
      },
      "input": {
        "name": "Input",
        "tag": "textarea",
        "class": "cherrie-composer__input",
        "in": "root",
        "props": {
          "rows": "1"
        },
        "note": "높이는 헤드리스가 글에 맞춘다"
      },
      "bar": {
        "name": "Bar",
        "design": true,
        "class": "cherrie-composer__bar",
        "in": "root"
      },
      "tools": {
        "name": "Tools",
        "design": true,
        "class": "cherrie-composer__tools",
        "in": "bar"
      },
      "hint": {
        "name": "Hint",
        "design": true,
        "tag": "span",
        "class": "cherrie-composer__hint",
        "in": "bar",
        "variants": {
          "variant": {
            "keys": "cherrie-composer__hint--keys"
          }
        }
      },
      "send": {
        "name": "Send",
        "class": "cherrie-btn cherrie-btn--primary cherrie-btn--sm cherrie-btn--icon cherrie-composer__send",
        "in": "bar",
        "props": {
          "type": "submit"
        },
        "note": "aria-label 에 이름(「보내기」). 쓴 글이 없거나 막혔거나 흘러나오는 중이면 disabled"
      },
      "stop": {
        "name": "Stop",
        "class": "cherrie-btn cherrie-btn--secondary cherrie-btn--sm cherrie-composer__stop",
        "in": "bar",
        "props": {
          "type": "button"
        },
        "note": "흘러나오는 중(data-status=streaming)에만 보인다. 누르면 cherrie-composer:stop"
      }
    },
    "iconSlots": []
  },
  "dialog": {
    "component": "Dialog",
    "headless": "dialog",
    "parts": {
      "opener": {
        "name": "Trigger",
        "props": {
          "type": "button"
        },
        "note": "여는 단추. 모양은 Button(cherrie-btn …)을 작성자가 고른다"
      },
      "root": {
        "name": "Overlay",
        "class": "cherrie-overlay",
        "states": [
          "[open]",
          "data-closing"
        ],
        "variants": {
          "sheet": {
            "true": "cherrie-overlay--sheet"
          }
        }
      },
      "panel": {
        "name": "Content",
        "class": "cherrie-dialog",
        "in": "root",
        "variants": {
          "size": {
            "lg": "cherrie-dialog--lg",
            "full": "cherrie-dialog--full"
          }
        }
      },
      "head": {
        "name": "Header",
        "class": "cherrie-dialog__head",
        "in": "panel"
      },
      "title": {
        "name": "Title",
        "class": "cherrie-dialog__title",
        "in": "head"
      },
      "tools": {
        "name": "Tools",
        "design": true,
        "class": "cherrie-dialog__tools",
        "in": "head"
      },
      "close": {
        "name": "CloseIcon",
        "class": "cherrie-dialog__close",
        "in": "head",
        "props": {
          "type": "button",
          "aria-label": "닫기"
        },
        "icon": "x"
      },
      "body": {
        "name": "Body",
        "class": "cherrie-dialog__body",
        "in": "panel"
      },
      "footer": {
        "name": "Footer",
        "class": "cherrie-dialog__foot",
        "in": "panel"
      },
      "cancel": {
        "name": "Cancel",
        "in": "footer",
        "props": {
          "type": "button"
        },
        "note": "위험 확인의 「취소」 단추. 첫 초점이 간다(data-autofocus 다음). 모양은 Button 을 작성자가 고른다"
      },
      "closer": {
        "name": "Close",
        "props": {
          "type": "button"
        },
        "note": "발의 취소·확인처럼 닫는 단추. 모양은 Button 을 작성자가 고른다"
      },
      "back": {
        "name": "Back",
        "class": null,
        "in": "head",
        "note": "헤드리스가 만드는 부위. 대화상자는 쌓이지 않아 늘 비어 있다"
      }
    },
    "iconSlots": []
  },
  "drawer": {
    "component": "Drawer",
    "headless": "drawer",
    "parts": {
      "opener": {
        "name": "Trigger",
        "props": {
          "type": "button"
        },
        "note": "여는 단추. 모양은 Button 을 작성자가 고른다"
      },
      "root": {
        "name": "Overlay",
        "class": "cherrie-overlay cherrie-overlay--drawer",
        "states": [
          "[open]",
          "data-closing",
          "data-level",
          "data-under",
          "--_depth"
        ]
      },
      "panel": {
        "name": "Content",
        "tag": "section",
        "class": "cherrie-drawer",
        "in": "root",
        "variants": {
          "side": {
            "left": "cherrie-drawer--left",
            "bottom": "cherrie-drawer--bottom"
          }
        },
        "note": "폭은 style 의 --_w 로 준다"
      },
      "head": {
        "name": "Header",
        "class": "cherrie-drawer__head",
        "in": "panel"
      },
      "title": {
        "name": "Title",
        "class": "cherrie-drawer__title",
        "in": "head"
      },
      "close": {
        "name": "CloseIcon",
        "class": "cherrie-drawer__close",
        "in": "head",
        "props": {
          "type": "button",
          "aria-label": "닫기"
        },
        "icon": "x"
      },
      "body": {
        "name": "Body",
        "class": "cherrie-drawer__body",
        "in": "panel"
      },
      "footer": {
        "name": "Footer",
        "class": "cherrie-drawer__foot",
        "in": "panel"
      },
      "cancel": {
        "name": "Cancel",
        "in": "footer",
        "props": {
          "type": "button"
        },
        "note": "위험 확인의 「취소」 단추. 코어 부위 목록이 대화상자와 같아 둔다. 모양은 Button 을 작성자가 고른다"
      },
      "closer": {
        "name": "Close",
        "props": {
          "type": "button"
        },
        "note": "닫는 단추. 모양은 Button 을 작성자가 고른다"
      },
      "back": {
        "name": "Back",
        "class": "cherrie-drawer__back",
        "in": "head",
        "note": "헤드리스가 둘째 단부터 만드는 「← 아래 단 제목」 단추"
      }
    },
    "iconSlots": [
      {
        "part": "back",
        "icon": "arrow-left"
      }
    ]
  },
  "menu": {
    "component": "Menu",
    "headless": "menu",
    "parts": {
      "anchor": {
        "name": "Anchor",
        "design": true,
        "class": "cherrie-menu-anchor",
        "note": "단추와 메뉴를 감싸는 기준 상자. anchor positioning 이 없는 브라우저에서 자리를 잡는다"
      },
      "root": {
        "name": "Trigger",
        "in": "anchor",
        "props": {
          "type": "button"
        },
        "states": [
          "aria-expanded"
        ],
        "note": "여는 단추. 모양은 Button 을 작성자가 고른다"
      },
      "content": {
        "name": "Content",
        "class": "cherrie-menu",
        "in": "anchor",
        "states": [
          ":popover-open"
        ],
        "variants": {
          "align": {
            "end": "cherrie-menu--end"
          }
        }
      },
      "label": {
        "name": "Label",
        "design": true,
        "class": "cherrie-menu__label",
        "in": "content",
        "props": {
          "role": "presentation"
        }
      },
      "item": {
        "name": "Item",
        "class": "cherrie-menu__item",
        "in": "content",
        "props": {
          "type": "button"
        },
        "states": [
          "aria-checked",
          ":disabled",
          "aria-disabled"
        ],
        "variants": {
          "tone": {
            "danger": "cherrie-menu__item--danger"
          }
        }
      },
      "check": {
        "name": "ItemIndicator",
        "design": true,
        "tag": "span",
        "class": "cherrie-menu__check",
        "in": "item",
        "icon": "check"
      },
      "text": {
        "name": "ItemText",
        "design": true,
        "tag": "span",
        "class": "cherrie-menu__text",
        "in": "item"
      },
      "sep": {
        "name": "Separator",
        "design": true,
        "tag": "hr",
        "class": "cherrie-menu__sep",
        "in": "content",
        "props": {
          "role": "separator"
        }
      }
    },
    "iconSlots": []
  },
  "mermaid": {
    "component": "Mermaid",
    "headless": "mermaid",
    "parts": {
      "root": {
        "name": "Root",
        "tag": "figure",
        "class": "cherrie-mermaid",
        "states": [
          "data-view",
          "data-zoom",
          "data-status",
          "data-overflow-x"
        ],
        "note": "그림은 디자인 층(그리기: Armatura 렌더 또는 mermaid 라이브러리)이 그린다. 헤드리스는 보기 탭, 확대·축소, 원문 복사만 한다. 맞추기 배율은 그리기가 셈해 data-zoom 에 적는다"
      },
      "head": {
        "name": "Head",
        "design": true,
        "class": "cherrie-mermaid__head",
        "in": "root"
      },
      "title": {
        "name": "Title",
        "design": true,
        "tag": "span",
        "class": "cherrie-mermaid__title",
        "in": "head"
      },
      "tablist": {
        "name": "TabList",
        "class": "cherrie-tabs__list",
        "in": "head",
        "props": {
          "role": "tablist"
        },
        "note": "←·Home 다이어그램, →·End 원문"
      },
      "tab": {
        "name": "Tab",
        "class": "cherrie-tabs__tab",
        "in": "tablist",
        "props": {
          "type": "button",
          "role": "tab"
        },
        "states": [
          "aria-selected"
        ],
        "note": "data-mermaid-view 에 diagram 또는 source 를 단다"
      },
      "tools": {
        "name": "Tools",
        "design": true,
        "class": "cherrie-mermaid__tools",
        "in": "head"
      },
      "zoom-out": {
        "name": "ZoomOut",
        "class": "cherrie-btn cherrie-btn--ghost cherrie-btn--sm cherrie-btn--icon",
        "in": "tools",
        "props": {
          "type": "button"
        },
        "note": "25% 에 닿으면 disabled"
      },
      "zoom-label": {
        "name": "ZoomLabel",
        "class": "cherrie-mermaid__zoom",
        "in": "tools",
        "note": "배율 글자. 헤드리스가 쓴다"
      },
      "zoom-in": {
        "name": "ZoomIn",
        "class": "cherrie-btn cherrie-btn--ghost cherrie-btn--sm cherrie-btn--icon",
        "in": "tools",
        "props": {
          "type": "button"
        },
        "note": "300% 에 닿으면 disabled"
      },
      "fit": {
        "name": "Fit",
        "class": "cherrie-btn cherrie-btn--ghost cherrie-btn--sm cherrie-btn--icon",
        "in": "tools",
        "props": {
          "type": "button"
        }
      },
      "copy": {
        "name": "Copy",
        "class": "cherrie-btn cherrie-btn--ghost cherrie-btn--sm cherrie-btn--icon",
        "in": "tools",
        "props": {
          "type": "button"
        },
        "note": "아이콘(copy·check)은 헤드리스가 쓴다"
      },
      "body": {
        "name": "Body",
        "design": true,
        "class": "cherrie-mermaid__body",
        "in": "root"
      },
      "viewport": {
        "name": "Viewport",
        "class": "cherrie-mermaid__viewport",
        "in": "body",
        "props": {
          "tabIndex": 0,
          "role": "region"
        },
        "note": "그림 칸. + = 확대, - 축소, 0 맞추기"
      },
      "stage": {
        "name": "Stage",
        "design": true,
        "class": "cherrie-mermaid__stage",
        "in": "viewport"
      },
      "source": {
        "name": "Source",
        "class": "cherrie-mermaid__source",
        "in": "body",
        "props": {
          "tabIndex": 0,
          "role": "region"
        },
        "note": "원문 pre. 복사는 이 칸의 글자를 쓴다"
      },
      "caption": {
        "name": "Caption",
        "design": true,
        "tag": "figcaption",
        "class": "cherrie-mermaid__caption",
        "in": "root"
      },
      "status": {
        "name": "Status",
        "class": "cherrie-mermaid__status",
        "in": "root",
        "props": {
          "role": "status"
        }
      }
    },
    "iconSlots": [
      {
        "part": "copy",
        "icon": "copy"
      }
    ]
  },
  "metadata-list": {
    "component": "MetadataList",
    "headless": "metadata-list",
    "parts": {
      "root": {
        "name": "Root",
        "class": "cherrie-metadata",
        "variants": {
          "orientation": {
            "horizontal": "cherrie-metadata--horizontal"
          },
          "layout": {
            "columns": "cherrie-metadata--columns"
          }
        }
      },
      "item": {
        "name": "Item",
        "design": true,
        "class": "cherrie-metadata__item",
        "in": "root"
      },
      "key": {
        "name": "Key",
        "design": true,
        "tag": "dt",
        "class": null,
        "in": "item"
      },
      "detail": {
        "name": "Detail",
        "design": true,
        "tag": "dd",
        "class": null,
        "in": "item"
      },
      "value": {
        "name": "Value",
        "design": true,
        "tag": "span",
        "class": "cherrie-metadata__value",
        "in": "detail"
      },
      "copy": {
        "name": "Copy",
        "class": "cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm cherrie-metadata__copy",
        "in": "value",
        "props": {
          "type": "button"
        },
        "states": [
          "data-copied"
        ],
        "note": "data-copy 에 복사할 값, aria-label 에 이름(「주문 번호 복사」). 안의 아이콘은 헤드리스가 copy·check 로 갈아 끼운다"
      },
      "live": {
        "name": "Live",
        "class": "cherrie-sr-only",
        "in": "root",
        "note": "목록 바로 뒤에 헤드리스가 만드는 알림 칸"
      }
    },
    "iconSlots": [
      {
        "part": "copy",
        "icon": "copy"
      },
      {
        "part": "copy",
        "icon": "check"
      }
    ]
  },
  "stat": {
    "component": "Stat",
    "headless": "stat",
    "parts": {
      "group": {
        "name": "Group",
        "design": true,
        "class": "cherrie-stat-group",
        "variants": {
          "variant": {
            "joined": "cherrie-stat-group--joined"
          }
        },
        "note": "지표 묶음. 숫자 꼴은 data-format(exact·compact)으로 정한다"
      },
      "item": {
        "name": "Item",
        "design": true,
        "class": "cherrie-stat",
        "in": "group",
        "variants": {
          "interactive": {
            "true": "cherrie-stat--interactive"
          }
        }
      },
      "label": {
        "name": "Label",
        "design": true,
        "class": "cherrie-stat__label",
        "in": "item"
      },
      "value": {
        "name": "Value",
        "design": true,
        "class": "cherrie-stat__value",
        "in": "item"
      },
      "root": {
        "name": "Number",
        "tag": "span",
        "class": "cherrie-stat__number",
        "in": "value",
        "note": "큰 숫자. 헤드리스가 글자를 칸으로 나눠 다시 쓴다"
      },
      "unit": {
        "name": "Unit",
        "design": true,
        "tag": "span",
        "class": "cherrie-stat__unit",
        "in": "value"
      },
      "delta": {
        "name": "Delta",
        "design": true,
        "class": "cherrie-stat__delta",
        "in": "item",
        "variants": {
          "tone": {
            "success": "cherrie-stat__delta--success",
            "danger": "cherrie-stat__delta--danger"
          }
        }
      },
      "vs": {
        "name": "Vs",
        "design": true,
        "tag": "span",
        "class": "cherrie-stat__vs",
        "in": "delta"
      },
      "sr": {
        "vnode": true,
        "class": "cherrie-sr-only",
        "in": "root"
      },
      "digit": {
        "vnode": true,
        "class": "cherrie-stat__digit",
        "in": "root",
        "states": [
          "data-pop"
        ]
      }
    },
    "iconSlots": []
  },
  "timer": {
    "component": "Timer",
    "headless": "timer",
    "parts": {
      "root": {
        "name": "Root",
        "class": "cherrie-timer",
        "states": [
          "data-status",
          "data-tone"
        ],
        "variants": {
          "size": {
            "sm": "cherrie-timer--sm"
          },
          "variant": {
            "resend": "cherrie-timer-resend"
          }
        },
        "note": "variant=\"resend\" 는 「N초 뒤 다시」 꼴(다시 보내기 단추 옆 작은 초 글자)"
      },
      "display": {
        "name": "Display",
        "class": "cherrie-timer__display",
        "in": "root",
        "props": {
          "role": "timer"
        },
        "note": "시간 글자. data-format=\"seconds\" 면 남은 초 수만"
      },
      "actions": {
        "name": "Actions",
        "design": true,
        "class": "cherrie-timer__actions",
        "in": "root"
      },
      "action": {
        "name": "Action",
        "class": null,
        "in": "actions",
        "props": {
          "type": "button"
        },
        "states": [
          "aria-pressed",
          ":disabled"
        ],
        "note": "data-timer-action 에 toggle·reset·restart. 모양은 Button 을 작성자가 고른다"
      },
      "when": {
        "name": "When",
        "tag": "span",
        "class": null,
        "in": "action",
        "states": [
          "[hidden]"
        ],
        "variants": {
          "variant": {
            "count": "cherrie-timer-resend__count"
          }
        },
        "note": "data-timer-when 의 상태(idle running paused ended)일 때만 보인다. variant=\"count\" 는 「N초 뒤 다시」의 초 글자 줄"
      },
      "live": {
        "name": "Live",
        "class": "cherrie-sr-only",
        "in": "root",
        "note": "끝나면 알리는 칸. 헤드리스가 뿌리 끝에 만든다"
      }
    },
    "iconSlots": []
  },
  "timestamp": {
    "component": "Timestamp",
    "headless": "timestamp",
    "parts": {
      "root": {
        "name": "Root",
        "class": "cherrie-timestamp",
        "states": [
          "data-swap"
        ],
        "variants": {
          "size": {
            "body": "cherrie-timestamp--body"
          }
        },
        "note": "datetime 에 ISO 시각, data-style 에 꼴(relative·short·datetime·full·time·long). 글자는 헤드리스가 쓴다"
      }
    },
    "iconSlots": []
  }
};
