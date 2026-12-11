/* 생성물 — 고치지 않는다. 원천: src/partmap/*.json. 다시 만들기: node scripts/gen/build.mjs */
/** 헤드리스 부품 이름 → 부위 대응표 */
export const partmap = {
  "accordion": {
    "component": "Accordion",
    "headless": "accordion",
    "parts": {
      "root": {
        "name": "Root",
        "class": "cherrie-accordion"
      },
      "item": {
        "name": "Item",
        "class": "cherrie-accordion__item",
        "in": "root",
        "states": [
          "[open]"
        ]
      },
      "trigger": {
        "name": "Trigger",
        "class": "cherrie-accordion__trigger",
        "in": "item"
      },
      "title": {
        "name": "Title",
        "design": true,
        "tag": "span",
        "class": "cherrie-accordion__title",
        "in": "trigger"
      },
      "inner": {
        "name": "Panel",
        "design": true,
        "class": "cherrie-accordion__inner",
        "in": "item",
        "note": "열리고 닫히는 높이를 움직이는 감싸개"
      },
      "content": {
        "name": "Content",
        "design": true,
        "class": "cherrie-accordion__content",
        "in": "inner"
      }
    },
    "iconSlots": []
  },
  "banner": {
    "component": "Banner",
    "headless": "banner",
    "parts": {
      "stack": {
        "name": "Stack",
        "design": true,
        "class": "cherrie-banner-stack",
        "note": "여러 띠를 쌓는 상자"
      },
      "root": {
        "name": "Root",
        "class": "cherrie-banner",
        "in": "stack",
        "states": [
          "[hidden]",
          "data-closing"
        ],
        "variants": {
          "tone": {
            "success": "cherrie-banner--success",
            "warning": "cherrie-banner--warning",
            "danger": "cherrie-banner--danger",
            "brand": "cherrie-banner--brand"
          }
        }
      },
      "icon": {
        "name": "Icon",
        "design": true,
        "tag": "i",
        "class": "cherrie-icon cherrie-banner__icon",
        "in": "root",
        "props": {
          "aria-hidden": "true"
        },
        "note": "앞머리 아이콘. 작성자가 data-icon 으로 그림을 고른다"
      },
      "text": {
        "name": "Text",
        "design": true,
        "tag": "p",
        "class": "cherrie-banner__text",
        "in": "root"
      },
      "title": {
        "name": "Title",
        "design": true,
        "tag": "span",
        "class": "cherrie-banner__title",
        "in": "text"
      },
      "link": {
        "name": "Link",
        "design": true,
        "tag": "a",
        "class": "cherrie-banner__link",
        "in": "text"
      },
      "actions": {
        "name": "Actions",
        "design": true,
        "class": "cherrie-banner__actions",
        "in": "root"
      },
      "closer": {
        "name": "Close",
        "class": "cherrie-banner__close",
        "in": "root",
        "props": {
          "type": "button",
          "aria-label": "닫기"
        },
        "icon": "x"
      }
    },
    "iconSlots": []
  },
  "bottom-sheet": {
    "component": "BottomSheet",
    "headless": "bottom-sheet",
    "parts": {
      "opener": {
        "name": "Trigger",
        "props": {
          "type": "button"
        },
        "note": "여는 단추. 모양은 Button 을 작성자가 고른다"
      },
      "root": {
        "name": "Root",
        "class": "cherrie-bottom-sheet",
        "variants": {
          "variant": {
            "adaptive": "cherrie-bottom-sheet--adaptive"
          }
        },
        "states": [
          "[open]",
          "data-closing",
          "data-snap",
          "data-dragging"
        ],
        "note": "<dialog>. adaptive 는 768px 이상에서 가운데 상자로 보인다"
      },
      "panel": {
        "name": "Content",
        "tag": "section",
        "class": "cherrie-bottom-sheet__panel",
        "in": "root",
        "states": [
          "--_y"
        ]
      },
      "grabber": {
        "name": "Grabber",
        "class": "cherrie-bottom-sheet__grabber",
        "in": "panel",
        "props": {
          "type": "button"
        },
        "note": "끌기 손잡이. 누르면 반 높이 ↔ 전체"
      },
      "head": {
        "name": "Header",
        "class": "cherrie-bottom-sheet__head",
        "in": "panel"
      },
      "title": {
        "name": "Title",
        "class": "cherrie-bottom-sheet__title",
        "in": "head"
      },
      "close": {
        "name": "CloseIcon",
        "class": "cherrie-bottom-sheet__close",
        "in": "head",
        "props": {
          "type": "button",
          "aria-label": "닫기"
        },
        "icon": "x"
      },
      "body": {
        "name": "Body",
        "class": "cherrie-bottom-sheet__body",
        "in": "panel",
        "states": [
          "data-at-top"
        ]
      },
      "footer": {
        "name": "Footer",
        "class": "cherrie-bottom-sheet__foot",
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
        "in": "head",
        "note": "대화상자와 같은 부위 목록이라 둔다. 하단 시트는 쌓지 않으므로 만들지 않는다"
      }
    },
    "iconSlots": []
  },
  "calendar": {
    "component": "Calendar",
    "headless": "calendar",
    "parts": {
      "root": {
        "name": "Root",
        "class": "cherrie-calendar",
        "states": [
          "data-view",
          "data-months",
          "aria-disabled"
        ],
        "note": "안은 헤드리스가 그린다(머리·몸·숨은 값 칸)"
      },
      "head": {
        "vnode": true,
        "class": "cherrie-calendar__head",
        "in": "root"
      },
      "prev": {
        "vnode": true,
        "class": "cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm cherrie-calendar__nav cherrie-calendar__nav--prev",
        "in": "head",
        "states": [
          ":disabled"
        ]
      },
      "title": {
        "vnode": true,
        "class": "cherrie-btn cherrie-btn--text cherrie-btn--sm cherrie-calendar__title",
        "in": "head",
        "states": [
          "aria-expanded",
          "[hidden]"
        ]
      },
      "next": {
        "vnode": true,
        "class": "cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm cherrie-calendar__nav cherrie-calendar__nav--next",
        "in": "head",
        "states": [
          ":disabled"
        ]
      },
      "body": {
        "vnode": true,
        "class": "cherrie-calendar__body",
        "in": "root"
      },
      "panes": {
        "vnode": true,
        "class": "cherrie-calendar__panes",
        "in": "body",
        "states": [
          "data-dir",
          "data-enter"
        ]
      },
      "pane": {
        "vnode": true,
        "class": "cherrie-calendar__pane",
        "in": "panes"
      },
      "grid": {
        "vnode": true,
        "class": "cherrie-calendar__grid",
        "in": "pane"
      },
      "cell": {
        "vnode": true,
        "class": null,
        "in": "grid",
        "states": [
          "aria-selected",
          "data-range",
          "data-preview",
          "data-mark",
          "data-outside"
        ]
      },
      "day": {
        "vnode": true,
        "class": "cherrie-calendar__day",
        "in": "cell",
        "states": [
          "aria-current",
          "aria-disabled"
        ]
      },
      "picker": {
        "vnode": true,
        "class": "cherrie-calendar__picker",
        "in": "panes"
      },
      "pick": {
        "vnode": true,
        "class": "cherrie-calendar__pick",
        "in": "picker",
        "states": [
          "aria-pressed",
          "aria-current",
          "aria-disabled"
        ]
      },
      "ghost": {
        "vnode": true,
        "class": "cherrie-calendar__ghost",
        "in": "body",
        "states": [
          "data-dir"
        ],
        "note": "달을 넘길 때 반대로 빠지는 이전 판의 사본"
      }
    },
    "iconSlots": [
      {
        "part": "prev",
        "icon": "caret-left"
      },
      {
        "part": "next",
        "icon": "caret-right"
      }
    ]
  },
  "chart": {
    "component": "Chart",
    "headless": "chart",
    "unpublished": "명령형 그리기 묶음 전까지: 지금 React 부품은 그림(막대·선·도형)을 그리지 않는 껍데기다. 바닐라는 src/js 가 그린다",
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
        "note": "pre. 복사는 이 칸의 줄마다 글자를 줄바꿈으로 이어 쓴다(빈 줄도 남는다)"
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
    "iconSlots": [],
    "designExports": [
      {
        "from": "code-lines.js",
        "names": [
          "codeLines",
          "langName"
        ]
      }
    ]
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
  "command-palette": {
    "component": "CommandPalette",
    "headless": "command-palette",
    "parts": {
      "opener": {
        "name": "Trigger",
        "props": {
          "type": "button"
        },
        "note": "여는 단추. 모양은 Button 을 작성자가 고른다. ⌘K / Ctrl+K 로도 열린다"
      },
      "root": {
        "name": "Overlay",
        "class": "cherrie-command-palette",
        "states": [
          "[open]",
          "data-closing"
        ],
        "props": {
          "aria-label": "명령 팔레트"
        }
      },
      "panel": {
        "name": "Content",
        "class": "cherrie-command-palette__panel",
        "in": "root"
      },
      "search": {
        "name": "Search",
        "design": true,
        "class": "cherrie-command-palette__search",
        "in": "panel",
        "note": "검색 칸 줄. 앞에 돋보기 아이콘을 작성자가 둔다"
      },
      "crumb": {
        "name": "Crumb",
        "class": "cherrie-command-palette__crumb",
        "in": "search",
        "props": {
          "hidden": true
        },
        "states": [
          "[hidden]"
        ]
      },
      "input": {
        "name": "Input",
        "class": "cherrie-command-palette__input",
        "in": "search",
        "props": {
          "type": "text"
        },
        "states": [
          "aria-expanded"
        ],
        "note": "맨 위 단계의 자리 글은 네이티브 placeholder 로 준다(단계 안에서는 코어가 「… 안에서 검색」으로 바꾸고, 맨 위로 오면 되돌린다)"
      },
      "list": {
        "name": "List",
        "class": "cherrie-command-palette__list",
        "in": "panel"
      },
      "group": {
        "vnode": true,
        "class": "cherrie-command-palette__group",
        "in": "list"
      },
      "group-label": {
        "vnode": true,
        "class": "cherrie-command-palette__group-label",
        "in": "group"
      },
      "item": {
        "vnode": true,
        "class": "cherrie-command-palette__item",
        "in": "group",
        "states": [
          "aria-selected",
          "data-highlighted"
        ]
      },
      "item-icon": {
        "vnode": true,
        "class": "cherrie-command-palette__icon",
        "in": "item"
      },
      "item-text": {
        "vnode": true,
        "class": "cherrie-command-palette__text",
        "in": "item"
      },
      "item-name": {
        "vnode": true,
        "class": "cherrie-command-palette__name",
        "in": "item-text"
      },
      "hit": {
        "vnode": true,
        "class": "cherrie-command-palette__mark",
        "in": "item-name"
      },
      "item-hint": {
        "vnode": true,
        "class": "cherrie-command-palette__hint",
        "in": "item-text"
      },
      "item-keys": {
        "vnode": true,
        "class": "cherrie-command-palette__keys",
        "in": "item"
      },
      "kbd": {
        "vnode": true,
        "class": "cherrie-kbd",
        "in": "item-keys"
      },
      "item-next": {
        "vnode": true,
        "class": "cherrie-command-palette__next",
        "in": "item"
      },
      "empty": {
        "name": "Empty",
        "class": "cherrie-command-palette__empty cherrie-empty",
        "in": "panel",
        "props": {
          "hidden": true
        },
        "states": [
          "[hidden]"
        ]
      },
      "emptyTitle": {
        "name": "EmptyTitle",
        "class": "cherrie-empty__title",
        "in": "empty",
        "note": "헤드리스가 만드는 빈 상태 제목. 루트의 data-empty-title 이 틀이다({q} 는 검색어)"
      },
      "emptyText": {
        "name": "EmptyText",
        "class": "cherrie-empty__text",
        "in": "empty",
        "note": "헤드리스가 만드는 빈 상태 설명. 루트의 data-empty-text 가 틀이다"
      },
      "emptyActions": {
        "name": "EmptyActions",
        "design": true,
        "class": "cherrie-empty__actions",
        "in": "empty",
        "note": "빈 상태 아래의 단추 자리(작성자가 둔다)"
      },
      "foot": {
        "name": "Footer",
        "design": true,
        "class": "cherrie-command-palette__foot",
        "in": "panel"
      },
      "status": {
        "name": "Status",
        "class": "cherrie-command-palette__status",
        "in": "panel",
        "note": "결과 수를 읽어 주는 알림 칸. 없으면 헤드리스가 만든다"
      },
      "closer": {
        "name": "Close",
        "props": {
          "type": "button"
        }
      }
    },
    "iconSlots": [
      {
        "part": "item-icon",
        "icon": "*",
        "note": "항목의 icon 값. 앱이 쓰는 아이콘을 아이콘 등록부에 더한다"
      },
      {
        "part": "item-next",
        "icon": "caret-right"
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
  "context-menu": {
    "component": "ContextMenu",
    "headless": "context-menu",
    "parts": {
      "root": {
        "name": "Trigger",
        "note": "오른쪽 단추·메뉴 키·Shift+F10·길게 누르기를 받는 영역. 모양은 작성자가 고른다(List 등)"
      },
      "target": {
        "name": "Target",
        "in": "root",
        "note": "연 자리의 대상. 고른 사건의 detail.target 이다"
      },
      "content": {
        "name": "Content",
        "class": "cherrie-menu cherrie-context-menu",
        "states": [
          ":popover-open",
          "data-x",
          "data-y"
        ],
        "props": {
          "popover": "manual"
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
          "aria-expanded",
          ":disabled",
          "aria-disabled"
        ],
        "note": "하위 메뉴를 여는 항목은 aria-haspopup=menu·aria-controls 를 달고, 끝에 「›」 아이콘(svg.cherrie-icon.cherrie-context-menu__next, caret-right)을 작성자가 둔다",
        "variants": {
          "tone": {
            "danger": "cherrie-menu__item--danger"
          }
        }
      },
      "text": {
        "name": "ItemText",
        "design": true,
        "tag": "span",
        "class": "cherrie-menu__text",
        "in": "item"
      },
      "sub": {
        "name": "Sub",
        "design": true,
        "class": "cherrie-context-menu__sub",
        "in": "content",
        "note": "하위 메뉴를 여는 항목과 그 하위 메뉴를 감싼다"
      },
      "submenu": {
        "name": "SubContent",
        "class": "cherrie-menu cherrie-context-menu__submenu",
        "in": "sub",
        "props": {
          "hidden": true
        },
        "states": [
          "[hidden]",
          "data-closing",
          "data-side"
        ]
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
  "copy": {
    "component": "CopyButton",
    "headless": "copy",
    "parts": {
      "text": {
        "name": "Text",
        "design": true,
        "tag": "span",
        "class": "cherrie-copy-text",
        "note": "이름과 단추를 한 덩어리로 묶는 상자"
      },
      "target": {
        "name": "Target",
        "in": "text",
        "note": "복사할 글자. 모양은 Code 를 작성자가 고른다"
      },
      "root": {
        "name": "Button",
        "class": "cherrie-copy",
        "in": "text",
        "props": {
          "type": "button"
        },
        "states": [
          "data-copied"
        ],
        "note": "모양은 Button(ghost·icon·xs)을 작성자가 고른다"
      },
      "icon": {
        "name": "Icon",
        "class": "cherrie-copy__icon",
        "in": "root",
        "note": "헤드리스가 만드는 아이콘 자리(복사·체크)"
      },
      "bubble": {
        "name": "Bubble",
        "class": "cherrie-copy__bubble",
        "in": "text",
        "states": [
          ":popover-open"
        ],
        "note": "헤드리스가 만드는 말풍선"
      },
      "live": {
        "name": "Live",
        "class": "cherrie-sr-only",
        "in": "text",
        "note": "헤드리스가 만드는 알림 칸"
      }
    },
    "iconSlots": [
      {
        "part": "icon",
        "icon": "copy"
      },
      {
        "part": "icon",
        "icon": "check"
      }
    ]
  },
  "datatable": {
    "component": "DataTable",
    "headless": "datatable",
    "parts": {
      "root": {
        "name": "Root",
        "class": "cherrie-datatable",
        "states": [
          "data-bulk",
          "data-mode",
          "data-size",
          "data-total",
          "data-row-open"
        ],
        "variants": {
          "variant": {
            "scroll": "cherrie-datatable--scroll"
          }
        },
        "note": "헤드리스는 정렬·검색·거르기·선택·펼침·쪽 상태와 행 사이 키 이동만 한다. 행은 cherrie-datatable:view 의 keys 차례대로 그리기(바닐라 src/js/datatable-draw.js, React 는 앱)가 놓는다. 좁은 폭 쌓기(cherrie-table--stack)·열 폭 잠금·쪽 넘김 단추·빈 행·불러오는 중 행도 그리기 몫이다"
      },
      "header": {
        "name": "Header",
        "design": true,
        "class": "cherrie-datatable__head",
        "in": "root"
      },
      "toolbar": {
        "name": "Toolbar",
        "class": "cherrie-datatable__toolbar",
        "in": "header",
        "states": [
          "inert"
        ],
        "note": "고른 행이 있으면 inert(일괄 막대와 자리를 바꾼다)"
      },
      "search-box": {
        "name": "SearchBox",
        "design": true,
        "class": "cherrie-input-wrap cherrie-datatable__search",
        "in": "toolbar"
      },
      "search": {
        "name": "Search",
        "tag": "input",
        "class": "cherrie-input cherrie-input--sm",
        "in": "search-box",
        "props": {
          "type": "search",
          "data-dt": "search"
        },
        "note": "친 뒤 150ms 뒤에 거른다. Enter 는 바로"
      },
      "filters": {
        "name": "Filters",
        "design": true,
        "class": "cherrie-datatable__filters",
        "in": "toolbar",
        "props": {
          "role": "group"
        }
      },
      "filter": {
        "name": "Filter",
        "class": "cherrie-tag cherrie-tag--filter",
        "in": "filters",
        "props": {
          "type": "button"
        },
        "states": [
          "aria-pressed",
          "data-pressed"
        ],
        "note": "data-dt-filter 와 data-col·data-value. 같은 열의 값끼리는 하나라도 맞으면 남긴다"
      },
      "tools": {
        "name": "Tools",
        "design": true,
        "class": "cherrie-datatable__tools",
        "in": "toolbar",
        "note": "열 보이기 메뉴(data-dt-columns)·행 높이 탭(data-rows)·단추 자리"
      },
      "bulk": {
        "name": "Bulk",
        "class": "cherrie-datatable__bulk",
        "in": "header",
        "props": {
          "role": "group"
        },
        "states": [
          "inert"
        ],
        "note": "고른 행이 없으면 inert"
      },
      "count-box": {
        "name": "CountBox",
        "design": true,
        "tag": "span",
        "class": "cherrie-datatable__count",
        "in": "bulk"
      },
      "count": {
        "name": "Count",
        "tag": "span",
        "class": null,
        "in": "count-box",
        "props": {
          "data-dt": "count"
        },
        "note": "고른 행 수(천 단위 쉼표)를 헤드리스가 채운다"
      },
      "bulk-actions": {
        "name": "BulkActions",
        "design": true,
        "class": "cherrie-datatable__bulk-actions",
        "in": "bulk"
      },
      "action": {
        "name": "Action",
        "class": "cherrie-btn cherrie-btn--text cherrie-btn--sm",
        "in": "bulk-actions",
        "props": {
          "type": "button"
        },
        "note": "data-action. 누르면 cherrie-datatable:bulk { action, keys }"
      },
      "clear": {
        "name": "Clear",
        "class": "cherrie-btn cherrie-btn--text cherrie-btn--sm cherrie-datatable__bulk-end",
        "in": "bulk",
        "props": {
          "type": "button",
          "data-dt": "clear"
        },
        "note": "선택을 풀고 검색 칸으로 초점을 옮긴다"
      },
      "wrap": {
        "name": "Wrap",
        "design": true,
        "class": "cherrie-table-wrap",
        "in": "root",
        "behavior": "overflow",
        "variants": {
          "scroll": {
            "true": "cherrie-table-wrap--scroll"
          },
          "stack": {
            "true": "cherrie-table-wrap--stack"
          }
        },
        "note": "Table.Wrap 과 같다: 가로로 넘치면 헤드리스 넘침 명세(overflow)가 data-overflow-start·end(세로 스크롤 상자는 bottom)를 단다"
      },
      "table": {
        "name": "Table",
        "design": true,
        "tag": "table",
        "class": "cherrie-table",
        "in": "wrap"
      },
      "head": {
        "name": "ColumnHeader",
        "tag": "th",
        "class": null,
        "in": "table",
        "states": [
          "aria-sort"
        ],
        "note": "aria-sort 를 단 머리가 정렬할 수 있는 열이다. data-col·data-type(text·number·date)·data-label. 처음 정렬은 마크업의 aria-sort(ascending·descending)에서 읽는다. 바닐라는 aria-sort 없이 data-col 만 단 머리도 이 부위로 읽어 짧은 열의 폭만 잠근다(min-width)"
      },
      "sort": {
        "name": "SortButton",
        "class": "cherrie-table__sort",
        "in": "head",
        "props": {
          "type": "button"
        },
        "note": "없으면 그리기가 머리 글자를 감싸 만든다"
      },
      "select-all": {
        "name": "SelectAll",
        "tag": "input",
        "class": null,
        "in": "table",
        "props": {
          "type": "checkbox"
        },
        "states": [
          "checked",
          "indeterminate",
          "disabled"
        ],
        "note": "이 쪽의 행을 모두 고르거나 푼다. 일부만 골랐으면 indeterminate"
      },
      "body": {
        "name": "Body",
        "tag": "tbody",
        "class": null,
        "in": "table",
        "states": [
          "aria-busy"
        ]
      },
      "row": {
        "name": "Row",
        "tag": "tr",
        "class": null,
        "in": "body",
        "states": [
          "aria-selected",
          "data-selected",
          "aria-current",
          "tabindex"
        ],
        "note": "data-key 가 행 key. 열 수 있는 행(data-href·data-open, 또는 뿌리에 data-row-open)은 하나만 tabindex 0 이고 ↑↓·Home·End 로 옮기고 Enter·누르기로 연다(cherrie-datatable:open, 막지 않으면 data-href 로 간다)"
      },
      "select": {
        "name": "RowSelect",
        "tag": "input",
        "class": null,
        "in": "row",
        "props": {
          "type": "checkbox"
        },
        "states": [
          "checked"
        ]
      },
      "expand": {
        "name": "Expand",
        "class": "cherrie-table__expand",
        "in": "row",
        "props": {
          "type": "button"
        },
        "states": [
          "aria-expanded",
          "data-expanded"
        ],
        "note": "aria-controls 로 상세 행(tr.cherrie-table__detail[data-detail-for])을 가리킨다"
      },
      "clear-search": {
        "name": "ClearSearch",
        "class": "cherrie-btn cherrie-btn--secondary cherrie-btn--sm",
        "in": "body",
        "props": {
          "type": "button",
          "data-dt": "clear-search"
        },
        "note": "검색 결과가 없을 때 빈 행에 그리기가 넣는다"
      },
      "foot": {
        "name": "Foot",
        "design": true,
        "class": "cherrie-datatable__foot",
        "in": "root"
      },
      "range": {
        "name": "Range",
        "design": true,
        "tag": "span",
        "class": "cherrie-datatable__range",
        "in": "foot",
        "props": {
          "data-dt": "range"
        },
        "note": "「1–10 / 37건」. 그리기가 채운다"
      },
      "foot-end": {
        "name": "FootEnd",
        "design": true,
        "class": "cherrie-datatable__foot-end",
        "in": "foot"
      },
      "size-label": {
        "name": "SizeLabel",
        "design": true,
        "tag": "label",
        "class": "cherrie-datatable__size",
        "in": "foot-end"
      },
      "size": {
        "name": "PageSize",
        "tag": "select",
        "class": "cherrie-select cherrie-select--sm",
        "in": "size-label",
        "props": {
          "data-dt": "size"
        }
      },
      "page": {
        "name": "Page",
        "class": null,
        "in": "foot-end",
        "props": {
          "type": "button"
        },
        "note": "data-pg 에 쪽 번호·prev·next. 쪽 넘김(nav[data-dt=pagination])은 그리기가 짓는다"
      },
      "live": {
        "name": "Live",
        "class": "cherrie-sr-only",
        "in": "root",
        "props": {
          "role": "status",
          "data-dt": "live"
        },
        "note": "알림 칸. 비웠다가 30ms 뒤에 적는다"
      }
    },
    "iconSlots": []
  },
  "date-input": {
    "component": "DateInput",
    "headless": "date-input",
    "parts": {
      "root": {
        "name": "Root",
        "class": "cherrie-field cherrie-date-input"
      },
      "label": {
        "name": "Label",
        "class": "cherrie-field__label",
        "in": "root"
      },
      "box": {
        "name": "InputGroup",
        "class": "cherrie-input-wrap cherrie-date-input__box",
        "in": "root",
        "note": "칸 틀. 단추와 팝오버가 이 안에 붙고, 팝오버의 기준(anchor)이다. 오류가 새로 보이면 흔들린다(data-shake)"
      },
      "input": {
        "name": "Input",
        "class": "cherrie-input",
        "in": "box",
        "states": [
          "aria-invalid",
          ":disabled",
          "[readonly]"
        ]
      },
      "clear": {
        "name": "Clear",
        "class": "cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm cherrie-date-input__clear",
        "in": "box",
        "states": [
          "[hidden]",
          ":disabled"
        ]
      },
      "toggle": {
        "name": "Trigger",
        "class": "cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm cherrie-date-input__open",
        "in": "box",
        "states": [
          "aria-expanded",
          ":disabled"
        ]
      },
      "pop": {
        "name": "Popup",
        "class": "cherrie-popover cherrie-date-input__pop",
        "in": "box",
        "states": [
          ":popover-open"
        ]
      },
      "quick": {
        "vnode": true,
        "class": "cherrie-date-input__quick",
        "in": "pop"
      },
      "quick-btn": {
        "vnode": true,
        "class": "cherrie-btn cherrie-btn--text cherrie-btn--sm",
        "in": "quick",
        "states": [
          ":disabled"
        ]
      },
      "hidden": {
        "name": "HiddenInput",
        "in": "root",
        "note": "헤드리스가 만드는 폼 값 칸(YYYY-MM-DD)"
      },
      "help": {
        "name": "Description",
        "design": true,
        "class": "cherrie-field__help",
        "in": "root",
        "note": "칸 아래 도움말. 작성자가 쓴다(입력 칸의 aria-describedby 는 작성자가 잇는다)"
      },
      "error": {
        "name": "Error",
        "class": "cherrie-field__error",
        "in": "root",
        "states": [
          "[hidden]"
        ],
        "note": "헤드리스가 처음 틀릴 때 만드는 오류 문장 칸"
      },
      "calendar": {
        "vnode": true,
        "class": "cherrie-calendar",
        "in": "pop",
        "states": [
          "data-view",
          "data-months"
        ],
        "note": "팝오버 안 달력. Calendar 코어의 그리기를 그대로 쓴다"
      },
      "head": {
        "vnode": true,
        "class": "cherrie-calendar__head",
        "in": "calendar"
      },
      "prev": {
        "vnode": true,
        "class": "cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm cherrie-calendar__nav cherrie-calendar__nav--prev",
        "in": "head",
        "states": [
          ":disabled"
        ]
      },
      "title": {
        "vnode": true,
        "class": "cherrie-btn cherrie-btn--text cherrie-btn--sm cherrie-calendar__title",
        "in": "head",
        "states": [
          "aria-expanded",
          "[hidden]"
        ]
      },
      "next": {
        "vnode": true,
        "class": "cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm cherrie-calendar__nav cherrie-calendar__nav--next",
        "in": "head",
        "states": [
          ":disabled"
        ]
      },
      "body": {
        "vnode": true,
        "class": "cherrie-calendar__body",
        "in": "calendar"
      },
      "panes": {
        "vnode": true,
        "class": "cherrie-calendar__panes",
        "in": "body",
        "states": [
          "data-dir",
          "data-enter"
        ]
      },
      "pane": {
        "vnode": true,
        "class": "cherrie-calendar__pane",
        "in": "panes"
      },
      "grid": {
        "vnode": true,
        "class": "cherrie-calendar__grid",
        "in": "pane"
      },
      "cell": {
        "vnode": true,
        "class": null,
        "in": "grid",
        "states": [
          "aria-selected",
          "data-range",
          "data-preview",
          "data-mark",
          "data-outside"
        ]
      },
      "day": {
        "vnode": true,
        "class": "cherrie-calendar__day",
        "in": "cell",
        "states": [
          "aria-current",
          "aria-disabled"
        ]
      },
      "picker": {
        "vnode": true,
        "class": "cherrie-calendar__picker",
        "in": "panes"
      },
      "pick": {
        "vnode": true,
        "class": "cherrie-calendar__pick",
        "in": "picker",
        "states": [
          "aria-pressed",
          "aria-current",
          "aria-disabled"
        ]
      },
      "ghost": {
        "vnode": true,
        "class": "cherrie-calendar__ghost",
        "in": "body",
        "states": [
          "data-dir"
        ],
        "note": "달을 넘길 때 반대로 빠지는 이전 판의 사본"
      }
    },
    "iconSlots": [
      {
        "part": "clear",
        "icon": "x"
      },
      {
        "part": "toggle",
        "icon": "calendar-blank"
      },
      {
        "part": "error-icon",
        "icon": "warning-circle"
      },
      {
        "part": "prev",
        "icon": "caret-left"
      },
      {
        "part": "next",
        "icon": "caret-right"
      }
    ]
  },
  "date-range-input": {
    "component": "DateRangeInput",
    "headless": "date-range-input",
    "parts": {
      "root": {
        "name": "Root",
        "class": "cherrie-field cherrie-date-range-input"
      },
      "label": {
        "name": "Label",
        "class": "cherrie-field__label",
        "in": "root"
      },
      "help": {
        "name": "Description",
        "class": "cherrie-field__help",
        "in": "root"
      },
      "box": {
        "name": "InputGroup",
        "class": "cherrie-date-range-input__box",
        "in": "root",
        "states": [
          "data-disabled",
          "data-readonly"
        ],
        "note": "헤드리스가 만드는 칸 틀(role=group). 팝오버의 기준(anchor)이고, 오류가 새로 보이면 흔들린다(data-shake)"
      },
      "start": {
        "name": "StartInput",
        "class": "cherrie-date-range-input__field",
        "in": "box",
        "states": [
          "aria-invalid",
          ":disabled",
          "[readonly]"
        ]
      },
      "sep": {
        "name": "Separator",
        "class": "cherrie-date-range-input__sep",
        "in": "box"
      },
      "end": {
        "name": "EndInput",
        "class": "cherrie-date-range-input__field",
        "in": "box",
        "states": [
          "aria-invalid",
          ":disabled",
          "[readonly]"
        ]
      },
      "clear": {
        "name": "Clear",
        "class": "cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm cherrie-date-range-input__clear",
        "in": "box",
        "states": [
          "[hidden]",
          ":disabled"
        ]
      },
      "toggle": {
        "name": "Trigger",
        "class": "cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm cherrie-date-range-input__open",
        "in": "box",
        "states": [
          "aria-expanded",
          ":disabled"
        ]
      },
      "pop": {
        "name": "Popup",
        "class": "cherrie-popover cherrie-date-range-input__pop",
        "in": "box",
        "states": [
          ":popover-open",
          "data-layout"
        ]
      },
      "presets": {
        "vnode": true,
        "class": "cherrie-date-range-input__presets",
        "in": "pop"
      },
      "preset": {
        "vnode": true,
        "class": "cherrie-toggle-button cherrie-toggle-button--sm",
        "in": "presets",
        "states": [
          "aria-pressed",
          ":disabled"
        ]
      },
      "main": {
        "vnode": true,
        "class": "cherrie-date-range-input__main",
        "in": "pop"
      },
      "status": {
        "vnode": true,
        "class": "cherrie-date-range-input__status",
        "in": "main"
      },
      "hiddenStart": {
        "name": "HiddenStart",
        "in": "root",
        "note": "헤드리스가 만드는 폼 값 칸(시작일)"
      },
      "hiddenEnd": {
        "name": "HiddenEnd",
        "in": "root",
        "note": "헤드리스가 만드는 폼 값 칸(종료일)"
      },
      "live": {
        "name": "Live",
        "class": "cherrie-sr-only",
        "in": "root",
        "note": "끝과 시작을 바꿨다고 읽어 주는 알림 칸"
      },
      "error": {
        "name": "Error",
        "class": "cherrie-field__error",
        "in": "root",
        "states": [
          "[hidden]"
        ],
        "note": "헤드리스가 처음 틀릴 때 만드는 오류 문장 칸"
      },
      "calendar": {
        "vnode": true,
        "class": "cherrie-calendar",
        "in": "main",
        "states": [
          "data-view",
          "data-months"
        ],
        "note": "팝오버 안 달력. Calendar 코어의 그리기를 그대로 쓴다"
      },
      "head": {
        "vnode": true,
        "class": "cherrie-calendar__head",
        "in": "calendar"
      },
      "prev": {
        "vnode": true,
        "class": "cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm cherrie-calendar__nav cherrie-calendar__nav--prev",
        "in": "head",
        "states": [
          ":disabled"
        ]
      },
      "title": {
        "vnode": true,
        "class": "cherrie-btn cherrie-btn--text cherrie-btn--sm cherrie-calendar__title",
        "in": "head",
        "states": [
          "aria-expanded",
          "[hidden]"
        ]
      },
      "next": {
        "vnode": true,
        "class": "cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm cherrie-calendar__nav cherrie-calendar__nav--next",
        "in": "head",
        "states": [
          ":disabled"
        ]
      },
      "body": {
        "vnode": true,
        "class": "cherrie-calendar__body",
        "in": "calendar"
      },
      "panes": {
        "vnode": true,
        "class": "cherrie-calendar__panes",
        "in": "body",
        "states": [
          "data-dir",
          "data-enter"
        ]
      },
      "pane": {
        "vnode": true,
        "class": "cherrie-calendar__pane",
        "in": "panes"
      },
      "grid": {
        "vnode": true,
        "class": "cherrie-calendar__grid",
        "in": "pane"
      },
      "cell": {
        "vnode": true,
        "class": null,
        "in": "grid",
        "states": [
          "aria-selected",
          "data-range",
          "data-preview",
          "data-mark",
          "data-outside"
        ]
      },
      "day": {
        "vnode": true,
        "class": "cherrie-calendar__day",
        "in": "cell",
        "states": [
          "aria-current",
          "aria-disabled"
        ]
      },
      "picker": {
        "vnode": true,
        "class": "cherrie-calendar__picker",
        "in": "panes"
      },
      "pick": {
        "vnode": true,
        "class": "cherrie-calendar__pick",
        "in": "picker",
        "states": [
          "aria-pressed",
          "aria-current",
          "aria-disabled"
        ]
      },
      "ghost": {
        "vnode": true,
        "class": "cherrie-calendar__ghost",
        "in": "body",
        "states": [
          "data-dir"
        ],
        "note": "달을 넘길 때 반대로 빠지는 이전 판의 사본"
      }
    },
    "iconSlots": [
      {
        "part": "clear",
        "icon": "x"
      },
      {
        "part": "toggle",
        "icon": "calendar-blank"
      },
      {
        "part": "error-icon",
        "icon": "warning-circle"
      },
      {
        "part": "prev",
        "icon": "caret-left"
      },
      {
        "part": "next",
        "icon": "caret-right"
      }
    ]
  },
  "datetime-input": {
    "component": "DateTimeInput",
    "headless": "datetime-input",
    "parts": {
      "root": {
        "name": "Root",
        "class": "cherrie-field cherrie-datetime-input"
      },
      "label": {
        "name": "Label",
        "class": "cherrie-field__label",
        "in": "root"
      },
      "row": {
        "name": "Row",
        "class": "cherrie-datetime-input__row",
        "in": "root",
        "note": "role=group. 안에 DateInput 과 TimeInput 을 둔다. 오류가 새로 보이면 흔들린다(data-shake)"
      },
      "dateHost": {
        "name": "DateInput",
        "class": "cherrie-field cherrie-date-input",
        "in": "row",
        "note": "안쪽 DateInput 의 뿌리(data-cherrie=\"date-input\")"
      },
      "dateField": {
        "name": "DateField",
        "class": "cherrie-input",
        "in": "dateHost",
        "note": "안쪽 DateInput 의 칸. 꺼짐·읽기 전용을 뿌리에서 받아 건다"
      },
      "timeHost": {
        "name": "TimeInput",
        "class": "cherrie-field cherrie-time-input",
        "in": "row",
        "note": "안쪽 TimeInput 의 뿌리(data-cherrie=\"time-input\")"
      },
      "timeField": {
        "name": "TimeField",
        "class": "cherrie-input",
        "in": "timeHost"
      },
      "timeClear": {
        "name": "TimeClear",
        "class": "cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm cherrie-datetime-input__clear",
        "in": "timeHost",
        "states": [
          "[hidden]"
        ]
      },
      "help": {
        "name": "Description",
        "class": "cherrie-field__help",
        "in": "root"
      },
      "tz": {
        "name": "TimeZone",
        "class": "cherrie-field__help cherrie-datetime-input__tz",
        "in": "root",
        "note": "이 기기의 시간대 한 줄. 안쪽 칸의 aria-describedby 가 가리킨다"
      },
      "tz-icon": {
        "vnode": true,
        "class": "cherrie-icon--sm",
        "in": "tz"
      },
      "hidden": {
        "name": "HiddenInput",
        "in": "root",
        "note": "헤드리스가 만드는 폼 값 칸(YYYY-MM-DDTHH:MM)"
      },
      "error": {
        "name": "Error",
        "class": "cherrie-field__error",
        "in": "root",
        "states": [
          "[hidden]"
        ],
        "note": "헤드리스가 처음 틀릴 때 만드는 오류 문장 칸(합친 값의 범위·필수)"
      }
    },
    "iconSlots": [
      {
        "part": "timeClear",
        "icon": "x"
      },
      {
        "part": "tz-icon",
        "icon": "globe-hemisphere-east"
      },
      {
        "part": "error-icon",
        "icon": "warning-circle"
      }
    ]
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
        "note": "시트 꼴은 공급자 <Dialog sheet> 가 정한다. 코어가 뿌리에 data-sheet-form 을 적고 CSS 가 그 표지로 시트 꼴을 그린다(바닐라는 cherrie-overlay--sheet 와 data-sheet-form 을 함께 단다)"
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
  "field-validate": {
    "component": "FieldValidate",
    "headless": "field-validate",
    "parts": {
      "root": {
        "name": "Form",
        "note": "검사할 폼. 모양 클래스는 작성자가 고른다(cherrie-stack 등)"
      },
      "control": {
        "name": "Control",
        "note": "폼 안의 입력 칸(input·select·textarea). 헤드리스가 제출 때마다 다시 찾고 validity 를 읽는다. 모양은 TextField 등 각 부품의 클래스",
        "states": [
          "aria-invalid",
          "data-invalid",
          "[data-shake]"
        ]
      },
      "error": {
        "name": "Error",
        "class": "cherrie-field__error",
        "in": "root",
        "states": [
          "[hidden]"
        ],
        "note": "헤드리스가 칸마다 처음 틀릴 때 만드는 오류 문장 칸. 칸을 감싼 [data-cherrie-part=\"field\"] 끝(도움말 아래), 없으면 칸 바로 뒤. 스크립트 태그 묶음은 제출 때 표지 없는 칸 묶음(cherrie-field)에 이 표지를 달아 준다(src/js/00-core.js). React·Vue 는 늘 칸 바로 뒤에 그린다(칸이 묶음의 마지막이면 같은 자리)"
      }
    },
    "iconSlots": [
      {
        "part": "error-icon",
        "icon": "warning-circle"
      }
    ]
  },
  "filter-bar": {
    "component": "FilterBar",
    "headless": "filter-bar",
    "parts": {
      "root": {
        "name": "Root",
        "class": "cherrie-filter-bar",
        "props": {
          "role": "group"
        },
        "note": "목록·표 위의 도구 한 줄. 이름(aria-label)은 작성자가 준다. 바 폭이 640px 미만이면 data-narrow=\"sheet\" 묶음을 「필터 N」 단추 뒤 바닥 시트로 접는다"
      },
      "search": {
        "name": "Search",
        "class": "cherrie-input-wrap cherrie-filter-bar__search",
        "in": "root",
        "note": "검색 칸(input type=search)을 든 상자. 「필터 N」 단추가 그 뒤에 선다"
      },
      "group": {
        "name": "Group",
        "class": "cherrie-filter-bar__group",
        "in": "root",
        "props": {
          "role": "group"
        },
        "note": "거르기·정렬 묶음. 이름(aria-label)을 준다. data-narrow=\"sheet\" 면 좁은 폭에서 시트로 접힌다. 칩 묶음이면 cherrie-tag-group 을 함께 단다"
      },
      "label": {
        "name": "Label",
        "design": true,
        "tag": "span",
        "class": "cherrie-filter-bar__label",
        "in": "group",
        "note": "묶음 이름(「정렬」). 시트 안에서는 칩 위 제목 줄이 된다"
      },
      "sep": {
        "name": "Separator",
        "design": true,
        "tag": "hr",
        "class": "cherrie-filter-bar__sep",
        "in": "root",
        "props": {
          "aria-orientation": "vertical"
        }
      },
      "actions": {
        "name": "Actions",
        "design": true,
        "class": "cherrie-filter-bar__actions",
        "in": "root",
        "note": "동작 묶음(내보내기 등). 오른쪽 끝에 붙는다"
      },
      "actionLabel": {
        "name": "ActionLabel",
        "design": true,
        "tag": "span",
        "class": "cherrie-filter-bar__action-label",
        "in": "actions",
        "note": "동작 단추의 글자. 좁은 폭에서 단추가 아이콘만 남기고 이 글자는 낭독용 이름으로 남는다"
      },
      "toggle": {
        "name": "Toggle",
        "class": "cherrie-btn cherrie-btn--secondary cherrie-btn--sm cherrie-filter-bar__sheet-toggle",
        "in": "root",
        "states": [
          "aria-pressed",
          "data-pressed"
        ],
        "note": "「필터 N」 단추. 접는 묶음이 있으면 헤드리스가 검색 칸 뒤(없으면 바 맨 앞)에 만든다. 넓은 폭에서는 디자인 CSS 가 숨긴다"
      },
      "toggle-label": {
        "vnode": true,
        "class": "cherrie-filter-bar__sheet-label",
        "in": "toggle"
      },
      "sheet": {
        "name": "Sheet",
        "class": "cherrie-bottom-sheet cherrie-bottom-sheet--adaptive cherrie-filter-bar__sheet",
        "in": "root",
        "states": [
          "open"
        ],
        "note": "「필터」 바닥 시트(<dialog data-cherrie=\"bottom-sheet\">). data-sheet 가 가리키는 시트가 없으면 헤드리스가 문서 body 끝에 만든다(React·Vue 는 body 로 포털). 접은 묶음이 몸으로 옮겨 온다"
      },
      "panel": {
        "vnode": true,
        "class": "cherrie-bottom-sheet__panel",
        "in": "sheet"
      },
      "grabber": {
        "vnode": true,
        "class": "cherrie-bottom-sheet__grabber",
        "in": "panel"
      },
      "head": {
        "vnode": true,
        "class": "cherrie-bottom-sheet__head",
        "in": "panel"
      },
      "sheet-title": {
        "vnode": true,
        "class": "cherrie-bottom-sheet__title",
        "in": "head"
      },
      "close": {
        "vnode": true,
        "class": "cherrie-bottom-sheet__close",
        "in": "head"
      },
      "body": {
        "vnode": true,
        "class": "cherrie-bottom-sheet__body",
        "in": "panel"
      },
      "sheet-foot": {
        "vnode": true,
        "class": "cherrie-bottom-sheet__foot",
        "in": "panel"
      },
      "sheet-actions": {
        "vnode": true,
        "class": "cherrie-filter-bar__sheet-actions",
        "in": "sheet-foot"
      },
      "sheet-reset": {
        "vnode": true,
        "class": "cherrie-btn cherrie-btn--secondary",
        "in": "sheet-actions"
      },
      "sheet-done": {
        "vnode": true,
        "class": "cherrie-btn cherrie-btn--primary",
        "in": "sheet-actions"
      },
      "reset": {
        "name": "Reset",
        "in": "sheet",
        "class": null,
        "note": "작성자가 둔 시트(data-sheet) 안의 「초기화」 단추(data-filter-reset). 헤드리스가 만든 시트에는 이미 있다"
      }
    },
    "iconSlots": [
      {
        "part": "toggle",
        "icon": "funnel"
      },
      {
        "part": "close",
        "icon": "x"
      }
    ]
  },
  "form-layout": {
    "component": "FormLayout",
    "headless": "form-layout",
    "parts": {
      "root": {
        "name": "Root",
        "class": "cherrie-form-layout",
        "variants": {
          "orientation": {
            "horizontal": "cherrie-form-layout--horizontal"
          }
        }
      },
      "summary": {
        "name": "Summary",
        "class": "cherrie-alert cherrie-alert--danger cherrie-form-layout__summary",
        "in": "root",
        "states": [
          "[hidden]"
        ]
      },
      "body": {
        "name": "SummaryBody",
        "design": true,
        "class": "cherrie-alert__body",
        "in": "summary"
      },
      "title": {
        "name": "SummaryTitle",
        "class": "cherrie-alert__title",
        "in": "body",
        "note": "요약을 처음 보일 때 헤드리스가 개수를 적는다"
      },
      "list": {
        "name": "SummaryList",
        "class": "cherrie-form-layout__errors",
        "in": "body",
        "note": "항목(li > a)은 헤드리스가 그린다"
      },
      "error-link": {
        "vnode": true,
        "in": "list"
      },
      "control": {
        "name": "Control",
        "note": "폼 안의 id 가 있는 입력 칸. 요약 순서(문서 순서)와 링크 이동의 대상이다. 모양은 각 부품의 클래스"
      },
      "group": {
        "name": "Group",
        "design": true,
        "tag": "fieldset",
        "class": "cherrie-form-layout__group",
        "in": "root"
      },
      "legend": {
        "name": "Legend",
        "design": true,
        "tag": "legend",
        "class": "cherrie-form-layout__legend",
        "in": "group"
      },
      "desc": {
        "name": "Description",
        "design": true,
        "tag": "p",
        "class": "cherrie-form-layout__desc",
        "in": "group"
      },
      "row": {
        "name": "Row",
        "design": true,
        "class": "cherrie-form-layout__row",
        "in": "group"
      },
      "actions": {
        "name": "Actions",
        "design": true,
        "class": "cherrie-form-layout__actions",
        "in": "root"
      }
    },
    "iconSlots": []
  },
  "hover-card": {
    "component": "HoverCard",
    "headless": "hover-card",
    "parts": {
      "root": {
        "name": "Anchor",
        "tag": "span",
        "class": "cherrie-hover-card-anchor",
        "note": "트리거와 카드를 감싸는 기준 상자"
      },
      "trigger": {
        "name": "Trigger",
        "in": "root",
        "states": [
          "aria-expanded"
        ],
        "note": "링크·아바타. 모양은 Link·Avatar 를 작성자가 고른다"
      },
      "card": {
        "name": "Content",
        "tag": "span",
        "class": "cherrie-hover-card",
        "in": "root",
        "states": [
          ":popover-open"
        ]
      },
      "head": {
        "name": "Header",
        "design": true,
        "tag": "span",
        "class": "cherrie-hover-card__head",
        "in": "card"
      },
      "who": {
        "name": "Who",
        "design": true,
        "tag": "span",
        "class": "cherrie-hover-card__who",
        "in": "head"
      },
      "name": {
        "name": "Name",
        "design": true,
        "tag": "span",
        "class": "cherrie-hover-card__name",
        "in": "who"
      },
      "meta": {
        "name": "Meta",
        "design": true,
        "tag": "span",
        "class": "cherrie-hover-card__meta",
        "in": "who"
      },
      "body": {
        "name": "Body",
        "design": true,
        "tag": "span",
        "class": "cherrie-hover-card__body",
        "in": "card"
      },
      "footer": {
        "name": "Footer",
        "design": true,
        "tag": "span",
        "class": "cherrie-hover-card__foot",
        "in": "card"
      }
    },
    "iconSlots": []
  },
  "inline-confirm": {
    "component": "InlineConfirm",
    "headless": "inline-confirm",
    "parts": {
      "root": {
        "name": "Root",
        "class": "cherrie-inline-confirm",
        "states": [
          "data-status"
        ]
      },
      "start": {
        "name": "Trigger",
        "in": "root",
        "props": {
          "type": "button"
        },
        "states": [
          "[hidden]"
        ],
        "note": "처음 보이는 단추. 모양은 Button 을 작성자가 고른다"
      },
      "box": {
        "name": "Content",
        "class": "cherrie-inline-confirm__box",
        "in": "root",
        "props": {
          "role": "group"
        },
        "states": [
          "[hidden]"
        ]
      },
      "text": {
        "name": "Text",
        "design": true,
        "tag": "p",
        "class": "cherrie-inline-confirm__text",
        "in": "box"
      },
      "actions": {
        "name": "Actions",
        "design": true,
        "class": "cherrie-inline-confirm__actions",
        "in": "box"
      },
      "confirm": {
        "name": "Confirm",
        "in": "actions",
        "props": {
          "type": "button"
        },
        "states": [
          "aria-busy",
          ":disabled"
        ],
        "note": "되돌릴 수 없는 일을 하는 단추. 모양은 Button(위험)을 작성자가 고른다"
      },
      "cancel": {
        "name": "Cancel",
        "in": "actions",
        "props": {
          "type": "button"
        },
        "states": [
          ":disabled"
        ],
        "note": "모양은 Button(글자)을 작성자가 고른다"
      },
      "error": {
        "name": "Error",
        "class": "cherrie-inline-confirm__error",
        "in": "box",
        "note": "헤드리스가 만드는 실패 문장(role=alert)"
      }
    },
    "iconSlots": [
      {
        "part": "error",
        "icon": "warning-circle"
      }
    ]
  },
  "list": {
    "component": "List",
    "headless": "list",
    "parts": {
      "root": {
        "name": "Root",
        "class": "cherrie-list",
        "props": {
          "role": "listbox"
        },
        "variants": {
          "variant": {
            "card": "cherrie-list--card",
            "plain": null
          },
          "divided": {
            "true": "cherrie-list--divided"
          }
        },
        "note": "단일 선택 목록. 이름(aria-label·aria-labelledby)은 작성자가 준다"
      },
      "option": {
        "name": "Item",
        "class": "cherrie-list__row",
        "in": "root",
        "props": {
          "role": "option"
        },
        "states": [
          "aria-selected",
          "aria-disabled",
          ":focus-visible"
        ],
        "note": "고르는 행. data-value 가 고른 값이다"
      },
      "leading": {
        "name": "Leading",
        "design": true,
        "tag": "span",
        "class": "cherrie-list__leading",
        "in": "option"
      },
      "body": {
        "name": "Body",
        "design": true,
        "tag": "span",
        "class": "cherrie-list__body",
        "in": "option"
      },
      "title": {
        "name": "Title",
        "design": true,
        "tag": "span",
        "class": "cherrie-list__title",
        "in": "body"
      },
      "description": {
        "name": "Description",
        "design": true,
        "tag": "span",
        "class": "cherrie-list__description",
        "in": "body"
      },
      "meta": {
        "name": "Meta",
        "design": true,
        "tag": "span",
        "class": "cherrie-list__meta",
        "in": "option"
      }
    },
    "iconSlots": []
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
    "unpublished": "명령형 그리기 묶음 전까지: 지금 React 부품은 그림(막대·선·도형)을 그리지 않는 껍데기다. 바닐라는 src/js 가 그린다",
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
          "columns": {
            "2": "cherrie-metadata--columns"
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
      "empty": {
        "name": "Empty",
        "design": true,
        "tag": "span",
        "class": "cherrie-metadata__empty",
        "in": "detail",
        "note": "값이 없을 때 쓰는 자리 글자(—). aria-label 에 「없음」을 단다"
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
  "mobile-menu": {
    "component": "MobileMenu",
    "headless": "mobile-menu",
    "parts": {
      "opener": {
        "name": "Trigger",
        "props": {
          "type": "button"
        },
        "states": [
          "aria-expanded"
        ],
        "note": "여는 단추. 모양은 Button 을 작성자가 고른다"
      },
      "root": {
        "name": "Overlay",
        "class": "cherrie-mobile-menu",
        "states": [
          "[open]",
          "data-closing"
        ]
      },
      "panel": {
        "name": "Content",
        "class": "cherrie-mobile-menu__panel",
        "in": "root"
      },
      "head": {
        "name": "Header",
        "class": "cherrie-mobile-menu__head",
        "in": "panel"
      },
      "title": {
        "name": "Title",
        "class": "cherrie-mobile-menu__title",
        "in": "head",
        "tag": "p"
      },
      "close": {
        "name": "CloseIcon",
        "class": "cherrie-btn cherrie-btn--ghost cherrie-btn--icon",
        "in": "head",
        "props": {
          "type": "button",
          "aria-label": "메뉴 닫기"
        },
        "icon": "x"
      },
      "body": {
        "name": "Body",
        "class": "cherrie-mobile-menu__body",
        "in": "panel"
      },
      "groupTitle": {
        "name": "GroupLabel",
        "design": true,
        "tag": "p",
        "class": "cherrie-mobile-menu__group-title",
        "in": "body"
      },
      "list": {
        "name": "List",
        "design": true,
        "tag": "ul",
        "class": "cherrie-mobile-menu__list",
        "in": "body"
      },
      "link": {
        "name": "Link",
        "class": "cherrie-mobile-menu__link",
        "in": "list",
        "states": [
          "aria-current"
        ],
        "note": "누르면 메뉴가 닫힌다. 첫 초점이 간다"
      },
      "footer": {
        "name": "Footer",
        "class": "cherrie-mobile-menu__foot",
        "in": "panel"
      },
      "cancel": {
        "name": "Cancel",
        "in": "footer",
        "props": {
          "type": "button"
        }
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
        "class": null,
        "in": "head",
        "note": "헤드리스가 만드는 부위. 전체 화면 메뉴는 쌓이지 않아 늘 비어 있다"
      }
    },
    "iconSlots": []
  },
  "mobile-nav": {
    "component": "MobileNav",
    "headless": "mobile-nav",
    "parts": {
      "root": {
        "name": "Root",
        "class": "cherrie-mobile-nav",
        "note": "data-select 를 주면(시연용) 누른 탭이 지금 쪽이 된다"
      },
      "item": {
        "name": "Item",
        "class": "cherrie-mobile-nav__item",
        "in": "root",
        "states": [
          "aria-current"
        ]
      },
      "icon": {
        "name": "Icon",
        "design": true,
        "tag": "span",
        "class": "cherrie-mobile-nav__icon",
        "in": "item"
      },
      "label": {
        "name": "Label",
        "design": true,
        "tag": "span",
        "class": "cherrie-mobile-nav__label",
        "in": "item"
      },
      "toggle": {
        "name": "Trigger",
        "in": "root",
        "note": "하위 목록 단추(아래 탭 막대에는 보통 없다)"
      },
      "sub": {
        "name": "Sub",
        "in": "root"
      }
    },
    "iconSlots": []
  },
  "multi-select": {
    "component": "MultiSelect",
    "headless": "multi-select",
    "parts": {
      "root": {
        "name": "Field",
        "class": "cherrie-multi-select"
      },
      "control": {
        "name": "InputGroup",
        "design": true,
        "class": "cherrie-multi-select__control",
        "in": "root"
      },
      "tags": {
        "name": "Tags",
        "design": true,
        "class": "cherrie-multi-select__tags",
        "in": "control",
        "note": "태그 줄과 입력 칸을 한 줄에 흘리는 상자"
      },
      "input": {
        "name": "Input",
        "class": "cherrie-multi-select__input",
        "in": "tags",
        "props": {
          "type": "text"
        },
        "states": [
          "aria-expanded",
          "aria-invalid",
          ":disabled",
          "[readonly]"
        ],
        "note": "자리 글자는 공급자 placeholder 로 준다. 고른 것이 있으면 헤드리스가 비운다(입력 칸에 직접 준 값은 작성자 값이라 비우지 않는다)"
      },
      "source": {
        "name": "Source",
        "class": "cherrie-multi-select__source",
        "in": "root",
        "props": {
          "hidden": true,
          "multiple": true
        }
      },
      "sourceOption": {
        "name": "Option",
        "in": "source"
      },
      "tagList": {
        "name": "TagList",
        "in": "tags",
        "note": "헤드리스가 입력 칸 앞에 만드는 태그 줄(display: contents)"
      },
      "tag": {
        "vnode": true,
        "class": "cherrie-tag cherrie-multi-select__tag",
        "in": "tagList",
        "states": [
          "data-extra"
        ]
      },
      "tag-text": {
        "vnode": true,
        "class": "cherrie-tag__text",
        "in": "tag"
      },
      "tag-remove": {
        "vnode": true,
        "class": "cherrie-tag__remove",
        "in": "tag"
      },
      "more": {
        "vnode": true,
        "class": "cherrie-tag cherrie-multi-select__more",
        "in": "tagList",
        "states": [
          "[hidden]"
        ]
      },
      "clear": {
        "name": "Clear",
        "class": "cherrie-multi-select__clear",
        "in": "control",
        "states": [
          "[hidden]"
        ]
      },
      "toggle": {
        "name": "Trigger",
        "class": "cherrie-multi-select__toggle",
        "in": "control"
      },
      "values": {
        "name": "HiddenInputs",
        "in": "root",
        "note": "헤드리스가 만드는 폼 값 칸 묶음(고른 값마다 숨은 칸 하나)"
      },
      "listbox": {
        "name": "Listbox",
        "class": "cherrie-listbox",
        "in": "root",
        "states": [
          ":popover-open"
        ]
      },
      "live": {
        "name": "Live",
        "in": "root",
        "note": "고르기·지우기를 읽어 주는 알림 칸. 화면에서 숨긴 모양은 헤드리스가 준다"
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
      "status": {
        "vnode": true,
        "class": "cherrie-listbox__status",
        "in": "listbox"
      },
      "option-icon": {
        "vnode": true,
        "class": "cherrie-listbox__icon",
        "in": "option"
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
        "part": "tag-remove",
        "icon": "x"
      },
      {
        "part": "option-check",
        "icon": "check"
      },
      {
        "part": "option-icon",
        "icon": "*",
        "note": "옵션의 data-icon 값. 앱이 쓰는 아이콘을 아이콘 등록부에 더한다"
      }
    ]
  },
  "number-input": {
    "component": "NumberInput",
    "headless": "number-input",
    "parts": {
      "field": {
        "name": "Field",
        "design": true,
        "class": "cherrie-field",
        "note": "필드 묶음. 오류 문장이 이 묶음 끝(도움말 아래)에 붙는다"
      },
      "root": {
        "name": "Root",
        "class": "cherrie-number-input",
        "in": "field",
        "states": [
          "data-has-unit"
        ],
        "variants": {
          "size": {
            "sm": "cherrie-number-input--sm",
            "lg": "cherrie-number-input--lg"
          },
          "block": {
            "true": "cherrie-number-input--block"
          }
        }
      },
      "minus": {
        "name": "Decrement",
        "class": "cherrie-number-input__btn cherrie-number-input__minus",
        "in": "root",
        "states": [
          ":disabled"
        ]
      },
      "input": {
        "name": "Input",
        "class": "cherrie-number-input__input",
        "in": "root",
        "states": [
          "aria-invalid",
          ":disabled",
          "[readonly]"
        ]
      },
      "unit": {
        "name": "Unit",
        "class": "cherrie-number-input__unit",
        "in": "root",
        "note": "헤드리스가 만드는 단위 글자(data-unit 이 있을 때)"
      },
      "plus": {
        "name": "Increment",
        "class": "cherrie-number-input__btn cherrie-number-input__plus",
        "in": "root",
        "states": [
          ":disabled"
        ]
      },
      "hidden": {
        "name": "HiddenInput",
        "in": "root",
        "note": "헤드리스가 만드는 폼 값 칸(숫자만)"
      },
      "error": {
        "name": "Error",
        "class": "cherrie-field__error",
        "in": "field",
        "states": [
          "[hidden]"
        ],
        "note": "헤드리스가 처음 범위를 벗어날 때 만드는 오류 문장 칸"
      }
    },
    "iconSlots": [
      {
        "part": "minus",
        "icon": "minus"
      },
      {
        "part": "plus",
        "icon": "plus"
      },
      {
        "part": "error-icon",
        "icon": "warning-circle"
      }
    ]
  },
  "otp-input": {
    "component": "OtpInput",
    "headless": "otp-input",
    "parts": {
      "field": {
        "name": "Field",
        "design": true,
        "class": "cherrie-field",
        "note": "필드 묶음. 오류 문장이 이 묶음 끝에 붙는다"
      },
      "root": {
        "name": "Root",
        "class": "cherrie-otp-input",
        "in": "field",
        "props": {
          "role": "group"
        },
        "states": [
          "data-length",
          "data-invalid",
          "data-expired"
        ]
      },
      "cells": {
        "name": "Cells",
        "class": "cherrie-otp-input__cells",
        "in": "root",
        "note": "헤드리스가 만드는 칸 상자. 칸은 코어가 그린다"
      },
      "cell": {
        "vnode": true,
        "class": "cherrie-otp-input__cell",
        "in": "cells",
        "states": [
          "aria-invalid",
          ":disabled",
          "[readonly]"
        ]
      },
      "hidden": {
        "name": "HiddenInput",
        "in": "root",
        "note": "헤드리스가 만드는 폼 값 칸"
      },
      "error": {
        "name": "Error",
        "class": "cherrie-field__error",
        "in": "field",
        "states": [
          "[hidden]"
        ],
        "note": "헤드리스가 만드는 오류 문장 칸"
      },
      "resendRow": {
        "name": "ResendRow",
        "design": true,
        "class": "cherrie-otp-input__resend",
        "in": "root"
      },
      "timer": {
        "name": "Timer",
        "class": "cherrie-type-numeric",
        "in": "resendRow",
        "props": {
          "data-otp-timer": ""
        }
      },
      "resend": {
        "name": "Resend",
        "class": "cherrie-btn cherrie-btn--text cherrie-btn--sm",
        "in": "resendRow",
        "props": {
          "type": "button",
          "data-otp-resend": ""
        },
        "states": [
          ":disabled"
        ]
      },
      "hint": {
        "name": "Hint",
        "in": "root",
        "props": {
          "data-otp-hint": ""
        },
        "states": [
          "[hidden]"
        ]
      }
    },
    "iconSlots": [
      {
        "part": "error-icon",
        "icon": "warning-circle"
      }
    ]
  },
  "overflow-list": {
    "component": "OverflowList",
    "headless": "overflow-list",
    "parts": {
      "root": {
        "name": "Root",
        "class": "cherrie-overflow",
        "note": "data-max 로 줄에 두는 최대 개수를 준다(React 는 공급자의 max prop)"
      },
      "track": {
        "name": "Track",
        "class": "cherrie-overflow__track",
        "in": "root"
      },
      "item": {
        "name": "Item",
        "class": "cherrie-overflow__item",
        "in": "track",
        "note": "바닐라는 원본 항목을 줄과 상자로 옮긴다. React 는 onCountChange 로 받은 개수만큼 Track 에, 나머지는 PanelList 에 그린다"
      },
      "more": {
        "name": "More",
        "class": "cherrie-btn cherrie-btn--secondary cherrie-btn--sm cherrie-overflow__more",
        "in": "track",
        "props": {
          "type": "button"
        },
        "states": [
          "aria-expanded",
          "hidden"
        ],
        "note": "「+N」 단추. 글자와 이름은 코어가 채운다"
      },
      "panel": {
        "name": "Panel",
        "class": "cherrie-popover cherrie-overflow__panel",
        "in": "root",
        "props": {
          "popover": "auto"
        },
        "states": [
          ":popover-open"
        ]
      },
      "list": {
        "name": "PanelList",
        "class": "cherrie-overflow__panel-list",
        "in": "panel"
      },
      "measure": {
        "name": "Measure",
        "class": "cherrie-overflow__measure",
        "in": "root",
        "note": "헤드리스가 만드는 숨은 측정 상자(aria-hidden, 화면 밖)"
      },
      "gauge": {
        "name": "Gauge",
        "class": "cherrie-btn cherrie-btn--secondary cherrie-btn--sm cherrie-overflow__more",
        "in": "measure",
        "note": "헤드리스가 만드는 측정 단추. 「+N」 단추와 같은 클래스에 글자 「+전체 개수」를 고정해 그 자리 폭을 잰다"
      }
    },
    "iconSlots": []
  },
  "pagination": {
    "component": "Pagination",
    "headless": "pagination",
    "parts": {
      "root": {
        "name": "Root",
        "class": "cherrie-pagination",
        "props": {
          "aria-label": "쪽 넘김"
        },
        "states": [
          "[hidden]",
          "data-single"
        ],
        "note": "안은 헤드리스가 그린다(data-total·data-page, 건수형은 data-count·data-size)"
      },
      "prev": {
        "vnode": true,
        "class": "cherrie-btn cherrie-btn--secondary cherrie-btn--sm",
        "in": "root",
        "states": [
          ":disabled"
        ]
      },
      "next": {
        "vnode": true,
        "class": "cherrie-btn cherrie-btn--secondary cherrie-btn--sm",
        "in": "root",
        "states": [
          ":disabled"
        ]
      },
      "list": {
        "vnode": true,
        "class": "cherrie-pagination__list",
        "in": "root"
      },
      "page": {
        "vnode": true,
        "class": "cherrie-pagination__page",
        "in": "list",
        "states": [
          "aria-current"
        ]
      },
      "gap": {
        "vnode": true,
        "class": "cherrie-pagination__gap",
        "in": "list"
      },
      "position": {
        "vnode": true,
        "class": "cherrie-pagination__summary cherrie-pagination__position",
        "in": "root"
      },
      "range": {
        "vnode": true,
        "class": "cherrie-pagination__summary cherrie-pagination__range",
        "in": "root"
      },
      "nav": {
        "vnode": true,
        "class": "cherrie-pagination__nav",
        "in": "root"
      },
      "sr-only": {
        "vnode": true,
        "class": "cherrie-sr-only",
        "in": "position"
      }
    },
    "iconSlots": [
      {
        "part": "prev",
        "icon": "caret-left"
      },
      {
        "part": "next",
        "icon": "caret-right"
      }
    ]
  },
  "popover": {
    "component": "Popover",
    "headless": "popover",
    "parts": {
      "anchor": {
        "name": "Anchor",
        "design": true,
        "class": "cherrie-popover-anchor",
        "note": "단추와 상자를 감싸는 기준 상자. anchor positioning 이 없는 브라우저에서 자리를 잡는다"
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
        "class": "cherrie-popover",
        "in": "anchor",
        "states": [
          ":popover-open"
        ],
        "variants": {
          "side": {
            "top": "cherrie-popover--top"
          },
          "align": {
            "end": "cherrie-popover--end"
          }
        }
      },
      "title": {
        "name": "Title",
        "design": true,
        "tag": "h2",
        "class": "cherrie-popover__title",
        "in": "content"
      },
      "body": {
        "name": "Body",
        "design": true,
        "class": "cherrie-popover__body",
        "in": "content"
      },
      "footer": {
        "name": "Footer",
        "design": true,
        "class": "cherrie-popover__foot",
        "in": "content"
      },
      "closer": {
        "name": "Close",
        "in": "footer",
        "props": {
          "type": "button"
        },
        "note": "상자를 닫는 단추(초기화·적용 등). 모양은 Button 을 작성자가 고른다"
      }
    },
    "iconSlots": []
  },
  "row-list": {
    "component": "RowList",
    "headless": "row-list",
    "parts": {
      "root": {
        "name": "Root",
        "class": "cherrie-row-list",
        "note": "행 전체가 눌리는 목록. 열 폭은 --_cols 로 준다"
      },
      "head": {
        "name": "Head",
        "design": true,
        "tag": "p",
        "class": "cherrie-row-list__head",
        "in": "root"
      },
      "rows": {
        "name": "Rows",
        "design": true,
        "tag": "ul",
        "class": "cherrie-row-list__rows",
        "in": "root"
      },
      "row": {
        "name": "Row",
        "class": "cherrie-row-list__row",
        "in": "rows",
        "props": {
          "role": "button",
          "tabIndex": 0
        },
        "states": [
          "aria-selected",
          "data-status"
        ],
        "note": "누르면 onOpen({ key, row }). data-key 가 열쇠다"
      },
      "mark": {
        "name": "Mark",
        "design": true,
        "tag": "span",
        "class": "cherrie-row-list__mark",
        "in": "row"
      },
      "title": {
        "name": "Title",
        "design": true,
        "tag": "span",
        "class": "cherrie-row-list__title",
        "in": "row"
      },
      "cell": {
        "name": "Cell",
        "design": true,
        "tag": "span",
        "class": "cherrie-row-list__cell",
        "in": "row",
        "variants": {
          "align": {
            "end": "cherrie-row-list__cell--end"
          }
        }
      },
      "action": {
        "name": "Action",
        "class": null,
        "in": "cell",
        "note": "행 안의 링크·단추. 이것을 누르면 행이 열리지 않는다(바닐라는 a[href]·button·input 을 저절로 찾는다)"
      }
    },
    "iconSlots": []
  },
  "scroll-area": {
    "component": "ScrollArea",
    "headless": "scroll-area",
    "parts": {
      "root": {
        "name": "Root",
        "class": "cherrie-scroll-area",
        "variants": {
          "orientation": {
            "horizontal": "cherrie-scroll-area--horizontal"
          }
        }
      }
    },
    "iconSlots": []
  },
  "segmented": {
    "component": "SegmentedControl",
    "headless": "segmented",
    "parts": {
      "root": {
        "name": "Root",
        "class": "cherrie-segmented",
        "states": [
          "data-ready",
          "data-overflow-start",
          "data-overflow-end"
        ],
        "variants": {
          "size": {
            "sm": "cherrie-segmented--sm"
          },
          "block": {
            "true": "cherrie-segmented--block"
          },
          "onSunken": {
            "true": "cherrie-segmented--on-sunken"
          }
        },
        "note": "알약 자리(--_x·--_w)는 헤드리스의 measure 효과가 적는다"
      },
      "thumb": {
        "name": "Indicator",
        "class": "cherrie-segmented__thumb",
        "in": "root",
        "note": "고른 칸을 따라가는 알약. 헤드리스가 만들어 넣는다"
      },
      "item": {
        "name": "Item",
        "class": "cherrie-segmented__item",
        "in": "root",
        "states": [
          ":has(input:checked)",
          ":has(input:disabled)"
        ],
        "variants": {
          "iconOnly": {
            "true": "cherrie-segmented__item--icon"
          }
        }
      },
      "input": {
        "name": "Input",
        "class": "cherrie-segmented__input",
        "in": "item",
        "props": {
          "type": "radio"
        },
        "states": [
          ":checked",
          ":disabled"
        ]
      }
    },
    "iconSlots": []
  },
  "select": {
    "component": "Select",
    "headless": "select",
    "parts": {
      "root": {
        "name": "Root",
        "class": "cherrie-select-wrap",
        "states": [
          "data-enhanced"
        ],
        "note": "원본 select 를 감싸는 상자. 화살표 아이콘(svg, caret-down)은 작성자가 원본 뒤에 둔다"
      },
      "source": {
        "name": "Source",
        "class": "cherrie-select",
        "in": "root",
        "states": [
          ":disabled",
          "aria-invalid"
        ],
        "variants": {
          "size": {
            "sm": "cherrie-select--sm",
            "lg": "cherrie-select--lg"
          }
        },
        "note": "값·폼 제출·required·disabled 의 원천인 원본 select. 헤드리스가 탭 순서와 낭독에서 뺀다. 크기 변형(size)은 트리거가 디자인 CSS(:has)로 따른다"
      },
      "sourceOption": {
        "name": "Option",
        "in": "source"
      },
      "label": {
        "name": "Label",
        "in": "root",
        "note": "원본 select 의 이름표(<label for>). 트리거가 aria-labelledby 로 가리킨다"
      },
      "trigger": {
        "name": "Trigger",
        "class": "cherrie-select cherrie-select__trigger",
        "in": "root",
        "states": [
          "aria-expanded",
          ":disabled",
          "aria-invalid"
        ],
        "note": "헤드리스가 원본 뒤에 만드는 트리거 단추(role=combobox)"
      },
      "value": {
        "vnode": true,
        "class": "cherrie-select__value",
        "in": "trigger",
        "states": [
          "data-placeholder"
        ]
      },
      "listbox": {
        "name": "Listbox",
        "class": "cherrie-menu cherrie-select__list",
        "in": "root",
        "states": [
          ":popover-open"
        ]
      },
      "option": {
        "vnode": true,
        "class": "cherrie-menu__item cherrie-select__option",
        "in": "listbox",
        "states": [
          "aria-selected",
          "aria-disabled",
          "data-highlighted"
        ]
      },
      "option-check": {
        "vnode": true,
        "class": "cherrie-menu__check",
        "in": "option"
      },
      "option-label": {
        "vnode": true,
        "class": "cherrie-menu__text",
        "in": "option"
      },
      "group": {
        "vnode": true,
        "class": "cherrie-select__group",
        "in": "listbox"
      },
      "group-label": {
        "vnode": true,
        "class": "cherrie-menu__label",
        "in": "group"
      },
      "sheet": {
        "name": "Sheet",
        "class": "cherrie-bottom-sheet cherrie-select__sheet",
        "in": "root",
        "states": [
          "open",
          "data-fit"
        ],
        "note": "좁은 손가락 화면(639.98px 이하, pointer coarse)에서 같은 목록을 여는 바닥 시트(<dialog data-cherrie=\"bottom-sheet\">). 헤드리스가 뿌리 끝에 만들어 넣고, 끌기·높이 맞춤은 바닥 시트 부품이 맡는다"
      },
      "panel": {
        "vnode": true,
        "class": "cherrie-bottom-sheet__panel",
        "in": "sheet"
      },
      "grabber": {
        "vnode": true,
        "class": "cherrie-bottom-sheet__grabber",
        "in": "panel"
      },
      "head": {
        "vnode": true,
        "class": "cherrie-bottom-sheet__head",
        "in": "panel"
      },
      "sheet-title": {
        "vnode": true,
        "class": "cherrie-bottom-sheet__title",
        "in": "head"
      },
      "close": {
        "vnode": true,
        "class": "cherrie-bottom-sheet__close",
        "in": "head"
      },
      "body": {
        "vnode": true,
        "class": "cherrie-bottom-sheet__body",
        "in": "panel"
      },
      "sheet-list": {
        "vnode": true,
        "class": "cherrie-select__sheet-list",
        "in": "body",
        "states": [
          "aria-activedescendant",
          "data-touch"
        ]
      }
    },
    "iconSlots": [
      {
        "part": "option-check",
        "icon": "check"
      },
      {
        "part": "close",
        "icon": "x"
      }
    ]
  },
  "sidebar": {
    "component": "Sidebar",
    "headless": "sidebar",
    "parts": {
      "root": {
        "name": "Root",
        "class": "cherrie-sidebar",
        "note": "data-select 를 주면(시연용) 누른 항목이 지금 쪽이 된다"
      },
      "brand": {
        "name": "Brand",
        "design": true,
        "tag": "p",
        "class": "cherrie-sidebar__brand",
        "in": "root"
      },
      "group": {
        "name": "Group",
        "design": true,
        "class": "cherrie-sidebar__group",
        "in": "root"
      },
      "groupTitle": {
        "name": "GroupLabel",
        "design": true,
        "tag": "p",
        "class": "cherrie-sidebar__group-title",
        "in": "group"
      },
      "list": {
        "name": "List",
        "design": true,
        "tag": "ul",
        "class": "cherrie-sidebar__list",
        "in": "group"
      },
      "item": {
        "name": "Item",
        "class": "cherrie-sidebar__item",
        "in": "list",
        "states": [
          "aria-current"
        ],
        "note": "하위 목록 안의 링크는 SubItem"
      },
      "toggle": {
        "name": "Trigger",
        "class": "cherrie-sidebar__item",
        "in": "list",
        "props": {
          "type": "button"
        },
        "states": [
          "aria-expanded"
        ]
      },
      "sub": {
        "name": "Sub",
        "class": "cherrie-sidebar__sub",
        "in": "list",
        "states": [
          "[hidden]"
        ]
      },
      "sublink": {
        "name": "SubItem",
        "of": "item",
        "class": "cherrie-sidebar__sublink",
        "in": "sub",
        "states": [
          "aria-current"
        ],
        "note": "하위 목록 안의 링크(코어 부위 item)"
      },
      "label": {
        "name": "Label",
        "design": true,
        "tag": "span",
        "class": "cherrie-sidebar__label",
        "in": "item"
      },
      "count": {
        "name": "Count",
        "design": true,
        "tag": "span",
        "class": "cherrie-sidebar__count",
        "in": "item"
      },
      "chevron": {
        "name": "Chevron",
        "design": true,
        "tag": "span",
        "class": "cherrie-sidebar__chevron",
        "in": "toggle",
        "props": {
          "aria-hidden": "true"
        },
        "icon": "caret-right"
      }
    },
    "iconSlots": []
  },
  "slider": {
    "component": "Slider",
    "headless": "slider",
    "parts": {
      "root": {
        "name": "Root",
        "class": "cherrie-slider"
      },
      "head": {
        "name": "Header",
        "design": true,
        "class": "cherrie-slider__head",
        "in": "root"
      },
      "label": {
        "name": "Label",
        "design": true,
        "tag": "label",
        "class": "cherrie-slider__label",
        "in": "head"
      },
      "output": {
        "name": "Value",
        "class": "cherrie-slider__value",
        "in": "head",
        "note": "값 글자. 헤드리스가 단위·쉼표를 붙여 쓴다"
      },
      "input": {
        "name": "Input",
        "class": "cherrie-slider__input",
        "in": "root",
        "props": {
          "type": "range"
        },
        "states": [
          ":disabled"
        ],
        "note": "네이티브 범위 칸. 채운 비율은 --_p(0~1)"
      },
      "scale": {
        "name": "Scale",
        "design": true,
        "class": "cherrie-slider__scale",
        "in": "root"
      }
    },
    "iconSlots": []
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
      "spark": {
        "name": "Spark",
        "design": true,
        "class": "cherrie-stat__spark",
        "in": "item",
        "note": "스파크라인 자리. 안에 Chart(sparkline)를 둔다"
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
  "stepper": {
    "component": "Stepper",
    "headless": "stepper",
    "parts": {
      "root": {
        "name": "Root",
        "class": "cherrie-stepper",
        "variants": {
          "orientation": {
            "vertical": "cherrie-stepper--vertical"
          }
        }
      },
      "step": {
        "name": "Step",
        "class": "cherrie-stepper__step",
        "in": "root",
        "states": [
          "aria-current",
          "data-status"
        ]
      },
      "marker": {
        "name": "Marker",
        "design": true,
        "tag": "span",
        "class": "cherrie-stepper__marker",
        "in": "step"
      },
      "num": {
        "name": "Number",
        "design": true,
        "tag": "span",
        "class": "cherrie-stepper__num",
        "in": "marker",
        "props": {
          "aria-hidden": "true"
        }
      },
      "body": {
        "name": "Body",
        "design": true,
        "tag": "span",
        "class": "cherrie-stepper__body",
        "in": "step"
      },
      "title": {
        "name": "Title",
        "design": true,
        "tag": "span",
        "class": "cherrie-stepper__title",
        "in": "body"
      },
      "status": {
        "name": "Status",
        "class": "cherrie-sr-only cherrie-stepper__status",
        "in": "title",
        "note": "화면 낭독기용 상태 글자. 헤드리스가 채운다"
      },
      "desc": {
        "name": "Description",
        "design": true,
        "tag": "span",
        "class": "cherrie-stepper__desc",
        "in": "body"
      }
    },
    "iconSlots": []
  },
  "toc": {
    "component": "TableOfContents",
    "headless": "toc",
    "parts": {
      "root": {
        "name": "Root",
        "class": "cherrie-toc",
        "tag": "nav",
        "variants": {
          "variant": {
            "sticky": "cherrie-toc--sticky",
            "fold": "cherrie-toc--fold"
          }
        },
        "states": [
          "data-folded",
          "data-open"
        ],
        "note": "이름(aria-label·aria-labelledby)이 없으면 헤드리스가 「이 쪽 목차」를 단다. 스크롤 상자가 창이 아니면 data-scroll-target 에 상자 id, 폭으로 접으려면 data-fold 에 px"
      },
      "title": {
        "name": "Title",
        "class": "cherrie-toc__title",
        "in": "root"
      },
      "toggle": {
        "name": "Toggle",
        "class": "cherrie-toc__toggle",
        "in": "root",
        "states": [
          "aria-expanded"
        ],
        "note": "접혔을 때만 보이는 단추. 마크업에 없으면 헤드리스가 목록 앞에 만든다"
      },
      "toggleLabel": {
        "vnode": true,
        "class": "cherrie-toc__toggle-label",
        "in": "toggle"
      },
      "toggleCurrent": {
        "vnode": true,
        "class": "cherrie-toc__toggle-current",
        "in": "toggle"
      },
      "list": {
        "name": "List",
        "class": "cherrie-toc__list",
        "tag": "ol",
        "in": "root"
      },
      "link": {
        "name": "Link",
        "class": "cherrie-toc__link",
        "tag": "a",
        "in": "list",
        "states": [
          "aria-current"
        ]
      },
      "sublist": {
        "vnode": true,
        "class": "cherrie-toc__list",
        "in": "list",
        "note": "build·fromHeadings 가 만든 하위 목록(level 3)"
      },
      "target": {
        "name": "Target",
        "note": "링크의 href(#id)가 가리키는 절. 목차 밖 본문에 있다"
      },
      "scroller": {
        "name": "Scroller",
        "note": "data-scroll-target 이 가리키는 스크롤 상자"
      }
    },
    "iconSlots": [
      {
        "part": "toggle",
        "icon": "caret-down"
      }
    ]
  },
  "tabs": {
    "component": "Tabs",
    "headless": "tabs",
    "parts": {
      "root": {
        "name": "Root",
        "class": null,
        "tag": "section",
        "variants": {
          "variant": {
            "segmented": "cherrie-tabs--segmented"
          }
        },
        "note": "분할 단추. variant=\"segmented\" 는 클래스와 함께 data-variant 를 달아 코어 옵션에 닿는다(표시줄을 탭 끝에서 끝까지 둔다). 바닐라는 뿌리에 data-variant 를 직접 단다"
      },
      "list": {
        "name": "List",
        "class": "cherrie-tabs__list",
        "in": "root",
        "states": [
          "data-ready",
          "data-overflow-start",
          "data-overflow-end"
        ],
        "props": {
          "role": "tablist"
        }
      },
      "tab": {
        "name": "Tab",
        "class": "cherrie-tabs__tab",
        "in": "list",
        "props": {
          "type": "button",
          "role": "tab"
        },
        "states": [
          "aria-selected",
          ":disabled"
        ],
        "note": "value 는 같은 값의 패널과 짝짓고, 공급자의 value·defaultValue·onValueChange 가 이 값으로 탭을 부른다. id·aria-controls 는 주지 않으면 코어가 지어 적는다"
      },
      "panel": {
        "name": "Panel",
        "class": "cherrie-tabs__panel",
        "in": "root",
        "states": [
          "[hidden]"
        ],
        "props": {
          "role": "tabpanel"
        },
        "attrs": {
          "value": "data-value"
        },
        "note": "value 는 같은 값의 탭(<Tabs.Tab value>)과 짝짓는다. 없으면 같은 순번의 탭과 짝짓는다. id·aria-labelledby 는 주지 않으면 코어가 지어 적는다"
      },
      "indicator": {
        "name": "Indicator",
        "class": "cherrie-tabs__indicator",
        "in": "list",
        "note": "헤드리스가 목록 맨 앞에 만드는 표시줄"
      }
    },
    "iconSlots": []
  },
  "tag-input": {
    "component": "TagInput",
    "headless": "tag-input",
    "parts": {
      "field": {
        "name": "Field",
        "design": true,
        "class": "cherrie-field",
        "note": "필드 묶음. 오류 문장이 이 묶음 끝에 붙는다"
      },
      "root": {
        "name": "Root",
        "class": "cherrie-tag-input",
        "in": "field"
      },
      "control": {
        "name": "Control",
        "class": "cherrie-tag-input__control",
        "in": "root",
        "note": "칸 틀. 빈 곳을 누르면 입력 칸에 초점. 중복·상한에 걸리면 흔들린다(data-shake)"
      },
      "tags": {
        "name": "Tags",
        "in": "control",
        "note": "헤드리스가 입력 칸 앞에 만드는 태그 자리(display: contents)"
      },
      "tag": {
        "vnode": true,
        "class": "cherrie-tag",
        "note": "옛 스크립트가 태그를 찾던 표시 클래스 cherrie-tag-input__tag 는 CSS 가 읽지 않아 뺐다",
        "in": "tags",
        "states": [
          "aria-invalid"
        ]
      },
      "tag-text": {
        "vnode": true,
        "class": "cherrie-tag__text",
        "in": "tag"
      },
      "tag-remove": {
        "vnode": true,
        "class": "cherrie-tag__remove",
        "in": "tag"
      },
      "input": {
        "name": "Input",
        "class": "cherrie-tag-input__input",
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
        "class": "cherrie-tag-input__source",
        "in": "root",
        "props": {
          "hidden": true
        },
        "note": "제안 목록의 원천"
      },
      "sourceOption": {
        "name": "Option",
        "in": "source"
      },
      "values": {
        "name": "HiddenValues",
        "in": "root",
        "note": "헤드리스가 만드는 폼 값 칸 묶음(맞는 태그마다 숨은 input)"
      },
      "error": {
        "name": "Error",
        "class": "cherrie-field__error",
        "in": "field",
        "states": [
          "[hidden]"
        ],
        "note": "헤드리스가 만드는 오류 문장 칸"
      },
      "listbox": {
        "name": "Listbox",
        "class": "cherrie-listbox",
        "in": "root",
        "states": [
          ":popover-open"
        ],
        "note": "제안이 있을 때만 만든다"
      },
      "live": {
        "name": "Live",
        "in": "root",
        "note": "결과 수·지운 태그를 읽어 주는 알림 칸. 제안이 있을 때만 만든다"
      },
      "option": {
        "vnode": true,
        "class": "cherrie-listbox__option",
        "in": "listbox",
        "states": [
          "aria-disabled",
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
      "status": {
        "vnode": true,
        "class": "cherrie-listbox__status",
        "in": "listbox"
      },
      "option-icon": {
        "vnode": true,
        "class": "cherrie-listbox__icon",
        "in": "option"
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
        "part": "tag-remove",
        "icon": "x"
      },
      {
        "part": "option-check",
        "icon": "check"
      },
      {
        "part": "option-icon",
        "icon": "*",
        "note": "제안의 data-icon 값. 앱이 쓰는 아이콘을 아이콘 등록부에 더한다"
      },
      {
        "part": "error-icon",
        "icon": "warning-circle"
      }
    ]
  },
  "time-input": {
    "component": "TimeInput",
    "headless": "time-input",
    "parts": {
      "root": {
        "name": "Root",
        "class": "cherrie-field cherrie-time-input"
      },
      "label": {
        "name": "Label",
        "class": "cherrie-field__label",
        "in": "root"
      },
      "box": {
        "name": "InputGroup",
        "class": "cherrie-input-wrap cherrie-time-input__box",
        "in": "root",
        "note": "칸 틀. 목록 단추와 목록 상자가 이 안에 붙고, 목록 상자의 기준(anchor)이다. 오류가 새로 보이면 흔들린다(data-shake)"
      },
      "input": {
        "name": "Input",
        "class": "cherrie-input",
        "in": "box",
        "states": [
          "aria-expanded",
          "aria-invalid",
          ":disabled",
          "[readonly]"
        ]
      },
      "toggle": {
        "name": "Trigger",
        "class": "cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm cherrie-time-input__open",
        "in": "box",
        "states": [
          ":disabled"
        ]
      },
      "pop": {
        "name": "Popup",
        "class": "cherrie-popover cherrie-time-input__pop",
        "in": "box",
        "states": [
          ":popover-open"
        ]
      },
      "list": {
        "vnode": true,
        "class": "cherrie-time-input__list",
        "in": "pop"
      },
      "option": {
        "vnode": true,
        "class": "cherrie-time-input__option",
        "in": "list",
        "states": [
          "aria-selected",
          "data-highlighted"
        ]
      },
      "hidden": {
        "name": "HiddenInput",
        "in": "root",
        "note": "헤드리스가 만드는 폼 값 칸(HH:MM)"
      },
      "error": {
        "name": "Error",
        "class": "cherrie-field__error",
        "in": "root",
        "states": [
          "[hidden]"
        ],
        "note": "헤드리스가 처음 틀릴 때 만드는 오류 문장 칸"
      }
    },
    "iconSlots": [
      {
        "part": "toggle",
        "icon": "clock"
      },
      {
        "part": "error-icon",
        "icon": "warning-circle"
      }
    ]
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
  },
  "toast": {
    "component": "Toast",
    "headless": "toast",
    "parts": {
      "root": {
        "name": "Region",
        "class": "cherrie-toast-region",
        "note": "알림 영역. 문서에 하나 둔다"
      },
      "trigger": {
        "name": "Trigger",
        "props": {
          "type": "button"
        },
        "note": "data-cherrie-toast(JSON)로 띄우는 단추. 문서 어디에 있어도 된다. 모양은 Button 을 작성자가 고른다"
      },
      "status": {
        "name": "StatusList",
        "class": "cherrie-toast-region__list",
        "in": "root",
        "note": "헤드리스가 만드는 알림 낭독 칸(role=status)"
      },
      "alert": {
        "name": "AlertList",
        "class": "cherrie-toast-region__list",
        "in": "root",
        "note": "헤드리스가 만드는 오류 낭독 칸(role=alert)"
      },
      "toast": {
        "vnode": true,
        "class": "cherrie-toast",
        "in": "status",
        "states": [
          "data-closing"
        ],
        "variants": {
          "tone": {
            "success": "cherrie-toast--success",
            "danger": "cherrie-toast--danger",
            "warning": "cherrie-toast--warning",
            "info": "cherrie-toast--info"
          }
        }
      },
      "body": {
        "vnode": true,
        "class": "cherrie-toast__body",
        "in": "toast"
      },
      "title": {
        "vnode": true,
        "class": "cherrie-toast__title",
        "in": "body"
      },
      "text": {
        "vnode": true,
        "class": "cherrie-toast__text",
        "in": "body"
      },
      "action": {
        "vnode": true,
        "class": "cherrie-toast__action",
        "in": "body"
      },
      "close": {
        "vnode": true,
        "class": "cherrie-toast__close",
        "in": "toast"
      }
    },
    "iconSlots": [
      {
        "part": "toast",
        "icon": "check-circle"
      },
      {
        "part": "toast",
        "icon": "warning-circle"
      },
      {
        "part": "toast",
        "icon": "warning"
      },
      {
        "part": "toast",
        "icon": "info"
      },
      {
        "part": "close",
        "icon": "x"
      }
    ]
  },
  "toggle-button": {
    "component": "ToggleButton",
    "headless": "toggle-button",
    "parts": {
      "root": {
        "name": "Root",
        "class": "cherrie-toggle-button",
        "props": {
          "type": "button"
        },
        "states": [
          "aria-pressed",
          "aria-checked",
          ":disabled",
          "aria-disabled"
        ],
        "variants": {
          "variant": {
            "outline": "cherrie-toggle-button--outline"
          },
          "size": {
            "sm": "cherrie-toggle-button--sm"
          },
          "iconOnly": {
            "true": "cherrie-toggle-button--icon"
          }
        },
        "note": "켜진 모양 아이콘(별·하트·종·눈·자물쇠)을 채운 굵기로 그리는 일은 디자인 묶음(src/design/pressed-icons.js)이 aria-pressed 를 읽고 한다"
      }
    },
    "iconSlots": []
  },
  "toggle-group": {
    "component": "ToggleGroup",
    "headless": "toggle-group",
    "parts": {
      "root": {
        "name": "Root",
        "class": "cherrie-toggle-group",
        "variants": {
          "variant": {
            "outline": "cherrie-toggle-group--outline"
          }
        }
      },
      "item": {
        "name": "Item",
        "class": "cherrie-toggle-button",
        "in": "root",
        "props": {
          "type": "button"
        },
        "states": [
          "aria-pressed",
          "aria-checked",
          ":disabled",
          "aria-disabled"
        ],
        "variants": {
          "variant": {
            "outline": "cherrie-toggle-button--outline"
          },
          "size": {
            "sm": "cherrie-toggle-button--sm"
          },
          "iconOnly": {
            "true": "cherrie-toggle-button--icon"
          }
        }
      }
    },
    "iconSlots": []
  },
  "toolbar": {
    "component": "Toolbar",
    "headless": "toolbar",
    "parts": {
      "root": {
        "name": "Root",
        "class": "cherrie-toolbar",
        "props": {
          "role": "toolbar"
        }
      },
      "strip": {
        "name": "Items",
        "class": "cherrie-toolbar__items",
        "in": "root",
        "note": "넘침을 재는 칸 띠"
      },
      "group": {
        "name": "Group",
        "class": "cherrie-toolbar__group",
        "in": "strip",
        "states": [
          "[hidden]"
        ],
        "note": "넘치면 뒤에서부터 접히는 단위"
      },
      "sep": {
        "name": "Separator",
        "class": "cherrie-toolbar__sep",
        "in": "strip",
        "props": {
          "role": "separator",
          "aria-orientation": "vertical"
        },
        "states": [
          "[hidden]"
        ]
      },
      "item": {
        "name": "Item",
        "in": "group",
        "note": "막대의 칸. 모양은 Button·ToggleButton 을 작성자가 고른다"
      },
      "more": {
        "name": "More",
        "class": "cherrie-menu-anchor cherrie-toolbar__more",
        "in": "root",
        "states": [
          "[hidden]"
        ],
        "note": "넘친 묶음을 담는 더보기. 헤드리스가 만들어 넣는다"
      },
      "more-trigger": {
        "vnode": true,
        "class": "cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm",
        "in": "more"
      },
      "more-menu": {
        "vnode": true,
        "class": "cherrie-menu cherrie-menu--end",
        "in": "more"
      },
      "more-item": {
        "vnode": true,
        "class": "cherrie-menu__item",
        "in": "more-menu"
      },
      "more-text": {
        "vnode": true,
        "class": "cherrie-menu__text",
        "in": "more-item"
      },
      "more-check": {
        "vnode": true,
        "class": "cherrie-menu__check",
        "in": "more-item"
      },
      "more-sep": {
        "vnode": true,
        "class": "cherrie-menu__sep",
        "in": "more-menu"
      }
    },
    "iconSlots": [
      {
        "part": "more-trigger",
        "icon": "dots-three"
      },
      {
        "part": "more-check",
        "icon": "check"
      },
      {
        "part": "more-item",
        "icon": "*",
        "note": "접힌 칸의 아이콘(data-icon). 앱이 쓰는 아이콘을 아이콘 등록부에 더한다"
      }
    ]
  },
  "tooltip": {
    "component": "Tooltip",
    "headless": "tooltip",
    "parts": {
      "root": {
        "name": "Anchor",
        "class": "cherrie-tooltip-anchor",
        "states": [
          "data-dismissed"
        ],
        "note": "단추와 말풍선을 감싸는 기준 상자"
      },
      "trigger": {
        "name": "Trigger",
        "in": "root",
        "props": {
          "type": "button"
        },
        "note": "말풍선이 설명하는 단추. 모양은 Button 을 작성자가 고른다"
      },
      "tip": {
        "name": "Content",
        "tag": "span",
        "class": "cherrie-tooltip",
        "in": "root",
        "states": [
          ":hover",
          ":focus-within",
          "data-open",
          "data-side",
          "data-align"
        ],
        "note": "놓인 쪽은 data-side(top·bottom)·data-align(start·center·end)이 정한다. 값은 공급자 prop side·align 으로 준다(헤드리스가 말풍선에 적고 디자인 CSS 가 읽는다)"
      }
    },
    "iconSlots": []
  },
  "top-nav": {
    "component": "TopNav",
    "headless": "top-nav",
    "parts": {
      "root": {
        "name": "Root",
        "class": "cherrie-top-nav",
        "tag": "header",
        "states": [
          "data-scrolled"
        ],
        "note": "스크롤 상자가 창이 아니면 data-scroll-target 에 상자 id"
      },
      "scroller": {
        "name": "Scroller",
        "note": "data-scroll-target 이 가리키는 스크롤 상자"
      },
      "inner": {
        "name": "Inner",
        "design": true,
        "class": "cherrie-top-nav__inner",
        "in": "root"
      },
      "brand": {
        "name": "Brand",
        "design": true,
        "tag": "a",
        "class": "cherrie-top-nav__brand",
        "in": "inner"
      },
      "links": {
        "name": "Links",
        "design": true,
        "tag": "nav",
        "class": "cherrie-top-nav__links",
        "in": "inner"
      },
      "link": {
        "name": "Link",
        "design": true,
        "tag": "a",
        "class": "cherrie-top-nav__link",
        "in": "links",
        "states": [
          "aria-current"
        ],
        "note": "메뉴를 여는 단추로 쓸 때는 Menu.Trigger 에 같은 클래스(cherrie-top-nav__link)를 단다"
      },
      "actions": {
        "name": "Actions",
        "design": true,
        "class": "cherrie-top-nav__actions",
        "in": "inner"
      }
    },
    "iconSlots": []
  },
  "tree-list": {
    "component": "TreeList",
    "headless": "tree-list",
    "parts": {
      "root": {
        "name": "Root",
        "class": "cherrie-tree",
        "props": {
          "role": "tree"
        },
        "variants": {
          "wrap": {
            "true": "cherrie-tree--wrap"
          }
        },
        "note": "체크 트리는 checkable 옵션(바닐라 data-checkable)"
      },
      "item": {
        "name": "Item",
        "in": "root",
        "props": {
          "role": "treeitem"
        },
        "states": [
          "aria-expanded",
          "aria-selected",
          "aria-checked",
          ":focus-visible"
        ],
        "note": "가지 항목은 aria-expanded 를 달고 바로 안에 Group 하나를 둔다"
      },
      "row": {
        "name": "Row",
        "design": true,
        "class": "cherrie-tree__row",
        "in": "item"
      },
      "caret": {
        "name": "Caret",
        "design": true,
        "tag": "span",
        "class": "cherrie-tree__caret",
        "in": "row",
        "props": {
          "data-cherrie-part": "caret",
          "aria-hidden": "true"
        },
        "note": "누르면 펼침만 바꾸는 갈매기 자리. 안에 caret-right 아이콘을 둔다"
      },
      "label": {
        "name": "Label",
        "design": true,
        "tag": "span",
        "class": "cherrie-tree__label",
        "in": "row",
        "props": {
          "data-cherrie-part": "label"
        },
        "note": "항목 이름. 헤드리스가 aria-label 과 글자 찾기에 쓴다"
      },
      "group": {
        "name": "Group",
        "in": "item",
        "props": {
          "role": "group"
        },
        "states": [
          "[hidden]"
        ]
      }
    },
    "iconSlots": []
  },
  "upload": {
    "component": "Upload",
    "headless": "upload",
    "parts": {
      "root": {
        "name": "Root",
        "class": "cherrie-upload",
        "states": [
          "data-required"
        ]
      },
      "drop": {
        "name": "Dropzone",
        "class": "cherrie-upload__drop",
        "in": "root",
        "states": [
          "data-dragging",
          ":has(input[aria-invalid=true])",
          ":has(input:disabled)"
        ]
      },
      "input": {
        "name": "Input",
        "class": "cherrie-upload__input",
        "in": "drop",
        "props": {
          "type": "file"
        },
        "states": [
          "aria-invalid",
          ":disabled"
        ],
        "note": "숨긴 파일 칸. 키보드 초점을 받는다(display: none 으로 숨기지 않는다)"
      },
      "icon": {
        "name": "Icon",
        "design": true,
        "tag": "svg",
        "class": "cherrie-upload__icon",
        "in": "drop",
        "note": "놓는 자리의 아이콘. 아이콘 그림(svg)을 as 로 준다. 클래스는 그림의 cherrie-icon 뒤에 붙는다"
      },
      "title": {
        "name": "Title",
        "design": true,
        "tag": "span",
        "class": "cherrie-upload__title",
        "in": "drop"
      },
      "hint": {
        "name": "Hint",
        "design": true,
        "tag": "span",
        "class": "cherrie-upload__hint",
        "in": "drop"
      },
      "list": {
        "name": "List",
        "class": "cherrie-upload__list",
        "in": "root",
        "props": {
          "aria-live": "polite"
        },
        "note": "행은 헤드리스가 그린다"
      },
      "row": {
        "name": "Row",
        "class": "cherrie-upload__item",
        "in": "list",
        "note": "마크업에 처음부터 둔 행. 헤드리스가 처음 상태(이름·크기·진행·오류)로 읽은 뒤 다시 그린다"
      },
      "item": {
        "vnode": true,
        "class": "cherrie-upload__item",
        "in": "list",
        "states": [
          "data-status",
          "data-closing"
        ]
      },
      "info": {
        "vnode": true,
        "class": "cherrie-upload__info",
        "in": "item"
      },
      "name": {
        "vnode": true,
        "class": "cherrie-upload__name",
        "in": "info"
      },
      "size": {
        "vnode": true,
        "class": "cherrie-upload__size",
        "in": "info"
      },
      "remove": {
        "vnode": true,
        "class": "cherrie-btn cherrie-btn--ghost cherrie-btn--sm cherrie-btn--icon",
        "in": "item"
      },
      "progress": {
        "vnode": true,
        "class": "cherrie-progress cherrie-progress--sm",
        "in": "item"
      },
      "progress-bar": {
        "vnode": true,
        "class": "cherrie-progress__bar",
        "in": "progress"
      },
      "item-error": {
        "vnode": true,
        "class": "cherrie-upload__error",
        "in": "item"
      }
    },
    "iconSlots": [
      {
        "part": "remove",
        "icon": "x"
      }
    ]
  }
};

/** 코어 없는 부품(순수 표현 부품) 이름 → 부위 대응표 */
export const staticPartmap = {
  "ActionBar": {
    "component": "ActionBar",
    "static": true,
    "parts": {
      "root": {
        "main": true,
        "tag": "div",
        "class": "cherrie-action-bar",
        "note": "화면 아래에 붙이려면 data-sticky-bottom"
      }
    }
  },
  "Alert": {
    "component": "Alert",
    "static": true,
    "parts": {
      "root": {
        "main": true,
        "tag": "div",
        "class": "cherrie-alert",
        "props": {
          "role": "status"
        },
        "variants": {
          "tone": {
            "success": "cherrie-alert--success",
            "warning": "cherrie-alert--warning",
            "danger": "cherrie-alert--danger"
          },
          "variant": {
            "outline": "cherrie-alert--outline"
          }
        },
        "states": [
          "[role=alert]"
        ],
        "note": "실패·막힘은 role=\"alert\"로 바꾼다"
      },
      "body": {
        "name": "Body",
        "tag": "div",
        "class": "cherrie-alert__body",
        "in": "root"
      },
      "title": {
        "name": "Title",
        "tag": "div",
        "class": "cherrie-alert__title",
        "in": "body"
      },
      "text": {
        "name": "Text",
        "tag": "div",
        "class": "cherrie-alert__text",
        "in": "body"
      },
      "actions": {
        "name": "Actions",
        "tag": "div",
        "class": "cherrie-alert__actions",
        "in": "root"
      }
    }
  },
  "AspectRatio": {
    "component": "AspectRatio",
    "static": true,
    "parts": {
      "root": {
        "main": true,
        "tag": "div",
        "class": "cherrie-aspect",
        "variants": {
          "ratio": {
            "1:1": "cherrie-aspect--1-1",
            "4:3": "cherrie-aspect--4-3",
            "16:9": "cherrie-aspect--16-9",
            "21:9": "cherrie-aspect--21-9"
          }
        }
      },
      "placeholder": {
        "name": "Placeholder",
        "tag": "span",
        "class": "cherrie-aspect__placeholder",
        "in": "root"
      }
    }
  },
  "Avatar": {
    "component": "Avatar",
    "static": true,
    "parts": {
      "root": {
        "main": true,
        "tag": "span",
        "class": "cherrie-avatar",
        "propsWhen": {
          "aria-label": {
            "role": "img"
          }
        },
        "variants": {
          "size": {
            "sm": "cherrie-avatar--sm",
            "lg": "cherrie-avatar--lg",
            "xl": "cherrie-avatar--xl"
          },
          "more": {
            "true": "cherrie-avatar--more"
          }
        },
        "note": "글자 아바타는 aria-label 이 있을 때만 role=img 가 붙는다. 꾸밈이면 aria-hidden=\"true\" 를 단다"
      },
      "status": {
        "name": "Status",
        "tag": "span",
        "class": "cherrie-avatar__status",
        "props": {
          "role": "img"
        },
        "variants": {
          "status": {
            "online": "cherrie-avatar__status--online",
            "away": "cherrie-avatar__status--away",
            "busy": "cherrie-avatar__status--busy"
          }
        },
        "in": "root"
      },
      "group": {
        "name": "Group",
        "tag": "div",
        "class": "cherrie-avatar-stack",
        "props": {
          "role": "group"
        }
      }
    }
  },
  "Badge": {
    "component": "Badge",
    "static": true,
    "parts": {
      "root": {
        "main": true,
        "tag": "span",
        "class": "cherrie-badge",
        "variants": {
          "tone": {
            "success": "cherrie-badge--success",
            "warning": "cherrie-badge--warning",
            "danger": "cherrie-badge--danger",
            "info": "cherrie-badge--info",
            "accent": "cherrie-badge--accent",
            "later": "cherrie-badge--later"
          },
          "variant": {
            "subtle": "cherrie-badge--subtle"
          },
          "count": {
            "true": "cherrie-badge--count"
          },
          "ring": {
            "true": "cherrie-badge--ring"
          }
        },
        "wrapText": {
          "part": "text",
          "unless": "count"
        },
        "note": "글자 덩어리가 하나뿐이면 Badge.Text 로 감싼다(count 변형은 제외). 말줄임은 이 감싸개가 맡는다"
      },
      "dot": {
        "name": "Dot",
        "tag": "span",
        "class": "cherrie-badge__dot",
        "in": "root"
      },
      "text": {
        "name": "Text",
        "tag": "span",
        "class": "cherrie-badge__text",
        "in": "root"
      }
    }
  },
  "Blockquote": {
    "component": "Blockquote",
    "static": true,
    "parts": {
      "root": {
        "main": true,
        "tag": "figure",
        "class": "cherrie-blockquote",
        "variants": {
          "pull": {
            "true": "cherrie-blockquote--pull"
          }
        }
      },
      "mark": {
        "name": "Mark",
        "tag": "svg",
        "class": "cherrie-blockquote__mark",
        "asIcon": "quotes",
        "iconWeight": "fill",
        "in": "root",
        "note": "부위 자신이 아이콘(svg)이다"
      },
      "body": {
        "name": "Body",
        "tag": "blockquote",
        "class": "cherrie-blockquote__body",
        "in": "root"
      },
      "cite": {
        "name": "Cite",
        "tag": "figcaption",
        "class": "cherrie-blockquote__cite",
        "in": "root"
      }
    }
  },
  "Breadcrumb": {
    "component": "Breadcrumb",
    "static": true,
    "parts": {
      "root": {
        "main": true,
        "tag": "nav",
        "class": "cherrie-breadcrumb",
        "note": "작성자가 aria-label 을 단다"
      },
      "list": {
        "name": "List",
        "tag": "ol",
        "class": "cherrie-breadcrumb__list",
        "in": "root"
      },
      "item": {
        "name": "Item",
        "tag": "li",
        "class": "cherrie-breadcrumb__item",
        "in": "list"
      },
      "link": {
        "name": "Link",
        "tag": "a",
        "class": "cherrie-breadcrumb__link",
        "in": "item"
      },
      "sep": {
        "name": "Separator",
        "tag": "span",
        "class": "cherrie-breadcrumb__sep",
        "props": {
          "aria-hidden": "true"
        },
        "in": "item"
      },
      "current": {
        "name": "Current",
        "tag": "span",
        "class": "cherrie-breadcrumb__current",
        "props": {
          "aria-current": "page"
        },
        "in": "item"
      },
      "more": {
        "name": "More",
        "tag": "button",
        "class": "cherrie-breadcrumb__more",
        "in": "item"
      }
    }
  },
  "ButtonGroup": {
    "component": "ButtonGroup",
    "static": true,
    "parts": {
      "root": {
        "main": true,
        "tag": "div",
        "class": "cherrie-button-group",
        "props": {
          "role": "group"
        },
        "variants": {
          "orientation": {
            "vertical": "cherrie-button-group--vertical"
          }
        },
        "note": "작성자가 aria-label 을 단다"
      }
    }
  },
  "Button": {
    "component": "Button",
    "static": true,
    "parts": {
      "root": {
        "main": true,
        "tag": "button",
        "class": "cherrie-btn",
        "variants": {
          "variant": {
            "primary": "cherrie-btn--primary",
            "key": "cherrie-btn--key",
            "secondary": "cherrie-btn--secondary",
            "text": "cherrie-btn--text",
            "danger": "cherrie-btn--danger",
            "ghost": "cherrie-btn--ghost"
          },
          "size": {
            "xs": "cherrie-btn--xs",
            "sm": "cherrie-btn--sm",
            "lg": "cherrie-btn--lg"
          },
          "block": {
            "true": "cherrie-btn--block"
          },
          "iconOnly": {
            "true": "cherrie-btn--icon"
          },
          "pill": {
            "true": "cherrie-btn--pill"
          }
        },
        "states": [
          "[disabled]",
          "[aria-busy=true]"
        ],
        "note": "모양은 variant·size. 꺼짐은 disabled, 불러오는 중은 aria-busy"
      },
      "label": {
        "name": "Label",
        "tag": "span",
        "class": "cherrie-btn__label",
        "markers": [
          "cherrie-btn__label"
        ],
        "in": "root",
        "note": "불러오는 중 단추의 글자. 표시 클래스(CSS 규칙 없음)"
      }
    }
  },
  "Card": {
    "component": "Card",
    "static": true,
    "parts": {
      "root": {
        "main": true,
        "tag": "article",
        "class": "cherrie-card",
        "variants": {
          "interactive": {
            "true": "cherrie-card--interactive"
          },
          "density": {
            "compact": "cherrie-card--compact"
          },
          "variant": {
            "sunken": "cherrie-card--sunken"
          },
          "product": {
            "true": "cherrie-card--product"
          }
        },
        "note": "눌리는 카드는 as=\"a\" + interactive"
      },
      "head": {
        "name": "Header",
        "tag": "div",
        "class": "cherrie-card__head",
        "in": "root"
      },
      "title": {
        "name": "Title",
        "tag": "h3",
        "class": "cherrie-card__title",
        "in": "head"
      },
      "meta": {
        "name": "Meta",
        "tag": "div",
        "class": "cherrie-card__meta",
        "in": "head"
      },
      "end": {
        "name": "End",
        "tag": "div",
        "class": "cherrie-card__end",
        "in": "head"
      },
      "body": {
        "name": "Body",
        "tag": "div",
        "class": "cherrie-card__body",
        "in": "root"
      },
      "price": {
        "name": "Price",
        "tag": "span",
        "class": "cherrie-card__price",
        "in": "root"
      },
      "foot": {
        "name": "Footer",
        "tag": "div",
        "class": "cherrie-card__foot",
        "in": "root"
      }
    }
  },
  "Checkbox": {
    "component": "Checkbox",
    "static": true,
    "parts": {
      "root": {
        "main": true,
        "tag": "label",
        "class": "cherrie-check",
        "note": "안에 <input type=\"checkbox\">를 둔다. 켜짐·섞임은 input 의 checked·indeterminate"
      },
      "input": {
        "name": "Input",
        "tag": "input",
        "props": {
          "type": "checkbox"
        },
        "in": "root",
        "note": "네이티브 체크박스. 섞임은 indeterminate"
      },
      "box": {
        "name": "Box",
        "tag": "span",
        "class": "cherrie-check__box",
        "in": "root"
      },
      "tick": {
        "name": "Tick",
        "tag": "svg",
        "class": "cherrie-check__tick",
        "props": {
          "viewBox": "0 0 24 24",
          "fill": "none",
          "stroke": "currentColor",
          "stroke-width": "2",
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          "aria-hidden": "true"
        },
        "in": "box"
      },
      "dash": {
        "name": "Dash",
        "tag": "svg",
        "class": "cherrie-check__dash",
        "props": {
          "viewBox": "0 0 24 24",
          "fill": "none",
          "stroke": "currentColor",
          "stroke-width": "2",
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          "aria-hidden": "true"
        },
        "in": "box"
      },
      "text": {
        "name": "Text",
        "tag": "span",
        "class": "cherrie-check__text",
        "in": "root"
      },
      "desc": {
        "name": "Description",
        "tag": "span",
        "class": "cherrie-check__desc",
        "in": "root"
      }
    }
  },
  "Cluster": {
    "component": "Cluster",
    "static": true,
    "parts": {
      "root": {
        "main": true,
        "tag": "div",
        "class": "cherrie-cluster",
        "variants": {
          "gap": {
            "2": "cherrie-cluster--2",
            "4": "cherrie-cluster--4",
            "8": "cherrie-cluster--8",
            "12": "cherrie-cluster--12",
            "16": "cherrie-cluster--16",
            "24": "cherrie-cluster--24",
            "32": "cherrie-cluster--32",
            "tight": "cherrie-cluster--tight",
            "item": "cherrie-cluster--item",
            "group": "cherrie-cluster--group",
            "block": "cherrie-cluster--block",
            "section": "cherrie-cluster--section"
          },
          "justify": {
            "start": "cherrie-cluster--start",
            "center": "cherrie-cluster--center",
            "end": "cherrie-cluster--end",
            "between": "cherrie-cluster--between"
          },
          "align": {
            "top": "cherrie-cluster--top",
            "bottom": "cherrie-cluster--bottom",
            "baseline": "cherrie-cluster--baseline"
          },
          "nowrap": {
            "true": "cherrie-cluster--nowrap"
          }
        }
      }
    }
  },
  "Container": {
    "component": "Container",
    "static": true,
    "parts": {
      "root": {
        "main": true,
        "tag": "div",
        "class": "cherrie-container",
        "variants": {
          "measure": {
            "fluid": "cherrie-container--fluid",
            "prose": "cherrie-container--prose"
          }
        }
      }
    }
  },
  "Divider": {
    "component": "Divider",
    "static": true,
    "parts": {
      "root": {
        "main": true,
        "tag": "hr",
        "class": "cherrie-divider",
        "variants": {
          "variant": {
            "strong": "cherrie-divider--strong"
          },
          "orientation": {
            "vertical": "cherrie-divider--vertical"
          },
          "labeled": {
            "true": "cherrie-divider--label"
          }
        },
        "variantTags": {
          "orientation": {
            "vertical": {
              "tag": "span",
              "props": {
                "role": "separator",
                "aria-orientation": "vertical"
              }
            }
          },
          "labeled": {
            "true": {
              "tag": "div",
              "props": {
                "role": "separator"
              }
            }
          }
        },
        "note": "가로선은 hr, 세로선은 span(role=separator, aria-orientation=vertical), 글자 든 선(labeled)은 div(role=separator). 변형이 태그를 정한다"
      },
      "label": {
        "name": "Label",
        "tag": "span",
        "class": "cherrie-divider__label",
        "in": "root"
      }
    }
  },
  "DoDont": {
    "component": "DoDont",
    "static": true,
    "parts": {
      "root": {
        "main": true,
        "tag": "div",
        "class": "cherrie-do-dont",
        "note": "목록으로 쓰면 as=\"ul\""
      },
      "item": {
        "name": "Item",
        "tag": "figure",
        "class": "cherrie-do-dont__item",
        "variants": {
          "verdict": {
            "do": "cherrie-do-dont__item--do",
            "dont": "cherrie-do-dont__item--dont"
          }
        },
        "markers": [
          "cherrie-do-dont__item--do"
        ],
        "in": "root",
        "note": "--do 는 표시 클래스(CSS 규칙 없음, 기본이 하기)"
      },
      "example": {
        "name": "Example",
        "tag": "div",
        "class": "cherrie-do-dont__example",
        "in": "item"
      },
      "body": {
        "name": "Body",
        "tag": "figcaption",
        "class": "cherrie-do-dont__body",
        "in": "item"
      },
      "verdict": {
        "name": "Verdict",
        "tag": "p",
        "class": "cherrie-do-dont__verdict",
        "in": "body"
      },
      "text": {
        "name": "Text",
        "tag": "p",
        "class": "cherrie-do-dont__text",
        "in": "body"
      },
      "list": {
        "name": "List",
        "tag": "ul",
        "class": "cherrie-do-dont__list",
        "in": "root"
      },
      "context": {
        "name": "Context",
        "tag": "p",
        "class": "cherrie-do-dont__context",
        "in": "root"
      }
    }
  },
  "EmptyState": {
    "component": "EmptyState",
    "static": true,
    "parts": {
      "root": {
        "main": true,
        "tag": "section",
        "class": "cherrie-empty",
        "variants": {
          "tone": {
            "danger": "cherrie-empty--danger"
          },
          "density": {
            "compact": "cherrie-empty--compact"
          }
        },
        "note": "불러오기 실패는 tone=\"danger\" + role=\"alert\""
      },
      "mark": {
        "name": "Mark",
        "tag": "div",
        "class": "cherrie-empty__mark",
        "variants": {
          "art": {
            "true": "cherrie-empty__mark--art"
          },
          "wiggle": {
            "true": "cherrie-empty__mark--wiggle"
          }
        },
        "in": "root"
      },
      "title": {
        "name": "Title",
        "tag": "h3",
        "class": "cherrie-empty__title",
        "in": "root"
      },
      "text": {
        "name": "Text",
        "tag": "p",
        "class": "cherrie-empty__text",
        "in": "root"
      },
      "actions": {
        "name": "Actions",
        "tag": "div",
        "class": "cherrie-empty__actions",
        "in": "root"
      }
    }
  },
  "Grid": {
    "component": "Grid",
    "static": true,
    "parts": {
      "root": {
        "main": true,
        "tag": "div",
        "class": "cherrie-grid",
        "variants": {
          "columns": {
            "2": "cherrie-grid--2",
            "3": "cherrie-grid--3",
            "4": "cherrie-grid--4",
            "6": "cherrie-grid--6",
            "12": "cherrie-grid--12",
            "auto": "cherrie-grid--auto"
          },
          "gap": {
            "8": "cherrie-grid--gap-8",
            "12": "cherrie-grid--gap-12",
            "16": "cherrie-grid--gap-16",
            "24": "cherrie-grid--gap-24",
            "32": "cherrie-grid--gap-32",
            "section": "cherrie-grid--gap-section"
          },
          "top": {
            "true": "cherrie-grid--top"
          },
          "alignHeads": {
            "true": "cherrie-grid--align-heads"
          }
        }
      },
      "item": {
        "name": "Item",
        "tag": "div",
        "variants": {
          "columns": {
            "2": "cherrie-grid__span-2",
            "3": "cherrie-grid__span-3",
            "4": "cherrie-grid__span-4",
            "5": "cherrie-grid__span-5",
            "6": "cherrie-grid__span-6",
            "7": "cherrie-grid__span-7",
            "8": "cherrie-grid__span-8",
            "9": "cherrie-grid__span-9",
            "10": "cherrie-grid__span-10",
            "12": "cherrie-grid__span-12"
          },
          "full": {
            "true": "cherrie-grid__full"
          }
        },
        "in": "root"
      }
    }
  },
  "Heading": {
    "component": "Heading",
    "static": true,
    "parts": {
      "root": {
        "main": true,
        "tag": "h2",
        "class": "cherrie-heading",
        "variants": {
          "size": {
            "1": "cherrie-heading--1",
            "2": "cherrie-heading--2",
            "3": "cherrie-heading--3",
            "4": "cherrie-heading--4",
            "display": "cherrie-heading--display",
            "display-lg": "cherrie-heading--display-lg"
          }
        },
        "note": "글자 크기는 size, 문서 개요 단계는 as(\"h1\" …)로 정한다"
      },
      "eyebrow": {
        "name": "Eyebrow",
        "tag": "p",
        "class": "cherrie-heading__eyebrow"
      },
      "desc": {
        "name": "Description",
        "tag": "p",
        "class": "cherrie-heading__desc"
      },
      "group": {
        "name": "Group",
        "tag": "div",
        "class": "cherrie-heading-group"
      },
      "row": {
        "name": "Row",
        "tag": "div",
        "class": "cherrie-heading-row"
      },
      "actions": {
        "name": "Actions",
        "tag": "div",
        "class": "cherrie-heading-row__actions",
        "in": "row"
      }
    }
  },
  "Kbd": {
    "component": "Kbd",
    "static": true,
    "parts": {
      "root": {
        "main": true,
        "tag": "kbd",
        "class": "cherrie-kbd",
        "variants": {
          "size": {
            "sm": "cherrie-kbd--sm",
            "lg": "cherrie-kbd--lg"
          }
        }
      },
      "combo": {
        "name": "Combo",
        "tag": "span",
        "class": "cherrie-kbd-combo"
      },
      "sep": {
        "name": "Separator",
        "tag": "span",
        "class": "cherrie-kbd-combo__sep",
        "props": {
          "aria-hidden": "true"
        },
        "in": "combo"
      }
    }
  },
  "Lines": {
    "component": "Lines",
    "static": true,
    "parts": {
      "root": {
        "main": true,
        "tag": "div",
        "class": "cherrie-lines",
        "note": "쪽 여백과 본문 폭은 data-pad·data-gap 으로 준다"
      }
    }
  },
  "Link": {
    "component": "Link",
    "static": true,
    "parts": {
      "root": {
        "main": true,
        "tag": "a",
        "class": "cherrie-link",
        "variants": {
          "tone": {
            "subtle": "cherrie-link--subtle"
          },
          "more": {
            "true": "cherrie-link--more"
          },
          "external": {
            "true": "cherrie-link--external"
          }
        },
        "note": "바깥 링크는 external + target=\"_blank\" rel=\"noopener\""
      },
      "ext": {
        "name": "ExternalMark",
        "tag": "span",
        "class": "cherrie-link__ext",
        "props": {
          "aria-hidden": "true"
        },
        "in": "root"
      }
    }
  },
  "Page": {
    "component": "Page",
    "static": true,
    "parts": {
      "root": {
        "main": true,
        "tag": "div",
        "class": "cherrie-page",
        "note": "틀·폭·밀도는 data-frame·data-width·data-density 로 준다. 본문 영역이면 as=\"main\""
      },
      "body": {
        "name": "Body",
        "tag": "div",
        "class": "cherrie-page__body",
        "in": "root"
      },
      "aside": {
        "name": "Aside",
        "tag": "aside",
        "class": "cherrie-page__aside",
        "variants": {
          "side": {
            "end": "cherrie-page__aside--end"
          }
        },
        "in": "root"
      },
      "header": {
        "name": "Header",
        "tag": "header",
        "class": "cherrie-page-header",
        "in": "root"
      },
      "headerRow": {
        "name": "HeaderRow",
        "tag": "div",
        "class": "cherrie-page-header__row",
        "in": "header"
      },
      "label": {
        "name": "Label",
        "tag": "p",
        "class": "cherrie-page-header__label",
        "in": "header"
      },
      "title": {
        "name": "Title",
        "tag": "h1",
        "class": "cherrie-page-header__title",
        "in": "headerRow"
      },
      "desc": {
        "name": "Description",
        "tag": "p",
        "class": "cherrie-page-header__desc",
        "in": "header"
      },
      "meta": {
        "name": "Meta",
        "tag": "div",
        "class": "cherrie-page-header__meta",
        "in": "header"
      },
      "actions": {
        "name": "Actions",
        "tag": "div",
        "class": "cherrie-page-header__actions",
        "in": "headerRow"
      },
      "shell": {
        "name": "Shell",
        "tag": "div",
        "class": "cherrie-page-shell",
        "variants": {
          "fold": {
            "lg": "cherrie-page-shell--fold-lg"
          }
        },
        "note": "fold=\"lg\" 는 탐색이 서랍으로 접히는 폭을 1023px 이하로 넓힌다"
      },
      "shellNav": {
        "name": "ShellNav",
        "tag": "nav",
        "class": "cherrie-page-shell__nav",
        "in": "shell"
      }
    }
  },
  "Progress": {
    "component": "Progress",
    "static": true,
    "parts": {
      "root": {
        "main": true,
        "tag": "div",
        "class": "cherrie-progress",
        "props": {
          "role": "progressbar"
        },
        "propsWhen": {
          "aria-valuenow": {
            "aria-valuemin": "0",
            "aria-valuemax": "100"
          }
        },
        "variants": {
          "tone": {
            "success": "cherrie-progress--success",
            "warning": "cherrie-progress--warning",
            "danger": "cherrie-progress--danger"
          },
          "size": {
            "sm": "cherrie-progress--sm"
          },
          "indeterminate": {
            "true": "cherrie-progress--indeterminate"
          }
        },
        "states": [
          "[aria-valuenow]"
        ],
        "note": "작성자가 aria-label 또는 aria-labelledby 와 aria-valuenow 를 단다. 막대 폭은 Bar 의 style"
      },
      "bar": {
        "name": "Bar",
        "tag": "div",
        "class": "cherrie-progress__bar",
        "in": "root"
      },
      "field": {
        "name": "Field",
        "tag": "div",
        "class": "cherrie-progress-field"
      },
      "head": {
        "name": "FieldHead",
        "tag": "div",
        "class": "cherrie-progress-field__head",
        "in": "field"
      },
      "label": {
        "name": "FieldLabel",
        "tag": "span",
        "class": "cherrie-progress-field__label",
        "in": "head"
      },
      "value": {
        "name": "FieldValue",
        "tag": "span",
        "class": "cherrie-progress-field__value",
        "in": "head"
      },
      "track": {
        "name": "Track",
        "tag": "div",
        "class": "cherrie-progress-track",
        "in": "field"
      },
      "mark": {
        "name": "Mark",
        "tag": "span",
        "class": "cherrie-progress__mark",
        "props": {
          "aria-hidden": "true"
        },
        "in": "track"
      },
      "markLabel": {
        "name": "MarkLabel",
        "tag": "span",
        "class": "cherrie-progress__mark-label",
        "in": "track"
      },
      "steps": {
        "name": "Steps",
        "tag": "ol",
        "class": "cherrie-progress-steps"
      },
      "step": {
        "name": "Step",
        "tag": "li",
        "class": "cherrie-progress-steps__step",
        "states": [
          "[data-status=done]",
          "[aria-current=step]"
        ],
        "in": "steps"
      }
    }
  },
  "Prose": {
    "component": "Prose",
    "static": true,
    "parts": {
      "root": {
        "main": true,
        "tag": "div",
        "class": "cherrie-prose",
        "variants": {
          "size": {
            "sm": "cherrie-prose--sm"
          },
          "nested": {
            "true": "cherrie-prose--nested"
          },
          "raw": {
            "true": "cherrie-prose--raw"
          }
        },
        "note": "마크다운이 바꾼 HTML 이나 글 덩어리를 읽는 글 스타일로 감싼다"
      },
      "anchor": {
        "name": "Anchor",
        "tag": "a",
        "class": "cherrie-prose__anchor",
        "in": "root"
      },
      "titleNote": {
        "name": "TitleNote",
        "tag": "span",
        "class": "cherrie-prose__title-note",
        "in": "root",
        "note": "따옴표 제목을 요소 뒤 「(설명)」 글자로 붙인다"
      },
      "scroll": {
        "name": "Scroll",
        "tag": "div",
        "class": "cherrie-prose__scroll",
        "in": "root"
      }
    }
  },
  "Radio": {
    "component": "Radio",
    "static": true,
    "parts": {
      "root": {
        "main": true,
        "tag": "label",
        "class": "cherrie-radio",
        "note": "안에 <input type=\"radio\">를 둔다"
      },
      "input": {
        "name": "Input",
        "tag": "input",
        "props": {
          "type": "radio"
        },
        "in": "root",
        "note": "네이티브 라디오"
      },
      "dot": {
        "name": "Dot",
        "tag": "span",
        "class": "cherrie-radio__dot",
        "in": "root"
      }
    }
  },
  "SectionSummary": {
    "component": "SectionSummary",
    "static": true,
    "parts": {
      "root": {
        "main": true,
        "tag": "nav",
        "class": "cherrie-section-summary",
        "note": "작성자가 aria-label 을 단다"
      },
      "list": {
        "name": "List",
        "tag": "ul",
        "class": "cherrie-section-summary__list",
        "in": "root"
      },
      "item": {
        "name": "Item",
        "tag": "a",
        "class": "cherrie-section-summary__item",
        "variants": {
          "tone": {
            "danger": "cherrie-section-summary__item--danger",
            "warning": "cherrie-section-summary__item--warning",
            "info": "cherrie-section-summary__item--info",
            "success": "cherrie-section-summary__item--success"
          },
          "empty": {
            "true": "cherrie-section-summary__item--empty"
          }
        },
        "in": "list"
      },
      "count": {
        "name": "Count",
        "tag": "span",
        "class": "cherrie-section-summary__count",
        "in": "item"
      },
      "label": {
        "name": "Label",
        "tag": "span",
        "class": "cherrie-section-summary__label",
        "in": "item"
      }
    }
  },
  "Section": {
    "component": "Section",
    "static": true,
    "parts": {
      "root": {
        "main": true,
        "tag": "section",
        "class": "cherrie-section",
        "variants": {
          "divided": {
            "true": "cherrie-section--divided"
          }
        },
        "note": "작성자가 aria-labelledby 로 제목과 잇는다"
      },
      "header": {
        "name": "Header",
        "tag": "div",
        "class": "cherrie-section__header",
        "in": "root"
      },
      "heading": {
        "name": "Heading",
        "tag": "div",
        "class": "cherrie-section__heading",
        "in": "header"
      },
      "eyebrow": {
        "name": "Eyebrow",
        "tag": "p",
        "class": "cherrie-section__eyebrow",
        "in": "heading"
      },
      "titleline": {
        "name": "Titleline",
        "tag": "div",
        "class": "cherrie-section__titleline",
        "in": "heading"
      },
      "title": {
        "name": "Title",
        "tag": "h2",
        "class": "cherrie-section__title",
        "in": "titleline"
      },
      "count": {
        "name": "Count",
        "tag": "span",
        "class": "cherrie-section__count",
        "in": "titleline"
      },
      "desc": {
        "name": "Description",
        "tag": "p",
        "class": "cherrie-section__desc",
        "in": "heading"
      },
      "actions": {
        "name": "Actions",
        "tag": "div",
        "class": "cherrie-section__actions",
        "in": "header"
      },
      "none": {
        "name": "None",
        "tag": "p",
        "class": "cherrie-section__none",
        "in": "root",
        "note": "내용이 없을 때의 한 줄"
      }
    }
  },
  "SelectableCard": {
    "component": "SelectableCard",
    "static": true,
    "parts": {
      "root": {
        "main": true,
        "tag": "label",
        "class": "cherrie-selectable-card",
        "variants": {
          "check": {
            "true": "cherrie-selectable-card--check"
          }
        },
        "note": "안에 SelectableCard.Input(라디오·체크박스)을 둔다"
      },
      "list": {
        "name": "List",
        "tag": "ul",
        "class": "cherrie-selectable-card__list",
        "in": "root",
        "note": "카드 안 짧은 목록"
      },
      "input": {
        "name": "Input",
        "tag": "input",
        "class": "cherrie-selectable-card__input",
        "props": {
          "type": "radio"
        },
        "in": "root",
        "note": "기본은 라디오. 체크박스 카드는 type=\"checkbox\""
      },
      "body": {
        "name": "Body",
        "tag": "span",
        "class": "cherrie-selectable-card__body",
        "in": "root"
      },
      "head": {
        "name": "Header",
        "tag": "span",
        "class": "cherrie-selectable-card__head",
        "in": "body"
      },
      "price": {
        "name": "Price",
        "tag": "span",
        "class": "cherrie-selectable-card__price",
        "in": "head"
      },
      "desc": {
        "name": "Description",
        "tag": "span",
        "class": "cherrie-selectable-card__desc",
        "in": "body"
      },
      "mark": {
        "name": "Mark",
        "tag": "span",
        "class": "cherrie-selectable-card__mark",
        "props": {
          "aria-hidden": "true"
        },
        "in": "root"
      },
      "group": {
        "name": "Group",
        "tag": "fieldset",
        "class": "cherrie-selectable-card-group"
      }
    }
  },
  "Skeleton": {
    "component": "Skeleton",
    "static": true,
    "parts": {
      "root": {
        "main": true,
        "tag": "span",
        "class": "cherrie-skeleton",
        "variants": {
          "shape": {
            "circle": "cherrie-skeleton--circle",
            "title": "cherrie-skeleton--title",
            "text": "cherrie-skeleton--text",
            "block": "cherrie-skeleton--block"
          }
        }
      }
    }
  },
  "Spinner": {
    "component": "Spinner",
    "static": true,
    "parts": {
      "root": {
        "main": true,
        "tag": "span",
        "class": "cherrie-spinner",
        "props": {
          "aria-hidden": "true"
        },
        "variants": {
          "size": {
            "md": "cherrie-spinner--md",
            "lg": "cherrie-spinner--lg",
            "xl": "cherrie-spinner--xl"
          },
          "accent": {
            "true": "cherrie-spinner--accent"
          }
        }
      }
    }
  },
  "Stack": {
    "component": "Stack",
    "static": true,
    "parts": {
      "root": {
        "main": true,
        "tag": "div",
        "class": "cherrie-stack",
        "variants": {
          "gap": {
            "2": "cherrie-stack--2",
            "4": "cherrie-stack--4",
            "8": "cherrie-stack--8",
            "12": "cherrie-stack--12",
            "16": "cherrie-stack--16",
            "24": "cherrie-stack--24",
            "32": "cherrie-stack--32",
            "tight": "cherrie-stack--tight",
            "item": "cherrie-stack--item",
            "group": "cherrie-stack--group",
            "block": "cherrie-stack--block",
            "section": "cherrie-stack--section"
          },
          "align": {
            "start": "cherrie-stack--start",
            "center": "cherrie-stack--center",
            "end": "cherrie-stack--end",
            "stretch": "cherrie-stack--stretch"
          }
        }
      }
    }
  },
  "StatusBar": {
    "component": "StatusBar",
    "static": true,
    "parts": {
      "root": {
        "main": true,
        "tag": "div",
        "class": "cherrie-status-bar",
        "props": {
          "role": "img"
        },
        "variants": {
          "size": {
            "lg": "cherrie-status-bar--lg"
          }
        },
        "note": "작성자가 수치를 말하는 aria-label 을 단다"
      },
      "seg": {
        "name": "Segment",
        "tag": "i",
        "class": "cherrie-status-bar__seg",
        "variants": {
          "tone": {
            "success": "cherrie-status-bar__seg--success",
            "warning": "cherrie-status-bar__seg--warning",
            "danger": "cherrie-status-bar__seg--danger",
            "info": "cherrie-status-bar__seg--info",
            "later": "cherrie-status-bar__seg--later"
          }
        },
        "in": "root"
      },
      "legend": {
        "name": "Legend",
        "tag": "ul",
        "class": "cherrie-status-bar__legend"
      },
      "key": {
        "name": "Key",
        "tag": "li",
        "class": "cherrie-status-bar__key",
        "variants": {
          "tone": {
            "success": "cherrie-status-bar__key--success",
            "warning": "cherrie-status-bar__key--warning",
            "danger": "cherrie-status-bar__key--danger",
            "info": "cherrie-status-bar__key--info",
            "later": "cherrie-status-bar__key--later"
          }
        },
        "in": "legend"
      },
      "n": {
        "name": "Count",
        "tag": "span",
        "class": "cherrie-status-bar__n",
        "in": "key"
      },
      "field": {
        "name": "Field",
        "tag": "div",
        "class": "cherrie-status-bar-field"
      },
      "fieldValue": {
        "name": "FieldValue",
        "tag": "span",
        "class": "cherrie-status-bar-field__value",
        "in": "field"
      }
    }
  },
  "StatusDot": {
    "component": "StatusDot",
    "static": true,
    "parts": {
      "root": {
        "main": true,
        "tag": "span",
        "class": "cherrie-status-dot",
        "propsWhen": {
          "!aria-label": {
            "aria-hidden": "true"
          }
        },
        "variants": {
          "tone": {
            "success": "cherrie-status-dot--success",
            "warning": "cherrie-status-dot--warning",
            "danger": "cherrie-status-dot--danger",
            "info": "cherrie-status-dot--info",
            "neutral": "cherrie-status-dot--neutral",
            "key": "cherrie-status-dot--key"
          },
          "size": {
            "sm": "cherrie-status-dot--sm",
            "lg": "cherrie-status-dot--lg"
          },
          "hollow": {
            "true": "cherrie-status-dot--hollow"
          },
          "live": {
            "true": "cherrie-status-dot--live"
          }
        },
        "note": "꾸밈이면 aria-hidden 이 붙고, 점만 뜻을 나르면 aria-label 과 role=\"img\"를 단다(aria-label 이 있으면 aria-hidden 이 붙지 않는다)"
      },
      "wrap": {
        "name": "Status",
        "tag": "span",
        "class": "cherrie-status",
        "variants": {
          "size": {
            "sm": "cherrie-status--sm"
          }
        },
        "note": "점과 글자를 한 줄로 묶는다"
      }
    }
  },
  "Switch": {
    "component": "Switch",
    "static": true,
    "parts": {
      "root": {
        "main": true,
        "tag": "label",
        "class": "cherrie-switch",
        "note": "안에 <input type=\"checkbox\" role=\"switch\">를 둔다. 켜짐은 input 의 checked"
      },
      "input": {
        "name": "Input",
        "tag": "input",
        "props": {
          "type": "checkbox",
          "role": "switch"
        },
        "in": "root",
        "note": "네이티브 체크박스. role=\"switch\"가 기본이다"
      },
      "track": {
        "name": "Track",
        "tag": "span",
        "class": "cherrie-switch__track",
        "in": "root"
      }
    }
  },
  "Table": {
    "component": "Table",
    "static": true,
    "parts": {
      "root": {
        "main": true,
        "tag": "table",
        "class": "cherrie-table",
        "variants": {
          "density": {
            "compact": "cherrie-table--compact",
            "comfortable": "cherrie-table--comfortable"
          },
          "fixed": {
            "true": "cherrie-table--fixed"
          },
          "single": {
            "true": "cherrie-table--single"
          },
          "stack": {
            "true": "cherrie-table--stack"
          }
        },
        "note": "가로로 넘치면 Table.Wrap 으로 감싼다"
      },
      "wrap": {
        "name": "Wrap",
        "tag": "div",
        "class": "cherrie-table-wrap",
        "behavior": "overflow",
        "variants": {
          "scroll": {
            "true": "cherrie-table-wrap--scroll"
          },
          "stack": {
            "true": "cherrie-table-wrap--stack"
          }
        },
        "note": "가로로 넘치면 헤드리스 넘침 명세(overflow)가 data-overflow-start·end(세로 스크롤 상자는 bottom)를 단다. 바닐라에서는 00-core 의 넘침 감시가 단다"
      },
      "head": {
        "name": "Head",
        "tag": "thead",
        "in": "root"
      },
      "body": {
        "name": "Body",
        "tag": "tbody",
        "in": "root"
      },
      "row": {
        "name": "Row",
        "tag": "tr",
        "variants": {
          "interactive": {
            "true": "cherrie-table__row--interactive"
          }
        },
        "in": "root"
      },
      "th": {
        "name": "HeaderCell",
        "tag": "th",
        "props": {
          "scope": "col"
        },
        "variants": {
          "column": {
            "primary": "cherrie-table__primary",
            "num": "cherrie-table__num",
            "select": "cherrie-table__select",
            "actions": "cherrie-table__actions",
            "nowrap": "cherrie-table__nowrap"
          },
          "sticky": {
            "true": "cherrie-table__sticky"
          }
        },
        "states": [
          "[aria-sort]"
        ],
        "in": "row"
      },
      "cell": {
        "name": "Cell",
        "tag": "td",
        "variants": {
          "column": {
            "primary": "cherrie-table__primary",
            "num": "cherrie-table__num",
            "select": "cherrie-table__select",
            "actions": "cherrie-table__actions",
            "nowrap": "cherrie-table__nowrap",
            "muted": "cherrie-table__muted",
            "danger": "cherrie-table__danger"
          },
          "sticky": {
            "true": "cherrie-table__sticky"
          }
        },
        "in": "row"
      },
      "sort": {
        "name": "Sort",
        "tag": "button",
        "class": "cherrie-table__sort",
        "in": "th"
      },
      "expand": {
        "name": "Expand",
        "tag": "button",
        "class": "cherrie-table__expand",
        "states": [
          "[aria-expanded]"
        ],
        "in": "cell"
      },
      "primary": {
        "name": "Primary",
        "tag": "span",
        "class": "cherrie-table__primary",
        "in": "cell"
      },
      "sub": {
        "name": "Sub",
        "tag": "span",
        "class": "cherrie-table__sub",
        "in": "cell"
      },
      "truncate": {
        "name": "Truncate",
        "tag": "span",
        "class": "cherrie-table__truncate",
        "in": "cell"
      },
      "sortUp": {
        "name": "SortUp",
        "tag": "polyline",
        "class": "cherrie-table__sort-up",
        "props": {
          "points": "7 9 12 4 17 9"
        },
        "in": "sort",
        "note": "정렬 화살표 svg 안의 위쪽 선(aria-sort 에 따라 켜짐)"
      },
      "sortDown": {
        "name": "SortDown",
        "tag": "polyline",
        "class": "cherrie-table__sort-down",
        "props": {
          "points": "7 15 12 20 17 15"
        },
        "in": "sort",
        "note": "정렬 화살표 svg 안의 아래쪽 선"
      },
      "detail": {
        "name": "Detail",
        "tag": "tr",
        "class": "cherrie-table__detail",
        "in": "body",
        "note": "펼침 행"
      },
      "empty": {
        "name": "Empty",
        "tag": "tr",
        "class": "cherrie-table__empty",
        "in": "body",
        "note": "빈 상태 행"
      },
      "loading": {
        "name": "Loading",
        "tag": "tr",
        "class": "cherrie-table__loading",
        "in": "body",
        "note": "불러오는 중 행"
      },
      "group": {
        "name": "Group",
        "tag": "tr",
        "class": "cherrie-table__group",
        "in": "body",
        "note": "묶음 제목 행"
      },
      "groupName": {
        "name": "GroupName",
        "tag": "span",
        "class": "cherrie-table__group-name",
        "in": "group"
      }
    }
  },
  "Tag": {
    "component": "Tag",
    "static": true,
    "parts": {
      "root": {
        "main": true,
        "tag": "span",
        "class": "cherrie-tag",
        "variants": {
          "filter": {
            "true": "cherrie-tag--filter"
          }
        },
        "states": [
          "[aria-pressed]"
        ],
        "note": "거르개 태그는 as=\"button\" + filter + aria-pressed"
      },
      "n": {
        "name": "Count",
        "tag": "span",
        "class": "cherrie-tag__n",
        "in": "root"
      },
      "text": {
        "name": "Text",
        "tag": "span",
        "class": "cherrie-tag__text",
        "in": "root",
        "note": "긴 글을 말줄임하는 감싸개"
      },
      "remove": {
        "name": "Remove",
        "tag": "button",
        "class": "cherrie-tag__remove",
        "note": "작성자가 aria-label 을 단다",
        "in": "root"
      },
      "group": {
        "name": "Group",
        "tag": "div",
        "class": "cherrie-tag-group"
      }
    }
  },
  "TextField": {
    "component": "TextField",
    "static": true,
    "parts": {
      "root": {
        "main": true,
        "tag": "input",
        "class": "cherrie-input",
        "allowNative": [
          "size"
        ],
        "variants": {
          "size": {
            "sm": "cherrie-input--sm",
            "lg": "cherrie-input--lg"
          }
        },
        "states": [
          "[aria-invalid=true]",
          "[disabled]"
        ],
        "note": "크기 변형 prop size 가 input 의 네이티브 size(글자 수)를 대신한다(타입에서 네이티브 size 를 뺀다). 여러 줄은 as=\"textarea\". 검사는 폼의 data-cherrie=\"field-validate\"(field.js)가 따로 한다"
      },
      "field": {
        "name": "Field",
        "tag": "div",
        "class": "cherrie-field",
        "variants": {
          "measure": {
            "short": "cherrie-field--short",
            "medium": "cherrie-field--medium"
          }
        }
      },
      "label": {
        "name": "Label",
        "tag": "label",
        "class": "cherrie-field__label",
        "in": "field"
      },
      "opt": {
        "name": "Optional",
        "tag": "span",
        "class": "cherrie-field__opt",
        "in": "label"
      },
      "help": {
        "name": "Help",
        "tag": "div",
        "class": "cherrie-field__help",
        "in": "field"
      },
      "error": {
        "name": "Error",
        "tag": "div",
        "class": "cherrie-field__error",
        "in": "field"
      },
      "count": {
        "name": "Count",
        "tag": "div",
        "class": "cherrie-field__count",
        "in": "field"
      },
      "wrap": {
        "name": "Wrap",
        "tag": "div",
        "class": "cherrie-input-wrap",
        "in": "field"
      },
      "wrapEnd": {
        "name": "WrapEnd",
        "tag": "span",
        "class": "cherrie-input-wrap__end",
        "in": "wrap"
      }
    }
  },
  "Text": {
    "component": "Text",
    "static": true,
    "parts": {
      "root": {
        "main": true,
        "tag": "p",
        "class": "cherrie-text",
        "variants": {
          "size": {
            "sm": "cherrie-text--sm",
            "lg": "cherrie-text--lg",
            "caption": "cherrie-text--caption"
          },
          "tone": {
            "muted": "cherrie-text--muted",
            "subtle": "cherrie-text--subtle",
            "danger": "cherrie-text--danger",
            "success": "cherrie-text--success"
          },
          "weight": {
            "medium": "cherrie-text--medium",
            "strong": "cherrie-text--strong"
          },
          "meta": {
            "true": "cherrie-text--meta"
          },
          "truncate": {
            "true": "cherrie-text--truncate"
          },
          "tabular": {
            "true": "cherrie-text--tabular"
          },
          "prose": {
            "true": "cherrie-text--prose"
          },
          "clamp": {
            "2": "cherrie-text--clamp-2",
            "3": "cherrie-text--clamp-3"
          }
        }
      },
      "style": {
        "name": "Style",
        "tag": "span",
        "variants": {
          "tone": {
            "muted": "cherrie-text--muted",
            "subtle": "cherrie-text--subtle",
            "danger": "cherrie-text--danger",
            "success": "cherrie-text--success"
          },
          "weight": {
            "medium": "cherrie-text--medium",
            "strong": "cherrie-text--strong"
          },
          "meta": {
            "true": "cherrie-text--meta"
          },
          "tabular": {
            "true": "cherrie-text--tabular"
          }
        },
        "note": "기본 글꼴 클래스 없이 글자 꾸밈만 입힌다(다른 부품 요소에 얹는 용도)"
      }
    }
  },
  "Timeline": {
    "component": "Timeline",
    "static": true,
    "parts": {
      "root": {
        "main": true,
        "tag": "ol",
        "class": "cherrie-timeline"
      },
      "item": {
        "name": "Item",
        "tag": "li",
        "class": "cherrie-timeline__item",
        "variants": {
          "tone": {
            "info": "cherrie-timeline__item--info",
            "success": "cherrie-timeline__item--success",
            "warning": "cherrie-timeline__item--warning",
            "danger": "cherrie-timeline__item--danger"
          }
        },
        "states": [
          "[aria-current=step]"
        ],
        "in": "root"
      },
      "dot": {
        "name": "Dot",
        "tag": "span",
        "class": "cherrie-timeline__dot",
        "in": "item"
      },
      "body": {
        "name": "Body",
        "tag": "div",
        "class": "cherrie-timeline__body",
        "in": "item"
      },
      "time": {
        "name": "Time",
        "tag": "time",
        "class": "cherrie-timeline__time",
        "in": "body"
      },
      "title": {
        "name": "Title",
        "tag": "p",
        "class": "cherrie-timeline__title",
        "in": "body"
      },
      "desc": {
        "name": "Description",
        "tag": "p",
        "class": "cherrie-timeline__desc",
        "in": "body"
      },
      "who": {
        "name": "Who",
        "tag": "span",
        "class": "cherrie-timeline__who",
        "in": "body"
      }
    }
  }
};
