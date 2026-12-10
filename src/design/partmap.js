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
  }
};
