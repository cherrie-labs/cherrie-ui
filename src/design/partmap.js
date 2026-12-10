/* 생성물 — 고치지 않는다. 원천: src/partmap/*.json. 다시 만들기: node scripts/gen/build.mjs */
/** 헤드리스 부품 이름 → 부위 대응표 */
export const partmap = {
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
        "note": "맨 위 단계의 자리 글은 data-placeholder 로 준다(단계 안에서는 코어가 「… 안에서 검색」으로 바꾼다)"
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
  }
};
