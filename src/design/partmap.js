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
      "sheet-panel": {
        "vnode": true,
        "class": "cherrie-bottom-sheet__panel",
        "in": "sheet"
      },
      "sheet-grabber": {
        "vnode": true,
        "class": "cherrie-bottom-sheet__grabber",
        "in": "sheet-panel"
      },
      "sheet-head": {
        "vnode": true,
        "class": "cherrie-bottom-sheet__head",
        "in": "sheet-panel"
      },
      "sheet-title": {
        "vnode": true,
        "class": "cherrie-bottom-sheet__title",
        "in": "sheet-head"
      },
      "sheet-close": {
        "vnode": true,
        "class": "cherrie-bottom-sheet__close",
        "in": "sheet-head"
      },
      "sheet-body": {
        "vnode": true,
        "class": "cherrie-bottom-sheet__body",
        "in": "sheet-panel"
      },
      "sheet-list": {
        "vnode": true,
        "class": "cherrie-select__sheet-list",
        "in": "sheet-body",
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
        "part": "sheet-close",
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
