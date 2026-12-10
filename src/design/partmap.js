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
          "card": {
            "true": "cherrie-list--card"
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
          "end": {
            "true": "cherrie-row-list__cell--end"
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
  }
};
