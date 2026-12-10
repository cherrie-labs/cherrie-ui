/* 생성물 — 고치지 않는다. 원천: src/partmap/*.json. 다시 만들기: node scripts/gen/build.mjs */
/** 헤드리스 부품 이름 → 부위 대응표 */
export const partmap = {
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
