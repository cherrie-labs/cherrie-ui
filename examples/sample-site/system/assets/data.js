/* build.py 가 만든 파일. 손으로 고치지 않는다 — 디자인 시스템을 바꾸면
   python3 examples/sample-site/system/build.py 를 다시 실행한다. */
window.SystemData = {
 "source": "tokens.json, components/*/README.md(템플릿은 둘째 줄 분류 주석), components/*/preview.html 1행·<html data-density>, themes/themes.json·themes/*.css, examples/sample-site/<사이트>/(capture.json 의 site·pages), examples/sample-site/README.md 「사이트」 표",
 "themes": [
  {
   "id": "light",
   "name": "Base Light"
  },
  {
   "id": "dark",
   "name": "Base Dark"
  }
 ],
 "colorGroups": [
  {
   "id": "palette-neutral",
   "label": "원시 회색"
  },
  {
   "id": "palette-brand",
   "label": "원시 브랜드"
  },
  {
   "id": "surface",
   "label": "바탕"
  },
  {
   "id": "text",
   "label": "글자"
  },
  {
   "id": "border",
   "label": "선"
  },
  {
   "id": "accent",
   "label": "강조·포커스·선택"
  },
  {
   "id": "control",
   "label": "조작 요소"
  },
  {
   "id": "key",
   "label": "키 컬러"
  },
  {
   "id": "status",
   "label": "상태"
  },
  {
   "id": "overlay",
   "label": "겹침"
  },
  {
   "id": "data",
   "label": "차트"
  },
  {
   "id": "code",
   "label": "코드"
  }
 ],
 "colors": [
  {
   "name": "neutral-0",
   "group": "palette-neutral",
   "usage": "원시 회색. 화면 코드에서 직접 쓰지 않고 의미 토큰이 가리킨다. 흰색. 밝은 테마의 `bg`·`surface`, 어두운 테마의 `text-on-accent`가 이 값을 가리킨다.",
   "summary": "",
   "themed": false,
   "values": {
    "light": {
     "raw": "oklch(100% 0 0)",
     "resolved": "oklch(100% 0 0)"
    },
    "dark": {
     "raw": "oklch(100% 0 0)",
     "resolved": "oklch(100% 0 0)"
    }
   },
   "contrast": []
  },
  {
   "name": "neutral-50",
   "group": "palette-neutral",
   "usage": "원시 회색. 화면 코드에서 직접 쓰지 않고 의미 토큰이 가리킨다. 밝은 테마의 `bg-subtle`·어두운 테마의 `text`.",
   "summary": "",
   "themed": false,
   "values": {
    "light": {
     "raw": "oklch(98.6% 0.002 260)",
     "resolved": "oklch(98.6% 0.002 260)"
    },
    "dark": {
     "raw": "oklch(98.6% 0.002 260)",
     "resolved": "oklch(98.6% 0.002 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "neutral-100",
   "group": "palette-neutral",
   "usage": "원시 회색. 화면 코드에서 직접 쓰지 않고 의미 토큰이 가리킨다. 밝은 테마의 `surface-sunken`·`surface-hover`·`accent-soft`. 흰 바탕과 1.12:1 로, 고른 칸·움푹한 칸이 흰 면과 상태 면 대비 하한(1.1:1)을 넘는다(97.2%는 1.08:1 이라 고른 칩·꺼진 칸이 흰 면과 거의 같아 보였다).",
   "summary": "",
   "themed": false,
   "values": {
    "light": {
     "raw": "oklch(96% 0.003 260)",
     "resolved": "oklch(96% 0.003 260)"
    },
    "dark": {
     "raw": "oklch(96% 0.003 260)",
     "resolved": "oklch(96% 0.003 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "neutral-200",
   "group": "palette-neutral",
   "usage": "원시 회색. 화면 코드에서 직접 쓰지 않고 의미 토큰이 가리킨다. 밝은 테마의 `border`·`surface-pressed`.",
   "summary": "",
   "themed": false,
   "values": {
    "light": {
     "raw": "oklch(92.5% 0.004 260)",
     "resolved": "oklch(92.5% 0.004 260)"
    },
    "dark": {
     "raw": "oklch(92.5% 0.004 260)",
     "resolved": "oklch(92.5% 0.004 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "neutral-300",
   "group": "palette-neutral",
   "usage": "원시 회색. 화면 코드에서 직접 쓰지 않고 의미 토큰이 가리킨다. 밝은 테마의 `border-strong`·`control-border`, 어두운 테마의 `text-2`.",
   "summary": "",
   "themed": false,
   "values": {
    "light": {
     "raw": "oklch(86% 0.005 260)",
     "resolved": "oklch(86% 0.005 260)"
    },
    "dark": {
     "raw": "oklch(86% 0.005 260)",
     "resolved": "oklch(86% 0.005 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "neutral-400",
   "group": "palette-neutral",
   "usage": "원시 회색. 화면 코드에서 직접 쓰지 않고 의미 토큰이 가리킨다. 밝은 테마의 `text-disabled`, 어두운 테마의 `border-hover`.",
   "summary": "",
   "themed": false,
   "values": {
    "light": {
     "raw": "oklch(64.5% 0.01 260)",
     "resolved": "oklch(64.5% 0.01 260)"
    },
    "dark": {
     "raw": "oklch(64.5% 0.01 260)",
     "resolved": "oklch(64.5% 0.01 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "neutral-500",
   "group": "palette-neutral",
   "usage": "원시 회색. 화면 코드에서 직접 쓰지 않고 의미 토큰이 가리킨다. 밝은 테마의 `text-3`.",
   "summary": "",
   "themed": false,
   "values": {
    "light": {
     "raw": "oklch(51% 0.01 260)",
     "resolved": "oklch(51% 0.01 260)"
    },
    "dark": {
     "raw": "oklch(51% 0.01 260)",
     "resolved": "oklch(51% 0.01 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "neutral-600",
   "group": "palette-neutral",
   "usage": "원시 회색. 화면 코드에서 직접 쓰지 않고 의미 토큰이 가리킨다. 어두운 테마의 `border-strong`·`control-border`·`text-disabled`.",
   "summary": "",
   "themed": false,
   "values": {
    "light": {
     "raw": "oklch(46% 0.012 260)",
     "resolved": "oklch(46% 0.012 260)"
    },
    "dark": {
     "raw": "oklch(46% 0.012 260)",
     "resolved": "oklch(46% 0.012 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "neutral-700",
   "group": "palette-neutral",
   "usage": "원시 회색. 화면 코드에서 직접 쓰지 않고 의미 토큰이 가리킨다. 어두운 테마의 `control-track`·`control-selected`, 밝은 테마의 `accent-pressed`.",
   "summary": "",
   "themed": false,
   "values": {
    "light": {
     "raw": "oklch(42% 0.012 260)",
     "resolved": "oklch(42% 0.012 260)"
    },
    "dark": {
     "raw": "oklch(42% 0.012 260)",
     "resolved": "oklch(42% 0.012 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "neutral-750",
   "group": "palette-neutral",
   "usage": "밝은 테마의 보조 글자(`text-2`)와 어두운 테마의 `border`. 본문 잉크(`neutral-900`)와 메타 글자(`neutral-500`) 사이에서 카드 설명·보조 문장이 옅어 보이지 않게 한다.",
   "summary": "",
   "themed": false,
   "values": {
    "light": {
     "raw": "oklch(36% 0.013 260)",
     "resolved": "oklch(36% 0.013 260)"
    },
    "dark": {
     "raw": "oklch(36% 0.013 260)",
     "resolved": "oklch(36% 0.013 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "neutral-800",
   "group": "palette-neutral",
   "usage": "원시 회색. 화면 코드에서 직접 쓰지 않고 의미 토큰이 가리킨다. 어두운 테마의 `surface-raised`·`surface-hover`.",
   "summary": "",
   "themed": false,
   "values": {
    "light": {
     "raw": "oklch(29% 0.014 260)",
     "resolved": "oklch(29% 0.014 260)"
    },
    "dark": {
     "raw": "oklch(29% 0.014 260)",
     "resolved": "oklch(29% 0.014 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "neutral-850",
   "group": "palette-neutral",
   "usage": "원시 회색. 화면 코드에서 직접 쓰지 않고 의미 토큰이 가리킨다. 어두운 테마의 `surface`.",
   "summary": "",
   "themed": false,
   "values": {
    "light": {
     "raw": "oklch(24.5% 0.014 260)",
     "resolved": "oklch(24.5% 0.014 260)"
    },
    "dark": {
     "raw": "oklch(24.5% 0.014 260)",
     "resolved": "oklch(24.5% 0.014 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "neutral-900",
   "group": "palette-neutral",
   "usage": "원시 회색. 화면 코드에서 직접 쓰지 않고 의미 토큰이 가리킨다. 밝은 테마의 `text`, 어두운 테마의 `bg-subtle`·`surface-sunken`.",
   "summary": "",
   "themed": false,
   "values": {
    "light": {
     "raw": "oklch(22% 0.012 260)",
     "resolved": "oklch(22% 0.012 260)"
    },
    "dark": {
     "raw": "oklch(22% 0.012 260)",
     "resolved": "oklch(22% 0.012 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "neutral-950",
   "group": "palette-neutral",
   "usage": "원시 회색. 화면 코드에서 직접 쓰지 않고 의미 토큰이 가리킨다. 어두운 테마의 `bg`, 밝은 테마의 `tooltip-bg`.",
   "summary": "",
   "themed": false,
   "values": {
    "light": {
     "raw": "oklch(16% 0.01 260)",
     "resolved": "oklch(16% 0.01 260)"
    },
    "dark": {
     "raw": "oklch(16% 0.01 260)",
     "resolved": "oklch(16% 0.01 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "brand-50",
   "group": "palette-brand",
   "usage": "원시 브랜드 색(기본 스타일: 체리 캔디). 제품마다 이 열 단계만 바꾼다 — 400이 키 컬러이고, 400이 `neutral-950` 위 4.5:1, 500이 흰 글자와 4.5:1, 600이 흰 바탕 위 4.5:1을 넘게 고른다. 단계 사이를 잇는 값.",
   "summary": "",
   "themed": false,
   "values": {
    "light": {
     "raw": "oklch(97.5% 0.016 1)",
     "resolved": "oklch(97.5% 0.016 1)"
    },
    "dark": {
     "raw": "oklch(97.5% 0.016 1)",
     "resolved": "oklch(97.5% 0.016 1)"
    }
   },
   "contrast": []
  },
  {
   "name": "brand-100",
   "group": "palette-brand",
   "usage": "원시 브랜드 색(기본 스타일: 체리 캔디). 제품마다 이 열 단계만 바꾼다 — 400이 키 컬러이고, 400이 `neutral-950` 위 4.5:1, 500이 흰 글자와 4.5:1, 600이 흰 바탕 위 4.5:1을 넘게 고른다. 단계 사이를 잇는 값.",
   "summary": "",
   "themed": false,
   "values": {
    "light": {
     "raw": "oklch(94.0% 0.036 1)",
     "resolved": "oklch(94.0% 0.036 1)"
    },
    "dark": {
     "raw": "oklch(94.0% 0.036 1)",
     "resolved": "oklch(94.0% 0.036 1)"
    }
   },
   "contrast": []
  },
  {
   "name": "brand-200",
   "group": "palette-brand",
   "usage": "원시 브랜드 색(기본 스타일: 체리 캔디). 제품마다 이 열 단계만 바꾼다 — 400이 키 컬러이고, 400이 `neutral-950` 위 4.5:1, 500이 흰 글자와 4.5:1, 600이 흰 바탕 위 4.5:1을 넘게 고른다. 단계 사이를 잇는 값.",
   "summary": "",
   "themed": false,
   "values": {
    "light": {
     "raw": "oklch(87.0% 0.080 1)",
     "resolved": "oklch(87.0% 0.080 1)"
    },
    "dark": {
     "raw": "oklch(87.0% 0.080 1)",
     "resolved": "oklch(87.0% 0.080 1)"
    }
   },
   "contrast": []
  },
  {
   "name": "brand-300",
   "group": "palette-brand",
   "usage": "원시 브랜드 색(기본 스타일: 체리 캔디). 제품마다 이 열 단계만 바꾼다 — 400이 키 컬러이고, 400이 `neutral-950` 위 4.5:1, 500이 흰 글자와 4.5:1, 600이 흰 바탕 위 4.5:1을 넘게 고른다. 어두운 테마의 `key-text`.",
   "summary": "",
   "themed": false,
   "values": {
    "light": {
     "raw": "oklch(77.0% 0.135 1)",
     "resolved": "oklch(77.0% 0.135 1)"
    },
    "dark": {
     "raw": "oklch(77.0% 0.135 1)",
     "resolved": "oklch(77.0% 0.135 1)"
    }
   },
   "contrast": []
  },
  {
   "name": "brand-400",
   "group": "palette-brand",
   "usage": "원시 브랜드 색(기본 스타일: 체리 캔디). 제품마다 이 열 단계만 바꾼다 — 400이 키 컬러이고, 400이 `neutral-950` 위 4.5:1, 500이 흰 글자와 4.5:1, 600이 흰 바탕 위 4.5:1을 넘게 고른다. **키 컬러 체리 캔디(#E64885)**. 두 테마의 `key`.",
   "summary": "",
   "themed": false,
   "values": {
    "light": {
     "raw": "oklch(64.0% 0.199 1)",
     "resolved": "oklch(64.0% 0.199 1)"
    },
    "dark": {
     "raw": "oklch(64.0% 0.199 1)",
     "resolved": "oklch(64.0% 0.199 1)"
    }
   },
   "contrast": []
  },
  {
   "name": "brand-500",
   "group": "palette-brand",
   "usage": "원시 브랜드 색(기본 스타일: 체리 캔디). 제품마다 이 열 단계만 바꾼다 — 400이 키 컬러이고, 400이 `neutral-950` 위 4.5:1, 500이 흰 글자와 4.5:1, 600이 흰 바탕 위 4.5:1을 넘게 고른다. 두 테마의 `key-solid`.",
   "summary": "",
   "themed": false,
   "values": {
    "light": {
     "raw": "oklch(59.0% 0.211 1)",
     "resolved": "oklch(59.0% 0.211 1)"
    },
    "dark": {
     "raw": "oklch(59.0% 0.211 1)",
     "resolved": "oklch(59.0% 0.211 1)"
    }
   },
   "contrast": []
  },
  {
   "name": "brand-600",
   "group": "palette-brand",
   "usage": "원시 브랜드 색(기본 스타일: 체리 캔디). 제품마다 이 열 단계만 바꾼다 — 400이 키 컬러이고, 400이 `neutral-950` 위 4.5:1, 500이 흰 글자와 4.5:1, 600이 흰 바탕 위 4.5:1을 넘게 고른다. 밝은 테마의 `key-text`, 두 테마의 `key-solid-hover`.",
   "summary": "",
   "themed": false,
   "values": {
    "light": {
     "raw": "oklch(51.0% 0.189 1)",
     "resolved": "oklch(51.0% 0.189 1)"
    },
    "dark": {
     "raw": "oklch(51.0% 0.189 1)",
     "resolved": "oklch(51.0% 0.189 1)"
    }
   },
   "contrast": []
  },
  {
   "name": "brand-700",
   "group": "palette-brand",
   "usage": "원시 브랜드 색(기본 스타일: 체리 캔디). 제품마다 이 열 단계만 바꾼다 — 400이 키 컬러이고, 400이 `neutral-950` 위 4.5:1, 500이 흰 글자와 4.5:1, 600이 흰 바탕 위 4.5:1을 넘게 고른다. 단계 사이를 잇는 값.",
   "summary": "",
   "themed": false,
   "values": {
    "light": {
     "raw": "oklch(44.0% 0.165 1)",
     "resolved": "oklch(44.0% 0.165 1)"
    },
    "dark": {
     "raw": "oklch(44.0% 0.165 1)",
     "resolved": "oklch(44.0% 0.165 1)"
    }
   },
   "contrast": []
  },
  {
   "name": "brand-800",
   "group": "palette-brand",
   "usage": "원시 브랜드 색(기본 스타일: 체리 캔디). 제품마다 이 열 단계만 바꾼다 — 400이 키 컬러이고, 400이 `neutral-950` 위 4.5:1, 500이 흰 글자와 4.5:1, 600이 흰 바탕 위 4.5:1을 넘게 고른다. 단계 사이를 잇는 값.",
   "summary": "",
   "themed": false,
   "values": {
    "light": {
     "raw": "oklch(36.0% 0.130 1)",
     "resolved": "oklch(36.0% 0.130 1)"
    },
    "dark": {
     "raw": "oklch(36.0% 0.130 1)",
     "resolved": "oklch(36.0% 0.130 1)"
    }
   },
   "contrast": []
  },
  {
   "name": "brand-900",
   "group": "palette-brand",
   "usage": "원시 브랜드 색(기본 스타일: 체리 캔디). 제품마다 이 열 단계만 바꾼다 — 400이 키 컬러이고, 400이 `neutral-950` 위 4.5:1, 500이 흰 글자와 4.5:1, 600이 흰 바탕 위 4.5:1을 넘게 고른다. 단계 사이를 잇는 값.",
   "summary": "",
   "themed": false,
   "values": {
    "light": {
     "raw": "oklch(28.0% 0.095 1)",
     "resolved": "oklch(28.0% 0.095 1)"
    },
    "dark": {
     "raw": "oklch(28.0% 0.095 1)",
     "resolved": "oklch(28.0% 0.095 1)"
    }
   },
   "contrast": []
  },
  {
   "name": "bg",
   "group": "surface",
   "usage": "페이지 바탕. 그 위 글자는 `text`·`text-2`·`text-3`.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "{neutral-0}",
     "resolved": "oklch(100% 0 0)"
    },
    "dark": {
     "raw": "{neutral-950}",
     "resolved": "oklch(16% 0.01 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "bg-subtle",
   "group": "surface",
   "usage": "페이지의 두 번째 바탕(사이드바·설정 화면 바깥). 그 위 글자는 `text`·`text-2`·`text-3`.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "{neutral-50}",
     "resolved": "oklch(98.6% 0.002 260)"
    },
    "dark": {
     "raw": "{neutral-900}",
     "resolved": "oklch(22% 0.012 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "bg-side",
   "group": "surface",
   "usage": "앱 틀 사이드 영역 바탕. 본문 `bg`와 선 없이 면으로 가른다. 밝은 테마는 흰 본문보다 어둡고(1.10:1), 어두운 테마는 본문보다 밝다(`neutral-900`, 1.12:1 — 18.5%일 때는 1.04:1 이라 사이드와 본문이 한 면으로 보였다). 그 위 글자는 `text`·`text-2`·`text-3`, 지금 항목은 `surface-raised`(밝은 테마 흰 면, 어두운 테마 `neutral-800`으로 옆 띠와 1.23:1)에 `shadow-sm`과 1px `border` 고리.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "oklch(96.6% 0.004 260)",
     "resolved": "oklch(96.6% 0.004 260)"
    },
    "dark": {
     "raw": "{neutral-900}",
     "resolved": "oklch(22% 0.012 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "bg-side-hover",
   "group": "surface",
   "usage": "`bg-side` 위 메뉴 항목에 포인터가 올라갔을 때의 바탕. `surface-hover`는 회색 사이드 위에서 거의 안 보여 따로 둔다. `bg-side`와 밝은 테마 1.10, 어두운 테마 1.07(`neutral-850`)로 갈리고 글자도 `text`로 올라간다. `text-2`가 밝은 테마 8.97, 어두운 테마 10.6으로 4.5:1 을 넘는다. 지금 항목 알약(`surface-raised`)보다 옅어야 한다 — 어두운 테마에서 hover 를 26%로 두면 알약(당시 `surface` 24.5%)보다 밝아져 마우스를 올린 항목이 지금 항목보다 눈에 띄었다(`check_contrast`의 SIDE_ORDER).",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "oklch(93.5% 0.005 260)",
     "resolved": "oklch(93.5% 0.005 260)"
    },
    "dark": {
     "raw": "{neutral-850}",
     "resolved": "oklch(24.5% 0.014 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "surface",
   "group": "surface",
   "usage": "카드·표·입력 칸·패널의 바탕. 그 위 글자는 `text`·`text-2`·`text-3`·`accent-text`.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "{neutral-0}",
     "resolved": "oklch(100% 0 0)"
    },
    "dark": {
     "raw": "{neutral-850}",
     "resolved": "oklch(24.5% 0.014 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "surface-raised",
   "group": "surface",
   "usage": "떠 있는 면(대화상자·메뉴·토스트)의 바탕. 밝은 테마는 그림자로, 어두운 테마는 한 단계 밝은 면으로 띄운다.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "{neutral-0}",
     "resolved": "oklch(100% 0 0)"
    },
    "dark": {
     "raw": "{neutral-800}",
     "resolved": "oklch(29% 0.014 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "surface-sunken",
   "group": "surface",
   "usage": "움푹한 면(코드 블록·꺼진 스위치 바탕). 꺼진·읽기 전용 입력 칸은 `control-disabled`, 스켈레톤은 `surface-skeleton`. 그 위 글자는 `text`·`text-2`.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "{neutral-100}",
     "resolved": "oklch(96% 0.003 260)"
    },
    "dark": {
     "raw": "{neutral-900}",
     "resolved": "oklch(22% 0.012 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "surface-hover",
   "group": "surface",
   "usage": "누를 수 있는 행·고스트 단추에 포인터가 올라갔을 때의 바탕. 어두운 테마에서는 `surface-raised`(떠 있는 면) 위에서도 구분되도록 한 단계 더 밝다.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "{neutral-100}",
     "resolved": "oklch(96% 0.003 260)"
    },
    "dark": {
     "raw": "oklch(33% 0.014 260)",
     "resolved": "oklch(33% 0.014 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "surface-pressed",
   "group": "surface",
   "usage": "누를 수 있는 행·고스트 단추를 누르고 있는 동안의 바탕.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "{neutral-200}",
     "resolved": "oklch(92.5% 0.004 260)"
    },
    "dark": {
     "raw": "oklch(37% 0.014 260)",
     "resolved": "oklch(37% 0.014 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "border",
   "group": "border",
   "usage": "카드·입력 묶음 틀·표 바깥 틀·표 머리 아래 선처럼 묶음의 경계인 1px 선. 장식 선이라 대비 기준(3:1)을 요구하지 않는다. 묶음 안 행 사이 선은 한 단계 옅은 `border-subtle`이다. 어두운 테마는 `neutral-750`(36%)로 두어 `border-strong`(46%)과 한 단계 갈린다.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "{neutral-200}",
     "resolved": "oklch(92.5% 0.004 260)"
    },
    "dark": {
     "raw": "{neutral-750}",
     "resolved": "oklch(36% 0.013 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "border-subtle",
   "group": "border",
   "usage": "묶음 안의 옅은 선: 표 행 사이·목록 구분선·차트 격자선·요약 칸 사이. 흰 바탕 위 1.16:1로 `border`(1.25:1)보다 한 단계 옅다. `bg-side`·`surface-raised` 위에서는 거의 보이지 않아(밝은 테마 `bg-side` 위 1.05:1) 그 위에서는 `border`를 쓴다. 장식 선이라 3:1 을 요구하지 않는다.",
   "summary": "묶음 안의 옅은 선(표 행 사이·목록 구분선·차트 격자선). `bg-side`·`surface-raised` 위에서는 `border`를 쓴다.",
   "themed": true,
   "values": {
    "light": {
     "raw": "oklch(94.8% 0.003 260)",
     "resolved": "oklch(94.8% 0.003 260)"
    },
    "dark": {
     "raw": "oklch(33% 0.013 260)",
     "resolved": "oklch(33% 0.013 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "border-strong",
   "group": "border",
   "usage": "`border`보다 한 단계 진한 구분선. 장식에 가까운 선이라 3:1 을 요구하지 않는다. 누르거나 입력하는 요소의 테두리는 `control-border`다(지금은 두 테마 모두 같은 회색을 가리킨다). 어두운 테마는 `neutral-600`(46%)으로 `border`(36%)보다 밝다.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "{neutral-300}",
     "resolved": "oklch(86% 0.005 260)"
    },
    "dark": {
     "raw": "{neutral-600}",
     "resolved": "oklch(46% 0.012 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "border-hover",
   "group": "border",
   "usage": "조작 요소에 포인터가 올라갔을 때의 테두리. 옅은 `control-border`(밝은 테마 86%)보다 한 단계 진해 hover 가 보이는 것이 목적이다(`control-border` 와 1.4:1 이상, check_contrast 의 HOVER_STEPS). 바탕과 3:1 을 요구하지 않는다 — hover 는 손가락 화면·키보드 사용자에게 생기지 않으므로 경계 대비(WCAG 1.4.11)를 대신하지 못한다. 63%(바탕과 3:1)는 평소 테두리 때 「검은 테두리」로 보인다는 의견을 받은 값이라, hover 에서 그 선이 다시 튀지 않게 74%(흰 바탕과 2.31:1)로 내렸다. 링크 밑줄색(Link)·composer·채팅 인용 hover 도 이 값을 쓴다. 어두운 테마는 `neutral-400`(64.5%).",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "oklch(74% 0.008 260)",
     "resolved": "oklch(74% 0.008 260)"
    },
    "dark": {
     "raw": "{neutral-400}",
     "resolved": "oklch(64.5% 0.01 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "control-track",
   "group": "control",
   "usage": "조작 요소의 빈 바탕: 슬라이더·진행 막대의 비어 있는 트랙, 꺼진 스위치 바탕. `bg`·`surface` 위에서 1.5:1 안팎으로 보인다(어두운 테마에서 `surface-sunken`은 바탕과 거의 같아 쓰지 않는다).",
   "summary": "조작 요소의 빈 바탕(빈 트랙·꺼진 스위치·스켈레톤). 어두운 테마에서 `surface-sunken`은 바탕과 거의 같아 쓰지 않는다.",
   "themed": true,
   "values": {
    "light": {
     "raw": "{neutral-200}",
     "resolved": "oklch(92.5% 0.004 260)"
    },
    "dark": {
     "raw": "{neutral-700}",
     "resolved": "oklch(42% 0.012 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "control-knob",
   "group": "control",
   "usage": "스위치·슬라이더 손잡이. 두 테마 모두 흰색이라 켜진 `accent` 바탕과 빈 `control-track` 위에서 손잡이로 읽힌다.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "{neutral-0}",
     "resolved": "oklch(100% 0 0)"
    },
    "dark": {
     "raw": "{neutral-0}",
     "resolved": "oklch(100% 0 0)"
    }
   },
   "contrast": []
  },
  {
   "name": "control-border",
   "group": "control",
   "usage": "누르거나 입력하는 요소의 테두리: 입력 칸·선택 상자·OTP 칸·숫자 입력 칸·보조 단추·칩·토글·「+N」 더보기·파일 올리기 점선. 묶기만 하는 상자는 `border`·`border-subtle`이다. 일부러 옅은 회색(밝은 테마 `neutral-300` 86%, 어두운 테마 `neutral-600` 46%)이라 칸 경계는 바탕과 3:1(WCAG 1.4.11)이 되지 않는다 — 3:1 이 되는 진한 선(63%)은 단추·칸이 검은 테두리처럼 보여 다른 면과 따로 논다는 사용자 의견으로 내렸다. 칸이 어디 있는지는 이름표·안 글자·바탕(`surface`)이 함께 알린다. 평소 경계는 WCAG 1.4.11 을 채우지 않는다 — 사용자 결정에 따른 예외다. 마우스를 올리면 한 단계 진한 `border-hover`, 포커스는 `focus-ring` 윤곽(3:1 이상)이 보인다. 체크박스·라디오·스위치처럼 테두리만으로 모양이 보이는 표식은 `check-border`다.",
   "summary": "누르거나 입력하는 요소의 테두리. 묶는 상자는 `border`, 테두리가 곧 모양인 표식은 `check-border`다.",
   "themed": true,
   "values": {
    "light": {
     "raw": "{neutral-300}",
     "resolved": "oklch(86% 0.005 260)"
    },
    "dark": {
     "raw": "{neutral-600}",
     "resolved": "oklch(46% 0.012 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "check-border",
   "group": "accent",
   "usage": "체크박스·라디오·스위치 트랙·슬라이더 손잡이처럼 테두리가 곧 모양인 표식의 꺼진 윤곽. 입력 칸 틀과 달리 선이 없으면 표식이 보이지 않으므로 WCAG 1.4.11 에 맞춰 `bg`·`bg-side`·`surface`·`surface-raised`·`surface-sunken` 위 3:1 이상이다(밝은 테마 63%: `bg` 3.50, `bg-side` 3.17, `surface-sunken` 3.23. 어두운 테마 58%: `surface-raised` 3.30, `surface` 3.79, `bg` 4.53).",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "oklch(63% 0.01 260)",
     "resolved": "oklch(63% 0.01 260)"
    },
    "dark": {
     "raw": "oklch(58% 0.012 260)",
     "resolved": "oklch(58% 0.012 260)"
    }
   },
   "contrast": [
    {
     "on": "bg",
     "need": 3,
     "light": 3.5,
     "dark": 4.53
    },
    {
     "on": "surface",
     "need": 3,
     "light": 3.5,
     "dark": 3.79
    },
    {
     "on": "surface-raised",
     "need": 3,
     "light": 3.5,
     "dark": 3.3
    },
    {
     "on": "surface-sunken",
     "need": 3,
     "light": 3.11,
     "dark": 4.04
    },
    {
     "on": "bg-side",
     "need": 3,
     "light": 3.17,
     "dark": 4.04
    }
   ]
  },
  {
   "name": "control-selected",
   "group": "control",
   "usage": "세그먼트 컨트롤처럼 같은 틀 안에서 고른 칸의 바탕. 어두운 테마에서는 `surface`보다 두 단계 밝게 두어 틀(`surface-sunken`)과 구분된다.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "{neutral-0}",
     "resolved": "oklch(100% 0 0)"
    },
    "dark": {
     "raw": "{neutral-700}",
     "resolved": "oklch(42% 0.012 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "control-disabled",
   "group": "control",
   "usage": "꺼지거나 읽기 전용인 입력 칸의 바탕: 입력 칸·선택 상자·여러 개 고르기·태그 입력·숫자 입력·OTP 칸·기간 입력·메시지 입력. 보통 칸(`surface`)과 두 테마 모두 1.1:1 이상 갈린다(밝은 테마 1.12, 어두운 테마는 한 단계 깊은 `neutral-950`으로 1.20). 어두운 테마의 `surface-sunken`(22%)은 `surface`(24.5%)와 1.07:1 이라 꺼진 칸이 보통 칸과 같아 보여 따로 둔다. 칸 안 태그는 `surface` 바탕으로 띄운다.",
   "summary": "꺼지거나 읽기 전용인 입력 칸의 바탕. 보통 칸(`surface`)과 두 테마 모두 1.1:1 이상 갈린다.",
   "themed": true,
   "values": {
    "light": {
     "raw": "{neutral-100}",
     "resolved": "oklch(96% 0.003 260)"
    },
    "dark": {
     "raw": "{neutral-950}",
     "resolved": "oklch(16% 0.01 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "surface-skeleton",
   "group": "surface",
   "usage": "불러오는 동안의 자리 표시(Skeleton) 덩어리. 두 테마 모두 `border`와 같은 회색 단계다(밝은 `neutral-200`, 어두운 `neutral-750`). `bg`·`surface`·`surface-raised` 위에서 1.1:1 이상 보이되 내용보다 튀지 않는다(어두운 테마 `surface` 위 1.49, 대화상자·서랍의 `surface-raised` 위 1.30). 한 단계 낮은 `neutral-800`은 `surface-raised`와 같은 값이라 대화상자 안에서 사라지고, `control-track`(42%)은 `surface` 위 1.92:1 로 밝은 테마(1.25)보다 훨씬 튀어 쓰지 않는다.",
   "summary": "불러오는 동안의 자리 표시 덩어리. 바탕 위에서 보이되 내용보다 튀지 않는다. `control-track`은 어두운 테마에서 튀어 쓰지 않는다.",
   "themed": true,
   "values": {
    "light": {
     "raw": "{neutral-200}",
     "resolved": "oklch(92.5% 0.004 260)"
    },
    "dark": {
     "raw": "{neutral-750}",
     "resolved": "oklch(36% 0.013 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "text",
   "group": "text",
   "usage": "제목·본문 글자. `bg`·`bg-subtle`·`surface`·`surface-raised`·`surface-sunken`·`accent-soft` 위에서 읽는다.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "{neutral-900}",
     "resolved": "oklch(22% 0.012 260)"
    },
    "dark": {
     "raw": "{neutral-50}",
     "resolved": "oklch(98.6% 0.002 260)"
    }
   },
   "contrast": [
    {
     "on": "bg",
     "need": 4.5,
     "light": 17.31,
     "dark": 18.64
    },
    {
     "on": "bg-subtle",
     "need": 4.5,
     "light": 16.63,
     "dark": 16.63
    },
    {
     "on": "bg-side",
     "need": 4.5,
     "light": 15.69,
     "dark": 16.63
    },
    {
     "on": "bg-side-hover",
     "need": 4.5,
     "light": 14.3,
     "dark": 15.59
    },
    {
     "on": "surface",
     "need": 4.5,
     "light": 17.31,
     "dark": 15.59
    },
    {
     "on": "surface-raised",
     "need": 4.5,
     "light": 17.31,
     "dark": 13.56
    },
    {
     "on": "surface-sunken",
     "need": 4.5,
     "light": 15.41,
     "dark": 16.63
    },
    {
     "on": "surface-hover",
     "need": 4.5,
     "light": 15.41,
     "dark": 11.73
    },
    {
     "on": "accent-soft",
     "need": 4.5,
     "light": 15.41,
     "dark": 13.56
    }
   ]
  },
  {
   "name": "text-2",
   "group": "text",
   "usage": "보조 본문·설명 글자. 표 칸 글자는 `text`다. `bg`·`surface`·`surface-sunken` 위에서 4.5:1 이상.",
   "summary": "보조 본문·설명 글자. 표 칸 글자는 `text`다.",
   "themed": true,
   "values": {
    "light": {
     "raw": "{neutral-750}",
     "resolved": "oklch(36% 0.013 260)"
    },
    "dark": {
     "raw": "{neutral-300}",
     "resolved": "oklch(86% 0.005 260)"
    }
   },
   "contrast": [
    {
     "on": "bg",
     "need": 4.5,
     "light": 10.86,
     "dark": 12.68
    },
    {
     "on": "bg-subtle",
     "need": 4.5,
     "light": 10.43,
     "dark": 11.31
    },
    {
     "on": "bg-side",
     "need": 4.5,
     "light": 9.84,
     "dark": 11.31
    },
    {
     "on": "bg-side-hover",
     "need": 4.5,
     "light": 8.97,
     "dark": 10.6
    },
    {
     "on": "surface",
     "need": 4.5,
     "light": 10.86,
     "dark": 10.6
    },
    {
     "on": "surface-raised",
     "need": 4.5,
     "light": 10.86,
     "dark": 9.22
    },
    {
     "on": "surface-sunken",
     "need": 4.5,
     "light": 9.67,
     "dark": 11.31
    },
    {
     "on": "surface-hover",
     "need": 4.5,
     "light": 9.67,
     "dark": 7.98
    },
    {
     "on": "surface-sunken",
     "need": 4.5,
     "light": 9.67,
     "dark": 11.31
    }
   ]
  },
  {
   "name": "text-3",
   "group": "text",
   "usage": "메타 정보·자리표시 글자·표 머리. `bg`·`surface` 위에서 4.5:1 이상(`surface-sunken` 위에서도).",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "{neutral-500}",
     "resolved": "oklch(51% 0.01 260)"
    },
    "dark": {
     "raw": "oklch(72% 0.011 255)",
     "resolved": "oklch(72% 0.011 255)"
    }
   },
   "contrast": [
    {
     "on": "bg",
     "need": 4.5,
     "light": 5.75,
     "dark": 7.83
    },
    {
     "on": "bg-subtle",
     "need": 4.5,
     "light": 5.52,
     "dark": 6.98
    },
    {
     "on": "bg-side",
     "need": 4.5,
     "light": 5.21,
     "dark": 6.98
    },
    {
     "on": "bg-side-hover",
     "need": 4.5,
     "light": 4.75,
     "dark": 6.55
    },
    {
     "on": "surface",
     "need": 4.5,
     "light": 5.75,
     "dark": 6.55
    },
    {
     "on": "surface-raised",
     "need": 4.5,
     "light": 5.75,
     "dark": 5.69
    },
    {
     "on": "surface-sunken",
     "need": 4.5,
     "light": 5.12,
     "dark": 6.98
    },
    {
     "on": "surface-hover",
     "need": 4.5,
     "light": 5.12,
     "dark": 4.93
    }
   ]
  },
  {
   "name": "text-disabled",
   "group": "text",
   "usage": "꺼진 조작 요소의 글자. 대비 기준에서 빠지는 유일한 글자색이다(WCAG 1.4.3 예외).",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "{neutral-400}",
     "resolved": "oklch(64.5% 0.01 260)"
    },
    "dark": {
     "raw": "{neutral-600}",
     "resolved": "oklch(46% 0.012 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "text-on-accent",
   "group": "text",
   "usage": "`accent` 바탕(주 단추) 위의 글자와 아이콘. 선택 표시 위 체크 모양은 `check-mark`, 위험 단추 글자는 `text-on-danger`다.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "{neutral-0}",
     "resolved": "oklch(100% 0 0)"
    },
    "dark": {
     "raw": "{neutral-950}",
     "resolved": "oklch(16% 0.01 260)"
    }
   },
   "contrast": [
    {
     "on": "accent",
     "need": 4.5,
     "light": 17.31,
     "dark": 18.64
    },
    {
     "on": "accent-hover",
     "need": 4.5,
     "light": 14.11,
     "dark": 15.56
    },
    {
     "on": "accent-pressed",
     "need": 4.5,
     "light": 8.46,
     "dark": 12.68
    }
   ]
  },
  {
   "name": "accent",
   "group": "accent",
   "usage": "주 동작 색(기본 스타일: 검정). 주 단추 바탕·탭 밑줄·진행 막대. 화면 하나에 주 단추는 하나다. 체크박스·라디오·스위치·선택 카드 같은 선택 표시는 `check-fill`이 맡아, `consumer` 프리셋이 주 단추를 체리로 바꿔도 잉크로 남는다. 브랜드 체리는 `key`가 따로 맡는다.",
   "summary": "주 동작 색(기본 스타일: 검정). 화면 하나에 주 단추는 하나다.",
   "themed": true,
   "values": {
    "light": {
     "raw": "{neutral-900}",
     "resolved": "oklch(22% 0.012 260)"
    },
    "dark": {
     "raw": "{neutral-50}",
     "resolved": "oklch(98.6% 0.002 260)"
    }
   },
   "contrast": [
    {
     "on": "bg",
     "need": 3,
     "light": 17.31,
     "dark": 18.64
    },
    {
     "on": "bg-subtle",
     "need": 3,
     "light": 16.63,
     "dark": 16.63
    },
    {
     "on": "bg-side",
     "need": 3,
     "light": 15.69,
     "dark": 16.63
    },
    {
     "on": "surface",
     "need": 3,
     "light": 17.31,
     "dark": 15.59
    },
    {
     "on": "surface-raised",
     "need": 3,
     "light": 17.31,
     "dark": 13.56
    },
    {
     "on": "surface-sunken",
     "need": 3,
     "light": 15.41,
     "dark": 16.63
    }
   ]
  },
  {
   "name": "accent-hover",
   "group": "accent",
   "usage": "`accent` 바탕에 포인터가 올라갔을 때.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "{neutral-800}",
     "resolved": "oklch(29% 0.014 260)"
    },
    "dark": {
     "raw": "{neutral-200}",
     "resolved": "oklch(92.5% 0.004 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "accent-pressed",
   "group": "accent",
   "usage": "`accent` 바탕을 누르고 있는 동안.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "{neutral-700}",
     "resolved": "oklch(42% 0.012 260)"
    },
    "dark": {
     "raw": "{neutral-300}",
     "resolved": "oklch(86% 0.005 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "accent-soft",
   "group": "accent",
   "usage": "선택된 행·선택된 메뉴 항목·내 말풍선의 옅은 바탕(회색). 그 위 글자는 `text`·`accent-text`.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "{neutral-100}",
     "resolved": "oklch(96% 0.003 260)"
    },
    "dark": {
     "raw": "{neutral-800}",
     "resolved": "oklch(29% 0.014 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "accent-soft-hover",
   "group": "accent",
   "usage": "`accent-soft` 바탕에 포인터가 올라갔을 때.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "{neutral-200}",
     "resolved": "oklch(92.5% 0.004 260)"
    },
    "dark": {
     "raw": "{neutral-700}",
     "resolved": "oklch(42% 0.012 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "accent-text",
   "group": "accent",
   "usage": "링크·선택된 탭 글자·강조 숫자. 본문과 같은 잉크색이므로 링크는 밑줄로 구분한다. `bg`·`surface`·`accent-soft` 위에서 4.5:1 이상.",
   "summary": "링크·선택된 탭 글자·강조 숫자. 본문과 같은 잉크색이므로 링크는 밑줄로 구분한다.",
   "themed": true,
   "values": {
    "light": {
     "raw": "{neutral-900}",
     "resolved": "oklch(22% 0.012 260)"
    },
    "dark": {
     "raw": "{neutral-50}",
     "resolved": "oklch(98.6% 0.002 260)"
    }
   },
   "contrast": [
    {
     "on": "bg",
     "need": 4.5,
     "light": 17.31,
     "dark": 18.64
    },
    {
     "on": "surface",
     "need": 4.5,
     "light": 17.31,
     "dark": 15.59
    },
    {
     "on": "surface-raised",
     "need": 4.5,
     "light": 17.31,
     "dark": 13.56
    },
    {
     "on": "accent-soft",
     "need": 4.5,
     "light": 15.41,
     "dark": 13.56
    },
    {
     "on": "accent-soft",
     "need": 4.5,
     "light": 15.41,
     "dark": 13.56
    }
   ]
  },
  {
   "name": "check-fill",
   "group": "accent",
   "usage": "선택 표시의 바탕: 켜진 체크박스·라디오·스위치, 슬라이더 채움, 고른 선택 카드·썸네일 테두리. `accent`와 값이 같지만 프리셋이 바꾸지 않는다 — `consumer` 프리셋에서 주 단추가 체리가 되어도 선택 표시는 잉크로 남는다. `bg` 위 3:1 이상.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "{neutral-900}",
     "resolved": "oklch(22% 0.012 260)"
    },
    "dark": {
     "raw": "{neutral-50}",
     "resolved": "oklch(98.6% 0.002 260)"
    }
   },
   "contrast": [
    {
     "on": "bg",
     "need": 3,
     "light": 17.31,
     "dark": 18.64
    }
   ]
  },
  {
   "name": "check-mark",
   "group": "accent",
   "usage": "`check-fill` 위의 체크 모양과 라디오 점. `text-on-accent`를 따르지 않아 프리셋이 바꿔도 `check-fill`과 짝이 맞는다. `check-fill` 위 3:1 이상.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "{neutral-0}",
     "resolved": "oklch(100% 0 0)"
    },
    "dark": {
     "raw": "{neutral-950}",
     "resolved": "oklch(16% 0.01 260)"
    }
   },
   "contrast": [
    {
     "on": "check-fill",
     "need": 3,
     "light": 17.31,
     "dark": 18.64
    }
   ]
  },
  {
   "name": "focus-ring",
   "group": "accent",
   "usage": "키보드 포커스 윤곽선 2px, 오프셋 2px. 주 동작 색과 같은 잉크로, 모든 바탕 위에서 3:1 이상.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "{neutral-900}",
     "resolved": "oklch(22% 0.012 260)"
    },
    "dark": {
     "raw": "{neutral-50}",
     "resolved": "oklch(98.6% 0.002 260)"
    }
   },
   "contrast": [
    {
     "on": "bg",
     "need": 3,
     "light": 17.31,
     "dark": 18.64
    },
    {
     "on": "bg-subtle",
     "need": 3,
     "light": 16.63,
     "dark": 16.63
    },
    {
     "on": "bg-side",
     "need": 3,
     "light": 15.69,
     "dark": 16.63
    },
    {
     "on": "bg-side-hover",
     "need": 3,
     "light": 14.3,
     "dark": 15.59
    },
    {
     "on": "surface",
     "need": 3,
     "light": 17.31,
     "dark": 15.59
    },
    {
     "on": "surface-raised",
     "need": 3,
     "light": 17.31,
     "dark": 13.56
    },
    {
     "on": "surface-sunken",
     "need": 3,
     "light": 15.41,
     "dark": 16.63
    },
    {
     "on": "surface-hover",
     "need": 3,
     "light": 15.41,
     "dark": 11.73
    }
   ]
  },
  {
   "name": "key",
   "group": "key",
   "usage": "브랜드 키 컬러(체리 캔디). 시선이 가야 할 강조 포인트에 쓴다: 진행 막대·선택된 탭 밑줄·지금 있는 곳의 아이콘·개수 배지·차트에서 지금(강조) 계열·새 소식 점. 넓은 면·제목·본문 글자·주 단추에는 쓰지 않는다. `bg`·`surface`·`surface-sunken`·`accent-soft` 위 3:1 이상.",
   "summary": "브랜드 키 컬러(체리 캔디). 넓은 면·제목·본문 글자·주 단추에는 쓰지 않는다.",
   "themed": true,
   "values": {
    "light": {
     "raw": "{brand-400}",
     "resolved": "oklch(64.0% 0.199 1)"
    },
    "dark": {
     "raw": "{brand-400}",
     "resolved": "oklch(64.0% 0.199 1)"
    }
   },
   "contrast": [
    {
     "on": "bg",
     "need": 3,
     "light": 3.73,
     "dark": 5.2
    },
    {
     "on": "surface",
     "need": 3,
     "light": 3.73,
     "dark": 4.35
    },
    {
     "on": "surface-raised",
     "need": 3,
     "light": 3.73,
     "dark": 3.78
    },
    {
     "on": "surface-sunken",
     "need": 3,
     "light": 3.32,
     "dark": 4.64
    },
    {
     "on": "accent-soft",
     "need": 3,
     "light": 3.32,
     "dark": 3.78
    }
   ]
  },
  {
   "name": "key-solid",
   "group": "key",
   "usage": "키 단추(`ui-btn--key`)의 바탕. 상세 화면에 하나뿐인 결정적 동작(결제하기·가입하기)에만 쓴다. 목록·설정·폼 등 일반 화면의 주 단추는 `accent`(검정)다. 그 위 글자는 `text-on-key`.",
   "summary": "키 단추(`ui-btn--key`)의 바탕. 상세 화면에 하나뿐인 결정적 동작에만 쓴다.",
   "themed": true,
   "values": {
    "light": {
     "raw": "{brand-500}",
     "resolved": "oklch(59.0% 0.211 1)"
    },
    "dark": {
     "raw": "{brand-500}",
     "resolved": "oklch(59.0% 0.211 1)"
    }
   },
   "contrast": []
  },
  {
   "name": "key-solid-hover",
   "group": "key",
   "usage": "`key-solid` 바탕에 포인터가 올라갔을 때.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "{brand-600}",
     "resolved": "oklch(51.0% 0.189 1)"
    },
    "dark": {
     "raw": "{brand-600}",
     "resolved": "oklch(51.0% 0.189 1)"
    }
   },
   "contrast": []
  },
  {
   "name": "key-solid-pressed",
   "group": "key",
   "usage": "`key-solid` 바탕을 누르고 있는 동안. hover(`brand-600`)보다 한 단계 어둡다. 그 위 글자는 `text-on-key`.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "{brand-700}",
     "resolved": "oklch(44.0% 0.165 1)"
    },
    "dark": {
     "raw": "{brand-700}",
     "resolved": "oklch(44.0% 0.165 1)"
    }
   },
   "contrast": []
  },
  {
   "name": "text-on-key",
   "group": "text",
   "usage": "`key-solid` 바탕 위의 글자와 아이콘. 4.5:1 이상.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "{neutral-0}",
     "resolved": "oklch(100% 0 0)"
    },
    "dark": {
     "raw": "{neutral-0}",
     "resolved": "oklch(100% 0 0)"
    }
   },
   "contrast": [
    {
     "on": "key-solid",
     "need": 4.5,
     "light": 4.61,
     "dark": 4.61
    },
    {
     "on": "key-solid-hover",
     "need": 4.5,
     "light": 6.4,
     "dark": 6.4
    },
    {
     "on": "key-solid-pressed",
     "need": 4.5,
     "light": 8.52,
     "dark": 8.52
    }
   ]
  },
  {
   "name": "key-text",
   "group": "key",
   "usage": "키 컬러 글자. 할인율·혜택 숫자처럼 한 화면에 한두 군데 있는 짧은 강조에만. `bg`·`surface` 위에서 4.5:1 이상.",
   "summary": "키 컬러 글자. 한 화면에 한두 군데 있는 짧은 강조에만.",
   "themed": true,
   "values": {
    "light": {
     "raw": "{brand-600}",
     "resolved": "oklch(51.0% 0.189 1)"
    },
    "dark": {
     "raw": "{brand-300}",
     "resolved": "oklch(77.0% 0.135 1)"
    }
   },
   "contrast": [
    {
     "on": "bg",
     "need": 4.5,
     "light": 6.4,
     "dark": 8.8
    },
    {
     "on": "surface",
     "need": 4.5,
     "light": 6.4,
     "dark": 7.36
    }
   ]
  },
  {
   "name": "focus-ring-danger",
   "group": "accent",
   "usage": "오류 문맥(`aria-invalid=\"true\"` 칸, 그 칸을 바로 담은 틀, 오류 알림 상자) 안의 포커스 윤곽선. 빨간 테두리 밖에 파란 링이 겹치지 않게 `focus-ring` 대신 쓴다.",
   "summary": "오류 문맥 안의 포커스 윤곽선. 빨간 테두리 밖에 파란 링이 겹치지 않게 `focus-ring` 대신 쓴다.",
   "themed": true,
   "values": {
    "light": {
     "raw": "{danger}",
     "resolved": "oklch(56% 0.205 33)"
    },
    "dark": {
     "raw": "{danger}",
     "resolved": "oklch(70% 0.17 33)"
    }
   },
   "contrast": []
  },
  {
   "name": "success",
   "group": "status",
   "usage": "상태 success(성공·완료·정상)의 진한 색. 아이콘·점·막대·테두리에 쓰고 `surface` 위 3:1 이상이다.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "oklch(57% 0.15 155)",
     "resolved": "oklch(57% 0.15 155)"
    },
    "dark": {
     "raw": "oklch(74% 0.16 155)",
     "resolved": "oklch(74% 0.16 155)"
    }
   },
   "contrast": [
    {
     "on": "surface",
     "need": 3,
     "light": 4.12,
     "dark": 7.51
    }
   ]
  },
  {
   "name": "success-soft",
   "group": "status",
   "usage": "상태 success의 옅은 바탕(배지·알림 상자). 그 위 글자는 `success-text`와 `text`.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "oklch(96% 0.04 155)",
     "resolved": "oklch(96% 0.04 155)"
    },
    "dark": {
     "raw": "oklch(28% 0.05 155)",
     "resolved": "oklch(28% 0.05 155)"
    }
   },
   "contrast": []
  },
  {
   "name": "success-text",
   "group": "status",
   "usage": "상태 success의 글자. `success-soft`·`surface`·`bg` 위에서 4.5:1 이상.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "oklch(45% 0.12 155)",
     "resolved": "oklch(45% 0.12 155)"
    },
    "dark": {
     "raw": "oklch(85% 0.12 155)",
     "resolved": "oklch(85% 0.12 155)"
    }
   },
   "contrast": [
    {
     "on": "success-soft",
     "need": 4.5,
     "light": 6.27,
     "dark": 9.48
    },
    {
     "on": "surface",
     "need": 4.5,
     "light": 6.95,
     "dark": 10.74
    },
    {
     "on": "bg",
     "need": 4.5,
     "light": 6.95,
     "dark": 12.85
    }
   ]
  },
  {
   "name": "warning",
   "group": "status",
   "usage": "상태 warning(주의·기다림·검토 필요)의 진한 색. 아이콘·점·막대·테두리에 쓰고 `surface` 위 3:1 이상이다.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "oklch(68% 0.16 62)",
     "resolved": "oklch(68% 0.16 62)"
    },
    "dark": {
     "raw": "oklch(80% 0.15 72)",
     "resolved": "oklch(80% 0.15 72)"
    }
   },
   "contrast": [
    {
     "on": "surface",
     "need": 3,
     "light": 3.0,
     "dark": 8.48
    }
   ]
  },
  {
   "name": "warning-soft",
   "group": "status",
   "usage": "상태 warning의 옅은 바탕(배지·알림 상자). 그 위 글자는 `warning-text`와 `text`.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "oklch(96.5% 0.045 80)",
     "resolved": "oklch(96.5% 0.045 80)"
    },
    "dark": {
     "raw": "oklch(29% 0.055 70)",
     "resolved": "oklch(29% 0.055 70)"
    }
   },
   "contrast": []
  },
  {
   "name": "warning-text",
   "group": "status",
   "usage": "상태 warning의 글자. `warning-soft`·`surface`·`bg` 위에서 4.5:1 이상.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "oklch(50% 0.13 55)",
     "resolved": "oklch(50% 0.13 55)"
    },
    "dark": {
     "raw": "oklch(87% 0.11 78)",
     "resolved": "oklch(87% 0.11 78)"
    }
   },
   "contrast": [
    {
     "on": "warning-soft",
     "need": 4.5,
     "light": 5.6,
     "dark": 9.52
    },
    {
     "on": "surface",
     "need": 4.5,
     "light": 6.27,
     "dark": 10.84
    },
    {
     "on": "bg",
     "need": 4.5,
     "light": 6.27,
     "dark": 12.97
    }
   ]
  },
  {
   "name": "danger",
   "group": "status",
   "usage": "상태 danger(막힘·실패·되돌릴 수 없는 동작)의 진한 색. 아이콘·점·막대·테두리에 쓰고 `surface` 위 3:1 이상이다. `danger`는 위험 단추의 바탕도 되며 그 위 글자는 `text-on-danger`, hover·누름은 `danger-hover`·`danger-pressed`.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "oklch(56% 0.205 33)",
     "resolved": "oklch(56% 0.205 33)"
    },
    "dark": {
     "raw": "oklch(70% 0.17 33)",
     "resolved": "oklch(70% 0.17 33)"
    }
   },
   "contrast": [
    {
     "on": "surface",
     "need": 3,
     "light": 5.14,
     "dark": 5.66
    }
   ]
  },
  {
   "name": "danger-hover",
   "group": "status",
   "usage": "위험 단추(`danger` 바탕)에 포인터가 올라갔을 때. `accent` 짝과 같이 밝은 테마는 한 단계 어둡게, 어두운 테마도 한 단계 어둡게 둔다. `text-on-danger`와 밝은 테마 6.34, 어두운 테마 5.79.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "oklch(51% 0.2 33)",
     "resolved": "oklch(51% 0.2 33)"
    },
    "dark": {
     "raw": "oklch(66% 0.17 33)",
     "resolved": "oklch(66% 0.17 33)"
    }
   },
   "contrast": []
  },
  {
   "name": "danger-pressed",
   "group": "status",
   "usage": "위험 단추를 누르고 있는 동안. `danger-hover`보다 한 단계 더 어둡다. `text-on-danger`와 밝은 테마 7.82, 어두운 테마 4.95.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "oklch(46% 0.19 33)",
     "resolved": "oklch(46% 0.19 33)"
    },
    "dark": {
     "raw": "oklch(62% 0.165 33)",
     "resolved": "oklch(62% 0.165 33)"
    }
   },
   "contrast": []
  },
  {
   "name": "text-on-danger",
   "group": "text",
   "usage": "`danger`·`danger-hover`·`danger-pressed` 바탕(위험 단추) 위의 글자와 아이콘. 4.5:1 이상.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "{neutral-0}",
     "resolved": "oklch(100% 0 0)"
    },
    "dark": {
     "raw": "{neutral-950}",
     "resolved": "oklch(16% 0.01 260)"
    }
   },
   "contrast": [
    {
     "on": "danger",
     "need": 4.5,
     "light": 5.14,
     "dark": 6.77
    },
    {
     "on": "danger-hover",
     "need": 4.5,
     "light": 6.34,
     "dark": 5.79
    },
    {
     "on": "danger-pressed",
     "need": 4.5,
     "light": 7.82,
     "dark": 4.95
    }
   ]
  },
  {
   "name": "danger-soft",
   "group": "status",
   "usage": "상태 danger의 옅은 바탕(배지·알림 상자). 그 위 글자는 `danger-text`와 `text`.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "oklch(96% 0.025 33)",
     "resolved": "oklch(96% 0.025 33)"
    },
    "dark": {
     "raw": "oklch(28% 0.07 30)",
     "resolved": "oklch(28% 0.07 30)"
    }
   },
   "contrast": []
  },
  {
   "name": "danger-text",
   "group": "status",
   "usage": "상태 danger의 글자. `danger-soft`·`surface`·`bg` 위에서 4.5:1 이상.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "oklch(50% 0.19 32)",
     "resolved": "oklch(50% 0.19 32)"
    },
    "dark": {
     "raw": "oklch(84% 0.1 33)",
     "resolved": "oklch(84% 0.1 33)"
    }
   },
   "contrast": [
    {
     "on": "danger-soft",
     "need": 4.5,
     "light": 5.8,
     "dark": 8.69
    },
    {
     "on": "surface",
     "need": 4.5,
     "light": 6.6,
     "dark": 9.42
    },
    {
     "on": "bg",
     "need": 4.5,
     "light": 6.6,
     "dark": 11.27
    }
   ]
  },
  {
   "name": "info",
   "group": "status",
   "usage": "상태 info(진행 중·안내·새 소식)의 진한 색. 아이콘·점·막대·테두리에 쓰고 `surface` 위 3:1 이상이다.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "oklch(57% 0.19 272)",
     "resolved": "oklch(57% 0.19 272)"
    },
    "dark": {
     "raw": "oklch(72% 0.14 272)",
     "resolved": "oklch(72% 0.14 272)"
    }
   },
   "contrast": [
    {
     "on": "surface",
     "need": 3,
     "light": 4.69,
     "dark": 6.4
    }
   ]
  },
  {
   "name": "success-fill",
   "group": "status",
   "usage": "상태 success(끝났다)를 넓게 칠하는 채움 색. 누적 막대(`StatusBar`)의 칸·범례 견본처럼 면적이 있는 표식에 쓴다. 점·아이콘용 진한 색보다 채도를 낮춰 여러 칸이 이어져도 화면이 시끄럽지 않다. `surface` 위 3:1 이상이다.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "oklch(64% 0.08 165)",
     "resolved": "oklch(64% 0.08 165)"
    },
    "dark": {
     "raw": "oklch(66% 0.09 160)",
     "resolved": "oklch(66% 0.09 160)"
    }
   },
   "contrast": [
    {
     "on": "surface",
     "need": 3,
     "light": 3.24,
     "dark": 5.44
    },
    {
     "on": "bg",
     "need": 3,
     "light": 3.24,
     "dark": 6.51
    }
   ]
  },
  {
   "name": "info-fill",
   "group": "status",
   "usage": "상태 info(진행 중이다)를 넓게 칠하는 채움 색. 누적 막대(`StatusBar`)의 칸·범례 견본처럼 면적이 있는 표식에 쓴다. 점·아이콘용 진한 색보다 채도를 낮춰 여러 칸이 이어져도 화면이 시끄럽지 않다. `surface` 위 3:1 이상이다.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "oklch(64% 0.075 250)",
     "resolved": "oklch(64% 0.075 250)"
    },
    "dark": {
     "raw": "oklch(66% 0.085 250)",
     "resolved": "oklch(66% 0.085 250)"
    }
   },
   "contrast": [
    {
     "on": "surface",
     "need": 3,
     "light": 3.35,
     "dark": 5.24
    },
    {
     "on": "bg",
     "need": 3,
     "light": 3.35,
     "dark": 6.27
    }
   ]
  },
  {
   "name": "warning-fill",
   "group": "status",
   "usage": "상태 warning(답·확인을 기다린다)를 넓게 칠하는 채움 색. 누적 막대(`StatusBar`)의 칸·범례 견본처럼 면적이 있는 표식에 쓴다. 점·아이콘용 진한 색보다 채도를 낮춰 여러 칸이 이어져도 화면이 시끄럽지 않다. `surface` 위 3:1 이상이다.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "oklch(66% 0.12 66)",
     "resolved": "oklch(66% 0.12 66)"
    },
    "dark": {
     "raw": "oklch(74% 0.11 70)",
     "resolved": "oklch(74% 0.11 70)"
    }
   },
   "contrast": [
    {
     "on": "surface",
     "need": 3,
     "light": 3.2,
     "dark": 6.91
    },
    {
     "on": "bg",
     "need": 3,
     "light": 3.2,
     "dark": 8.26
    }
   ]
  },
  {
   "name": "danger-fill",
   "group": "status",
   "usage": "상태 danger(막혔다)를 넓게 칠하는 채움 색. 누적 막대(`StatusBar`)의 칸·범례 견본처럼 면적이 있는 표식에 쓴다. 점·아이콘용 진한 색보다 채도를 낮춰 여러 칸이 이어져도 화면이 시끄럽지 않다. `surface` 위 3:1 이상이다.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "oklch(61% 0.14 33)",
     "resolved": "oklch(61% 0.14 33)"
    },
    "dark": {
     "raw": "oklch(64% 0.13 33)",
     "resolved": "oklch(64% 0.13 33)"
    }
   },
   "contrast": [
    {
     "on": "surface",
     "need": 3,
     "light": 4.03,
     "dark": 4.56
    },
    {
     "on": "bg",
     "need": 3,
     "light": 4.03,
     "dark": 5.46
    }
   ]
  },
  {
   "name": "info-soft",
   "group": "status",
   "usage": "상태 info의 옅은 바탕(배지·알림 상자). 그 위 글자는 `info-text`와 `text`.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "oklch(96% 0.025 272)",
     "resolved": "oklch(96% 0.025 272)"
    },
    "dark": {
     "raw": "oklch(28% 0.06 272)",
     "resolved": "oklch(28% 0.06 272)"
    }
   },
   "contrast": []
  },
  {
   "name": "info-text",
   "group": "status",
   "usage": "상태 info의 글자. `info-soft`·`surface`·`bg` 위에서 4.5:1 이상.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "oklch(48% 0.2 272)",
     "resolved": "oklch(48% 0.2 272)"
    },
    "dark": {
     "raw": "oklch(85% 0.08 272)",
     "resolved": "oklch(85% 0.08 272)"
    }
   },
   "contrast": [
    {
     "on": "info-soft",
     "need": 4.5,
     "light": 6.19,
     "dark": 9.21
    },
    {
     "on": "surface",
     "need": 4.5,
     "light": 6.99,
     "dark": 10.15
    },
    {
     "on": "bg",
     "need": 4.5,
     "light": 6.99,
     "dark": 12.14
    }
   ]
  },
  {
   "name": "overlay",
   "group": "overlay",
   "usage": "대화상자·서랍 뒤를 덮는 막.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "oklch(20% 0.01 260 / 0.22)",
     "resolved": "oklch(20% 0.01 260 / 0.22)"
    },
    "dark": {
     "raw": "oklch(5% 0 0 / 0.64)",
     "resolved": "oklch(5% 0 0 / 0.64)"
    }
   },
   "contrast": []
  },
  {
   "name": "tooltip-bg",
   "group": "overlay",
   "usage": "툴팁 바탕. 테마와 반대로 뒤집힌다. 그 위 글자는 `tooltip-text`.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "{neutral-950}",
     "resolved": "oklch(16% 0.01 260)"
    },
    "dark": {
     "raw": "{neutral-50}",
     "resolved": "oklch(98.6% 0.002 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "tooltip-text",
   "group": "overlay",
   "usage": "`tooltip-bg` 위의 글자.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "{neutral-50}",
     "resolved": "oklch(98.6% 0.002 260)"
    },
    "dark": {
     "raw": "{neutral-950}",
     "resolved": "oklch(16% 0.01 260)"
    }
   },
   "contrast": [
    {
     "on": "tooltip-bg",
     "need": 4.5,
     "light": 18.64,
     "dark": 18.64
    }
   ]
  },
  {
   "name": "data-1",
   "group": "data",
   "usage": "차트 계열 1번(파랑). 계열은 이 순서대로 고정해 쓰고 돌려 쓰지 않는다 — 9번째부터는 「기타」(`data-other`)로 묶거나 나눠 그린다. 상태를 뜻하지 않으며 글자색으로 쓰지 않는다. dataviz 스킬의 검증된 기본 팔레트(밝음·어두움 각각 Armatura 바탕에서 validate_palette 통과).",
   "summary": "차트 계열 1번(파랑). 순서를 고정해 쓰고, 상태를 뜻하거나 글자색으로 쓰지 않는다.",
   "themed": true,
   "values": {
    "light": {
     "raw": "#2a78d6",
     "resolved": "#2a78d6"
    },
    "dark": {
     "raw": "#3987e5",
     "resolved": "#3987e5"
    }
   },
   "contrast": []
  },
  {
   "name": "data-2",
   "group": "data",
   "usage": "차트 계열 2번(주황). 계열은 이 순서대로 고정해 쓰고 돌려 쓰지 않는다 — 9번째부터는 「기타」(`data-other`)로 묶거나 나눠 그린다. 상태를 뜻하지 않으며 글자색으로 쓰지 않는다. dataviz 스킬의 검증된 기본 팔레트(밝음·어두움 각각 Armatura 바탕에서 validate_palette 통과).",
   "summary": "차트 계열 2번(주황). 순서를 고정해 쓰고, 상태를 뜻하거나 글자색으로 쓰지 않는다.",
   "themed": true,
   "values": {
    "light": {
     "raw": "#eb6834",
     "resolved": "#eb6834"
    },
    "dark": {
     "raw": "#d95926",
     "resolved": "#d95926"
    }
   },
   "contrast": []
  },
  {
   "name": "data-3",
   "group": "data",
   "usage": "차트 계열 3번(청록). 계열은 이 순서대로 고정해 쓰고 돌려 쓰지 않는다 — 9번째부터는 「기타」(`data-other`)로 묶거나 나눠 그린다. 상태를 뜻하지 않으며 글자색으로 쓰지 않는다. dataviz 스킬의 검증된 기본 팔레트(밝음·어두움 각각 Armatura 바탕에서 validate_palette 통과). 밝은 테마에서 흰 바탕 위 3:1 미만이라 직접 라벨이나 표 보기를 함께 둔다.",
   "summary": "차트 계열 3번(청록). 순서를 고정해 쓰고, 상태를 뜻하거나 글자색으로 쓰지 않는다.",
   "themed": true,
   "values": {
    "light": {
     "raw": "#1baf7a",
     "resolved": "#1baf7a"
    },
    "dark": {
     "raw": "#199e70",
     "resolved": "#199e70"
    }
   },
   "contrast": []
  },
  {
   "name": "data-4",
   "group": "data",
   "usage": "차트 계열 4번(노랑). 계열은 이 순서대로 고정해 쓰고 돌려 쓰지 않는다 — 9번째부터는 「기타」(`data-other`)로 묶거나 나눠 그린다. 상태를 뜻하지 않으며 글자색으로 쓰지 않는다. dataviz 스킬의 검증된 기본 팔레트(밝음·어두움 각각 Armatura 바탕에서 validate_palette 통과). 밝은 테마에서 흰 바탕 위 3:1 미만이라 직접 라벨이나 표 보기를 함께 둔다.",
   "summary": "차트 계열 4번(노랑). 순서를 고정해 쓰고, 상태를 뜻하거나 글자색으로 쓰지 않는다.",
   "themed": true,
   "values": {
    "light": {
     "raw": "#eda100",
     "resolved": "#eda100"
    },
    "dark": {
     "raw": "#c98500",
     "resolved": "#c98500"
    }
   },
   "contrast": []
  },
  {
   "name": "data-5",
   "group": "data",
   "usage": "차트 계열 5번(자홍). 계열은 이 순서대로 고정해 쓰고 돌려 쓰지 않는다 — 9번째부터는 「기타」(`data-other`)로 묶거나 나눠 그린다. 상태를 뜻하지 않으며 글자색으로 쓰지 않는다. dataviz 스킬의 검증된 기본 팔레트(밝음·어두움 각각 Armatura 바탕에서 validate_palette 통과). 밝은 테마에서 흰 바탕 위 3:1 미만이라 직접 라벨이나 표 보기를 함께 둔다.",
   "summary": "차트 계열 5번(자홍). 순서를 고정해 쓰고, 상태를 뜻하거나 글자색으로 쓰지 않는다.",
   "themed": true,
   "values": {
    "light": {
     "raw": "#e87ba4",
     "resolved": "#e87ba4"
    },
    "dark": {
     "raw": "#d55181",
     "resolved": "#d55181"
    }
   },
   "contrast": []
  },
  {
   "name": "data-6",
   "group": "data",
   "usage": "차트 계열 6번(초록). 계열은 이 순서대로 고정해 쓰고 돌려 쓰지 않는다 — 9번째부터는 「기타」(`data-other`)로 묶거나 나눠 그린다. 상태를 뜻하지 않으며 글자색으로 쓰지 않는다. dataviz 스킬의 검증된 기본 팔레트(밝음·어두움 각각 Armatura 바탕에서 validate_palette 통과).",
   "summary": "차트 계열 6번(초록). 순서를 고정해 쓰고, 상태를 뜻하거나 글자색으로 쓰지 않는다.",
   "themed": true,
   "values": {
    "light": {
     "raw": "#008300",
     "resolved": "#008300"
    },
    "dark": {
     "raw": "#008300",
     "resolved": "#008300"
    }
   },
   "contrast": []
  },
  {
   "name": "data-7",
   "group": "data",
   "usage": "차트 계열 7번(보라). 계열은 이 순서대로 고정해 쓰고 돌려 쓰지 않는다 — 9번째부터는 「기타」(`data-other`)로 묶거나 나눠 그린다. 상태를 뜻하지 않으며 글자색으로 쓰지 않는다. dataviz 스킬의 검증된 기본 팔레트(밝음·어두움 각각 Armatura 바탕에서 validate_palette 통과).",
   "summary": "차트 계열 7번(보라). 순서를 고정해 쓰고, 상태를 뜻하거나 글자색으로 쓰지 않는다.",
   "themed": true,
   "values": {
    "light": {
     "raw": "#6250d6",
     "resolved": "#6250d6"
    },
    "dark": {
     "raw": "#9085e9",
     "resolved": "#9085e9"
    }
   },
   "contrast": []
  },
  {
   "name": "data-8",
   "group": "data",
   "usage": "차트 계열 8번(빨강). 계열은 이 순서대로 고정해 쓰고 돌려 쓰지 않는다 — 9번째부터는 「기타」(`data-other`)로 묶거나 나눠 그린다. 상태를 뜻하지 않으며 글자색으로 쓰지 않는다. dataviz 스킬의 검증된 기본 팔레트(밝음·어두움 각각 Armatura 바탕에서 validate_palette 통과).",
   "summary": "차트 계열 8번(빨강). 순서를 고정해 쓰고, 상태를 뜻하거나 글자색으로 쓰지 않는다.",
   "themed": true,
   "values": {
    "light": {
     "raw": "#e34948",
     "resolved": "#e34948"
    },
    "dark": {
     "raw": "#e66767",
     "resolved": "#e66767"
    }
   },
   "contrast": []
  },
  {
   "name": "data-other",
   "group": "data",
   "usage": "차트의 「기타」 묶음. 계열 색이 아니라 회색이다 — 계열 순서에 넣지 않는다.",
   "summary": "차트의 「기타」 묶음. 계열 순서에 넣지 않는다.",
   "themed": true,
   "values": {
    "light": {
     "raw": "#8a8d93",
     "resolved": "#8a8d93"
    },
    "dark": {
     "raw": "#6b6f76",
     "resolved": "#6b6f76"
    }
   },
   "contrast": []
  },
  {
   "name": "data-seq-1",
   "group": "data",
   "usage": "순서형(크기) 색 1단계 — 한 색상(파랑) 안에서 옅은 것→진한 것. 히트맵·단계 막대처럼 값의 크기를 칠할 때. dataviz 스킬의 검증된 기본 팔레트(밝음·어두움 각각 Armatura 바탕에서 validate_palette 통과).",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "#86b6ef",
     "resolved": "#86b6ef"
    },
    "dark": {
     "raw": "#86b6ef",
     "resolved": "#86b6ef"
    }
   },
   "contrast": []
  },
  {
   "name": "data-seq-2",
   "group": "data",
   "usage": "순서형(크기) 색 2단계 — 한 색상(파랑) 안에서 옅은 것→진한 것. 히트맵·단계 막대처럼 값의 크기를 칠할 때. dataviz 스킬의 검증된 기본 팔레트(밝음·어두움 각각 Armatura 바탕에서 validate_palette 통과).",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "#5598e7",
     "resolved": "#5598e7"
    },
    "dark": {
     "raw": "#6da7ec",
     "resolved": "#6da7ec"
    }
   },
   "contrast": []
  },
  {
   "name": "data-seq-3",
   "group": "data",
   "usage": "순서형(크기) 색 3단계 — 한 색상(파랑) 안에서 옅은 것→진한 것. 히트맵·단계 막대처럼 값의 크기를 칠할 때. dataviz 스킬의 검증된 기본 팔레트(밝음·어두움 각각 Armatura 바탕에서 validate_palette 통과).",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "#2a78d6",
     "resolved": "#2a78d6"
    },
    "dark": {
     "raw": "#3987e5",
     "resolved": "#3987e5"
    }
   },
   "contrast": []
  },
  {
   "name": "data-seq-4",
   "group": "data",
   "usage": "순서형(크기) 색 4단계 — 한 색상(파랑) 안에서 옅은 것→진한 것. 히트맵·단계 막대처럼 값의 크기를 칠할 때. dataviz 스킬의 검증된 기본 팔레트(밝음·어두움 각각 Armatura 바탕에서 validate_palette 통과).",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "#1c5cab",
     "resolved": "#1c5cab"
    },
    "dark": {
     "raw": "#256abf",
     "resolved": "#256abf"
    }
   },
   "contrast": []
  },
  {
   "name": "data-seq-5",
   "group": "data",
   "usage": "순서형(크기) 색 5단계 — 한 색상(파랑) 안에서 옅은 것→진한 것. 히트맵·단계 막대처럼 값의 크기를 칠할 때. dataviz 스킬의 검증된 기본 팔레트(밝음·어두움 각각 Armatura 바탕에서 validate_palette 통과).",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "#104281",
     "resolved": "#104281"
    },
    "dark": {
     "raw": "#184f95",
     "resolved": "#184f95"
    }
   },
   "contrast": []
  },
  {
   "name": "data-div-neg",
   "group": "data",
   "usage": "발산형(양·음) 차트의 음의 극(주황). 가운데는 `data-div-mid`.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "#eb6834",
     "resolved": "#eb6834"
    },
    "dark": {
     "raw": "#d95926",
     "resolved": "#d95926"
    }
   },
   "contrast": []
  },
  {
   "name": "data-div-mid",
   "group": "data",
   "usage": "발산형 차트의 가운데(0) 회색. 가운데에 색상을 두지 않는다.",
   "summary": "발산형 차트의 가운데(0) 회색. 가운데에 색상을 두지 않는다.",
   "themed": true,
   "values": {
    "light": {
     "raw": "#f0efec",
     "resolved": "#f0efec"
    },
    "dark": {
     "raw": "#383835",
     "resolved": "#383835"
    }
   },
   "contrast": []
  },
  {
   "name": "data-div-pos",
   "group": "data",
   "usage": "발산형 차트의 양의 극(파랑).",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "#2a78d6",
     "resolved": "#2a78d6"
    },
    "dark": {
     "raw": "#3987e5",
     "resolved": "#3987e5"
    }
   },
   "contrast": []
  },
  {
   "name": "code-bg",
   "group": "code",
   "usage": "코드 블록 바탕. 그 위 글자는 `code-*` 전부.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "{surface-sunken}",
     "resolved": "oklch(96% 0.003 260)"
    },
    "dark": {
     "raw": "{neutral-900}",
     "resolved": "oklch(22% 0.012 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "code-text",
   "group": "code",
   "usage": "코드의 기본 글자(변수·괄호). `code-bg` 위 4.5:1 이상.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "{text}",
     "resolved": "oklch(22% 0.012 260)"
    },
    "dark": {
     "raw": "{neutral-50}",
     "resolved": "oklch(98.6% 0.002 260)"
    }
   },
   "contrast": [
    {
     "on": "code-bg",
     "need": 4.5,
     "light": 15.41,
     "dark": 16.63
    },
    {
     "on": "code-line-highlight",
     "need": 4.5,
     "light": 14.92,
     "dark": 13.12
    },
    {
     "on": "code-added-bg",
     "need": 4.5,
     "light": 15.17,
     "dark": 12.83
    },
    {
     "on": "code-removed-bg",
     "need": 4.5,
     "light": 14.71,
     "dark": 13.42
    }
   ]
  },
  {
   "name": "code-comment",
   "group": "code",
   "usage": "주석. `code-bg` 위 4.5:1 이상.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "oklch(50% 0.01 260)",
     "resolved": "oklch(50% 0.01 260)"
    },
    "dark": {
     "raw": "oklch(70% 0.012 260)",
     "resolved": "oklch(70% 0.012 260)"
    }
   },
   "contrast": [
    {
     "on": "code-bg",
     "need": 4.5,
     "light": 5.34,
     "dark": 6.48
    },
    {
     "on": "code-line-highlight",
     "need": 4.5,
     "light": 5.17,
     "dark": 5.12
    },
    {
     "on": "code-added-bg",
     "need": 4.5,
     "light": 5.26,
     "dark": 5.0
    },
    {
     "on": "code-removed-bg",
     "need": 4.5,
     "light": 5.1,
     "dark": 5.23
    }
   ]
  },
  {
   "name": "code-keyword",
   "group": "code",
   "usage": "예약어(if·return·const). 보라.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "oklch(48% 0.17 300)",
     "resolved": "oklch(48% 0.17 300)"
    },
    "dark": {
     "raw": "oklch(78% 0.12 300)",
     "resolved": "oklch(78% 0.12 300)"
    }
   },
   "contrast": [
    {
     "on": "code-bg",
     "need": 4.5,
     "light": 6.32,
     "dark": 8.33
    },
    {
     "on": "code-line-highlight",
     "need": 4.5,
     "light": 6.12,
     "dark": 6.57
    },
    {
     "on": "code-added-bg",
     "need": 4.5,
     "light": 6.22,
     "dark": 6.43
    },
    {
     "on": "code-removed-bg",
     "need": 4.5,
     "light": 6.03,
     "dark": 6.72
    }
   ]
  },
  {
   "name": "code-string",
   "group": "code",
   "usage": "문자열. 초록.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "oklch(47% 0.1 150)",
     "resolved": "oklch(47% 0.1 150)"
    },
    "dark": {
     "raw": "oklch(80% 0.12 150)",
     "resolved": "oklch(80% 0.12 150)"
    }
   },
   "contrast": [
    {
     "on": "code-bg",
     "need": 4.5,
     "light": 5.8,
     "dark": 9.7
    },
    {
     "on": "code-line-highlight",
     "need": 4.5,
     "light": 5.61,
     "dark": 7.65
    },
    {
     "on": "code-added-bg",
     "need": 4.5,
     "light": 5.71,
     "dark": 7.48
    },
    {
     "on": "code-removed-bg",
     "need": 4.5,
     "light": 5.53,
     "dark": 7.83
    }
   ]
  },
  {
   "name": "code-number",
   "group": "code",
   "usage": "숫자·상수·불리언. 주황.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "oklch(50% 0.13 50)",
     "resolved": "oklch(50% 0.13 50)"
    },
    "dark": {
     "raw": "oklch(80% 0.11 60)",
     "resolved": "oklch(80% 0.11 60)"
    }
   },
   "contrast": [
    {
     "on": "code-bg",
     "need": 4.5,
     "light": 5.62,
     "dark": 9.04
    },
    {
     "on": "code-line-highlight",
     "need": 4.5,
     "light": 5.44,
     "dark": 7.14
    },
    {
     "on": "code-added-bg",
     "need": 4.5,
     "light": 5.53,
     "dark": 6.98
    },
    {
     "on": "code-removed-bg",
     "need": 4.5,
     "light": 5.36,
     "dark": 7.3
    }
   ]
  },
  {
   "name": "code-function",
   "group": "code",
   "usage": "함수·메서드 이름. 파랑.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "oklch(47% 0.15 255)",
     "resolved": "oklch(47% 0.15 255)"
    },
    "dark": {
     "raw": "oklch(78% 0.11 250)",
     "resolved": "oklch(78% 0.11 250)"
    }
   },
   "contrast": [
    {
     "on": "code-bg",
     "need": 4.5,
     "light": 6.16,
     "dark": 8.7
    },
    {
     "on": "code-line-highlight",
     "need": 4.5,
     "light": 5.96,
     "dark": 6.87
    },
    {
     "on": "code-added-bg",
     "need": 4.5,
     "light": 6.06,
     "dark": 6.71
    },
    {
     "on": "code-removed-bg",
     "need": 4.5,
     "light": 5.87,
     "dark": 7.02
    }
   ]
  },
  {
   "name": "code-type",
   "group": "code",
   "usage": "타입·클래스·태그 이름. 청록.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "oklch(46% 0.1 200)",
     "resolved": "oklch(46% 0.1 200)"
    },
    "dark": {
     "raw": "oklch(80% 0.09 195)",
     "resolved": "oklch(80% 0.09 195)"
    }
   },
   "contrast": [
    {
     "on": "code-bg",
     "need": 4.5,
     "light": 5.85,
     "dark": 9.6
    },
    {
     "on": "code-line-highlight",
     "need": 4.5,
     "light": 5.67,
     "dark": 7.58
    },
    {
     "on": "code-added-bg",
     "need": 4.5,
     "light": 5.76,
     "dark": 7.41
    },
    {
     "on": "code-removed-bg",
     "need": 4.5,
     "light": 5.58,
     "dark": 7.75
    }
   ]
  },
  {
   "name": "code-line-highlight",
   "group": "code",
   "usage": "강조한 줄의 바탕.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "oklch(95% 0.03 260)",
     "resolved": "oklch(95% 0.03 260)"
    },
    "dark": {
     "raw": "oklch(30% 0.05 260)",
     "resolved": "oklch(30% 0.05 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "code-added-bg",
   "group": "code",
   "usage": "diff 에서 더한 줄 바탕. 줄 앞 + 표시는 `success-text`.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "oklch(95% 0.04 155)",
     "resolved": "oklch(95% 0.04 155)"
    },
    "dark": {
     "raw": "oklch(30% 0.05 155)",
     "resolved": "oklch(30% 0.05 155)"
    }
   },
   "contrast": []
  },
  {
   "name": "code-removed-bg",
   "group": "code",
   "usage": "diff 에서 지운 줄 바탕. 줄 앞 - 표시는 `danger-text`.",
   "summary": "",
   "themed": true,
   "values": {
    "light": {
     "raw": "oklch(95% 0.03 25)",
     "resolved": "oklch(95% 0.03 25)"
    },
    "dark": {
     "raw": "oklch(30% 0.06 25)",
     "resolved": "oklch(30% 0.06 25)"
    }
   },
   "contrast": []
  }
 ],
 "type": {
  "fonts": [],
  "families": {
   "sans": "\"Pretendard Variable\", Pretendard, \"Apple SD Gothic Neo\", \"Malgun Gothic\", system-ui, sans-serif",
   "display": "\"Pretendard Variable\", Pretendard, \"Apple SD Gothic Neo\", \"Malgun Gothic\", system-ui, sans-serif",
   "mono": "\"IBM Plex Mono\", \"Pretendard Variable\", Pretendard, \"Apple SD Gothic Neo\", \"Malgun Gothic\", ui-monospace, Menlo, monospace"
  },
  "groups": [
   {
    "name": "Display",
    "family": "display",
    "note": "본문과 제목은 Pretendard 하나로 쓰고 굵기로 위계를 만든다(가변 글꼴, 쓰는 글자만 받는 분할판). 코드는 IBM Plex Mono 다. 제목 글꼴을 바꾸려면 `display` 가족 한 줄만 바꾼다.",
    "styles": [
     {
      "name": "display-lg",
      "fontSize": "56px",
      "lineHeight": "64px",
      "fontWeight": 700,
      "letterSpacing": "-0.035em",
      "sample": "98%",
      "usage": "랜딩 첫 제목. 한 화면에 하나만. 599px 이하 화면에서는 좁은 화면의 `display`와 같은 31px / 38px로 내린다. 그래야 390 폭에서 열 자리 숫자·짧은 제목이 한 글자만 다음 줄로 넘어가지 않고, 쪽 제목보다 커지지 않는다.",
      "narrow": {
       "fontSize": "31px",
       "lineHeight": "38px"
      }
     },
     {
      "name": "display",
      "fontSize": "36px",
      "lineHeight": "44px",
      "fontWeight": 700,
      "letterSpacing": "-0.03em",
      "sample": "1,284건 · 98.2%",
      "usage": "답 숫자를 담은 화면 제목(「오늘 출고할 주문 9건」)·첫 화면의 큰 숫자. 숫자에는 `tabular-nums`를 켠다. 599px 이하 화면에서는 31px / 38px.",
      "narrow": {
       "fontSize": "31px",
       "lineHeight": "38px"
      }
     },
     {
      "name": "heading-1",
      "fontSize": "26px",
      "lineHeight": "32px",
      "fontWeight": 700,
      "letterSpacing": "-0.02em",
      "sample": "결제 수단 관리",
      "usage": "화면 제목 h1. 599px 이하 화면에서는 24px / 32px.",
      "narrow": {
       "fontSize": "24px",
       "lineHeight": "32px"
      }
     },
     {
      "name": "heading-2",
      "fontSize": "20px",
      "lineHeight": "28px",
      "fontWeight": 700,
      "letterSpacing": "-0.02em",
      "sample": "최근 주문 12건",
      "usage": "대화상자·서랍 제목, 큰 절 제목. 599px 이하 화면에서는 18px / 26px, 굵기 600, 자간 -0.01em.",
      "narrow": {
       "fontSize": "18px",
       "lineHeight": "26px",
       "fontWeight": 600,
       "letterSpacing": "-0.01em"
      }
     },
     {
      "name": "heading-3",
      "fontSize": "16px",
      "lineHeight": "24px",
      "fontWeight": 600,
      "letterSpacing": "-0.01em",
      "sample": "배송지 · Seoul",
      "usage": "카드 제목·상단 바 제목. 599px 이하 화면에서는 17px / 24px(좁은 폭 본문 16px보다 크다).",
      "narrow": {
       "fontSize": "17px",
       "lineHeight": "24px"
      }
     },
     {
      "name": "stat",
      "fontSize": "clamp(20px, 13cqi, 28px)",
      "lineHeight": "1.2",
      "fontWeight": 600,
      "letterSpacing": "-0.02em",
      "sample": "2,888,940원",
      "usage": "요약 타일 숫자. 타일 폭(컨테이너 쿼리)을 따라 20~28px 사이에서 바뀐다. 제목(700)보다 한 단계 가벼운 600이다.",
      "fontVariantNumeric": "tabular-nums"
     }
    ]
   },
   {
    "name": "Body",
    "family": "sans",
    "note": "한글 본문은 `word-break: keep-all`. 읽는 글은 `prose-max` 폭 안쪽.",
    "styles": [
     {
      "name": "title",
      "fontSize": "15px",
      "lineHeight": "24px",
      "fontWeight": 600,
      "sample": "열린 항목 3",
      "usage": "입력 칸 글자·체크와 스위치 라벨·큰 단추·목록 상자 항목. 조작 요소가 함께 쓰므로 좁은 폭 값을 두지 않는다. 절 제목은 `section-title`이다."
     },
     {
      "name": "section-title",
      "fontSize": "15px",
      "lineHeight": "24px",
      "fontWeight": 600,
      "sample": "최근 주문 12건",
      "usage": "절 제목·차트 제목·알림 상자 제목. 599px 이하 화면에서는 17px / 24px 로 올려 좁은 폭 본문(16px)보다 작아지지 않는다.",
      "narrow": {
       "fontSize": "17px",
       "lineHeight": "24px"
      }
     },
     {
      "name": "title-lg",
      "fontSize": "17px",
      "lineHeight": "24px",
      "fontWeight": 600,
      "sample": "최근 주문 12건",
      "usage": "`regular` 밀도의 절 제목·읽는 글 h3, `spacious` 밀도의 카드 제목(밀도 역할 `heading-section`·`heading-prose-3`·`heading-card`)."
     },
     {
      "name": "body-xl",
      "fontSize": "17px",
      "lineHeight": "28px",
      "fontWeight": 400,
      "sample": "주문하신 상품이 오늘 출발합니다. 도착 예정은 10월 19일입니다.",
      "usage": "`spacious` 밀도의 읽는 글과 쪽 머리 설명(밀도 역할 `copy-prose`·`copy-lead`)."
     },
     {
      "name": "body-lg",
      "fontSize": "16px",
      "lineHeight": "26px",
      "fontWeight": 400,
      "sample": "주문하신 상품이 오늘 출발합니다. 도착 예정은 10월 19일입니다.",
      "usage": "읽는 글(도움말·약관·글 본문)."
     },
     {
      "name": "body",
      "fontSize": "14px",
      "lineHeight": "22px",
      "fontWeight": 400,
      "sample": "변경 사항은 저장하면 바로 반영됩니다. (v2.1)",
      "usage": "기본 본문·입력 칸 글자. 599px 이하 화면에서는 16px / 24px.",
      "narrow": {
       "fontSize": "16px",
       "lineHeight": "24px"
      }
     },
     {
      "name": "body-sm",
      "fontSize": "13px",
      "lineHeight": "20px",
      "fontWeight": 400,
      "sample": "최대 10MB까지 올릴 수 있습니다.",
      "usage": "표 셀·도움말·보조 설명. 599px 이하 화면에서는 14px / 20px.",
      "narrow": {
       "fontSize": "14px",
       "lineHeight": "20px"
      }
     },
     {
      "name": "label",
      "fontSize": "14px",
      "lineHeight": "20px",
      "fontWeight": 500,
      "sample": "이메일 주소",
      "usage": "입력 칸 이름·단추 글자·탭 글자."
     },
     {
      "name": "label-sm",
      "fontSize": "12px",
      "lineHeight": "16px",
      "fontWeight": 600,
      "sample": "완료 · Done",
      "usage": "배지·태그·작은 단추 글자."
     },
     {
      "name": "caption",
      "fontSize": "12px",
      "lineHeight": "16px",
      "fontWeight": 500,
      "sample": "10-15 16:46 · 3분 전",
      "usage": "시각·메타 정보·각주."
     },
     {
      "name": "overline",
      "fontSize": "12px",
      "lineHeight": "16px",
      "fontWeight": 500,
      "sample": "이번 주 · 42주차",
      "usage": "요약 타일 라벨·절 머리 위 작은 글자·메뉴 묶음 이름. 한글 낱말 사이가 벌어지지 않게 본문 글꼴로 쓴다."
     },
     {
      "name": "numeric",
      "fontSize": "13px",
      "lineHeight": "20px",
      "fontWeight": 500,
      "sample": "12,480원 · 12/48",
      "usage": "표 안 비율·건수·금액처럼 자릿수를 맞추는 숫자. 본문 글꼴에 `tabular-nums`를 켜 숫자 폭을 맞춘다(고정폭 글꼴은 `code`만 쓴다).",
      "family": "sans",
      "fontVariantNumeric": "tabular-nums"
     }
    ]
   },
   {
    "name": "Mono",
    "family": "mono",
    "note": "코드와 식별자에만 쓴다. IBM Plex Mono에는 한글이 없어, 한글 문장에 쓰면 공백만 고정폭 너비로 남아 낱말 사이가 벌어진다. 표 숫자는 `numeric`(본문 글꼴 + `tabular-nums`)이다.",
    "styles": [
     {
      "name": "code",
      "fontSize": "12.5px",
      "lineHeight": "18px",
      "fontWeight": 400,
      "sample": "const 주문번호 = 20481;",
      "usage": "인라인 코드·식별자·키 값."
     }
    ]
   }
  ]
 },
 "spacing": {
  "note": "4px 바탕 눈금. 화면을 조립하는 간격·여백은 밀도 역할(`density.roles`)이 이 눈금을 가리키고, 원시 값은 부품 안쪽의 고정 치수에만 직접 쓴다.",
  "tokens": [
   {
    "name": "space-0",
    "value": "0px",
    "usage": "붙여 쌓는 자리(버튼 묶음의 이음매)."
   },
   {
    "name": "space-2",
    "value": "2px",
    "usage": "아이콘과 배지 숫자 사이처럼 가장 좁은 틈."
   },
   {
    "name": "space-4",
    "value": "4px",
    "usage": "아이콘과 글자 사이·배지 안쪽 세로."
   },
   {
    "name": "space-6",
    "value": "6px",
    "usage": "칩·배지 안 점과 글자 사이."
   },
   {
    "name": "space-8",
    "value": "8px",
    "usage": "단추 사이·칩 사이·작은 카드 안 요소 사이."
   },
   {
    "name": "space-10",
    "value": "10px",
    "usage": "목록 행 안 열 사이."
   },
   {
    "name": "space-12",
    "value": "12px",
    "usage": "단추 가로 안쪽 여백(sm)·목록 행 세로 여백."
   },
   {
    "name": "space-16",
    "value": "16px",
    "usage": "대화상자 안 요소 사이, 서랍 바닥 위아래 여백."
   },
   {
    "name": "space-20",
    "value": "20px",
    "usage": "단추 가로 안쪽 여백(lg)."
   },
   {
    "name": "space-24",
    "value": "24px",
    "usage": "대화상자·서랍 본문 안쪽 여백, 빈 상태 좌우 여백."
   },
   {
    "name": "space-32",
    "value": "32px",
    "usage": "명령 팔레트 빈 결과 위아래 여백, 대화상자·바닥 시트가 화면 끝과 띄우는 높이."
   },
   {
    "name": "space-40",
    "value": "40px",
    "usage": "바닥 시트 손잡이 폭."
   },
   {
    "name": "space-48",
    "value": "48px",
    "usage": "빈 상태 상자의 세로 여백, 명령 팔레트 찾기 줄 높이."
   },
   {
    "name": "space-64",
    "value": "64px",
    "usage": "명령 팔레트 위 여백의 상한, `DoDont` 그림 칸 최소 높이(× 2)."
   },
   {
    "name": "space-96",
    "value": "96px",
    "usage": "`spacious` 밀도의 띠 안쪽 위아래 여백(`band-pad`)."
   }
  ]
 },
 "radius": {
  "tokens": [
   {
    "name": "radius-none",
    "value": "0px",
    "usage": "표 안 셀·화면 끝에 붙는 띠."
   },
   {
    "name": "radius-xs",
    "value": "4px",
    "usage": "체크박스·인라인 코드·키보드 키·툴팁."
   },
   {
    "name": "radius-sm",
    "value": "6px",
    "usage": "배지·태그·작은 단추."
   },
   {
    "name": "radius-md",
    "value": "8px",
    "usage": "단추·입력 칸·선택 상자·목록 행·메뉴 항목. 조작 요소의 기본."
   },
   {
    "name": "radius-lg",
    "value": "10px",
    "usage": "카드·표 바깥틀·알림 상자·토스트."
   },
   {
    "name": "radius-xl",
    "value": "14px",
    "usage": "대화상자·떠 있는 패널·바텀시트 윗모서리."
   },
   {
    "name": "radius-full",
    "value": "9999px",
    "usage": "스위치·아바타·알약 필터·개수 배지."
   }
  ]
 },
 "shadow": {
  "tokens": [
   {
    "name": "shadow-xs",
    "value": {
     "light": "0 1px 2px oklch(20% 0.01 260 / 0.06)",
     "dark": "0 1px 2px oklch(0% 0 0 / 0.45)"
    },
    "usage": "바탕 바로 위 한 단계. 회색 사이드(`bg-side`) 위의 선택된 항목처럼 면을 살짝만 띄울 때 `surface`와 함께 쓴다."
   },
   {
    "name": "shadow-sm",
    "value": {
     "light": "0 1px 3px oklch(20% 0.01 260 / 0.07)",
     "dark": "0 1px 2px oklch(0% 0 0 / 0.4)"
    },
    "usage": "눌리는 카드가 hover일 때 더한다. 평소 카드에는 그림자가 없다."
   },
   {
    "name": "shadow-md",
    "value": {
     "light": "0 8px 24px oklch(22% 0.012 260 / 0.08)",
     "dark": "0 4px 12px oklch(0% 0 0 / 0.5), 0 0 0 1px oklch(100% 0 0 / 0.06)"
    },
    "usage": "메뉴·선택 목록·툴팁·토스트처럼 화면 위에 잠깐 뜨는 것."
   },
   {
    "name": "shadow-lg",
    "value": {
     "light": "0 16px 40px oklch(22% 0.012 260 / 0.14), 0 2px 6px oklch(22% 0.012 260 / 0.06)",
     "dark": "0 16px 40px oklch(0% 0 0 / 0.6), 0 0 0 1px oklch(100% 0 0 / 0.08)"
    },
    "usage": "대화상자·서랍처럼 막 위에 뜨는 것."
   },
   {
    "name": "photo-ring",
    "value": {
     "light": "inset 0 0 0 1px oklch(20% 0.01 260 / 0.06)",
     "dark": "inset 0 0 0 1px oklch(100% 0 0 / 0.08)"
    },
    "usage": "사진 안쪽 1px 고리. 밝은 사진이 흰 바탕에 녹지 않게 사진 틀(`.ui-aspect::after`) 위에 그린다. 떠 있는 정도를 나타내는 그림자가 아니다."
   }
  ]
 },
 "size": {
  "tokens": [
   {
    "name": "control-xs",
    "value": "28px",
    "usage": "가장 작은 단추·필터 칩 높이. 업무용 대시보드처럼 조작 요소가 많은 화면에서 쓴다."
   },
   {
    "name": "control-sm",
    "value": "32px",
    "usage": "작은 단추·입력 칸 높이(표 안, 도구 막대). 손가락 화면(`pointer: coarse`)에서는 36px.",
    "coarse": "36px"
   },
   {
    "name": "control-md",
    "value": "40px",
    "usage": "기본 단추·입력 칸·선택 상자 높이. 손가락 화면(`pointer: coarse`)에서는 44px.",
    "coarse": "44px"
   },
   {
    "name": "control-lg",
    "value": "48px",
    "usage": "큰 단추 높이(모바일 주 동작). 손가락 누름 영역의 최소값이기도 하다."
   },
   {
    "name": "bar",
    "value": "56px",
    "usage": "머리 막대 높이. 앱 틀 상단 막대·상단 내비게이션·서랍 머리·휴대폰 메뉴 머리·사이드바 상호 줄이 모두 이 값이라, 나란히 놓여도 아래 선과 제목 줄이 맞는다. 선은 막대 안쪽 맨 아래 1px다."
   },
   {
    "name": "icon-sm",
    "value": "16px",
    "usage": "단추·입력 칸 안 아이콘."
   },
   {
    "name": "icon-md",
    "value": "20px",
    "usage": "기본 아이콘·알림 상자 아이콘."
   },
   {
    "name": "icon-lg",
    "value": "24px",
    "usage": "헤더·내비게이션 아이콘."
   },
   {
    "name": "content-max",
    "value": "1200px",
    "usage": "본문 영역 최대 폭."
   },
   {
    "name": "measure",
    "value": "680px",
    "usage": "읽는 글 한 줄의 최대 폭. 읽는 글·한 열 폼·쪽 머리 설명이 이 폭에서 멈춘다. 밀도와 무관하다."
   },
   {
    "name": "prose-max",
    "value": "var(--measure)",
    "usage": "`measure`의 옛 이름. 새 CSS는 `measure`를 읽는다."
   },
   {
    "name": "side-width",
    "value": "240px",
    "usage": "왼쪽 탐색, 오른쪽 목차·옆 칸의 폭."
   },
   {
    "name": "wide-max",
    "value": "1680px",
    "usage": "넓은 본문 폭. 본문 최대 폭에 옆 칸 둘을 더한 값(1200 + 240 × 2)이다. 열이 많은 표처럼 본문 폭보다 넓게 펼치는 쪽의 상한이다. 폭 선 `data-max=\"wide\"`가 읽는다. `content-max`를 바꾸는 제품은 이 값도 같이 바꾼다."
   },
   {
    "name": "sub-width",
    "value": "360px",
    "usage": "영역 틀의 둘째 칸(`sub`) 폭. 메일 목록·하위 탐색."
   },
   {
    "name": "aside-width",
    "value": "320px",
    "usage": "영역 틀의 옆 칸(`aside`) 폭. 상세·속성 칸. 읽는 쪽의 목차 칸은 `side-width`다."
   },
   {
    "name": "drawer-width",
    "value": "288px",
    "usage": "좁은 폭에서 탐색 칸이 서랍으로 열릴 때의 폭. 화면이 더 좁으면 86vw에서 멈춘다."
   },
   {
    "name": "field-short",
    "value": "120px",
    "usage": "내용이 짧은 입력 칸의 폭. 우편번호·수량·연도."
   },
   {
    "name": "field-medium",
    "value": "240px",
    "usage": "중간 길이 입력 칸의 폭. 전화번호·날짜·금액."
   }
  ]
 },
 "duration": {
  "note": "transitions.dev 의 모션 토큰을 값·이름 그대로 쓴다. 닫힘은 열림보다 한 단계 빠르다.",
  "tokens": [
   {
    "name": "duration-stagger",
    "value": "40ms",
    "usage": "목록·글자를 하나씩 들일 때 항목마다 더하는 간격."
   },
   {
    "name": "duration-micro",
    "value": "80ms",
    "usage": "툴팁 나타나기 전 지연, 흔들림 한 토막, 큰 목록의 간격."
   },
   {
    "name": "duration-quick",
    "value": "150ms",
    "usage": "대화상자·메뉴 닫힘, 글자 바꿈, 툴팁 나타남, 색 전환, 체크박스 채움."
   },
   {
    "name": "duration-fast",
    "value": "250ms",
    "usage": "아이콘 바꿈, 메뉴·대화상자 열림, 탭 표시줄 미끄러짐, 화면 전환, 토스트 닫힘."
   },
   {
    "name": "duration-medium",
    "value": "350ms",
    "usage": "패널·토스트 닫힘과 토스트 열림, 체크 표시 그리기, 스위치."
   },
   {
    "name": "duration-slow",
    "value": "400ms",
    "usage": "패널 열림, 스켈레톤 뒤 내용 드러남, 입력 지우기."
   },
   {
    "name": "duration-very-slow",
    "value": "500ms",
    "usage": "강조 순간: 배지 나타남, 글자 드러남, 성공 체크, 큰 숫자 등장."
   }
  ]
 },
 "easing": {
  "note": "transitions.dev 의 모션 토큰을 값·이름 그대로 쓴다.",
  "tokens": [
   {
    "name": "ease-smooth-out",
    "value": "cubic-bezier(0.22, 1, 0.36, 1)",
    "usage": "기본 곡선. 대화상자·메뉴·패널 열고 닫기, 화면 전환, 크기·위치 변화."
   },
   {
    "name": "ease-in-out",
    "value": "ease-in-out",
    "usage": "제자리에서 바뀌는 것: 아이콘 바꿈, 글자 바꿈·드러남, 스켈레톤 뒤 드러남."
   },
   {
    "name": "ease-out",
    "value": "ease-out",
    "usage": "툴팁 열고 닫기."
   },
   {
    "name": "ease-linear",
    "value": "linear",
    "usage": "되풀이되는 것: 반짝임, 스켈레톤 맥박, 스피너."
   },
   {
    "name": "ease-bounce",
    "value": "cubic-bezier(0.34, 1.36, 0.64, 1)",
    "usage": "튀어나오는 것 한 번: 개수 배지 나타남, 스위치 손잡이."
   }
  ]
 },
 "distance": {
  "note": "transitions.dev 의 모션 토큰을 값·이름 그대로 쓴다. 움직임은 transform 으로만 준다.",
  "tokens": [
   {
    "name": "distance-micro",
    "value": "4px",
    "usage": "글자 바꿈 때 위아래 이동."
   },
   {
    "name": "distance-small",
    "value": "6px",
    "usage": "입력 오류 흔들림의 작은 토막."
   },
   {
    "name": "distance-base",
    "value": "8px",
    "usage": "화면 전환, 배지 나타남, 큰 숫자 등장, 흔들림의 큰 토막."
   },
   {
    "name": "distance-medium",
    "value": "12px",
    "usage": "글자 드러남."
   },
   {
    "name": "distance-large",
    "value": "30px",
    "usage": "성공 체크 배지 나타남."
   }
  ]
 },
 "scale": {
  "note": "transitions.dev 의 모션 토큰을 값·이름 그대로 쓴다. 열 때 이 값에서 1로, 닫을 때 1에서 이 값으로 간다.",
  "tokens": [
   {
    "name": "scale-large",
    "value": "0.96",
    "usage": "대화상자 열고 닫기."
   },
   {
    "name": "scale-medium",
    "value": "0.97",
    "usage": "메뉴 열기, 토스트 열고 닫기."
   },
   {
    "name": "scale-small",
    "value": "0.98",
    "usage": "툴팁 열기."
   },
   {
    "name": "scale-tiny",
    "value": "0.99",
    "usage": "메뉴 닫기."
   }
  ]
 },
 "blur": {
  "note": "transitions.dev 의 모션 토큰을 값·이름 그대로 쓴다.",
  "tokens": [
   {
    "name": "blur-small",
    "value": "2px",
    "usage": "패널·토스트 드러남, 아이콘·글자 바꿈, 스켈레톤 뒤 드러남, 숫자 등장."
   },
   {
    "name": "blur-medium",
    "value": "3px",
    "usage": "화면 전환, 글자 드러남."
   },
   {
    "name": "blur-large",
    "value": "8px",
    "usage": "성공 체크 열림."
   }
  ]
 },
 "zIndex": {
  "note": "앞의 셋(`z-stick`·`z-head`·`z-panel`)은 영역 틀(Frame)이 쓰는 새 단계다. 뒤의 여섯은 옛 틀과 뜨는 면이 쓰고, 뜨는 면을 최상위 층(`<dialog>`·`popover`)으로 옮기는 단계(docs/layout.md 「옮기기 단계」 5)에서 `z-sticky` 를 빼고 지운다.",
  "tokens": [
   {
    "name": "z-stick",
    "value": "10",
    "usage": "붙는 요소(`data-stick`: 표 머리·목차·폼 옆 요약). 영역 틀의 영역 하나 안에서만 겨룬다."
   },
   {
    "name": "z-head",
    "value": "20",
    "usage": "영역 틀의 위·아래 줄(`head`·`foot`). 본문 영역 안의 어떤 붙는 요소보다 위다."
   },
   {
    "name": "z-panel",
    "value": "30",
    "usage": "좁은 폭에서 본문 칸 위에 겹쳐 서는 옆 칸(`data-fold=\"over\"`)."
   },
   {
    "name": "z-sticky",
    "value": "100",
    "usage": "붙어 있는 머리 줄·표 머리."
   },
   {
    "name": "z-dropdown",
    "value": "200",
    "usage": "메뉴·선택 목록."
   },
   {
    "name": "z-overlay",
    "value": "300",
    "usage": "대화상자·서랍 뒤의 막."
   },
   {
    "name": "z-modal",
    "value": "310",
    "usage": "대화상자·서랍."
   },
   {
    "name": "z-toast",
    "value": "400",
    "usage": "토스트. 대화상자 위에도 보인다."
   },
   {
    "name": "z-tooltip",
    "value": "500",
    "usage": "툴팁. 가장 위."
   }
  ]
 },
 "breakpoint": {
  "tokens": [
   {
    "name": "bp-sm",
    "value": "480px",
    "usage": "이보다 좁으면 휴대폰. 한 열로 쌓는다."
   },
   {
    "name": "bp-md",
    "value": "768px",
    "usage": "태블릿 세로. 사이드바를 서랍으로 바꾼다."
   },
   {
    "name": "bp-lg",
    "value": "1024px",
    "usage": "데스크톱. 사이드바를 고정한다."
   },
   {
    "name": "bp-xl",
    "value": "1440px",
    "usage": "넓은 화면. 본문은 `content-max`에서 멈춘다."
   }
  ]
 },
 "density": {
  "note": "사이트 최상위 요소(`<html>`)에 `data-density=\"<id>\"`를 단다. 속성이 없으면 `default` 단계다. 안쪽 상자에 다시 달면 그 상자 안만 바뀐다(섬). 섬은 쪽 여백 역할(`scope: page`인 `page-gutter`·`page-pad-*`)을 다시 선언하지 않고 바깥 값을 물려받는다. 그 역할은 `<html>`과 `.ui-page`에 단 `data-density`만 따른다. 역할 토큰은 원시 토큰을 가리키고, 부품과 제품 CSS는 역할 토큰을 읽는다. 제품 CSS는 역할 토큰 값을 다시 선언하지 않는다.",
  "attribute": "data-density",
  "default": "regular",
  "levels": [
   {
    "id": "compact",
    "name": "촘촘",
    "usage": "행 수십~수백 개를 훑고 견주고 고치는 업무 화면. 주문·재고 관리, 이슈 목록, 관리 콘솔."
   },
   {
    "id": "regular",
    "name": "보통",
    "usage": "찾아 읽고 조금 조작하는 화면. 문서, 소비자 앱, 설정. 기본값."
   },
   {
    "id": "spacious",
    "name": "여유",
    "usage": "처음부터 끝까지 읽거나 한 가지를 결정하는 화면. 읽는 글, 랜딩."
   }
  ],
  "media": {
   "narrow": {
    "query": "(max-width: 767.98px)",
    "usage": "쪽과 상자의 여백이 모이는 폭(`bp-md` 미만). 역할의 `narrow` 값을 쓴다."
   },
   "touch": {
    "query": "(pointer: coarse), (max-width: 599.98px)",
    "usage": "손가락 화면과 600px 미만. 역할의 `touch` 값을 쓴다."
   },
   "typeNarrow": {
    "query": "(max-width: 599.98px)",
    "usage": "글자 토큰의 좁은 폭. 글자 역할의 `narrow` 스타일로 바꿔 낀다."
   }
  },
  "floating": {
   "level": "regular",
   "inside": [
    "spacious"
   ],
   "usage": "뜨는 면은 `spacious` 안에서도 `regular` 값으로 그린다. 가장 가까운 `data-density` 조상이 `spacious`일 때만 그렇고, `compact` 사이트·`compact` 섬 안에서는 `compact`, `compact` 사이트 안 `spacious` 섬에서는 `regular`다. 뜨는 면 자신에 `data-density`를 달면 그 값을 따른다. `selectors`는 `src/css/00-base.css`의 모달 층·떠 있는 층 목록 전부에 `outsideBase`를 더한 것이다. 빌드가 두 집합이 같은지 검사한다.",
   "selectors": [
    ".ui-dialog",
    ".ui-drawer",
    ".ui-overlay",
    ".ui-bottom-sheet",
    ".ui-popover",
    ".ui-menu",
    ".ui-listbox",
    ".ui-command-palette",
    ".ui-toast",
    ".ui-hover-card",
    ".ui-tooltip",
    ".ui-context-menu",
    ".ui-mobile-menu",
    ".ui-overflow__panel"
   ],
   "outsideBase": [
    ".ui-dialog",
    ".ui-drawer",
    ".ui-toast",
    ".ui-tooltip",
    ".ui-context-menu"
   ],
   "outsideBaseUsage": "00-base.css 목록 밖에서 뜨는 면. `ui-dialog`·`ui-drawer`는 `dialog.ui-overlay` 안의 상자이고, 토스트·툴팁·컨텍스트 메뉴는 자기 CSS로 띄운다."
  },
  "frames": {
   "read": {
    "usage": "읽는 쪽 틀(`.ui-page[data-frame=\"read\"]`) 안에서 다시 선언하는 글자 역할. 값이 역할 이름이면 그 역할을 가리키고, 글자 스타일 이름이면 그 스타일이다. 쪽 머리 설명은 본문(`copy-prose`)과 같은 크기로 둔다. `regular`의 표 칸은 `body`로 올려 본문 아래 두 단계로 내려가지 않게 한다. 절 제목은 읽는 글 h2(`heading-prose-2`)와 같게 두어, `Section`으로 짠 절과 마크다운 절의 제목이 같은 크기가 된다. `compact`는 쪽 제목(`heading-2`)과 같아지므로 자기 절 제목을 그대로 쓴다. `build_tokens.py`가 이 값으로 `.ui-page[data-frame=\"read\"]` 블록과 도움 변수 `--read-<역할>`을 내고, 검사 5·7이 그 블록을 따라가 본다.",
    "roles": {
     "copy-lead": "copy-prose",
     "copy-cell": {
      "compact": "body-sm",
      "regular": "body",
      "spacious": "body"
     },
     "heading-section": {
      "compact": "heading-section",
      "regular": "heading-prose-2",
      "spacious": "heading-prose-2"
     }
    }
   }
  },
  "width": {
   "attribute": "data-width",
   "usage": "폭을 바꾸는 속성. `<html data-width=\"read\">`는 사이트 전체를 읽는 사이트로 만들어 `content-max`를 `read-max`로 줄인다. `ui-page`에 단 `data-width=\"full\"`은 그 쪽만 `content-max`를 없앤다.",
   "rules": [
    {
     "selector": ":root[data-width=\"read\"]",
     "values": {
      "content-max": "var(--read-max)"
     }
    },
    {
     "selector": ".ui-page[data-width=\"full\"]",
     "values": {
      "content-max": "100%"
     }
    }
   ]
  },
  "roles": [
   {
    "name": "gap-tight",
    "kind": "space",
    "usage": "한 항목을 이루는 두 줄 사이. 제목과 설명, 이름표와 입력 칸, 목록 행의 제목과 메타.",
    "values": {
     "compact": "{space-4}",
     "regular": "{space-4}",
     "spacious": "{space-8}"
    }
   },
   {
    "name": "gap-item",
    "kind": "space",
    "usage": "한 줄에 나란한 요소 사이. 단추와 단추, 칩과 칩.",
    "values": {
     "compact": "{space-8}",
     "regular": "{space-8}",
     "spacious": "{space-12}"
    }
   },
   {
    "name": "gap-group",
    "kind": "space",
    "usage": "테두리나 면으로 묶인 상자 안의 세로 줄 사이. 카드 안 머리·본문·발, 글 제목과 그 아래 첫 문단.",
    "values": {
     "compact": "{space-8}",
     "regular": "{space-12}",
     "spacious": "{space-16}"
    }
   },
   {
    "name": "gap-block",
    "kind": "space",
    "usage": "절 안의 덩어리 사이. 절 머리와 본문, 도구 줄과 표, 카드와 카드, 폼 칸과 칸, 문단과 문단.",
    "values": {
     "compact": "{space-12}",
     "regular": "{space-16}",
     "spacious": "{space-24}"
    }
   },
   {
    "name": "gap-section",
    "kind": "space",
    "usage": "쪽 안의 큰 덩어리 사이. 쪽 머리와 첫 덩어리, 절과 절, 폼 묶음과 묶음, 큰 열과 큰 열. 모든 밀도와 폭에서 `gap-block`의 2배다.",
    "values": {
     "compact": "{space-24}",
     "regular": "{space-32}",
     "spacious": "{space-48}"
    }
   },
   {
    "name": "gap-aside",
    "kind": "space",
    "usage": "읽는 본문과 옆 칸(목차·요약 칸) 사이.",
    "values": {
     "compact": "{space-32}",
     "regular": "{space-48}",
     "spacious": "{space-64}"
    }
   },
   {
    "name": "page-pad-top",
    "kind": "space",
    "exposeNarrow": true,
    "usage": "쪽 위 여백. 상단 막대 아래에서 쪽 머리까지.",
    "values": {
     "compact": "{space-24}",
     "regular": "{space-32}",
     "spacious": "{space-48}"
    },
    "narrow": {
     "compact": "{space-24}",
     "regular": "{space-24}",
     "spacious": "{space-32}"
    },
    "scope": "page"
   },
   {
    "name": "page-pad-bottom",
    "kind": "space",
    "exposeNarrow": true,
    "usage": "쪽 아래 여백. 마지막 덩어리 아래에서 쪽 끝까지.",
    "values": {
     "compact": "{space-32}",
     "regular": "{space-48}",
     "spacious": "{space-64}"
    },
    "narrow": {
     "compact": "{space-32}",
     "regular": "{space-32}",
     "spacious": "{space-48}"
    },
    "scope": "page"
   },
   {
    "name": "page-gutter",
    "kind": "space",
    "exposeNarrow": true,
    "usage": "쪽 좌우 여백. 시작선과 쪽 끝선을 정한다. 600px 미만에서 표·목록·요약 묶음이 화면 끝까지 붙을 때 이 값만큼 음수 여백을 쓰고, 행 글자가 쪽 제목과 같은 선에 선다.",
    "values": {
     "compact": "{space-24}",
     "regular": "{space-32}",
     "spacious": "{space-32}"
    },
    "narrow": {
     "compact": "{space-16}",
     "regular": "{space-16}",
     "spacious": "{space-16}"
    },
    "scope": "page"
   },
   {
    "name": "band-pad",
    "kind": "space",
    "usage": "화면 폭 띠(랜딩의 구역)의 안쪽 위아래 여백.",
    "values": {
     "compact": "{space-48}",
     "regular": "{space-64}",
     "spacious": "{space-96}"
    },
    "narrow": {
     "compact": "{space-32}",
     "regular": "{space-48}",
     "spacious": "{space-64}"
    }
   },
   {
    "name": "pad-box-block",
    "kind": "space",
    "usage": "카드·요약 타일·판·알림 상자의 안쪽 위아래 여백.",
    "values": {
     "compact": "{space-16}",
     "regular": "{space-20}",
     "spacious": "{space-24}"
    },
    "narrow": {
     "compact": "{space-16}",
     "regular": "{space-16}",
     "spacious": "{space-16}"
    }
   },
   {
    "name": "pad-box-inline",
    "kind": "space",
    "usage": "카드·요약 타일·판·알림 상자의 안쪽 좌우 여백. 표 첫 칸 왼쪽·끝 칸 오른쪽과 목록 행 좌우도 이 값이라 카드 안 글자와 표 안 글자가 같은 선에서 시작한다.",
    "values": {
     "compact": "{space-20}",
     "regular": "{space-20}",
     "spacious": "{space-24}"
    },
    "narrow": {
     "compact": "{space-16}",
     "regular": "{space-16}",
     "spacious": "{space-16}"
    }
   },
   {
    "name": "pad-row-block",
    "kind": "space",
    "usage": "표·목록 행의 위아래 여백. 보조 줄이 있는 두 줄 행이 이 값을 쓴다.",
    "values": {
     "compact": "{space-6}",
     "regular": "{space-12}",
     "spacious": "{space-16}"
    },
    "touch": {
     "compact": "{space-12}",
     "regular": "{space-12}",
     "spacious": "{space-16}"
    }
   },
   {
    "name": "control-h",
    "kind": "size",
    "usage": "크기 변형을 적지 않은 글자 단추·입력 칸·선택 상자·분할 선택·토글 단추의 높이.",
    "values": {
     "compact": "{control-sm}",
     "regular": "{control-md}",
     "spacious": "{control-md}"
    },
    "touch": {
     "compact": "44px",
     "regular": "44px",
     "spacious": "44px"
    }
   },
   {
    "name": "control-icon",
    "kind": "size",
    "usage": "크기 변형을 적지 않은 아이콘 단추의 보이는 크기. 누를 영역은 `::after`로 44px까지 넓힌다.",
    "values": {
     "compact": "{control-sm}",
     "regular": "{control-md}",
     "spacious": "{control-md}"
    }
   },
   {
    "name": "control-h-row",
    "kind": "size",
    "usage": "표·목록 행 안에 놓인 조작 요소의 높이. 행 높이(`row-h`)를 넘지 않는다.",
    "values": {
     "compact": "{control-xs}",
     "regular": "{control-sm}",
     "spacious": "{control-sm}"
    },
    "touch": {
     "compact": "44px",
     "regular": "44px",
     "spacious": "44px"
    }
   },
   {
    "name": "row-h",
    "kind": "size",
    "usage": "한 줄 표·목록 행의 높이(아래 선 1px 포함). 글자만 있는 행과 행 안에 조작 요소가 있는 행이 같은 높이다.",
    "values": {
     "compact": "33px",
     "regular": "45px",
     "spacious": "55px"
    },
    "touch": {
     "compact": "45px",
     "regular": "45px",
     "spacious": "55px"
    }
   },
   {
    "name": "copy-body",
    "kind": "type",
    "usage": "화면 기본 본문(`ui-text`, 폼 설명).",
    "values": {
     "compact": "body",
     "regular": "body",
     "spacious": "body-lg"
    }
   },
   {
    "name": "copy-prose",
    "kind": "type",
    "usage": "읽는 글(`ui-prose`).",
    "values": {
     "compact": "body",
     "regular": "body-lg",
     "spacious": "body-xl"
    }
   },
   {
    "name": "copy-lead",
    "kind": "type",
    "usage": "쪽 머리 설명(`ui-heading__desc`), 띠 소개 문단.",
    "values": {
     "compact": "body",
     "regular": "body",
     "spacious": "body-xl"
    }
   },
   {
    "name": "copy-cell",
    "kind": "type",
    "usage": "표 칸, 목록 메타.",
    "values": {
     "compact": "body-sm",
     "regular": "body-sm",
     "spacious": "body"
    }
   },
   {
    "name": "copy-card",
    "kind": "type",
    "usage": "카드 본문(`ui-card__body`).",
    "values": {
     "compact": "body-sm",
     "regular": {
      "style": "title",
      "weight": 400
     },
     "spacious": "body-lg"
    }
   },
   {
    "name": "heading-page",
    "kind": "type",
    "usage": "쪽 제목 h1, 띠 제목.",
    "values": {
     "compact": "heading-2",
     "regular": "heading-1",
     "spacious": "display"
    },
    "narrow": {
     "compact": "heading-1"
    }
   },
   {
    "name": "heading-section",
    "kind": "type",
    "usage": "절 제목(`ui-section__title`).",
    "values": {
     "compact": "section-title",
     "regular": "title-lg",
     "spacious": "heading-2"
    }
   },
   {
    "name": "heading-card",
    "kind": "type",
    "usage": "카드 제목(`ui-card__title`).",
    "values": {
     "compact": {
      "style": "label",
      "weight": 600
     },
     "regular": "title",
     "spacious": "title-lg"
    },
    "narrow": {
     "compact": "title"
    }
   },
   {
    "name": "heading-prose-2",
    "kind": "type",
    "usage": "읽는 글 h2.",
    "values": {
     "compact": "heading-2",
     "regular": "heading-2",
     "spacious": "heading-1"
    }
   },
   {
    "name": "heading-prose-3",
    "kind": "type",
    "usage": "읽는 글 h3.",
    "values": {
     "compact": "heading-3",
     "regular": "title-lg",
     "spacious": "heading-2"
    }
   },
   {
    "name": "read-max",
    "kind": "sum",
    "usage": "읽는 사이트의 본문 폭. `<html data-width=\"read\">`가 `content-max`로 쓴다.",
    "of": [
     "{measure}",
     "gap-aside",
     "{side-width}"
    ]
   }
  ]
 },
 "componentGroups": [
  {
   "id": "Foundations",
   "label": "기본 요소",
   "count": 2
  },
  {
   "id": "Layout",
   "label": "배치",
   "count": 18
  },
  {
   "id": "Navigation",
   "label": "탐색",
   "count": 8
  },
  {
   "id": "Actions",
   "label": "동작",
   "count": 8
  },
  {
   "id": "Forms",
   "label": "입력",
   "count": 19
  },
  {
   "id": "Feedback",
   "label": "상태",
   "count": 11
  },
  {
   "id": "Overlays",
   "label": "겹침",
   "count": 10
  },
  {
   "id": "Data",
   "label": "데이터",
   "count": 13
  },
  {
   "id": "Content",
   "label": "내용",
   "count": 11
  },
  {
   "id": "Identity",
   "label": "사람",
   "count": 1
  }
 ],
 "components": [
  {
   "name": "Icon",
   "group": "Foundations",
   "summary": "Phosphor 아이콘 한 벌. 이름으로 고르고, 글자색을 따라 칠해지며, 세 굵기와 세 크기가 있다.",
   "readme": true,
   "previewHeight": 520,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "index.html",
       "title": "오늘 현황"
      },
      {
       "file": "orders.html",
       "title": "주문"
      },
      {
       "file": "products.html",
       "title": "상품"
      },
      {
       "file": "settings.html",
       "title": "설정"
      }
     ]
    },
    {
     "site": "blog",
     "name": "느린 기록",
     "pages": [
      {
       "file": "about.html",
       "title": "소개"
      },
      {
       "file": "archive.html",
       "title": "보관함"
      },
      {
       "file": "index.html",
       "title": "글"
      },
      {
       "file": "post.html",
       "title": "글"
      }
     ]
    },
    {
     "site": "landing",
     "name": "모아",
     "pages": [
      {
       "file": "index.html",
       "title": "모아"
      },
      {
       "file": "signup.html",
       "title": "가입"
      }
     ]
    },
    {
     "site": "docs",
     "name": "잇다 문서",
     "pages": [
      {
       "file": "api.html",
       "title": "API 참조"
      },
      {
       "file": "changelog.html",
       "title": "변경 기록"
      },
      {
       "file": "guide.html",
       "title": "반복 알림과 시간대"
      },
      {
       "file": "index.html",
       "title": "설치와 첫 알림"
      }
     ]
    },
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "calendar.html",
       "title": "일정"
      },
      {
       "file": "index.html",
       "title": "내 할 일"
      },
      {
       "file": "issues.html",
       "title": "이슈"
      },
      {
       "file": "team.html",
       "title": "팀원"
      }
     ]
    },
    {
     "site": "store",
     "name": "소담 공방 상점",
     "pages": [
      {
       "file": "cart.html",
       "title": "장바구니"
      },
      {
       "file": "checkout.html",
       "title": "주문하기"
      },
      {
       "file": "index.html",
       "title": "상품"
      },
      {
       "file": "product.html",
       "title": "상품 상세"
      }
     ]
    },
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "index.html",
       "title": "게시판"
      },
      {
       "file": "profile.html",
       "title": "프로필"
      },
      {
       "file": "thread.html",
       "title": "글"
      },
      {
       "file": "write.html",
       "title": "글쓰기"
      }
     ]
    },
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "detail.html",
       "title": "수업 상세"
      },
      {
       "file": "index.html",
       "title": "공방 수업과 작업실 찾기"
      },
      {
       "file": "mine.html",
       "title": "내 예약"
      },
      {
       "file": "reserve.html",
       "title": "예약하기"
      }
     ]
    },
    {
     "site": "finance",
     "name": "살림",
     "pages": [
      {
       "file": "budget.html",
       "title": "예산"
      },
      {
       "file": "index.html",
       "title": "이번 달"
      },
      {
       "file": "report.html",
       "title": "연간 보고"
      },
      {
       "file": "transactions.html",
       "title": "거래 내역"
      }
     ]
    }
   ]
  },
  {
   "name": "Typography",
   "group": "Foundations",
   "summary": "글자 스타일 전부를 한글·라틴·숫자로 함께 보는 견본이다. 한글과 라틴·숫자가 어울리는지는 이 카드로 확인한다.",
   "readme": true,
   "previewHeight": 2990,
   "thumb": true,
   "usedIn": null
  },
  {
   "name": "Accordion",
   "group": "Layout",
   "summary": "머리 단추를 눌러 내용을 접고 펴는 절이다.",
   "readme": true,
   "previewHeight": 440,
   "thumb": true,
   "usedIn": [
    {
     "site": "landing",
     "name": "모아",
     "pages": [
      {
       "file": "index.html",
       "title": "모아"
      }
     ]
    },
    {
     "site": "store",
     "name": "소담 공방 상점",
     "pages": [
      {
       "file": "product.html",
       "title": "상품 상세"
      }
     ]
    },
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "detail.html",
       "title": "수업 상세"
      }
     ]
    }
   ]
  },
  {
   "name": "AppShell",
   "group": "Layout",
   "summary": "사이드바·상단 막대·본문·오른쪽 상세 패널로 이루어진 앱 바깥 틀이다. 스크롤은 본문만 한다(`--window`는 창이 스크롤한다).",
   "readme": true,
   "previewHeight": 760,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "index.html",
       "title": "오늘 현황"
      },
      {
       "file": "orders.html",
       "title": "주문"
      },
      {
       "file": "products.html",
       "title": "상품"
      },
      {
       "file": "settings.html",
       "title": "설정"
      }
     ]
    },
    {
     "site": "landing",
     "name": "모아",
     "pages": [
      {
       "file": "index.html",
       "title": "모아"
      },
      {
       "file": "signup.html",
       "title": "가입"
      }
     ]
    },
    {
     "site": "docs",
     "name": "잇다 문서",
     "pages": [
      {
       "file": "api.html",
       "title": "API 참조"
      },
      {
       "file": "changelog.html",
       "title": "변경 기록"
      },
      {
       "file": "guide.html",
       "title": "반복 알림과 시간대"
      },
      {
       "file": "index.html",
       "title": "설치와 첫 알림"
      }
     ]
    },
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "calendar.html",
       "title": "일정"
      },
      {
       "file": "index.html",
       "title": "내 할 일"
      },
      {
       "file": "issues.html",
       "title": "이슈"
      },
      {
       "file": "team.html",
       "title": "팀원"
      }
     ]
    },
    {
     "site": "store",
     "name": "소담 공방 상점",
     "pages": [
      {
       "file": "cart.html",
       "title": "장바구니"
      },
      {
       "file": "checkout.html",
       "title": "주문하기"
      },
      {
       "file": "index.html",
       "title": "상품"
      },
      {
       "file": "product.html",
       "title": "상품 상세"
      }
     ]
    },
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "detail.html",
       "title": "수업 상세"
      },
      {
       "file": "index.html",
       "title": "공방 수업과 작업실 찾기"
      },
      {
       "file": "mine.html",
       "title": "내 예약"
      },
      {
       "file": "reserve.html",
       "title": "예약하기"
      }
     ]
    },
    {
     "site": "finance",
     "name": "살림",
     "pages": [
      {
       "file": "budget.html",
       "title": "예산"
      },
      {
       "file": "index.html",
       "title": "이번 달"
      },
      {
       "file": "report.html",
       "title": "연간 보고"
      },
      {
       "file": "transactions.html",
       "title": "거래 내역"
      }
     ]
    }
   ]
  },
  {
   "name": "AspectRatio",
   "group": "Layout",
   "summary": "이미지나 동영상이 들어갈 자리를 일정한 비율로 유지하는 상자다. 정사각·4:3·16:9·21:9 비율과 비어 있는 자리 표시를 제공한다.",
   "readme": true,
   "previewHeight": 980,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "index.html",
       "title": "오늘 현황"
      },
      {
       "file": "orders.html",
       "title": "주문"
      },
      {
       "file": "products.html",
       "title": "상품"
      },
      {
       "file": "settings.html",
       "title": "설정"
      }
     ]
    },
    {
     "site": "blog",
     "name": "느린 기록",
     "pages": [
      {
       "file": "about.html",
       "title": "소개"
      },
      {
       "file": "archive.html",
       "title": "보관함"
      },
      {
       "file": "index.html",
       "title": "글"
      },
      {
       "file": "post.html",
       "title": "글"
      }
     ]
    },
    {
     "site": "landing",
     "name": "모아",
     "pages": [
      {
       "file": "index.html",
       "title": "모아"
      }
     ]
    },
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "issues.html",
       "title": "이슈"
      }
     ]
    },
    {
     "site": "store",
     "name": "소담 공방 상점",
     "pages": [
      {
       "file": "cart.html",
       "title": "장바구니"
      },
      {
       "file": "checkout.html",
       "title": "주문하기"
      },
      {
       "file": "index.html",
       "title": "상품"
      },
      {
       "file": "product.html",
       "title": "상품 상세"
      }
     ]
    },
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "index.html",
       "title": "게시판"
      },
      {
       "file": "profile.html",
       "title": "프로필"
      },
      {
       "file": "thread.html",
       "title": "글"
      },
      {
       "file": "write.html",
       "title": "글쓰기"
      }
     ]
    },
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "detail.html",
       "title": "수업 상세"
      },
      {
       "file": "index.html",
       "title": "공방 수업과 작업실 찾기"
      },
      {
       "file": "mine.html",
       "title": "내 예약"
      },
      {
       "file": "reserve.html",
       "title": "예약하기"
      }
     ]
    }
   ]
  },
  {
   "name": "Card",
   "group": "Layout",
   "summary": "내용을 묶는 면. 기본 카드, 눌리는 카드, 움푹한 카드가 있다.",
   "readme": true,
   "previewHeight": 520,
   "thumb": true,
   "usedIn": [
    {
     "site": "blog",
     "name": "느린 기록",
     "pages": [
      {
       "file": "about.html",
       "title": "소개"
      },
      {
       "file": "index.html",
       "title": "글"
      },
      {
       "file": "post.html",
       "title": "글"
      }
     ]
    },
    {
     "site": "landing",
     "name": "모아",
     "pages": [
      {
       "file": "index.html",
       "title": "모아"
      },
      {
       "file": "signup.html",
       "title": "가입"
      }
     ]
    },
    {
     "site": "docs",
     "name": "잇다 문서",
     "pages": [
      {
       "file": "api.html",
       "title": "API 참조"
      },
      {
       "file": "changelog.html",
       "title": "변경 기록"
      },
      {
       "file": "guide.html",
       "title": "반복 알림과 시간대"
      },
      {
       "file": "index.html",
       "title": "설치와 첫 알림"
      }
     ]
    },
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "calendar.html",
       "title": "일정"
      },
      {
       "file": "issues.html",
       "title": "이슈"
      }
     ]
    },
    {
     "site": "store",
     "name": "소담 공방 상점",
     "pages": [
      {
       "file": "index.html",
       "title": "상품"
      }
     ]
    },
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "detail.html",
       "title": "수업 상세"
      },
      {
       "file": "index.html",
       "title": "공방 수업과 작업실 찾기"
      },
      {
       "file": "mine.html",
       "title": "내 예약"
      },
      {
       "file": "reserve.html",
       "title": "예약하기"
      }
     ]
    }
   ]
  },
  {
   "name": "Cluster",
   "group": "Layout",
   "summary": "자식을 가로로 놓다가 폭이 모자라면 다음 줄로 내리는 배치 틀이다.",
   "readme": true,
   "previewHeight": 520,
   "thumb": true,
   "usedIn": [
    {
     "site": "blog",
     "name": "느린 기록",
     "pages": [
      {
       "file": "about.html",
       "title": "소개"
      },
      {
       "file": "archive.html",
       "title": "보관함"
      },
      {
       "file": "index.html",
       "title": "글"
      },
      {
       "file": "post.html",
       "title": "글"
      }
     ]
    },
    {
     "site": "landing",
     "name": "모아",
     "pages": [
      {
       "file": "index.html",
       "title": "모아"
      },
      {
       "file": "signup.html",
       "title": "가입"
      }
     ]
    },
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "calendar.html",
       "title": "일정"
      },
      {
       "file": "index.html",
       "title": "내 할 일"
      },
      {
       "file": "issues.html",
       "title": "이슈"
      },
      {
       "file": "team.html",
       "title": "팀원"
      }
     ]
    },
    {
     "site": "store",
     "name": "소담 공방 상점",
     "pages": [
      {
       "file": "checkout.html",
       "title": "주문하기"
      }
     ]
    },
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "index.html",
       "title": "게시판"
      },
      {
       "file": "profile.html",
       "title": "프로필"
      },
      {
       "file": "thread.html",
       "title": "글"
      },
      {
       "file": "write.html",
       "title": "글쓰기"
      }
     ]
    },
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "detail.html",
       "title": "수업 상세"
      },
      {
       "file": "index.html",
       "title": "공방 수업과 작업실 찾기"
      },
      {
       "file": "mine.html",
       "title": "내 예약"
      },
      {
       "file": "reserve.html",
       "title": "예약하기"
      }
     ]
    },
    {
     "site": "finance",
     "name": "살림",
     "pages": [
      {
       "file": "transactions.html",
       "title": "거래 내역"
      }
     ]
    }
   ]
  },
  {
   "name": "Container",
   "group": "Layout",
   "summary": "본문 폭을 제한하고 가운데에 놓는 상자다. 좌우 여백은 「쪽 여백(`--page-gutter`)」과 「본문 최대 폭(`content-max`, 1200px)을 넘는 만큼의 절반」 중 큰 값이다. 그래서 안쪽 폭은 넓은 화면에서 1200px이고, 좁은 화면에서는 쪽 여백만 남는다.",
   "readme": true,
   "previewHeight": 520,
   "thumb": true,
   "usedIn": [
    {
     "site": "blog",
     "name": "느린 기록",
     "pages": [
      {
       "file": "about.html",
       "title": "소개"
      },
      {
       "file": "archive.html",
       "title": "보관함"
      },
      {
       "file": "index.html",
       "title": "글"
      },
      {
       "file": "post.html",
       "title": "글"
      }
     ]
    },
    {
     "site": "landing",
     "name": "모아",
     "pages": [
      {
       "file": "index.html",
       "title": "모아"
      }
     ]
    },
    {
     "site": "store",
     "name": "소담 공방 상점",
     "pages": [
      {
       "file": "cart.html",
       "title": "장바구니"
      },
      {
       "file": "checkout.html",
       "title": "주문하기"
      },
      {
       "file": "index.html",
       "title": "상품"
      },
      {
       "file": "product.html",
       "title": "상품 상세"
      }
     ]
    },
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "index.html",
       "title": "게시판"
      },
      {
       "file": "profile.html",
       "title": "프로필"
      },
      {
       "file": "thread.html",
       "title": "글"
      },
      {
       "file": "write.html",
       "title": "글쓰기"
      }
     ]
    },
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "detail.html",
       "title": "수업 상세"
      },
      {
       "file": "index.html",
       "title": "공방 수업과 작업실 찾기"
      },
      {
       "file": "mine.html",
       "title": "내 예약"
      },
      {
       "file": "reserve.html",
       "title": "예약하기"
      }
     ]
    }
   ]
  },
  {
   "name": "Divider",
   "group": "Layout",
   "summary": "영역과 항목을 가르는 선이다. 가로, 세로, 글자가 든 선이 있다.",
   "readme": true,
   "previewHeight": 520,
   "thumb": true,
   "usedIn": [
    {
     "site": "blog",
     "name": "느린 기록",
     "pages": [
      {
       "file": "index.html",
       "title": "글"
      }
     ]
    },
    {
     "site": "landing",
     "name": "모아",
     "pages": [
      {
       "file": "index.html",
       "title": "모아"
      },
      {
       "file": "signup.html",
       "title": "가입"
      }
     ]
    }
   ]
  },
  {
   "name": "FormLayout",
   "group": "Layout",
   "summary": "폼 칸을 쌓고 묶고 나란히 놓고, 아래 제출 줄과 오류 요약까지 한 틀로 다루는 배치 틀이다.",
   "readme": true,
   "previewHeight": 900,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "settings.html",
       "title": "설정"
      }
     ]
    },
    {
     "site": "blog",
     "name": "느린 기록",
     "pages": [
      {
       "file": "about.html",
       "title": "소개"
      },
      {
       "file": "post.html",
       "title": "글"
      }
     ]
    },
    {
     "site": "landing",
     "name": "모아",
     "pages": [
      {
       "file": "index.html",
       "title": "모아"
      },
      {
       "file": "signup.html",
       "title": "가입"
      }
     ]
    },
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "issues.html",
       "title": "이슈"
      },
      {
       "file": "team.html",
       "title": "팀원"
      }
     ]
    },
    {
     "site": "store",
     "name": "소담 공방 상점",
     "pages": [
      {
       "file": "checkout.html",
       "title": "주문하기"
      }
     ]
    },
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "profile.html",
       "title": "프로필"
      },
      {
       "file": "thread.html",
       "title": "글"
      },
      {
       "file": "write.html",
       "title": "글쓰기"
      }
     ]
    },
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "reserve.html",
       "title": "예약하기"
      }
     ]
    },
    {
     "site": "finance",
     "name": "살림",
     "pages": [
      {
       "file": "budget.html",
       "title": "예산"
      },
      {
       "file": "transactions.html",
       "title": "거래 내역"
      }
     ]
    }
   ]
  },
  {
   "name": "Frame",
   "group": "Layout",
   "summary": "화면을 머리·탐색·목록·본문·옆 칸·아래 줄 여섯 영역으로 나누는 영역 틀이다. 영역을 격자 하나에 놓고 접기·스크롤·붙기·겹침 순서를 틀이 한 번만 계산한다. 배치마다 다른 것은 「영역이 어느 칸에 걸치나」 한 값뿐이다.",
   "readme": true,
   "previewHeight": 1400,
   "thumb": true,
   "usedIn": []
  },
  {
   "name": "Grid",
   "group": "Layout",
   "summary": "열 격자다. 고정 열, 자동 열, 칸 걸치기를 갖고 768px 미만에서는 한 열이 된다.",
   "readme": true,
   "previewHeight": 640,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "index.html",
       "title": "오늘 현황"
      }
     ]
    },
    {
     "site": "blog",
     "name": "느린 기록",
     "pages": [
      {
       "file": "post.html",
       "title": "글"
      }
     ]
    },
    {
     "site": "landing",
     "name": "모아",
     "pages": [
      {
       "file": "index.html",
       "title": "모아"
      }
     ]
    },
    {
     "site": "docs",
     "name": "잇다 문서",
     "pages": [
      {
       "file": "api.html",
       "title": "API 참조"
      },
      {
       "file": "changelog.html",
       "title": "변경 기록"
      },
      {
       "file": "guide.html",
       "title": "반복 알림과 시간대"
      },
      {
       "file": "index.html",
       "title": "설치와 첫 알림"
      }
     ]
    },
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "calendar.html",
       "title": "일정"
      },
      {
       "file": "index.html",
       "title": "내 할 일"
      },
      {
       "file": "issues.html",
       "title": "이슈"
      }
     ]
    },
    {
     "site": "store",
     "name": "소담 공방 상점",
     "pages": [
      {
       "file": "cart.html",
       "title": "장바구니"
      },
      {
       "file": "checkout.html",
       "title": "주문하기"
      },
      {
       "file": "index.html",
       "title": "상품"
      },
      {
       "file": "product.html",
       "title": "상품 상세"
      }
     ]
    },
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "index.html",
       "title": "게시판"
      },
      {
       "file": "profile.html",
       "title": "프로필"
      },
      {
       "file": "thread.html",
       "title": "글"
      }
     ]
    },
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "detail.html",
       "title": "수업 상세"
      },
      {
       "file": "index.html",
       "title": "공방 수업과 작업실 찾기"
      },
      {
       "file": "reserve.html",
       "title": "예약하기"
      }
     ]
    },
    {
     "site": "finance",
     "name": "살림",
     "pages": [
      {
       "file": "budget.html",
       "title": "예산"
      },
      {
       "file": "index.html",
       "title": "이번 달"
      },
      {
       "file": "report.html",
       "title": "연간 보고"
      },
      {
       "file": "transactions.html",
       "title": "거래 내역"
      }
     ]
    }
   ]
  },
  {
   "name": "Lines",
   "group": "Layout",
   "summary": "쪽 여백과 본문 최대 폭을 세 줄 이름(끝에서 끝 `bleed`, 본문 폭 `content`, 글 폭 `text`)으로 주는 폭 선이다. 좌우 여백 식 「쪽 여백과 (폭 − 최대 폭) ÷ 2 중 큰 값」이 이 한 곳에만 있다.",
   "readme": true,
   "previewHeight": 720,
   "thumb": true,
   "usedIn": []
  },
  {
   "name": "Link",
   "group": "Layout",
   "summary": "글 안에서 다른 곳으로 이어 주는 링크. 색은 `accent-text`이고 밑줄은 올리거나 포커스할 때만 나온다.",
   "readme": true,
   "previewHeight": 300,
   "thumb": true,
   "usedIn": [
    {
     "site": "blog",
     "name": "느린 기록",
     "pages": [
      {
       "file": "about.html",
       "title": "소개"
      },
      {
       "file": "archive.html",
       "title": "보관함"
      },
      {
       "file": "index.html",
       "title": "글"
      },
      {
       "file": "post.html",
       "title": "글"
      }
     ]
    },
    {
     "site": "landing",
     "name": "모아",
     "pages": [
      {
       "file": "index.html",
       "title": "모아"
      }
     ]
    },
    {
     "site": "docs",
     "name": "잇다 문서",
     "pages": [
      {
       "file": "api.html",
       "title": "API 참조"
      }
     ]
    },
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "calendar.html",
       "title": "일정"
      },
      {
       "file": "index.html",
       "title": "내 할 일"
      },
      {
       "file": "issues.html",
       "title": "이슈"
      },
      {
       "file": "team.html",
       "title": "팀원"
      }
     ]
    },
    {
     "site": "store",
     "name": "소담 공방 상점",
     "pages": [
      {
       "file": "cart.html",
       "title": "장바구니"
      },
      {
       "file": "checkout.html",
       "title": "주문하기"
      },
      {
       "file": "index.html",
       "title": "상품"
      },
      {
       "file": "product.html",
       "title": "상품 상세"
      }
     ]
    },
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "index.html",
       "title": "게시판"
      },
      {
       "file": "profile.html",
       "title": "프로필"
      },
      {
       "file": "thread.html",
       "title": "글"
      },
      {
       "file": "write.html",
       "title": "글쓰기"
      }
     ]
    },
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "mine.html",
       "title": "내 예약"
      }
     ]
    },
    {
     "site": "finance",
     "name": "살림",
     "pages": [
      {
       "file": "index.html",
       "title": "이번 달"
      }
     ]
    }
   ]
  },
  {
   "name": "Page",
   "group": "Layout",
   "summary": "쪽의 위·아래·좌우 여백과 큰 덩어리 사이 간격을 주는 쪽 틀(`ui-page`)이다. 같은 폴더에 쪽 머리(`ui-page-header`)·띠(`ui-band`)·왼쪽 탐색 틀(`ui-page-shell`)이 있다.",
   "readme": true,
   "previewHeight": 900,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "index.html",
       "title": "오늘 현황"
      },
      {
       "file": "orders.html",
       "title": "주문"
      },
      {
       "file": "products.html",
       "title": "상품"
      },
      {
       "file": "settings.html",
       "title": "설정"
      }
     ]
    },
    {
     "site": "blog",
     "name": "느린 기록",
     "pages": [
      {
       "file": "about.html",
       "title": "소개"
      },
      {
       "file": "archive.html",
       "title": "보관함"
      },
      {
       "file": "index.html",
       "title": "글"
      },
      {
       "file": "post.html",
       "title": "글"
      }
     ]
    },
    {
     "site": "landing",
     "name": "모아",
     "pages": [
      {
       "file": "index.html",
       "title": "모아"
      },
      {
       "file": "signup.html",
       "title": "가입"
      }
     ]
    },
    {
     "site": "docs",
     "name": "잇다 문서",
     "pages": [
      {
       "file": "api.html",
       "title": "API 참조"
      },
      {
       "file": "changelog.html",
       "title": "변경 기록"
      },
      {
       "file": "guide.html",
       "title": "반복 알림과 시간대"
      },
      {
       "file": "index.html",
       "title": "설치와 첫 알림"
      }
     ]
    },
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "calendar.html",
       "title": "일정"
      },
      {
       "file": "index.html",
       "title": "내 할 일"
      },
      {
       "file": "issues.html",
       "title": "이슈"
      },
      {
       "file": "team.html",
       "title": "팀원"
      }
     ]
    },
    {
     "site": "store",
     "name": "소담 공방 상점",
     "pages": [
      {
       "file": "cart.html",
       "title": "장바구니"
      },
      {
       "file": "checkout.html",
       "title": "주문하기"
      },
      {
       "file": "index.html",
       "title": "상품"
      },
      {
       "file": "product.html",
       "title": "상품 상세"
      }
     ]
    },
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "index.html",
       "title": "게시판"
      },
      {
       "file": "profile.html",
       "title": "프로필"
      },
      {
       "file": "thread.html",
       "title": "글"
      },
      {
       "file": "write.html",
       "title": "글쓰기"
      }
     ]
    },
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "detail.html",
       "title": "수업 상세"
      },
      {
       "file": "index.html",
       "title": "공방 수업과 작업실 찾기"
      },
      {
       "file": "mine.html",
       "title": "내 예약"
      },
      {
       "file": "reserve.html",
       "title": "예약하기"
      }
     ]
    },
    {
     "site": "finance",
     "name": "살림",
     "pages": [
      {
       "file": "budget.html",
       "title": "예산"
      },
      {
       "file": "index.html",
       "title": "이번 달"
      },
      {
       "file": "report.html",
       "title": "연간 보고"
      },
      {
       "file": "transactions.html",
       "title": "거래 내역"
      }
     ]
    }
   ]
  },
  {
   "name": "ScrollArea",
   "group": "Layout",
   "summary": "제한된 높이나 너비 안에서 내용을 스크롤하는 영역이다. 얇은 스크롤바와 가장자리 선으로 아직 남은 내용이 있는지 표시한다.",
   "readme": true,
   "previewHeight": 700,
   "thumb": true,
   "usedIn": [
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "issues.html",
       "title": "이슈"
      }
     ]
    }
   ]
  },
  {
   "name": "Section",
   "group": "Layout",
   "summary": "화면 안의 절 머리. 제목과 건수, 보조 문장, 오른쪽 동작 단추를 한 줄에 묶는다.",
   "readme": true,
   "previewHeight": 520,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "index.html",
       "title": "오늘 현황"
      },
      {
       "file": "orders.html",
       "title": "주문"
      },
      {
       "file": "settings.html",
       "title": "설정"
      }
     ]
    },
    {
     "site": "blog",
     "name": "느린 기록",
     "pages": [
      {
       "file": "about.html",
       "title": "소개"
      },
      {
       "file": "archive.html",
       "title": "보관함"
      },
      {
       "file": "index.html",
       "title": "글"
      },
      {
       "file": "post.html",
       "title": "글"
      }
     ]
    },
    {
     "site": "landing",
     "name": "모아",
     "pages": [
      {
       "file": "index.html",
       "title": "모아"
      }
     ]
    },
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "calendar.html",
       "title": "일정"
      },
      {
       "file": "index.html",
       "title": "내 할 일"
      },
      {
       "file": "issues.html",
       "title": "이슈"
      },
      {
       "file": "team.html",
       "title": "팀원"
      }
     ]
    },
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "index.html",
       "title": "게시판"
      },
      {
       "file": "profile.html",
       "title": "프로필"
      },
      {
       "file": "thread.html",
       "title": "글"
      }
     ]
    },
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "detail.html",
       "title": "수업 상세"
      },
      {
       "file": "index.html",
       "title": "공방 수업과 작업실 찾기"
      },
      {
       "file": "mine.html",
       "title": "내 예약"
      }
     ]
    },
    {
     "site": "finance",
     "name": "살림",
     "pages": [
      {
       "file": "budget.html",
       "title": "예산"
      },
      {
       "file": "index.html",
       "title": "이번 달"
      },
      {
       "file": "report.html",
       "title": "연간 보고"
      },
      {
       "file": "transactions.html",
       "title": "거래 내역"
      }
     ]
    }
   ]
  },
  {
   "name": "Stack",
   "group": "Layout",
   "summary": "자식을 세로로 쌓고 간격을 부모의 `gap`으로 주는 배치 틀이다.",
   "readme": true,
   "previewHeight": 520,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "index.html",
       "title": "오늘 현황"
      },
      {
       "file": "orders.html",
       "title": "주문"
      },
      {
       "file": "products.html",
       "title": "상품"
      },
      {
       "file": "settings.html",
       "title": "설정"
      }
     ]
    },
    {
     "site": "blog",
     "name": "느린 기록",
     "pages": [
      {
       "file": "about.html",
       "title": "소개"
      },
      {
       "file": "archive.html",
       "title": "보관함"
      },
      {
       "file": "index.html",
       "title": "글"
      },
      {
       "file": "post.html",
       "title": "글"
      }
     ]
    },
    {
     "site": "landing",
     "name": "모아",
     "pages": [
      {
       "file": "index.html",
       "title": "모아"
      },
      {
       "file": "signup.html",
       "title": "가입"
      }
     ]
    },
    {
     "site": "docs",
     "name": "잇다 문서",
     "pages": [
      {
       "file": "api.html",
       "title": "API 참조"
      },
      {
       "file": "changelog.html",
       "title": "변경 기록"
      },
      {
       "file": "guide.html",
       "title": "반복 알림과 시간대"
      },
      {
       "file": "index.html",
       "title": "설치와 첫 알림"
      }
     ]
    },
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "calendar.html",
       "title": "일정"
      },
      {
       "file": "index.html",
       "title": "내 할 일"
      },
      {
       "file": "issues.html",
       "title": "이슈"
      },
      {
       "file": "team.html",
       "title": "팀원"
      }
     ]
    },
    {
     "site": "store",
     "name": "소담 공방 상점",
     "pages": [
      {
       "file": "cart.html",
       "title": "장바구니"
      },
      {
       "file": "checkout.html",
       "title": "주문하기"
      },
      {
       "file": "index.html",
       "title": "상품"
      },
      {
       "file": "product.html",
       "title": "상품 상세"
      }
     ]
    },
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "index.html",
       "title": "게시판"
      },
      {
       "file": "profile.html",
       "title": "프로필"
      },
      {
       "file": "thread.html",
       "title": "글"
      },
      {
       "file": "write.html",
       "title": "글쓰기"
      }
     ]
    },
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "detail.html",
       "title": "수업 상세"
      },
      {
       "file": "index.html",
       "title": "공방 수업과 작업실 찾기"
      },
      {
       "file": "mine.html",
       "title": "내 예약"
      },
      {
       "file": "reserve.html",
       "title": "예약하기"
      }
     ]
    },
    {
     "site": "finance",
     "name": "살림",
     "pages": [
      {
       "file": "budget.html",
       "title": "예산"
      },
      {
       "file": "index.html",
       "title": "이번 달"
      },
      {
       "file": "report.html",
       "title": "연간 보고"
      },
      {
       "file": "transactions.html",
       "title": "거래 내역"
      }
     ]
    }
   ]
  },
  {
   "name": "Table",
   "group": "Layout",
   "summary": "행과 열로 읽는 데이터 표의 마크업 층. 행 높이, 고정 열, 선택·동작·펼침 열, 정렬 머리, 불러오는 중과 빈 상태까지 클래스로 입힌다. 표는 읽기용이다 — 찾기·고르기·쪽 나눔이 필요하면 `DataTable`을 쓴다.",
   "readme": true,
   "previewHeight": 1560,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "index.html",
       "title": "오늘 현황"
      },
      {
       "file": "orders.html",
       "title": "주문"
      },
      {
       "file": "products.html",
       "title": "상품"
      }
     ]
    },
    {
     "site": "landing",
     "name": "모아",
     "pages": [
      {
       "file": "index.html",
       "title": "모아"
      }
     ]
    },
    {
     "site": "docs",
     "name": "잇다 문서",
     "pages": [
      {
       "file": "api.html",
       "title": "API 참조"
      }
     ]
    },
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "index.html",
       "title": "내 할 일"
      },
      {
       "file": "issues.html",
       "title": "이슈"
      },
      {
       "file": "team.html",
       "title": "팀원"
      }
     ]
    },
    {
     "site": "finance",
     "name": "살림",
     "pages": [
      {
       "file": "budget.html",
       "title": "예산"
      },
      {
       "file": "index.html",
       "title": "이번 달"
      },
      {
       "file": "report.html",
       "title": "연간 보고"
      },
      {
       "file": "transactions.html",
       "title": "거래 내역"
      }
     ]
    }
   ]
  },
  {
   "name": "Tabs",
   "group": "Layout",
   "summary": "같은 자리의 내용을 바꾸는 탭. 밑줄 탭과 분할 단추 두 모양이 있다.",
   "readme": true,
   "previewHeight": 340,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "orders.html",
       "title": "주문"
      }
     ]
    },
    {
     "site": "docs",
     "name": "잇다 문서",
     "pages": [
      {
       "file": "index.html",
       "title": "설치와 첫 알림"
      }
     ]
    },
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "index.html",
       "title": "게시판"
      },
      {
       "file": "profile.html",
       "title": "프로필"
      }
     ]
    },
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "mine.html",
       "title": "내 예약"
      }
     ]
    }
   ]
  },
  {
   "name": "Breadcrumb",
   "group": "Navigation",
   "summary": "현재 위치까지의 경로를 앞에서부터 보여 주고, 앞 항목으로 돌아가는 링크가 된다.",
   "readme": true,
   "previewHeight": 300,
   "thumb": true,
   "usedIn": [
    {
     "site": "blog",
     "name": "느린 기록",
     "pages": [
      {
       "file": "post.html",
       "title": "글"
      }
     ]
    },
    {
     "site": "docs",
     "name": "잇다 문서",
     "pages": [
      {
       "file": "api.html",
       "title": "API 참조"
      },
      {
       "file": "changelog.html",
       "title": "변경 기록"
      },
      {
       "file": "guide.html",
       "title": "반복 알림과 시간대"
      },
      {
       "file": "index.html",
       "title": "설치와 첫 알림"
      }
     ]
    },
    {
     "site": "store",
     "name": "소담 공방 상점",
     "pages": [
      {
       "file": "product.html",
       "title": "상품 상세"
      }
     ]
    },
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "thread.html",
       "title": "글"
      }
     ]
    },
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "detail.html",
       "title": "수업 상세"
      }
     ]
    }
   ]
  },
  {
   "name": "MobileNav",
   "group": "Navigation",
   "summary": "휴대폰 아래 탭 막대와, 위쪽 막대의 메뉴 단추로 여는 전체 화면 메뉴다.",
   "readme": true,
   "previewHeight": 1300,
   "thumb": true,
   "usedIn": [
    {
     "site": "blog",
     "name": "느린 기록",
     "pages": [
      {
       "file": "about.html",
       "title": "소개"
      },
      {
       "file": "archive.html",
       "title": "보관함"
      },
      {
       "file": "index.html",
       "title": "글"
      },
      {
       "file": "post.html",
       "title": "글"
      }
     ]
    },
    {
     "site": "landing",
     "name": "모아",
     "pages": [
      {
       "file": "index.html",
       "title": "모아"
      }
     ]
    },
    {
     "site": "store",
     "name": "소담 공방 상점",
     "pages": [
      {
       "file": "cart.html",
       "title": "장바구니"
      },
      {
       "file": "checkout.html",
       "title": "주문하기"
      },
      {
       "file": "index.html",
       "title": "상품"
      },
      {
       "file": "product.html",
       "title": "상품 상세"
      }
     ]
    },
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "index.html",
       "title": "게시판"
      },
      {
       "file": "profile.html",
       "title": "프로필"
      },
      {
       "file": "thread.html",
       "title": "글"
      },
      {
       "file": "write.html",
       "title": "글쓰기"
      }
     ]
    },
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "detail.html",
       "title": "수업 상세"
      },
      {
       "file": "index.html",
       "title": "공방 수업과 작업실 찾기"
      },
      {
       "file": "mine.html",
       "title": "내 예약"
      },
      {
       "file": "reserve.html",
       "title": "예약하기"
      }
     ]
    }
   ]
  },
  {
   "name": "Pagination",
   "group": "Navigation",
   "summary": "긴 목록을 쪽으로 나눠 넘기는 단추 묶음. 쪽 번호형과, 건수 글자와 이전·다음만 두는 작은 형이 있다.",
   "readme": true,
   "previewHeight": 330,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "orders.html",
       "title": "주문"
      },
      {
       "file": "products.html",
       "title": "상품"
      }
     ]
    },
    {
     "site": "blog",
     "name": "느린 기록",
     "pages": [
      {
       "file": "index.html",
       "title": "글"
      }
     ]
    },
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "issues.html",
       "title": "이슈"
      }
     ]
    },
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "index.html",
       "title": "게시판"
      }
     ]
    },
    {
     "site": "finance",
     "name": "살림",
     "pages": [
      {
       "file": "transactions.html",
       "title": "거래 내역"
      }
     ]
    }
   ]
  },
  {
   "name": "SectionSummary",
   "group": "Navigation",
   "summary": "이 화면의 절마다 몇 건이 있는지 보이고, 누르면 그 절로 가는 목차 타일 줄이다.",
   "readme": true,
   "previewHeight": 560,
   "thumb": true,
   "usedIn": []
  },
  {
   "name": "SidebarNav",
   "group": "Navigation",
   "summary": "앱 왼쪽에 고정되는 내비게이션. 서비스 이름, 묶음 머리, 항목, 접히는 하위 목록으로 이루어진다.",
   "readme": true,
   "previewHeight": 620,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "index.html",
       "title": "오늘 현황"
      },
      {
       "file": "orders.html",
       "title": "주문"
      },
      {
       "file": "products.html",
       "title": "상품"
      },
      {
       "file": "settings.html",
       "title": "설정"
      }
     ]
    },
    {
     "site": "docs",
     "name": "잇다 문서",
     "pages": [
      {
       "file": "api.html",
       "title": "API 참조"
      },
      {
       "file": "changelog.html",
       "title": "변경 기록"
      },
      {
       "file": "guide.html",
       "title": "반복 알림과 시간대"
      },
      {
       "file": "index.html",
       "title": "설치와 첫 알림"
      }
     ]
    },
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "calendar.html",
       "title": "일정"
      },
      {
       "file": "index.html",
       "title": "내 할 일"
      },
      {
       "file": "issues.html",
       "title": "이슈"
      },
      {
       "file": "team.html",
       "title": "팀원"
      }
     ]
    },
    {
     "site": "finance",
     "name": "살림",
     "pages": [
      {
       "file": "budget.html",
       "title": "예산"
      },
      {
       "file": "index.html",
       "title": "이번 달"
      },
      {
       "file": "report.html",
       "title": "연간 보고"
      },
      {
       "file": "transactions.html",
       "title": "거래 내역"
      }
     ]
    }
   ]
  },
  {
   "name": "Stepper",
   "group": "Navigation",
   "summary": "여러 단계로 된 흐름(가입·결제)에서 지금 어디인지 보여 주는 진행 표시.",
   "readme": true,
   "previewHeight": 560,
   "thumb": true,
   "usedIn": [
    {
     "site": "landing",
     "name": "모아",
     "pages": [
      {
       "file": "index.html",
       "title": "모아"
      },
      {
       "file": "signup.html",
       "title": "가입"
      }
     ]
    },
    {
     "site": "store",
     "name": "소담 공방 상점",
     "pages": [
      {
       "file": "checkout.html",
       "title": "주문하기"
      }
     ]
    },
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "reserve.html",
       "title": "예약하기"
      }
     ]
    }
   ]
  },
  {
   "name": "TableOfContents",
   "group": "Navigation",
   "summary": "쪽 안의 절로 건너가는 목차다. 넓은 폭에서는 본문 옆에 붙어 따라오며 지금 읽는 절을 표시하고, 좁은 폭에서는 본문 위의 접힌 단추 한 줄이 된다.",
   "readme": true,
   "previewHeight": 620,
   "thumb": true,
   "usedIn": [
    {
     "site": "blog",
     "name": "느린 기록",
     "pages": [
      {
       "file": "post.html",
       "title": "글"
      }
     ]
    },
    {
     "site": "docs",
     "name": "잇다 문서",
     "pages": [
      {
       "file": "api.html",
       "title": "API 참조"
      },
      {
       "file": "changelog.html",
       "title": "변경 기록"
      },
      {
       "file": "guide.html",
       "title": "반복 알림과 시간대"
      },
      {
       "file": "index.html",
       "title": "설치와 첫 알림"
      }
     ]
    }
   ]
  },
  {
   "name": "TopNav",
   "group": "Navigation",
   "summary": "서비스 이름·주요 링크·동작을 가로로 놓은 위쪽 내비게이션 막대다. 스크롤하면 그림자가 생긴다.",
   "readme": true,
   "previewHeight": 720,
   "thumb": true,
   "usedIn": [
    {
     "site": "blog",
     "name": "느린 기록",
     "pages": [
      {
       "file": "about.html",
       "title": "소개"
      },
      {
       "file": "archive.html",
       "title": "보관함"
      },
      {
       "file": "index.html",
       "title": "글"
      },
      {
       "file": "post.html",
       "title": "글"
      }
     ]
    },
    {
     "site": "landing",
     "name": "모아",
     "pages": [
      {
       "file": "index.html",
       "title": "모아"
      },
      {
       "file": "signup.html",
       "title": "가입"
      }
     ]
    },
    {
     "site": "docs",
     "name": "잇다 문서",
     "pages": [
      {
       "file": "api.html",
       "title": "API 참조"
      },
      {
       "file": "changelog.html",
       "title": "변경 기록"
      },
      {
       "file": "guide.html",
       "title": "반복 알림과 시간대"
      },
      {
       "file": "index.html",
       "title": "설치와 첫 알림"
      }
     ]
    },
    {
     "site": "store",
     "name": "소담 공방 상점",
     "pages": [
      {
       "file": "cart.html",
       "title": "장바구니"
      },
      {
       "file": "checkout.html",
       "title": "주문하기"
      },
      {
       "file": "index.html",
       "title": "상품"
      },
      {
       "file": "product.html",
       "title": "상품 상세"
      }
     ]
    },
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "index.html",
       "title": "게시판"
      },
      {
       "file": "profile.html",
       "title": "프로필"
      },
      {
       "file": "thread.html",
       "title": "글"
      },
      {
       "file": "write.html",
       "title": "글쓰기"
      }
     ]
    },
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "detail.html",
       "title": "수업 상세"
      },
      {
       "file": "index.html",
       "title": "공방 수업과 작업실 찾기"
      },
      {
       "file": "mine.html",
       "title": "내 예약"
      },
      {
       "file": "reserve.html",
       "title": "예약하기"
      }
     ]
    }
   ]
  },
  {
   "name": "ActionBar",
   "group": "Actions",
   "summary": "화면의 주 동작 단추 1~2개를 담는 줄이다. 768px 이상에서는 오른쪽 정렬한 단추 줄이고, 768px 미만에서는 화면 바닥에 붙는다.",
   "readme": true,
   "previewHeight": 720,
   "thumb": true,
   "usedIn": [
    {
     "site": "store",
     "name": "소담 공방 상점",
     "pages": [
      {
       "file": "product.html",
       "title": "상품 상세"
      }
     ]
    }
   ]
  },
  {
   "name": "Button",
   "group": "Actions",
   "summary": "동작을 일으키는 단추. 주·키·보조·글자·아이콘 도구·위험 여섯 변형과 세 크기, 아이콘 단추, 불러오는 중 상태가 있다.",
   "readme": true,
   "previewHeight": 400,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "index.html",
       "title": "오늘 현황"
      },
      {
       "file": "orders.html",
       "title": "주문"
      },
      {
       "file": "products.html",
       "title": "상품"
      },
      {
       "file": "settings.html",
       "title": "설정"
      }
     ]
    },
    {
     "site": "blog",
     "name": "느린 기록",
     "pages": [
      {
       "file": "about.html",
       "title": "소개"
      },
      {
       "file": "archive.html",
       "title": "보관함"
      },
      {
       "file": "index.html",
       "title": "글"
      },
      {
       "file": "post.html",
       "title": "글"
      }
     ]
    },
    {
     "site": "landing",
     "name": "모아",
     "pages": [
      {
       "file": "index.html",
       "title": "모아"
      },
      {
       "file": "signup.html",
       "title": "가입"
      }
     ]
    },
    {
     "site": "docs",
     "name": "잇다 문서",
     "pages": [
      {
       "file": "api.html",
       "title": "API 참조"
      },
      {
       "file": "changelog.html",
       "title": "변경 기록"
      },
      {
       "file": "guide.html",
       "title": "반복 알림과 시간대"
      },
      {
       "file": "index.html",
       "title": "설치와 첫 알림"
      }
     ]
    },
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "calendar.html",
       "title": "일정"
      },
      {
       "file": "index.html",
       "title": "내 할 일"
      },
      {
       "file": "issues.html",
       "title": "이슈"
      },
      {
       "file": "team.html",
       "title": "팀원"
      }
     ]
    },
    {
     "site": "store",
     "name": "소담 공방 상점",
     "pages": [
      {
       "file": "cart.html",
       "title": "장바구니"
      },
      {
       "file": "checkout.html",
       "title": "주문하기"
      },
      {
       "file": "index.html",
       "title": "상품"
      },
      {
       "file": "product.html",
       "title": "상품 상세"
      }
     ]
    },
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "index.html",
       "title": "게시판"
      },
      {
       "file": "profile.html",
       "title": "프로필"
      },
      {
       "file": "thread.html",
       "title": "글"
      },
      {
       "file": "write.html",
       "title": "글쓰기"
      }
     ]
    },
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "detail.html",
       "title": "수업 상세"
      },
      {
       "file": "index.html",
       "title": "공방 수업과 작업실 찾기"
      },
      {
       "file": "mine.html",
       "title": "내 예약"
      },
      {
       "file": "reserve.html",
       "title": "예약하기"
      }
     ]
    },
    {
     "site": "finance",
     "name": "살림",
     "pages": [
      {
       "file": "budget.html",
       "title": "예산"
      },
      {
       "file": "index.html",
       "title": "이번 달"
      },
      {
       "file": "report.html",
       "title": "연간 보고"
      },
      {
       "file": "transactions.html",
       "title": "거래 내역"
      }
     ]
    }
   ]
  },
  {
   "name": "ButtonGroup",
   "group": "Actions",
   "summary": "이음매를 붙인 단추 묶음. 같은 종류의 동작 둘셋이나 분할 단추(주 동작 + 갈매기 Menu)에 쓴다.",
   "readme": true,
   "previewHeight": 520,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "orders.html",
       "title": "주문"
      }
     ]
    }
   ]
  },
  {
   "name": "CopyButton",
   "group": "Actions",
   "summary": "이름·값 옆에 붙는 작은 복사 단추다. 누르면 글자를 클립보드에 넣고, 아이콘이 체크로 바뀌며 단추 위에 「복사했습니다」가 잠깐 뜬다.",
   "readme": true,
   "previewHeight": 420,
   "thumb": true,
   "usedIn": []
  },
  {
   "name": "SegmentedControl",
   "group": "Actions",
   "summary": "값 하나를 고르는 알약 선택 칸. 고른 칸으로 흰 알약이 미끄러진다.",
   "readme": true,
   "previewHeight": 520,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "orders.html",
       "title": "주문"
      }
     ]
    },
    {
     "site": "landing",
     "name": "모아",
     "pages": [
      {
       "file": "index.html",
       "title": "모아"
      },
      {
       "file": "signup.html",
       "title": "가입"
      }
     ]
    },
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "issues.html",
       "title": "이슈"
      }
     ]
    },
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "index.html",
       "title": "게시판"
      },
      {
       "file": "write.html",
       "title": "글쓰기"
      }
     ]
    },
    {
     "site": "finance",
     "name": "살림",
     "pages": [
      {
       "file": "transactions.html",
       "title": "거래 내역"
      }
     ]
    }
   ]
  },
  {
   "name": "ToggleButton",
   "group": "Actions",
   "summary": "켜고 끄는 단추. 굵게·즐겨찾기처럼 눌러 두면 그 상태가 남는 동작에 쓴다.",
   "readme": true,
   "previewHeight": 440,
   "thumb": true,
   "usedIn": [
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "thread.html",
       "title": "글"
      }
     ]
    },
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "index.html",
       "title": "공방 수업과 작업실 찾기"
      }
     ]
    }
   ]
  },
  {
   "name": "ToggleGroup",
   "group": "Actions",
   "summary": "토글 단추를 묶어 여러 개를 켜거나 하나만 켜게 하는 묶음. 체크 성격과 라디오 성격 두 모드가 있다.",
   "readme": true,
   "previewHeight": 520,
   "thumb": true,
   "usedIn": [
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "index.html",
       "title": "공방 수업과 작업실 찾기"
      }
     ]
    }
   ]
  },
  {
   "name": "Toolbar",
   "group": "Actions",
   "summary": "편집기 같은 화면의 도구 막대. 화살표 키로 옮기고, 넘치면 뒤쪽 묶음이 「더보기」 메뉴로 접힌다.",
   "readme": true,
   "previewHeight": 560,
   "thumb": true,
   "usedIn": [
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "write.html",
       "title": "글쓰기"
      }
     ]
    }
   ]
  },
  {
   "name": "Calendar",
   "group": "Forms",
   "summary": "달 단위로 날짜를 보여 주고 하나 또는 기간을 고르게 하는 달력이다.",
   "readme": true,
   "previewHeight": 860,
   "thumb": true,
   "usedIn": [
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "calendar.html",
       "title": "일정"
      }
     ]
    },
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "detail.html",
       "title": "수업 상세"
      }
     ]
    }
   ]
  },
  {
   "name": "Checkbox",
   "group": "Forms",
   "summary": "여럿을 켜고 끄는 상자. 켜짐·꺼짐·일부 선택이 있고 묶음(`fieldset`)으로도 쓴다.",
   "readme": true,
   "previewHeight": 560,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "orders.html",
       "title": "주문"
      }
     ]
    },
    {
     "site": "blog",
     "name": "느린 기록",
     "pages": [
      {
       "file": "about.html",
       "title": "소개"
      },
      {
       "file": "post.html",
       "title": "글"
      }
     ]
    },
    {
     "site": "landing",
     "name": "모아",
     "pages": [
      {
       "file": "index.html",
       "title": "모아"
      },
      {
       "file": "signup.html",
       "title": "가입"
      }
     ]
    },
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "calendar.html",
       "title": "일정"
      },
      {
       "file": "issues.html",
       "title": "이슈"
      }
     ]
    },
    {
     "site": "store",
     "name": "소담 공방 상점",
     "pages": [
      {
       "file": "checkout.html",
       "title": "주문하기"
      },
      {
       "file": "index.html",
       "title": "상품"
      },
      {
       "file": "product.html",
       "title": "상품 상세"
      }
     ]
    },
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "mine.html",
       "title": "내 예약"
      },
      {
       "file": "reserve.html",
       "title": "예약하기"
      }
     ]
    },
    {
     "site": "finance",
     "name": "살림",
     "pages": [
      {
       "file": "budget.html",
       "title": "예산"
      },
      {
       "file": "index.html",
       "title": "이번 달"
      },
      {
       "file": "report.html",
       "title": "연간 보고"
      },
      {
       "file": "transactions.html",
       "title": "거래 내역"
      }
     ]
    }
   ]
  },
  {
   "name": "Combobox",
   "group": "Forms",
   "summary": "검색되는 선택 상자. 입력 칸에 글자를 치면 목록이 걸러지고, 하나를 골라 폼 값으로 담는다.",
   "readme": true,
   "previewHeight": 1000,
   "thumb": true,
   "usedIn": [
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "calendar.html",
       "title": "일정"
      },
      {
       "file": "issues.html",
       "title": "이슈"
      }
     ]
    },
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "index.html",
       "title": "공방 수업과 작업실 찾기"
      }
     ]
    },
    {
     "site": "finance",
     "name": "살림",
     "pages": [
      {
       "file": "transactions.html",
       "title": "거래 내역"
      }
     ]
    }
   ]
  },
  {
   "name": "Composer",
   "group": "Forms",
   "summary": "메시지를 쓰고 보내는 칸이다. 글이 길어지면 여덟 줄까지 늘어나고, Enter로 보내고 Shift+Enter로 줄을 바꾼다.",
   "readme": true,
   "previewHeight": 420,
   "thumb": true,
   "usedIn": null
  },
  {
   "name": "DateInput",
   "group": "Forms",
   "summary": "날짜를 직접 쓰거나 달력에서 고르는 한 칸짜리 입력이다.",
   "readme": true,
   "previewHeight": 760,
   "thumb": true,
   "usedIn": [
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "calendar.html",
       "title": "일정"
      },
      {
       "file": "issues.html",
       "title": "이슈"
      }
     ]
    },
    {
     "site": "finance",
     "name": "살림",
     "pages": [
      {
       "file": "transactions.html",
       "title": "거래 내역"
      }
     ]
    }
   ]
  },
  {
   "name": "DateRangeInput",
   "group": "Forms",
   "summary": "시작일과 종료일을 한 칸에서 받는 기간 입력이다.",
   "readme": true,
   "previewHeight": 860,
   "thumb": true,
   "usedIn": [
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "index.html",
       "title": "공방 수업과 작업실 찾기"
      }
     ]
    },
    {
     "site": "finance",
     "name": "살림",
     "pages": [
      {
       "file": "transactions.html",
       "title": "거래 내역"
      }
     ]
    }
   ]
  },
  {
   "name": "DateTimeInput",
   "group": "Forms",
   "summary": "날짜 칸과 시각 칸을 한 줄로 묶고, 어느 시간대인지 아래에 보이는 입력이다.",
   "readme": true,
   "previewHeight": 760,
   "thumb": true,
   "usedIn": [
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "write.html",
       "title": "글쓰기"
      }
     ]
    }
   ]
  },
  {
   "name": "FileUpload",
   "group": "Forms",
   "summary": "파일 올리기 칸. 끌어다 놓거나 골라 올릴 파일을 받고, 올린 파일의 목록·진행·오류를 행으로 보인다.",
   "readme": true,
   "previewHeight": 480,
   "thumb": true,
   "usedIn": [
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "write.html",
       "title": "글쓰기"
      }
     ]
    }
   ]
  },
  {
   "name": "MultiSelect",
   "group": "Forms",
   "summary": "여러 개를 골라 칸 안 태그로 보이는 선택 상자. `Combobox`와 같은 목록 상자를 쓴다.",
   "readme": true,
   "previewHeight": 860,
   "thumb": true,
   "usedIn": [
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "issues.html",
       "title": "이슈"
      }
     ]
    },
    {
     "site": "finance",
     "name": "살림",
     "pages": [
      {
       "file": "transactions.html",
       "title": "거래 내역"
      }
     ]
    }
   ]
  },
  {
   "name": "NumberInput",
   "group": "Forms",
   "summary": "숫자 입력 칸과 빼기·더하기 단추. 범위·간격·단위를 갖고 천 단위 쉼표로 보인다.",
   "readme": true,
   "previewHeight": 860,
   "thumb": true,
   "usedIn": [
    {
     "site": "store",
     "name": "소담 공방 상점",
     "pages": [
      {
       "file": "cart.html",
       "title": "장바구니"
      },
      {
       "file": "product.html",
       "title": "상품 상세"
      }
     ]
    },
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "detail.html",
       "title": "수업 상세"
      },
      {
       "file": "index.html",
       "title": "공방 수업과 작업실 찾기"
      }
     ]
    },
    {
     "site": "finance",
     "name": "살림",
     "pages": [
      {
       "file": "budget.html",
       "title": "예산"
      },
      {
       "file": "transactions.html",
       "title": "거래 내역"
      }
     ]
    }
   ]
  },
  {
   "name": "OtpInput",
   "group": "Forms",
   "summary": "인증번호 칸. 4·6자리를 한 칸씩 받고, 다 채우면 알린다.",
   "readme": true,
   "previewHeight": 700,
   "thumb": true,
   "usedIn": [
    {
     "site": "landing",
     "name": "모아",
     "pages": [
      {
       "file": "signup.html",
       "title": "가입"
      }
     ]
    }
   ]
  },
  {
   "name": "Radio",
   "group": "Forms",
   "summary": "여럿 중 하나를 고르는 동그라미 묶음. 같은 `name`으로 묶인 것 중 하나만 켜진다.",
   "readme": true,
   "previewHeight": 300,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "orders.html",
       "title": "주문"
      }
     ]
    },
    {
     "site": "blog",
     "name": "느린 기록",
     "pages": [
      {
       "file": "about.html",
       "title": "소개"
      },
      {
       "file": "post.html",
       "title": "글"
      }
     ]
    },
    {
     "site": "landing",
     "name": "모아",
     "pages": [
      {
       "file": "index.html",
       "title": "모아"
      },
      {
       "file": "signup.html",
       "title": "가입"
      }
     ]
    },
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "calendar.html",
       "title": "일정"
      },
      {
       "file": "issues.html",
       "title": "이슈"
      }
     ]
    },
    {
     "site": "store",
     "name": "소담 공방 상점",
     "pages": [
      {
       "file": "checkout.html",
       "title": "주문하기"
      },
      {
       "file": "index.html",
       "title": "상품"
      },
      {
       "file": "product.html",
       "title": "상품 상세"
      }
     ]
    },
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "mine.html",
       "title": "내 예약"
      },
      {
       "file": "reserve.html",
       "title": "예약하기"
      }
     ]
    },
    {
     "site": "finance",
     "name": "살림",
     "pages": [
      {
       "file": "budget.html",
       "title": "예산"
      },
      {
       "file": "index.html",
       "title": "이번 달"
      },
      {
       "file": "report.html",
       "title": "연간 보고"
      },
      {
       "file": "transactions.html",
       "title": "거래 내역"
      }
     ]
    }
   ]
  },
  {
   "name": "Select",
   "group": "Forms",
   "summary": "정해진 목록에서 하나를 고르는 칸. 기본 `select`를 쓰고, 스크립트가 그 위에 Armatura 목록 팝업(Menu와 같은 면)을 얹는다. 휴대폰에서는 같은 목록을 바닥 시트로 연다.",
   "readme": true,
   "previewHeight": 620,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "orders.html",
       "title": "주문"
      },
      {
       "file": "settings.html",
       "title": "설정"
      }
     ]
    },
    {
     "site": "landing",
     "name": "모아",
     "pages": [
      {
       "file": "index.html",
       "title": "모아"
      },
      {
       "file": "signup.html",
       "title": "가입"
      }
     ]
    },
    {
     "site": "docs",
     "name": "잇다 문서",
     "pages": [
      {
       "file": "api.html",
       "title": "API 참조"
      },
      {
       "file": "changelog.html",
       "title": "변경 기록"
      },
      {
       "file": "guide.html",
       "title": "반복 알림과 시간대"
      },
      {
       "file": "index.html",
       "title": "설치와 첫 알림"
      }
     ]
    },
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "calendar.html",
       "title": "일정"
      },
      {
       "file": "issues.html",
       "title": "이슈"
      },
      {
       "file": "team.html",
       "title": "팀원"
      }
     ]
    },
    {
     "site": "store",
     "name": "소담 공방 상점",
     "pages": [
      {
       "file": "checkout.html",
       "title": "주문하기"
      },
      {
       "file": "index.html",
       "title": "상품"
      }
     ]
    },
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "profile.html",
       "title": "프로필"
      },
      {
       "file": "thread.html",
       "title": "글"
      },
      {
       "file": "write.html",
       "title": "글쓰기"
      }
     ]
    },
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "index.html",
       "title": "공방 수업과 작업실 찾기"
      }
     ]
    },
    {
     "site": "finance",
     "name": "살림",
     "pages": [
      {
       "file": "transactions.html",
       "title": "거래 내역"
      }
     ]
    }
   ]
  },
  {
   "name": "SelectableCard",
   "group": "Forms",
   "summary": "카드 전체를 눌러 고르는 선택지. 요금제·배송 방법처럼 설명이 붙는 선택에 쓴다.",
   "readme": true,
   "previewHeight": 640,
   "thumb": true,
   "usedIn": [
    {
     "site": "landing",
     "name": "모아",
     "pages": [
      {
       "file": "signup.html",
       "title": "가입"
      }
     ]
    },
    {
     "site": "store",
     "name": "소담 공방 상점",
     "pages": [
      {
       "file": "checkout.html",
       "title": "주문하기"
      },
      {
       "file": "product.html",
       "title": "상품 상세"
      }
     ]
    },
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "detail.html",
       "title": "수업 상세"
      }
     ]
    }
   ]
  },
  {
   "name": "Slider",
   "group": "Forms",
   "summary": "범위 입력. 네이티브 `input type=\"range\"`를 꾸민 것으로, 끌어서 숫자 값을 고른다.",
   "readme": true,
   "previewHeight": 360,
   "thumb": true,
   "usedIn": [
    {
     "site": "store",
     "name": "소담 공방 상점",
     "pages": [
      {
       "file": "index.html",
       "title": "상품"
      }
     ]
    }
   ]
  },
  {
   "name": "Switch",
   "group": "Forms",
   "summary": "바로 적용되는 켜기·끄기. 누르는 즉시 결과가 반영되는 설정에 쓴다.",
   "readme": true,
   "previewHeight": 300,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "settings.html",
       "title": "설정"
      }
     ]
    }
   ]
  },
  {
   "name": "TagInput",
   "group": "Forms",
   "summary": "자유 입력 태그(Tokenizer). Enter·쉼표로 태그를 만들고, 형식이 틀린 태그는 붉게 표시한다.",
   "readme": true,
   "previewHeight": 820,
   "thumb": true,
   "usedIn": [
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "write.html",
       "title": "글쓰기"
      }
     ]
    }
   ]
  },
  {
   "name": "TextField",
   "group": "Forms",
   "summary": "한 줄·여러 줄 글자 입력 칸. 이름(label)·도움말·오류·글자 수가 한 틀(`ui-field`)로 묶인다.",
   "readme": true,
   "previewHeight": 760,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "orders.html",
       "title": "주문"
      },
      {
       "file": "products.html",
       "title": "상품"
      },
      {
       "file": "settings.html",
       "title": "설정"
      }
     ]
    },
    {
     "site": "blog",
     "name": "느린 기록",
     "pages": [
      {
       "file": "about.html",
       "title": "소개"
      },
      {
       "file": "index.html",
       "title": "글"
      },
      {
       "file": "post.html",
       "title": "글"
      }
     ]
    },
    {
     "site": "landing",
     "name": "모아",
     "pages": [
      {
       "file": "index.html",
       "title": "모아"
      },
      {
       "file": "signup.html",
       "title": "가입"
      }
     ]
    },
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "calendar.html",
       "title": "일정"
      },
      {
       "file": "issues.html",
       "title": "이슈"
      },
      {
       "file": "team.html",
       "title": "팀원"
      }
     ]
    },
    {
     "site": "store",
     "name": "소담 공방 상점",
     "pages": [
      {
       "file": "checkout.html",
       "title": "주문하기"
      },
      {
       "file": "product.html",
       "title": "상품 상세"
      }
     ]
    },
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "index.html",
       "title": "게시판"
      },
      {
       "file": "profile.html",
       "title": "프로필"
      },
      {
       "file": "thread.html",
       "title": "글"
      },
      {
       "file": "write.html",
       "title": "글쓰기"
      }
     ]
    },
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "detail.html",
       "title": "수업 상세"
      },
      {
       "file": "index.html",
       "title": "공방 수업과 작업실 찾기"
      },
      {
       "file": "mine.html",
       "title": "내 예약"
      },
      {
       "file": "reserve.html",
       "title": "예약하기"
      }
     ]
    },
    {
     "site": "finance",
     "name": "살림",
     "pages": [
      {
       "file": "budget.html",
       "title": "예산"
      },
      {
       "file": "transactions.html",
       "title": "거래 내역"
      }
     ]
    }
   ]
  },
  {
   "name": "TimeInput",
   "group": "Forms",
   "summary": "시각을 직접 쓰거나 간격 목록에서 고르는 입력이다.",
   "readme": true,
   "previewHeight": 620,
   "thumb": true,
   "usedIn": []
  },
  {
   "name": "Alert",
   "group": "Feedback",
   "summary": "화면 안에 계속 남아 상태를 알리는 알림 상자다.",
   "readme": true,
   "previewHeight": 440,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "orders.html",
       "title": "주문"
      },
      {
       "file": "products.html",
       "title": "상품"
      }
     ]
    },
    {
     "site": "blog",
     "name": "느린 기록",
     "pages": [
      {
       "file": "about.html",
       "title": "소개"
      },
      {
       "file": "post.html",
       "title": "글"
      }
     ]
    },
    {
     "site": "landing",
     "name": "모아",
     "pages": [
      {
       "file": "index.html",
       "title": "모아"
      },
      {
       "file": "signup.html",
       "title": "가입"
      }
     ]
    },
    {
     "site": "docs",
     "name": "잇다 문서",
     "pages": [
      {
       "file": "guide.html",
       "title": "반복 알림과 시간대"
      },
      {
       "file": "index.html",
       "title": "설치와 첫 알림"
      }
     ]
    },
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "calendar.html",
       "title": "일정"
      },
      {
       "file": "index.html",
       "title": "내 할 일"
      },
      {
       "file": "issues.html",
       "title": "이슈"
      }
     ]
    },
    {
     "site": "store",
     "name": "소담 공방 상점",
     "pages": [
      {
       "file": "cart.html",
       "title": "장바구니"
      },
      {
       "file": "checkout.html",
       "title": "주문하기"
      },
      {
       "file": "product.html",
       "title": "상품 상세"
      }
     ]
    },
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "profile.html",
       "title": "프로필"
      },
      {
       "file": "write.html",
       "title": "글쓰기"
      }
     ]
    },
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "detail.html",
       "title": "수업 상세"
      },
      {
       "file": "mine.html",
       "title": "내 예약"
      },
      {
       "file": "reserve.html",
       "title": "예약하기"
      }
     ]
    },
    {
     "site": "finance",
     "name": "살림",
     "pages": [
      {
       "file": "budget.html",
       "title": "예산"
      },
      {
       "file": "index.html",
       "title": "이번 달"
      },
      {
       "file": "report.html",
       "title": "연간 보고"
      }
     ]
    }
   ]
  },
  {
   "name": "Badge",
   "group": "Feedback",
   "summary": "상태를 색·점·낱말로 보이는 작은 칩과, 읽지 않은 개수를 보이는 개수 배지다.",
   "readme": true,
   "previewHeight": 340,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "index.html",
       "title": "오늘 현황"
      },
      {
       "file": "orders.html",
       "title": "주문"
      },
      {
       "file": "products.html",
       "title": "상품"
      },
      {
       "file": "settings.html",
       "title": "설정"
      }
     ]
    },
    {
     "site": "landing",
     "name": "모아",
     "pages": [
      {
       "file": "index.html",
       "title": "모아"
      },
      {
       "file": "signup.html",
       "title": "가입"
      }
     ]
    },
    {
     "site": "docs",
     "name": "잇다 문서",
     "pages": [
      {
       "file": "api.html",
       "title": "API 참조"
      },
      {
       "file": "changelog.html",
       "title": "변경 기록"
      },
      {
       "file": "guide.html",
       "title": "반복 알림과 시간대"
      },
      {
       "file": "index.html",
       "title": "설치와 첫 알림"
      }
     ]
    },
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "calendar.html",
       "title": "일정"
      },
      {
       "file": "index.html",
       "title": "내 할 일"
      },
      {
       "file": "issues.html",
       "title": "이슈"
      },
      {
       "file": "team.html",
       "title": "팀원"
      }
     ]
    },
    {
     "site": "store",
     "name": "소담 공방 상점",
     "pages": [
      {
       "file": "cart.html",
       "title": "장바구니"
      },
      {
       "file": "checkout.html",
       "title": "주문하기"
      },
      {
       "file": "index.html",
       "title": "상품"
      },
      {
       "file": "product.html",
       "title": "상품 상세"
      }
     ]
    },
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "index.html",
       "title": "게시판"
      },
      {
       "file": "profile.html",
       "title": "프로필"
      },
      {
       "file": "thread.html",
       "title": "글"
      },
      {
       "file": "write.html",
       "title": "글쓰기"
      }
     ]
    },
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "detail.html",
       "title": "수업 상세"
      },
      {
       "file": "index.html",
       "title": "공방 수업과 작업실 찾기"
      },
      {
       "file": "mine.html",
       "title": "내 예약"
      },
      {
       "file": "reserve.html",
       "title": "예약하기"
      }
     ]
    },
    {
     "site": "finance",
     "name": "살림",
     "pages": [
      {
       "file": "budget.html",
       "title": "예산"
      }
     ]
    }
   ]
  },
  {
   "name": "Banner",
   "group": "Feedback",
   "summary": "페이지 맨 위에 붙는 띠. 점검 안내, 체험판 남은 기간, 오프라인 같은 화면 전체에 걸린 소식을 알린다.",
   "readme": true,
   "previewHeight": 640,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "index.html",
       "title": "오늘 현황"
      },
      {
       "file": "orders.html",
       "title": "주문"
      },
      {
       "file": "products.html",
       "title": "상품"
      },
      {
       "file": "settings.html",
       "title": "설정"
      }
     ]
    },
    {
     "site": "landing",
     "name": "모아",
     "pages": [
      {
       "file": "index.html",
       "title": "모아"
      },
      {
       "file": "signup.html",
       "title": "가입"
      }
     ]
    },
    {
     "site": "docs",
     "name": "잇다 문서",
     "pages": [
      {
       "file": "api.html",
       "title": "API 참조"
      },
      {
       "file": "changelog.html",
       "title": "변경 기록"
      },
      {
       "file": "guide.html",
       "title": "반복 알림과 시간대"
      },
      {
       "file": "index.html",
       "title": "설치와 첫 알림"
      }
     ]
    }
   ]
  },
  {
   "name": "EmptyState",
   "group": "Feedback",
   "summary": "내용이 비었거나 불러오지 못했을 때 이유와 첫 동작을 보이는 상자다.",
   "readme": true,
   "previewHeight": 620,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "index.html",
       "title": "오늘 현황"
      },
      {
       "file": "orders.html",
       "title": "주문"
      },
      {
       "file": "products.html",
       "title": "상품"
      },
      {
       "file": "settings.html",
       "title": "설정"
      }
     ]
    },
    {
     "site": "blog",
     "name": "느린 기록",
     "pages": [
      {
       "file": "about.html",
       "title": "소개"
      },
      {
       "file": "archive.html",
       "title": "보관함"
      },
      {
       "file": "index.html",
       "title": "글"
      },
      {
       "file": "post.html",
       "title": "글"
      }
     ]
    },
    {
     "site": "landing",
     "name": "모아",
     "pages": [
      {
       "file": "index.html",
       "title": "모아"
      }
     ]
    },
    {
     "site": "docs",
     "name": "잇다 문서",
     "pages": [
      {
       "file": "api.html",
       "title": "API 참조"
      },
      {
       "file": "changelog.html",
       "title": "변경 기록"
      },
      {
       "file": "guide.html",
       "title": "반복 알림과 시간대"
      },
      {
       "file": "index.html",
       "title": "설치와 첫 알림"
      }
     ]
    },
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "calendar.html",
       "title": "일정"
      },
      {
       "file": "index.html",
       "title": "내 할 일"
      },
      {
       "file": "issues.html",
       "title": "이슈"
      },
      {
       "file": "team.html",
       "title": "팀원"
      }
     ]
    },
    {
     "site": "store",
     "name": "소담 공방 상점",
     "pages": [
      {
       "file": "cart.html",
       "title": "장바구니"
      },
      {
       "file": "checkout.html",
       "title": "주문하기"
      },
      {
       "file": "index.html",
       "title": "상품"
      },
      {
       "file": "product.html",
       "title": "상품 상세"
      }
     ]
    },
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "index.html",
       "title": "게시판"
      },
      {
       "file": "profile.html",
       "title": "프로필"
      },
      {
       "file": "thread.html",
       "title": "글"
      },
      {
       "file": "write.html",
       "title": "글쓰기"
      }
     ]
    },
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "detail.html",
       "title": "수업 상세"
      },
      {
       "file": "index.html",
       "title": "공방 수업과 작업실 찾기"
      },
      {
       "file": "mine.html",
       "title": "내 예약"
      },
      {
       "file": "reserve.html",
       "title": "예약하기"
      }
     ]
    },
    {
     "site": "finance",
     "name": "살림",
     "pages": [
      {
       "file": "budget.html",
       "title": "예산"
      },
      {
       "file": "index.html",
       "title": "이번 달"
      },
      {
       "file": "report.html",
       "title": "연간 보고"
      },
      {
       "file": "transactions.html",
       "title": "거래 내역"
      }
     ]
    }
   ]
  },
  {
   "name": "InlineConfirm",
   "group": "Feedback",
   "summary": "되돌릴 수 없지만 가벼운 동작을 그 자리에서 한 번 더 묻는 확인이다. 단추가 있던 자리가 결과를 말하는 상자로 바뀌고, 모달을 띄우지 않는다.",
   "readme": true,
   "previewHeight": 420,
   "thumb": true,
   "usedIn": []
  },
  {
   "name": "Progress",
   "group": "Feedback",
   "summary": "진행 막대. 올리기·처리처럼 끝이 있는 일이 얼마나 왔는지 보이고, 값을 모르면 흐르는 띠로 바뀐다.",
   "readme": true,
   "previewHeight": 520,
   "thumb": true,
   "usedIn": [
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "calendar.html",
       "title": "일정"
      },
      {
       "file": "index.html",
       "title": "내 할 일"
      },
      {
       "file": "issues.html",
       "title": "이슈"
      }
     ]
    },
    {
     "site": "store",
     "name": "소담 공방 상점",
     "pages": [
      {
       "file": "cart.html",
       "title": "장바구니"
      }
     ]
    },
    {
     "site": "finance",
     "name": "살림",
     "pages": [
      {
       "file": "budget.html",
       "title": "예산"
      },
      {
       "file": "index.html",
       "title": "이번 달"
      }
     ]
    }
   ]
  },
  {
   "name": "Skeleton",
   "group": "Feedback",
   "summary": "불러오는 동안 자리 모양을 보이는 회색 틀이다.",
   "readme": true,
   "previewHeight": 470,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "index.html",
       "title": "오늘 현황"
      },
      {
       "file": "orders.html",
       "title": "주문"
      },
      {
       "file": "products.html",
       "title": "상품"
      }
     ]
    },
    {
     "site": "blog",
     "name": "느린 기록",
     "pages": [
      {
       "file": "about.html",
       "title": "소개"
      },
      {
       "file": "archive.html",
       "title": "보관함"
      },
      {
       "file": "index.html",
       "title": "글"
      },
      {
       "file": "post.html",
       "title": "글"
      }
     ]
    },
    {
     "site": "docs",
     "name": "잇다 문서",
     "pages": [
      {
       "file": "api.html",
       "title": "API 참조"
      },
      {
       "file": "changelog.html",
       "title": "변경 기록"
      },
      {
       "file": "guide.html",
       "title": "반복 알림과 시간대"
      },
      {
       "file": "index.html",
       "title": "설치와 첫 알림"
      }
     ]
    },
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "calendar.html",
       "title": "일정"
      },
      {
       "file": "index.html",
       "title": "내 할 일"
      },
      {
       "file": "issues.html",
       "title": "이슈"
      },
      {
       "file": "team.html",
       "title": "팀원"
      }
     ]
    },
    {
     "site": "store",
     "name": "소담 공방 상점",
     "pages": [
      {
       "file": "cart.html",
       "title": "장바구니"
      },
      {
       "file": "checkout.html",
       "title": "주문하기"
      },
      {
       "file": "index.html",
       "title": "상품"
      },
      {
       "file": "product.html",
       "title": "상품 상세"
      }
     ]
    },
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "index.html",
       "title": "게시판"
      },
      {
       "file": "profile.html",
       "title": "프로필"
      },
      {
       "file": "thread.html",
       "title": "글"
      },
      {
       "file": "write.html",
       "title": "글쓰기"
      }
     ]
    },
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "detail.html",
       "title": "수업 상세"
      },
      {
       "file": "index.html",
       "title": "공방 수업과 작업실 찾기"
      },
      {
       "file": "mine.html",
       "title": "내 예약"
      },
      {
       "file": "reserve.html",
       "title": "예약하기"
      }
     ]
    },
    {
     "site": "finance",
     "name": "살림",
     "pages": [
      {
       "file": "budget.html",
       "title": "예산"
      },
      {
       "file": "index.html",
       "title": "이번 달"
      },
      {
       "file": "report.html",
       "title": "연간 보고"
      },
      {
       "file": "transactions.html",
       "title": "거래 내역"
      }
     ]
    }
   ]
  },
  {
   "name": "Spinner",
   "group": "Feedback",
   "summary": "독립 스피너. 단추 밖에서 불러오는 중임을 알리며, 크기 넷과 강조색이 있다.",
   "readme": true,
   "previewHeight": 300,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "settings.html",
       "title": "설정"
      }
     ]
    },
    {
     "site": "blog",
     "name": "느린 기록",
     "pages": [
      {
       "file": "about.html",
       "title": "소개"
      },
      {
       "file": "post.html",
       "title": "글"
      }
     ]
    },
    {
     "site": "landing",
     "name": "모아",
     "pages": [
      {
       "file": "index.html",
       "title": "모아"
      },
      {
       "file": "signup.html",
       "title": "가입"
      }
     ]
    },
    {
     "site": "store",
     "name": "소담 공방 상점",
     "pages": [
      {
       "file": "checkout.html",
       "title": "주문하기"
      }
     ]
    },
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "profile.html",
       "title": "프로필"
      },
      {
       "file": "thread.html",
       "title": "글"
      },
      {
       "file": "write.html",
       "title": "글쓰기"
      }
     ]
    },
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "mine.html",
       "title": "내 예약"
      },
      {
       "file": "reserve.html",
       "title": "예약하기"
      }
     ]
    }
   ]
  },
  {
   "name": "StatusDot",
   "group": "Feedback",
   "summary": "독립된 상태 점. 상태 색 다섯 가지와 브랜드 점 하나, 크기 셋, 진행 중을 알리는 맥박 변형이 있다.",
   "readme": true,
   "previewHeight": 520,
   "thumb": true,
   "usedIn": [
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "team.html",
       "title": "팀원"
      }
     ]
    }
   ]
  },
  {
   "name": "Tag",
   "group": "Feedback",
   "summary": "상태가 아닌 분류를 보이는 태그와, 목록을 거르는 필터 칩이다.",
   "readme": true,
   "previewHeight": 280,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "orders.html",
       "title": "주문"
      },
      {
       "file": "products.html",
       "title": "상품"
      }
     ]
    },
    {
     "site": "blog",
     "name": "느린 기록",
     "pages": [
      {
       "file": "about.html",
       "title": "소개"
      },
      {
       "file": "archive.html",
       "title": "보관함"
      },
      {
       "file": "index.html",
       "title": "글"
      },
      {
       "file": "post.html",
       "title": "글"
      }
     ]
    },
    {
     "site": "landing",
     "name": "모아",
     "pages": [
      {
       "file": "index.html",
       "title": "모아"
      }
     ]
    },
    {
     "site": "docs",
     "name": "잇다 문서",
     "pages": [
      {
       "file": "changelog.html",
       "title": "변경 기록"
      }
     ]
    },
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "calendar.html",
       "title": "일정"
      },
      {
       "file": "index.html",
       "title": "내 할 일"
      },
      {
       "file": "issues.html",
       "title": "이슈"
      },
      {
       "file": "team.html",
       "title": "팀원"
      }
     ]
    },
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "index.html",
       "title": "게시판"
      },
      {
       "file": "profile.html",
       "title": "프로필"
      },
      {
       "file": "thread.html",
       "title": "글"
      },
      {
       "file": "write.html",
       "title": "글쓰기"
      }
     ]
    },
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "detail.html",
       "title": "수업 상세"
      }
     ]
    },
    {
     "site": "finance",
     "name": "살림",
     "pages": [
      {
       "file": "budget.html",
       "title": "예산"
      },
      {
       "file": "index.html",
       "title": "이번 달"
      },
      {
       "file": "report.html",
       "title": "연간 보고"
      },
      {
       "file": "transactions.html",
       "title": "거래 내역"
      }
     ]
    }
   ]
  },
  {
   "name": "Toast",
   "group": "Feedback",
   "summary": "방금 한 동작의 결과를 잠깐 알리고 사라지는 쪽지다.",
   "readme": true,
   "previewHeight": 340,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "index.html",
       "title": "오늘 현황"
      },
      {
       "file": "orders.html",
       "title": "주문"
      },
      {
       "file": "settings.html",
       "title": "설정"
      }
     ]
    },
    {
     "site": "blog",
     "name": "느린 기록",
     "pages": [
      {
       "file": "post.html",
       "title": "글"
      }
     ]
    },
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "calendar.html",
       "title": "일정"
      },
      {
       "file": "index.html",
       "title": "내 할 일"
      },
      {
       "file": "issues.html",
       "title": "이슈"
      },
      {
       "file": "team.html",
       "title": "팀원"
      }
     ]
    },
    {
     "site": "store",
     "name": "소담 공방 상점",
     "pages": [
      {
       "file": "cart.html",
       "title": "장바구니"
      },
      {
       "file": "product.html",
       "title": "상품 상세"
      }
     ]
    },
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "profile.html",
       "title": "프로필"
      },
      {
       "file": "thread.html",
       "title": "글"
      },
      {
       "file": "write.html",
       "title": "글쓰기"
      }
     ]
    },
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "detail.html",
       "title": "수업 상세"
      },
      {
       "file": "index.html",
       "title": "공방 수업과 작업실 찾기"
      },
      {
       "file": "mine.html",
       "title": "내 예약"
      },
      {
       "file": "reserve.html",
       "title": "예약하기"
      }
     ]
    },
    {
     "site": "finance",
     "name": "살림",
     "pages": [
      {
       "file": "budget.html",
       "title": "예산"
      },
      {
       "file": "report.html",
       "title": "연간 보고"
      },
      {
       "file": "transactions.html",
       "title": "거래 내역"
      }
     ]
    }
   ]
  },
  {
   "name": "BottomSheet",
   "group": "Overlays",
   "summary": "휴대폰 아래에서 올라오는 시트이며, 손잡이로 높이 단계를 바꾸고 끌어 내려 닫는다.",
   "readme": true,
   "previewHeight": 540,
   "thumb": true,
   "usedIn": [
    {
     "site": "store",
     "name": "소담 공방 상점",
     "pages": [
      {
       "file": "product.html",
       "title": "상품 상세"
      }
     ]
    }
   ]
  },
  {
   "name": "ChatPanel",
   "group": "Overlays",
   "summary": "화면 오른쪽 아래에 떠 있는 대화창과 여는 단추다. 어느 화면에서든 같은 자리에서 열고, 열려 있어도 화면은 그대로 쓸 수 있다.",
   "readme": true,
   "previewHeight": 720,
   "thumb": true,
   "usedIn": null
  },
  {
   "name": "CommandPalette",
   "group": "Overlays",
   "summary": "⌘K(Ctrl+K)로 여는 검색 대화상자이며, 페이지 이동과 동작 실행을 키보드만으로 끝내게 한다.",
   "readme": true,
   "previewHeight": 460,
   "thumb": true,
   "usedIn": [
    {
     "site": "docs",
     "name": "잇다 문서",
     "pages": [
      {
       "file": "api.html",
       "title": "API 참조"
      },
      {
       "file": "changelog.html",
       "title": "변경 기록"
      },
      {
       "file": "guide.html",
       "title": "반복 알림과 시간대"
      },
      {
       "file": "index.html",
       "title": "설치와 첫 알림"
      }
     ]
    }
   ]
  },
  {
   "name": "ContextMenu",
   "group": "Overlays",
   "summary": "우클릭·메뉴 키·길게 누르기로 포인터 자리에 여는 메뉴이며, 모양과 항목은 `Menu`를 그대로 쓴다.",
   "readme": true,
   "previewHeight": 400,
   "thumb": true,
   "usedIn": [
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "issues.html",
       "title": "이슈"
      }
     ]
    }
   ]
  },
  {
   "name": "Dialog",
   "group": "Overlays",
   "summary": "화면을 막고 그 위에 뜨는 대화상자이며, 휴대폰에서는 아래에서 올라오는 시트가 된다.",
   "readme": true,
   "previewHeight": 440,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "orders.html",
       "title": "주문"
      },
      {
       "file": "settings.html",
       "title": "설정"
      }
     ]
    },
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "issues.html",
       "title": "이슈"
      },
      {
       "file": "team.html",
       "title": "팀원"
      }
     ]
    },
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "profile.html",
       "title": "프로필"
      },
      {
       "file": "thread.html",
       "title": "글"
      },
      {
       "file": "write.html",
       "title": "글쓰기"
      }
     ]
    },
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "mine.html",
       "title": "내 예약"
      }
     ]
    },
    {
     "site": "finance",
     "name": "살림",
     "pages": [
      {
       "file": "transactions.html",
       "title": "거래 내역"
      }
     ]
    }
   ]
  },
  {
   "name": "Drawer",
   "group": "Overlays",
   "summary": "화면 오른쪽(기본)·왼쪽·아래에서 들어오는 패널이며, 아래 변형은 휴대폰 시트가 된다.",
   "readme": true,
   "previewHeight": 460,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "index.html",
       "title": "오늘 현황"
      },
      {
       "file": "orders.html",
       "title": "주문"
      },
      {
       "file": "products.html",
       "title": "상품"
      },
      {
       "file": "settings.html",
       "title": "설정"
      }
     ]
    },
    {
     "site": "docs",
     "name": "잇다 문서",
     "pages": [
      {
       "file": "api.html",
       "title": "API 참조"
      },
      {
       "file": "changelog.html",
       "title": "변경 기록"
      },
      {
       "file": "guide.html",
       "title": "반복 알림과 시간대"
      },
      {
       "file": "index.html",
       "title": "설치와 첫 알림"
      }
     ]
    },
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "calendar.html",
       "title": "일정"
      },
      {
       "file": "index.html",
       "title": "내 할 일"
      },
      {
       "file": "issues.html",
       "title": "이슈"
      },
      {
       "file": "team.html",
       "title": "팀원"
      }
     ]
    },
    {
     "site": "finance",
     "name": "살림",
     "pages": [
      {
       "file": "budget.html",
       "title": "예산"
      },
      {
       "file": "index.html",
       "title": "이번 달"
      },
      {
       "file": "report.html",
       "title": "연간 보고"
      },
      {
       "file": "transactions.html",
       "title": "거래 내역"
      }
     ]
    }
   ]
  },
  {
   "name": "HoverCard",
   "group": "Overlays",
   "summary": "링크나 아바타에 포인터를 올리면 뜨는 미리보기 카드이며, 안에 링크와 단추를 둘 수 있다.",
   "readme": true,
   "previewHeight": 340,
   "thumb": true,
   "usedIn": [
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "index.html",
       "title": "게시판"
      },
      {
       "file": "profile.html",
       "title": "프로필"
      },
      {
       "file": "thread.html",
       "title": "글"
      },
      {
       "file": "write.html",
       "title": "글쓰기"
      }
     ]
    }
   ]
  },
  {
   "name": "Menu",
   "group": "Overlays",
   "summary": "단추를 누르면 그 아래에 열리는 동작 목록이다(드롭다운 메뉴).",
   "readme": true,
   "previewHeight": 420,
   "thumb": true,
   "usedIn": [
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "calendar.html",
       "title": "일정"
      },
      {
       "file": "index.html",
       "title": "내 할 일"
      },
      {
       "file": "issues.html",
       "title": "이슈"
      },
      {
       "file": "team.html",
       "title": "팀원"
      }
     ]
    },
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "profile.html",
       "title": "프로필"
      },
      {
       "file": "thread.html",
       "title": "글"
      }
     ]
    }
   ]
  },
  {
   "name": "Popover",
   "group": "Overlays",
   "summary": "단추 옆에 뜨는 작은 상자이며, 필터 설정이나 짧은 설명을 담는다.",
   "readme": true,
   "previewHeight": 420,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "orders.html",
       "title": "주문"
      }
     ]
    },
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "calendar.html",
       "title": "일정"
      },
      {
       "file": "index.html",
       "title": "내 할 일"
      },
      {
       "file": "issues.html",
       "title": "이슈"
      },
      {
       "file": "team.html",
       "title": "팀원"
      }
     ]
    },
    {
     "site": "store",
     "name": "소담 공방 상점",
     "pages": [
      {
       "file": "index.html",
       "title": "상품"
      }
     ]
    }
   ]
  },
  {
   "name": "Tooltip",
   "group": "Overlays",
   "summary": "아이콘이나 줄인 글자의 이름을 알려 주는 말풍선이다.",
   "readme": true,
   "previewHeight": 220,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "orders.html",
       "title": "주문"
      }
     ]
    },
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "write.html",
       "title": "글쓰기"
      }
     ]
    }
   ]
  },
  {
   "name": "Chart",
   "group": "Data",
   "summary": "막대·선·스파크라인 차트. 라이브러리 없이 인라인 SVG로 그리고, 색은 `data-1`~`data-8` 토큰이라 테마가 바뀌어도 다시 그리지 않는다.",
   "readme": true,
   "previewHeight": 1700,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "index.html",
       "title": "오늘 현황"
      }
     ]
    },
    {
     "site": "finance",
     "name": "살림",
     "pages": [
      {
       "file": "index.html",
       "title": "이번 달"
      },
      {
       "file": "report.html",
       "title": "연간 보고"
      }
     ]
    }
   ]
  },
  {
   "name": "DataTable",
   "group": "Data",
   "summary": "`Table`에 정렬·검색·선택·쪽 나눔·열 보이기를 얹은 데이터 표. `data-ui=\"datatable\"` 하나로 도구 막대, 일괄 동작 막대, 표, 발이 함께 움직인다.",
   "readme": true,
   "previewHeight": 1400,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "orders.html",
       "title": "주문"
      },
      {
       "file": "products.html",
       "title": "상품"
      }
     ]
    },
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "issues.html",
       "title": "이슈"
      }
     ]
    },
    {
     "site": "finance",
     "name": "살림",
     "pages": [
      {
       "file": "transactions.html",
       "title": "거래 내역"
      }
     ]
    }
   ]
  },
  {
   "name": "FilterBar",
   "group": "Data",
   "summary": "목록·표 위의 도구 한 줄이다. 찾기·거르기·정렬과 동작을 성격별로 묶고, 묶음 사이를 간격으로 갈라 「무엇을 보고 있나」와 「무엇을 할 수 있나」가 섞이지 않게 한다.",
   "readme": true,
   "previewHeight": 460,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "orders.html",
       "title": "주문"
      }
     ]
    },
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "issues.html",
       "title": "이슈"
      }
     ]
    },
    {
     "site": "store",
     "name": "소담 공방 상점",
     "pages": [
      {
       "file": "index.html",
       "title": "상품"
      }
     ]
    }
   ]
  },
  {
   "name": "List",
   "group": "Data",
   "summary": "제목·설명·앞 표시·뒤 동작을 한 행으로 묶는 목록이다. 알림이나 검색 결과처럼 같은 형태의 항목을 훑을 때 쓴다.",
   "readme": true,
   "previewHeight": 1240,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "index.html",
       "title": "오늘 현황"
      },
      {
       "file": "orders.html",
       "title": "주문"
      },
      {
       "file": "settings.html",
       "title": "설정"
      }
     ]
    },
    {
     "site": "blog",
     "name": "느린 기록",
     "pages": [
      {
       "file": "archive.html",
       "title": "보관함"
      },
      {
       "file": "post.html",
       "title": "글"
      }
     ]
    },
    {
     "site": "landing",
     "name": "모아",
     "pages": [
      {
       "file": "index.html",
       "title": "모아"
      }
     ]
    },
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "calendar.html",
       "title": "일정"
      },
      {
       "file": "index.html",
       "title": "내 할 일"
      },
      {
       "file": "issues.html",
       "title": "이슈"
      },
      {
       "file": "team.html",
       "title": "팀원"
      }
     ]
    },
    {
     "site": "store",
     "name": "소담 공방 상점",
     "pages": [
      {
       "file": "checkout.html",
       "title": "주문하기"
      }
     ]
    },
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "index.html",
       "title": "게시판"
      },
      {
       "file": "profile.html",
       "title": "프로필"
      },
      {
       "file": "thread.html",
       "title": "글"
      },
      {
       "file": "write.html",
       "title": "글쓰기"
      }
     ]
    },
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "mine.html",
       "title": "내 예약"
      }
     ]
    },
    {
     "site": "finance",
     "name": "살림",
     "pages": [
      {
       "file": "index.html",
       "title": "이번 달"
      }
     ]
    }
   ]
  },
  {
   "name": "MetadataList",
   "group": "Data",
   "summary": "주문 상세처럼 이름과 값을 짝지어 읽는 목록이다. 세로·가로·두 열 배치를 지원하고 복사 단추의 성공 상태를 표시한다.",
   "readme": true,
   "previewHeight": 760,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "index.html",
       "title": "오늘 현황"
      },
      {
       "file": "orders.html",
       "title": "주문"
      },
      {
       "file": "products.html",
       "title": "상품"
      },
      {
       "file": "settings.html",
       "title": "설정"
      }
     ]
    },
    {
     "site": "landing",
     "name": "모아",
     "pages": [
      {
       "file": "index.html",
       "title": "모아"
      },
      {
       "file": "signup.html",
       "title": "가입"
      }
     ]
    },
    {
     "site": "store",
     "name": "소담 공방 상점",
     "pages": [
      {
       "file": "checkout.html",
       "title": "주문하기"
      },
      {
       "file": "product.html",
       "title": "상품 상세"
      }
     ]
    },
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "thread.html",
       "title": "글"
      }
     ]
    },
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "detail.html",
       "title": "수업 상세"
      },
      {
       "file": "index.html",
       "title": "공방 수업과 작업실 찾기"
      },
      {
       "file": "mine.html",
       "title": "내 예약"
      },
      {
       "file": "reserve.html",
       "title": "예약하기"
      }
     ]
    },
    {
     "site": "finance",
     "name": "살림",
     "pages": [
      {
       "file": "transactions.html",
       "title": "거래 내역"
      }
     ]
    }
   ]
  },
  {
   "name": "OverflowList",
   "group": "Data",
   "summary": "한 줄에 들어가는 항목만 표시하고 나머지를 +N 단추로 펼치는 목록이다. 가용 너비와 항목의 실제 폭을 재서 표시 개수를 결정한다.",
   "readme": true,
   "previewHeight": 540,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "orders.html",
       "title": "주문"
      }
     ]
    },
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "calendar.html",
       "title": "일정"
      },
      {
       "file": "index.html",
       "title": "내 할 일"
      },
      {
       "file": "issues.html",
       "title": "이슈"
      },
      {
       "file": "team.html",
       "title": "팀원"
      }
     ]
    }
   ]
  },
  {
   "name": "RowList",
   "group": "Data",
   "summary": "표처럼 열이 맞는 목록이다. 행마다 앞 표식·제목·분류·끝 칸이 같은 열 폭을 나눠 써서, 제목이 두 줄이 돼도 옆 칸이 위아래로 맞는다.",
   "readme": true,
   "previewHeight": 1240,
   "thumb": true,
   "usedIn": []
  },
  {
   "name": "Stat",
   "group": "Data",
   "summary": "요약 타일. 대시보드의 큰 숫자 하나와 라벨·단위·변화량·작은 추이선을 한 칸에 묶는다.",
   "readme": true,
   "previewHeight": 400,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "index.html",
       "title": "오늘 현황"
      }
     ]
    },
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "index.html",
       "title": "내 할 일"
      }
     ]
    },
    {
     "site": "finance",
     "name": "살림",
     "pages": [
      {
       "file": "budget.html",
       "title": "예산"
      },
      {
       "file": "index.html",
       "title": "이번 달"
      },
      {
       "file": "report.html",
       "title": "연간 보고"
      }
     ]
    }
   ]
  },
  {
   "name": "StatusBar",
   "group": "Data",
   "summary": "상태별 건수를 한 줄 막대로 잇는 누적 막대다. 칸 너비가 건수에 비례해, 전체 중 얼마가 끝났고 얼마가 막혔는지를 한눈에 보인다.",
   "readme": true,
   "previewHeight": 460,
   "thumb": true,
   "usedIn": []
  },
  {
   "name": "Timeline",
   "group": "Data",
   "summary": "시간순 기록. 왼쪽 세로 선 위에 상태 점·시각·제목·보조 문장·사람을 늘어놓는다.",
   "readme": true,
   "previewHeight": 500,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "index.html",
       "title": "오늘 현황"
      },
      {
       "file": "orders.html",
       "title": "주문"
      },
      {
       "file": "products.html",
       "title": "상품"
      },
      {
       "file": "settings.html",
       "title": "설정"
      }
     ]
    },
    {
     "site": "landing",
     "name": "모아",
     "pages": [
      {
       "file": "index.html",
       "title": "모아"
      }
     ]
    },
    {
     "site": "docs",
     "name": "잇다 문서",
     "pages": [
      {
       "file": "changelog.html",
       "title": "변경 기록"
      }
     ]
    },
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "calendar.html",
       "title": "일정"
      },
      {
       "file": "index.html",
       "title": "내 할 일"
      },
      {
       "file": "issues.html",
       "title": "이슈"
      },
      {
       "file": "team.html",
       "title": "팀원"
      }
     ]
    },
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "profile.html",
       "title": "프로필"
      }
     ]
    }
   ]
  },
  {
   "name": "Timer",
   "group": "Data",
   "summary": "카운트다운과 스톱워치. 시작·멈춤·재설정, 끝났다는 이벤트, 「N초 뒤 다시」 작은 변형이 있다.",
   "readme": true,
   "previewHeight": 640,
   "thumb": true,
   "usedIn": [
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "reserve.html",
       "title": "예약하기"
      }
     ]
    }
   ]
  },
  {
   "name": "Timestamp",
   "group": "Data",
   "summary": "시각을 「3분 전」「12월 3일」처럼 읽기 쉬운 글자로 보이고 알아서 새로 고치는 `time` 요소.",
   "readme": true,
   "previewHeight": 620,
   "thumb": true,
   "usedIn": [
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "index.html",
       "title": "게시판"
      },
      {
       "file": "profile.html",
       "title": "프로필"
      },
      {
       "file": "thread.html",
       "title": "글"
      },
      {
       "file": "write.html",
       "title": "글쓰기"
      }
     ]
    }
   ]
  },
  {
   "name": "TreeList",
   "group": "Data",
   "summary": "프로젝트 폴더처럼 부모와 자식이 있는 자료를 탐색하는 트리다. 단일 선택과 부모의 일부 선택 상태를 표시하는 체크 트리를 제공한다.",
   "readme": true,
   "previewHeight": 760,
   "thumb": true,
   "usedIn": [
    {
     "site": "docs",
     "name": "잇다 문서",
     "pages": [
      {
       "file": "api.html",
       "title": "API 참조"
      },
      {
       "file": "changelog.html",
       "title": "변경 기록"
      },
      {
       "file": "guide.html",
       "title": "반복 알림과 시간대"
      },
      {
       "file": "index.html",
       "title": "설치와 첫 알림"
      }
     ]
    }
   ]
  },
  {
   "name": "Blockquote",
   "group": "Content",
   "summary": "다른 사람의 말을 따옴표 기호와 출처 줄로 보이는 인용. 옆줄 강조 대신 큰 따옴표 기호로 인용임을 알린다.",
   "readme": true,
   "previewHeight": 520,
   "thumb": true,
   "usedIn": [
    {
     "site": "blog",
     "name": "느린 기록",
     "pages": [
      {
       "file": "about.html",
       "title": "소개"
      },
      {
       "file": "archive.html",
       "title": "보관함"
      },
      {
       "file": "index.html",
       "title": "글"
      },
      {
       "file": "post.html",
       "title": "글"
      }
     ]
    }
   ]
  },
  {
   "name": "Chat",
   "group": "Content",
   "summary": "대화 목록이다. 내 말은 오른쪽 말풍선, 상대·AI의 말은 왼쪽에 말풍선 없이 글로 두고, 보내는 중·실패·입력 중·근거를 같은 틀로 보인다.",
   "readme": true,
   "previewHeight": 640,
   "thumb": true,
   "usedIn": []
  },
  {
   "name": "CodeBlock",
   "group": "Content",
   "summary": "머리줄(파일 이름·언어·복사)이 달린 코드 상자와, 글 속에 끼우는 인라인 코드다. 줄 번호·줄 강조·diff·긴 줄 처리·펼치기를 갖춘다.",
   "readme": true,
   "previewHeight": 1180,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "products.html",
       "title": "상품"
      }
     ]
    },
    {
     "site": "blog",
     "name": "느린 기록",
     "pages": [
      {
       "file": "about.html",
       "title": "소개"
      },
      {
       "file": "archive.html",
       "title": "보관함"
      },
      {
       "file": "index.html",
       "title": "글"
      },
      {
       "file": "post.html",
       "title": "글"
      }
     ]
    },
    {
     "site": "docs",
     "name": "잇다 문서",
     "pages": [
      {
       "file": "api.html",
       "title": "API 참조"
      },
      {
       "file": "changelog.html",
       "title": "변경 기록"
      },
      {
       "file": "guide.html",
       "title": "반복 알림과 시간대"
      },
      {
       "file": "index.html",
       "title": "설치와 첫 알림"
      }
     ]
    }
   ]
  },
  {
   "name": "Diagram",
   "group": "Content",
   "summary": "손으로 자리를 잡아 그리는 편집용 다이어그램이다. 설명하는 글, 발표, 문서의 대표 그림에 쓴다. 인라인 SVG 위에 `ui-diagram__*` 클래스로 색과 글꼴을 입히고, 값은 전부 토큰에서 온다. 밝은 테마와 어두운 테마를 같은 마크업으로 따라간다.",
   "readme": true,
   "previewHeight": 1500,
   "thumb": true,
   "usedIn": [
    {
     "site": "docs",
     "name": "잇다 문서",
     "pages": [
      {
       "file": "guide.html",
       "title": "반복 알림과 시간대"
      }
     ]
    }
   ]
  },
  {
   "name": "DoDont",
   "group": "Content",
   "summary": "해야 할 것과 하지 말 것을 나란히 놓는 두 칸이다. 칸 위의 성공·위험 띠와 판정 이름표가 어느 쪽인지 알리고, 그 아래에 예시와 설명이 온다.",
   "readme": true,
   "previewHeight": 640,
   "thumb": true,
   "usedIn": []
  },
  {
   "name": "Example",
   "group": "Content",
   "summary": "부품 예시를 보이는 틀이다. 위 막대에서 테마(밝음·어두움)와 폭(기본·넓게·390)을 바꾸고, 예시의 코드를 펼치거나 복사한다.",
   "readme": true,
   "previewHeight": 1500,
   "thumb": true,
   "usedIn": []
  },
  {
   "name": "Heading",
   "group": "Content",
   "summary": "화면과 절의 제목. 모양 단계(`display`·1·2·3)와 제목 옆 배지·동작 줄, 위 설명(eyebrow)이 있다.",
   "readme": true,
   "previewHeight": 520,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "index.html",
       "title": "오늘 현황"
      },
      {
       "file": "orders.html",
       "title": "주문"
      },
      {
       "file": "products.html",
       "title": "상품"
      },
      {
       "file": "settings.html",
       "title": "설정"
      }
     ]
    },
    {
     "site": "blog",
     "name": "느린 기록",
     "pages": [
      {
       "file": "about.html",
       "title": "소개"
      },
      {
       "file": "archive.html",
       "title": "보관함"
      },
      {
       "file": "index.html",
       "title": "글"
      },
      {
       "file": "post.html",
       "title": "글"
      }
     ]
    },
    {
     "site": "landing",
     "name": "모아",
     "pages": [
      {
       "file": "index.html",
       "title": "모아"
      },
      {
       "file": "signup.html",
       "title": "가입"
      }
     ]
    },
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "calendar.html",
       "title": "일정"
      },
      {
       "file": "index.html",
       "title": "내 할 일"
      },
      {
       "file": "issues.html",
       "title": "이슈"
      },
      {
       "file": "team.html",
       "title": "팀원"
      }
     ]
    },
    {
     "site": "store",
     "name": "소담 공방 상점",
     "pages": [
      {
       "file": "cart.html",
       "title": "장바구니"
      },
      {
       "file": "checkout.html",
       "title": "주문하기"
      },
      {
       "file": "index.html",
       "title": "상품"
      },
      {
       "file": "product.html",
       "title": "상품 상세"
      }
     ]
    },
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "index.html",
       "title": "게시판"
      },
      {
       "file": "profile.html",
       "title": "프로필"
      },
      {
       "file": "thread.html",
       "title": "글"
      },
      {
       "file": "write.html",
       "title": "글쓰기"
      }
     ]
    },
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "detail.html",
       "title": "수업 상세"
      },
      {
       "file": "index.html",
       "title": "공방 수업과 작업실 찾기"
      },
      {
       "file": "mine.html",
       "title": "내 예약"
      },
      {
       "file": "reserve.html",
       "title": "예약하기"
      }
     ]
    },
    {
     "site": "finance",
     "name": "살림",
     "pages": [
      {
       "file": "budget.html",
       "title": "예산"
      },
      {
       "file": "index.html",
       "title": "이번 달"
      },
      {
       "file": "report.html",
       "title": "연간 보고"
      },
      {
       "file": "transactions.html",
       "title": "거래 내역"
      }
     ]
    }
   ]
  },
  {
   "name": "Kbd",
   "group": "Content",
   "summary": "키보드 키를 글자로 보이는 작은 자판 모양 표시. 기본 `ui-kbd`는 툴팁 CSS에 있고, 이 컴포넌트가 크기와 키 조합을 더한다.",
   "readme": true,
   "previewHeight": 380,
   "thumb": true,
   "usedIn": [
    {
     "site": "docs",
     "name": "잇다 문서",
     "pages": [
      {
       "file": "api.html",
       "title": "API 참조"
      },
      {
       "file": "changelog.html",
       "title": "변경 기록"
      },
      {
       "file": "guide.html",
       "title": "반복 알림과 시간대"
      },
      {
       "file": "index.html",
       "title": "설치와 첫 알림"
      }
     ]
    }
   ]
  },
  {
   "name": "Markdown",
   "group": "Content",
   "summary": "마크다운이 바뀐 HTML 을 시스템 글꼴과 간격으로 읽게 하는 글 스타일 `ui-prose` 와, 변환·정화·렌더를 한 번에 하는 `Armatura.markdown.render` 다.",
   "readme": true,
   "previewHeight": 900,
   "thumb": true,
   "usedIn": [
    {
     "site": "blog",
     "name": "느린 기록",
     "pages": [
      {
       "file": "about.html",
       "title": "소개"
      },
      {
       "file": "archive.html",
       "title": "보관함"
      },
      {
       "file": "index.html",
       "title": "글"
      },
      {
       "file": "post.html",
       "title": "글"
      }
     ]
    },
    {
     "site": "docs",
     "name": "잇다 문서",
     "pages": [
      {
       "file": "api.html",
       "title": "API 참조"
      },
      {
       "file": "changelog.html",
       "title": "변경 기록"
      },
      {
       "file": "guide.html",
       "title": "반복 알림과 시간대"
      },
      {
       "file": "index.html",
       "title": "설치와 첫 알림"
      }
     ]
    },
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "calendar.html",
       "title": "일정"
      },
      {
       "file": "issues.html",
       "title": "이슈"
      }
     ]
    },
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "thread.html",
       "title": "글"
      }
     ]
    }
   ]
  },
  {
   "name": "Mermaid",
   "group": "Content",
   "summary": "Mermaid 문법으로 쓴 흐름도·시퀀스·상태도를 그리는 틀이다. 머리줄(제목·「다이어그램/원문」 탭·확대·축소·맞추기·원문 복사)과 그림 밑 설명(figcaption), 그리는 중·문법 오류 상태를 갖는다.",
   "readme": true,
   "previewHeight": 1500,
   "thumb": true,
   "usedIn": [
    {
     "site": "docs",
     "name": "잇다 문서",
     "pages": [
      {
       "file": "guide.html",
       "title": "반복 알림과 시간대"
      }
     ]
    }
   ]
  },
  {
   "name": "Text",
   "group": "Content",
   "summary": "본문 글자의 크기·색·굵기와 줄 자르기, 형광 강조. 날짜·숫자를 같은 꼴로 만드는 `Armatura.format`도 이 폴더의 규칙이다.",
   "readme": true,
   "previewHeight": 760,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "orders.html",
       "title": "주문"
      },
      {
       "file": "products.html",
       "title": "상품"
      },
      {
       "file": "settings.html",
       "title": "설정"
      }
     ]
    },
    {
     "site": "blog",
     "name": "느린 기록",
     "pages": [
      {
       "file": "about.html",
       "title": "소개"
      },
      {
       "file": "archive.html",
       "title": "보관함"
      },
      {
       "file": "index.html",
       "title": "글"
      },
      {
       "file": "post.html",
       "title": "글"
      }
     ]
    },
    {
     "site": "landing",
     "name": "모아",
     "pages": [
      {
       "file": "index.html",
       "title": "모아"
      },
      {
       "file": "signup.html",
       "title": "가입"
      }
     ]
    },
    {
     "site": "docs",
     "name": "잇다 문서",
     "pages": [
      {
       "file": "api.html",
       "title": "API 참조"
      },
      {
       "file": "changelog.html",
       "title": "변경 기록"
      },
      {
       "file": "guide.html",
       "title": "반복 알림과 시간대"
      },
      {
       "file": "index.html",
       "title": "설치와 첫 알림"
      }
     ]
    },
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "calendar.html",
       "title": "일정"
      },
      {
       "file": "index.html",
       "title": "내 할 일"
      },
      {
       "file": "issues.html",
       "title": "이슈"
      },
      {
       "file": "team.html",
       "title": "팀원"
      }
     ]
    },
    {
     "site": "store",
     "name": "소담 공방 상점",
     "pages": [
      {
       "file": "cart.html",
       "title": "장바구니"
      },
      {
       "file": "checkout.html",
       "title": "주문하기"
      },
      {
       "file": "index.html",
       "title": "상품"
      },
      {
       "file": "product.html",
       "title": "상품 상세"
      }
     ]
    },
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "index.html",
       "title": "게시판"
      },
      {
       "file": "profile.html",
       "title": "프로필"
      },
      {
       "file": "thread.html",
       "title": "글"
      },
      {
       "file": "write.html",
       "title": "글쓰기"
      }
     ]
    },
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "detail.html",
       "title": "수업 상세"
      },
      {
       "file": "index.html",
       "title": "공방 수업과 작업실 찾기"
      },
      {
       "file": "mine.html",
       "title": "내 예약"
      },
      {
       "file": "reserve.html",
       "title": "예약하기"
      }
     ]
    },
    {
     "site": "finance",
     "name": "살림",
     "pages": [
      {
       "file": "budget.html",
       "title": "예산"
      },
      {
       "file": "transactions.html",
       "title": "거래 내역"
      }
     ]
    }
   ]
  },
  {
   "name": "Avatar",
   "group": "Identity",
   "summary": "사람이나 팀의 얼굴 사진 또는 머리글자를 동그랗게 보이는 표시이며, 겹친 묶음도 있다.",
   "readme": true,
   "previewHeight": 420,
   "thumb": true,
   "usedIn": [
    {
     "site": "commerce",
     "name": "소담 공방 주문 관리",
     "pages": [
      {
       "file": "index.html",
       "title": "오늘 현황"
      },
      {
       "file": "orders.html",
       "title": "주문"
      },
      {
       "file": "products.html",
       "title": "상품"
      },
      {
       "file": "settings.html",
       "title": "설정"
      }
     ]
    },
    {
     "site": "blog",
     "name": "느린 기록",
     "pages": [
      {
       "file": "about.html",
       "title": "소개"
      },
      {
       "file": "archive.html",
       "title": "보관함"
      },
      {
       "file": "index.html",
       "title": "글"
      },
      {
       "file": "post.html",
       "title": "글"
      }
     ]
    },
    {
     "site": "landing",
     "name": "모아",
     "pages": [
      {
       "file": "index.html",
       "title": "모아"
      }
     ]
    },
    {
     "site": "docs",
     "name": "잇다 문서",
     "pages": [
      {
       "file": "changelog.html",
       "title": "변경 기록"
      }
     ]
    },
    {
     "site": "workspace",
     "name": "한마당",
     "pages": [
      {
       "file": "calendar.html",
       "title": "일정"
      },
      {
       "file": "index.html",
       "title": "내 할 일"
      },
      {
       "file": "issues.html",
       "title": "이슈"
      },
      {
       "file": "team.html",
       "title": "팀원"
      }
     ]
    },
    {
     "site": "community",
     "name": "마실",
     "pages": [
      {
       "file": "index.html",
       "title": "게시판"
      },
      {
       "file": "profile.html",
       "title": "프로필"
      },
      {
       "file": "thread.html",
       "title": "글"
      },
      {
       "file": "write.html",
       "title": "글쓰기"
      }
     ]
    },
    {
     "site": "booking",
     "name": "자리",
     "pages": [
      {
       "file": "detail.html",
       "title": "수업 상세"
      },
      {
       "file": "index.html",
       "title": "공방 수업과 작업실 찾기"
      },
      {
       "file": "mine.html",
       "title": "내 예약"
      },
      {
       "file": "reserve.html",
       "title": "예약하기"
      }
     ]
    },
    {
     "site": "finance",
     "name": "살림",
     "pages": [
      {
       "file": "budget.html",
       "title": "예산"
      },
      {
       "file": "index.html",
       "title": "이번 달"
      },
      {
       "file": "report.html",
       "title": "연간 보고"
      },
      {
       "file": "transactions.html",
       "title": "거래 내역"
      }
     ]
    }
   ]
  }
 ],
 "templateCategories": [
  {
   "id": "dashboard",
   "label": "대시보드",
   "count": 2
  },
  {
   "id": "table",
   "label": "표",
   "count": 2
  },
  {
   "id": "form",
   "label": "입력 폼",
   "count": 1
  },
  {
   "id": "settings",
   "label": "설정",
   "count": 1
  },
  {
   "id": "auth",
   "label": "로그인",
   "count": 1
  },
  {
   "id": "tools",
   "label": "도구",
   "count": 3
  },
  {
   "id": "content",
   "label": "콘텐츠",
   "count": 3
  },
  {
   "id": "ai",
   "label": "AI",
   "count": 3
  },
  {
   "id": "gallery",
   "label": "갤러리",
   "count": 1
  },
  {
   "id": "shell",
   "label": "앱 틀",
   "count": 2
  },
  {
   "id": "state",
   "label": "상태 화면",
   "count": 2
  }
 ],
 "templates": [
  {
   "name": "TemplateAnalytics",
   "group": "Templates",
   "summary": "고른 기간의 지표를 지난 기간과 견주고, 추이·유입 경로·분포를 차트로 읽는 분석 화면 견본이다.",
   "readme": true,
   "previewHeight": 1100,
   "thumb": true,
   "category": "dashboard",
   "density": "compact",
   "densitySet": true,
   "label": "Analytics",
   "densityLabel": "촘촘"
  },
  {
   "name": "TemplateDashboard",
   "group": "Templates",
   "summary": "여러 묶음의 진척을 한 화면에서 훑고, 봐야 할 곳으로 바로 들어가는 요약 화면 견본이다.",
   "readme": true,
   "previewHeight": 900,
   "thumb": true,
   "category": "dashboard",
   "density": "regular",
   "densitySet": true,
   "label": "Dashboard",
   "densityLabel": "보통"
  },
  {
   "name": "TemplateListDetail",
   "group": "Templates",
   "summary": "목록에서 행을 누르면 오른쪽 상세 칸이 목록을 밀어내며 열리는 업무 화면 견본이다. 목록은 계속 눌려서 행을 넘겨 가며 본다.",
   "readme": true,
   "previewHeight": 800,
   "thumb": true,
   "category": "table",
   "density": "compact",
   "densitySet": true,
   "label": "ListDetail",
   "densityLabel": "촘촘"
  },
  {
   "name": "TemplateTable",
   "group": "Templates",
   "summary": "행이 수십~수백 개인 데이터를 쪽 전체 폭의 표 하나로 찾고, 거르고, 골라서 한꺼번에 처리하는 화면 견본이다.",
   "readme": true,
   "previewHeight": 900,
   "thumb": true,
   "category": "table",
   "density": "compact",
   "densitySet": true,
   "label": "Table",
   "densityLabel": "촘촘"
  },
  {
   "name": "TemplateForm",
   "group": "Templates",
   "summary": "입력 칸이 많은 긴 폼의 견본이다. 묶음·두 칸 행·오류 요약·하단 고정 제출 줄을 갖춘다.",
   "readme": true,
   "previewHeight": 820,
   "thumb": true,
   "category": "form",
   "density": "regular",
   "densitySet": true,
   "label": "Form",
   "densityLabel": "보통"
  },
  {
   "name": "TemplateSettings",
   "group": "Templates",
   "summary": "왼쪽에 설정 분류를 두고 오른쪽에 분류별 내용을 보이는 설정 화면 견본이다.",
   "readme": true,
   "previewHeight": 820,
   "thumb": true,
   "category": "settings",
   "density": "regular",
   "densitySet": true,
   "label": "Settings",
   "densityLabel": "보통"
  },
  {
   "name": "TemplateAuth",
   "group": "Templates",
   "summary": "가운데 카드 하나로 이루어진 로그인 화면 견본이다. 화면 전체가 쪽 틀(`ui-page`)이고, 카드 안 제목과 설명은 쪽 머리(`ui-page-header`)다.",
   "readme": true,
   "previewHeight": 760,
   "thumb": true,
   "category": "auth",
   "density": "regular",
   "densitySet": true,
   "label": "Auth",
   "densityLabel": "보통"
  },
  {
   "name": "TemplateBoard",
   "group": "Templates",
   "summary": "상태별 열에 카드를 늘어놓고 카드를 끌어 옮기는 칸반 보드 견본이다.",
   "readme": true,
   "previewHeight": 820,
   "thumb": true,
   "category": "tools",
   "density": "compact",
   "densitySet": true,
   "label": "Board",
   "densityLabel": "촘촘"
  },
  {
   "name": "TemplateCalendar",
   "group": "Templates",
   "summary": "왼쪽에 한 달 달력, 오른쪽에 고른 날의 일정 목록을 두고 대화상자로 새 일정을 만드는 달력 일정 견본이다.",
   "readme": true,
   "previewHeight": 820,
   "thumb": true,
   "category": "tools",
   "density": "compact",
   "densitySet": true,
   "label": "Calendar",
   "densityLabel": "촘촘"
  },
  {
   "name": "TemplateEditor",
   "group": "Templates",
   "summary": "왼쪽 레이어 나무, 가운데 캔버스, 오른쪽 속성 패널, 위 도구 막대로 이루어진 디자인·문서 편집기 견본이다.",
   "readme": true,
   "previewHeight": 820,
   "thumb": true,
   "category": "tools",
   "density": "compact",
   "densitySet": true,
   "label": "Editor",
   "densityLabel": "촘촘"
  },
  {
   "name": "TemplateArticle",
   "group": "Templates",
   "summary": "상단 막대 아래에 쪽 머리, 본문, 오른쪽 목차를 두고 글 끝에 글쓴이 카드를 두는 긴 글 쪽 견본이다.",
   "readme": true,
   "previewHeight": 880,
   "thumb": true,
   "category": "content",
   "density": "regular",
   "densitySet": true,
   "label": "Article",
   "densityLabel": "보통"
  },
  {
   "name": "TemplatePricing",
   "group": "Templates",
   "summary": "요금제 세 칸, 요금제별 기능 비교표, 자주 묻는 질문을 띠 셋으로 쌓은 요금 쪽 견본이다.",
   "readme": true,
   "previewHeight": 900,
   "thumb": true,
   "category": "content",
   "density": "spacious",
   "densitySet": true,
   "label": "Pricing",
   "densityLabel": "여유"
  },
  {
   "name": "TemplateProfile",
   "group": "Templates",
   "summary": "사람 한 명의 이름·역할·상태를 쪽 머리에 두고, 아래에 활동·맡은 일·소개 탭과 옆 칸의 팀·연락 카드를 두는 소개 쪽 견본이다.",
   "readme": true,
   "previewHeight": 860,
   "thumb": true,
   "category": "content",
   "density": "regular",
   "densitySet": true,
   "label": "Profile",
   "densityLabel": "보통"
  },
  {
   "name": "TemplateAgentWork",
   "group": "Templates",
   "summary": "AI가 한 일의 기록을 가운데에, 그 일로 만든 문서를 오른쪽 칸에 나란히 두는 에이전트 작업 화면 견본이다.",
   "readme": true,
   "previewHeight": 860,
   "thumb": true,
   "category": "ai",
   "density": "regular",
   "densitySet": true,
   "label": "AgentWork",
   "densityLabel": "보통"
  },
  {
   "name": "TemplateAiStart",
   "group": "Templates",
   "summary": "「무엇부터 시작할까요?」 제목 아래 큰 입력 칸과 추천 작업을 두는 AI 첫 화면 견본이다.",
   "readme": true,
   "previewHeight": 820,
   "thumb": true,
   "category": "ai",
   "density": "regular",
   "densitySet": true,
   "label": "AiStart",
   "densityLabel": "보통"
  },
  {
   "name": "TemplateChat",
   "group": "Templates",
   "summary": "왼쪽에 대화 목록, 가운데에 메시지와 입력 칸을 두는 AI 대화 화면 견본이다.",
   "readme": true,
   "previewHeight": 860,
   "thumb": true,
   "category": "ai",
   "density": "regular",
   "densitySet": true,
   "label": "Chat",
   "densityLabel": "보통"
  },
  {
   "name": "TemplateGallery",
   "group": "Templates",
   "summary": "사진을 정사각 칸 격자로 늘어놓고, 분류로 거르고, 누르면 대화상자에서 크게 보는 갤러리 쪽 견본이다.",
   "readme": true,
   "previewHeight": 860,
   "thumb": true,
   "category": "gallery",
   "density": "spacious",
   "densitySet": true,
   "label": "Gallery",
   "densityLabel": "여유"
  },
  {
   "name": "TemplateDocs",
   "group": "Templates",
   "summary": "왼쪽 탐색, 읽는 본문, 오른쪽 목차로 이루어진 문서 쪽 견본이다. 겉 틀은 앱 틀(`ui-app-shell`)이고, 본문은 읽는 쪽 틀(`ui-page data-frame=\"read\"`)이다.",
   "readme": true,
   "previewHeight": 820,
   "thumb": true,
   "category": "shell",
   "density": "regular",
   "densitySet": true,
   "label": "Docs",
   "densityLabel": "보통"
  },
  {
   "name": "TemplateInbox",
   "group": "Templates",
   "summary": "폴더 · 메일 목록 · 읽기 창이 나란히 놓이는 세 칸 셸 견본이다. 좁은 화면에서는 목록과 읽기 창이 한 칸씩 보인다.",
   "readme": true,
   "previewHeight": 800,
   "thumb": true,
   "category": "shell",
   "density": "compact",
   "densitySet": true,
   "label": "Inbox",
   "densityLabel": "촘촘"
  },
  {
   "name": "TemplateEmpty",
   "group": "Templates",
   "summary": "처음 쓰는 사람이 데이터 없는 화면을 만났을 때 보이는 첫 사용 화면 견본이다. 빈 상태와 시작 체크리스트를 함께 둔다.",
   "readme": true,
   "previewHeight": 780,
   "thumb": true,
   "category": "state",
   "density": "regular",
   "densitySet": true,
   "label": "Empty",
   "densityLabel": "보통"
  },
  {
   "name": "TemplateError",
   "group": "Templates",
   "summary": "404와 500 두 상태를 같은 틀로 보이는 오류 화면 견본이다. 일러스트 없이 큰 숫자와 글만 쓴다.",
   "readme": true,
   "previewHeight": 680,
   "thumb": true,
   "category": "state",
   "density": "regular",
   "densitySet": true,
   "label": "Error",
   "densityLabel": "보통"
  }
 ],
 "principles": [
  {
   "title": "내용 원칙",
   "intro": [],
   "groups": [
    {
     "title": "",
     "items": [
      "화면 문구는 한 제품 안에서 한 말투로 통일한다. 고객이 보는 화면은 합니다체(「저장했습니다」), 내부 도구는 한다체(「막힌 항목이 없다」)가 기본값이다. 한 화면에 둘을 섞지 않는다.",
      "단추 글자는 무슨 일이 일어나는지 동사로 쓴다: 「저장」「초대 보내기」. 「확인」「예」처럼 무엇을 하는지 알 수 없는 말은 피한다. 위험한 동작의 확인 단추는 동작 이름을 그대로 반복한다(「계정 삭제」).",
      "오류 문구는 무엇이 잘못됐고 어떻게 고치는지를 한 문장씩 쓴다: 「비밀번호가 맞지 않습니다. 대소문자를 확인해 주세요.」 사과나 「알 수 없는 오류」로 끝내지 않는다.",
      "사람이 아는 이름으로 부른다. 「웹훅 설정」 대신 「알림 받을 곳」. 화면에 내부 동작(「캐시를 갱신하는 중」)을 설명하지 않는다.",
      "빈 상태는 무엇이 비었는지와 첫 동작을 쓴다: 「아직 프로젝트가 없습니다」 + 「새 프로젝트」 단추.",
      "빈 상태·오류 화면도 쪽 머리는 정상 화면과 같다. 목록 자리에만 빈 상태·오류를 넣고, 쪽 제목을 상태 문장으로 바꾸거나 쪽 머리를 지우지 않는다(`patterns.md` 「빈·불러오는 중·오류 세 상태 고르기」).",
      "숫자는 손으로 적지 않고 화면 코드가 데이터에서 센다. 천 단위 쉼표(`1,284`), 단위는 붙여 쓴다(`10MB`, `3분 전`). 자리가 좁은 큰 수는 `Armatura.format.compact`로 줄인다 — 한국어 화면은 `1.2만`·`3.5억`, 영어 화면은 `1.2K`·`2.5M`. 표처럼 정확한 값을 견줘야 하는 자리에서는 줄이지 않는다.",
      "이름 뒤 조사는 `Armatura.format.particle(이름, \"은/는\")`으로 받침에 맞춰 고른다. 이름과 조사 사이에 따옴표가 끼면 조사만 주는 `Armatura.format.josa`를 쓴다(`「${t}」${josa(t, \"은/는\")}`). 「국그릇은(는)」처럼 둘을 함께 적지 않는다 — 토스트·대화상자·접근성 이름(`aria-label`)도 같다.",
      "날짜·시각은 한 제품 안에서 한 꼴로 통일하고, 한 함수에서 만든다. 기본 스타일의 꼴은 `10-15 16:46`(월-일 시:분), 연도가 필요한 기록에서만 `2026-10-15 16:46`이다. 상대 시각은 하루 안만 「3시간 전」이고, 하루가 넘으면 「12월 3일」(해가 다르면 「2025년 12월 3일」)이다.",
      "제품 이름은 공식 표기 그대로 쓴다(GitHub, Slack). 이모지를 장식으로 쓰지 않는다."
     ]
    }
   ]
  },
  {
   "title": "조립 원칙",
   "intro": [],
   "groups": [
    {
     "title": "",
     "items": [
      "**기본값만으로 맞는다.** 부품을 어디에 붙여도 덮어쓰기 없이 높이·간격·글자 위계가 맞아야 한다. 예를 들어 머리 막대는 앱 틀 상단, 위 내비게이션, 서랍 머리, 휴대폰 메뉴 머리, 사이드바 이름 줄이 모두 `bar`(56px) 하나를 쓴다. 그래서 나란히 놓여도 구분선이 한 줄로 이어진다. 제품에서 어긋나 보이면 제품 CSS로 덮지 않고 이 저장소를 고친다.",
      "**같은 역할은 같은 값이다.** 같은 관계의 요소 사이 간격은 같은 단계, 같은 역할의 글자는 같은 크기와 굵기다. 1~3px 어긋난 「거의 맞는」 정렬을 남기지 않는다.",
      "**어려운 내용에서 깨지지 않는다.** 긴 이름, 0건, 수천 건, 오류, 390px 폭, 어두운 테마에서도 잘리거나 넘치거나 겹치지 않아야 한다. `examples/sample-site/`의 사이트들이 이 상황을 일부러 담고 있다."
     ]
    }
   ]
  },
  {
   "title": "사람이 짠 화면처럼",
   "intro": [
    "모델이 만든 화면에 유독 자주 나오고 사람 디자이너의 작업에는 드문 습관들이 있다. 하나하나가 틀린 것은 아니지만, 여럿이 겹치면 화면이 기계로 찍어 낸 것처럼 읽힌다. 근거는 전문 디자이너가 사람과 AI의 결과물을 블라인드로 고른 평가(Contra Labs Frontier Design, 2026-11)다. 이 평가에서는 규칙 점수가 높아도 이런 습관이 많은 쪽이 졌다. Armatura의 부품은 이 습관을 기본값으로 갖지 않는다. 화면을 조립할 때도 아래를 지킨다."
   ],
   "groups": [
    {
     "title": "위계와 강조",
     "items": [
      "제목 하나로 말한다. 제목 위의 작은 라벨(`overline`)은 제목에 없는 정보(날짜, 분류)가 있을 때만 쓰고, 제목을 되풀이하지 않는다. 제목 아래 작은 라벨·태그를 세 층 이상 쌓지 않는다. 위계는 제목과 본문 두 단계로 끝낸다.",
      "강조는 크기와 굵기의 위계로 한다. 제목 속 한 단어만 기울이거나 다른 색으로 칠하지 않는다.",
      "글자 크기는 정해진 단계(`type`)에서 고른다. 제목이 본문의 네 배를 넘는 것은 첫 화면의 결과 숫자나 이름 하나뿐이다.",
      "첫 화면에는 시선을 받을 것 하나(큰 숫자, 그림, 제목)에 힘을 준다. 모든 요소를 같은 무게로 늘어놓지 않는다."
     ]
    },
    {
     "title": "묶음과 배치",
     "items": [
      "모든 내용을 카드에 담지 않는다. 구역은 제목, 여백, 구분선으로 나눈다. `ui-card`는 눌리는 것이나 서로 바꿀 수 있는 항목(상품, 글, 요금제)에만 쓴다.",
      "구역에 01·02·03 번호를 붙이지 않는다. 번호는 실제 순서가 있는 절차(`ui-stepper`, 설치 단계)에만 쓴다.",
      "구역 제목은 왼쪽 정렬이 기본이다. 가운데 정렬은 첫 화면 한 구역이나 빈 상태처럼 홀로 선 블록에만 쓴다.",
      "똑같은 크기의 카드 세 개를 가로로 나란히 두는 배치를 습관으로 쓰지 않는다. 항목 수와 무게가 다르면 배치도 달라야 한다.",
      "장식으로 기울이지 않는다. 카드, 휴대폰 목업, 스티커를 비스듬히 놓는 것은 기울임에 뜻이 있을 때만 쓴다."
     ]
    },
    {
     "title": "장식과 기호",
     "items": [
      "단추와 링크 끝에 `→`·`↗`를 붙이지 않는다. 동사로 된 단추 글자로 충분하다. 바깥 사이트로 나가는 링크만 표시한다.",
      "독자가 쓰지 않는 기술 수치(상태 표시, 버전 번호, 좌표)를 장식으로 붙이지 않는다.",
      "곳곳에 작은 보조 문구를 달지 않는다. 보조 문구 없이 읽히게 본문을 고친다.",
      "보라·파랑 그라데이션 배경, 네온 강조색, 카드 왼쪽의 색 막대, 아이콘 대신 쓴 이모지를 쓰지 않는다. 색은 「색 — 두 층」의 역할대로 쓰고, 강조색은 한 화면에 한두 곳이다."
     ]
    },
    {
     "title": "내용",
     "items": [
      "제목은 무엇을 주는지 한 문장으로 쓴다. 「빠르게. 쉽게. 함께.」처럼 짧은 구절을 늘어놓은 슬로건으로 쓰지 않는다. 구역 라벨은 구역의 이름을 그대로 쓴다.",
      "혜택만 말하고 멈추지 않는다. 어떻게, 얼마나, 무엇으로 증명되는지까지 쓴다. 주장 하나에 근거 하나를 붙인다.",
      "지어낸 후기, 실적 숫자, 인증, 고객 로고를 넣지 않는다. 보기용 예시 내용이면 그렇다고 한 번 밝힌다."
     ]
    },
    {
     "title": "취향",
     "items": [
      "주제에서 출발한다. 색, 사진, 글꼴 변형은 그 제품의 세계에서 가져온다. 주제에 고유한 모양이 없으면(업무, 돈, 데이터) 분명한 시각 규칙 하나를 정해 끝까지 지킨다.",
      "대담함보다 마감이 먼저다. 눌림, 포커스, 꺼짐, 빈 상태, 오류, 바닥글까지 빈 데 없이 채운 화면이 반쯤 만든 대담한 화면을 이긴다."
     ]
    }
   ]
  }
 ],
 "sampleThemes": [
  {
   "id": "base",
   "name": "기본 스타일",
   "summary": "살의 첫 벌. 흰 바탕·회색 화면·검정 주 단추·체리 캔디 키 컬러·Pretendard 글꼴·옅은 선으로 가르는 업무용 화면",
   "file": null,
   "css": "",
   "brandHex": null,
   "brand": {
    "50": "oklch(97.5% 0.016 1)",
    "100": "oklch(94.0% 0.036 1)",
    "200": "oklch(87.0% 0.080 1)",
    "300": "oklch(77.0% 0.135 1)",
    "400": "oklch(64.0% 0.199 1)",
    "500": "oklch(59.0% 0.211 1)",
    "600": "oklch(51.0% 0.189 1)",
    "700": "oklch(44.0% 0.165 1)",
    "800": "oklch(36.0% 0.130 1)",
    "900": "oklch(28.0% 0.095 1)"
   },
   "fonts": {
    "sans": "\"Pretendard Variable\", Pretendard, \"Apple SD Gothic Neo\", \"Malgun Gothic\", system-ui, sans-serif",
    "display": "\"Pretendard Variable\", Pretendard, \"Apple SD Gothic Neo\", \"Malgun Gothic\", system-ui, sans-serif",
    "mono": "\"IBM Plex Mono\", \"Pretendard Variable\", Pretendard, \"Apple SD Gothic Neo\", \"Malgun Gothic\", ui-monospace, Menlo, monospace"
   },
   "import": null,
   "radius": {
    "radius-xs": "4px",
    "radius-sm": "6px",
    "radius-md": "8px",
    "radius-lg": "10px",
    "radius-xl": "14px"
   },
   "contrast": {
    "pairs": 484,
    "fails": 0,
    "lowest": {
     "fg": "warning",
     "bg": "surface",
     "theme": "light",
     "preset": null,
     "ratio": 3.0,
     "need": 3,
     "margin": 1.0010875294147374
    }
   }
  },
  {
   "id": "ink",
   "name": "먹",
   "summary": "남색 키 컬러에 명조 제목, 각진 모서리, 얕고 또렷한 그림자다. 글을 오래 읽는 문서·잡지 화면에 맞춘다.",
   "file": "themes/ink.css",
   "css": "@import url(\"https://fonts.googleapis.com/css2?family=Hahmlet:wght@400;500;600;700&display=swap\");\n\n/* Armatura 견본 테마 「먹」(ink) — themes/themes.json 에서 scripts/build_themes.py 가 만들었다. 손으로 고치지 않는다.\n   남색 키 컬러에 명조 제목, 각진 모서리, 얕고 또렷한 그림자다. 글을 오래 읽는 문서·잡지 화면에 맞춘다.\n   대표색 #3b5bdb → brand-50~900. tokens.css 다음에 불러온다. 바꾸는 값: 브랜드 색 · 글꼴 · 모서리 · 그림자. */\n\n:root, [data-theme=\"light\"] {\n  --brand-50: oklch(97.5% 0.016 268);\n  --brand-100: oklch(94.0% 0.036 268);\n  --brand-200: oklch(87.0% 0.080 268);\n  --brand-300: oklch(77.0% 0.134 268);\n  --brand-400: oklch(59.1% 0.199 268);\n  --brand-500: oklch(58.0% 0.211 268);\n  --brand-600: oklch(51.0% 0.189 268);\n  --brand-700: oklch(44.0% 0.164 268);\n  --brand-800: oklch(36.0% 0.129 268);\n  --brand-900: oklch(28.0% 0.094 268);\n  --shadow-xs: 0 1px 0 oklch(22% 0.02 268 / 0.08);\n  --shadow-sm: 0 1px 2px oklch(22% 0.02 268 / 0.12);\n  --shadow-md: 0 2px 6px oklch(22% 0.02 268 / 0.12), 0 0 0 1px oklch(22% 0.02 268 / 0.06);\n  --shadow-lg: 0 6px 16px oklch(22% 0.02 268 / 0.16), 0 0 0 1px oklch(22% 0.02 268 / 0.06);\n}\n\n[data-theme=\"dark\"] {\n  --shadow-xs: 0 1px 0 oklch(0% 0 0 / 0.5);\n  --shadow-sm: 0 1px 2px oklch(0% 0 0 / 0.5);\n  --shadow-md: 0 2px 6px oklch(0% 0 0 / 0.55), 0 0 0 1px oklch(100% 0 0 / 0.08);\n  --shadow-lg: 0 6px 16px oklch(0% 0 0 / 0.6), 0 0 0 1px oklch(100% 0 0 / 0.1);\n}\n\n@media (prefers-color-scheme: dark) {\n  :root:not([data-theme]) {\n    --shadow-xs: 0 1px 0 oklch(0% 0 0 / 0.5);\n    --shadow-sm: 0 1px 2px oklch(0% 0 0 / 0.5);\n    --shadow-md: 0 2px 6px oklch(0% 0 0 / 0.55), 0 0 0 1px oklch(100% 0 0 / 0.08);\n    --shadow-lg: 0 6px 16px oklch(0% 0 0 / 0.6), 0 0 0 1px oklch(100% 0 0 / 0.1);\n  }\n}\n\n:root {\n  --font-display: Hahmlet, \"Pretendard Variable\", Pretendard, \"Apple SD Gothic Neo\", \"Malgun Gothic\", serif;\n  --radius-xs: 2px;\n  --radius-sm: 3px;\n  --radius-md: 4px;\n  --radius-lg: 6px;\n  --radius-xl: 8px;\n}\n",
   "brandHex": "#3b5bdb",
   "brand": {
    "50": "oklch(97.5% 0.016 268)",
    "100": "oklch(94.0% 0.036 268)",
    "200": "oklch(87.0% 0.080 268)",
    "300": "oklch(77.0% 0.134 268)",
    "400": "oklch(59.1% 0.199 268)",
    "500": "oklch(58.0% 0.211 268)",
    "600": "oklch(51.0% 0.189 268)",
    "700": "oklch(44.0% 0.164 268)",
    "800": "oklch(36.0% 0.129 268)",
    "900": "oklch(28.0% 0.094 268)"
   },
   "fonts": {
    "sans": "\"Pretendard Variable\", Pretendard, \"Apple SD Gothic Neo\", \"Malgun Gothic\", system-ui, sans-serif",
    "display": "Hahmlet, \"Pretendard Variable\", Pretendard, \"Apple SD Gothic Neo\", \"Malgun Gothic\", serif",
    "mono": "\"IBM Plex Mono\", \"Pretendard Variable\", Pretendard, \"Apple SD Gothic Neo\", \"Malgun Gothic\", ui-monospace, Menlo, monospace"
   },
   "import": "https://fonts.googleapis.com/css2?family=Hahmlet:wght@400;500;600;700&display=swap",
   "radius": {
    "radius-xs": "2px",
    "radius-sm": "3px",
    "radius-md": "4px",
    "radius-lg": "6px",
    "radius-xl": "8px"
   },
   "contrast": {
    "pairs": 484,
    "fails": 0,
    "lowest": {
     "fg": "warning",
     "bg": "surface",
     "theme": "light",
     "preset": null,
     "ratio": 3.0,
     "need": 3,
     "margin": 1.0010875294147374
    }
   }
  },
  {
   "id": "forest",
   "name": "숲",
   "summary": "초록 키 컬러에 IBM Plex Sans KR, 둥근 모서리, 넓게 퍼지는 그림자다. 손님이 보는 상점·예약 화면에 맞춘다.",
   "file": "themes/forest.css",
   "css": "@import url(\"https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@400;500;600;700&display=swap\");\n\n/* Armatura 견본 테마 「숲」(forest) — themes/themes.json 에서 scripts/build_themes.py 가 만들었다. 손으로 고치지 않는다.\n   초록 키 컬러에 IBM Plex Sans KR, 둥근 모서리, 넓게 퍼지는 그림자다. 손님이 보는 상점·예약 화면에 맞춘다.\n   대표색 #2f9e44 → brand-50~900. tokens.css 다음에 불러온다. 바꾸는 값: 브랜드 색 · 글꼴 · 모서리 · 그림자. */\n\n:root, [data-theme=\"light\"] {\n  --brand-50: oklch(97.5% 0.013 146);\n  --brand-100: oklch(94.0% 0.029 146);\n  --brand-200: oklch(87.0% 0.065 146);\n  --brand-300: oklch(77.0% 0.110 146);\n  --brand-400: oklch(61.7% 0.162 146);\n  --brand-500: oklch(54.5% 0.172 146);\n  --brand-600: oklch(51.0% 0.154 146);\n  --brand-700: oklch(44.0% 0.134 146);\n  --brand-800: oklch(36.0% 0.106 146);\n  --brand-900: oklch(28.0% 0.077 146);\n  --shadow-xs: 0 1px 3px oklch(30% 0.04 146 / 0.08);\n  --shadow-sm: 0 2px 8px oklch(30% 0.04 146 / 0.1);\n  --shadow-md: 0 12px 32px oklch(30% 0.04 146 / 0.12);\n  --shadow-lg: 0 24px 56px oklch(30% 0.04 146 / 0.18), 0 4px 12px oklch(30% 0.04 146 / 0.08);\n}\n\n[data-theme=\"dark\"] {\n  --shadow-xs: 0 1px 3px oklch(0% 0 0 / 0.45);\n  --shadow-sm: 0 2px 8px oklch(0% 0 0 / 0.45);\n  --shadow-md: 0 12px 32px oklch(0% 0 0 / 0.55), 0 0 0 1px oklch(100% 0 0 / 0.06);\n  --shadow-lg: 0 24px 56px oklch(0% 0 0 / 0.65), 0 0 0 1px oklch(100% 0 0 / 0.08);\n}\n\n@media (prefers-color-scheme: dark) {\n  :root:not([data-theme]) {\n    --shadow-xs: 0 1px 3px oklch(0% 0 0 / 0.45);\n    --shadow-sm: 0 2px 8px oklch(0% 0 0 / 0.45);\n    --shadow-md: 0 12px 32px oklch(0% 0 0 / 0.55), 0 0 0 1px oklch(100% 0 0 / 0.06);\n    --shadow-lg: 0 24px 56px oklch(0% 0 0 / 0.65), 0 0 0 1px oklch(100% 0 0 / 0.08);\n  }\n}\n\n:root {\n  --font-sans: \"IBM Plex Sans KR\", \"Apple SD Gothic Neo\", \"Malgun Gothic\", system-ui, sans-serif;\n  --font-display: \"IBM Plex Sans KR\", \"Apple SD Gothic Neo\", \"Malgun Gothic\", system-ui, sans-serif;\n  --radius-xs: 6px;\n  --radius-sm: 8px;\n  --radius-md: 12px;\n  --radius-lg: 16px;\n  --radius-xl: 20px;\n}\n",
   "brandHex": "#2f9e44",
   "brand": {
    "50": "oklch(97.5% 0.013 146)",
    "100": "oklch(94.0% 0.029 146)",
    "200": "oklch(87.0% 0.065 146)",
    "300": "oklch(77.0% 0.110 146)",
    "400": "oklch(61.7% 0.162 146)",
    "500": "oklch(54.5% 0.172 146)",
    "600": "oklch(51.0% 0.154 146)",
    "700": "oklch(44.0% 0.134 146)",
    "800": "oklch(36.0% 0.106 146)",
    "900": "oklch(28.0% 0.077 146)"
   },
   "fonts": {
    "sans": "\"IBM Plex Sans KR\", \"Apple SD Gothic Neo\", \"Malgun Gothic\", system-ui, sans-serif",
    "display": "\"IBM Plex Sans KR\", \"Apple SD Gothic Neo\", \"Malgun Gothic\", system-ui, sans-serif",
    "mono": "\"IBM Plex Mono\", \"Pretendard Variable\", Pretendard, \"Apple SD Gothic Neo\", \"Malgun Gothic\", ui-monospace, Menlo, monospace"
   },
   "import": "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@400;500;600;700&display=swap",
   "radius": {
    "radius-xs": "6px",
    "radius-sm": "8px",
    "radius-md": "12px",
    "radius-lg": "16px",
    "radius-xl": "20px"
   },
   "contrast": {
    "pairs": 484,
    "fails": 0,
    "lowest": {
     "fg": "warning",
     "bg": "surface",
     "theme": "light",
     "preset": null,
     "ratio": 3.0,
     "need": 3,
     "margin": 1.0010875294147374
    }
   }
  },
  {
   "id": "plum",
   "name": "자두",
   "summary": "자주 키 컬러에 운영체제 글꼴, 조금 좁힌 모서리, 그림자 대신 1px 고리다. 글꼴을 내려받지 않는 업무 도구에 맞춘다.",
   "file": "themes/plum.css",
   "css": "/* Armatura 견본 테마 「자두」(plum) — themes/themes.json 에서 scripts/build_themes.py 가 만들었다. 손으로 고치지 않는다.\n   자주 키 컬러에 운영체제 글꼴, 조금 좁힌 모서리, 그림자 대신 1px 고리다. 글꼴을 내려받지 않는 업무 도구에 맞춘다.\n   대표색 #ae3ec9 → brand-50~900. tokens.css 다음에 불러온다. 바꾸는 값: 브랜드 색 · 글꼴 · 모서리 · 그림자. */\n\n:root, [data-theme=\"light\"] {\n  --brand-50: oklch(97.5% 0.017 319);\n  --brand-100: oklch(94.0% 0.039 319);\n  --brand-200: oklch(87.0% 0.087 319);\n  --brand-300: oklch(77.0% 0.148 319);\n  --brand-400: oklch(60.8% 0.219 319);\n  --brand-500: oklch(59.0% 0.232 319);\n  --brand-600: oklch(51.0% 0.208 319);\n  --brand-700: oklch(44.0% 0.180 319);\n  --brand-800: oklch(36.0% 0.142 319);\n  --brand-900: oklch(28.0% 0.104 319);\n  --shadow-xs: 0 0 0 1px oklch(22% 0.01 319 / 0.08);\n  --shadow-sm: 0 0 0 1px oklch(22% 0.01 319 / 0.1);\n  --shadow-md: 0 0 0 1px oklch(22% 0.01 319 / 0.14), 0 2px 4px oklch(22% 0.01 319 / 0.06);\n  --shadow-lg: 0 0 0 1px oklch(22% 0.01 319 / 0.16), 0 4px 8px oklch(22% 0.01 319 / 0.08);\n}\n\n[data-theme=\"dark\"] {\n  --shadow-xs: 0 0 0 1px oklch(100% 0 0 / 0.08);\n  --shadow-sm: 0 0 0 1px oklch(100% 0 0 / 0.1);\n  --shadow-md: 0 0 0 1px oklch(100% 0 0 / 0.14), 0 2px 4px oklch(0% 0 0 / 0.4);\n  --shadow-lg: 0 0 0 1px oklch(100% 0 0 / 0.16), 0 4px 8px oklch(0% 0 0 / 0.5);\n}\n\n@media (prefers-color-scheme: dark) {\n  :root:not([data-theme]) {\n    --shadow-xs: 0 0 0 1px oklch(100% 0 0 / 0.08);\n    --shadow-sm: 0 0 0 1px oklch(100% 0 0 / 0.1);\n    --shadow-md: 0 0 0 1px oklch(100% 0 0 / 0.14), 0 2px 4px oklch(0% 0 0 / 0.4);\n    --shadow-lg: 0 0 0 1px oklch(100% 0 0 / 0.16), 0 4px 8px oklch(0% 0 0 / 0.5);\n  }\n}\n\n:root {\n  --font-sans: system-ui, -apple-system, \"Apple SD Gothic Neo\", \"Malgun Gothic\", \"Noto Sans KR\", sans-serif;\n  --font-display: system-ui, -apple-system, \"Apple SD Gothic Neo\", \"Malgun Gothic\", \"Noto Sans KR\", sans-serif;\n  --font-mono: ui-monospace, Menlo, Consolas, \"Apple SD Gothic Neo\", \"Malgun Gothic\", monospace;\n  --radius-xs: 3px;\n  --radius-sm: 5px;\n  --radius-md: 6px;\n  --radius-lg: 8px;\n  --radius-xl: 10px;\n}\n",
   "brandHex": "#ae3ec9",
   "brand": {
    "50": "oklch(97.5% 0.017 319)",
    "100": "oklch(94.0% 0.039 319)",
    "200": "oklch(87.0% 0.087 319)",
    "300": "oklch(77.0% 0.148 319)",
    "400": "oklch(60.8% 0.219 319)",
    "500": "oklch(59.0% 0.232 319)",
    "600": "oklch(51.0% 0.208 319)",
    "700": "oklch(44.0% 0.180 319)",
    "800": "oklch(36.0% 0.142 319)",
    "900": "oklch(28.0% 0.104 319)"
   },
   "fonts": {
    "sans": "system-ui, -apple-system, \"Apple SD Gothic Neo\", \"Malgun Gothic\", \"Noto Sans KR\", sans-serif",
    "display": "system-ui, -apple-system, \"Apple SD Gothic Neo\", \"Malgun Gothic\", \"Noto Sans KR\", sans-serif",
    "mono": "ui-monospace, Menlo, Consolas, \"Apple SD Gothic Neo\", \"Malgun Gothic\", monospace"
   },
   "import": null,
   "radius": {
    "radius-xs": "3px",
    "radius-sm": "5px",
    "radius-md": "6px",
    "radius-lg": "8px",
    "radius-xl": "10px"
   },
   "contrast": {
    "pairs": 484,
    "fails": 0,
    "lowest": {
     "fg": "warning",
     "bg": "surface",
     "theme": "light",
     "preset": null,
     "ratio": 3.0,
     "need": 3,
     "margin": 1.0010875294147374
    }
   }
  }
 ],
 "nav": {
  "groups": [
   {
    "id": "start",
    "label": "시작하기",
    "items": [
     {
      "key": "index",
      "href": "index.html",
      "label": "개요",
      "exists": true
     },
     {
      "key": "getting-started",
      "href": "getting-started.html",
      "label": "시작하기",
      "exists": true
     },
     {
      "key": "principles",
      "href": "principles.html",
      "label": "원칙",
      "exists": true
     }
    ],
    "components": false,
    "templates": false,
    "samples": false
   },
   {
    "id": "foundations",
    "label": "기초",
    "items": [
     {
      "key": "tokens",
      "href": "tokens.html",
      "label": "토큰",
      "exists": true
     },
     {
      "key": "foundations-color",
      "href": "foundations-color.html",
      "label": "색",
      "exists": true
     },
     {
      "key": "foundations-type",
      "href": "foundations-type.html",
      "label": "글자",
      "exists": true
     },
     {
      "key": "foundations-space",
      "href": "foundations-space.html",
      "label": "간격과 밀도",
      "exists": true
     },
     {
      "key": "foundations-radius",
      "href": "foundations-radius.html",
      "label": "모서리",
      "exists": true
     },
     {
      "key": "foundations-shadow",
      "href": "foundations-shadow.html",
      "label": "그림자",
      "exists": true
     },
     {
      "key": "foundations-motion",
      "href": "foundations-motion.html",
      "label": "움직임",
      "exists": true
     },
     {
      "key": "foundations-icons",
      "href": "foundations-icons.html",
      "label": "아이콘",
      "exists": true
     },
     {
      "key": "foundations-layout",
      "href": "foundations-layout.html",
      "label": "레이아웃",
      "exists": true
     },
     {
      "key": "foundations-accessibility",
      "href": "foundations-accessibility.html",
      "label": "접근성",
      "exists": true
     }
    ],
    "components": false,
    "templates": false,
    "samples": false
   },
   {
    "id": "components",
    "label": "컴포넌트",
    "items": [
     {
      "key": "components",
      "href": "components.html",
      "label": "전체 목록",
      "exists": true
     }
    ],
    "components": true,
    "templates": false,
    "samples": false
   },
   {
    "id": "templates",
    "label": "템플릿",
    "items": [
     {
      "key": "templates",
      "href": "templates.html",
      "label": "전체 목록",
      "exists": true
     }
    ],
    "components": false,
    "templates": true,
    "samples": false
   },
   {
    "id": "themes",
    "label": "테마",
    "items": [
     {
      "key": "themes",
      "href": "themes.html",
      "label": "견본 테마",
      "exists": true
     }
    ],
    "components": false,
    "templates": false,
    "samples": false
   },
   {
    "id": "playground",
    "label": "놀이터",
    "items": [
     {
      "key": "playground",
      "href": "playground.html",
      "label": "HTML 편집과 미리보기",
      "exists": true
     }
    ],
    "components": false,
    "templates": false,
    "samples": false
   },
   {
    "id": "samples",
    "label": "샘플",
    "items": [
     {
      "key": "samples",
      "href": "samples.html",
      "label": "전체 목록",
      "exists": true
     }
    ],
    "components": false,
    "templates": false,
    "samples": true
   },
   {
    "id": "guides",
    "label": "",
    "items": [
     {
      "key": "patterns",
      "href": "patterns.html",
      "label": "패턴",
      "exists": true
     },
     {
      "key": "content",
      "href": "content.html",
      "label": "문구",
      "exists": true
     },
     {
      "key": "changelog",
      "href": "changelog.html",
      "label": "변경 기록",
      "exists": true
     },
     {
      "key": "contributing",
      "href": "contributing.html",
      "label": "기여",
      "exists": true
     }
    ],
    "components": false,
    "templates": false,
    "samples": false
   }
  ],
  "sections": [
   {
    "id": "docs",
    "label": "문서",
    "href": "index.html",
    "groups": [
     "start",
     "foundations",
     "guides"
    ],
    "external": false
   },
   {
    "id": "components",
    "label": "컴포넌트",
    "href": "components.html",
    "groups": [
     "components"
    ],
    "external": false
   },
   {
    "id": "templates",
    "label": "템플릿",
    "href": "templates.html",
    "groups": [
     "templates"
    ],
    "external": false
   },
   {
    "id": "themes",
    "label": "테마",
    "href": "themes.html",
    "groups": [
     "themes"
    ],
    "external": false
   },
   {
    "id": "playground",
    "label": "놀이터",
    "href": "playground.html",
    "groups": [
     "playground"
    ],
    "external": false
   },
   {
    "id": "samples",
    "label": "샘플",
    "href": "samples.html",
    "groups": [
     "samples"
    ],
    "external": false
   }
  ]
 },
 "samples": [
  {
   "dir": "commerce",
   "name": "소담 공방 주문 관리",
   "kind": "업무 관리",
   "focus": "상태가 많은 데이터 표, 서랍 상세, 일괄 처리, 차트",
   "icon": "tray",
   "desc": "작은 도자기 가게의 주문·출고·재고. 상태가 14가지인 주문과 데이터 표가 중심이다.",
   "parts": [
    "AppShell",
    "DataTable",
    "Drawer",
    "Chart",
    "Stat",
    "Dialog"
   ],
   "density": "compact",
   "pages": [
    {
     "file": "index.html",
     "title": "오늘 현황"
    },
    {
     "file": "orders.html",
     "title": "주문"
    },
    {
     "file": "products.html",
     "title": "상품"
    },
    {
     "file": "settings.html",
     "title": "설정"
    }
   ],
   "states": [
    {
     "path": "index.html?scenario=late",
     "file": "index.html",
     "note": "출고 마감 뒤, 다음 출고는 월요일"
    },
    {
     "path": "index.html?scenario=closed",
     "file": "index.html",
     "note": "상점 닫힘 띠"
    },
    {
     "path": "index.html?scenario=empty",
     "file": "index.html",
     "note": "첫 주문 전"
    },
    {
     "path": "index.html?scenario=error",
     "file": "index.html",
     "note": "불러오기 실패"
    },
    {
     "path": "orders.html?act=select",
     "file": "orders.html",
     "note": "고르기를 켜고 두 건을 고른 채(좁은 폭 쌓인 표에 선택 칸이 나온다)"
    },
    {
     "path": "orders.html?group=action",
     "file": "orders.html",
     "note": "처리 필요 묶음"
    },
    {
     "path": "orders.html?scenario=huge",
     "file": "orders.html",
     "note": "주문 약 9,900건"
    },
    {
     "path": "orders.html?scenario=empty",
     "file": "orders.html",
     "note": "주문 0건"
    },
    {
     "path": "orders.html?open=status:부분 출고",
     "file": "orders.html",
     "note": "서랍: 줄마다 상태가 다른 주문"
    },
    {
     "path": "orders.html?open=status:환불 완료",
     "file": "orders.html",
     "note": "서랍: 부분 환불과 긴 처리 기록"
    },
    {
     "path": "orders.html?open=status:주소 확인 필요",
     "file": "orders.html",
     "note": "서랍: 오류 알림과 동작 단추"
    },
    {
     "path": "orders.html?open=SD-25190",
     "file": "orders.html",
     "note": "서랍: 긴 받는 분 이름·주소·요청 사항"
    },
    {
     "path": "orders.html?open=status:출고 준비&act=invoice&invalid=1",
     "file": "orders.html",
     "note": "송장 등록 대화상자, 빈 칸 오류"
    },
    {
     "path": "products.html?expand=P02",
     "file": "products.html",
     "note": "옵션 펼침, 품절·재고 부족"
    },
    {
     "path": "settings.html?invalid=1",
     "file": "settings.html",
     "note": "폼 오류 세 칸"
    },
    {
     "path": "settings.html?act=close",
     "file": "settings.html",
     "note": "상점 닫기 확인"
    },
    {
     "path": "orders.html?act=tip",
     "file": "orders.html",
     "note": "새로고침 단추의 Tooltip을 연 채로"
    },
    {
     "path": "orders.html?open=status:배송 중",
     "file": "orders.html",
     "note": "서랍: 배송지 머리의 출력 ButtonGroup, 송장 번호 복사 단추"
    }
   ],
   "thumb": true
  },
  {
   "dir": "blog",
   "name": "느린 기록",
   "kind": "블로그",
   "focus": "긴 본문, 목차, 코드 블록, 댓글, 글 목록",
   "icon": "article",
   "desc": "한 사람이 쓰는 개발·생활 글. 긴 본문, 목차, 코드, 댓글처럼 읽는 화면을 본다.",
   "parts": [
    "TopNav",
    "Prose",
    "CodeBlock",
    "Pagination",
    "Tag",
    "TextField"
   ],
   "density": "spacious",
   "pages": [
    {
     "file": "index.html",
     "title": "글"
    },
    {
     "file": "post.html",
     "title": "글"
    },
    {
     "file": "archive.html",
     "title": "보관함"
    },
    {
     "file": "about.html",
     "title": "소개"
    }
   ],
   "states": [
    {
     "path": "index.html?q=고양이",
     "file": "index.html",
     "note": "검색 결과 없음"
    },
    {
     "path": "index.html?scenario=empty",
     "file": "index.html",
     "note": "글 0편"
    },
    {
     "path": "index.html?scenario=error",
     "file": "index.html",
     "note": "불러오기 실패, 다시 시도"
    },
    {
     "path": "post.html?id=no-friday-deploy",
     "file": "post.html",
     "note": "긴 글: 목차, 표, Bash·YAML 코드, 그림 자리, 각주, 댓글 답글"
    },
    {
     "path": "post.html?id=sourdough-90days#s-4",
     "file": "post.html",
     "note": "본문 속 다른 사람의 인용(Blockquote). prose 안에서 회색 상자가 겹치는 결함이 보인다"
    },
    {
     "path": "post.html?id=first-postmortem",
     "file": "post.html",
     "note": "아주 긴 제목(경로·제목·보관함)"
    },
    {
     "path": "post.html?id=first-snow",
     "file": "post.html",
     "note": "한 줄짜리 글, 목차 없음"
    },
    {
     "path": "post.html?id=new-laptop#comments",
     "file": "post.html",
     "note": "댓글 46개(답글 포함 75), 긴 이름·긴 댓글·끊을 곳 없는 주소, 더 보기"
    },
    {
     "path": "post.html?id=books-to-read&invalid=1#t-write",
     "file": "post.html",
     "note": "태그 없는 글, 댓글 0개, 댓글 폼 오류 네 칸"
    },
    {
     "path": "about.html?invalid=1",
     "file": "about.html",
     "note": "구독 폼 오류(메일 꼴 틀림, 동의 빠짐)"
    }
   ],
   "thumb": true
  },
  {
   "dir": "landing",
   "name": "모아",
   "kind": "랜딩 페이지",
   "focus": "첫 화면, 가격표, 자주 묻는 질문, 문의 폼, 단계형 가입",
   "icon": "globe-simple",
   "desc": "가게의 예약·대기 알림 서비스 소개. 첫 화면, 가격표, 자주 묻는 질문, 문의 폼, 단계형 가입이 있다.",
   "parts": [
    "TopNav",
    "SegmentedControl",
    "Accordion",
    "Stepper",
    "SelectableCard"
   ],
   "density": "spacious",
   "pages": [
    {
     "file": "index.html",
     "title": "모아"
    },
    {
     "file": "signup.html",
     "title": "가입"
    }
   ],
   "states": [
    {
     "path": "index.html?billing=year#pricing",
     "file": "index.html",
     "note": "연간 요금, 추천 요금제 강조, 기능 비교 표"
    },
    {
     "path": "index.html?scenario=long&billing=year#pricing",
     "file": "index.html",
     "note": "아주 긴 요금제 이름과 1,075,000원/월 금액, 긴 가게·손님 이름"
    },
    {
     "path": "index.html?scenario=empty",
     "file": "index.html",
     "note": "제품 모형의 대기 손님 0팀"
    },
    {
     "path": "index.html?form=invalid",
     "file": "index.html",
     "note": "도입 문의를 비워 보내 오류 요약과 칸 오류 다섯 개"
    },
    {
     "path": "index.html?scenario=error&form=submit",
     "file": "index.html",
     "note": "문의 보내기 실패와 「다시 보내기」"
    },
    {
     "path": "index.html?form=submit",
     "file": "index.html",
     "note": "문의를 보낸 뒤 받은 내용 요약"
    },
    {
     "path": "signup.html?step=3&plan=shop",
     "file": "signup.html",
     "note": "가입 3단계: 요금제 고르기(SelectableCard)"
    },
    {
     "path": "signup.html?step=2&otp=wrong",
     "file": "signup.html",
     "note": "번호 인증 2단계: 틀린 인증번호 오류, 남은 시간 03:00, 남은 시도 4번"
    },
    {
     "path": "signup.html?invalid=1",
     "file": "signup.html",
     "note": "가입 1단계를 비워 넘기려 해 칸 오류 세 개"
    },
    {
     "path": "signup.html?scenario=error&step=4&agree=all&submit=1",
     "file": "signup.html",
     "note": "약관 동의 뒤 가입 실패와 「다시 시도」"
    }
   ],
   "thumb": true
  },
  {
   "dir": "docs",
   "name": "잇다 문서",
   "kind": "개발 문서",
   "focus": "문서 트리, 코드 탭, API 표, 검색 창, 옛 버전 띠",
   "icon": "file-text",
   "desc": "일정 알림 라이브러리의 문서. 문서 트리, 코드 탭, API 표, 검색 창을 본다.",
   "parts": [
    "TreeList",
    "Tabs",
    "CodeBlock",
    "CommandPalette",
    "Table",
    "Banner"
   ],
   "density": "regular",
   "pages": [
    {
     "file": "index.html",
     "title": "설치와 첫 알림"
    },
    {
     "file": "guide.html",
     "title": "반복 알림과 시간대"
    },
    {
     "file": "api.html",
     "title": "API 참조"
    },
    {
     "file": "changelog.html",
     "title": "변경 기록"
    }
   ],
   "states": [
    {
     "path": "guide.html#states",
     "file": "guide.html",
     "note": "상태도(Mermaid → Armatura 렌더), 좁은 폭에서 가로 스크롤, 영문 선 라벨이 대문자로 바뀌는 결함"
    },
    {
     "path": "guide.html#route",
     "file": "guide.html",
     "note": "손으로 배치한 구조도(Diagram). 390px에서는 그림 상자 안에서 가로로 스크롤한다"
    },
    {
     "path": "guide.html#rule",
     "file": "guide.html",
     "note": "아주 긴 코드 한 줄(가로 스크롤), 짧은 인라인 코드가 줄 끝에서 쪼개지는 결함"
    },
    {
     "path": "api.html#schedule-recurring",
     "file": "api.html",
     "note": "긴 함수 이름, 긴 타입 이름이 든 매개변수 표, 새 기능 배지"
    },
    {
     "path": "api.html#set-quiet-hours",
     "file": "api.html",
     "note": "「더 이상 쓰지 않음」 배지와 diff 코드"
    },
    {
     "path": "api.html?v=2.4",
     "file": "api.html",
     "note": "옛 버전 띠, 고른 버전에 없는 함수의 알림 상자"
    },
    {
     "path": "index.html?q=웹훅",
     "file": "index.html",
     "note": "검색 팔레트, 결과 없음"
    },
    {
     "path": "api.html?nav=open",
     "file": "api.html",
     "note": "문서 트리 서랍(좁은 폭에서 메뉴 단추가 여는 것), 긴 함수 이름이 서랍 밖으로 넘치는 결함"
    },
    {
     "path": "index.html?scenario=error",
     "file": "index.html",
     "note": "문서 불러오기 실패, 다시 시도 단추"
    }
   ],
   "thumb": true
  },
  {
   "dir": "workspace",
   "name": "한마당",
   "kind": "협업 도구",
   "focus": "이슈 목록과 보드, 이슈 서랍, 달력, 팀원 관리",
   "icon": "check-square",
   "desc": "작은 팀의 이슈·일정 관리. 목록과 보드, 이슈 서랍, 달력이 있다.",
   "parts": [
    "AppShell",
    "DataTable",
    "Drawer",
    "Calendar",
    "MultiSelect",
    "Combobox"
   ],
   "density": "compact",
   "pages": [
    {
     "file": "index.html",
     "title": "내 할 일"
    },
    {
     "file": "issues.html",
     "title": "이슈"
    },
    {
     "file": "calendar.html",
     "title": "일정"
    },
    {
     "file": "team.html",
     "title": "팀원"
    }
   ],
   "states": [
    {
     "path": "index.html?scenario=empty",
     "file": "index.html",
     "note": "팀을 막 만든 상태, 이슈 0건"
    },
    {
     "path": "issues.html?view=board",
     "file": "issues.html",
     "note": "보드 보기. 390px 에서 가로 스크롤"
    },
    {
     "path": "issues.html?scenario=huge&view=board",
     "file": "issues.html",
     "note": "이슈 600건, 「할 일」 열 215장(40장 뒤 더 보기)"
    },
    {
     "path": "issues.html?scenario=error",
     "file": "issues.html",
     "note": "불러오기 실패와 다시 시도"
    },
    {
     "path": "issues.html?open=long",
     "file": "issues.html",
     "note": "서랍: 아주 긴 제목, 설명(Markdown), 하위 작업, 댓글, 활동 기록"
    },
    {
     "path": "issues.html?act=new&invalid=1",
     "file": "issues.html",
     "note": "새 이슈 대화상자, 빈 제목·프로젝트 오류와 지난 마감일"
    },
    {
     "path": "issues.html?act=menu",
     "file": "issues.html",
     "note": "목록 첫 행의 오른쪽 클릭 메뉴(상태·담당자·복사·삭제)"
    },
    {
     "path": "issues.html?view=board&act=menu",
     "file": "issues.html",
     "note": "보드 첫 카드의 오른쪽 클릭 메뉴"
    },
    {
     "path": "index.html?act=noti",
     "file": "index.html",
     "note": "위 막대의 알림 팝오버(읽지 않은 알림 5개, 모두 읽음)"
    }
   ],
   "thumb": true
  },
  {
   "dir": "store",
   "name": "소담 공방 상점",
   "kind": "쇼핑몰",
   "focus": "상품 격자와 상세, 옵션, 장바구니, 단계형 주문. 아홉 사이트 가운데 이곳만 소비자 화면 프리셋(`<html data-preset=\"consumer\">`, 주 단추가 체리)을 쓴다",
   "icon": "storefront",
   "desc": "주문 관리와 같은 가게의 고객용 상점. 상품 목록, 옵션 고르기, 장바구니, 단계형 주문이 있다.",
   "parts": [
    "TopNav",
    "Card",
    "NumberInput",
    "Stepper",
    "SelectableCard",
    "Progress"
   ],
   "density": "regular",
   "pages": [
    {
     "file": "index.html",
     "title": "상품"
    },
    {
     "file": "product.html",
     "title": "상품 상세"
    },
    {
     "file": "cart.html",
     "title": "장바구니"
    },
    {
     "file": "checkout.html",
     "title": "주문하기"
    }
   ],
   "states": [
    {
     "path": "index.html?cat=deco&price=10000",
     "file": "index.html",
     "note": "분류 화병과 소품 + 가격 상한 10,000원, 결과 0개와 조건 지우기"
    },
    {
     "path": "index.html?scenario=error",
     "file": "index.html",
     "note": "불러오기 실패와 다시 시도"
    },
    {
     "path": "product.html?id=P02",
     "file": "product.html",
     "note": "옵션 셋 중 품절 하나, 긴 포장 옵션 이름"
    },
    {
     "path": "product.html?id=P09",
     "file": "product.html",
     "note": "주문 제작, 각인 글자 칸과 글자 수"
    },
    {
     "path": "cart.html?cart=demo",
     "file": "cart.html",
     "note": "품절 줄 경고, 할인 줄, 각인 줄, 무료 배송 달성"
    },
    {
     "path": "cart.html?scenario=empty",
     "file": "cart.html",
     "note": "빈 장바구니"
    },
    {
     "path": "checkout.html?cart=demo&invalid=1",
     "file": "checkout.html",
     "note": "배송지 빈 칸 오류 다섯과 오류 요약"
    },
    {
     "path": "checkout.html?cart=demo&fill=jeju&step=2&pay=deposit&coupon=WINTER10",
     "file": "checkout.html",
     "note": "무통장입금 기한, 쿠폰, 제주 추가 배송비가 겹친 합계"
    },
    {
     "path": "checkout.html?cart=demo&fill=jeju&step=3&pay=deposit&coupon=WINTER10&done=1",
     "file": "checkout.html",
     "note": "주문 완료, 입금 대기"
    }
   ],
   "thumb": true
  },
  {
   "dir": "community",
   "name": "마실",
   "kind": "커뮤니티",
   "focus": "게시판 목록, 댓글과 답글, 글쓰기, 프로필",
   "icon": "chat-circle",
   "desc": "동네 취미 모임 게시판. 글 목록, 댓글과 답글, 글쓰기, 프로필이 있다.",
   "parts": [
    "Tabs",
    "Avatar",
    "Timestamp",
    "ToggleButton",
    "FileUpload",
    "TagInput"
   ],
   "density": "regular",
   "pages": [
    {
     "file": "index.html",
     "title": "게시판"
    },
    {
     "file": "thread.html",
     "title": "글"
    },
    {
     "file": "write.html",
     "title": "글쓰기"
    },
    {
     "file": "profile.html",
     "title": "프로필"
    }
   ],
   "states": [
    {
     "path": "index.html?scenario=empty",
     "file": "index.html",
     "note": "글 0개, 모임 0개"
    },
    {
     "path": "index.html?scenario=error",
     "file": "index.html",
     "note": "불러오기 실패와 다시 시도"
    },
    {
     "path": "thread.html?id=p18",
     "file": "thread.html",
     "note": "댓글 300개, 지운 댓글 자리, 20개씩 더 보기"
    },
    {
     "path": "thread.html?id=p07",
     "file": "thread.html",
     "note": "아주 긴 제목, 긴 별명의 글쓴이, 모임 정보"
    },
    {
     "path": "thread.html?id=p15&invalid=1",
     "file": "thread.html",
     "note": "댓글 0개와 빈 댓글 제출 오류, 사진 3장 자리"
    },
    {
     "path": "thread.html?id=p36",
     "file": "thread.html",
     "note": "탈퇴한 사용자의 글"
    },
    {
     "path": "write.html?invalid=1",
     "file": "write.html",
     "note": "빈 칸으로 올려 오류 요약과 칸별 오류"
    },
    {
     "path": "write.html?act=meeting",
     "file": "write.html",
     "note": "말머리 「모임」과 지난 시각을 고른 모임 일시 오류, 서식 도구 줄"
    },
    {
     "path": "write.html?act=leave",
     "file": "write.html",
     "note": "쓰던 글이 있는 채로 나가기 확인 대화상자"
    },
    {
     "path": "profile.html?u=u19&act=report",
     "file": "profile.html",
     "note": "긴 별명 프로필과 신고 대화상자(제목이 넘친다)"
    },
    {
     "path": "profile.html?u=u02&act=block",
     "file": "profile.html",
     "note": "보통 길이 별명의 차단 대화상자(제목이 한 줄에 들어간다)"
    }
   ],
   "thumb": true
  },
  {
   "dir": "booking",
   "name": "자리",
   "kind": "예약",
   "focus": "날짜·시간대 고르기, 남은 자리, 단계형 예약과 취소",
   "icon": "calendar-blank",
   "desc": "원데이 수업·작업실 예약. 날짜와 시간대 고르기, 인원별 금액, 단계형 예약과 취소가 있다.",
   "parts": [
    "DateRangeInput",
    "Calendar",
    "SelectableCard",
    "Stepper",
    "Dialog"
   ],
   "density": "regular",
   "pages": [
    {
     "file": "index.html",
     "title": "공방 수업과 작업실 찾기"
    },
    {
     "file": "detail.html",
     "title": "수업 상세"
    },
    {
     "file": "reserve.html",
     "title": "예약하기"
    },
    {
     "file": "mine.html",
     "title": "내 예약"
    }
   ],
   "states": [
    {
     "path": "index.html?area=mullae&from=2026-12-05&to=2026-12-05&people=3",
     "file": "index.html",
     "note": "고른 날에 3명이 들어갈 자리 없음, 모두 찬 곳 묶음"
    },
    {
     "path": "index.html?scenario=empty",
     "file": "index.html",
     "note": "열린 수업 0건"
    },
    {
     "path": "detail.html?id=R01&date=2026-12-05&people=2",
     "file": "detail.html",
     "note": "1자리 남은 시간대가 2명이라 꺼짐, 마감 시간대, 다음 날 전부 마감"
    },
    {
     "path": "detail.html?id=R09",
     "file": "detail.html",
     "note": "4주 동안 모든 시간 마감, 빈자리 알림"
    },
    {
     "path": "reserve.html?id=R01&date=2026-12-05&time=14:00&people=1&step=3&hold=60",
     "file": "reserve.html",
     "note": "결제 단계: 자리 잡아 두기 남은 시간 01:00"
    },
    {
     "path": "reserve.html?id=R01&date=2026-12-05&time=14:00&people=1&expired=1",
     "file": "reserve.html",
     "note": "자리를 잡아 둔 시간이 끝나 1단계로 돌아온 안내"
    },
    {
     "path": "reserve.html?id=R05&date=2026-12-06&time=16:00&people=1&step=2&invalid=1",
     "file": "reserve.html",
     "note": "예약자 정보: 빈 칸·틀린 꼴 오류 문구가 다름"
    },
    {
     "path": "mine.html?act=cancel&rid=JR-48452",
     "file": "mine.html",
     "note": "취소 확인: 50% 환불 계산"
    },
    {
     "path": "mine.html?act=change&rid=JR-48213&time=16:30",
     "file": "mine.html",
     "note": "시간 바꾸기: 시간대를 고르지 않고 제출한 오류"
    },
    {
     "path": "mine.html?scenario=error",
     "file": "mine.html",
     "note": "불러오기 실패, 다시 시도"
    }
   ],
   "thumb": true
  },
  {
   "dir": "finance",
   "name": "살림",
   "kind": "가계부",
   "focus": "큰 숫자, 차트, 거래 표, 예산 사용률",
   "icon": "wallet",
   "desc": "한 가구의 수입·지출·예산. 큰 숫자, 차트, 거래 표, 예산 사용률이 중심이다.",
   "parts": [
    "Stat",
    "Chart",
    "DataTable",
    "Drawer",
    "Slider",
    "Progress"
   ],
   "density": "regular",
   "pages": [
    {
     "file": "index.html",
     "title": "이번 달"
    },
    {
     "file": "transactions.html",
     "title": "거래 내역"
    },
    {
     "file": "budget.html",
     "title": "예산"
    },
    {
     "file": "report.html",
     "title": "연간 보고"
    }
   ],
   "states": [
    {
     "path": "index.html?scenario=noincome",
     "file": "index.html",
     "note": "이번 달 수입 0원, 저축률 —"
    },
    {
     "path": "index.html?scenario=empty",
     "file": "index.html",
     "note": "가입 첫날, 거래 0건"
    },
    {
     "path": "index.html?scenario=error",
     "file": "index.html",
     "note": "불러오기 실패와 다시 시도"
    },
    {
     "path": "transactions.html?scenario=huge&from=2026-01-01",
     "file": "transactions.html",
     "note": "거래 2,000건"
    },
    {
     "path": "transactions.html?open=fx&split=1",
     "file": "transactions.html",
     "note": "서랍: 외화 결제와 나누기 줄"
    },
    {
     "path": "transactions.html?add=1&invalid=1",
     "file": "transactions.html",
     "note": "거래 추가: 빈 내용과 0원 금액 오류"
    },
    {
     "path": "budget.html?changed=1",
     "file": "budget.html",
     "note": "저장 전 바뀐 칸 3개, 넘음·80% 막대"
    }
   ],
   "thumb": true
  }
 ],
 "search": {
  "components": [
   {
    "name": "Icon",
    "group": "기본 요소",
    "hint": "Phosphor 아이콘 한 벌."
   },
   {
    "name": "Typography",
    "group": "기본 요소",
    "hint": "글자 스타일 전부를 한글·라틴·숫자로 함께 보는 견본이다."
   },
   {
    "name": "Accordion",
    "group": "배치",
    "hint": "머리 단추를 눌러 내용을 접고 펴는 절이다."
   },
   {
    "name": "AppShell",
    "group": "배치",
    "hint": "사이드바·상단 막대·본문·오른쪽 상세 패널로 이루어진 앱 바깥 틀이다."
   },
   {
    "name": "AspectRatio",
    "group": "배치",
    "hint": "이미지나 동영상이 들어갈 자리를 일정한 비율로 유지하는 상자다."
   },
   {
    "name": "Card",
    "group": "배치",
    "hint": "내용을 묶는 면."
   },
   {
    "name": "Cluster",
    "group": "배치",
    "hint": "자식을 가로로 놓다가 폭이 모자라면 다음 줄로 내리는 배치 틀이다."
   },
   {
    "name": "Container",
    "group": "배치",
    "hint": "본문 폭을 제한하고 가운데에 놓는 상자다."
   },
   {
    "name": "Divider",
    "group": "배치",
    "hint": "영역과 항목을 가르는 선이다."
   },
   {
    "name": "FormLayout",
    "group": "배치",
    "hint": "폼 칸을 쌓고 묶고 나란히 놓고, 아래 제출 줄과 오류 요약까지 한 틀로 다루는 배치 틀이다."
   },
   {
    "name": "Frame",
    "group": "배치",
    "hint": "화면을 머리·탐색·목록·본문·옆 칸·아래 줄 여섯 영역으로 나누는 영역 틀이다."
   },
   {
    "name": "Grid",
    "group": "배치",
    "hint": "열 격자다."
   },
   {
    "name": "Lines",
    "group": "배치",
    "hint": "쪽 여백과 본문 최대 폭을 세 줄 이름(끝에서 끝 bleed, 본문 폭 content, 글 폭 text)으로 주는 폭 선이다."
   },
   {
    "name": "Link",
    "group": "배치",
    "hint": "글 안에서 다른 곳으로 이어 주는 링크."
   },
   {
    "name": "Page",
    "group": "배치",
    "hint": "쪽의 위·아래·좌우 여백과 큰 덩어리 사이 간격을 주는 쪽 틀(ui-page)이다."
   },
   {
    "name": "ScrollArea",
    "group": "배치",
    "hint": "제한된 높이나 너비 안에서 내용을 스크롤하는 영역이다."
   },
   {
    "name": "Section",
    "group": "배치",
    "hint": "화면 안의 절 머리."
   },
   {
    "name": "Stack",
    "group": "배치",
    "hint": "자식을 세로로 쌓고 간격을 부모의 gap으로 주는 배치 틀이다."
   },
   {
    "name": "Table",
    "group": "배치",
    "hint": "행과 열로 읽는 데이터 표의 마크업 층."
   },
   {
    "name": "Tabs",
    "group": "배치",
    "hint": "같은 자리의 내용을 바꾸는 탭."
   },
   {
    "name": "Breadcrumb",
    "group": "탐색",
    "hint": "현재 위치까지의 경로를 앞에서부터 보여 주고, 앞 항목으로 돌아가는 링크가 된다."
   },
   {
    "name": "MobileNav",
    "group": "탐색",
    "hint": "휴대폰 아래 탭 막대와, 위쪽 막대의 메뉴 단추로 여는 전체 화면 메뉴다."
   },
   {
    "name": "Pagination",
    "group": "탐색",
    "hint": "긴 목록을 쪽으로 나눠 넘기는 단추 묶음."
   },
   {
    "name": "SectionSummary",
    "group": "탐색",
    "hint": "이 화면의 절마다 몇 건이 있는지 보이고, 누르면 그 절로 가는 목차 타일 줄이다."
   },
   {
    "name": "SidebarNav",
    "group": "탐색",
    "hint": "앱 왼쪽에 고정되는 내비게이션."
   },
   {
    "name": "Stepper",
    "group": "탐색",
    "hint": "여러 단계로 된 흐름(가입·결제)에서 지금 어디인지 보여 주는 진행 표시."
   },
   {
    "name": "TableOfContents",
    "group": "탐색",
    "hint": "쪽 안의 절로 건너가는 목차다."
   },
   {
    "name": "TopNav",
    "group": "탐색",
    "hint": "서비스 이름·주요 링크·동작을 가로로 놓은 위쪽 내비게이션 막대다."
   },
   {
    "name": "ActionBar",
    "group": "동작",
    "hint": "화면의 주 동작 단추 1~2개를 담는 줄이다."
   },
   {
    "name": "Button",
    "group": "동작",
    "hint": "동작을 일으키는 단추."
   },
   {
    "name": "ButtonGroup",
    "group": "동작",
    "hint": "이음매를 붙인 단추 묶음."
   },
   {
    "name": "CopyButton",
    "group": "동작",
    "hint": "이름·값 옆에 붙는 작은 복사 단추다."
   },
   {
    "name": "SegmentedControl",
    "group": "동작",
    "hint": "값 하나를 고르는 알약 선택 칸."
   },
   {
    "name": "ToggleButton",
    "group": "동작",
    "hint": "켜고 끄는 단추."
   },
   {
    "name": "ToggleGroup",
    "group": "동작",
    "hint": "토글 단추를 묶어 여러 개를 켜거나 하나만 켜게 하는 묶음."
   },
   {
    "name": "Toolbar",
    "group": "동작",
    "hint": "편집기 같은 화면의 도구 막대."
   },
   {
    "name": "Calendar",
    "group": "입력",
    "hint": "달 단위로 날짜를 보여 주고 하나 또는 기간을 고르게 하는 달력이다."
   },
   {
    "name": "Checkbox",
    "group": "입력",
    "hint": "여럿을 켜고 끄는 상자."
   },
   {
    "name": "Combobox",
    "group": "입력",
    "hint": "검색되는 선택 상자."
   },
   {
    "name": "Composer",
    "group": "입력",
    "hint": "메시지를 쓰고 보내는 칸이다."
   },
   {
    "name": "DateInput",
    "group": "입력",
    "hint": "날짜를 직접 쓰거나 달력에서 고르는 한 칸짜리 입력이다."
   },
   {
    "name": "DateRangeInput",
    "group": "입력",
    "hint": "시작일과 종료일을 한 칸에서 받는 기간 입력이다."
   },
   {
    "name": "DateTimeInput",
    "group": "입력",
    "hint": "날짜 칸과 시각 칸을 한 줄로 묶고, 어느 시간대인지 아래에 보이는 입력이다."
   },
   {
    "name": "FileUpload",
    "group": "입력",
    "hint": "파일 올리기 칸."
   },
   {
    "name": "MultiSelect",
    "group": "입력",
    "hint": "여러 개를 골라 칸 안 태그로 보이는 선택 상자."
   },
   {
    "name": "NumberInput",
    "group": "입력",
    "hint": "숫자 입력 칸과 빼기·더하기 단추."
   },
   {
    "name": "OtpInput",
    "group": "입력",
    "hint": "인증번호 칸."
   },
   {
    "name": "Radio",
    "group": "입력",
    "hint": "여럿 중 하나를 고르는 동그라미 묶음."
   },
   {
    "name": "Select",
    "group": "입력",
    "hint": "정해진 목록에서 하나를 고르는 칸."
   },
   {
    "name": "SelectableCard",
    "group": "입력",
    "hint": "카드 전체를 눌러 고르는 선택지."
   },
   {
    "name": "Slider",
    "group": "입력",
    "hint": "범위 입력."
   },
   {
    "name": "Switch",
    "group": "입력",
    "hint": "바로 적용되는 켜기·끄기."
   },
   {
    "name": "TagInput",
    "group": "입력",
    "hint": "자유 입력 태그(Tokenizer)."
   },
   {
    "name": "TextField",
    "group": "입력",
    "hint": "한 줄·여러 줄 글자 입력 칸."
   },
   {
    "name": "TimeInput",
    "group": "입력",
    "hint": "시각을 직접 쓰거나 간격 목록에서 고르는 입력이다."
   },
   {
    "name": "Alert",
    "group": "상태",
    "hint": "화면 안에 계속 남아 상태를 알리는 알림 상자다."
   },
   {
    "name": "Badge",
    "group": "상태",
    "hint": "상태를 색·점·낱말로 보이는 작은 칩과, 읽지 않은 개수를 보이는 개수 배지다."
   },
   {
    "name": "Banner",
    "group": "상태",
    "hint": "페이지 맨 위에 붙는 띠."
   },
   {
    "name": "EmptyState",
    "group": "상태",
    "hint": "내용이 비었거나 불러오지 못했을 때 이유와 첫 동작을 보이는 상자다."
   },
   {
    "name": "InlineConfirm",
    "group": "상태",
    "hint": "되돌릴 수 없지만 가벼운 동작을 그 자리에서 한 번 더 묻는 확인이다."
   },
   {
    "name": "Progress",
    "group": "상태",
    "hint": "진행 막대."
   },
   {
    "name": "Skeleton",
    "group": "상태",
    "hint": "불러오는 동안 자리 모양을 보이는 회색 틀이다."
   },
   {
    "name": "Spinner",
    "group": "상태",
    "hint": "독립 스피너."
   },
   {
    "name": "StatusDot",
    "group": "상태",
    "hint": "독립된 상태 점."
   },
   {
    "name": "Tag",
    "group": "상태",
    "hint": "상태가 아닌 분류를 보이는 태그와, 목록을 거르는 필터 칩이다."
   },
   {
    "name": "Toast",
    "group": "상태",
    "hint": "방금 한 동작의 결과를 잠깐 알리고 사라지는 쪽지다."
   },
   {
    "name": "BottomSheet",
    "group": "겹침",
    "hint": "휴대폰 아래에서 올라오는 시트이며, 손잡이로 높이 단계를 바꾸고 끌어 내려 닫는다."
   },
   {
    "name": "ChatPanel",
    "group": "겹침",
    "hint": "화면 오른쪽 아래에 떠 있는 대화창과 여는 단추다."
   },
   {
    "name": "CommandPalette",
    "group": "겹침",
    "hint": "⌘K(Ctrl+K)로 여는 검색 대화상자이며, 페이지 이동과 동작 실행을 키보드만으로 끝내게 한다."
   },
   {
    "name": "ContextMenu",
    "group": "겹침",
    "hint": "우클릭·메뉴 키·길게 누르기로 포인터 자리에 여는 메뉴이며, 모양과 항목은 Menu를 그대로 쓴다."
   },
   {
    "name": "Dialog",
    "group": "겹침",
    "hint": "화면을 막고 그 위에 뜨는 대화상자이며, 휴대폰에서는 아래에서 올라오는 시트가 된다."
   },
   {
    "name": "Drawer",
    "group": "겹침",
    "hint": "화면 오른쪽(기본)·왼쪽·아래에서 들어오는 패널이며, 아래 변형은 휴대폰 시트가 된다."
   },
   {
    "name": "HoverCard",
    "group": "겹침",
    "hint": "링크나 아바타에 포인터를 올리면 뜨는 미리보기 카드이며, 안에 링크와 단추를 둘 수 있다."
   },
   {
    "name": "Menu",
    "group": "겹침",
    "hint": "단추를 누르면 그 아래에 열리는 동작 목록이다(드롭다운 메뉴)."
   },
   {
    "name": "Popover",
    "group": "겹침",
    "hint": "단추 옆에 뜨는 작은 상자이며, 필터 설정이나 짧은 설명을 담는다."
   },
   {
    "name": "Tooltip",
    "group": "겹침",
    "hint": "아이콘이나 줄인 글자의 이름을 알려 주는 말풍선이다."
   },
   {
    "name": "Chart",
    "group": "데이터",
    "hint": "막대·선·스파크라인 차트."
   },
   {
    "name": "DataTable",
    "group": "데이터",
    "hint": "Table에 정렬·검색·선택·쪽 나눔·열 보이기를 얹은 데이터 표."
   },
   {
    "name": "FilterBar",
    "group": "데이터",
    "hint": "목록·표 위의 도구 한 줄이다."
   },
   {
    "name": "List",
    "group": "데이터",
    "hint": "제목·설명·앞 표시·뒤 동작을 한 행으로 묶는 목록이다."
   },
   {
    "name": "MetadataList",
    "group": "데이터",
    "hint": "주문 상세처럼 이름과 값을 짝지어 읽는 목록이다."
   },
   {
    "name": "OverflowList",
    "group": "데이터",
    "hint": "한 줄에 들어가는 항목만 표시하고 나머지를 +N 단추로 펼치는 목록이다."
   },
   {
    "name": "RowList",
    "group": "데이터",
    "hint": "표처럼 열이 맞는 목록이다."
   },
   {
    "name": "Stat",
    "group": "데이터",
    "hint": "요약 타일."
   },
   {
    "name": "StatusBar",
    "group": "데이터",
    "hint": "상태별 건수를 한 줄 막대로 잇는 누적 막대다."
   },
   {
    "name": "Timeline",
    "group": "데이터",
    "hint": "시간순 기록."
   },
   {
    "name": "Timer",
    "group": "데이터",
    "hint": "카운트다운과 스톱워치."
   },
   {
    "name": "Timestamp",
    "group": "데이터",
    "hint": "시각을 「3분 전」「12월 3일」처럼 읽기 쉬운 글자로 보이고 알아서 새로 고치는 time 요소."
   },
   {
    "name": "TreeList",
    "group": "데이터",
    "hint": "프로젝트 폴더처럼 부모와 자식이 있는 자료를 탐색하는 트리다."
   },
   {
    "name": "Blockquote",
    "group": "내용",
    "hint": "다른 사람의 말을 따옴표 기호와 출처 줄로 보이는 인용."
   },
   {
    "name": "Chat",
    "group": "내용",
    "hint": "대화 목록이다."
   },
   {
    "name": "CodeBlock",
    "group": "내용",
    "hint": "머리줄(파일 이름·언어·복사)이 달린 코드 상자와, 글 속에 끼우는 인라인 코드다."
   },
   {
    "name": "Diagram",
    "group": "내용",
    "hint": "손으로 자리를 잡아 그리는 편집용 다이어그램이다."
   },
   {
    "name": "DoDont",
    "group": "내용",
    "hint": "해야 할 것과 하지 말 것을 나란히 놓는 두 칸이다."
   },
   {
    "name": "Example",
    "group": "내용",
    "hint": "부품 예시를 보이는 틀이다."
   },
   {
    "name": "Heading",
    "group": "내용",
    "hint": "화면과 절의 제목."
   },
   {
    "name": "Kbd",
    "group": "내용",
    "hint": "키보드 키를 글자로 보이는 작은 자판 모양 표시."
   },
   {
    "name": "Markdown",
    "group": "내용",
    "hint": "마크다운이 바뀐 HTML 을 시스템 글꼴과 간격으로 읽게 하는 글 스타일 ui-prose 와, 변환·정화·렌더를 한 번에 하는 Armatura…"
   },
   {
    "name": "Mermaid",
    "group": "내용",
    "hint": "Mermaid 문법으로 쓴 흐름도·시퀀스·상태도를 그리는 틀이다."
   },
   {
    "name": "Text",
    "group": "내용",
    "hint": "본문 글자의 크기·색·굵기와 줄 자르기, 형광 강조."
   },
   {
    "name": "Avatar",
    "group": "사람",
    "hint": "사람이나 팀의 얼굴 사진 또는 머리글자를 동그랗게 보이는 표시이며, 겹친 묶음도 있다."
   }
  ],
  "templates": [
   {
    "name": "TemplateAnalytics",
    "label": "Analytics",
    "category": "대시보드",
    "hint": "고른 기간의 지표를 지난 기간과 견주고, 추이·유입 경로·분포를 차트로 읽는 분석 화면 견본이다."
   },
   {
    "name": "TemplateDashboard",
    "label": "Dashboard",
    "category": "대시보드",
    "hint": "여러 묶음의 진척을 한 화면에서 훑고, 봐야 할 곳으로 바로 들어가는 요약 화면 견본이다."
   },
   {
    "name": "TemplateListDetail",
    "label": "ListDetail",
    "category": "표",
    "hint": "목록에서 행을 누르면 오른쪽 상세 칸이 목록을 밀어내며 열리는 업무 화면 견본이다."
   },
   {
    "name": "TemplateTable",
    "label": "Table",
    "category": "표",
    "hint": "행이 수십~수백 개인 데이터를 쪽 전체 폭의 표 하나로 찾고, 거르고, 골라서 한꺼번에 처리하는 화면 견본이다."
   },
   {
    "name": "TemplateForm",
    "label": "Form",
    "category": "입력 폼",
    "hint": "입력 칸이 많은 긴 폼의 견본이다."
   },
   {
    "name": "TemplateSettings",
    "label": "Settings",
    "category": "설정",
    "hint": "왼쪽에 설정 분류를 두고 오른쪽에 분류별 내용을 보이는 설정 화면 견본이다."
   },
   {
    "name": "TemplateAuth",
    "label": "Auth",
    "category": "로그인",
    "hint": "가운데 카드 하나로 이루어진 로그인 화면 견본이다."
   },
   {
    "name": "TemplateBoard",
    "label": "Board",
    "category": "도구",
    "hint": "상태별 열에 카드를 늘어놓고 카드를 끌어 옮기는 칸반 보드 견본이다."
   },
   {
    "name": "TemplateCalendar",
    "label": "Calendar",
    "category": "도구",
    "hint": "왼쪽에 한 달 달력, 오른쪽에 고른 날의 일정 목록을 두고 대화상자로 새 일정을 만드는 달력 일정 견본이다."
   },
   {
    "name": "TemplateEditor",
    "label": "Editor",
    "category": "도구",
    "hint": "왼쪽 레이어 나무, 가운데 캔버스, 오른쪽 속성 패널, 위 도구 막대로 이루어진 디자인·문서 편집기 견본이다."
   },
   {
    "name": "TemplateArticle",
    "label": "Article",
    "category": "콘텐츠",
    "hint": "상단 막대 아래에 쪽 머리, 본문, 오른쪽 목차를 두고 글 끝에 글쓴이 카드를 두는 긴 글 쪽 견본이다."
   },
   {
    "name": "TemplatePricing",
    "label": "Pricing",
    "category": "콘텐츠",
    "hint": "요금제 세 칸, 요금제별 기능 비교표, 자주 묻는 질문을 띠 셋으로 쌓은 요금 쪽 견본이다."
   },
   {
    "name": "TemplateProfile",
    "label": "Profile",
    "category": "콘텐츠",
    "hint": "사람 한 명의 이름·역할·상태를 쪽 머리에 두고, 아래에 활동·맡은 일·소개 탭과 옆 칸의 팀·연락 카드를 두는 소개 쪽 견본이다."
   },
   {
    "name": "TemplateAgentWork",
    "label": "AgentWork",
    "category": "AI",
    "hint": "AI가 한 일의 기록을 가운데에, 그 일로 만든 문서를 오른쪽 칸에 나란히 두는 에이전트 작업 화면 견본이다."
   },
   {
    "name": "TemplateAiStart",
    "label": "AiStart",
    "category": "AI",
    "hint": "「무엇부터 시작할까요?」 제목 아래 큰 입력 칸과 추천 작업을 두는 AI 첫 화면 견본이다."
   },
   {
    "name": "TemplateChat",
    "label": "Chat",
    "category": "AI",
    "hint": "왼쪽에 대화 목록, 가운데에 메시지와 입력 칸을 두는 AI 대화 화면 견본이다."
   },
   {
    "name": "TemplateGallery",
    "label": "Gallery",
    "category": "갤러리",
    "hint": "사진을 정사각 칸 격자로 늘어놓고, 분류로 거르고, 누르면 대화상자에서 크게 보는 갤러리 쪽 견본이다."
   },
   {
    "name": "TemplateDocs",
    "label": "Docs",
    "category": "앱 틀",
    "hint": "왼쪽 탐색, 읽는 본문, 오른쪽 목차로 이루어진 문서 쪽 견본이다."
   },
   {
    "name": "TemplateInbox",
    "label": "Inbox",
    "category": "앱 틀",
    "hint": "폴더 · 메일 목록 · 읽기 창이 나란히 놓이는 세 칸 셸 견본이다."
   },
   {
    "name": "TemplateEmpty",
    "label": "Empty",
    "category": "상태 화면",
    "hint": "처음 쓰는 사람이 데이터 없는 화면을 만났을 때 보이는 첫 사용 화면 견본이다."
   },
   {
    "name": "TemplateError",
    "label": "Error",
    "category": "상태 화면",
    "hint": "404와 500 두 상태를 같은 틀로 보이는 오류 화면 견본이다."
   }
  ],
  "tokens": [
   {
    "name": "neutral-0",
    "kind": "색",
    "hint": "원시 회색.",
    "href": "foundations-color.html#token-neutral-0"
   },
   {
    "name": "neutral-50",
    "kind": "색",
    "hint": "원시 회색.",
    "href": "foundations-color.html#token-neutral-50"
   },
   {
    "name": "neutral-100",
    "kind": "색",
    "hint": "원시 회색.",
    "href": "foundations-color.html#token-neutral-100"
   },
   {
    "name": "neutral-200",
    "kind": "색",
    "hint": "원시 회색.",
    "href": "foundations-color.html#token-neutral-200"
   },
   {
    "name": "neutral-300",
    "kind": "색",
    "hint": "원시 회색.",
    "href": "foundations-color.html#token-neutral-300"
   },
   {
    "name": "neutral-400",
    "kind": "색",
    "hint": "원시 회색.",
    "href": "foundations-color.html#token-neutral-400"
   },
   {
    "name": "neutral-500",
    "kind": "색",
    "hint": "원시 회색.",
    "href": "foundations-color.html#token-neutral-500"
   },
   {
    "name": "neutral-600",
    "kind": "색",
    "hint": "원시 회색.",
    "href": "foundations-color.html#token-neutral-600"
   },
   {
    "name": "neutral-700",
    "kind": "색",
    "hint": "원시 회색.",
    "href": "foundations-color.html#token-neutral-700"
   },
   {
    "name": "neutral-750",
    "kind": "색",
    "hint": "밝은 테마의 보조 글자(text-2)와 어두운 테마의 border.",
    "href": "foundations-color.html#token-neutral-750"
   },
   {
    "name": "neutral-800",
    "kind": "색",
    "hint": "원시 회색.",
    "href": "foundations-color.html#token-neutral-800"
   },
   {
    "name": "neutral-850",
    "kind": "색",
    "hint": "원시 회색.",
    "href": "foundations-color.html#token-neutral-850"
   },
   {
    "name": "neutral-900",
    "kind": "색",
    "hint": "원시 회색.",
    "href": "foundations-color.html#token-neutral-900"
   },
   {
    "name": "neutral-950",
    "kind": "색",
    "hint": "원시 회색.",
    "href": "foundations-color.html#token-neutral-950"
   },
   {
    "name": "brand-50",
    "kind": "색",
    "hint": "원시 브랜드 색(기본 스타일: 체리 캔디).",
    "href": "foundations-color.html#token-brand-50"
   },
   {
    "name": "brand-100",
    "kind": "색",
    "hint": "원시 브랜드 색(기본 스타일: 체리 캔디).",
    "href": "foundations-color.html#token-brand-100"
   },
   {
    "name": "brand-200",
    "kind": "색",
    "hint": "원시 브랜드 색(기본 스타일: 체리 캔디).",
    "href": "foundations-color.html#token-brand-200"
   },
   {
    "name": "brand-300",
    "kind": "색",
    "hint": "원시 브랜드 색(기본 스타일: 체리 캔디).",
    "href": "foundations-color.html#token-brand-300"
   },
   {
    "name": "brand-400",
    "kind": "색",
    "hint": "원시 브랜드 색(기본 스타일: 체리 캔디).",
    "href": "foundations-color.html#token-brand-400"
   },
   {
    "name": "brand-500",
    "kind": "색",
    "hint": "원시 브랜드 색(기본 스타일: 체리 캔디).",
    "href": "foundations-color.html#token-brand-500"
   },
   {
    "name": "brand-600",
    "kind": "색",
    "hint": "원시 브랜드 색(기본 스타일: 체리 캔디).",
    "href": "foundations-color.html#token-brand-600"
   },
   {
    "name": "brand-700",
    "kind": "색",
    "hint": "원시 브랜드 색(기본 스타일: 체리 캔디).",
    "href": "foundations-color.html#token-brand-700"
   },
   {
    "name": "brand-800",
    "kind": "색",
    "hint": "원시 브랜드 색(기본 스타일: 체리 캔디).",
    "href": "foundations-color.html#token-brand-800"
   },
   {
    "name": "brand-900",
    "kind": "색",
    "hint": "원시 브랜드 색(기본 스타일: 체리 캔디).",
    "href": "foundations-color.html#token-brand-900"
   },
   {
    "name": "bg",
    "kind": "색",
    "hint": "페이지 바탕.",
    "href": "foundations-color.html#token-bg"
   },
   {
    "name": "bg-subtle",
    "kind": "색",
    "hint": "페이지의 두 번째 바탕(사이드바·설정 화면 바깥).",
    "href": "foundations-color.html#token-bg-subtle"
   },
   {
    "name": "bg-side",
    "kind": "색",
    "hint": "앱 틀 사이드 영역 바탕.",
    "href": "foundations-color.html#token-bg-side"
   },
   {
    "name": "bg-side-hover",
    "kind": "색",
    "hint": "bg-side 위 메뉴 항목에 포인터가 올라갔을 때의 바탕.",
    "href": "foundations-color.html#token-bg-side-hover"
   },
   {
    "name": "surface",
    "kind": "색",
    "hint": "카드·표·입력 칸·패널의 바탕.",
    "href": "foundations-color.html#token-surface"
   },
   {
    "name": "surface-raised",
    "kind": "색",
    "hint": "떠 있는 면(대화상자·메뉴·토스트)의 바탕.",
    "href": "foundations-color.html#token-surface-raised"
   },
   {
    "name": "surface-sunken",
    "kind": "색",
    "hint": "움푹한 면(코드 블록·꺼진 스위치 바탕).",
    "href": "foundations-color.html#token-surface-sunken"
   },
   {
    "name": "surface-hover",
    "kind": "색",
    "hint": "누를 수 있는 행·고스트 단추에 포인터가 올라갔을 때의 바탕.",
    "href": "foundations-color.html#token-surface-hover"
   },
   {
    "name": "surface-pressed",
    "kind": "색",
    "hint": "누를 수 있는 행·고스트 단추를 누르고 있는 동안의 바탕.",
    "href": "foundations-color.html#token-surface-pressed"
   },
   {
    "name": "border",
    "kind": "색",
    "hint": "카드·입력 묶음 틀·표 바깥 틀·표 머리 아래 선처럼 묶음의 경계인 1px 선.",
    "href": "foundations-color.html#token-border"
   },
   {
    "name": "border-subtle",
    "kind": "색",
    "hint": "묶음 안의 옅은 선(표 행 사이·목록 구분선·차트 격자선). `bg-side`·`surface-raised` 위에서는 `border`를 쓴다.",
    "href": "foundations-color.html#token-border-subtle"
   },
   {
    "name": "border-strong",
    "kind": "색",
    "hint": "border보다 한 단계 진한 구분선.",
    "href": "foundations-color.html#token-border-strong"
   },
   {
    "name": "border-hover",
    "kind": "색",
    "hint": "조작 요소에 포인터가 올라갔을 때의 테두리.",
    "href": "foundations-color.html#token-border-hover"
   },
   {
    "name": "control-track",
    "kind": "색",
    "hint": "조작 요소의 빈 바탕(빈 트랙·꺼진 스위치·스켈레톤). 어두운 테마에서 `surface-sunken`은 바탕과 거의 같아 쓰지 않는다.",
    "href": "foundations-color.html#token-control-track"
   },
   {
    "name": "control-knob",
    "kind": "색",
    "hint": "스위치·슬라이더 손잡이.",
    "href": "foundations-color.html#token-control-knob"
   },
   {
    "name": "control-border",
    "kind": "색",
    "hint": "누르거나 입력하는 요소의 테두리. 묶는 상자는 `border`, 테두리가 곧 모양인 표식은 `check-border`다.",
    "href": "foundations-color.html#token-control-border"
   },
   {
    "name": "check-border",
    "kind": "색",
    "hint": "체크박스·라디오·스위치 트랙·슬라이더 손잡이처럼 테두리가 곧 모양인 표식의 꺼진 윤곽.",
    "href": "foundations-color.html#token-check-border"
   },
   {
    "name": "control-selected",
    "kind": "색",
    "hint": "세그먼트 컨트롤처럼 같은 틀 안에서 고른 칸의 바탕.",
    "href": "foundations-color.html#token-control-selected"
   },
   {
    "name": "control-disabled",
    "kind": "색",
    "hint": "꺼지거나 읽기 전용인 입력 칸의 바탕. 보통 칸(`surface`)과 두 테마 모두 1.1:1 이상 갈린다.",
    "href": "foundations-color.html#token-control-disabled"
   },
   {
    "name": "surface-skeleton",
    "kind": "색",
    "hint": "불러오는 동안의 자리 표시 덩어리. 바탕 위에서 보이되 내용보다 튀지 않는다. `control-track`은 어두운 테마에서 튀어 쓰지 않는다.",
    "href": "foundations-color.html#token-surface-skeleton"
   },
   {
    "name": "text",
    "kind": "색",
    "hint": "제목·본문 글자.",
    "href": "foundations-color.html#token-text"
   },
   {
    "name": "text-2",
    "kind": "색",
    "hint": "보조 본문·설명 글자. 표 칸 글자는 `text`다.",
    "href": "foundations-color.html#token-text-2"
   },
   {
    "name": "text-3",
    "kind": "색",
    "hint": "메타 정보·자리표시 글자·표 머리.",
    "href": "foundations-color.html#token-text-3"
   },
   {
    "name": "text-disabled",
    "kind": "색",
    "hint": "꺼진 조작 요소의 글자.",
    "href": "foundations-color.html#token-text-disabled"
   },
   {
    "name": "text-on-accent",
    "kind": "색",
    "hint": "accent 바탕(주 단추) 위의 글자와 아이콘.",
    "href": "foundations-color.html#token-text-on-accent"
   },
   {
    "name": "accent",
    "kind": "색",
    "hint": "주 동작 색(기본 스타일: 검정). 화면 하나에 주 단추는 하나다.",
    "href": "foundations-color.html#token-accent"
   },
   {
    "name": "accent-hover",
    "kind": "색",
    "hint": "accent 바탕에 포인터가 올라갔을 때.",
    "href": "foundations-color.html#token-accent-hover"
   },
   {
    "name": "accent-pressed",
    "kind": "색",
    "hint": "accent 바탕을 누르고 있는 동안.",
    "href": "foundations-color.html#token-accent-pressed"
   },
   {
    "name": "accent-soft",
    "kind": "색",
    "hint": "선택된 행·선택된 메뉴 항목·내 말풍선의 옅은 바탕(회색).",
    "href": "foundations-color.html#token-accent-soft"
   },
   {
    "name": "accent-soft-hover",
    "kind": "색",
    "hint": "accent-soft 바탕에 포인터가 올라갔을 때.",
    "href": "foundations-color.html#token-accent-soft-hover"
   },
   {
    "name": "accent-text",
    "kind": "색",
    "hint": "링크·선택된 탭 글자·강조 숫자. 본문과 같은 잉크색이므로 링크는 밑줄로 구분한다.",
    "href": "foundations-color.html#token-accent-text"
   },
   {
    "name": "check-fill",
    "kind": "색",
    "hint": "선택 표시의 바탕: 켜진 체크박스·라디오·스위치, 슬라이더 채움, 고른 선택 카드·썸네일 테두리.",
    "href": "foundations-color.html#token-check-fill"
   },
   {
    "name": "check-mark",
    "kind": "색",
    "hint": "check-fill 위의 체크 모양과 라디오 점.",
    "href": "foundations-color.html#token-check-mark"
   },
   {
    "name": "focus-ring",
    "kind": "색",
    "hint": "키보드 포커스 윤곽선 2px, 오프셋 2px.",
    "href": "foundations-color.html#token-focus-ring"
   },
   {
    "name": "key",
    "kind": "색",
    "hint": "브랜드 키 컬러(체리 캔디). 넓은 면·제목·본문 글자·주 단추에는 쓰지 않는다.",
    "href": "foundations-color.html#token-key"
   },
   {
    "name": "key-solid",
    "kind": "색",
    "hint": "키 단추(`ui-btn--key`)의 바탕. 상세 화면에 하나뿐인 결정적 동작에만 쓴다.",
    "href": "foundations-color.html#token-key-solid"
   },
   {
    "name": "key-solid-hover",
    "kind": "색",
    "hint": "key-solid 바탕에 포인터가 올라갔을 때.",
    "href": "foundations-color.html#token-key-solid-hover"
   },
   {
    "name": "key-solid-pressed",
    "kind": "색",
    "hint": "key-solid 바탕을 누르고 있는 동안.",
    "href": "foundations-color.html#token-key-solid-pressed"
   },
   {
    "name": "text-on-key",
    "kind": "색",
    "hint": "key-solid 바탕 위의 글자와 아이콘.",
    "href": "foundations-color.html#token-text-on-key"
   },
   {
    "name": "key-text",
    "kind": "색",
    "hint": "키 컬러 글자. 한 화면에 한두 군데 있는 짧은 강조에만.",
    "href": "foundations-color.html#token-key-text"
   },
   {
    "name": "focus-ring-danger",
    "kind": "색",
    "hint": "오류 문맥 안의 포커스 윤곽선. 빨간 테두리 밖에 파란 링이 겹치지 않게 `focus-ring` 대신 쓴다.",
    "href": "foundations-color.html#token-focus-ring-danger"
   },
   {
    "name": "success",
    "kind": "색",
    "hint": "상태 success(성공·완료·정상)의 진한 색.",
    "href": "foundations-color.html#token-success"
   },
   {
    "name": "success-soft",
    "kind": "색",
    "hint": "상태 success의 옅은 바탕(배지·알림 상자).",
    "href": "foundations-color.html#token-success-soft"
   },
   {
    "name": "success-text",
    "kind": "색",
    "hint": "상태 success의 글자.",
    "href": "foundations-color.html#token-success-text"
   },
   {
    "name": "warning",
    "kind": "색",
    "hint": "상태 warning(주의·기다림·검토 필요)의 진한 색.",
    "href": "foundations-color.html#token-warning"
   },
   {
    "name": "warning-soft",
    "kind": "색",
    "hint": "상태 warning의 옅은 바탕(배지·알림 상자).",
    "href": "foundations-color.html#token-warning-soft"
   },
   {
    "name": "warning-text",
    "kind": "색",
    "hint": "상태 warning의 글자.",
    "href": "foundations-color.html#token-warning-text"
   },
   {
    "name": "danger",
    "kind": "색",
    "hint": "상태 danger(막힘·실패·되돌릴 수 없는 동작)의 진한 색.",
    "href": "foundations-color.html#token-danger"
   },
   {
    "name": "danger-hover",
    "kind": "색",
    "hint": "위험 단추(danger 바탕)에 포인터가 올라갔을 때.",
    "href": "foundations-color.html#token-danger-hover"
   },
   {
    "name": "danger-pressed",
    "kind": "색",
    "hint": "위험 단추를 누르고 있는 동안.",
    "href": "foundations-color.html#token-danger-pressed"
   },
   {
    "name": "text-on-danger",
    "kind": "색",
    "hint": "danger·danger-hover·danger-pressed 바탕(위험 단추) 위의 글자와 아이콘.",
    "href": "foundations-color.html#token-text-on-danger"
   },
   {
    "name": "danger-soft",
    "kind": "색",
    "hint": "상태 danger의 옅은 바탕(배지·알림 상자).",
    "href": "foundations-color.html#token-danger-soft"
   },
   {
    "name": "danger-text",
    "kind": "색",
    "hint": "상태 danger의 글자.",
    "href": "foundations-color.html#token-danger-text"
   },
   {
    "name": "info",
    "kind": "색",
    "hint": "상태 info(진행 중·안내·새 소식)의 진한 색.",
    "href": "foundations-color.html#token-info"
   },
   {
    "name": "success-fill",
    "kind": "색",
    "hint": "상태 success(끝났다)를 넓게 칠하는 채움 색.",
    "href": "foundations-color.html#token-success-fill"
   },
   {
    "name": "info-fill",
    "kind": "색",
    "hint": "상태 info(진행 중이다)를 넓게 칠하는 채움 색.",
    "href": "foundations-color.html#token-info-fill"
   },
   {
    "name": "warning-fill",
    "kind": "색",
    "hint": "상태 warning(답·확인을 기다린다)를 넓게 칠하는 채움 색.",
    "href": "foundations-color.html#token-warning-fill"
   },
   {
    "name": "danger-fill",
    "kind": "색",
    "hint": "상태 danger(막혔다)를 넓게 칠하는 채움 색.",
    "href": "foundations-color.html#token-danger-fill"
   },
   {
    "name": "info-soft",
    "kind": "색",
    "hint": "상태 info의 옅은 바탕(배지·알림 상자).",
    "href": "foundations-color.html#token-info-soft"
   },
   {
    "name": "info-text",
    "kind": "색",
    "hint": "상태 info의 글자.",
    "href": "foundations-color.html#token-info-text"
   },
   {
    "name": "overlay",
    "kind": "색",
    "hint": "대화상자·서랍 뒤를 덮는 막.",
    "href": "foundations-color.html#token-overlay"
   },
   {
    "name": "tooltip-bg",
    "kind": "색",
    "hint": "툴팁 바탕.",
    "href": "foundations-color.html#token-tooltip-bg"
   },
   {
    "name": "tooltip-text",
    "kind": "색",
    "hint": "tooltip-bg 위의 글자.",
    "href": "foundations-color.html#token-tooltip-text"
   },
   {
    "name": "data-1",
    "kind": "색",
    "hint": "차트 계열 1번(파랑). 순서를 고정해 쓰고, 상태를 뜻하거나 글자색으로 쓰지 않는다.",
    "href": "foundations-color.html#token-data-1"
   },
   {
    "name": "data-2",
    "kind": "색",
    "hint": "차트 계열 2번(주황). 순서를 고정해 쓰고, 상태를 뜻하거나 글자색으로 쓰지 않는다.",
    "href": "foundations-color.html#token-data-2"
   },
   {
    "name": "data-3",
    "kind": "색",
    "hint": "차트 계열 3번(청록). 순서를 고정해 쓰고, 상태를 뜻하거나 글자색으로 쓰지 않는다.",
    "href": "foundations-color.html#token-data-3"
   },
   {
    "name": "data-4",
    "kind": "색",
    "hint": "차트 계열 4번(노랑). 순서를 고정해 쓰고, 상태를 뜻하거나 글자색으로 쓰지 않는다.",
    "href": "foundations-color.html#token-data-4"
   },
   {
    "name": "data-5",
    "kind": "색",
    "hint": "차트 계열 5번(자홍). 순서를 고정해 쓰고, 상태를 뜻하거나 글자색으로 쓰지 않는다.",
    "href": "foundations-color.html#token-data-5"
   },
   {
    "name": "data-6",
    "kind": "색",
    "hint": "차트 계열 6번(초록). 순서를 고정해 쓰고, 상태를 뜻하거나 글자색으로 쓰지 않는다.",
    "href": "foundations-color.html#token-data-6"
   },
   {
    "name": "data-7",
    "kind": "색",
    "hint": "차트 계열 7번(보라). 순서를 고정해 쓰고, 상태를 뜻하거나 글자색으로 쓰지 않는다.",
    "href": "foundations-color.html#token-data-7"
   },
   {
    "name": "data-8",
    "kind": "색",
    "hint": "차트 계열 8번(빨강). 순서를 고정해 쓰고, 상태를 뜻하거나 글자색으로 쓰지 않는다.",
    "href": "foundations-color.html#token-data-8"
   },
   {
    "name": "data-other",
    "kind": "색",
    "hint": "차트의 「기타」 묶음. 계열 순서에 넣지 않는다.",
    "href": "foundations-color.html#token-data-other"
   },
   {
    "name": "data-seq-1",
    "kind": "색",
    "hint": "순서형(크기) 색 1단계 — 한 색상(파랑) 안에서 옅은 것→진한 것.",
    "href": "foundations-color.html#token-data-seq-1"
   },
   {
    "name": "data-seq-2",
    "kind": "색",
    "hint": "순서형(크기) 색 2단계 — 한 색상(파랑) 안에서 옅은 것→진한 것.",
    "href": "foundations-color.html#token-data-seq-2"
   },
   {
    "name": "data-seq-3",
    "kind": "색",
    "hint": "순서형(크기) 색 3단계 — 한 색상(파랑) 안에서 옅은 것→진한 것.",
    "href": "foundations-color.html#token-data-seq-3"
   },
   {
    "name": "data-seq-4",
    "kind": "색",
    "hint": "순서형(크기) 색 4단계 — 한 색상(파랑) 안에서 옅은 것→진한 것.",
    "href": "foundations-color.html#token-data-seq-4"
   },
   {
    "name": "data-seq-5",
    "kind": "색",
    "hint": "순서형(크기) 색 5단계 — 한 색상(파랑) 안에서 옅은 것→진한 것.",
    "href": "foundations-color.html#token-data-seq-5"
   },
   {
    "name": "data-div-neg",
    "kind": "색",
    "hint": "발산형(양·음) 차트의 음의 극(주황).",
    "href": "foundations-color.html#token-data-div-neg"
   },
   {
    "name": "data-div-mid",
    "kind": "색",
    "hint": "발산형 차트의 가운데(0) 회색. 가운데에 색상을 두지 않는다.",
    "href": "foundations-color.html#token-data-div-mid"
   },
   {
    "name": "data-div-pos",
    "kind": "색",
    "hint": "발산형 차트의 양의 극(파랑).",
    "href": "foundations-color.html#token-data-div-pos"
   },
   {
    "name": "code-bg",
    "kind": "색",
    "hint": "코드 블록 바탕.",
    "href": "foundations-color.html#token-code-bg"
   },
   {
    "name": "code-text",
    "kind": "색",
    "hint": "코드의 기본 글자(변수·괄호).",
    "href": "foundations-color.html#token-code-text"
   },
   {
    "name": "code-comment",
    "kind": "색",
    "hint": "주석.",
    "href": "foundations-color.html#token-code-comment"
   },
   {
    "name": "code-keyword",
    "kind": "색",
    "hint": "예약어(if·return·const).",
    "href": "foundations-color.html#token-code-keyword"
   },
   {
    "name": "code-string",
    "kind": "색",
    "hint": "문자열.",
    "href": "foundations-color.html#token-code-string"
   },
   {
    "name": "code-number",
    "kind": "색",
    "hint": "숫자·상수·불리언.",
    "href": "foundations-color.html#token-code-number"
   },
   {
    "name": "code-function",
    "kind": "색",
    "hint": "함수·메서드 이름.",
    "href": "foundations-color.html#token-code-function"
   },
   {
    "name": "code-type",
    "kind": "색",
    "hint": "타입·클래스·태그 이름.",
    "href": "foundations-color.html#token-code-type"
   },
   {
    "name": "code-line-highlight",
    "kind": "색",
    "hint": "강조한 줄의 바탕.",
    "href": "foundations-color.html#token-code-line-highlight"
   },
   {
    "name": "code-added-bg",
    "kind": "색",
    "hint": "diff 에서 더한 줄 바탕.",
    "href": "foundations-color.html#token-code-added-bg"
   },
   {
    "name": "code-removed-bg",
    "kind": "색",
    "hint": "diff 에서 지운 줄 바탕.",
    "href": "foundations-color.html#token-code-removed-bg"
   },
   {
    "name": "font-sans",
    "kind": "글꼴",
    "hint": "",
    "href": "foundations-type.html#token-font-sans"
   },
   {
    "name": "font-display",
    "kind": "글꼴",
    "hint": "",
    "href": "foundations-type.html#token-font-display"
   },
   {
    "name": "font-mono",
    "kind": "글꼴",
    "hint": "",
    "href": "foundations-type.html#token-font-mono"
   },
   {
    "name": "type-display-lg",
    "kind": "글자 스타일",
    "hint": "랜딩 첫 제목.",
    "href": "foundations-type.html#token-type-display-lg"
   },
   {
    "name": "type-display",
    "kind": "글자 스타일",
    "hint": "답 숫자를 담은 화면 제목(「오늘 출고할 주문 9건」)·첫 화면의 큰 숫자.",
    "href": "foundations-type.html#token-type-display"
   },
   {
    "name": "type-heading-1",
    "kind": "글자 스타일",
    "hint": "화면 제목 h1.",
    "href": "foundations-type.html#token-type-heading-1"
   },
   {
    "name": "type-heading-2",
    "kind": "글자 스타일",
    "hint": "대화상자·서랍 제목, 큰 절 제목.",
    "href": "foundations-type.html#token-type-heading-2"
   },
   {
    "name": "type-heading-3",
    "kind": "글자 스타일",
    "hint": "카드 제목·상단 바 제목.",
    "href": "foundations-type.html#token-type-heading-3"
   },
   {
    "name": "type-stat",
    "kind": "글자 스타일",
    "hint": "요약 타일 숫자.",
    "href": "foundations-type.html#token-type-stat"
   },
   {
    "name": "type-title",
    "kind": "글자 스타일",
    "hint": "입력 칸 글자·체크와 스위치 라벨·큰 단추·목록 상자 항목.",
    "href": "foundations-type.html#token-type-title"
   },
   {
    "name": "type-section-title",
    "kind": "글자 스타일",
    "hint": "절 제목·차트 제목·알림 상자 제목.",
    "href": "foundations-type.html#token-type-section-title"
   },
   {
    "name": "type-title-lg",
    "kind": "글자 스타일",
    "hint": "regular 밀도의 절 제목·읽는 글 h3, spacious 밀도의 카드 제목(밀도 역할 heading-section·heading-pros…",
    "href": "foundations-type.html#token-type-title-lg"
   },
   {
    "name": "type-body-xl",
    "kind": "글자 스타일",
    "hint": "spacious 밀도의 읽는 글과 쪽 머리 설명(밀도 역할 copy-prose·copy-lead).",
    "href": "foundations-type.html#token-type-body-xl"
   },
   {
    "name": "type-body-lg",
    "kind": "글자 스타일",
    "hint": "읽는 글(도움말·약관·글 본문).",
    "href": "foundations-type.html#token-type-body-lg"
   },
   {
    "name": "type-body",
    "kind": "글자 스타일",
    "hint": "기본 본문·입력 칸 글자.",
    "href": "foundations-type.html#token-type-body"
   },
   {
    "name": "type-body-sm",
    "kind": "글자 스타일",
    "hint": "표 셀·도움말·보조 설명.",
    "href": "foundations-type.html#token-type-body-sm"
   },
   {
    "name": "type-label",
    "kind": "글자 스타일",
    "hint": "입력 칸 이름·단추 글자·탭 글자.",
    "href": "foundations-type.html#token-type-label"
   },
   {
    "name": "type-label-sm",
    "kind": "글자 스타일",
    "hint": "배지·태그·작은 단추 글자.",
    "href": "foundations-type.html#token-type-label-sm"
   },
   {
    "name": "type-caption",
    "kind": "글자 스타일",
    "hint": "시각·메타 정보·각주.",
    "href": "foundations-type.html#token-type-caption"
   },
   {
    "name": "type-overline",
    "kind": "글자 스타일",
    "hint": "요약 타일 라벨·절 머리 위 작은 글자·메뉴 묶음 이름.",
    "href": "foundations-type.html#token-type-overline"
   },
   {
    "name": "type-numeric",
    "kind": "글자 스타일",
    "hint": "표 안 비율·건수·금액처럼 자릿수를 맞추는 숫자.",
    "href": "foundations-type.html#token-type-numeric"
   },
   {
    "name": "type-code",
    "kind": "글자 스타일",
    "hint": "인라인 코드·식별자·키 값.",
    "href": "foundations-type.html#token-type-code"
   },
   {
    "name": "space-0",
    "kind": "간격",
    "hint": "붙여 쌓는 자리(버튼 묶음의 이음매).",
    "href": "foundations-space.html#token-space-0"
   },
   {
    "name": "space-2",
    "kind": "간격",
    "hint": "아이콘과 배지 숫자 사이처럼 가장 좁은 틈.",
    "href": "foundations-space.html#token-space-2"
   },
   {
    "name": "space-4",
    "kind": "간격",
    "hint": "아이콘과 글자 사이·배지 안쪽 세로.",
    "href": "foundations-space.html#token-space-4"
   },
   {
    "name": "space-6",
    "kind": "간격",
    "hint": "칩·배지 안 점과 글자 사이.",
    "href": "foundations-space.html#token-space-6"
   },
   {
    "name": "space-8",
    "kind": "간격",
    "hint": "단추 사이·칩 사이·작은 카드 안 요소 사이.",
    "href": "foundations-space.html#token-space-8"
   },
   {
    "name": "space-10",
    "kind": "간격",
    "hint": "목록 행 안 열 사이.",
    "href": "foundations-space.html#token-space-10"
   },
   {
    "name": "space-12",
    "kind": "간격",
    "hint": "단추 가로 안쪽 여백(sm)·목록 행 세로 여백.",
    "href": "foundations-space.html#token-space-12"
   },
   {
    "name": "space-16",
    "kind": "간격",
    "hint": "대화상자 안 요소 사이, 서랍 바닥 위아래 여백.",
    "href": "foundations-space.html#token-space-16"
   },
   {
    "name": "space-20",
    "kind": "간격",
    "hint": "단추 가로 안쪽 여백(lg).",
    "href": "foundations-space.html#token-space-20"
   },
   {
    "name": "space-24",
    "kind": "간격",
    "hint": "대화상자·서랍 본문 안쪽 여백, 빈 상태 좌우 여백.",
    "href": "foundations-space.html#token-space-24"
   },
   {
    "name": "space-32",
    "kind": "간격",
    "hint": "명령 팔레트 빈 결과 위아래 여백, 대화상자·바닥 시트가 화면 끝과 띄우는 높이.",
    "href": "foundations-space.html#token-space-32"
   },
   {
    "name": "space-40",
    "kind": "간격",
    "hint": "바닥 시트 손잡이 폭.",
    "href": "foundations-space.html#token-space-40"
   },
   {
    "name": "space-48",
    "kind": "간격",
    "hint": "빈 상태 상자의 세로 여백, 명령 팔레트 찾기 줄 높이.",
    "href": "foundations-space.html#token-space-48"
   },
   {
    "name": "space-64",
    "kind": "간격",
    "hint": "명령 팔레트 위 여백의 상한, DoDont 그림 칸 최소 높이(× 2).",
    "href": "foundations-space.html#token-space-64"
   },
   {
    "name": "space-96",
    "kind": "간격",
    "hint": "spacious 밀도의 띠 안쪽 위아래 여백(band-pad).",
    "href": "foundations-space.html#token-space-96"
   },
   {
    "name": "radius-none",
    "kind": "모서리",
    "hint": "표 안 셀·화면 끝에 붙는 띠.",
    "href": "foundations-radius.html#token-radius-none"
   },
   {
    "name": "radius-xs",
    "kind": "모서리",
    "hint": "체크박스·인라인 코드·키보드 키·툴팁.",
    "href": "foundations-radius.html#token-radius-xs"
   },
   {
    "name": "radius-sm",
    "kind": "모서리",
    "hint": "배지·태그·작은 단추.",
    "href": "foundations-radius.html#token-radius-sm"
   },
   {
    "name": "radius-md",
    "kind": "모서리",
    "hint": "단추·입력 칸·선택 상자·목록 행·메뉴 항목.",
    "href": "foundations-radius.html#token-radius-md"
   },
   {
    "name": "radius-lg",
    "kind": "모서리",
    "hint": "카드·표 바깥틀·알림 상자·토스트.",
    "href": "foundations-radius.html#token-radius-lg"
   },
   {
    "name": "radius-xl",
    "kind": "모서리",
    "hint": "대화상자·떠 있는 패널·바텀시트 윗모서리.",
    "href": "foundations-radius.html#token-radius-xl"
   },
   {
    "name": "radius-full",
    "kind": "모서리",
    "hint": "스위치·아바타·알약 필터·개수 배지.",
    "href": "foundations-radius.html#token-radius-full"
   },
   {
    "name": "shadow-xs",
    "kind": "그림자",
    "hint": "바탕 바로 위 한 단계.",
    "href": "foundations-shadow.html#token-shadow-xs"
   },
   {
    "name": "shadow-sm",
    "kind": "그림자",
    "hint": "눌리는 카드가 hover일 때 더한다.",
    "href": "foundations-shadow.html#token-shadow-sm"
   },
   {
    "name": "shadow-md",
    "kind": "그림자",
    "hint": "메뉴·선택 목록·툴팁·토스트처럼 화면 위에 잠깐 뜨는 것.",
    "href": "foundations-shadow.html#token-shadow-md"
   },
   {
    "name": "shadow-lg",
    "kind": "그림자",
    "hint": "대화상자·서랍처럼 막 위에 뜨는 것.",
    "href": "foundations-shadow.html#token-shadow-lg"
   },
   {
    "name": "photo-ring",
    "kind": "그림자",
    "hint": "사진 안쪽 1px 고리.",
    "href": "foundations-shadow.html#token-photo-ring"
   },
   {
    "name": "control-xs",
    "kind": "크기",
    "hint": "가장 작은 단추·필터 칩 높이.",
    "href": "foundations-layout.html#token-control-xs"
   },
   {
    "name": "control-sm",
    "kind": "크기",
    "hint": "작은 단추·입력 칸 높이(표 안, 도구 막대).",
    "href": "foundations-layout.html#token-control-sm"
   },
   {
    "name": "control-md",
    "kind": "크기",
    "hint": "기본 단추·입력 칸·선택 상자 높이.",
    "href": "foundations-layout.html#token-control-md"
   },
   {
    "name": "control-lg",
    "kind": "크기",
    "hint": "큰 단추 높이(모바일 주 동작).",
    "href": "foundations-layout.html#token-control-lg"
   },
   {
    "name": "bar",
    "kind": "크기",
    "hint": "머리 막대 높이.",
    "href": "foundations-layout.html#token-bar"
   },
   {
    "name": "icon-sm",
    "kind": "크기",
    "hint": "단추·입력 칸 안 아이콘.",
    "href": "foundations-layout.html#token-icon-sm"
   },
   {
    "name": "icon-md",
    "kind": "크기",
    "hint": "기본 아이콘·알림 상자 아이콘.",
    "href": "foundations-layout.html#token-icon-md"
   },
   {
    "name": "icon-lg",
    "kind": "크기",
    "hint": "헤더·내비게이션 아이콘.",
    "href": "foundations-layout.html#token-icon-lg"
   },
   {
    "name": "content-max",
    "kind": "크기",
    "hint": "본문 영역 최대 폭.",
    "href": "foundations-layout.html#token-content-max"
   },
   {
    "name": "measure",
    "kind": "크기",
    "hint": "읽는 글 한 줄의 최대 폭.",
    "href": "foundations-layout.html#token-measure"
   },
   {
    "name": "prose-max",
    "kind": "크기",
    "hint": "measure의 옛 이름.",
    "href": "foundations-layout.html#token-prose-max"
   },
   {
    "name": "side-width",
    "kind": "크기",
    "hint": "왼쪽 탐색, 오른쪽 목차·옆 칸의 폭.",
    "href": "foundations-layout.html#token-side-width"
   },
   {
    "name": "wide-max",
    "kind": "크기",
    "hint": "넓은 본문 폭.",
    "href": "foundations-layout.html#token-wide-max"
   },
   {
    "name": "sub-width",
    "kind": "크기",
    "hint": "영역 틀의 둘째 칸(sub) 폭.",
    "href": "foundations-layout.html#token-sub-width"
   },
   {
    "name": "aside-width",
    "kind": "크기",
    "hint": "영역 틀의 옆 칸(aside) 폭.",
    "href": "foundations-layout.html#token-aside-width"
   },
   {
    "name": "drawer-width",
    "kind": "크기",
    "hint": "좁은 폭에서 탐색 칸이 서랍으로 열릴 때의 폭.",
    "href": "foundations-layout.html#token-drawer-width"
   },
   {
    "name": "field-short",
    "kind": "크기",
    "hint": "내용이 짧은 입력 칸의 폭.",
    "href": "foundations-layout.html#token-field-short"
   },
   {
    "name": "field-medium",
    "kind": "크기",
    "hint": "중간 길이 입력 칸의 폭.",
    "href": "foundations-layout.html#token-field-medium"
   },
   {
    "name": "duration-stagger",
    "kind": "움직임 길이",
    "hint": "목록·글자를 하나씩 들일 때 항목마다 더하는 간격.",
    "href": "foundations-motion.html#token-duration-stagger"
   },
   {
    "name": "duration-micro",
    "kind": "움직임 길이",
    "hint": "툴팁 나타나기 전 지연, 흔들림 한 토막, 큰 목록의 간격.",
    "href": "foundations-motion.html#token-duration-micro"
   },
   {
    "name": "duration-quick",
    "kind": "움직임 길이",
    "hint": "대화상자·메뉴 닫힘, 글자 바꿈, 툴팁 나타남, 색 전환, 체크박스 채움.",
    "href": "foundations-motion.html#token-duration-quick"
   },
   {
    "name": "duration-fast",
    "kind": "움직임 길이",
    "hint": "아이콘 바꿈, 메뉴·대화상자 열림, 탭 표시줄 미끄러짐, 화면 전환, 토스트 닫힘.",
    "href": "foundations-motion.html#token-duration-fast"
   },
   {
    "name": "duration-medium",
    "kind": "움직임 길이",
    "hint": "패널·토스트 닫힘과 토스트 열림, 체크 표시 그리기, 스위치.",
    "href": "foundations-motion.html#token-duration-medium"
   },
   {
    "name": "duration-slow",
    "kind": "움직임 길이",
    "hint": "패널 열림, 스켈레톤 뒤 내용 드러남, 입력 지우기.",
    "href": "foundations-motion.html#token-duration-slow"
   },
   {
    "name": "duration-very-slow",
    "kind": "움직임 길이",
    "hint": "강조 순간: 배지 나타남, 글자 드러남, 성공 체크, 큰 숫자 등장.",
    "href": "foundations-motion.html#token-duration-very-slow"
   },
   {
    "name": "ease-smooth-out",
    "kind": "움직임 곡선",
    "hint": "기본 곡선.",
    "href": "foundations-motion.html#token-ease-smooth-out"
   },
   {
    "name": "ease-in-out",
    "kind": "움직임 곡선",
    "hint": "제자리에서 바뀌는 것: 아이콘 바꿈, 글자 바꿈·드러남, 스켈레톤 뒤 드러남.",
    "href": "foundations-motion.html#token-ease-in-out"
   },
   {
    "name": "ease-out",
    "kind": "움직임 곡선",
    "hint": "툴팁 열고 닫기.",
    "href": "foundations-motion.html#token-ease-out"
   },
   {
    "name": "ease-linear",
    "kind": "움직임 곡선",
    "hint": "되풀이되는 것: 반짝임, 스켈레톤 맥박, 스피너.",
    "href": "foundations-motion.html#token-ease-linear"
   },
   {
    "name": "ease-bounce",
    "kind": "움직임 곡선",
    "hint": "튀어나오는 것 한 번: 개수 배지 나타남, 스위치 손잡이.",
    "href": "foundations-motion.html#token-ease-bounce"
   },
   {
    "name": "distance-micro",
    "kind": "움직임 거리",
    "hint": "글자 바꿈 때 위아래 이동.",
    "href": "foundations-motion.html#token-distance-micro"
   },
   {
    "name": "distance-small",
    "kind": "움직임 거리",
    "hint": "입력 오류 흔들림의 작은 토막.",
    "href": "foundations-motion.html#token-distance-small"
   },
   {
    "name": "distance-base",
    "kind": "움직임 거리",
    "hint": "화면 전환, 배지 나타남, 큰 숫자 등장, 흔들림의 큰 토막.",
    "href": "foundations-motion.html#token-distance-base"
   },
   {
    "name": "distance-medium",
    "kind": "움직임 거리",
    "hint": "글자 드러남.",
    "href": "foundations-motion.html#token-distance-medium"
   },
   {
    "name": "distance-large",
    "kind": "움직임 거리",
    "hint": "성공 체크 배지 나타남.",
    "href": "foundations-motion.html#token-distance-large"
   },
   {
    "name": "scale-large",
    "kind": "크기 비율",
    "hint": "대화상자 열고 닫기.",
    "href": "foundations-motion.html#token-scale-large"
   },
   {
    "name": "scale-medium",
    "kind": "크기 비율",
    "hint": "메뉴 열기, 토스트 열고 닫기.",
    "href": "foundations-motion.html#token-scale-medium"
   },
   {
    "name": "scale-small",
    "kind": "크기 비율",
    "hint": "툴팁 열기.",
    "href": "foundations-motion.html#token-scale-small"
   },
   {
    "name": "scale-tiny",
    "kind": "크기 비율",
    "hint": "메뉴 닫기.",
    "href": "foundations-motion.html#token-scale-tiny"
   },
   {
    "name": "blur-small",
    "kind": "흐림",
    "hint": "패널·토스트 드러남, 아이콘·글자 바꿈, 스켈레톤 뒤 드러남, 숫자 등장.",
    "href": "foundations-motion.html#token-blur-small"
   },
   {
    "name": "blur-medium",
    "kind": "흐림",
    "hint": "화면 전환, 글자 드러남.",
    "href": "foundations-motion.html#token-blur-medium"
   },
   {
    "name": "blur-large",
    "kind": "흐림",
    "hint": "성공 체크 열림.",
    "href": "foundations-motion.html#token-blur-large"
   },
   {
    "name": "z-stick",
    "kind": "겹침 순서",
    "hint": "붙는 요소(data-stick: 표 머리·목차·폼 옆 요약).",
    "href": "foundations-layout.html#token-z-stick"
   },
   {
    "name": "z-head",
    "kind": "겹침 순서",
    "hint": "영역 틀의 위·아래 줄(head·foot).",
    "href": "foundations-layout.html#token-z-head"
   },
   {
    "name": "z-panel",
    "kind": "겹침 순서",
    "hint": "좁은 폭에서 본문 칸 위에 겹쳐 서는 옆 칸(data-fold=\"over\").",
    "href": "foundations-layout.html#token-z-panel"
   },
   {
    "name": "z-sticky",
    "kind": "겹침 순서",
    "hint": "붙어 있는 머리 줄·표 머리.",
    "href": "foundations-layout.html#token-z-sticky"
   },
   {
    "name": "z-dropdown",
    "kind": "겹침 순서",
    "hint": "메뉴·선택 목록.",
    "href": "foundations-layout.html#token-z-dropdown"
   },
   {
    "name": "z-overlay",
    "kind": "겹침 순서",
    "hint": "대화상자·서랍 뒤의 막.",
    "href": "foundations-layout.html#token-z-overlay"
   },
   {
    "name": "z-modal",
    "kind": "겹침 순서",
    "hint": "대화상자·서랍.",
    "href": "foundations-layout.html#token-z-modal"
   },
   {
    "name": "z-toast",
    "kind": "겹침 순서",
    "hint": "토스트.",
    "href": "foundations-layout.html#token-z-toast"
   },
   {
    "name": "z-tooltip",
    "kind": "겹침 순서",
    "hint": "툴팁.",
    "href": "foundations-layout.html#token-z-tooltip"
   },
   {
    "name": "bp-sm",
    "kind": "폭 기준",
    "hint": "이보다 좁으면 휴대폰.",
    "href": "foundations-layout.html#token-bp-sm"
   },
   {
    "name": "bp-md",
    "kind": "폭 기준",
    "hint": "태블릿 세로.",
    "href": "foundations-layout.html#token-bp-md"
   },
   {
    "name": "bp-lg",
    "kind": "폭 기준",
    "hint": "데스크톱.",
    "href": "foundations-layout.html#token-bp-lg"
   },
   {
    "name": "bp-xl",
    "kind": "폭 기준",
    "hint": "넓은 화면.",
    "href": "foundations-layout.html#token-bp-xl"
   },
   {
    "name": "gap-tight",
    "kind": "밀도 역할",
    "hint": "한 항목을 이루는 두 줄 사이.",
    "href": "foundations-space.html#token-gap-tight"
   },
   {
    "name": "gap-item",
    "kind": "밀도 역할",
    "hint": "한 줄에 나란한 요소 사이.",
    "href": "foundations-space.html#token-gap-item"
   },
   {
    "name": "gap-group",
    "kind": "밀도 역할",
    "hint": "테두리나 면으로 묶인 상자 안의 세로 줄 사이.",
    "href": "foundations-space.html#token-gap-group"
   },
   {
    "name": "gap-block",
    "kind": "밀도 역할",
    "hint": "절 안의 덩어리 사이.",
    "href": "foundations-space.html#token-gap-block"
   },
   {
    "name": "gap-section",
    "kind": "밀도 역할",
    "hint": "쪽 안의 큰 덩어리 사이.",
    "href": "foundations-space.html#token-gap-section"
   },
   {
    "name": "gap-aside",
    "kind": "밀도 역할",
    "hint": "읽는 본문과 옆 칸(목차·요약 칸) 사이.",
    "href": "foundations-space.html#token-gap-aside"
   },
   {
    "name": "page-pad-top",
    "kind": "밀도 역할",
    "hint": "쪽 위 여백.",
    "href": "foundations-space.html#token-page-pad-top"
   },
   {
    "name": "page-pad-bottom",
    "kind": "밀도 역할",
    "hint": "쪽 아래 여백.",
    "href": "foundations-space.html#token-page-pad-bottom"
   },
   {
    "name": "page-gutter",
    "kind": "밀도 역할",
    "hint": "쪽 좌우 여백.",
    "href": "foundations-space.html#token-page-gutter"
   },
   {
    "name": "band-pad",
    "kind": "밀도 역할",
    "hint": "화면 폭 띠(랜딩의 구역)의 안쪽 위아래 여백.",
    "href": "foundations-space.html#token-band-pad"
   },
   {
    "name": "pad-box-block",
    "kind": "밀도 역할",
    "hint": "카드·요약 타일·판·알림 상자의 안쪽 위아래 여백.",
    "href": "foundations-space.html#token-pad-box-block"
   },
   {
    "name": "pad-box-inline",
    "kind": "밀도 역할",
    "hint": "카드·요약 타일·판·알림 상자의 안쪽 좌우 여백.",
    "href": "foundations-space.html#token-pad-box-inline"
   },
   {
    "name": "pad-row-block",
    "kind": "밀도 역할",
    "hint": "표·목록 행의 위아래 여백.",
    "href": "foundations-space.html#token-pad-row-block"
   },
   {
    "name": "control-h",
    "kind": "밀도 역할",
    "hint": "크기 변형을 적지 않은 글자 단추·입력 칸·선택 상자·분할 선택·토글 단추의 높이.",
    "href": "foundations-space.html#token-control-h"
   },
   {
    "name": "control-icon",
    "kind": "밀도 역할",
    "hint": "크기 변형을 적지 않은 아이콘 단추의 보이는 크기.",
    "href": "foundations-space.html#token-control-icon"
   },
   {
    "name": "control-h-row",
    "kind": "밀도 역할",
    "hint": "표·목록 행 안에 놓인 조작 요소의 높이.",
    "href": "foundations-space.html#token-control-h-row"
   },
   {
    "name": "row-h",
    "kind": "밀도 역할",
    "hint": "한 줄 표·목록 행의 높이(아래 선 1px 포함).",
    "href": "foundations-space.html#token-row-h"
   },
   {
    "name": "copy-body",
    "kind": "밀도 역할",
    "hint": "화면 기본 본문(ui-text, 폼 설명).",
    "href": "foundations-space.html#token-copy-body"
   },
   {
    "name": "copy-prose",
    "kind": "밀도 역할",
    "hint": "읽는 글(ui-prose).",
    "href": "foundations-space.html#token-copy-prose"
   },
   {
    "name": "copy-lead",
    "kind": "밀도 역할",
    "hint": "쪽 머리 설명(ui-heading__desc), 띠 소개 문단.",
    "href": "foundations-space.html#token-copy-lead"
   },
   {
    "name": "copy-cell",
    "kind": "밀도 역할",
    "hint": "표 칸, 목록 메타.",
    "href": "foundations-space.html#token-copy-cell"
   },
   {
    "name": "copy-card",
    "kind": "밀도 역할",
    "hint": "카드 본문(ui-card__body).",
    "href": "foundations-space.html#token-copy-card"
   },
   {
    "name": "heading-page",
    "kind": "밀도 역할",
    "hint": "쪽 제목 h1, 띠 제목.",
    "href": "foundations-space.html#token-heading-page"
   },
   {
    "name": "heading-section",
    "kind": "밀도 역할",
    "hint": "절 제목(ui-section__title).",
    "href": "foundations-space.html#token-heading-section"
   },
   {
    "name": "heading-card",
    "kind": "밀도 역할",
    "hint": "카드 제목(ui-card__title).",
    "href": "foundations-space.html#token-heading-card"
   },
   {
    "name": "heading-prose-2",
    "kind": "밀도 역할",
    "hint": "읽는 글 h2.",
    "href": "foundations-space.html#token-heading-prose-2"
   },
   {
    "name": "heading-prose-3",
    "kind": "밀도 역할",
    "hint": "읽는 글 h3.",
    "href": "foundations-space.html#token-heading-prose-3"
   },
   {
    "name": "read-max",
    "kind": "밀도 역할",
    "hint": "읽는 사이트의 본문 폭.",
    "href": "foundations-space.html#token-read-max"
   }
  ],
  "classes": [
   {
    "name": "ui-accordion",
    "component": "Accordion"
   },
   {
    "name": "ui-accordion__content",
    "component": "Accordion"
   },
   {
    "name": "ui-accordion__icon",
    "component": "Accordion"
   },
   {
    "name": "ui-accordion__inner",
    "component": "Accordion"
   },
   {
    "name": "ui-accordion__item",
    "component": "Accordion"
   },
   {
    "name": "ui-accordion__title",
    "component": "Accordion"
   },
   {
    "name": "ui-accordion__trigger",
    "component": "Accordion"
   },
   {
    "name": "ui-action-bar",
    "component": "ActionBar"
   },
   {
    "name": "ui-alert",
    "component": "Alert"
   },
   {
    "name": "ui-alert--danger",
    "component": "Alert"
   },
   {
    "name": "ui-alert--outline",
    "component": "Alert"
   },
   {
    "name": "ui-alert--success",
    "component": "Alert"
   },
   {
    "name": "ui-alert--warning",
    "component": "Alert"
   },
   {
    "name": "ui-alert__actions",
    "component": "Alert"
   },
   {
    "name": "ui-alert__body",
    "component": "Alert"
   },
   {
    "name": "ui-alert__text",
    "component": "Alert"
   },
   {
    "name": "ui-alert__title",
    "component": "Alert"
   },
   {
    "name": "ui-app-shell",
    "component": "AppShell"
   },
   {
    "name": "ui-app-shell--wide-detail",
    "component": "AppShell"
   },
   {
    "name": "ui-app-shell--window",
    "component": "AppShell"
   },
   {
    "name": "ui-app-shell__actions",
    "component": "AppShell"
   },
   {
    "name": "ui-app-shell__detail",
    "component": "AppShell"
   },
   {
    "name": "ui-app-shell__detail-body",
    "component": "AppShell"
   },
   {
    "name": "ui-app-shell__detail-head",
    "component": "AppShell"
   },
   {
    "name": "ui-app-shell__detail-title",
    "component": "AppShell"
   },
   {
    "name": "ui-app-shell__drawer",
    "component": "AppShell"
   },
   {
    "name": "ui-app-shell__grid",
    "component": "AppShell"
   },
   {
    "name": "ui-app-shell__main",
    "component": "AppShell"
   },
   {
    "name": "ui-app-shell__side",
    "component": "AppShell"
   },
   {
    "name": "ui-app-shell__skip",
    "component": "AppShell"
   },
   {
    "name": "ui-app-shell__spacer",
    "component": "AppShell"
   },
   {
    "name": "ui-app-shell__title",
    "component": "AppShell"
   },
   {
    "name": "ui-app-shell__top",
    "component": "AppShell"
   },
   {
    "name": "ui-aspect",
    "component": "AspectRatio"
   },
   {
    "name": "ui-aspect--1-1",
    "component": "AspectRatio"
   },
   {
    "name": "ui-aspect--16-9",
    "component": "AspectRatio"
   },
   {
    "name": "ui-aspect--21-9",
    "component": "AspectRatio"
   },
   {
    "name": "ui-aspect--4-3",
    "component": "AspectRatio"
   },
   {
    "name": "ui-aspect__placeholder",
    "component": "AspectRatio"
   },
   {
    "name": "ui-avatar",
    "component": "Avatar"
   },
   {
    "name": "ui-avatar--lg",
    "component": "Avatar"
   },
   {
    "name": "ui-avatar--more",
    "component": "Avatar"
   },
   {
    "name": "ui-avatar--sm",
    "component": "Avatar"
   },
   {
    "name": "ui-avatar--xl",
    "component": "Avatar"
   },
   {
    "name": "ui-avatar-stack",
    "component": "Avatar"
   },
   {
    "name": "ui-avatar__status",
    "component": "Avatar"
   },
   {
    "name": "ui-avatar__status--away",
    "component": "Avatar"
   },
   {
    "name": "ui-avatar__status--busy",
    "component": "Avatar"
   },
   {
    "name": "ui-avatar__status--online",
    "component": "Avatar"
   },
   {
    "name": "ui-badge",
    "component": "Badge"
   },
   {
    "name": "ui-badge--accent",
    "component": "Badge"
   },
   {
    "name": "ui-badge--count",
    "component": "Badge"
   },
   {
    "name": "ui-badge--danger",
    "component": "Badge"
   },
   {
    "name": "ui-badge--info",
    "component": "Badge"
   },
   {
    "name": "ui-badge--ring",
    "component": "Badge"
   },
   {
    "name": "ui-badge--subtle",
    "component": "Badge"
   },
   {
    "name": "ui-badge--success",
    "component": "Badge"
   },
   {
    "name": "ui-badge--warning",
    "component": "Badge"
   },
   {
    "name": "ui-badge__dot",
    "component": "Badge"
   },
   {
    "name": "ui-badge__text",
    "component": "Badge"
   },
   {
    "name": "ui-band",
    "component": "Page"
   },
   {
    "name": "ui-band--plain-narrow",
    "component": "Page"
   },
   {
    "name": "ui-band--subtle",
    "component": "Page"
   },
   {
    "name": "ui-banner",
    "component": "Banner"
   },
   {
    "name": "ui-banner--brand",
    "component": "Banner"
   },
   {
    "name": "ui-banner--danger",
    "component": "Banner"
   },
   {
    "name": "ui-banner--success",
    "component": "Banner"
   },
   {
    "name": "ui-banner--warning",
    "component": "Banner"
   },
   {
    "name": "ui-banner-stack",
    "component": "Banner"
   },
   {
    "name": "ui-banner__actions",
    "component": "Banner"
   },
   {
    "name": "ui-banner__close",
    "component": "Banner"
   },
   {
    "name": "ui-banner__icon",
    "component": "Banner"
   },
   {
    "name": "ui-banner__link",
    "component": "Banner"
   },
   {
    "name": "ui-banner__text",
    "component": "Banner"
   },
   {
    "name": "ui-banner__title",
    "component": "Banner"
   },
   {
    "name": "ui-blockquote",
    "component": "Blockquote"
   },
   {
    "name": "ui-blockquote__body",
    "component": "Blockquote"
   },
   {
    "name": "ui-blockquote__cite",
    "component": "Blockquote"
   },
   {
    "name": "ui-blockquote__mark",
    "component": "Blockquote"
   },
   {
    "name": "ui-bottom-sheet",
    "component": "BottomSheet"
   },
   {
    "name": "ui-bottom-sheet--adaptive",
    "component": "BottomSheet"
   },
   {
    "name": "ui-bottom-sheet__body",
    "component": "BottomSheet"
   },
   {
    "name": "ui-bottom-sheet__close",
    "component": "BottomSheet"
   },
   {
    "name": "ui-bottom-sheet__foot",
    "component": "BottomSheet"
   },
   {
    "name": "ui-bottom-sheet__grabber",
    "component": "BottomSheet"
   },
   {
    "name": "ui-bottom-sheet__head",
    "component": "BottomSheet"
   },
   {
    "name": "ui-bottom-sheet__panel",
    "component": "BottomSheet"
   },
   {
    "name": "ui-bottom-sheet__title",
    "component": "BottomSheet"
   },
   {
    "name": "ui-breadcrumb",
    "component": "Breadcrumb"
   },
   {
    "name": "ui-breadcrumb__current",
    "component": "Breadcrumb"
   },
   {
    "name": "ui-breadcrumb__item",
    "component": "Breadcrumb"
   },
   {
    "name": "ui-breadcrumb__link",
    "component": "Breadcrumb"
   },
   {
    "name": "ui-breadcrumb__list",
    "component": "Breadcrumb"
   },
   {
    "name": "ui-breadcrumb__more",
    "component": "Breadcrumb"
   },
   {
    "name": "ui-breadcrumb__sep",
    "component": "Breadcrumb"
   },
   {
    "name": "ui-btn",
    "component": "Button"
   },
   {
    "name": "ui-btn--block",
    "component": "Button"
   },
   {
    "name": "ui-btn--danger",
    "component": "Button"
   },
   {
    "name": "ui-btn--ghost",
    "component": "Button"
   },
   {
    "name": "ui-btn--icon",
    "component": "Button"
   },
   {
    "name": "ui-btn--key",
    "component": "Button"
   },
   {
    "name": "ui-btn--lg",
    "component": "Button"
   },
   {
    "name": "ui-btn--pill",
    "component": "Button"
   },
   {
    "name": "ui-btn--primary",
    "component": "Button"
   },
   {
    "name": "ui-btn--secondary",
    "component": "Button"
   },
   {
    "name": "ui-btn--sm",
    "component": "Button"
   },
   {
    "name": "ui-btn--text",
    "component": "Button"
   },
   {
    "name": "ui-btn--xs",
    "component": "Button"
   },
   {
    "name": "ui-button-group",
    "component": "ButtonGroup"
   },
   {
    "name": "ui-button-group--vertical",
    "component": "ButtonGroup"
   },
   {
    "name": "ui-calendar",
    "component": "Calendar"
   },
   {
    "name": "ui-calendar--fill",
    "component": "Calendar"
   },
   {
    "name": "ui-calendar--fixed",
    "component": "Calendar"
   },
   {
    "name": "ui-calendar__body",
    "component": "Calendar"
   },
   {
    "name": "ui-calendar__day",
    "component": "Calendar"
   },
   {
    "name": "ui-calendar__enter",
    "component": "Calendar"
   },
   {
    "name": "ui-calendar__ghost",
    "component": "Calendar"
   },
   {
    "name": "ui-calendar__grid",
    "component": "Calendar"
   },
   {
    "name": "ui-calendar__head",
    "component": "Calendar"
   },
   {
    "name": "ui-calendar__nav",
    "component": "Calendar"
   },
   {
    "name": "ui-calendar__nav--next",
    "component": "Calendar"
   },
   {
    "name": "ui-calendar__nav--prev",
    "component": "Calendar"
   },
   {
    "name": "ui-calendar__panes",
    "component": "Calendar"
   },
   {
    "name": "ui-calendar__pick",
    "component": "Calendar"
   },
   {
    "name": "ui-calendar__picker",
    "component": "Calendar"
   },
   {
    "name": "ui-calendar__title",
    "component": "Calendar"
   },
   {
    "name": "ui-card",
    "component": "Card"
   },
   {
    "name": "ui-card--compact",
    "component": "Card"
   },
   {
    "name": "ui-card--interactive",
    "component": "Card"
   },
   {
    "name": "ui-card--product",
    "component": "Card"
   },
   {
    "name": "ui-card--sunken",
    "component": "Card"
   },
   {
    "name": "ui-card__body",
    "component": "Card"
   },
   {
    "name": "ui-card__end",
    "component": "Card"
   },
   {
    "name": "ui-card__foot",
    "component": "Card"
   },
   {
    "name": "ui-card__head",
    "component": "Card"
   },
   {
    "name": "ui-card__meta",
    "component": "Card"
   },
   {
    "name": "ui-card__price",
    "component": "Card"
   },
   {
    "name": "ui-card__title",
    "component": "Card"
   },
   {
    "name": "ui-chat",
    "component": "Chat"
   },
   {
    "name": "ui-chat__actions",
    "component": "Chat"
   },
   {
    "name": "ui-chat__author",
    "component": "Chat"
   },
   {
    "name": "ui-chat__avatar",
    "component": "Chat"
   },
   {
    "name": "ui-chat__caret",
    "component": "Chat"
   },
   {
    "name": "ui-chat__cite",
    "component": "Chat"
   },
   {
    "name": "ui-chat__cites",
    "component": "Chat"
   },
   {
    "name": "ui-chat__day",
    "component": "Chat"
   },
   {
    "name": "ui-chat__foot",
    "component": "Chat"
   },
   {
    "name": "ui-chat__head",
    "component": "Chat"
   },
   {
    "name": "ui-chat__intro",
    "component": "Chat"
   },
   {
    "name": "ui-chat__jump",
    "component": "Chat"
   },
   {
    "name": "ui-chat__msg",
    "component": "Chat"
   },
   {
    "name": "ui-chat__msg--mine",
    "component": "Chat"
   },
   {
    "name": "ui-chat__note",
    "component": "Chat"
   },
   {
    "name": "ui-chat__retry",
    "component": "Chat"
   },
   {
    "name": "ui-chat__status",
    "component": "Chat"
   },
   {
    "name": "ui-chat__status--failed",
    "component": "Chat"
   },
   {
    "name": "ui-chat__suggest",
    "component": "Chat"
   },
   {
    "name": "ui-chat__text",
    "component": "Chat"
   },
   {
    "name": "ui-chat__time",
    "component": "Chat"
   },
   {
    "name": "ui-chat__typing",
    "component": "Chat"
   },
   {
    "name": "ui-check",
    "component": "Checkbox"
   },
   {
    "name": "ui-check__box",
    "component": "Checkbox"
   },
   {
    "name": "ui-check__dash",
    "component": "Checkbox"
   },
   {
    "name": "ui-check__desc",
    "component": "Checkbox"
   },
   {
    "name": "ui-check__text",
    "component": "Checkbox"
   },
   {
    "name": "ui-check__tick",
    "component": "Checkbox"
   },
   {
    "name": "ui-choice-group",
    "component": "Checkbox"
   },
   {
    "name": "ui-cluster",
    "component": "Cluster"
   },
   {
    "name": "ui-cluster--12",
    "component": "Cluster"
   },
   {
    "name": "ui-cluster--16",
    "component": "Cluster"
   },
   {
    "name": "ui-cluster--2",
    "component": "Cluster"
   },
   {
    "name": "ui-cluster--24",
    "component": "Cluster"
   },
   {
    "name": "ui-cluster--32",
    "component": "Cluster"
   },
   {
    "name": "ui-cluster--4",
    "component": "Cluster"
   },
   {
    "name": "ui-cluster--8",
    "component": "Cluster"
   },
   {
    "name": "ui-cluster--baseline",
    "component": "Cluster"
   },
   {
    "name": "ui-cluster--between",
    "component": "Cluster"
   },
   {
    "name": "ui-cluster--block",
    "component": "Cluster"
   },
   {
    "name": "ui-cluster--bottom",
    "component": "Cluster"
   },
   {
    "name": "ui-cluster--center",
    "component": "Cluster"
   },
   {
    "name": "ui-cluster--end",
    "component": "Cluster"
   },
   {
    "name": "ui-cluster--group",
    "component": "Cluster"
   },
   {
    "name": "ui-cluster--item",
    "component": "Cluster"
   },
   {
    "name": "ui-cluster--nowrap",
    "component": "Cluster"
   },
   {
    "name": "ui-cluster--section",
    "component": "Cluster"
   },
   {
    "name": "ui-cluster--start",
    "component": "Cluster"
   },
   {
    "name": "ui-cluster--tight",
    "component": "Cluster"
   },
   {
    "name": "ui-cluster--top",
    "component": "Cluster"
   },
   {
    "name": "ui-code",
    "component": "CodeBlock"
   },
   {
    "name": "ui-code-block",
    "component": "CodeBlock"
   },
   {
    "name": "ui-code-block--wrap",
    "component": "CodeBlock"
   },
   {
    "name": "ui-code-block__body",
    "component": "CodeBlock"
   },
   {
    "name": "ui-code-block__copy",
    "component": "CodeBlock"
   },
   {
    "name": "ui-code-block__copy-icon",
    "component": "CodeBlock"
   },
   {
    "name": "ui-code-block__copy-label",
    "component": "CodeBlock"
   },
   {
    "name": "ui-code-block__file",
    "component": "CodeBlock"
   },
   {
    "name": "ui-code-block__head",
    "component": "CodeBlock"
   },
   {
    "name": "ui-code-block__lang",
    "component": "CodeBlock"
   },
   {
    "name": "ui-code-block__line",
    "component": "CodeBlock"
   },
   {
    "name": "ui-code-block__more",
    "component": "CodeBlock"
   },
   {
    "name": "ui-code-block__sign",
    "component": "CodeBlock"
   },
   {
    "name": "ui-code-block__status",
    "component": "CodeBlock"
   },
   {
    "name": "ui-command-palette",
    "component": "CommandPalette"
   },
   {
    "name": "ui-command-palette__crumb",
    "component": "CommandPalette"
   },
   {
    "name": "ui-command-palette__empty",
    "component": "CommandPalette"
   },
   {
    "name": "ui-command-palette__foot",
    "component": "CommandPalette"
   },
   {
    "name": "ui-command-palette__group-label",
    "component": "CommandPalette"
   },
   {
    "name": "ui-command-palette__hint",
    "component": "CommandPalette"
   },
   {
    "name": "ui-command-palette__icon",
    "component": "CommandPalette"
   },
   {
    "name": "ui-command-palette__input",
    "component": "CommandPalette"
   },
   {
    "name": "ui-command-palette__item",
    "component": "CommandPalette"
   },
   {
    "name": "ui-command-palette__keys",
    "component": "CommandPalette"
   },
   {
    "name": "ui-command-palette__list",
    "component": "CommandPalette"
   },
   {
    "name": "ui-command-palette__mark",
    "component": "CommandPalette"
   },
   {
    "name": "ui-command-palette__name",
    "component": "CommandPalette"
   },
   {
    "name": "ui-command-palette__next",
    "component": "CommandPalette"
   },
   {
    "name": "ui-command-palette__panel",
    "component": "CommandPalette"
   },
   {
    "name": "ui-command-palette__search",
    "component": "CommandPalette"
   },
   {
    "name": "ui-command-palette__status",
    "component": "CommandPalette"
   },
   {
    "name": "ui-command-palette__text",
    "component": "CommandPalette"
   },
   {
    "name": "ui-composer",
    "component": "Chat"
   },
   {
    "name": "ui-composer__bar",
    "component": "Chat"
   },
   {
    "name": "ui-composer__hint",
    "component": "Chat"
   },
   {
    "name": "ui-composer__hint--keys",
    "component": "Chat"
   },
   {
    "name": "ui-composer__input",
    "component": "Chat"
   },
   {
    "name": "ui-composer__send",
    "component": "Chat"
   },
   {
    "name": "ui-composer__stop",
    "component": "Chat"
   },
   {
    "name": "ui-composer__tools",
    "component": "Chat"
   },
   {
    "name": "ui-container",
    "component": "Container"
   },
   {
    "name": "ui-container--fluid",
    "component": "Container"
   },
   {
    "name": "ui-container--prose",
    "component": "Container"
   },
   {
    "name": "ui-context-menu__sub",
    "component": "ContextMenu"
   },
   {
    "name": "ui-copy",
    "component": "CopyButton"
   },
   {
    "name": "ui-copy-text",
    "component": "CopyButton"
   },
   {
    "name": "ui-copy__bubble",
    "component": "CopyButton"
   },
   {
    "name": "ui-copy__icon",
    "component": "CopyButton"
   },
   {
    "name": "ui-datatable",
    "component": "DataTable"
   },
   {
    "name": "ui-datatable__bulk",
    "component": "DataTable"
   },
   {
    "name": "ui-datatable__bulk-actions",
    "component": "DataTable"
   },
   {
    "name": "ui-datatable__bulk-end",
    "component": "DataTable"
   },
   {
    "name": "ui-datatable__count",
    "component": "DataTable"
   },
   {
    "name": "ui-datatable__filters",
    "component": "DataTable"
   },
   {
    "name": "ui-datatable__foot",
    "component": "DataTable"
   },
   {
    "name": "ui-datatable__foot-end",
    "component": "DataTable"
   },
   {
    "name": "ui-datatable__head",
    "component": "DataTable"
   },
   {
    "name": "ui-datatable__range",
    "component": "DataTable"
   },
   {
    "name": "ui-datatable__search",
    "component": "DataTable"
   },
   {
    "name": "ui-datatable__size",
    "component": "DataTable"
   },
   {
    "name": "ui-datatable__toolbar",
    "component": "DataTable"
   },
   {
    "name": "ui-datatable__tools",
    "component": "DataTable"
   },
   {
    "name": "ui-date-input__clear",
    "component": "DateInput"
   },
   {
    "name": "ui-date-input__open",
    "component": "DateInput"
   },
   {
    "name": "ui-date-input__quick",
    "component": "DateInput"
   },
   {
    "name": "ui-date-range-input__box",
    "component": "DateRangeInput"
   },
   {
    "name": "ui-date-range-input__clear",
    "component": "DateRangeInput"
   },
   {
    "name": "ui-date-range-input__field",
    "component": "DateRangeInput"
   },
   {
    "name": "ui-date-range-input__main",
    "component": "DateRangeInput"
   },
   {
    "name": "ui-date-range-input__open",
    "component": "DateRangeInput"
   },
   {
    "name": "ui-date-range-input__presets",
    "component": "DateRangeInput"
   },
   {
    "name": "ui-date-range-input__sep",
    "component": "DateRangeInput"
   },
   {
    "name": "ui-date-range-input__status",
    "component": "DateRangeInput"
   },
   {
    "name": "ui-datetime-input__clear",
    "component": "DateTimeInput"
   },
   {
    "name": "ui-datetime-input__row",
    "component": "DateTimeInput"
   },
   {
    "name": "ui-datetime-input__tz",
    "component": "DateTimeInput"
   },
   {
    "name": "ui-datetime-input__tz-inline",
    "component": "DateTimeInput"
   },
   {
    "name": "ui-diagram",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram--bare",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram__budget",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram__caption",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram__dot",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram__dot--focal",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram__dot-ring",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram__dot-ring--focal",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram__edge",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram__edge--async",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram__edge--focal",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram__edge--link",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram__frame",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram__head",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram__head--focal",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram__head--link",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram__label",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram__label--focal",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram__label--ko",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram__label--link",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram__label-mask",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram__legend-text",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram__lifeline",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram__name",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram__node",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram__node--async",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram__node--external",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram__node--focal",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram__node--store",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram__node-mask",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram__note-text",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram__overflow-hint",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram__row-label",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram__rule",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram__scroll",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram__sub",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram__svg",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram__tag",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram__tag--focal",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram__tag-text",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram__tag-text--focal",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram__zone",
    "component": "Diagram"
   },
   {
    "name": "ui-diagram__zone-label",
    "component": "Diagram"
   },
   {
    "name": "ui-dialog",
    "component": "Dialog"
   },
   {
    "name": "ui-dialog--full",
    "component": "Dialog"
   },
   {
    "name": "ui-dialog--lg",
    "component": "Dialog"
   },
   {
    "name": "ui-dialog__body",
    "component": "Dialog"
   },
   {
    "name": "ui-dialog__close",
    "component": "Dialog"
   },
   {
    "name": "ui-dialog__foot",
    "component": "Dialog"
   },
   {
    "name": "ui-dialog__head",
    "component": "Dialog"
   },
   {
    "name": "ui-dialog__title",
    "component": "Dialog"
   },
   {
    "name": "ui-divider",
    "component": "Divider"
   },
   {
    "name": "ui-divider--label",
    "component": "Divider"
   },
   {
    "name": "ui-divider--strong",
    "component": "Divider"
   },
   {
    "name": "ui-divider--vertical",
    "component": "Divider"
   },
   {
    "name": "ui-divider__label",
    "component": "Divider"
   },
   {
    "name": "ui-do-dont",
    "component": "DoDont"
   },
   {
    "name": "ui-do-dont__body",
    "component": "DoDont"
   },
   {
    "name": "ui-do-dont__example",
    "component": "DoDont"
   },
   {
    "name": "ui-do-dont__item",
    "component": "DoDont"
   },
   {
    "name": "ui-do-dont__item--dont",
    "component": "DoDont"
   },
   {
    "name": "ui-do-dont__list",
    "component": "DoDont"
   },
   {
    "name": "ui-do-dont__text",
    "component": "DoDont"
   },
   {
    "name": "ui-do-dont__verdict",
    "component": "DoDont"
   },
   {
    "name": "ui-drawer",
    "component": "Drawer"
   },
   {
    "name": "ui-drawer--bottom",
    "component": "Drawer"
   },
   {
    "name": "ui-drawer--left",
    "component": "Drawer"
   },
   {
    "name": "ui-drawer__back",
    "component": "Drawer"
   },
   {
    "name": "ui-drawer__body",
    "component": "Drawer"
   },
   {
    "name": "ui-drawer__close",
    "component": "Drawer"
   },
   {
    "name": "ui-drawer__foot",
    "component": "Drawer"
   },
   {
    "name": "ui-drawer__head",
    "component": "Drawer"
   },
   {
    "name": "ui-drawer__title",
    "component": "Drawer"
   },
   {
    "name": "ui-empty",
    "component": "EmptyState"
   },
   {
    "name": "ui-empty--compact",
    "component": "EmptyState"
   },
   {
    "name": "ui-empty__actions",
    "component": "EmptyState"
   },
   {
    "name": "ui-empty__mark",
    "component": "EmptyState"
   },
   {
    "name": "ui-empty__mark--art",
    "component": "EmptyState"
   },
   {
    "name": "ui-empty__mark--wiggle",
    "component": "EmptyState"
   },
   {
    "name": "ui-empty__text",
    "component": "EmptyState"
   },
   {
    "name": "ui-empty__title",
    "component": "EmptyState"
   },
   {
    "name": "ui-example",
    "component": "Example"
   },
   {
    "name": "ui-example__bar",
    "component": "Example"
   },
   {
    "name": "ui-example__canvas",
    "component": "Example"
   },
   {
    "name": "ui-example__code",
    "component": "Example"
   },
   {
    "name": "ui-example__controls",
    "component": "Example"
   },
   {
    "name": "ui-example__frame",
    "component": "Example"
   },
   {
    "name": "ui-example__note",
    "component": "Example"
   },
   {
    "name": "ui-example__stage",
    "component": "Example"
   },
   {
    "name": "ui-example__title",
    "component": "Example"
   },
   {
    "name": "ui-example__toggle",
    "component": "Example"
   },
   {
    "name": "ui-field",
    "component": "TextField"
   },
   {
    "name": "ui-field--medium",
    "component": "TextField"
   },
   {
    "name": "ui-field--short",
    "component": "TextField"
   },
   {
    "name": "ui-field__count",
    "component": "TextField"
   },
   {
    "name": "ui-field__error",
    "component": "TextField"
   },
   {
    "name": "ui-field__help",
    "component": "TextField"
   },
   {
    "name": "ui-field__label",
    "component": "TextField"
   },
   {
    "name": "ui-filter-bar",
    "component": "FilterBar"
   },
   {
    "name": "ui-filter-bar__action-label",
    "component": "FilterBar"
   },
   {
    "name": "ui-filter-bar__actions",
    "component": "FilterBar"
   },
   {
    "name": "ui-filter-bar__group",
    "component": "FilterBar"
   },
   {
    "name": "ui-filter-bar__label",
    "component": "FilterBar"
   },
   {
    "name": "ui-filter-bar__search",
    "component": "FilterBar"
   },
   {
    "name": "ui-filter-bar__sep",
    "component": "FilterBar"
   },
   {
    "name": "ui-filter-bar__sheet",
    "component": "FilterBar"
   },
   {
    "name": "ui-filter-bar__sheet-actions",
    "component": "FilterBar"
   },
   {
    "name": "ui-filter-bar__sheet-toggle",
    "component": "FilterBar"
   },
   {
    "name": "ui-form-layout",
    "component": "FormLayout"
   },
   {
    "name": "ui-form-layout__actions",
    "component": "FormLayout"
   },
   {
    "name": "ui-form-layout__actions--sticky",
    "component": "FormLayout"
   },
   {
    "name": "ui-form-layout__desc",
    "component": "FormLayout"
   },
   {
    "name": "ui-form-layout__errors",
    "component": "FormLayout"
   },
   {
    "name": "ui-form-layout__group",
    "component": "FormLayout"
   },
   {
    "name": "ui-form-layout__legend",
    "component": "FormLayout"
   },
   {
    "name": "ui-form-layout__row",
    "component": "FormLayout"
   },
   {
    "name": "ui-form-layout__row--3",
    "component": "FormLayout"
   },
   {
    "name": "ui-form-layout__summary",
    "component": "FormLayout"
   },
   {
    "name": "ui-frame",
    "component": "Frame"
   },
   {
    "name": "ui-grid",
    "component": "Grid"
   },
   {
    "name": "ui-grid--12",
    "component": "Grid"
   },
   {
    "name": "ui-grid--2",
    "component": "Grid"
   },
   {
    "name": "ui-grid--3",
    "component": "Grid"
   },
   {
    "name": "ui-grid--4",
    "component": "Grid"
   },
   {
    "name": "ui-grid--6",
    "component": "Grid"
   },
   {
    "name": "ui-grid--auto",
    "component": "Grid"
   },
   {
    "name": "ui-grid--gap-12",
    "component": "Grid"
   },
   {
    "name": "ui-grid--gap-16",
    "component": "Grid"
   },
   {
    "name": "ui-grid--gap-24",
    "component": "Grid"
   },
   {
    "name": "ui-grid--gap-32",
    "component": "Grid"
   },
   {
    "name": "ui-grid--gap-8",
    "component": "Grid"
   },
   {
    "name": "ui-grid--gap-section",
    "component": "Grid"
   },
   {
    "name": "ui-grid--top",
    "component": "Grid"
   },
   {
    "name": "ui-grid__full",
    "component": "Grid"
   },
   {
    "name": "ui-grid__span-10",
    "component": "Grid"
   },
   {
    "name": "ui-grid__span-12",
    "component": "Grid"
   },
   {
    "name": "ui-grid__span-2",
    "component": "Grid"
   },
   {
    "name": "ui-grid__span-3",
    "component": "Grid"
   },
   {
    "name": "ui-grid__span-4",
    "component": "Grid"
   },
   {
    "name": "ui-grid__span-5",
    "component": "Grid"
   },
   {
    "name": "ui-grid__span-6",
    "component": "Grid"
   },
   {
    "name": "ui-grid__span-7",
    "component": "Grid"
   },
   {
    "name": "ui-grid__span-8",
    "component": "Grid"
   },
   {
    "name": "ui-grid__span-9",
    "component": "Grid"
   },
   {
    "name": "ui-heading",
    "component": "Heading"
   },
   {
    "name": "ui-heading--1",
    "component": "Heading"
   },
   {
    "name": "ui-heading--2",
    "component": "Heading"
   },
   {
    "name": "ui-heading--3",
    "component": "Heading"
   },
   {
    "name": "ui-heading--4",
    "component": "Heading"
   },
   {
    "name": "ui-heading--display",
    "component": "Heading"
   },
   {
    "name": "ui-heading--display-lg",
    "component": "Heading"
   },
   {
    "name": "ui-heading-group",
    "component": "Heading"
   },
   {
    "name": "ui-heading-row",
    "component": "Heading"
   },
   {
    "name": "ui-heading-row__actions",
    "component": "Heading"
   },
   {
    "name": "ui-heading__desc",
    "component": "Heading"
   },
   {
    "name": "ui-heading__eyebrow",
    "component": "Heading"
   },
   {
    "name": "ui-hover-card",
    "component": "HoverCard"
   },
   {
    "name": "ui-hover-card-anchor",
    "component": "HoverCard"
   },
   {
    "name": "ui-hover-card__body",
    "component": "HoverCard"
   },
   {
    "name": "ui-hover-card__foot",
    "component": "HoverCard"
   },
   {
    "name": "ui-hover-card__head",
    "component": "HoverCard"
   },
   {
    "name": "ui-hover-card__meta",
    "component": "HoverCard"
   },
   {
    "name": "ui-hover-card__name",
    "component": "HoverCard"
   },
   {
    "name": "ui-hover-card__who",
    "component": "HoverCard"
   },
   {
    "name": "ui-icon",
    "component": "Icon"
   },
   {
    "name": "ui-icon--lg",
    "component": "Icon"
   },
   {
    "name": "ui-icon--muted",
    "component": "Icon"
   },
   {
    "name": "ui-icon--sm",
    "component": "Icon"
   },
   {
    "name": "ui-inline-confirm",
    "component": "InlineConfirm"
   },
   {
    "name": "ui-inline-confirm__actions",
    "component": "InlineConfirm"
   },
   {
    "name": "ui-inline-confirm__box",
    "component": "InlineConfirm"
   },
   {
    "name": "ui-inline-confirm__error",
    "component": "InlineConfirm"
   },
   {
    "name": "ui-inline-confirm__text",
    "component": "InlineConfirm"
   },
   {
    "name": "ui-input",
    "component": "TextField"
   },
   {
    "name": "ui-input--lg",
    "component": "TextField"
   },
   {
    "name": "ui-input--sm",
    "component": "TextField"
   },
   {
    "name": "ui-input-wrap",
    "component": "TextField"
   },
   {
    "name": "ui-input-wrap__end",
    "component": "TextField"
   },
   {
    "name": "ui-kbd",
    "component": "Kbd"
   },
   {
    "name": "ui-kbd--lg",
    "component": "Kbd"
   },
   {
    "name": "ui-kbd--sm",
    "component": "Kbd"
   },
   {
    "name": "ui-kbd-combo",
    "component": "Kbd"
   },
   {
    "name": "ui-kbd-combo__sep",
    "component": "Kbd"
   },
   {
    "name": "ui-lines",
    "component": "Lines"
   },
   {
    "name": "ui-link",
    "component": "Link"
   },
   {
    "name": "ui-link--external",
    "component": "Link"
   },
   {
    "name": "ui-link--more",
    "component": "Link"
   },
   {
    "name": "ui-link--subtle",
    "component": "Link"
   },
   {
    "name": "ui-link__ext",
    "component": "Link"
   },
   {
    "name": "ui-list",
    "component": "List"
   },
   {
    "name": "ui-list--card",
    "component": "List"
   },
   {
    "name": "ui-list--divided",
    "component": "List"
   },
   {
    "name": "ui-list__actions",
    "component": "List"
   },
   {
    "name": "ui-list__body",
    "component": "List"
   },
   {
    "name": "ui-list__description",
    "component": "List"
   },
   {
    "name": "ui-list__description--truncate",
    "component": "List"
   },
   {
    "name": "ui-list__heading",
    "component": "List"
   },
   {
    "name": "ui-list__leading",
    "component": "List"
   },
   {
    "name": "ui-list__meta",
    "component": "List"
   },
   {
    "name": "ui-list__row",
    "component": "List"
   },
   {
    "name": "ui-list__title",
    "component": "List"
   },
   {
    "name": "ui-list__title--truncate",
    "component": "List"
   },
   {
    "name": "ui-loading",
    "component": "Spinner"
   },
   {
    "name": "ui-mark",
    "component": "Text"
   },
   {
    "name": "ui-menu",
    "component": "Menu"
   },
   {
    "name": "ui-menu--end",
    "component": "Menu"
   },
   {
    "name": "ui-menu-anchor",
    "component": "Menu"
   },
   {
    "name": "ui-menu__check",
    "component": "Menu"
   },
   {
    "name": "ui-menu__item",
    "component": "Menu"
   },
   {
    "name": "ui-menu__item--danger",
    "component": "Menu"
   },
   {
    "name": "ui-menu__label",
    "component": "Menu"
   },
   {
    "name": "ui-menu__sep",
    "component": "Menu"
   },
   {
    "name": "ui-menu__text",
    "component": "Menu"
   },
   {
    "name": "ui-metadata",
    "component": "MetadataList"
   },
   {
    "name": "ui-metadata--columns",
    "component": "MetadataList"
   },
   {
    "name": "ui-metadata--horizontal",
    "component": "MetadataList"
   },
   {
    "name": "ui-metadata__copy",
    "component": "MetadataList"
   },
   {
    "name": "ui-metadata__empty",
    "component": "MetadataList"
   },
   {
    "name": "ui-metadata__item",
    "component": "MetadataList"
   },
   {
    "name": "ui-metadata__value",
    "component": "MetadataList"
   },
   {
    "name": "ui-mobile-menu",
    "component": "MobileNav"
   },
   {
    "name": "ui-mobile-menu__body",
    "component": "MobileNav"
   },
   {
    "name": "ui-mobile-menu__foot",
    "component": "MobileNav"
   },
   {
    "name": "ui-mobile-menu__group-title",
    "component": "MobileNav"
   },
   {
    "name": "ui-mobile-menu__head",
    "component": "MobileNav"
   },
   {
    "name": "ui-mobile-menu__link",
    "component": "MobileNav"
   },
   {
    "name": "ui-mobile-menu__list",
    "component": "MobileNav"
   },
   {
    "name": "ui-mobile-menu__panel",
    "component": "MobileNav"
   },
   {
    "name": "ui-mobile-menu__title",
    "component": "MobileNav"
   },
   {
    "name": "ui-mobile-nav",
    "component": "MobileNav"
   },
   {
    "name": "ui-mobile-nav--fixed",
    "component": "MobileNav"
   },
   {
    "name": "ui-mobile-nav__badge",
    "component": "MobileNav"
   },
   {
    "name": "ui-mobile-nav__icon",
    "component": "MobileNav"
   },
   {
    "name": "ui-mobile-nav__item",
    "component": "MobileNav"
   },
   {
    "name": "ui-mobile-nav__label",
    "component": "MobileNav"
   },
   {
    "name": "ui-number-input",
    "component": "NumberInput"
   },
   {
    "name": "ui-number-input--block",
    "component": "NumberInput"
   },
   {
    "name": "ui-number-input--lg",
    "component": "NumberInput"
   },
   {
    "name": "ui-number-input--sm",
    "component": "NumberInput"
   },
   {
    "name": "ui-number-input__btn",
    "component": "NumberInput"
   },
   {
    "name": "ui-number-input__input",
    "component": "NumberInput"
   },
   {
    "name": "ui-number-input__minus",
    "component": "NumberInput"
   },
   {
    "name": "ui-number-input__plus",
    "component": "NumberInput"
   },
   {
    "name": "ui-number-input__unit",
    "component": "NumberInput"
   },
   {
    "name": "ui-otp-input",
    "component": "OtpInput"
   },
   {
    "name": "ui-otp-input__cell",
    "component": "OtpInput"
   },
   {
    "name": "ui-otp-input__cells",
    "component": "OtpInput"
   },
   {
    "name": "ui-otp-input__resend",
    "component": "OtpInput"
   },
   {
    "name": "ui-overflow",
    "component": "OverflowList"
   },
   {
    "name": "ui-overflow__item",
    "component": "OverflowList"
   },
   {
    "name": "ui-overflow__measure",
    "component": "OverflowList"
   },
   {
    "name": "ui-overflow__more",
    "component": "OverflowList"
   },
   {
    "name": "ui-overflow__panel",
    "component": "OverflowList"
   },
   {
    "name": "ui-overflow__panel-list",
    "component": "OverflowList"
   },
   {
    "name": "ui-overflow__track",
    "component": "OverflowList"
   },
   {
    "name": "ui-page",
    "component": "Page"
   },
   {
    "name": "ui-page-header",
    "component": "Page"
   },
   {
    "name": "ui-page-header__actions",
    "component": "Page"
   },
   {
    "name": "ui-page-header__desc",
    "component": "Page"
   },
   {
    "name": "ui-page-header__label",
    "component": "Page"
   },
   {
    "name": "ui-page-header__meta",
    "component": "Page"
   },
   {
    "name": "ui-page-header__row",
    "component": "Page"
   },
   {
    "name": "ui-page-header__title",
    "component": "Page"
   },
   {
    "name": "ui-page-shell",
    "component": "Page"
   },
   {
    "name": "ui-page-shell--fold-lg",
    "component": "Page"
   },
   {
    "name": "ui-page-shell__nav",
    "component": "Page"
   },
   {
    "name": "ui-page__aside",
    "component": "Page"
   },
   {
    "name": "ui-page__body",
    "component": "Page"
   },
   {
    "name": "ui-pagination",
    "component": "Pagination"
   },
   {
    "name": "ui-pagination--compact",
    "component": "Pagination"
   },
   {
    "name": "ui-pagination__gap",
    "component": "Pagination"
   },
   {
    "name": "ui-pagination__list",
    "component": "Pagination"
   },
   {
    "name": "ui-pagination__nav",
    "component": "Pagination"
   },
   {
    "name": "ui-pagination__page",
    "component": "Pagination"
   },
   {
    "name": "ui-pagination__position",
    "component": "Pagination"
   },
   {
    "name": "ui-pagination__range",
    "component": "Pagination"
   },
   {
    "name": "ui-pagination__summary",
    "component": "Pagination"
   },
   {
    "name": "ui-popover",
    "component": "Popover"
   },
   {
    "name": "ui-popover--end",
    "component": "Popover"
   },
   {
    "name": "ui-popover--top",
    "component": "Popover"
   },
   {
    "name": "ui-popover-anchor",
    "component": "Popover"
   },
   {
    "name": "ui-popover__body",
    "component": "Popover"
   },
   {
    "name": "ui-popover__foot",
    "component": "Popover"
   },
   {
    "name": "ui-popover__title",
    "component": "Popover"
   },
   {
    "name": "ui-progress",
    "component": "Progress"
   },
   {
    "name": "ui-progress--danger",
    "component": "Progress"
   },
   {
    "name": "ui-progress--sm",
    "component": "Progress"
   },
   {
    "name": "ui-progress--success",
    "component": "Progress"
   },
   {
    "name": "ui-progress--warning",
    "component": "Progress"
   },
   {
    "name": "ui-progress-field",
    "component": "Progress"
   },
   {
    "name": "ui-progress-field__head",
    "component": "Progress"
   },
   {
    "name": "ui-progress-field__label",
    "component": "Progress"
   },
   {
    "name": "ui-progress-field__value",
    "component": "Progress"
   },
   {
    "name": "ui-progress-steps",
    "component": "Progress"
   },
   {
    "name": "ui-progress-steps__step",
    "component": "Progress"
   },
   {
    "name": "ui-progress-track",
    "component": "Progress"
   },
   {
    "name": "ui-progress__bar",
    "component": "Progress"
   },
   {
    "name": "ui-progress__mark",
    "component": "Progress"
   },
   {
    "name": "ui-progress__mark-label",
    "component": "Progress"
   },
   {
    "name": "ui-prose",
    "component": "Markdown"
   },
   {
    "name": "ui-prose--nested",
    "component": "Markdown"
   },
   {
    "name": "ui-prose--raw",
    "component": "Markdown"
   },
   {
    "name": "ui-prose--sm",
    "component": "Markdown"
   },
   {
    "name": "ui-prose__anchor",
    "component": "Markdown"
   },
   {
    "name": "ui-prose__scroll",
    "component": "Markdown"
   },
   {
    "name": "ui-radio",
    "component": "Checkbox"
   },
   {
    "name": "ui-radio__dot",
    "component": "Checkbox"
   },
   {
    "name": "ui-reveal",
    "component": "Skeleton"
   },
   {
    "name": "ui-row-list",
    "component": "RowList"
   },
   {
    "name": "ui-row-list__cell",
    "component": "RowList"
   },
   {
    "name": "ui-row-list__cell--accent",
    "component": "RowList"
   },
   {
    "name": "ui-row-list__cell--end",
    "component": "RowList"
   },
   {
    "name": "ui-row-list__cell--strong",
    "component": "RowList"
   },
   {
    "name": "ui-row-list__head",
    "component": "RowList"
   },
   {
    "name": "ui-row-list__kind",
    "component": "RowList"
   },
   {
    "name": "ui-row-list__mark",
    "component": "RowList"
   },
   {
    "name": "ui-row-list__more",
    "component": "RowList"
   },
   {
    "name": "ui-row-list__row",
    "component": "RowList"
   },
   {
    "name": "ui-row-list__rows",
    "component": "RowList"
   },
   {
    "name": "ui-row-list__title",
    "component": "RowList"
   },
   {
    "name": "ui-scroll-area",
    "component": "ScrollArea"
   },
   {
    "name": "ui-scroll-area--horizontal",
    "component": "ScrollArea"
   },
   {
    "name": "ui-section",
    "component": "Section"
   },
   {
    "name": "ui-section--divided",
    "component": "Section"
   },
   {
    "name": "ui-section-summary",
    "component": "SectionSummary"
   },
   {
    "name": "ui-section-summary__count",
    "component": "SectionSummary"
   },
   {
    "name": "ui-section-summary__item",
    "component": "SectionSummary"
   },
   {
    "name": "ui-section-summary__item--danger",
    "component": "SectionSummary"
   },
   {
    "name": "ui-section-summary__item--info",
    "component": "SectionSummary"
   },
   {
    "name": "ui-section-summary__item--success",
    "component": "SectionSummary"
   },
   {
    "name": "ui-section-summary__item--warning",
    "component": "SectionSummary"
   },
   {
    "name": "ui-section-summary__label",
    "component": "SectionSummary"
   },
   {
    "name": "ui-section-summary__list",
    "component": "SectionSummary"
   },
   {
    "name": "ui-section__actions",
    "component": "Section"
   },
   {
    "name": "ui-section__count",
    "component": "Section"
   },
   {
    "name": "ui-section__desc",
    "component": "Section"
   },
   {
    "name": "ui-section__eyebrow",
    "component": "Section"
   },
   {
    "name": "ui-section__header",
    "component": "Section"
   },
   {
    "name": "ui-section__heading",
    "component": "Section"
   },
   {
    "name": "ui-section__none",
    "component": "Section"
   },
   {
    "name": "ui-section__title",
    "component": "Section"
   },
   {
    "name": "ui-section__titleline",
    "component": "Section"
   },
   {
    "name": "ui-segmented",
    "component": "SegmentedControl"
   },
   {
    "name": "ui-segmented--block",
    "component": "SegmentedControl"
   },
   {
    "name": "ui-segmented--on-sunken",
    "component": "SegmentedControl"
   },
   {
    "name": "ui-segmented--sm",
    "component": "SegmentedControl"
   },
   {
    "name": "ui-segmented__input",
    "component": "SegmentedControl"
   },
   {
    "name": "ui-segmented__item",
    "component": "SegmentedControl"
   },
   {
    "name": "ui-segmented__item--icon",
    "component": "SegmentedControl"
   },
   {
    "name": "ui-segmented__thumb",
    "component": "SegmentedControl"
   },
   {
    "name": "ui-select-wrap",
    "component": "Select"
   },
   {
    "name": "ui-selectable-card",
    "component": "SelectableCard"
   },
   {
    "name": "ui-selectable-card-group",
    "component": "SelectableCard"
   },
   {
    "name": "ui-selectable-card__body",
    "component": "SelectableCard"
   },
   {
    "name": "ui-selectable-card__desc",
    "component": "SelectableCard"
   },
   {
    "name": "ui-selectable-card__head",
    "component": "SelectableCard"
   },
   {
    "name": "ui-selectable-card__input",
    "component": "SelectableCard"
   },
   {
    "name": "ui-selectable-card__list",
    "component": "SelectableCard"
   },
   {
    "name": "ui-selectable-card__mark",
    "component": "SelectableCard"
   },
   {
    "name": "ui-selectable-card__price",
    "component": "SelectableCard"
   },
   {
    "name": "ui-sidebar",
    "component": "SidebarNav"
   },
   {
    "name": "ui-sidebar__brand",
    "component": "SidebarNav"
   },
   {
    "name": "ui-sidebar__chevron",
    "component": "SidebarNav"
   },
   {
    "name": "ui-sidebar__count",
    "component": "SidebarNav"
   },
   {
    "name": "ui-sidebar__count--danger",
    "component": "SidebarNav"
   },
   {
    "name": "ui-sidebar__group",
    "component": "SidebarNav"
   },
   {
    "name": "ui-sidebar__group-title",
    "component": "SidebarNav"
   },
   {
    "name": "ui-sidebar__item",
    "component": "SidebarNav"
   },
   {
    "name": "ui-sidebar__label",
    "component": "SidebarNav"
   },
   {
    "name": "ui-sidebar__list",
    "component": "SidebarNav"
   },
   {
    "name": "ui-sidebar__logo",
    "component": "SidebarNav"
   },
   {
    "name": "ui-sidebar__sub",
    "component": "SidebarNav"
   },
   {
    "name": "ui-sidebar__sublink",
    "component": "SidebarNav"
   },
   {
    "name": "ui-skeleton",
    "component": "Skeleton"
   },
   {
    "name": "ui-skeleton--block",
    "component": "Skeleton"
   },
   {
    "name": "ui-skeleton--circle",
    "component": "Skeleton"
   },
   {
    "name": "ui-skeleton--text",
    "component": "Skeleton"
   },
   {
    "name": "ui-skeleton--title",
    "component": "Skeleton"
   },
   {
    "name": "ui-slider",
    "component": "Slider"
   },
   {
    "name": "ui-slider__head",
    "component": "Slider"
   },
   {
    "name": "ui-slider__input",
    "component": "Slider"
   },
   {
    "name": "ui-slider__label",
    "component": "Slider"
   },
   {
    "name": "ui-slider__scale",
    "component": "Slider"
   },
   {
    "name": "ui-slider__value",
    "component": "Slider"
   },
   {
    "name": "ui-spinner",
    "component": "Spinner"
   },
   {
    "name": "ui-spinner--accent",
    "component": "Spinner"
   },
   {
    "name": "ui-spinner--lg",
    "component": "Spinner"
   },
   {
    "name": "ui-spinner--md",
    "component": "Spinner"
   },
   {
    "name": "ui-spinner--xl",
    "component": "Spinner"
   },
   {
    "name": "ui-stack",
    "component": "Stack"
   },
   {
    "name": "ui-stack--12",
    "component": "Stack"
   },
   {
    "name": "ui-stack--16",
    "component": "Stack"
   },
   {
    "name": "ui-stack--2",
    "component": "Stack"
   },
   {
    "name": "ui-stack--24",
    "component": "Stack"
   },
   {
    "name": "ui-stack--32",
    "component": "Stack"
   },
   {
    "name": "ui-stack--4",
    "component": "Stack"
   },
   {
    "name": "ui-stack--8",
    "component": "Stack"
   },
   {
    "name": "ui-stack--block",
    "component": "Stack"
   },
   {
    "name": "ui-stack--center",
    "component": "Stack"
   },
   {
    "name": "ui-stack--end",
    "component": "Stack"
   },
   {
    "name": "ui-stack--group",
    "component": "Stack"
   },
   {
    "name": "ui-stack--item",
    "component": "Stack"
   },
   {
    "name": "ui-stack--section",
    "component": "Stack"
   },
   {
    "name": "ui-stack--start",
    "component": "Stack"
   },
   {
    "name": "ui-stack--stretch",
    "component": "Stack"
   },
   {
    "name": "ui-stack--tight",
    "component": "Stack"
   },
   {
    "name": "ui-stat",
    "component": "Stat"
   },
   {
    "name": "ui-stat--interactive",
    "component": "Stat"
   },
   {
    "name": "ui-stat-group",
    "component": "Stat"
   },
   {
    "name": "ui-stat-group--joined",
    "component": "Stat"
   },
   {
    "name": "ui-stat__delta",
    "component": "Stat"
   },
   {
    "name": "ui-stat__delta--danger",
    "component": "Stat"
   },
   {
    "name": "ui-stat__delta--success",
    "component": "Stat"
   },
   {
    "name": "ui-stat__digit",
    "component": "Stat"
   },
   {
    "name": "ui-stat__label",
    "component": "Stat"
   },
   {
    "name": "ui-stat__number",
    "component": "Stat"
   },
   {
    "name": "ui-stat__spark",
    "component": "Stat"
   },
   {
    "name": "ui-stat__unit",
    "component": "Stat"
   },
   {
    "name": "ui-stat__value",
    "component": "Stat"
   },
   {
    "name": "ui-stat__vs",
    "component": "Stat"
   },
   {
    "name": "ui-status",
    "component": "StatusDot"
   },
   {
    "name": "ui-status--sm",
    "component": "StatusDot"
   },
   {
    "name": "ui-status-bar",
    "component": "StatusBar"
   },
   {
    "name": "ui-status-bar--lg",
    "component": "StatusBar"
   },
   {
    "name": "ui-status-bar-field",
    "component": "StatusBar"
   },
   {
    "name": "ui-status-bar-field__value",
    "component": "StatusBar"
   },
   {
    "name": "ui-status-bar__key",
    "component": "StatusBar"
   },
   {
    "name": "ui-status-bar__key--danger",
    "component": "StatusBar"
   },
   {
    "name": "ui-status-bar__key--info",
    "component": "StatusBar"
   },
   {
    "name": "ui-status-bar__key--later",
    "component": "StatusBar"
   },
   {
    "name": "ui-status-bar__key--success",
    "component": "StatusBar"
   },
   {
    "name": "ui-status-bar__key--warning",
    "component": "StatusBar"
   },
   {
    "name": "ui-status-bar__legend",
    "component": "StatusBar"
   },
   {
    "name": "ui-status-bar__n",
    "component": "StatusBar"
   },
   {
    "name": "ui-status-bar__seg",
    "component": "StatusBar"
   },
   {
    "name": "ui-status-bar__seg--danger",
    "component": "StatusBar"
   },
   {
    "name": "ui-status-bar__seg--info",
    "component": "StatusBar"
   },
   {
    "name": "ui-status-bar__seg--later",
    "component": "StatusBar"
   },
   {
    "name": "ui-status-bar__seg--success",
    "component": "StatusBar"
   },
   {
    "name": "ui-status-bar__seg--warning",
    "component": "StatusBar"
   },
   {
    "name": "ui-status-dot",
    "component": "StatusDot"
   },
   {
    "name": "ui-status-dot--danger",
    "component": "StatusDot"
   },
   {
    "name": "ui-status-dot--hollow",
    "component": "StatusDot"
   },
   {
    "name": "ui-status-dot--info",
    "component": "StatusDot"
   },
   {
    "name": "ui-status-dot--key",
    "component": "StatusDot"
   },
   {
    "name": "ui-status-dot--lg",
    "component": "StatusDot"
   },
   {
    "name": "ui-status-dot--live",
    "component": "StatusDot"
   },
   {
    "name": "ui-status-dot--neutral",
    "component": "StatusDot"
   },
   {
    "name": "ui-status-dot--sm",
    "component": "StatusDot"
   },
   {
    "name": "ui-status-dot--success",
    "component": "StatusDot"
   },
   {
    "name": "ui-status-dot--warning",
    "component": "StatusDot"
   },
   {
    "name": "ui-stepper",
    "component": "Stepper"
   },
   {
    "name": "ui-stepper--vertical",
    "component": "Stepper"
   },
   {
    "name": "ui-stepper__body",
    "component": "Stepper"
   },
   {
    "name": "ui-stepper__check",
    "component": "Stepper"
   },
   {
    "name": "ui-stepper__desc",
    "component": "Stepper"
   },
   {
    "name": "ui-stepper__marker",
    "component": "Stepper"
   },
   {
    "name": "ui-stepper__num",
    "component": "Stepper"
   },
   {
    "name": "ui-stepper__status",
    "component": "Stepper"
   },
   {
    "name": "ui-stepper__step",
    "component": "Stepper"
   },
   {
    "name": "ui-stepper__title",
    "component": "Stepper"
   },
   {
    "name": "ui-switch",
    "component": "Switch"
   },
   {
    "name": "ui-switch__track",
    "component": "Switch"
   },
   {
    "name": "ui-table",
    "component": "Table"
   },
   {
    "name": "ui-table--comfortable",
    "component": "Table"
   },
   {
    "name": "ui-table--compact",
    "component": "Table"
   },
   {
    "name": "ui-table--fixed",
    "component": "Table"
   },
   {
    "name": "ui-table--single",
    "component": "Table"
   },
   {
    "name": "ui-table--stack",
    "component": "Table"
   },
   {
    "name": "ui-table-wrap",
    "component": "Table"
   },
   {
    "name": "ui-table-wrap--scroll",
    "component": "Table"
   },
   {
    "name": "ui-table-wrap--stack",
    "component": "Table"
   },
   {
    "name": "ui-table__danger",
    "component": "Table"
   },
   {
    "name": "ui-table__expand",
    "component": "Table"
   },
   {
    "name": "ui-table__group-name",
    "component": "Table"
   },
   {
    "name": "ui-table__muted",
    "component": "Table"
   },
   {
    "name": "ui-table__nowrap",
    "component": "Table"
   },
   {
    "name": "ui-table__num",
    "component": "Table"
   },
   {
    "name": "ui-table__primary",
    "component": "Table"
   },
   {
    "name": "ui-table__row--interactive",
    "component": "Table"
   },
   {
    "name": "ui-table__sort",
    "component": "Table"
   },
   {
    "name": "ui-table__sort-down",
    "component": "Table"
   },
   {
    "name": "ui-table__sort-up",
    "component": "Table"
   },
   {
    "name": "ui-table__sub",
    "component": "Table"
   },
   {
    "name": "ui-table__truncate",
    "component": "Table"
   },
   {
    "name": "ui-tabs__indicator",
    "component": "Tabs"
   },
   {
    "name": "ui-tabs__list",
    "component": "Tabs"
   },
   {
    "name": "ui-tabs__panel",
    "component": "Tabs"
   },
   {
    "name": "ui-tabs__tab",
    "component": "Tabs"
   },
   {
    "name": "ui-tag",
    "component": "Tag"
   },
   {
    "name": "ui-tag--filter",
    "component": "Tag"
   },
   {
    "name": "ui-tag-group",
    "component": "Tag"
   },
   {
    "name": "ui-tag__n",
    "component": "Tag"
   },
   {
    "name": "ui-tag__remove",
    "component": "Tag"
   },
   {
    "name": "ui-tag__text",
    "component": "Tag"
   },
   {
    "name": "ui-text",
    "component": "Text"
   },
   {
    "name": "ui-text--caption",
    "component": "Text"
   },
   {
    "name": "ui-text--clamp-2",
    "component": "Text"
   },
   {
    "name": "ui-text--clamp-3",
    "component": "Text"
   },
   {
    "name": "ui-text--danger",
    "component": "Text"
   },
   {
    "name": "ui-text--lg",
    "component": "Text"
   },
   {
    "name": "ui-text--medium",
    "component": "Text"
   },
   {
    "name": "ui-text--meta",
    "component": "Text"
   },
   {
    "name": "ui-text--muted",
    "component": "Text"
   },
   {
    "name": "ui-text--prose",
    "component": "Text"
   },
   {
    "name": "ui-text--sm",
    "component": "Text"
   },
   {
    "name": "ui-text--strong",
    "component": "Text"
   },
   {
    "name": "ui-text--subtle",
    "component": "Text"
   },
   {
    "name": "ui-text--success",
    "component": "Text"
   },
   {
    "name": "ui-text--tabular",
    "component": "Text"
   },
   {
    "name": "ui-text--truncate",
    "component": "Text"
   },
   {
    "name": "ui-time-input__list",
    "component": "TimeInput"
   },
   {
    "name": "ui-time-input__open",
    "component": "TimeInput"
   },
   {
    "name": "ui-time-input__option",
    "component": "TimeInput"
   },
   {
    "name": "ui-timeline",
    "component": "Timeline"
   },
   {
    "name": "ui-timeline__body",
    "component": "Timeline"
   },
   {
    "name": "ui-timeline__desc",
    "component": "Timeline"
   },
   {
    "name": "ui-timeline__dot",
    "component": "Timeline"
   },
   {
    "name": "ui-timeline__item",
    "component": "Timeline"
   },
   {
    "name": "ui-timeline__item--danger",
    "component": "Timeline"
   },
   {
    "name": "ui-timeline__item--info",
    "component": "Timeline"
   },
   {
    "name": "ui-timeline__item--success",
    "component": "Timeline"
   },
   {
    "name": "ui-timeline__item--warning",
    "component": "Timeline"
   },
   {
    "name": "ui-timeline__time",
    "component": "Timeline"
   },
   {
    "name": "ui-timeline__title",
    "component": "Timeline"
   },
   {
    "name": "ui-timeline__who",
    "component": "Timeline"
   },
   {
    "name": "ui-timer",
    "component": "Timer"
   },
   {
    "name": "ui-timer-resend",
    "component": "Timer"
   },
   {
    "name": "ui-timer-resend__count",
    "component": "Timer"
   },
   {
    "name": "ui-timer__actions",
    "component": "Timer"
   },
   {
    "name": "ui-timer__display",
    "component": "Timer"
   },
   {
    "name": "ui-timestamp",
    "component": "Timestamp"
   },
   {
    "name": "ui-timestamp--body",
    "component": "Timestamp"
   },
   {
    "name": "ui-toast",
    "component": "Toast"
   },
   {
    "name": "ui-toast--danger",
    "component": "Toast"
   },
   {
    "name": "ui-toast--info",
    "component": "Toast"
   },
   {
    "name": "ui-toast--success",
    "component": "Toast"
   },
   {
    "name": "ui-toast--warning",
    "component": "Toast"
   },
   {
    "name": "ui-toast__action",
    "component": "Toast"
   },
   {
    "name": "ui-toast__body",
    "component": "Toast"
   },
   {
    "name": "ui-toast__close",
    "component": "Toast"
   },
   {
    "name": "ui-toast__text",
    "component": "Toast"
   },
   {
    "name": "ui-toast__title",
    "component": "Toast"
   },
   {
    "name": "ui-toc",
    "component": "TableOfContents"
   },
   {
    "name": "ui-toc--sticky",
    "component": "TableOfContents"
   },
   {
    "name": "ui-toc__link",
    "component": "TableOfContents"
   },
   {
    "name": "ui-toc__list",
    "component": "TableOfContents"
   },
   {
    "name": "ui-toc__title",
    "component": "TableOfContents"
   },
   {
    "name": "ui-toc__toggle",
    "component": "TableOfContents"
   },
   {
    "name": "ui-toc__toggle-current",
    "component": "TableOfContents"
   },
   {
    "name": "ui-toc__toggle-label",
    "component": "TableOfContents"
   },
   {
    "name": "ui-toggle-button",
    "component": "ToggleButton"
   },
   {
    "name": "ui-toggle-button--icon",
    "component": "ToggleButton"
   },
   {
    "name": "ui-toggle-button--outline",
    "component": "ToggleButton"
   },
   {
    "name": "ui-toggle-button--sm",
    "component": "ToggleButton"
   },
   {
    "name": "ui-toggle-group",
    "component": "ToggleGroup"
   },
   {
    "name": "ui-toggle-group--outline",
    "component": "ToggleGroup"
   },
   {
    "name": "ui-toolbar",
    "component": "Toolbar"
   },
   {
    "name": "ui-toolbar__group",
    "component": "Toolbar"
   },
   {
    "name": "ui-toolbar__items",
    "component": "Toolbar"
   },
   {
    "name": "ui-toolbar__more",
    "component": "Toolbar"
   },
   {
    "name": "ui-toolbar__sep",
    "component": "Toolbar"
   },
   {
    "name": "ui-toolbar__spacer",
    "component": "Toolbar"
   },
   {
    "name": "ui-tooltip",
    "component": "Tooltip"
   },
   {
    "name": "ui-tooltip--bottom",
    "component": "Tooltip"
   },
   {
    "name": "ui-tooltip--end",
    "component": "Tooltip"
   },
   {
    "name": "ui-tooltip--start",
    "component": "Tooltip"
   },
   {
    "name": "ui-tooltip-anchor",
    "component": "Tooltip"
   },
   {
    "name": "ui-top-nav",
    "component": "TopNav"
   },
   {
    "name": "ui-top-nav__actions",
    "component": "TopNav"
   },
   {
    "name": "ui-top-nav__avatar",
    "component": "TopNav"
   },
   {
    "name": "ui-top-nav__brand",
    "component": "TopNav"
   },
   {
    "name": "ui-top-nav__inner",
    "component": "TopNav"
   },
   {
    "name": "ui-top-nav__link",
    "component": "TopNav"
   },
   {
    "name": "ui-top-nav__links",
    "component": "TopNav"
   },
   {
    "name": "ui-tree",
    "component": "TreeList"
   },
   {
    "name": "ui-tree__caret",
    "component": "TreeList"
   },
   {
    "name": "ui-tree__file",
    "component": "TreeList"
   },
   {
    "name": "ui-tree__folder",
    "component": "TreeList"
   },
   {
    "name": "ui-tree__label",
    "component": "TreeList"
   },
   {
    "name": "ui-tree__row",
    "component": "TreeList"
   },
   {
    "name": "ui-upload",
    "component": "FileUpload"
   },
   {
    "name": "ui-upload__drop",
    "component": "FileUpload"
   },
   {
    "name": "ui-upload__error",
    "component": "FileUpload"
   },
   {
    "name": "ui-upload__hint",
    "component": "FileUpload"
   },
   {
    "name": "ui-upload__icon",
    "component": "FileUpload"
   },
   {
    "name": "ui-upload__info",
    "component": "FileUpload"
   },
   {
    "name": "ui-upload__input",
    "component": "FileUpload"
   },
   {
    "name": "ui-upload__item",
    "component": "FileUpload"
   },
   {
    "name": "ui-upload__list",
    "component": "FileUpload"
   },
   {
    "name": "ui-upload__name",
    "component": "FileUpload"
   },
   {
    "name": "ui-upload__size",
    "component": "FileUpload"
   },
   {
    "name": "ui-upload__title",
    "component": "FileUpload"
   }
  ]
 },
 "guides": {
  "using": {
   "title": "Armatura로 뼈대 세우기 — 참조 복사 안내",
   "intro": [
    {
     "t": "p",
     "text": "다른 프로젝트나 아티팩트에서 「Armatura 기반으로 디자인 뼈대를 세워 줘」라는 요청을 받은 에이전트가 이 문서를 따른다. Armatura는 설치해서 업데이트를 받는 패키지가 아니라, **읽고 필요한 만큼 복사해 가는 원본**이다. 복사해 간 파일은 그 프로젝트의 것이 된다."
    },
    {
     "t": "ul",
     "items": [
      {
       "blocks": [
        {
         "t": "p",
         "text": "원본: https://github.com/yjun1806/armatura (공개) · 로컬 `~/Documents/projects/armatura`"
        }
       ]
      },
      {
       "blocks": [
        {
         "t": "p",
         "text": "둘러보기: 문서 사이트 https://yjun1806.github.io/armatura/examples/sample-site/system/ (컴포넌트·템플릿을 눌러 볼 수 있다)"
        }
       ]
      },
      {
       "blocks": [
        {
         "t": "p",
         "text": "브라우저 하한: Chrome 105·Safari 16·Firefox 121 이상. CSS가 `:has()`·`@container`를 쓰고, JS는 그에 맞춰 ES2022 문법이다. 복사해 가는 프로젝트가 더 낮은 브라우저를 지원해야 하면 그 프로젝트에서 따로 바꾼다."
        }
       ]
      }
     ]
    }
   ],
   "sections": [
    {
     "title": "AI 도구에 붙여 넣기",
     "id": "u-paste",
     "blocks": [
      {
       "t": "p",
       "text": "Claude Code·Codex 같은 AI 도구에 아래 안내문을 그대로 붙여 넣으면, 그 도구가 Armatura를 가져와 규칙을 읽고 견본에서 화면을 시작한 뒤 검사까지 돌린다. 원본 폴더가 `~/Documents/projects/armatura`가 아니면 안내문의 경로를 바꿔 붙인다."
      },
      {
       "t": "code",
       "lang": "",
       "text": "이 프로젝트의 화면을 Armatura 디자인 시스템으로 만든다.\n1. Armatura 원본을 가져온다. ~/Documents/projects/armatura 가 있으면 그 폴더에서 git pull, 없으면 git clone https://github.com/yjun1806/armatura.git ~/Documents/projects/armatura\n2. 원본의 USING.md 를 읽고 그 절차를 따른다. 화면을 만들기 전에 원본의 README.md 를 끝까지 읽는다.\n3. 원본의 dist/AGENTS.armatura.md 를 이 프로젝트 루트에 복사한다. 이 프로젝트의 AGENTS.md(없으면 CLAUDE.md)에 「화면 규칙은 AGENTS.armatura.md 를 따른다」 한 줄을 더한다.\n4. 새 화면은 원본 components/Template*/ 가운데 가장 가까운 견본의 preview.html 을 복사해 시작한다.\n5. 화면을 다 짜면 python3 ~/Documents/projects/armatura/scripts/check_spacing.py --root <이 프로젝트의 화면 코드 폴더> --verbose 를 돌리고 나온 경고를 고친다.\n6. 밝음·어두움 두 테마와 390px 폭에서 화면을 한 번씩 열어 본다.",
       "label": "AI 도구에 붙여 넣을 안내문"
      },
      {
       "t": "p",
       "text": "`dist/AGENTS.armatura.md`는 이 문서와 `README.md`의 핵심 규칙을 한 파일로 줄인 규칙 요약 파일이다. 이 문서의 절과 `README.md` 「간격」「상태 색」 절은 그대로 옮긴다. `README.md`의 「글자」와 원칙 절은 항목마다 첫 문장(짧거나 예외를 말하면 둘째 문장까지)만 옮긴다. 제품 루트에 놓이는 파일이라, 원본 경로는 `<Armatura 원본>/README.md`처럼 앞에 원본 표시를 붙인다. `python3 scripts/build_rules.py`가 만들고 `python3 scripts/build_dist.py`도 함께 만든다. 원천을 고친 뒤 다시 만들지 않으면 `python3 scripts/test_build_dist.py`가 실패한다."
      }
     ],
     "role": "paste"
    },
    {
     "title": "먼저 읽을 것",
     "id": "u-1",
     "blocks": [
      {
       "t": "ol",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "`README.md` — 규칙 전부(뼈대와 살, 문구, 색·상태, 글자, 간격, 움직임, 접근성, 아이콘, 컴포넌트 목록). 화면을 만들기 전에 끝까지 읽는다."
          }
         ],
         "num": 1
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "쓸 컴포넌트마다 `components/<이름>/README.md`(언제 쓰나·마크업·행동·움직임·하지 말 것)와 `preview.html`(그대로 옮겨 쓸 수 있는 마크업 예시)."
          }
         ],
         "num": 2
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "화면 견본 `components/Template*/` — 목록→상세, 설정, 폼, 로그인, 오류, 첫 사용 빈 화면. 새 화면은 템플릿 쪽(`examples/sample-site/system/templates.html`, 분류 탭과 큰 썸네일)에서 가장 가까운 견본을 골라 그 `preview.html`을 복사해 시작한다. 문서 사이트는 `examples/sample-site/index.html`(개요로 넘긴다)에서 시작하고, 부품을 붙인 사이트들은 위 막대 「샘플」(`examples/sample-site/system/samples.html`)에 있다."
          }
         ],
         "num": 3
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "`patterns.md`(갱신되는 목록 같은 반복 문제의 해법)와 `copy.md`(표준 문구)."
          }
         ],
         "num": 4
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "`docs/layout.md` — 배치 구조. 화면의 큰 칸은 영역 틀(`Frame`)과 폭 선(`Lines`)으로 짜고, 조립 예시 아홉 개(`examples/layouts/`) 가운데 가장 가까운 것을 복사해 시작한다. 「새 배치를 만드는 법」이 순서를 적는다."
          }
         ],
         "num": 5
        }
       ]
      }
     ],
     "role": ""
    },
    {
     "title": "절차",
     "id": "u-2",
     "blocks": [
      {
       "t": "h",
       "level": 3,
       "text": "1. 브랜드를 정한다",
       "id": "u-2-1"
      },
      {
       "t": "p",
       "text": "대표색이 있으면 원본을 임시로 복제한 곳에서 색 열 단계를 만든다. 원본 저장소의 `tokens.json`은 고치지 않는다."
      },
      {
       "t": "code",
       "lang": "bash",
       "text": "git clone https://github.com/yjun1806/armatura.git /tmp/armatura && cd /tmp/armatura\npython3 scripts/brand.py \"#e8590c\"      # brand-50~900 생성 + 두 테마 대비 검사(실패면 종료 코드 1)\npython3 scripts/build_bundle.py"
      },
      {
       "t": "p",
       "text": "대표색이 없으면 기본 스타일(검정 주 단추·체리 캔디 키 컬러)을 그대로 쓴다. 글꼴을 바꾸려면 `tokens.json`의 `type.families` 세 줄만 바꾸고 `python3 scripts/build_tokens.py`."
      },
      {
       "t": "h",
       "level": 3,
       "text": "2. 필요한 만큼 고른다",
       "id": "u-2-2"
      },
      {
       "t": "p",
       "text": "`dist/components.json`에 컴포넌트마다 필요한 CSS·JS·아이콘이 적혀 있다. 미리보기에서 `<!-- pv-demo -->`로 감싼 시연용 조작부(OverflowList의 너비 막대 등)는 의존에 넣지 않는다. 다른 부품 안에서만 꾸미는 규칙(`.ui-chat__actions .ui-btn`, `body.ui-root:has(> .ui-page, > .ui-page-shell)`)도 의존으로 세지 않는다. 쪽 틀(`ui-page`)을 쓰는 화면이면 `Page`를 함께 고른다."
      },
      {
       "t": "code",
       "lang": "bash",
       "text": "python3 scripts/build_dist.py --pick AppShell,DataTable,Dialog,FormLayout -o /tmp/armatura-kit"
      },
      {
       "t": "p",
       "text": "고른 컴포넌트와 그 의존만 담은 `armatura.css`·`armatura.js`·`USED.md`가 나온다. 전부 필요하면 `python3 scripts/build_dist.py` 뒤 `dist/armatura.css`·`dist/armatura.js`를 쓴다."
      },
      {
       "t": "p",
       "text": "**공개 주소에서 받기:** 원본을 복제하지 않고 전부를 쓸 때는 공개된 합본 두 파일을 받는다. npm 꾸러미는 내지 않는다. 아래 명령은 지금 `main`의 커밋을 `SHA`에 담고, 그 커밋의 두 파일을 raw 주소로 받는다. 다른 커밋에 고정하려면 `SHA=` 뒤에 그 커밋을 직접 넣는다."
      },
      {
       "t": "code",
       "lang": "bash",
       "text": "SHA=$(git ls-remote https://github.com/yjun1806/armatura.git main | cut -f1)\nmkdir -p vendor/armatura && cd vendor/armatura\ncurl -fsSLO \"https://raw.githubusercontent.com/yjun1806/armatura/$SHA/dist/armatura.css\"\ncurl -fsSLO \"https://raw.githubusercontent.com/yjun1806/armatura/$SHA/dist/armatura.js\"\necho \"$SHA\"   # 두 파일 첫 줄에 적을 커밋"
      },
      {
       "t": "ol",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "받은 두 파일을 제품 저장소에 넣는다."
          }
         ],
         "num": 1
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "두 파일 첫 줄에 `echo`가 찍은 커밋을 적는다(`/* Armatura @<git sha> */`)."
          }
         ],
         "num": 2
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "제품 쪽 `<link>`·`<script>`는 넣은 파일을 부른다. 공개 주소를 화면에서 바로 부르지 않는다 — `main`이 바뀌면 제품 화면이 예고 없이 바뀐다."
          }
         ],
         "num": 3
        }
       ]
      },
      {
       "t": "p",
       "text": "GitHub Pages도 `main`의 두 파일을 아래 주소로 내보낸다. 다만 Pages는 병합 뒤 몇 분 늦게 다시 내보내므로, 받은 파일이 어느 커밋인지 정확히 적을 수 없다. 커밋을 정확히 고정하려면 위 raw 주소로 받는다."
      },
      {
       "t": "code",
       "lang": "text",
       "text": "https://yjun1806.github.io/armatura/dist/armatura.css\nhttps://yjun1806.github.io/armatura/dist/armatura.js"
      },
      {
       "t": "p",
       "text": "견본 테마는 `dist/` 밖, 저장소 맨 위 `themes/`에 있다. 아래 주소의 `<id>`에 테마 이름(`ink`·`forest`·`plum`)을 넣는다. 첫 줄이 raw 주소, 둘째 줄이 Pages 주소다."
      },
      {
       "t": "code",
       "lang": "text",
       "text": "https://raw.githubusercontent.com/yjun1806/armatura/$SHA/themes/<id>.css\nhttps://yjun1806.github.io/armatura/themes/<id>.css"
      },
      {
       "t": "p",
       "text": "고른 컴포넌트만 담은 묶음(`--pick`)은 공개 주소에 없다. 원본을 복제해 위 `build_dist.py --pick` 명령으로 만든다."
      },
      {
       "t": "h",
       "level": 3,
       "text": "3. 프로젝트에 넣는다",
       "id": "u-2-3"
      },
      {
       "t": "table",
       "head": [
        "프로젝트",
        "넣는 법"
       ],
       "rows": [
        [
         "정적 HTML·서버 템플릿",
         "`armatura.css`·`armatura.js`를 `vendor/armatura/`에 두고 불러온다. 마크업은 `preview.html`에서 옮긴다."
        ],
        [
         "React·Vue·Svelte",
         "CSS는 그대로 불러오고, 컴포넌트는 그 프레임워크로 다시 짜되 **클래스 이름·속성(`aria-*`, `data-*`)은 미리보기 마크업 그대로** 쓴다. 열고 닫기·포커스 같은 행동은 `armatura.js`를 쓰거나, 그 프레임워크의 접근성 라이브러리(Radix 등)로 대신한다. 아이콘은 `@phosphor-icons/react`·`@phosphor-icons/vue`(이름이 같다)."
        ],
        [
         "claude.ai 아티팩트",
         "아래 「아티팩트에서」."
        ]
       ]
      },
      {
       "t": "p",
       "text": "공통 규칙:"
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "바깥 요소(대개 `body`)에 `class=\"ui-root\"`, 제품 CSS 맨 앞에 `@layer armatura, product;`. 제품 스타일은 `@layer product { … }` 안에 쓴다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "부품 CSS와 `tokens.css`를 같은 판으로 복사한다. 부품 CSS는 그 판의 `tokens.css`가 선언하는 역할 토큰(`--gap-block`·`--row-h` 등)을 읽고 폴백 값을 적지 않는다. 한쪽만 새 판으로 바꾸면 없는 변수를 읽은 간격이 0이 된다. `armatura.css`는 둘을 이미 한 파일에 담았다. 판 번호는 `tokens.json`의 `version`이다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "복사해 온 `armatura.css`·`armatura.js`는 고치지 않는다. 바꿀 것은 제품 층에서 덮어쓴다. 파일 첫 줄에 원본 커밋을 적어 둔다(`/* Armatura @<git sha> */`)."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "견본 테마(`themes/<id>.css`)는 `armatura.css` 뒤에 불러온다. 합본의 토큰이 층 밖 맨 위에 있어 앞에 둔 테마는 진다. `tokens.css`·`bundle.css`를 따로 쓰면 그 사이에 둔다(`themes/README.md` 「쓰는 법」)."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "제품에만 있는 컴포넌트는 `ui-` 대신 제품 접두(`app-`)를 쓰고, 값은 Armatura 토큰(`var(--surface)` 등)에서만 가져온다. 새 색·px를 만들지 않는다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "아이콘은 Phosphor 한 벌. 손으로 그리지 않는다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "글꼴은 링크 두 개로 불러온다. 본문·제목은 Pretendard(쓰는 글자만 받는 분할판), 코드는 IBM Plex Mono: `https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css` 와 `https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap` Pretendard는 jsDelivr의 npm 경로(`/npm/pretendard@1.3.9/…`)로 부른다. claude.ai 아티팩트의 CSP(불러올 수 있는 주소 목록)가 이 경로를 허용하고, GitHub 경로(`/gh/…`)는 막는다. 저장소의 샘플·미리보기도 모두 이 주소를 쓴다."
          }
         ]
        }
       ]
      },
      {
       "t": "h",
       "level": 3,
       "text": "4. 밀도와 폭을 고른다",
       "id": "u-2-4"
      },
      {
       "t": "p",
       "text": "사이트 하나에 밀도 하나다. 사이트 성격으로 단계를 고른다. 값은 README 「밀도」와 문서 사이트의 「간격과 밀도」 쪽(`foundations-space.html`)에 있다."
      },
      {
       "t": "table",
       "head": [
        "사이트 성격",
        "단계",
        "샘플(`examples/sample-site/`)"
       ],
       "rows": [
        [
         "행 수십~수백 개를 훑고 고치는 업무 화면(주문·재고 관리, 이슈 목록, 관리 콘솔)",
         "`compact`",
         "`commerce`·`workspace`"
        ],
        [
         "찾아 읽고 조금 조작하는 화면(문서, 소비자 앱, 설정)",
         "`regular`(기본값)",
         "`docs`·`store`·`community`·`booking`·`finance`·`system`"
        ],
        [
         "처음부터 끝까지 읽거나 한 가지를 결정하는 화면(읽는 글, 랜딩)",
         "`spacious`",
         "`blog`·`landing`"
        ]
       ]
      },
      {
       "t": "ol",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "고른 단계를 `<html data-density=\"…\">`로 단다. `regular`도 적는다. 속성이 없으면 정적 검사(`scripts/check_spacing.py`)가 경고한다."
          }
         ],
         "num": 1
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "쪽 본문을 `<main class=\"ui-page\">`로 감싼다. `AppShell` 안에서는 `ui-app-shell__main` 안의 `<div class=\"ui-page\">`다."
          }
         ],
         "num": 2
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "글 쪽은 쪽 틀에 `data-frame=\"read\"`를 단다. 랜딩 띠 쪽은 `data-frame=\"bands\"`다. 목록·설정 쪽은 달지 않는다."
          }
         ],
         "num": 3
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "사이트 전체가 읽는 글이면 `<html>`에 `data-width=\"read\"`를 더 단다. 본문 폭이 `read-max`로 줄어든다."
          }
         ],
         "num": 4
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "열이 7개 이상인 업무 목록 쪽은 그 쪽 틀에 `data-width=\"full\"`을 단다."
          }
         ],
         "num": 5
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "`spacious` 쪽 안의 폼·표·가격 견줌표는 테두리나 바탕이 있는 상자에 `data-density=\"regular\"`를 단다."
          }
         ],
         "num": 6
        }
       ]
      },
      {
       "t": "p",
       "text": "`compact` 사이트에서는 `ui-btn--sm`·`ui-table--compact`를 적지 않는다. 행과 밀도가 조작 요소 크기를 정한다. 쪽 틀과 겉 틀(`AppShell`·`TopNav --full` + `ui-page-shell`·`TopNav`)의 조합은 문서 사이트의 「레이아웃」 쪽(`foundations-layout.html`)에 있다."
      },
      {
       "t": "h",
       "level": 3,
       "text": "5. 화면을 짠다",
       "id": "u-2-5"
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "바깥은 영역 틀 `Frame`(`ui-frame`, 머리·탐색·목록·본문·옆 칸·아래 줄)과 폭 선 `Lines`(`ui-lines`)로, 화면 안은 `Stack`·`Grid`·`Section`으로 배치한다. 요소마다 margin을 주지 않는다. 기존 화면의 `AppShell`·`Container`는 옮기기 단계(`docs/layout.md`)가 끝날 때까지 그대로 쓴다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "상태는 `Badge`(상태)와 `Tag`(분류)를 섞지 않는다. 빈 자리·불러오는 중·오류는 `EmptyState`·`Skeleton`으로."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "제품 CSS에서 글자 크기·줄 높이를 직접 쓰지 않는다(`font: 13px/20px …` 금지). `font: var(--type-body-sm)` 또는 `font-size: var(--type-body-sm-size); line-height: var(--type-body-sm-line)`로 쓴다. 변수는 스타일마다 `--type-<이름>`(축약)·`-size`·`-line`·`-weight`와, 자간이 있는 `display-lg`·`display`·`heading-1`~`3`·`overline`의 `-tracking`이다. `font` 축약은 자간을 건드리지 않으니 `letter-spacing: var(--type-heading-2-tracking)`을 따로 쓴다. 크기와 줄 높이를 서로 다른 스타일에서 섞지 않는다. 목록은 README 「글자」."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "문구는 README 「내용 원칙」과 `copy.md`를 따른다. 날짜·숫자는 `Armatura.format`으로 만든다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "쪽 여백은 `--page-gutter` 하나로 맞춘다. 600px 미만에서 표 감싸개(`ui-table-wrap`)·카드 목록(`ui-list--card`)·한 면 요약 묶음(`ui-stat-group--joined`)·테두리 알림(`ui-alert--outline`)은 바깥 상자를 버리고 화면 끝까지 붙는다. 이것이 기본값이다. 부품은 `--page-gutter`만큼 음수 여백을 써서 화면 끝에 닿고, 행 글자는 쪽 제목과 같은 선에서 시작한다. `--page-gutter`는 밀도 역할이라 `<html data-density>`가 값을 정한다(768px 이상 `compact` 24 · `regular`·`spacious` 32, 미만 16). 쪽 본문은 쪽 틀 `<main class=\"ui-page\">`로 감싼다. 쪽 틀이 이 값으로 좌우 여백을 주고 위·아래 여백(`page-pad-top`·`page-pad-bottom`)과 덩어리 사이(`gap-section`)도 준다(`components/Page`). 제품 CSS에서 `--page-gutter`를 다시 선언하지 않는다. 여백을 바꾸려면 사이트 밀도를 고른다. 카드·대화상자·서랍·시트·팝오버 안은 붙지 않는다. 상자를 남겨야 하는 자리에는 그 요소나 조상에 `data-bleed=\"off\"`를 단다. 넘쳐서 끝까지 밀리는 쪽 안 분할 선택(`ui-segmented`)도 이 표시를 따른다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "끝나면 두 테마(`data-theme=\"light\"`·`\"dark\"`)와 휴대폰 폭(390px)에서 한 번씩 본다."
          }
         ]
        }
       ]
      }
     ],
     "role": ""
    },
    {
     "title": "내 코드가 규칙을 지키나",
     "id": "u-check",
     "blocks": [
      {
       "t": "p",
       "text": "간격 정적 검사(`scripts/check_spacing.py`)를 내 프로젝트 폴더에 돌린다. `--root`에 화면 코드가 든 폴더를 준다."
      },
      {
       "t": "code",
       "lang": "bash",
       "text": "# 걸린 자리마다 한 줄씩 보인다\npython3 ~/Documents/projects/armatura/scripts/check_spacing.py --root ./src --verbose\n# 경고가 하나라도 있으면 종료 코드 1(지속 통합에서 막을 때)\npython3 ~/Documents/projects/armatura/scripts/check_spacing.py --root ./src --strict"
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "읽는 파일은 `.html`·`.css`·`.scss`·`.js`·`.jsx`·`.ts`·`.tsx`·`.vue`·`.svelte`다. `.scss`의 `//` 줄 주석은 읽지 않는다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "스크립트와 `.vue`·`.svelte`에서는 `style=\"…\"` 문자열, `.style.padding =` 대입, 객체 속성(`style={{ padding: 16 }}`, `:style=\"{ padding: '13px' }\"`, `const s = { gap: '24px' }`)을 읽는다. 따옴표 없는 숫자는 px로 본다. styled-components·emotion의 `styled.div`·`css` 뒤 템플릿 글자 안 CSS와 Svelte의 `style:padding=\"…\"`도 읽는다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "읽지 않는 꼴도 있다. 변수나 계산으로 만든 값(`padding: base * 2`), Tailwind 같은 유틸리티 클래스(`p-4`), 실행할 때 만드는 스타일은 세지 않는다. 경고가 0이어도 이런 자리는 직접 본다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "보지 않는 폴더는 `node_modules`·`vendor`·`dist`·`build`·`.git`·`.next`·`.nuxt`·`.svelte-kit`이다. `lib`(`src/lib`)는 화면 코드라 본다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "복사해 온 Armatura 파일은 보지 않는다. 이름이 `armatura.css`·`armatura.js`이거나, 첫 세 줄에 원본 머리(`/* Armatura @<sha> */`, `/* Armatura — …`, `/* @ds-bundle`)가 있거나, CSS가 `@layer armatura {` 블록을 여는 파일이다. 그래서 `tokens.css`·`bundle.css`를 따로 복사했거나 `armatura.min.css`처럼 이름을 바꿔도 빠진다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "판정은 일곱이다(밀도 속성·원시 간격·역할 건너뛰기·숫자 변형·역할 토큰 덮기·작은 변형·옛 쪽 여백). 다른 폴더를 볼 때는 모두 경고이고, `--strict`를 붙이지 않으면 종료 코드는 0이다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "밀도는 `--density compact`처럼 준다. 주지 않으면 검사가 `--root`에서 위로 올라가며 `index.html`·`public/index.html`·`src/app.html`·`app.html`의 `<html data-density>`를 찾는다. `package.json`이나 `.git`이 있는 폴더에서 멈춘다. 못 찾으면 출력 첫 줄에 「밀도: 모른다」를 알리고 「작은 변형」을 세지 않는다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "이 검사는 글자만 읽는다. 브라우저로 띄워 재는 쪽 단위 검사(`tools/capture/audit.mjs`)는 원본의 샘플에만 돈다. 화면은 두 테마와 390px 폭에서 직접 열어 본다."
          }
         ]
        }
       ]
      }
     ],
     "role": "check"
    },
    {
     "title": "아티팩트에서",
     "id": "u-3",
     "blocks": [
      {
       "t": "p",
       "text": "아티팩트 페이지는 외부 파일을 불러올 수 없어서(허용된 CDN·Google Fonts만) Armatura를 **인라인으로** 넣는다."
      },
      {
       "t": "ol",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "위 2단계로 쓰는 컴포넌트만 고른 최소 묶음을 만든다. 크기를 줄이기 위해서다."
          }
         ],
         "num": 1
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "페이지 맨 위 `<style>`에 `armatura.css`를 통째로, 맨 아래 `<script>`에 `armatura.js`를 통째로 넣는다. 제품 스타일은 그 뒤 `<style>`에 `@layer product`로. 견본 테마(`themes/<id>.css`)를 쓰면 `armatura.css` 뒤에 별도 `<style>`로 넣고, 테마의 `@import` 줄을 그 `<style>` 맨 위에 둔다(`themes/README.md` 「쓰는 법」)."
          }
         ],
         "num": 2
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "`body`에 `class=\"ui-root\"`. `data-theme`은 달지 않는다 — 속성이 없으면 시스템 설정(밝음·어두움)을 따르게 짜여 있어 아티팩트 규칙과 맞는다. `body` 바탕은 `var(--bg)`가 이미 칠한다."
          }
         ],
         "num": 3
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "글꼴은 위 두 링크(Pretendard npm 경로, IBM Plex Mono Google Fonts)다. 외부 라이브러리가 필요하면(마크다운·코드 색·머메이드) 각 컴포넌트 README에 적힌 고정 버전 CDN 주소를 쓴다."
          }
         ],
         "num": 4
        }
       ]
      }
     ],
     "role": ""
    },
    {
     "title": "하지 말 것",
     "id": "u-4",
     "blocks": [
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "원본 저장소의 파일을 다른 프로젝트 요청 때문에 고치지 않는다. 원본에 넣을 만한 개선이면 그 사실을 사용자에게 알리고 원본에서 따로 작업한다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "클래스 이름을 바꾸거나 다른 디자인 시스템(shadcn 기본 테마, Material 등)의 생김새와 섞지 않는다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "미리보기 마크업의 접근성 속성을 빼고 옮기지 않는다."
          }
         ]
        }
       ]
      }
     ],
     "role": ""
    }
   ],
   "rules": {
    "file": "dist/AGENTS.armatura.md",
    "name": "AGENTS.armatura.md",
    "text": "# Armatura 규칙 요약\n\n<!-- 손으로 고치지 않는다. Armatura 원본의 scripts/build_rules.py 가 README.md·USING.md 에서 만든다. 원본 판 3. -->\n\n이 프로젝트의 화면은 Armatura 판 3의 토큰과 `ui-` 부품으로 짠다. 아래는 원본의 `USING.md` 절과 `README.md` 「간격」「상태 색」 절은 그대로, 나머지 `README.md` 절은 항목마다 첫 문장(짧거나 예외를 말하면 둘째 문장까지)만 옮긴 것이다.\n\n`<Armatura 원본>/`로 시작하는 경로와 글 속의 「README 「글자」」 같은 문서 이름은 이 프로젝트가 아니라 Armatura 원본 저장소를 가리킨다. 규칙 전문과 부품마다의 마크업은 원본에서 읽는다.\n\n## 먼저 읽을 것\n\n원천: `USING.md` 「먼저 읽을 것」\n\n1. `<Armatura 원본>/README.md` — 규칙 전부(뼈대와 살, 문구, 색·상태, 글자, 간격, 움직임, 접근성, 아이콘, 컴포넌트 목록). 화면을 만들기 전에 끝까지 읽는다.\n2. 쓸 컴포넌트마다 `<Armatura 원본>/components/<이름>/README.md`(언제 쓰나·마크업·행동·움직임·하지 말 것)와 `preview.html`(그대로 옮겨 쓸 수 있는 마크업 예시).\n3. 화면 견본 `<Armatura 원본>/components/Template*/` — 목록→상세, 설정, 폼, 로그인, 오류, 첫 사용 빈 화면. 새 화면은 템플릿 쪽(`<Armatura 원본>/examples/sample-site/system/templates.html`, 분류 탭과 큰 썸네일)에서 가장 가까운 견본을 골라 그 `preview.html`을 복사해 시작한다. 문서 사이트는 `<Armatura 원본>/examples/sample-site/index.html`(개요로 넘긴다)에서 시작하고, 부품을 붙인 사이트들은 위 막대 「샘플」(`<Armatura 원본>/examples/sample-site/system/samples.html`)에 있다.\n4. `<Armatura 원본>/patterns.md`(갱신되는 목록 같은 반복 문제의 해법)와 `<Armatura 원본>/copy.md`(표준 문구).\n5. `<Armatura 원본>/docs/layout.md` — 배치 구조. 화면의 큰 칸은 영역 틀(`Frame`)과 폭 선(`Lines`)으로 짜고, 조립 예시 아홉 개(`<Armatura 원본>/examples/layouts/`) 가운데 가장 가까운 것을 복사해 시작한다. 「새 배치를 만드는 법」이 순서를 적는다.\n\n## 프로젝트에 넣을 때\n\n원천: `USING.md` 「3. 프로젝트에 넣는다」\n\n| 프로젝트 | 넣는 법 |\n| --- | --- |\n| 정적 HTML·서버 템플릿 | `armatura.css`·`armatura.js`를 `vendor/armatura/`에 두고 불러온다. 마크업은 `preview.html`에서 옮긴다. |\n| React·Vue·Svelte | CSS는 그대로 불러오고, 컴포넌트는 그 프레임워크로 다시 짜되 **클래스 이름·속성(`aria-*`, `data-*`)은 미리보기 마크업 그대로** 쓴다. 열고 닫기·포커스 같은 행동은 `armatura.js`를 쓰거나, 그 프레임워크의 접근성 라이브러리(Radix 등)로 대신한다. 아이콘은 `@phosphor-icons/react`·`@phosphor-icons/vue`(이름이 같다). |\n| claude.ai 아티팩트 | 아래 「아티팩트에서」. |\n\n공통 규칙:\n- 바깥 요소(대개 `body`)에 `class=\"ui-root\"`, 제품 CSS 맨 앞에 `@layer armatura, product;`. 제품 스타일은 `@layer product { … }` 안에 쓴다.\n- 부품 CSS와 `<Armatura 원본>/tokens.css`를 같은 판으로 복사한다. 부품 CSS는 그 판의 `<Armatura 원본>/tokens.css`가 선언하는 역할 토큰(`--gap-block`·`--row-h` 등)을 읽고 폴백 값을 적지 않는다. 한쪽만 새 판으로 바꾸면 없는 변수를 읽은 간격이 0이 된다. `armatura.css`는 둘을 이미 한 파일에 담았다. 판 번호는 `<Armatura 원본>/tokens.json`의 `version`이다.\n- 복사해 온 `armatura.css`·`armatura.js`는 고치지 않는다. 바꿀 것은 제품 층에서 덮어쓴다. 파일 첫 줄에 원본 커밋을 적어 둔다(`/* Armatura @<git sha> */`).\n- 견본 테마(`<Armatura 원본>/themes/<id>.css`)는 `armatura.css` 뒤에 불러온다. 합본의 토큰이 층 밖 맨 위에 있어 앞에 둔 테마는 진다. `<Armatura 원본>/tokens.css`·`bundle.css`를 따로 쓰면 그 사이에 둔다(`<Armatura 원본>/themes/README.md` 「쓰는 법」).\n- 제품에만 있는 컴포넌트는 `ui-` 대신 제품 접두(`app-`)를 쓰고, 값은 Armatura 토큰(`var(--surface)` 등)에서만 가져온다. 새 색·px를 만들지 않는다.\n- 아이콘은 Phosphor 한 벌. 손으로 그리지 않는다.\n- 글꼴은 링크 두 개로 불러온다. 본문·제목은 Pretendard(쓰는 글자만 받는 분할판), 코드는 IBM Plex Mono:\n  `https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css` 와 `https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap`\n  Pretendard는 jsDelivr의 npm 경로(`/npm/pretendard@1.3.9/…`)로 부른다. claude.ai 아티팩트의 CSP(불러올 수 있는 주소 목록)가 이 경로를 허용하고, GitHub 경로(`/gh/…`)는 막는다. 저장소의 샘플·미리보기도 모두 이 주소를 쓴다.\n\n## 밀도와 폭\n\n원천: `USING.md` 「4. 밀도와 폭을 고른다」\n\n사이트 하나에 밀도 하나다. 사이트 성격으로 단계를 고른다. 값은 README 「밀도」와 문서 사이트의 「간격과 밀도」 쪽(`foundations-space.html`)에 있다.\n\n| 사이트 성격 | 단계 | 샘플(`<Armatura 원본>/examples/sample-site/`) |\n| --- | --- | --- |\n| 행 수십~수백 개를 훑고 고치는 업무 화면(주문·재고 관리, 이슈 목록, 관리 콘솔) | `compact` | `commerce`·`workspace` |\n| 찾아 읽고 조금 조작하는 화면(문서, 소비자 앱, 설정) | `regular`(기본값) | `docs`·`store`·`community`·`booking`·`finance`·`system` |\n| 처음부터 끝까지 읽거나 한 가지를 결정하는 화면(읽는 글, 랜딩) | `spacious` | `blog`·`landing` |\n\n1. 고른 단계를 `<html data-density=\"…\">`로 단다. `regular`도 적는다. 속성이 없으면 정적 검사(`<Armatura 원본>/scripts/check_spacing.py`)가 경고한다.\n2. 쪽 본문을 `<main class=\"ui-page\">`로 감싼다. `AppShell` 안에서는 `ui-app-shell__main` 안의 `<div class=\"ui-page\">`다.\n3. 글 쪽은 쪽 틀에 `data-frame=\"read\"`를 단다. 랜딩 띠 쪽은 `data-frame=\"bands\"`다. 목록·설정 쪽은 달지 않는다.\n4. 사이트 전체가 읽는 글이면 `<html>`에 `data-width=\"read\"`를 더 단다. 본문 폭이 `read-max`로 줄어든다.\n5. 열이 7개 이상인 업무 목록 쪽은 그 쪽 틀에 `data-width=\"full\"`을 단다.\n6. `spacious` 쪽 안의 폼·표·가격 견줌표는 테두리나 바탕이 있는 상자에 `data-density=\"regular\"`를 단다.\n\n`compact` 사이트에서는 `ui-btn--sm`·`ui-table--compact`를 적지 않는다. 행과 밀도가 조작 요소 크기를 정한다. 쪽 틀과 겉 틀(`AppShell`·`TopNav --full` + `ui-page-shell`·`TopNav`)의 조합은 문서 사이트의 「레이아웃」 쪽(`foundations-layout.html`)에 있다.\n\n## 화면을 짤 때\n\n원천: `USING.md` 「5. 화면을 짠다」\n\n- 바깥은 영역 틀 `Frame`(`ui-frame`, 머리·탐색·목록·본문·옆 칸·아래 줄)과 폭 선 `Lines`(`ui-lines`)로, 화면 안은 `Stack`·`Grid`·`Section`으로 배치한다. 요소마다 margin을 주지 않는다. 기존 화면의 `AppShell`·`Container`는 옮기기 단계(`<Armatura 원본>/docs/layout.md`)가 끝날 때까지 그대로 쓴다.\n- 상태는 `Badge`(상태)와 `Tag`(분류)를 섞지 않는다. 빈 자리·불러오는 중·오류는 `EmptyState`·`Skeleton`으로.\n- 제품 CSS에서 글자 크기·줄 높이를 직접 쓰지 않는다(`font: 13px/20px …` 금지). `font: var(--type-body-sm)` 또는 `font-size: var(--type-body-sm-size); line-height: var(--type-body-sm-line)`로 쓴다. 변수는 스타일마다 `--type-<이름>`(축약)·`-size`·`-line`·`-weight`와, 자간이 있는 `display-lg`·`display`·`heading-1`~`3`·`overline`의 `-tracking`이다. `font` 축약은 자간을 건드리지 않으니 `letter-spacing: var(--type-heading-2-tracking)`을 따로 쓴다. 크기와 줄 높이를 서로 다른 스타일에서 섞지 않는다. 목록은 README 「글자」.\n- 문구는 README 「내용 원칙」과 `<Armatura 원본>/copy.md`를 따른다. 날짜·숫자는 `Armatura.format`으로 만든다.\n- 쪽 여백은 `--page-gutter` 하나로 맞춘다. 600px 미만에서 표 감싸개(`ui-table-wrap`)·카드 목록(`ui-list--card`)·한 면 요약 묶음(`ui-stat-group--joined`)·테두리 알림(`ui-alert--outline`)은 바깥 상자를 버리고 화면 끝까지 붙는다. 이것이 기본값이다. 부품은 `--page-gutter`만큼 음수 여백을 써서 화면 끝에 닿고, 행 글자는 쪽 제목과 같은 선에서 시작한다. `--page-gutter`는 밀도 역할이라 `<html data-density>`가 값을 정한다(768px 이상 `compact` 24 · `regular`·`spacious` 32, 미만 16). 쪽 본문은 쪽 틀 `<main class=\"ui-page\">`로 감싼다. 쪽 틀이 이 값으로 좌우 여백을 주고 위·아래 여백(`page-pad-top`·`page-pad-bottom`)과 덩어리 사이(`gap-section`)도 준다(`<Armatura 원본>/components/Page`). 제품 CSS에서 `--page-gutter`를 다시 선언하지 않는다. 여백을 바꾸려면 사이트 밀도를 고른다. 카드·대화상자·서랍·시트·팝오버 안은 붙지 않는다. 상자를 남겨야 하는 자리에는 그 요소나 조상에 `data-bleed=\"off\"`를 단다. 넘쳐서 끝까지 밀리는 쪽 안 분할 선택(`ui-segmented`)도 이 표시를 따른다.\n- 끝나면 두 테마(`data-theme=\"light\"`·`\"dark\"`)와 휴대폰 폭(390px)에서 한 번씩 본다.\n\n## 간격\n\n원천: `README.md` 「간격 — 그릇이 정한다」\n\n- 간격은 원시 값(`space-*`)이 아니라 역할 토큰에서 고른다. 역할은 요소가 어느 그릇 안에 있느냐로 정해진다. 항목 안 낱말과 아이콘 사이는 `space-4`, 한 항목의 두 줄 사이 `gap-tight`, 줄 안 `gap-item`, 상자 안 `gap-group`, 절 안 `gap-block`, 쪽 안 `gap-section`이다.\n- **묶음 안은 가깝게, 묶음 사이는 멀게.** 절 안 덩어리 사이(`gap-block`)와 쪽 안 덩어리 사이(`gap-section`)는 모든 밀도와 모든 폭에서 1:2다. 두 값이 비슷하면 모든 것이 고르게 떠서 답답해 보인다. 그래서 절 제목 아래(`gap-block`)는 절 위(`gap-section`)보다 좁다.\n- 한 그릇 안의 형제 사이는 한 값이다. 요소마다 margin을 주지 않고 부모의 `gap`으로 준다. 쪽의 위·아래·좌우 여백과 큰 덩어리 사이는 쪽 틀(`ui-page`)이 준다(`Page`).\n- 카드·타일 안쪽은 `pad-box-block`·`pad-box-inline`, 표·목록 행의 위아래는 `pad-row-block`이다. 행의 첫 칸 왼쪽과 끝 칸 오른쪽은 `pad-box-inline`이라 카드 안 글자와 표 안 글자가 같은 선에서 시작한다.\n- 부품 안쪽의 고정 치수(배지 안쪽, 메뉴 항목 높이)만 `space-*`를 직접 쓴다. 화면을 조립하는 CSS는 `space-16` 이상을 직접 쓰지 않는다. `<Armatura 원본>/scripts/check_spacing.py`가 샘플 사이트에서 이 자리를 센다.\n\n## 상태 색\n\n원천: `README.md` 「상태 색 — 색 하나에 뜻 하나」\n\n| 상태 | 진한 색(아이콘·점·테두리) | 옅은 바탕 | 글자 | 뜻 |\n| --- | --- | --- | --- | --- |\n| success | `success` | `success-soft` | `success-text` | 끝났다·정상이다 |\n| info | `info` | `info-soft` | `info-text` | 진행 중이다·알아 두면 좋다 |\n| warning | `warning` | `warning-soft` | `warning-text` | 누군가의 답·확인을 기다린다·곧 문제가 된다 |\n| danger | `danger` | `danger-soft` | `danger-text` | 막혔다·실패했다·되돌릴 수 없다 |\n| 중립 | `text-3` | `surface-sunken` | `text-2` | 시작 전·꺼짐·판단할 수 없음 |\n\n- 자리마다 낱말이 달라도(완료·반영됨·성공) 뜻이 같으면 같은 상태 색을 쓴다. 제품은 낱말을 상태에 놓는 대응표를 하나 갖는다.\n- 상태 색은 브랜드 색을 따라 바뀌지 않는다. 브랜드가 빨강이어도 `danger`는 그대로다.\n- 색만으로 상태를 말하지 않는다. 낱말이나 아이콘이 늘 같이 간다(`Badge`, `Alert`, `Toast`).\n- 분류(종류·출처·부서)는 상태가 아니다. 상태 색 대신 테두리만 있는 중립 `Tag`로 그린다. 같은 색이 상태로 읽히기 때문이다.\n- 상태 색은 두 벌이다. 점·아이콘·테두리처럼 작은 표식은 진한 색(`success` …), 누적 막대 칸처럼 면적이 있는 표식은 채도를 낮춘 채움 색(`success-fill`·`info-fill`·`warning-fill`·`danger-fill`)이다. 진한 색을 넓게 칠하면 여러 칸이 이어질 때 화면이 시끄러워진다. 채움 색도 `surface` 위 3:1 이상이다.\n- 상태를 더 나눠야 하면(예: 「이번 범위 밖」) 새 색을 만들지 말고 기존 색에 모양(빗금·속 빈 점)을 더한 변형으로 만든다.\n\n## 글자\n\n원천: `README.md` 「글자」 · 항목마다 첫 문장\n\n- 세 역할이다. 제목·큰 숫자는 `font-display`(`display-lg`, `display`, `heading-*`), 본문은 `font-sans`(Pretendard), 코드는 `font-mono`(IBM Plex Mono, `code`)다.\n- **제목 굵기는 크기로 정한다.** 20px 이상 제목은 700, 15~17px 제목과 요약 숫자는 600, 라벨·캡션은 500, 본문은 400이다.\n- 스타일은 아래 표에서 고른다. 새 크기는 밀도 역할 표(`<Armatura 원본>/tokens.json`의 `density.roles`)에 그 크기가 들어갈 자리가 있을 때만 더한다.\n\n  | 스타일 | 크기/줄 높이 | 굵기 | 좁은 폭 | 쓰는 곳 |\n  | --- | --- | --- | --- | --- |\n  | `display-lg` | 56/64 | 700 | 31/38(`display`의 좁은 폭 값과 같다) | 랜딩 첫 제목. 한 화면에 하나 |\n  | `display` | 36/44 | 700 | 31/38 | 답 숫자를 담은 화면 제목(「오늘 출고할 주문 9건」) |\n  | `heading-1` | 26/32 | 700 | 24/32 | 화면 제목 h1, 상품 이름 |\n  | `heading-2` | 20/28 | 700 | 18/26 600, 자간 -0.01em | 대화상자·서랍·시트 제목, 랜딩 절 제목 |\n  | `heading-3` | 16/24 | 600 | 17/24 | 카드 제목, 상단 막대 제목 |\n  | `title` | 15/24 | 600 | 15/24 그대로 | 입력 칸 글자, 체크·스위치 라벨, 큰 단추, 목록 상자 항목 |\n  | `section-title` | 15/24 | 600 | 17/24 | 절 제목(`ui-section__title`), 차트 제목, 알림 제목 |\n  | `title-lg` | 17/24 | 600 | 그대로 | 밀도 역할용. `regular`의 절 제목·읽는 글 h3, `spacious`의 카드 제목 |\n  | `stat` | `clamp(20px, 13cqi, 28px)`/1.2 | 600 | 같은 식(390px 2열에서 20) | 요약 타일 숫자. `tabular-nums` |\n  | `body-xl` | 17/28 | 400 | 그대로 | 밀도 역할용. `spacious`의 읽는 글과 쪽 머리 설명 |\n  | `body-lg` | 16/26 | 400 | 그대로 | 읽는 글, 랜딩 소개 문단 |\n  | `body` | 14/22 | 400 | 16/24 | 기본 본문 |\n  | `body-sm` | 13/20 | 400 | 14/20 | 표 칸, 도움말, 도구 줄 컨트롤 글자, 쌓인 행 메타 줄 |\n  | `label` | 14/20 | 500 | 그대로 | 단추·탭·입력 칸 이름 |\n  | `label-sm` | 12/16 | 600 | 그대로 | 작은 단추, 사진 위 배지 |\n  | `caption`·`overline` | 12/16 | 500 | 그대로 | 시각·메타, 요약 타일 라벨 |\n  | `code` | 12.5/18 | 400 | 그대로 | 코드(IBM Plex Mono) |\n  | `numeric` | 13/20 | 500 | 그대로 | 자릿수를 맞추는 숫자 |\n\n- **요약 숫자는 제목보다 한 단계 가볍다.** `stat`은 600이고 상한 28px이다.\n- **좁은 폭에서 절 제목은 본문보다 크다.** 599px 이하에서 본문이 16px로 커지므로 `section-title`·`ui-heading--3`·카드 제목은 17/24, 절·서랍 안 소제목은 16/24 600이다.\n- 제품 CSS 는 글자 크기·줄 높이를 숫자로 쓰지 않고 변수로 쓴다.\n- **좁은 화면(599px 이하)에서는 본문 두 단계와 절 제목(`section-title`)이 커지고, 큰 제목 넷의 값이 바뀐다.** `body`가 14/22에서 16/24로, `body-sm`이 13/20에서 14/20으로, `section-title`이 15/24에서 17/24로 바뀐다.\n- 마크업에서 스타일을 통째로 입히는 클래스는 `ui-type-display`, `ui-type-heading-1`, `ui-type-body`, `ui-type-label`, `ui-type-code` …처럼 `ui-type-` 접두가 붙고 `@layer armatura` 안에 있다.\n- `hidden` 속성은 부품이 `display`를 정해 둔 곳(`ui-alert`·`ui-card`·`ui-btn`·`ui-stack` …)에서도 늘 감춘다(`00-base`의 전역 규칙, 층 안 `!important`).\n- 한글 본문에는 `word-break: keep-all`(`ui-root`가 건다), 제목에는 `text-wrap: balance`.\n- **줄바꿈 단위.** 한 덩어리로 읽는 값은 줄 사이에서 갈라지지 않는다.\n- 읽는 글은 `measure`(680px, 옛 이름 `prose-max`)에서 멈춘다.\n\n## 문구\n\n원천: `README.md` 「내용 원칙」 · 항목마다 첫 문장\n\n- 화면 문구는 한 제품 안에서 한 말투로 통일한다. 고객이 보는 화면은 합니다체(「저장했습니다」), 내부 도구는 한다체(「막힌 항목이 없다」)가 기본값이다.\n- 단추 글자는 무슨 일이 일어나는지 동사로 쓴다: 「저장」「초대 보내기」.\n- 오류 문구는 무엇이 잘못됐고 어떻게 고치는지를 한 문장씩 쓴다: 「비밀번호가 맞지 않습니다. 대소문자를 확인해 주세요.」 사과나 「알 수 없는 오류」로 끝내지 않는다.\n- 사람이 아는 이름으로 부른다. 「웹훅 설정」 대신 「알림 받을 곳」.\n- 빈 상태는 무엇이 비었는지와 첫 동작을 쓴다: 「아직 프로젝트가 없습니다」 + 「새 프로젝트」 단추.\n- 빈 상태·오류 화면도 쪽 머리는 정상 화면과 같다. 목록 자리에만 빈 상태·오류를 넣고, 쪽 제목을 상태 문장으로 바꾸거나 쪽 머리를 지우지 않는다(`<Armatura 원본>/patterns.md` 「빈·불러오는 중·오류 세 상태 고르기」).\n- 숫자는 손으로 적지 않고 화면 코드가 데이터에서 센다. 천 단위 쉼표(`1,284`), 단위는 붙여 쓴다(`10MB`, `3분 전`).\n- 이름 뒤 조사는 `Armatura.format.particle(이름, \"은/는\")`으로 받침에 맞춰 고른다.\n- 날짜·시각은 한 제품 안에서 한 꼴로 통일하고, 한 함수에서 만든다.\n- 제품 이름은 공식 표기 그대로 쓴다(GitHub, Slack).\n\n## 조립\n\n원천: `README.md` 「조립 원칙」 · 항목마다 첫 문장\n\n- **기본값만으로 맞는다.** 부품을 어디에 붙여도 덮어쓰기 없이 높이·간격·글자 위계가 맞아야 한다.\n- **같은 역할은 같은 값이다.** 같은 관계의 요소 사이 간격은 같은 단계, 같은 역할의 글자는 같은 크기와 굵기다.\n- **어려운 내용에서 깨지지 않는다.** 긴 이름, 0건, 수천 건, 오류, 390px 폭, 어두운 테마에서도 잘리거나 넘치거나 겹치지 않아야 한다.\n\n## 사람이 짠 화면처럼\n\n원천: `README.md` 「사람이 짠 화면처럼」 · 항목마다 첫 문장\n\n**위계와 강조**\n\n- 제목 하나로 말한다. 제목 위의 작은 라벨(`overline`)은 제목에 없는 정보(날짜, 분류)가 있을 때만 쓰고, 제목을 되풀이하지 않는다.\n- 강조는 크기와 굵기의 위계로 한다. 제목 속 한 단어만 기울이거나 다른 색으로 칠하지 않는다.\n- 글자 크기는 정해진 단계(`type`)에서 고른다. 제목이 본문의 네 배를 넘는 것은 첫 화면의 결과 숫자나 이름 하나뿐이다.\n- 첫 화면에는 시선을 받을 것 하나(큰 숫자, 그림, 제목)에 힘을 준다.\n\n**묶음과 배치**\n\n- 모든 내용을 카드에 담지 않는다. 구역은 제목, 여백, 구분선으로 나눈다.\n- 구역에 01·02·03 번호를 붙이지 않는다. 번호는 실제 순서가 있는 절차(`ui-stepper`, 설치 단계)에만 쓴다.\n- 구역 제목은 왼쪽 정렬이 기본이다. 가운데 정렬은 첫 화면 한 구역이나 빈 상태처럼 홀로 선 블록에만 쓴다.\n- 똑같은 크기의 카드 세 개를 가로로 나란히 두는 배치를 습관으로 쓰지 않는다.\n- 장식으로 기울이지 않는다. 카드, 휴대폰 목업, 스티커를 비스듬히 놓는 것은 기울임에 뜻이 있을 때만 쓴다.\n\n**장식과 기호**\n\n- 단추와 링크 끝에 `→`·`↗`를 붙이지 않는다. 동사로 된 단추 글자로 충분하다.\n- 독자가 쓰지 않는 기술 수치(상태 표시, 버전 번호, 좌표)를 장식으로 붙이지 않는다.\n- 곳곳에 작은 보조 문구를 달지 않는다. 보조 문구 없이 읽히게 본문을 고친다.\n- 보라·파랑 그라데이션 배경, 네온 강조색, 카드 왼쪽의 색 막대, 아이콘 대신 쓴 이모지를 쓰지 않는다.\n\n**내용**\n\n- 제목은 무엇을 주는지 한 문장으로 쓴다. 「빠르게. 쉽게. 함께.」처럼 짧은 구절을 늘어놓은 슬로건으로 쓰지 않는다.\n- 혜택만 말하고 멈추지 않는다. 어떻게, 얼마나, 무엇으로 증명되는지까지 쓴다.\n- 지어낸 후기, 실적 숫자, 인증, 고객 로고를 넣지 않는다.\n\n**취향**\n\n- 주제에서 출발한다. 색, 사진, 글꼴 변형은 그 제품의 세계에서 가져온다.\n- 대담함보다 마감이 먼저다. 눌림, 포커스, 꺼짐, 빈 상태, 오류, 바닥글까지 빈 데 없이 채운 화면이 반쯤 만든 대담한 화면을 이긴다.\n\n## 접근성\n\n원천: `README.md` 「접근성」 · 항목마다 첫 문장\n\n- 글자 대비는 두 테마 모두 4.5:1 이상(24px 이상 제목은 3:1), 포커스 링·뜻을 가진 아이콘은 3:1 이상이다.\n- 체크박스·라디오·스위치·슬라이더 손잡이의 꺼진 윤곽은 `check-border`이고, 두 테마의 모든 바탕(`bg`·`bg-side`·`surface`·`surface-raised`·`surface-sunken`) 위 3:1 이상이다(WCAG 1.4.11).\n- 입력 칸·선택 상자·보조 단추의 평소 테두리(`control-border`)는 3:1 이 되지 않는다. 사용자 의견으로 정한 예외다(「색」 절의 2026-12-06 결정).\n- 고대비 모드(`forced-colors: active`)를 지원한다.\n- 손가락 화면(`pointer: coarse`)과 600px 미만 화면에서 기본 단추·입력 칸과 작은 컨트롤(`--sm` 단추·입력 칸·선택 상자, 분할 선택, 도구 줄·쪽 넘김 안 컨트롤)은 44px이다.\n- **정보를 `title` 말풍선에만 두지 않는다(2026-12-07 결정).** 마우스를 올려야 보이는 OS 기본 말풍선은 휴대폰에서 볼 길이 없다.\n- 움직임 줄이기(`prefers-reduced-motion: reduce`)에서는 투명도·색 변화만 남는다(「움직임」).\n- 누르는 것은 실제 `button`·`a`·`input`으로 만든다.\n- 모든 입력 칸에는 보이는 `label`이 있다. 도움말과 오류는 `aria-describedby`로 칸에 잇는다.\n- 대화상자·서랍·시트는 `<dialog>`를 `showModal()`로 열고 `aria-labelledby`(또는 `aria-label`)를 `<dialog>`에 단다.\n- 토스트 영역은 `role=\"status\"`(오류는 `role=\"alert\"`)라 화면 낭독기가 읽는다.\n\n## 아이콘\n\n원천: `README.md` 「아이콘」 · 항목마다 첫 문장\n\n- 아이콘은 [Phosphor](https://phosphoricons.com)(MIT) 한 벌만 쓴다.\n- 마크업은 `<i class=\"ui-icon\" data-icon=\"trash\"></i>`다.\n- 굵기는 `regular`가 기본이다. 선택·켜짐 상태(선택된 내비 항목 등)는 `data-weight=\"fill\"`(글자·정렬 아이콘은 채우면 속이 찬 네모가 되므로 제외), 16px 이하에서 가늘어 보이면 `bold`.\n- 색은 글자색을 따르고(`fill: currentColor`), 상태 아이콘만 상태의 진한 색을 쓴다.\n- 크기는 `icon-sm`(16px)·`icon-md`(20px)·`icon-lg`(24px) 셋이다. 바깥으로 나가는 링크는 아이콘 대신 끝에 ↗를 붙인다.\n- 다른 스택에서는 같은 아이콘을 공식 패키지로 쓴다: React `@phosphor-icons/react`, Vue `@phosphor-icons/vue`.\n- 체크박스의 체크 선, 단계 표시의 체크, 스피너, 표의 정렬 표시는 아이콘이 아니라 컴포넌트가 그리는 표식이다.\n- 글자 없는 아이콘 단추(`ui-btn--icon`)에는 `aria-label`을 달고 툴팁으로 이름을 보인다.\n- 로고와 마스코트는 뼈대에 없다. 제품이 자기 파일로 넣는다.\n\n## 하지 말 것\n\n원천: `USING.md` 「하지 말 것」\n\n- 원본 저장소의 파일을 다른 프로젝트 요청 때문에 고치지 않는다. 원본에 넣을 만한 개선이면 그 사실을 사용자에게 알리고 원본에서 따로 작업한다.\n- 클래스 이름을 바꾸거나 다른 디자인 시스템(shadcn 기본 테마, Material 등)의 생김새와 섞지 않는다.\n- 미리보기 마크업의 접근성 속성을 빼고 옮기지 않는다.\n\n## 원본과 브라우저 하한\n\n원천: `USING.md` 첫 절 앞 목록\n\n- 원본: https://github.com/yjun1806/armatura (공개) · 로컬 `~/Documents/projects/armatura`\n- 둘러보기: 문서 사이트 https://yjun1806.github.io/armatura/examples/sample-site/system/ (컴포넌트·템플릿을 눌러 볼 수 있다)\n- 브라우저 하한: Chrome 105·Safari 16·Firefox 121 이상. CSS가 `:has()`·`@container`를 쓰고, JS는 그에 맞춰 ES2022 문법이다. 복사해 가는 프로젝트가 더 낮은 브라우저를 지원해야 하면 그 프로젝트에서 따로 바꾼다.\n\n## 검사\n\n원본의 간격 정적 검사를 이 프로젝트 폴더에 돌린다. 판정은 아래 일곱이고, 다른 폴더를 볼 때는 모두 경고다. `--strict`를 붙이면 경고가 하나라도 있을 때 종료 코드 1이다. 읽는 파일과 꼴, 밀도를 찾는 법은 원본 `USING.md` 「내 코드가 규칙을 지키나」에 있다.\n\n```bash\npython3 <Armatura 원본>/scripts/check_spacing.py --root <화면 코드 폴더> --verbose\n```\n\n- **밀도 속성** — 사이트의 `<html>`에 `data-density`가 없거나 값이 `compact`·`regular`·`spacious` 밖이다\n- **원시 간격** — `gap`·`padding`·`margin`에 px 숫자가 있다. 0, ±1px(선 겹침), 44·48·56px(누를 영역)는 뺀다\n- **역할 건너뛰기** — `gap`·`padding`·`margin`이 `--space-16` 이상을 직접 읽는다. 줄에 `/* spacing: 이유 */`가 있으면 뺀다\n- **숫자 변형** — 마크업이 `ui-stack--16` 이상, `ui-grid--gap-16` 이상을 쓴다. `ui-cluster`의 숫자 변형은 뺀다 — 글자 단추·글자 링크 줄은 밀도와 관계없이 16이라 `ui-cluster--16`을 쓴다\n- **역할 토큰 덮기** — CSS·`style` 속성·`setProperty`가 밀도 역할(`<Armatura 원본>/tokens.json`의 `density.roles`)과 `measure`·`content-max`를 다시 선언한다\n- **작은 변형** — `compact` 사이트의 마크업에 `ui-btn--sm`·`ui-table--compact`·`ui-card--compact`가 있다\n- **옛 쪽 여백** — 쪽 틀(`ui-page`) 이전의 이름 `--page-bottom`을 선언한다. 쪽 틀로 옮긴 뒤 지울 선언이다\n",
    "lines": 260,
    "sections": [
     "먼저 읽을 것",
     "프로젝트에 넣을 때",
     "밀도와 폭",
     "화면을 짤 때",
     "간격",
     "상태 색",
     "글자",
     "문구",
     "조립",
     "사람이 짠 화면처럼",
     "접근성",
     "아이콘",
     "하지 말 것",
     "원본과 브라우저 하한",
     "검사"
    ]
   }
  },
  "patterns": {
   "title": "패턴",
   "intro": [
    {
     "t": "p",
     "text": "컴포넌트 하나로 풀리지 않고, 제품이 달라도 되풀이되는 문제의 해법이다. 도메인 이름은 넣지 않았다. 마크업은 `components/<이름>/preview.html`, 문구는 `copy.md`를 따른다."
    }
   ],
   "sections": [
    {
     "title": "LiveList — 열린 목록을 깜빡임 없이 갱신하기",
     "id": "pt-1",
     "blocks": [
      {
       "t": "p",
       "text": "화면이 열려 있는 동안 서버의 새 데이터를 주기로 받아도, 바뀐 행만 고쳐서 화면이 깜빡이지 않게 하는 방법이다. 행을 통째로 다시 그리면 사람이 누르려던 행의 포커스·hover·선택이 날아간다. 그래서 데이터를 다시 받을 때마다 「무엇이 바뀌었나」를 견주고 바뀐 조각만 DOM에 반영한다."
      },
      {
       "t": "h",
       "level": 3,
       "text": "언제 쓰나",
       "id": "pt-1-1"
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "사람이 보는 동안 값이 바뀌는 목록이다. 열린 요청, 실행 중인 작업, 대기열 같은 것. 한 번 열면 끝인 상세는 해당 없다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "행이 눌리는 줄일 때 특히 필요하다. 눌리는 줄은 포커스를 갖는다."
          }
         ]
        }
       ]
      },
      {
       "t": "h",
       "level": 3,
       "text": "규칙",
       "id": "pt-1-2"
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "행마다 바뀌지 않는 키(`data-key`)를 단다. 번호나 id 같은 값이다. 표시 순서나 인덱스는 키가 아니다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "행은 키로 찾아 마크업 문자열이 이전과 달라진 행만 교체한다. 같은 행은 건드리지 않으므로 포커스와 hover가 그대로 남는다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "사라진 행은 지우고, 새 행은 넣고, 마지막에 데이터 순서대로 자리를 맞춘다. 순서만 바뀐 행은 교체 없이 옮기기만 한다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "행이 아닌 조각(소제목의 개수, 필터 칩, 「확인 10-15 16:46」 같은 시각)도 안쪽 마크업이 바뀌었을 때만 고친다(`setIfChanged`)."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "비었음은 행이 0개가 될 때 한 번만 `EmptyState`를 넣고, 행이 생기면 치운다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "갱신은 그 화면이 열려 있는 동안만 돈다. 다른 화면으로 가면 타이머를 끄고, 탭이 숨겨진 동안(`document.hidden`)에는 받지 않으며, 탭이 다시 보이면 한 번 바로 받는다. 간격은 20초가 예다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "받지 못했을 때는 마지막으로 받은 목록을 그대로 두고 머리 옆에 「새로 받지 못했습니다」만 보인다. `Badge`(`ui-badge--warning`)나 `Text`의 `--danger` 한 줄이다. 화면을 오류 상태로 바꾸지 않는다. 앞서 받은 값이 아직 유효하기 때문이다. 처음부터 받지 못했다면 `EmptyState`의 오류 변형(`ui-empty--danger`)에 「다시 시도」 단추를 준다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "열려 있는 서랍이나 상세는 그 항목의 데이터가 바뀌었을 때만 다시 그린다."
          }
         ]
        }
       ]
      },
      {
       "t": "h",
       "level": 3,
       "text": "코드",
       "id": "pt-1-3"
      },
      {
       "t": "code",
       "lang": "js",
       "text": "// 안쪽 마크업이 바뀌었을 때만 고친다 — 같으면 포커스와 hover가 그대로다\nfunction setIfChanged(el, html) {\n  if (el && el._html !== html) { el.innerHTML = html; el._html = html; }\n}\n\n// rows: [[키, 행 마크업], …] 데이터 순서. box의 자식은 data-key를 가진 행이다.\nfunction syncRows(box, rows, emptyHtml) {\n  if (!box) return;\n  if (!rows.length) { if (!box._empty) { box.innerHTML = emptyHtml; box._empty = true; } return; }\n  if (box._empty) { box.innerHTML = \"\"; box._empty = false; }\n  const cur = new Map([...box.children].map((e) => [e.dataset.key, e]));\n  const want = new Set(rows.map(([k]) => k));\n  for (const [k, e] of cur) if (!want.has(k)) e.remove();\n  let prev = null;\n  for (const [k, html] of rows) {\n    let e = cur.get(k);\n    if (!e || e._sig !== html) {\n      const t = document.createElement(\"template\");\n      t.innerHTML = html.trim();\n      const n = t.content.firstElementChild;\n      n._sig = html;\n      if (e) e.replaceWith(n);\n      e = n;\n    }\n    const at = prev ? prev.nextElementSibling : box.firstElementChild;\n    if (e !== at) box.insertBefore(e, at);\n    prev = e;\n  }\n}"
      },
      {
       "t": "p",
       "text": "주기 갱신은 이렇게 건다."
      },
      {
       "t": "code",
       "lang": "js",
       "text": "let busy = false, timer = null;\nasync function refresh() {\n  if (busy || document.hidden) return;   // 겹치는 요청과 숨은 탭은 건너뛴다\n  busy = true;\n  try {\n    const data = await fetchList();\n    const p = parts(data);               // 첫 그림과 갱신이 같은 함수를 쓴다\n    setIfChanged(head, p.head);\n    syncRows(box, p.rows, p.empty);\n    note.hidden = true;                  // 「새로 받지 못했습니다」를 걷는다\n  } catch (e) {\n    note.hidden = false;                 // 목록은 그대로 둔다\n  } finally { busy = false; }\n}\nfunction start() { refresh(); timer = setInterval(refresh, 20000); }\nfunction stop()  { clearInterval(timer); }\ndocument.addEventListener(\"visibilitychange\", () => { if (!document.hidden) refresh(); });"
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "목록은 조각별 마크업을 만드는 함수 하나(`parts()`)가 돌려준다: 머리·필터·행 배열·비었음."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "갱신은 받은 값이 이전과 달라졌는지(`JSON.stringify` 비교)를 먼저 보고, 달라졌을 때만 열린 서랍을 다시 그린다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "주기는 `setInterval`이 돌리고 화면을 떠날 때 `clearInterval`이다. 같은 요청이 겹치지 않게 진행 중 표시(`busy`)가 있으면 건너뛴다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "`DataTable`을 쓰면 `Armatura.datatable.setRows`가 같은 일을 한다. 선택이 `data-key`로 남고 포커스가 같은 컨트롤에 남는다."
          }
         ]
        }
       ]
      },
      {
       "t": "h",
       "level": 3,
       "text": "하지 말 것",
       "id": "pt-1-4"
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "갱신할 때마다 목록 전체를 `innerHTML`로 갈아끼우지 않는다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "행의 위치(인덱스)를 키로 쓰지 않는다. 앞 행이 사라지면 뒤 행이 다른 행으로 보인다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "갱신 때문에 화면 스크롤이나 열린 서랍을 닫지 않는다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "갱신 중이라는 문구나 스피너를 목록 위에 띄우지 않는다. 사람은 값이 바뀐 것만 알면 된다."
          }
         ]
        }
       ]
      }
     ],
     "components": [
      "EmptyState",
      "Badge",
      "Text",
      "DataTable"
     ],
     "templates": [],
     "samples": [],
     "citedBy": []
    },
    {
     "title": "낙관적 갱신과 되돌리기",
     "id": "pt-2",
     "blocks": [
      {
       "t": "p",
       "text": "서버 답을 기다리지 않고 화면을 먼저 바꾸고, 실패하면 되돌리는 방법이다. 켜고 끄기, 즐겨찾기, 체크, 순서 바꾸기처럼 거의 늘 성공하는 동작에 쓴다."
      },
      {
       "t": "h",
       "level": 3,
       "text": "규칙",
       "id": "pt-2-1"
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "누르는 순간 화면을 바꾼다. 스피너를 띄우지 않는다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "요청이 실패하면 값을 이전으로 되돌리고 `Toast`로 이유와 다음 행동을 알린다. 오류 토스트는 닫을 때까지 남는다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "되돌릴 수 있는 동작이면 성공 토스트에 「되돌리기」를 단다. 시간은 기본 5초이고 눌러도 같은 요청 경로로 반대 동작을 보낸다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "이전 값은 요청을 보내기 전에 지역 변수에 복사해 둔다. 요청이 여럿 겹치면 마지막 요청의 결과만 화면에 반영한다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "되돌아가는 일이 생기면 되돌아간 사실이 눈에 보여야 한다. 조용히 원래 값으로 돌아가면 사용자는 자기가 잘못 눌렀다고 생각한다."
          }
         ]
        }
       ]
      },
      {
       "t": "code",
       "lang": "js",
       "text": "async function toggle(el, id) {          // change 이벤트에서 부른다. el.checked 는 이미 바뀐 값이다\n  const next = el.checked;               // 사용자가 원한 값\n  try {\n    await api.setEnabled(id, next);\n  } catch (e) {\n    el.checked = !next;                  // 이전 값으로 되돌린다\n    Armatura.toast.show({ tone: \"danger\", title: \"설정을 바꾸지 못했습니다\", text: \"연결을 확인한 뒤 다시 시도해 주세요.\" });\n  }\n}\n\nfunction archive(item) {\n  removeRow(item.id);                     // 먼저 화면에서 치운다\n  Armatura.toast.show({\n    tone: \"success\", title: \"보관했습니다\", duration: 6000,\n    action: { label: \"되돌리기\", onClick: () => { restoreRow(item); api.unarchive(item.id); } }\n  });\n  api.archive(item.id).catch(() => {\n    restoreRow(item);\n    Armatura.toast.show({ tone: \"danger\", title: \"보관하지 못했습니다\", text: \"목록을 원래대로 되돌렸습니다.\" });\n  });\n}"
      },
      {
       "t": "h",
       "level": 3,
       "text": "하지 말 것",
       "id": "pt-2-2"
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "돈·권한·삭제처럼 실패의 대가가 큰 동작에 쓰지 않는다. 서버가 확정한 뒤 바꾼다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "실패했는데 화면을 그대로 두지 않는다."
          }
         ]
        }
       ]
      }
     ],
     "components": [
      "Toast"
     ],
     "templates": [],
     "samples": [],
     "citedBy": [
      "TemplateInbox"
     ]
    },
    {
     "title": "확인 세 칸 — 삭제·해제·게시",
     "id": "pt-3",
     "blocks": [
      {
       "t": "p",
       "text": "확인 방식은 되돌릴 수 있는지와 그 동작의 무게로 셋으로 갈린다."
      },
      {
       "t": "table",
       "head": [
        "되돌릴 수 있나",
        "방식",
        "이유"
       ],
       "rows": [
        [
         "된다(휴지통·보관·소프트 삭제)",
         "확인 없이 하고 `Toast`에 「되돌리기」",
         "묻는 것보다 되돌리는 것이 빠르고 흐름을 끊지 않는다"
        ],
        [
         "안 되지만 가볍다(연결 해제·게시·초대 취소·답글 보내기)",
         "`InlineConfirm` — 그 자리가 결과 한 문장과 확인 단추로 바뀐다",
         "화면을 막지 않고 무엇이 달라지는지만 한 번 읽게 한다"
        ],
        [
         "안 되고 무겁다(영구 삭제·계정·데이터 파기)",
         "`Dialog`로 묻고, 대상 이름을 다시 입력하게 한다",
         "실수로 눌러도 한 번 더 멈추게 한다"
        ]
       ]
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "그 자리 확인은 실패해도 닫지 않는다. 오류 문장을 상자 안에 두고 다시 누르게 한다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "진행 중에는 확인·취소를 모두 잠그고 확인 단추 글자를 「해제하는 중…」처럼 바꾼다."
          }
         ]
        }
       ]
      },
      {
       "t": "h",
       "level": 3,
       "text": "되돌릴 수 없을 때의 대화상자",
       "id": "pt-3-1"
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "제목은 「~할까요?」(「프로젝트를 삭제할까요?」), 본문은 무엇이 사라지는지 결과를 쓴다(「파일 12개와 댓글이 모두 사라지고, 되돌릴 수 없습니다.」)."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "대상 이름을 입력 칸에 다시 쓰게 하고, 같을 때만 삭제 단추를 켠다. 비교는 앞뒤 공백을 자르고 글자 그대로 한다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "단추는 「취소」(보조, 처음 포커스)와 「프로젝트 삭제」(위험). 확인 단추는 동작 이름을 반복한다. 「확인」「예」를 쓰지 않는다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "이름이 없는 대상(여러 건 선택)은 개수를 입력하게 한다(「12」)."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "견본: `TemplateSettings`의 계정 삭제."
          }
         ]
        }
       ]
      },
      {
       "t": "h",
       "level": 3,
       "text": "하지 말 것",
       "id": "pt-3-2"
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "되돌릴 수 있는 삭제마다 대화상자를 띄우지 않는다. 사용자가 확인에 익숙해져 읽지 않게 된다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "삭제 단추를 취소 단추 옆에 같은 무게로 두지 않는다. 처음 포커스는 취소다."
          }
         ]
        }
       ]
      }
     ],
     "components": [
      "Toast",
      "InlineConfirm",
      "Dialog"
     ],
     "templates": [
      {
       "name": "TemplateSettings",
       "href": "../../../components/TemplateSettings/preview.html"
      }
     ],
     "samples": [],
     "citedBy": [
      "InlineConfirm"
     ]
    },
    {
     "title": "빈·불러오는 중·오류 세 상태 고르기",
     "id": "pt-4",
     "blocks": [
      {
       "t": "p",
       "text": "목록이나 패널이 그릴 것이 없을 때는 이유가 셋 중 하나다. 이유에 따라 화면이 다르다."
      },
      {
       "t": "table",
       "head": [
        "상태",
        "언제",
        "보이는 것",
        "사용자가 할 일"
       ],
       "rows": [
        [
         "불러오는 중",
         "요청을 보냈고 답이 아직 없다",
         "자리 모양을 아는 곳은 `Skeleton`, 단추 안은 `ui-spinner`",
         "기다린다. 진행률을 모르면 숫자를 지어내지 않는다"
        ],
        [
         "빈",
         "답이 왔고 항목이 0개다",
         "`EmptyState`: 무엇이 비었는지 + 첫 동작 단추",
         "만들거나 가져온다"
        ],
        [
         "오류",
         "답을 받지 못했다",
         "`EmptyState`(`ui-empty--danger`) 또는 `Alert`: 무엇이·왜·어떻게 + 「다시 시도」",
         "다시 시도한다"
        ]
       ]
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "세 상태는 겹치지 않는다. 불러오는 중에 「항목이 없습니다」를 먼저 보이지 않는다. 답이 오기 전에는 빈 상태가 아니다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "필터·검색 결과가 0개인 것은 빈 상태와 다르다. 「조건에 맞는 항목이 없습니다」와 「조건 지우기」를 준다(`copy.md`)."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "이미 목록을 한 번 받은 뒤의 갱신 실패는 오류 상태가 아니다. 목록을 두고 알림만 더한다(LiveList)."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "오류 상태는 오류 종류별 문장(`copy.md`)을 쓰고, 권한 없음은 「다시 시도」를 주지 않는다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "상태 전환은 화면이 한 번에 바뀐다. 목록이 먼저 비었다가 채워지는 깜빡임이 없도록 상태를 한 변수(`\"loading\" | \"empty\" | \"error\" | \"ready\"`)로 둔다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "**쪽 머리는 상태와 상관없이 정상 화면과 같다.** 쪽 제목·설명·주 동작 단추는 그대로 두고, 목록·본문 자리에만 빈 상태·오류(`EmptyState`)를 넣는다. 쪽 제목은 화면 이름(「글」·「주문」·「내 할 일」)이고 상태를 말하지 않는다. 상태는 빈 상태 하나가 말한다. 쪽 제목을 「아직 올린 글이 없습니다」로 바꾸면 바로 아래 빈 상태 제목과 같은 말을 두 번 하고 큰 제목 둘이 경쟁한다. 오류 상태에서 쪽 머리를 지우면 옆 칸 제목이 화면에서 가장 큰 글자가 되고 어느 화면인지 모른다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "**빈 상태는 쪽 머리·절 제목과 같은 말을 되풀이하지 않는다.** 절 제목이 「결과」면 빈 상태 제목이 「3명이 들어갈 빈자리가 없습니다」를 말한다. 절 제목까지 「예약할 수 있는 곳이 없습니다」로 바꾸지 않는다. 같은 화면에 주 단추는 하나다(쪽 머리 「글쓰기」가 있으면 빈 상태 단추는 빼거나 보조로). 머리 배지(「주소 확인 필요」)와 알림 제목이 같은 말을 하면 알림 제목은 다음 할 일(「배송지를 고쳐 다시 보내세요」)로 쓴다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "**쪽 전체가 상태인 화면은 예외다.** 404·권한 없음처럼 화면 자체가 상태이면 빈 상태 제목이 쪽 제목(h1)이다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "쪽 검사 「제목 되풀이」(경고)가 잰다: 목록 자리의 빈 상태가 보이는 쪽에서 h1이 상태 문장(「~습니다」)이거나, 쪽 제목·설명이 빈 상태 제목과 같은 말(핵심 낱말 둘 이상, 또는 둘 다 「없다」)을 하거나, 쪽 제목이 없거나, 절 제목이 상태 문장으로 빈 상태를 되풀이하거나, 머리 배지와 알림 제목이 같은 말이면 걸린다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "견본: `TemplateListDetail`(불러오는 중), `TemplateEmpty`(빈), `TemplateError`(오류)."
          }
         ]
        }
       ]
      }
     ],
     "components": [
      "Skeleton",
      "Spinner",
      "EmptyState",
      "Alert"
     ],
     "templates": [
      {
       "name": "TemplateListDetail",
       "href": "../../../components/TemplateListDetail/preview.html"
      },
      {
       "name": "TemplateEmpty",
       "href": "../../../components/TemplateEmpty/preview.html"
      },
      {
       "name": "TemplateError",
       "href": "../../../components/TemplateError/preview.html"
      }
     ],
     "samples": [],
     "citedBy": [
      "EmptyState",
      "Page"
     ]
    },
    {
     "title": "긴 작업 진행 알리기",
     "id": "pt-5",
     "blocks": [
      {
       "t": "p",
       "text": "몇 초 넘게 걸리는 작업은 사용자가 지금 무슨 일이 일어나는지 알 수 있어야 한다. 기준은 시간이다."
      },
      {
       "t": "table",
       "head": [
        "걸리는 시간",
        "알리는 법"
       ],
       "rows": [
        [
         "1초 안팎",
         "누른 단추가 `aria-busy`(스피너 + 「저장 중」). 다른 표시를 더하지 않는다"
        ],
        [
         "몇 초~수십 초",
         "진행률을 알면 `Progress`(확정), 모르면 불확정 막대. 위에 한 줄 설명(「보고서.pdf 올리는 중」)"
        ],
        [
         "그보다 길다",
         "작업을 뒤에서 돌리고 화면을 풀어 준다. 끝나면 `Toast`(성공·실패). 오래 걸림을 미리 말한다"
        ]
       ]
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "진행률은 센 값만 쓴다(올린 바이트÷전체). 알 수 없으면 숫자를 지어내지 않고 불확정 막대를 쓴다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "진행 중인 작업은 취소할 수 있게 한다. 취소 단추 글자는 「취소」이고, 취소된 뒤에는 남은 부분이 정리되었음을 알린다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "끝났을 때 사용자가 다른 화면에 있을 수 있으니 결과는 `Toast`로 알린다. 성공은 5초 뒤 닫히고, 실패는 이유와 「다시 시도」를 담아 남는다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "진행 정보는 `aria-valuenow`와 함께 갱신하고, 화면 낭독기에는 10% 단위나 상태가 바뀔 때만 읽히게 한다(`role=\"status\"` 영역을 따로 두고 바뀔 때만 쓴다)."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "진행 중 이탈은 막지 않는다. 막아야 할 만큼 중요한 작업이면 시작 전에 말한다."
          }
         ]
        }
       ]
      },
      {
       "t": "code",
       "lang": "js",
       "text": "const t = Armatura.toast.show({ tone: \"info\", title: \"내보내는 중입니다\", text: \"끝나면 알려 드립니다.\", duration: 0 });\nconst result = await exportAll(onProgress);\nt.close();\nArmatura.toast.show({ tone: \"success\", title: \"내보냈습니다\", action: { label: \"열기\", onClick: () => open(result) } });"
      }
     ],
     "components": [
      "Progress",
      "Toast"
     ],
     "templates": [],
     "samples": [],
     "citedBy": []
    },
    {
     "title": "폼 검증 시점",
     "id": "pt-6",
     "blocks": [
      {
       "t": "p",
       "text": "검증은 사용자가 입력을 끝냈다고 알린 뒤에 시작한다."
      },
      {
       "t": "table",
       "head": [
        "시점",
        "할 일"
       ],
       "rows": [
        [
         "입력 중(처음)",
         "검사하지 않는다. 쓰는 도중에 「형식이 맞지 않습니다」를 보이지 않는다"
        ],
        [
         "제출",
         "모든 칸을 검사한다. 틀린 칸마다 `aria-invalid=\"true\"`와 칸 아래 오류 문장, 위쪽 오류 요약(`FormLayout`), 첫 틀린 칸으로 포커스"
        ],
        [
         "제출 뒤 고치는 중",
         "오류가 난 칸만 입력할 때마다 다시 검사해, 고쳐지는 즉시 그 칸의 오류와 요약 줄을 걷는다"
        ],
        [
         "칸을 떠날 때",
         "서버만 아는 값(중복 이메일 등)은 떠날 때 한 번 확인해도 된다. 형식 검사는 제출 전까지 기다린다"
        ]
       ]
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "오류는 요약과 칸 아래 두 곳에 같은 문장으로 둔다. 문장은 무엇이 잘못됐고 어떻게 고치는지다(`copy.md`)."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "오류 표시는 색만이 아니다. 테두리 `danger` + 아이콘 + 문장이다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "제출 단추는 막지 않는다. 틀렸을 때 비활성 단추는 이유를 말해 주지 않는다. 눌러서 오류를 보게 한다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "서버가 돌려준 오류는 칸에 붙인다. 칸을 특정할 수 없는 오류는 폼 위 `Alert`다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "견본: `TemplateForm`."
          }
         ]
        }
       ]
      }
     ],
     "components": [
      "FormLayout",
      "Alert"
     ],
     "templates": [
      {
       "name": "TemplateForm",
       "href": "../../../components/TemplateForm/preview.html"
      }
     ],
     "samples": [],
     "citedBy": []
    },
    {
     "title": "목록을 떠나지 않는 상세",
     "id": "pt-7",
     "blocks": [
      {
       "t": "p",
       "text": "행을 하나씩 열어 보며 훑는 업무 화면에서, 상세가 목록을 가리면 매번 닫고 다시 찾아야 한다. 넓은 화면에서는 상세가 목록을 **밀어낸다**."
      },
      {
       "t": "table",
       "head": [
        "화면 폭",
        "상세",
        "목록"
       ],
       "rows": [
        [
         "1024px 이상",
         "`AppShell` 상세 칸(`ui-app-shell__detail`, 넓게는 `ui-app-shell--wide-detail` 480px). 막이 없다",
         "계속 눌린다. 다른 행을 누르면 상세만 바뀐다. 덜 중요한 열(`data-collapse`)은 접힌다"
        ],
        [
         "1024px 미만",
         "같은 칸이 본문 위에 뜬다",
         "상세를 닫아야 보인다"
        ]
       ]
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "행을 누르면 `Armatura.appShell.openDetail(id, 행)`이다. 고른 행은 `aria-selected=\"true\"`, 상세 머리로 포커스가 가고 Esc·닫기로 그 행에 돌아온다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "목록이 `DataTable`이면 연 행 표시는 `aria-selected`가 아니라 `aria-current=\"true\"`다. `DataTable`은 렌더할 때마다 `aria-selected`를 선택 체크 상태로 덮어쓰기 때문이다. 화면 코드가 상세를 열 때 `Armatura.datatable.setCurrent(표, 키)`를, 닫을 때 `setCurrent(표, null)`을 부른다. 표시가 있는 동안 ↑↓가 옆 행으로 옮기며 `ui-datatable:open`을 다시 낸다. 그래서 1024px 이상에서는 상세 칸을 연 채로 키보드만으로 행을 차례로 훑는다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "1024px 이상의 상세 칸은 비모달이다. 막(`::backdrop`)이 없고, 포커스를 가두지 않으며, 목록 스크롤이 그대로 돈다. 상세가 본문 위에 떠서 목록을 가리는 것은 1024px 미만에서뿐이다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "상세는 상단 막대 아래 56px 머리(`__detail-head`: 제목·닫기)와 본문(`__detail-body`, 절 사이 32)이다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "상세 안에서 관련 항목(연결된 결정·근거)을 열면 `Drawer`가 그 위에 쌓인다(최대 3단). 둘째 단부터 머리에 「← 아래 단 제목」이 생기고 Esc는 한 단만 닫는다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "확인·삭제는 상세 안에서 `InlineConfirm`으로 묻는다. 상세 위에 `Dialog`를 겹치지 않는다(무거운 삭제만 예외)."
          }
         ]
        }
       ]
      },
      {
       "t": "h",
       "level": 3,
       "text": "하지 말 것",
       "id": "pt-7-1"
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "넓은 화면에서 상세를 모달 서랍으로 열어 목록을 막지 않는다. 막을 이유(저장하지 않은 입력)가 있을 때만 서랍이다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "상세가 열릴 때 목록의 스크롤 위치나 고른 행을 잃지 않는다."
          }
         ]
        }
       ]
      }
     ],
     "components": [
      "AppShell",
      "DataTable",
      "Drawer",
      "InlineConfirm",
      "Dialog"
     ],
     "templates": [],
     "samples": [],
     "citedBy": []
    },
    {
     "title": "목록은 줄이고 상세는 고정한다",
     "id": "pt-8",
     "blocks": [
      {
       "t": "p",
       "text": "두 규칙이 짝이다. 목록은 훑기 위해 줄이고, 상세는 견주기 위해 같은 틀을 지킨다."
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "**목록: 값이 있는 열만 만든다.** 모든 행에서 비는 열은 아예 그리지 않는다. 상태에 따라 갈리는 값(열린 일의 우선순위 ↔ 끝난 일의 완료일)은 「진행 정보」 한 칸이 맡는다. 같은 데이터를 자리마다 다른 표로 다시 만들지 않는다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "**상세: 같은 종류는 같은 절 순서.** 값이 없는 절도 빼지 않고 제목 아래 「— 없음」(`ui-section__none`)으로 남긴다. 두 항목을 번갈아 열었을 때 같은 자리에 같은 절이 있어야 빈 곳이 보인다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "목록의 칸 하나에 다 담기지 않는 값은 상세가 갖는다. 상세가 열려 목록이 좁아질 때 접히는 열(`data-collapse`)의 값도 상세에 있어야 한다."
          }
         ]
        }
       ]
      }
     ],
     "components": [
      "Section"
     ],
     "templates": [],
     "samples": [],
     "citedBy": [
      "RowList",
      "Section"
     ]
    },
    {
     "title": "저장 전 토글 — 표의 행에서 고르고 한 번에 저장",
     "id": "pt-9",
     "blocks": [
      {
       "t": "p",
       "text": "역할 지정처럼 행마다 여러 값을 켜고 끈 뒤 확정하는 표."
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "행 안의 선택지는 `ui-tag--filter`(`aria-pressed`)다. 누르는 것은 **아직 저장되지 않은 값**을 바꿀 뿐이다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "행 끝의 「저장」은 칩 값이 저장된 값과 같으면 꺼져 있다. 다르면 켜지고, 칩 줄 옆에 「저장하지 않음」(`text-3`)을 둔다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "저장하는 동안에는 그 행의 칩과 저장을 잠근다. 다른 행은 계속 고칠 수 있다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "실패하면 칩 값을 되돌리지 않는다. 행 아래에 오류 문장을 두고 다시 저장하게 한다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "모두 끄면 단추 글자를 「역할 지우기」처럼 결과로 바꾼다."
          }
         ]
        }
       ]
      },
      {
       "t": "h",
       "level": 3,
       "text": "하지 말 것",
       "id": "pt-9-1"
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "칩을 누를 때마다 서버에 저장하지 않는다. 여러 값을 고르는 사이 중간 상태가 저장된다."
          }
         ]
        }
       ]
      }
     ],
     "components": [
      "Tag"
     ],
     "templates": [],
     "samples": [],
     "citedBy": []
    },
    {
     "title": "거르기 건수 다시 세기와 주의 띠",
     "id": "pt-10",
     "blocks": [
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "칩 안의 건수(`ui-tag__n`)는 **다른 줄에서 고른 조건 안에서** 센 값이다. 상태를 「닫힌 것」으로 바꾸면 아래 「태그」 줄의 건수가 그 안에서 다시 세어진다. 0인 칩은 꺼지지 않고 0을 보인다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "목록에 따로 봐야 할 것(분류되지 않은 항목, 확인 대기)이 있으면 목록 위에 **주의 띠**(`ui-attention`)를 둔다: 「분류 대기 7」, 한 문장 안내, 그것만 보는 칩 하나. 칩을 누르면 글자가 「분류 대기만 보는 중」으로 바뀌고 다시 누르면 풀린다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "주의 띠는 0이면 그리지 않는다. 띠는 화면에 하나다."
          }
         ]
        }
       ]
      }
     ],
     "components": [
      "Tag"
     ],
     "templates": [],
     "samples": [],
     "citedBy": []
    },
    {
     "title": "상태 낱말을 색에 놓는 대응표",
     "id": "pt-11",
     "blocks": [
      {
       "t": "p",
       "text": "화면마다 상태 낱말이 달라도(완료·반영됨·성공) 뜻이 같으면 같은 색이다. 낱말을 아래 다섯 칸 중 하나에 놓고, 제품은 이 표를 하나만 갖는다. 색의 뜻은 `README.md`의 「상태 색 — 색 하나에 뜻 하나」다."
      },
      {
       "t": "table",
       "head": [
        "뜻",
        "배지",
        "낱말 예",
        "고르는 기준"
       ],
       "rows": [
        [
         "지금 우리가 할 일이 있다",
         "`ui-badge--warning`",
         "확인 필요·답변 대기·검토 요청·결제 실패 재시도",
         "이 화면을 보는 사람이 움직여야 풀린다"
        ],
        [
         "바깥을 기다린다",
         "`ui-badge`(중립) 또는 `ui-badge--subtle`에 상태 수식어",
         "배송 중(택배사)·고객 답 대기·외부 승인 대기",
         "우리가 할 일은 없고 기다리기만 한다. 주황으로 칠하지 않는다"
        ],
        [
         "진행 중",
         "`ui-badge--info`",
         "처리 중·만드는 중·올리는 중",
         "시스템이나 담당자가 지금 하고 있다"
        ],
        [
         "끝났다",
         "`ui-badge--success`",
         "완료·반영됨·배송 완료·승인",
         "더 할 일이 없다"
        ],
        [
         "막혔다",
         "`ui-badge--danger`",
         "실패·반려·취소됨(오류로)·연결 끊김",
         "누군가 손대지 않으면 앞으로 가지 않는다"
        ]
       ]
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "「조치 필요」와 「바깥 대기」를 같은 주황으로 칠하지 않는다. 둘을 섞으면 주황이 화면의 절반을 덮고, 정작 손댈 행이 묻힌다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "시작 전·꺼짐·보관은 중립(`ui-badge`)이다. 이번 범위 밖은 `ui-badge--later`(빗금 점)다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "상태 배지가 한 화면에 많아 색이 시끄러우면 `ui-badge--subtle`(회색 바탕, 점만 상태색)로 바꾼다. 색의 뜻은 점이 그대로 갖는다."
          }
         ]
        }
       ]
      }
     ],
     "components": [
      "Badge"
     ],
     "templates": [],
     "samples": [],
     "citedBy": []
    },
    {
     "title": "쪽 머리",
     "id": "pt-12",
     "blocks": [
      {
       "t": "p",
       "text": "쪽 머리는 화면 제목(h1)과 설명, 그 화면의 주 동작 단추를 담는 맨 위 덩어리다. 상단 막대와 쪽 머리가 같은 말을 되풀이하지 않게 짠다."
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "**상단 막대 제목과 h1은 같은 말을 쓰지 않는다.** 상단 막대(`ui-app-shell__title`)에는 상위 맥락(가게 이름, 작업 공간 이름)을 두거나 비운다. h1은 이 화면이 무엇인지(「주문」) 또는 답 숫자(「오늘 출고할 주문 9건」)를 담는다. 두 곳에 「주문」을 적으면 390px에서 같은 낱말이 81px 간격으로 두 번 나온다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "**제목 위 여백은 앱 틀이 정한다.** `AppShell` 본문 위 여백은 넓은 화면 32px, 767px 이하 24px다. 쪽 머리와 첫 덩어리 사이는 32px(좁은 폭 24px)다. 띠·알림이 나중에 들어올 빈 자리표시 칸은 `hidden`을 달아 접어 둔다. 빈 칸이 세로 쌓기(`ui-stack`)의 첫 자식이면 간격 하나가 더 붙어 제목이 화면마다 다른 높이에서 시작한다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "**휴대폰 주 동작은 화면 종류로 자리를 고른다.**"
          },
          {
           "t": "table",
           "head": [
            "화면",
            "주 동작 자리"
           ],
           "rows": [
            [
             "아래 탭 막대(`MobileNav`)가 있는 목록·요약 화면",
             "쪽 머리 안. 제목이 짧으면 제목 줄 오른쪽 단추, 길면 설명 아래 2열 전폭 단추(44px)"
            ],
            [
             "`MobileNav`가 없는 상세·흐름 화면(상품 상세, 결제, 가입)",
             "`ActionBar`. 바닥에 붙고 단추 1~2개가 폭을 나눈다"
            ],
            [
             "긴 입력 폼",
             "예외. `MobileNav`가 있어도 저장 단추를 `ActionBar`에 둘 수 있다. 스크롤 끝까지 내려야 저장할 수 있는 것보다 낫다"
            ]
           ]
          },
          {
           "t": "p",
           "text": "탭 막대와 `ActionBar`를 한 화면에 함께 두면 바닥 고정 영역이 약 130px가 된다. 쪽 머리에 두면 탭 막대 57px만 남는다. 두 막대를 함께 쓰는 동작은 부품에 그대로 있다(「390px 목록 화면」)."
          }
         ]
        }
       ]
      }
     ],
     "components": [
      "AppShell",
      "Stack",
      "MobileNav",
      "ActionBar"
     ],
     "templates": [],
     "samples": [],
     "citedBy": []
    },
    {
     "title": "도구 줄",
     "id": "pt-13",
     "blocks": [
      {
       "t": "p",
       "text": "목록 위 도구 줄은 찾기·거르기·정렬·동작 컨트롤을 한 줄에 놓는다(`FilterBar`, DataTable 도구 줄)."
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "**한 줄 안의 컨트롤은 높이와 글자가 같다.** 입력 칸·선택 상자·단추·분할 선택·칩이 모두 `control-sm`(32px) 높이에 `body-sm`(13px) 글자다. 손가락 화면과 600px 미만에서는 모두 44px로 함께 커진다. 예외는 600px 미만의 검색 칸 하나다. 검색 칸 글자만 `body`(16px)다. 16px보다 작은 입력 칸에 초점이 가면 휴대폰이 화면을 확대하기 때문이다. 이 차이를 다른 컨트롤에 맞춰 줄이지 않는다. 높이가 다른 컨트롤(슬라이더, 두 줄짜리 입력)은 줄에 끼우지 않고 단추 뒤 팝오버나 시트로 뺀다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "**검색 칸은 맨 앞이다.** 찾기 → 거르기 → 정렬 → 동작 순서이고 동작은 오른쪽 끝이다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "**쪽 안 거르기는 분할 선택, 쪽 사이 이동은 밑줄 탭이다.** 같은 목록을 상태별로 거르면 분할 선택(`SegmentedControl`)을 쓰고 폭은 내용 폭이다. 세로 쌓기 바로 안의 분할 선택은 줄 폭으로 늘어나지 않는다. 밑줄 탭(`Tabs`)은 다른 쪽으로 옮길 때만 쓴다. 쪽 안 거르기를 밑줄 탭으로 그리면 사이드 메뉴 아이콘과 탭 밑줄, 지금 위치 표시가 둘이 된다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "**가로로 넘치는 줄은 끝을 흐린다.** 분할 선택·칩 줄이 넘치면 더 있는 쪽 끝 24px를 흐리고, 지금 고른 항목을 보이는 자리로 스크롤한다. 600px 미만에서 쪽 안 분할 선택은 화면 끝까지 밀린다. 글자가 잘린 채(「끝난 주문 1,13」) 끝나 보이지 않게 한다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "거르기 칩에 색 점을 달지 않는다. 상태 색은 목록 행의 배지가 갖는다."
          }
         ]
        }
       ]
      }
     ],
     "components": [
      "FilterBar",
      "SegmentedControl",
      "Tabs"
     ],
     "templates": [],
     "samples": [],
     "citedBy": []
    },
    {
     "title": "390px 목록 화면",
     "id": "pt-14",
     "blocks": [
      {
       "t": "p",
       "text": "휴대폰(390px, 본문 폭 358px)에서 목록 화면은 아래 네 부품의 기본값으로 짠다. 덮어쓰기 CSS를 더하지 않는다."
      },
      {
       "t": "table",
       "head": [
        "자리",
        "부품",
        "390px에서"
       ],
       "rows": [
        [
         "목록 위 도구 줄",
         "`FilterBar`",
         "첫 줄에 검색 칸·「필터 N」 단추·동작 아이콘만 남는다. `data-narrow=\"sheet\"`를 단 칩 묶음은 「필터 N」을 누르면 아래에서 올라오는 시트(`BottomSheet`)로 옮겨 간다. N은 고른 조건 수다"
        ],
        [
         "목록",
         "`DataTable`",
         "열 머리를 숨기고 행을 두 줄 목록으로 쌓는다. 1행은 제목(`data-narrow=\"title\"`)과 끝 칸(`end`: 상태·금액·동작), 2행은 나머지(`meta`)를 「 · 」로 잇는다. 행 최소 높이 44px. 표는 바깥 상자 없이 화면 끝까지 붙고 행 글자가 쪽 제목과 같은 선(16px)에서 시작한다"
        ],
        [
         "화면의 주 동작",
         "쪽 머리 단추 또는 `ActionBar`",
         "`MobileNav`가 있으면 쪽 머리 안 단추(44px)다. `MobileNav`가 없는 상세·흐름 화면은 `ActionBar`이고, 스크롤 상자 바닥에 붙어 단추 1~2개가 폭을 나눈다(48px). 「쪽 머리」"
        ],
        [
         "화면 사이 이동",
         "`MobileNav`",
         "아래 탭 막대(`ui-mobile-nav--fixed`)에 목적지 3~5개. 그 밖은 위쪽 메뉴 단추의 전체 화면 메뉴로 보낸다"
        ]
       ]
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "**열마다 좁은 폭 자리를 정한다.** `DataTable`의 `th`에 `data-narrow=\"title|end|meta|hide\"`를 단다. 달지 않으면 첫 글자 열이 `title`, 숫자·동작 열이 `end`, 나머지가 `meta`가 된다. 상태 열은 대개 `end`로 올린다. 달지 않으면 상태가 2행 끝으로 밀려 행이 3~4줄이 된다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "**2행 meta는 두세 개로 줄인다.** 넓은 화면의 열을 모두 meta로 보내지 않는다. 휴대폰에서 볼 필요가 없는 열은 `hide`다. 그 값은 상세에서 본다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "**가로 스크롤이 맞는 표도 있다.** 열끼리 견줘야 하는 표(월별 금액, 비교표)는 쌓지 않고 바깥 요소에 `data-narrow-layout=\"scroll\"`을 달아 가로 스크롤을 남긴다. 마크업 표 `Table`은 기본이 가로 스크롤이고, 쌓으려면 `ui-table-wrap--stack`·`ui-table--stack`을 단다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "**칩이 많은 거르기는 시트로 보낸다.** 상태 칩 열몇 개를 휴대폰에서 줄바꿈으로 늘어놓으면 목록 위 네 줄을 먹는다. 자주 쓰는 칩 두세 개만 바에 남기고 나머지 묶음에 `data-narrow=\"sheet\"`를 단다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "**탭 막대는 다섯 개까지다.** 여섯째 목적지부터는 메뉴로 보낸다. 장바구니처럼 개수가 있는 목적지는 아이콘에 개수 배지(`ui-badge--count`)를 단다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "**쌓인 행은 두 줄이 기본이고 세 줄까지다.** 행 높이는 76px 이하다. 값 하나가 혼자 한 줄을 쓰지 않는다(「3개」만 남은 줄). 메타 줄의 구분자는 가운뎃점(「 · 」) 하나로 통일한다. 메타 줄 글자는 `body-sm`(좁은 폭 14/20)이다. 예: 주문은 세 줄(번호와 금액 / 이름·상품·수량 / 배지와 시각), 이슈는 두 줄(제목과 배지 / 번호·프로젝트·우선순위·마감)이다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "**같은 줄의 요약 타일은 같은 구조다.** 스파크라인은 모든 타일에 두거나 하나도 두지 않는다. 한 타일에만 있으면 나머지 타일 아래가 빈다. 값이 아닌 보조 문구(「지난달과 같음」)는 굵게 쓰지 않는다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "**ActionBar를 `ui-mobile-nav--fixed` 탭 막대와 함께 쓰면** ActionBar가 탭 막대 위(56px + 선 1px)에 선다. 바닥 자리는 하나뿐이므로 한 화면에 ActionBar는 하나다. 이 조합은 긴 폼처럼 예외일 때만 쓴다(「쪽 머리」)."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "상세는 1024px 미만에서 본문 위에 뜬다(「목록을 떠나지 않는 상세」)."
          }
         ]
        }
       ]
      },
      {
       "t": "h",
       "level": 3,
       "text": "하지 말 것",
       "id": "pt-14-1"
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "넓은 화면의 표를 그대로 두고 가로 스크롤만 남기지 않는다. 쌓기가 기본이고, 스크롤은 열을 견줘야 하는 표에서만 고른다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "행 안에 「누르면 상세가 열립니다」 같은 조작 설명을 쓰지 않는다(`copy.md`)."
          }
         ]
        }
       ]
      }
     ],
     "components": [
      "FilterBar",
      "BottomSheet",
      "DataTable",
      "ActionBar",
      "MobileNav",
      "Table",
      "Badge"
     ],
     "templates": [],
     "samples": [],
     "citedBy": []
    },
    {
     "title": "데이터 화면의 밀도",
     "id": "pt-15",
     "blocks": [
      {
       "t": "p",
       "text": "판 3부터는 사이트 최상위 요소의 `data-density`(`compact` 촘촘·`regular` 보통·`spacious` 여유)가 화면 전체의 간격·행 높이·조작 높이·글자를 정한다. 「밀도 토큰은 두지 않는다(2026-12-06)」를 2026-12-07에 뒤집었다(`ROADMAP.md`의 「밀도 체계」). 표의 변형이 아니라 사이트 밀도로 고른다."
      },
      {
       "t": "table",
       "head": [
        "화면",
        "고를 것",
        "이유"
       ],
       "rows": [
        [
         "데이터 화면(주문 관리, 업무 목록, 거래 내역처럼 행 수십~수백 개를 훑는 화면)",
         "`<html data-density=\"compact\">`. 표 행 33px, 조작 요소 32px",
         "한 화면에 행이 더 많이 보여야 견주고 고른다"
        ],
        [
         "그 밖(설정, 대시보드의 짧은 표, 고객 화면)",
         "`regular`(속성 없음과 같다). 표 행 45px",
         "행이 열 개 안팎이면 촘촘할 이유가 없다"
        ],
        [
         "`regular` 쪽에 긴 데이터 표 하나",
         "그 표에만 `ui-table--compact`",
         "사이트 밀도를 바꾸지 않고 표 하나만 촘촘하게 한다"
        ]
       ]
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "`TemplateListDetail` 견본은 `compact` 사이트다. 표에 `ui-table--compact`를 따로 달지 않는다. `compact` 사이트에서 `ui-btn--sm`·`ui-table--compact`를 적으면 `scripts/check_spacing.py`가 경고한다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "샘플 사이트의 주문 관리(`commerce/orders`)·업무(`workspace`)는 아직 `ui-table--compact`를 쓴다. 샘플에 밀도를 다는 단계에서 사이트 밀도로 옮긴다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "열이 7개 이상인 업무 목록 쪽은 `.ui-page[data-width=\"full\"]`로 그 쪽만 본문 폭 제한(1200)을 푼다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "촘촘한 화면에서도 손가락 화면과 600px 미만에서는 조작 요소와 행이 44px이다. 행 높이를 줄이려고 글자 크기를 낮추지 않는다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "한 화면에 촘촘한 표와 기본 표를 섞지 않는다."
          }
         ]
        }
       ]
      }
     ],
     "components": [
      "Table",
      "Button"
     ],
     "templates": [
      {
       "name": "TemplateListDetail",
       "href": "../../../components/TemplateListDetail/preview.html"
      }
     ],
     "samples": [
      {
       "href": "../workspace/index.html",
       "label": "workspace/"
      }
     ],
     "citedBy": []
    }
   ]
  },
  "copy": {
   "title": "문구 사전",
   "intro": [
    {
     "t": "p",
     "text": "화면에 쓰는 표준 문구다. 새 문구를 짓기 전에 여기서 찾고, 없으면 같은 틀로 만들어 여기에 더한다. 말투와 단추 규칙의 원칙은 `README.md`의 「내용 원칙」이다."
    }
   ],
   "sections": [
    {
     "title": "말투 고르기",
     "id": "c-1",
     "blocks": [
      {
       "t": "table",
       "head": [
        "기준",
        "합니다체",
        "한다체"
       ],
       "rows": [
        [
         "누가 보나",
         "고객·외부 사용자",
         "내부 도구를 쓰는 운영자"
        ],
        [
         "예",
         "저장했습니다 / 연결을 확인해 주세요",
         "저장했다 / 연결을 확인한다"
        ],
        [
         "단추",
         "동사 원형(저장·삭제)",
         "같다. 단추는 말투와 무관하게 동사 원형이다"
        ]
       ]
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "한 제품 안에서 하나만 쓴다. 한 화면에 둘을 섞지 않는다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "부품 미리보기(`preview.html`)와 문서 사이트는 내부 도구라 이름표·안내가 한다체다. 예시 안의 제품 문구(「이미지를 추가해 주세요」)는 고객이 볼 화면을 보여 주는 것이라 합니다체로 둔다. 안내 글은 「~해 본다」처럼 한 일을 적는 꼴이 아니라 「누르면 ~가 열린다」처럼 조건과 결과로 쓴다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "하라는 말은 「~해 주세요」로 부드럽게, 사실은 「~했습니다」로 짧게 쓴다. 사과·감탄·이모지·「~하세요!」를 쓰지 않는다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "이하 표는 합니다체다. 내부 도구는 어미만 바꾼다."
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "title": "단추",
     "id": "c-2",
     "blocks": [
      {
       "t": "p",
       "text": "단추 글자는 무슨 일이 일어나는지 동사로 쓴다. 「확인」「예」「아니요」는 쓰지 않는다. 대화상자를 여는 단추에도 끝에 「…」를 붙이지 않는다. 한글 화면에서는 글자가 잘린 말줄임으로 읽힌다. 대화상자가 열린다는 것은 `aria-haspopup=\"dialog\"`로 알린다."
      },
      {
       "t": "table",
       "head": [
        "하는 일",
        "글자",
        "메모"
       ],
       "rows": [
        [
         "저장",
         "저장",
         "진행 중: 「저장 중」"
        ],
        [
         "만들기",
         "새 프로젝트 · 프로젝트 만들기",
         "목록의 주 동작은 「새 ~」, 폼 제출은 「~ 만들기」"
        ],
        [
         "취소",
         "취소",
         "하던 일을 그만둔다. 대화상자의 보조 단추"
        ],
        [
         "삭제",
         "삭제 · 프로젝트 삭제",
         "대화상자의 확인 단추는 동작 이름 반복"
        ],
        [
         "닫기",
         "닫기",
         "아무것도 바꾸지 않고 창만 닫을 때. 「취소」와 다르다"
        ],
        [
         "다시 시도",
         "다시 시도",
         "오류 뒤. 진행 중: 「다시 시도하는 중」"
        ],
        [
         "더 보기",
         "더 보기",
         "목록 끝에서 다음 묶음을 받는다. 남은 개수를 알면 「더 보기 (12)」"
        ],
        [
         "수정",
         "수정",
         "폼으로 간다. 이어서 저장하면 「저장」"
        ],
        [
         "되돌리기",
         "되돌리기",
         "토스트에서 방금 한 일을 되돌린다"
        ],
        [
         "복사",
         "복사",
         "복사한 뒤 「복사했습니다」(토스트 없이 단추 옆 글자)"
        ],
        [
         "내보내기 · 가져오기",
         "내보내기 · 파일 가져오기",
         ""
        ],
        [
         "초대",
         "초대 보내기",
         "「초대」만 쓰면 받는 말인지 보내는 말인지 모른다"
        ],
        [
         "로그인 · 로그아웃",
         "로그인 · 로그아웃",
         "회원가입, 비밀번호 찾기는 링크다"
        ],
        [
         "적용",
         "적용",
         "필터·설정을 지금 화면에 건다"
        ],
        [
         "조건 지우기",
         "조건 지우기",
         "필터·검색 결과가 0개일 때"
        ]
       ]
      }
     ]
    },
    {
     "title": "확인 대화상자",
     "id": "c-3",
     "blocks": [
      {
       "t": "table",
       "head": [
        "부분",
        "틀",
        "예"
       ],
       "rows": [
        [
         "제목",
         "「<대상>을 <동작>할까요?」",
         "프로젝트를 삭제할까요?"
        ],
        [
         "본문",
         "동작의 결과를 쓴다. 되돌릴 수 없으면 그렇게 말한다",
         "파일 12개와 댓글이 모두 사라지고, 되돌릴 수 없습니다."
        ],
        [
         "보조 단추",
         "취소",
         "취소"
        ],
        [
         "확인 단추",
         "제목의 동작 이름 그대로",
         "프로젝트 삭제"
        ]
       ]
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "확인 단추는 대상 이름까지 반복한다(「삭제」보다 「프로젝트 삭제」). 처음 포커스는 보조 단추다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "이름을 다시 입력하게 하는 대화상자의 칸 이름은 「확인하려면 <이름>을 입력하세요」다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "변경을 버리는 경우: 제목 「변경한 내용을 버릴까요?」, 본문 「저장하지 않은 내용이 사라집니다.」, 단추 「계속 편집」·「버리기」."
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "title": "성공 토스트",
     "id": "c-4",
     "blocks": [
      {
       "t": "p",
       "text": "제목 한 줄이 기본이다. 동사의 과거형으로 쓰고 「성공」「완료」를 덧붙이지 않는다."
      },
      {
       "t": "table",
       "head": [
        "상황",
        "문구"
       ],
       "rows": [
        [
         "저장",
         "저장했습니다"
        ],
        [
         "만들기",
         "프로젝트를 만들었습니다"
        ],
        [
         "삭제(되돌릴 수 있음)",
         "삭제했습니다 + 「되돌리기」"
        ],
        [
         "보내기",
         "초대를 보냈습니다"
        ],
        [
         "복사",
         "복사했습니다"
        ],
        [
         "켜기·끄기",
         "알림을 켰습니다 · 알림을 껐습니다"
        ],
        [
         "끝난 긴 작업",
         "내보냈습니다 + 「열기」"
        ]
       ]
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "설명 줄이 필요하면 그다음에 일어날 일을 쓴다(「이제 첫 프로젝트를 시작해 보세요.」)."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "5초 뒤 닫힌다. 되돌리기가 달리면 6초 이상 둔다."
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "title": "오류 문장",
     "id": "c-5",
     "blocks": [
      {
       "t": "p",
       "text": "틀은 「무엇이 잘못됐다. 어떻게 고친다.」 두 문장이다. 사과나 「알 수 없는 오류」로 끝내지 않는다. 원인을 모르면 아는 만큼만 쓰고 할 수 있는 일을 준다."
      },
      {
       "t": "table",
       "head": [
        "종류",
        "제목",
        "설명(어떻게 고치나)",
        "다시 시도"
       ],
       "rows": [
        [
         "네트워크",
         "연결하지 못했습니다",
         "인터넷 연결을 확인한 뒤 다시 시도해 주세요.",
         "준다"
        ],
        [
         "권한",
         "이 작업을 할 권한이 없습니다",
         "관리자에게 권한을 요청해 주세요.",
         "주지 않는다"
        ],
        [
         "검증(칸)",
         "칸 아래에 문장 하나",
         "<무엇이 틀렸는지>. <어떻게 고치는지>. 예: 이메일 형식이 맞지 않습니다. name@example.com 처럼 입력해 주세요.",
         "해당 없음"
        ],
        [
         "검증(요약)",
         "입력을 확인해 주세요",
         "틀린 칸 문장을 목록으로 둔다",
         "해당 없음"
        ],
        [
         "찾을 수 없음",
         "찾을 수 없습니다",
         "삭제되었거나 주소가 바뀌었을 수 있습니다. 목록에서 다시 찾아 주세요.",
         "주지 않는다"
        ],
        [
         "충돌",
         "다른 사람이 먼저 바꿨습니다",
         "새로 고친 뒤 다시 수정해 주세요.",
         "「새로 고침」"
        ],
        [
         "서버",
         "문제가 생겼습니다",
         "서버에서 처리하지 못했습니다. 잠시 뒤에 다시 시도해 주세요. 계속되면 오류 번호 <번호>를 알려 주세요.",
         "준다"
        ],
        [
         "시간 초과",
         "응답이 오래 걸립니다",
         "요청이 끝나지 않았습니다. 잠시 뒤 목록에서 처리됐는지 확인하고, 안 됐으면 다시 시도해 주세요.",
         "준다"
        ],
        [
         "파일",
         "파일을 올리지 못했습니다",
         "10MB 이하의 PDF·PNG 파일인지 확인한 뒤 다시 올려 주세요.",
         "「다시 올리기」"
        ],
        [
         "로그인",
         "로그인하지 못했습니다",
         "이메일 또는 비밀번호가 맞지 않습니다. 대소문자를 확인해 주세요.",
         "준다"
        ],
        [
         "복사",
         "복사하지 못했습니다",
         "선택된 글자를 직접 복사해 주세요. 단추 옆 글자는 「선택했습니다」다(토스트 없이).",
         "주지 않는다"
        ]
       ]
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "영어 예외 이름·HTTP 코드를 문장에 넣지 않는다. 지원팀이 찾는 번호만 따로 쓴다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "시간 초과처럼 결과를 모를 때는 「실패했습니다」라고 단정하지 않는다."
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "title": "빈 상태",
     "id": "c-6",
     "blocks": [
      {
       "t": "p",
       "text": "틀은 「아직 <것>이 없습니다」 + 한 문장 설명 + 첫 동작 단추다."
      },
      {
       "t": "table",
       "head": [
        "상황",
        "제목",
        "설명",
        "단추"
       ],
       "rows": [
        [
         "처음",
         "아직 프로젝트가 없습니다",
         "프로젝트를 만들면 작업과 파일을 한곳에 모아 볼 수 있습니다.",
         "새 프로젝트"
        ],
        [
         "비운 뒤",
         "모두 처리했습니다",
         "새 알림이 오면 여기에 표시합니다.",
         "없음"
        ],
        [
         "검색·필터 0개",
         "조건에 맞는 항목이 없습니다",
         "검색어나 필터를 바꿔 보세요.",
         "조건 지우기"
        ],
        [
         "검색만 0개(필터 없음)",
         "「<검색어>」와 맞는 결과가 없습니다",
         "검색어를 바꿔 보세요.",
         "검색어 지우기"
        ],
        [
         "권한 없음",
         "볼 수 있는 항목이 없습니다",
         "관리자에게 접근 권한을 요청해 주세요.",
         "없음"
        ]
       ]
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "빈 상태에서 사용자가 할 수 있는 일이 없으면 단추를 두지 않는다."
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "title": "불러오는 중",
     "id": "c-7",
     "blocks": [
      {
       "t": "table",
       "head": [
        "자리",
        "문구"
       ],
       "rows": [
        [
         "화면·목록",
         "`Skeleton` 틀. 화면 낭독기용 「불러오는 중」(`ui-sr-only`)"
        ],
        [
         "독립 스피너",
         "불러오는 중"
        ],
        [
         "단추 안",
         "<동작> 중 — 저장 중 · 보내는 중 · 로그인 중"
        ],
        [
         "파일",
         "<이름> 올리는 중"
        ],
        [
         "갱신 실패(LiveList)",
         "새로 받지 못했습니다"
        ]
       ]
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "내부 동작(「캐시를 갱신하는 중」)을 설명하지 않는다. 진행률을 모르면 숫자를 쓰지 않는다."
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "title": "자리표시(placeholder)",
     "id": "c-8",
     "blocks": [
      {
       "t": "p",
       "text": "자리표시는 입력 예시다. 이름(label)을 대신하지 않고, 지시문도 아니다."
      },
      {
       "t": "table",
       "head": [
        "칸",
        "자리표시"
       ],
       "rows": [
        [
         "이메일",
         "name@example.com"
        ],
        [
         "검색",
         "이름·이메일로 찾기"
        ],
        [
         "프로젝트 이름",
         "예: 가을 캠페인"
        ],
        [
         "전화번호",
         "010-0000-0000"
        ]
       ]
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "「이름을 입력하세요」처럼 지시하는 문장은 label이나 도움말로 옮긴다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "선택 칸의 표시는 label 뒤 「(선택)」이다. 자리표시에 쓰지 않는다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "**좁은 폭 검색 칸은 짧은 자리표시를 따로 둔다.** 넓은 화면의 「주문 번호·이름·상품으로 찾기」는 390px 검색 칸(약 200px)에서 잘린다. 600px 미만에서는 「주문 찾기」처럼 「<대상> 찾기」 두 낱말로 바꾼다. 검색 대상은 칸의 `aria-label`이나 도움말에 남긴다. 부품은 자리표시를 바꾸지 않는다. 샘플 주문 목록(`examples/sample-site/commerce/orders.html`)은 짧은 문구를 `data-placeholder-narrow`에 두고 화면 코드가 폭에 따라 바꾼다."
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "title": "위치 단어와 조작 설명",
     "id": "c-9",
     "blocks": [
      {
       "t": "p",
       "text": "화면 문구에 위치 단어(오른쪽·왼쪽·위·아래)와 조작 설명 문장을 쓰지 않는다. 같은 화면이 390px에서는 다르게 놓여, 「오른쪽 상세」가 아래에 있거나 시트 안에 들어간다. 손가락 화면에는 「클릭」「마우스를 올리면」이 없다."
      },
      {
       "t": "dodont",
       "context": "",
       "doLabel": "대신",
       "dontLabel": "쓰지 않는다",
       "rows": [
        {
         "context": "",
         "do": "(안내를 빼고) 행이 눌리는 모양이면 충분하다",
         "dont": "행을 누르면 오른쪽에 상세가 열립니다"
        },
        {
         "context": "",
         "do": "「새 프로젝트」로 시작하세요",
         "dont": "오른쪽 위 「새 프로젝트」를 눌러 시작하세요"
        },
        {
         "context": "",
         "do": "목록에서 고르세요",
         "dont": "아래 목록에서 고르세요"
        },
        {
         "context": "",
         "do": "설정에서 바꿀 수 있습니다 + 「설정」 링크",
         "dont": "왼쪽 메뉴의 설정으로 가세요"
        },
        {
         "context": "",
         "do": "(안내를 빼고) 필요한 시각을 글자로 보인다. `Timestamp`는 하루가 넘으면 날짜를 쓴다",
         "dont": "마우스를 올리면 전체 시각이 보입니다"
        }
       ]
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "가리킬 것이 있으면 위치 대신 이름(단추 글자, 메뉴 이름)으로 부르고, 가능하면 그 자리로 가는 링크를 단다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "눌리는지는 생김새(바탕·테두리·hover·누름)가 말한다. 문구로 설명해야 눌리는 줄 안다면 문구가 아니라 생김새를 고친다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "「위 내용」「아래 표」처럼 문서 안 가리킴도 같다. 절 제목으로 부른다(「배송 정보」)."
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "title": "짧게 쓰는 문구",
     "id": "c-10",
     "blocks": [
      {
       "t": "p",
       "text": "요약 타일·차트·휴대폰처럼 자리가 좁은 곳의 문구는 숫자 옆에 붙어 한 번에 읽혀야 한다."
      },
      {
       "t": "dodont",
       "context": "자리",
       "doLabel": "쓴다",
       "dontLabel": "쓰지 않는다",
       "rows": [
        {
         "context": "요약 타일 비교(늘거나 줄었을 때)",
         "do": "↑ 12.0% 지난달보다. 넓은 화면은 「지난달 같은 기간보다」",
         "dont": "전월 대비 12% 증가"
        },
        {
         "context": "요약 타일 비교(같을 때)",
         "do": "지난달과 같음",
         "dont": "전월 대비 변동 없음 · 0%"
        },
        {
         "context": "차트 상태 글자(행의 `note`)",
         "do": "예산 넘음 · 기한 지남",
         "dont": "예산 초과 경고 · 빨간 막대는 초과입니다"
        },
        {
         "context": "진행 상황 한 줄",
         "do": "예산 사용 18.6% · 달은 12% 지남",
         "dont": "이번 달 예산 중 18.6%를 사용했으며 …"
        }
       ]
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "비교 문구는 숫자 뒤에 기준(「지난달보다」)을 붙인다. 화살표와 색이 늘었는지 줄었는지를 알리므로 「증가」「감소」를 또 쓰지 않는다. 「대비」「증감」 같은 표 머리말 낱말을 문장에 쓰지 않는다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "값이 아닌 보조 문구(「지난달과 같음」)는 본문 굵기로 둔다. 굵게 쓰면 숫자처럼 읽힌다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "차트 상태 글자는 두세 낱말이다. `Chart`가 값 라벨 뒤에 「 · 예산 넘음」으로 붙이고 tone 글자색을 입힌다. 막대 색으로 상태를 알리지 않는다(`README.md`의 「색 — 두 층」)."
          }
         ]
        }
       ]
      },
      {
       "t": "h",
       "level": 3,
       "text": "휴대폰에서 줄이는 문구",
       "id": "c-10-1"
      },
      {
       "t": "p",
       "text": "390px에서는 머리 부분이 첫 화면의 3분의 1을 먹기 쉽다. 한 번 읽으면 끝인 문장부터 줄인다."
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "**사용법 안내 문장을 빼거나 한 줄로 줄인다.** 「여러 건을 골라 한 번에 출고할 수 있습니다」처럼 조작을 알려 주는 설명은 넓은 화면에만 두거나, 600px 미만에서 한 줄로 줄인다. 조작은 단추 글자가 알린다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "**「~화면입니다」 보조 문구를 쓰지 않는다.** 「주문을 관리하는 화면입니다」는 제목을 되풀이한다. 제목 아래 설명은 제목에 없는 정보(건수, 기한, 마지막 갱신)만 담는다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "**겹치는 설명 줄은 화면 낭독용으로만 남긴다.** 시연 그림·차트 옆에 같은 내용을 글로 한 번 더 적은 줄은 390px에서 `ui-sr-only`로 돌린다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "줄인 문구도 뜻은 같아야 한다. 넓은 화면과 좁은 화면이 서로 다른 사실을 말하게 하지 않는다."
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "title": "날짜·숫자 꼴",
     "id": "c-11",
     "blocks": [
      {
       "t": "p",
       "text": "모두 `Armatura.format`에서 만든다. 손으로 조립하지 않는다."
      },
      {
       "t": "table",
       "head": [
        "무엇",
        "꼴",
        "함수"
       ],
       "rows": [
        [
         "날짜·시각(올해)",
         "10-17 14:20",
         "`format.date(v)`"
        ],
        [
         "날짜만(올해)",
         "10-17",
         "`format.date(v, \"short\")`"
        ],
        [
         "연도가 필요한 기록",
         "2026-10-17 14:20",
         "`format.date(v, \"full\")`"
        ],
        [
         "긴 날짜(안내문)",
         "2026년 10월 17일",
         "`format.date(v, \"long\")`"
        ],
        [
         "시각만",
         "14:20",
         "`format.date(v, \"time\")`"
        ],
        [
         "상대 시각",
         "방금 · 3분 전 · 5시간 후 · 12월 3일",
         "`format.relative(v)` — 하루가 넘으면 `day`와 같다"
        ],
        [
         "날짜(같은 해면 연도 없이)",
         "12월 3일 · 2025년 12월 3일",
         "`format.day(v)`"
        ],
        [
         "숫자",
         "1,284",
         "`format.number(n)`"
        ],
        [
         "소수",
         "1,284.5",
         "`format.number(n, { decimals: 1 })`"
        ],
        [
         "비율",
         "25.6%",
         "`format.percent(0.256, { decimals: 1 })`"
        ],
        [
         "금액",
         "24,000원",
         "`format.currency(n, \"KRW\")`"
        ],
        [
         "파일 크기",
         "10MB · 1.5KB",
         "`format.bytes(n)`"
        ],
        [
         "큰 수 줄여 쓰기(한국어)",
         "1.2만 · 3.5억 · 1.5조",
         "`format.compact(n)` — 한국어 로캘 기본"
        ],
        [
         "큰 수 줄여 쓰기(영어)",
         "1.2K · 10.0K · 2.5M · 3.2B",
         "`format.compact(n, { locale: \"en\" })`, 한국어 화면에서도 K·M 이 낫다면 `{ style: \"latin\" }`"
        ],
        [
         "걸린 시간",
         "1시간 5분",
         "`format.duration(ms)`"
        ],
        [
         "이름 뒤 조사",
         "국그릇은 · 머그는 · 서울로 · 집으로",
         "`format.particle(이름, \"은/는\")` — 받침에 맞춰 하나를 고른다. 「은/는」「이/가」「을/를」「과/와」「으로/로」. 한글로 끝나지 않으면 받침 없는 쪽"
        ],
        [
         "조사만(따옴표 뒤)",
         "「산책」은",
         "`` `「${t}」${format.josa(t, \"은/는\")}` ``"
        ],
        [
         "값 없음",
         "—",
         "함수가 돌려준다"
        ]
       ]
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "단위는 숫자에 붙여 쓴다(`10MB`, `3분 전`, `24,000원`). 건수는 「12건」, 사람은 「3명」으로 센 단위를 맞춘다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "요약 타일(`Stat`)의 숫자도 단위를 붙여 쓴다(「1,284건」「3.2억원」). 단위를 라벨로 빼서 숫자만 크게 두지 않는다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "한 묶음(`ui-stat-group`) 안에서는 정밀도를 하나로 맞춘다. 한 타일이 「1.2만」이면 옆 타일도 줄여 쓰고, 한 타일이 「12,480」이면 옆 타일도 정확한 값이다. 묶음에 `data-format=\"exact\"`(기본) 또는 `\"compact\"`를 단다. 소수 자릿수도 묶음 안에서 같게 둔다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "상대 시각은 하루 안만 「방금」「3분 전」「3시간 전」이다. 하루가 넘은 기록은 날짜(「12월 3일」, 해가 다르면 「2025년 12월 3일」)로 보인다(`Timestamp`). 「어제」「10일 전」은 쓰지 않는다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "예외: 날짜 바로 아래에서 지난 날수를 세는 칸(「11-29 14:00」 아래 「5일 전」)은 화면 코드가 「N일 전」을 직접 센다. 이 칸에는 `relative`를 쓰지 않는다. 날짜가 바로 위에 있어 날수만 더한다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "정보를 `title` 말풍선에만 두지 않는다. 휴대폰에는 마우스 올림이 없다. 줄인 이름·마감일·정확한 값이 필요하면 화면 글자로 쓴다(「12-02(수) · 2일 지남」). 자리가 좁아 줄였다면(보드 카드의 「2일 지남」) 누르면 열리는 상세에 전체를 글자로 둔다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "한 제품 안에서 한 꼴만 쓴다. 표마다 날짜 꼴이 다르면 안 된다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "숫자는 화면 코드가 데이터에서 센다. 문구에 손으로 적은 숫자(「12개 남음」)를 넣지 않는다."
          }
         ]
        }
       ]
      }
     ]
    }
   ]
  },
  "changelog": {
   "title": "바뀐 내용",
   "intro": [
    {
     "t": "p",
     "text": "Armatura를 복사해 간 제품이 따라잡을 때 읽는 기록이다. 판 번호는 `tokens.json`의 `version`이다. 가져갈 때 날짜가 붙은 맨 위 판 번호를 제품 쪽에 적어 두고, 다음에는 그 판 이후 항목만 읽는다(`CONTRIBUTING.md`). 판마다 「복사해 간 제품이 고칠 것」을 먼저 읽는다. 나머지는 고치지 않아도 기존 화면이 깨지지 않는 추가다."
    },
    {
     "t": "p",
     "text": "git tag는 아직 달지 않는다. 새 변경은 맨 위 「다음 판(미출시)」 절에 적는다. 판을 내면 `tokens.json`의 `version`을 올리고, 「다음 판(미출시)」 제목을 「번호 — 날짜」(예: `2 — 2026-12-07`)로 바꾼 뒤, 그 위에 빈 「다음 판(미출시)」 절을 새로 연다."
    }
   ],
   "sections": [
    {
     "title": "다음 판(미출시)",
     "id": "next",
     "version": "다음 판(미출시)",
     "date": "",
     "intro": [
      {
       "t": "p",
       "text": "판 3 뒤에 들어온 변경을 여기에 적는다."
      }
     ],
     "parts": [
      {
       "title": "복사해 간 제품이 고칠 것",
       "id": "next-1",
       "blocks": [
        {
         "t": "table",
         "head": [
          "무엇이 바뀌었나",
          "제품이 할 일"
         ],
         "rows": [
          [
           "사이드바(`ui-sidebar`)의 가로 시작선이 사이드바 여백 `--_inset`(12) + 항목 안쪽 여백 `--_item-pad`(8) 두 값으로 나뉘고, 묶음 사이가 16에서 24(`.ui-sidebar__group + .ui-sidebar__group`에 위 여백 8)가 됐다. 왼쪽 탐색 틀(`ui-page-shell__nav`)은 사이드바 여백을 쪽 여백 − 8(24)로 늘리던 것을 그만두고 항목 안쪽 여백을 쪽 여백 − 12(20)로 늘린다. 지금 위치 알약이 가장자리에서 24px 떠 보이고 묶음 사이가 항목 사이와 갈리지 않던 모습을 없앴다(쪽 단위 검사 관문 「사이드바 간격」)",
           "사이드바 `padding-inline`을 덮어 글자 시작선을 옮기던 제품 CSS는 지우고 `--_item-pad`를 준다. 사이드바 높이가 묶음 하나마다 8px 늘어난다"
          ],
          [
           "`build_dist.py --pick`이 `:has(...)` 안에 다른 부품 클래스를 둔 규칙을 그 부품의 문맥으로 본다. `page.css`의 `body.ui-root:has(> .ui-page, > .ui-page-shell)` 때문에 119개 부품 가운데 쪽 틀을 쓰지 않는 99개가 `page.css`를, `.ui-app-shell__main:has(.ui-section-summary)` 때문에 8개가 `section-summary.css`를 끌고 왔다. `list.css`의 아바타 칸 여백은 `var(--_s, var(--_lead))`로 폴백을 둬 `avatar.css` 없이 묶은 목록(`--pick ContextMenu`)에서도 선언 없는 변수가 남지 않는다",
           "쪽 틀(`ui-page`)을 쓰는 화면을 `--pick`으로 묶을 때는 `Page`나 쪽 틀을 쓰는 템플릿도 함께 고른다. 전에는 상관없는 부품을 골라도 `page.css`가 따라와 빠진 것을 몰랐다"
          ],
          [
           "본문 요소가 읽는 쪽 옆 칸(목차)에 들어가지 않는다. `Example` 「넓게」(`data-width=\"full\"`)가 목차 칸까지 펴지던 것을 없애고, 넓게 보는 동안 쪽 틀이 목차를 쪽 머리 아래 한 줄로 접는다. 본문 칸 폭은 그대로 두고 고른 예시만 비워진 목차 자리까지 펴, 다른 예시 폭이 바뀌지 않는다. 누른 예시는 화면에서 같은 높이에 머물고, 목차가 이미 접힌 폭에서는 「넓게」 칸을 숨긴다. TopNav 막대도 넓힌 상한(1488)을 같이 쓴다. 채우는 읽는 쪽(`data-width=\"fill\"`)은 옆 칸이 있으면 쪽 안쪽 폭 상한이 1488(본문 1200 + 48 + 240)이라 2560px에서 본문이 912 → 1200이 되고, 쪽 안쪽 968px 미만(왼쪽 탐색 240이 있는 1200px 화면)에서 목차를 접어 본문이 608 → 896이 된다. 캡처 관문 「옆 칸 겹침」을 더했다(관문 열넷). 문서 사이트 템플릿 상세 21쪽과 DataTable·Table 상세의 개요 미리보기가 2560·1440·1200px에서 목차 칸까지 펴졌었다",
           "「넓게」 예시에 목차 칸을 덮는다고 기대한 제품 CSS가 있으면 지운다. `fill` 쪽 1200~1271px 화면에서 목차가 접힌 한 줄로 바뀌니 그 폭의 쪽 그림을 다시 본다"
          ],
          [
           "`Armatura.formLayout.showSummary`가 넘겨받은 오류 목록을 칸의 문서 순서로 다시 줄 세운다. 검사 함수가 칸을 돈 순서대로 적혀 요약과 화면 순서가 달랐다(가입 1단계)",
           "할 일이 없다. 요약 순서를 일부러 다르게 두던 화면이면 요약을 손으로 그린다"
          ],
          [
           "스크립트의 `Armatura.version`(`\"0.2.0\"`)을 지웠다. 판 번호(`tokens.json`의 `version`)와 다른 수라 판을 잘못 읽게 했다",
           "제품 코드가 `Armatura.version`을 읽으면 `undefined`가 된다. 판은 `tokens.json`의 `version`으로 본다"
          ],
          [
           "달력(`ui-calendar`)이 최대 폭(400px)에서 멈출 때 놓인 칸의 왼쪽이 아니라 가운데에 선다(`margin-inline: auto`). 넓은 카드에서 오른쪽만 비던 모습을 없앴다. 폼 칸(`ui-field`)·`FormLayout` 안의 달력은 전처럼 라벨 시작선에 붙는다",
           "폼 밖에서 달력을 칸 왼쪽에 붙여야 하는 화면이면 제품 CSS에서 `margin-inline: 0`을 준다. 칸을 다 채우려면 `ui-calendar--fill`. 폼 안에 날짜를 바로 고르는 달력을 둔 화면은 할 일이 없다"
          ],
          [
           "쪽 틀 안의 한 열 `FormLayout`이 글 끝선(`measure` 680)에서 멈추지 않고 놓인 칸 폭을 다 쓴다. 넓은 쪽에서 폼 오른쪽만 비던 모습을 없앴다",
           "쪽 틀에 바로 놓은 폼의 입력 칸이 넓어진다. 짧게 둘 칸은 `ui-field--short`(120)·`ui-field--medium`(240)을 단다. 폼 묶음 자체를 좁게 두려면 읽는 쪽(`read`)의 옆 칸에 도움말·요약을 둔다"
          ],
          [
           "옆 칸(`ui-page__aside`)이 없거나 숨긴(`hidden`) 읽는 쪽(`ui-page[data-frame=\"read\"]`)은 본문 칸이 쪽 안쪽 폭을 다 받는다. 전에는 빈 옆 칸 자리(`gap-aside` + 240)가 남아 오른쪽만 비었다",
           "옆 칸 없는 읽는 쪽의 카드·폼·표가 쪽 끝선까지 넓어진다. 문단(`ui-text--prose`·`ui-prose`·쪽 머리 설명)은 그대로 `measure`다. 꾸밈 없는 `<p>`를 본문에 바로 둔 쪽은 문단이 넓어지니 `ui-text--prose`를 단다"
          ],
          [
           "지표 묶음(`ui-stat-group`)에 칸이 넷이면 4열이 들어가지 않는 폭에서 3 + 1이 아니라 2 + 2로 감긴다. 한 면 묶음(`--joined`)의 테두리 안 오른쪽만 비던 모습을 없앴다",
           "할 일이 없다. 칸 넷 묶음의 700px 안팎 화면에서 칸 폭이 넓어진다"
          ],
          [
           "`RowList`가 목록 폭 480px 미만에서 줄을 쌓는다(README 「줄을 쌓지 않는다」를 바꿨다). 첫 줄은 표식 + 제목이 폭을 다 쓰고, 둘째 줄에 분류·날짜·번호가 제목 시작선에서 선다. 기준이 화면 폭(`@media 480px`)에서 목록 폭(컨테이너 쿼리)으로 바뀌었다. 둘째 줄 시작선은 숨긴 `[data-collapse]` 칸을 건너뛴 첫 칸이 잡고, 좁은 목록의 `+n`은 끝 칸 앞에 서서 끝 칸이 행 끝에 맞는다",
           "내용 폭으로 줄어드는 칸(`fit-content`, 가운데 정렬 격자 칸)에 `ui-row-list`를 넣었으면 놓인 칸 폭을 다 쓰게 바꾼다. 컨테이너라 내용 폭으로는 폭이 0으로 잡힌다"
          ],
          [
           "`DataTable` 쌓인 행에서 숫자 열(`ui-table__num`)이 1행 끝(`end`)이 아니라 2행 `meta`로 가고, 머리 글자가 이름표로 붙는다(「프로젝트 3」). 비었거나 줄표 하나인 `meta` 칸은 숨고, 배지·태그 칸 옆에는 「·」 대신 빈칸이 선다. 펼침 화살표는 1행 맨 끝으로 간다",
           "금액처럼 1행 오른쪽에 둘 숫자 열은 머리에 `data-narrow=\"end\"`를 단다(샘플 상점 가격·가계부 금액·목록 상세 금액에 달았다)"
          ],
          [
           "`SectionSummary`(`ui-section-summary`)가 컨테이너(`container: inline-size`)가 되어, 열 수를 화면 폭이 아니라 요약이 놓인 칸 폭으로 정한다",
           "내용 폭으로 줄어드는 칸(`fit-content`, 가운데 정렬 격자 칸)에 요약을 넣었으면 놓인 칸 폭을 다 쓰게 바꾼다. 컨테이너라 내용 폭으로는 폭이 0으로 잡힌다"
          ],
          [
           "`NumberInput`이 `min-width: min-content`에서 `0`으로 바뀌어, 폭이 정해진 칸보다 넓으면 숫자 칸이 줄어든다. 손가락 화면·600px 미만에서 `--sm`도 44px 이다",
           "고정 폭을 준 숫자 입력(`width: 128px` 등)은 600px 미만에서 단추가 44px 로 커져 숫자 칸이 좁아진다. 고정 폭 대신 `--_chars`(숫자 칸 글자 수)로 폭을 정한다"
          ],
          [
           "켜진 `ToggleButton`(ToggleGroup·Toolbar 포함)의 아이콘은 모양 아이콘(`star`·`heart`·`bell`·`eye`·`lock-simple`, 목록은 `Armatura.toggleButton.fillOn`)만 `fill`로 바뀐다. 글자·정렬 아이콘(`text-italic`·`text-align-left` …)은 `fill`이 글자를 오려 낸 검은 네모라 `regular`로 남는다",
           "목록 밖 아이콘을 켤 때 채워야 하면 아이콘에 `data-fill-on`을 단다"
          ],
          [
           "쪽 틀(`ui-page`·`ui-page-shell`)을 `body`에 바로 둔 쪽에서 `body`가 화면 높이(`min-height: 100dvh`)의 세로 flex 줄이 된다(`page.css`). 내용이 짧은 쪽(빈 상태·오류)에서 바닥글이 화면 중간에 뜨던 모습을 없앴다(blog·booking·community)",
           "`body`를 블록으로 두고 바닥글 위치를 따로 짠 제품은 할 일이 없다. `body` 바로 아래에 쪽 틀 말고 다른 흐름 요소(띠·알림)를 둔 화면은 그 요소가 flex 칸이 되어 위아래 `margin`이 더는 겹치지(상쇄되지) 않으므로 간격이 늘었는지 본다"
          ],
          [
           "`ui-prose` 안 그림 틀(`ui-aspect`)의 사진이 틀을 채운다. 전에는 `.ui-prose img { height: auto }`가 그림 틀의 `height: 100%`·`object-fit: cover`를 덮어 사진 아래가 300px 넘게 빈 회색으로 남았다(blog 글 본문)",
           "할 일이 없다"
          ],
          [
           "`display-lg` 토큰에 좁은 폭 값(599px 이하 31/38)이 생겼다. 전에는 `ui-heading--display-lg` 클래스만 줄었고 `font: var(--type-display-lg)`로 쓴 글자는 390 폭에서도 56px였다",
           "할 일이 없다. 토큰으로 쓴 큰 제목이 휴대폰에서 31px가 된다"
          ],
          [
           "`tabindex=\"-1\"`로 포커스만 받는 자리(오류 요약·결과 알림·절 제목·`main`)에 스크립트가 포커스를 옮겨도 링을 그리지 않는다. `ui-form-layout__summary`의 링 규칙도 지웠다",
           "프로그램 포커스 자리에 링을 일부러 보이던 화면이면 제품 CSS로 다시 단다"
          ],
          [
           "시트로 연 대화상자(`ui-overlay--sheet`, 480px 이하)의 발(`ui-dialog__foot`)이 위에 `border` 선을 두고 시트 아래에 붙는다(sticky, `bottom`은 시트 아래 안쪽 여백만큼 음수). 스크롤이 없는 짧은 시트에서 발은 제자리라 본문 마지막 줄을 덮지 않는다",
           "할 일이 없다. 긴 폼 시트의 단추가 첫 화면에 남는다"
          ],
          [
           "600px 미만 Popover 상자(`ui-popover[popover]`)는 기준 단추 아래 줄에서 좌우 16px 쪽 여백선 안에 선다(`--end`는 오른쪽 여백선, `--top --end`도 같다). 화면보다 넓은 끝 맞춤 팝오버가 x=0에 붙던 것을 막았다. 날짜·시각 펼침 상자(`ui-*__pop`)는 이 규칙에서 빠져 입력 칸 바로 아래에 붙는다",
           "할 일이 없다"
          ],
          [
           "가로 넘침 표시(`data-overflow-start`·`-end`)는 8px 넘게 넘칠 때만 켜진다(전에는 1px). 높이를 정한 표(`ui-table-wrap--scroll`)는 아래에 행이 더 있으면 `data-overflow-bottom`이 붙고 아래 32px가 흐려진다",
           "할 일이 없다. 몇 px 넘침에 「옆으로 넘겨 보아야 합니다」 안내가 붙던 것이 사라진다"
          ],
          [
           "Mermaid 틀은 두 렌더러 모두 70%까지만 저절로 줄인다(전에는 Mermaid 렌더는 한도 없음, Armatura 렌더는 70%). 더 줄여야 들어가는 그림은 100%로 두고 가로 스크롤한다",
           "할 일이 없다. 390 폭에서 61%로 줄어 13px 상자 글자가 8px 남짓이던 그림이 스크롤로 바뀐다. 700 폭에서 76%로 다 보이던 그림은 그대로다"
          ],
          [
           "상자 밖 구분선 목록의 좌우 여백 0이 서랍·대화상자·앱 틀 상세 칸 본문 목록에도 걸린다. 빼는 곳은 테두리 상자(`ui-list--card`·`ui-card`·팝오버·메뉴) 안뿐이다. 상자 밖 묶음 머리(`ui-list__heading`)도 좌우 여백이 0이다",
           "서랍·상세 칸 목록의 행 글자가 20px 왼쪽으로 와 칸 제목과 같은 x에 선다. 눌리는 행의 hover 면도 글자에 붙는다. 상자 모양으로 둘 목록은 `ui-list--card`를 단다"
          ],
          [
           "작은 빈 상태(`ui-empty--compact`)의 안쪽 여백이 16에서 0이 됐다. 아이콘이 절 제목·표 칸 글자와 같은 x에 서고 위아래 간격은 놓인 절의 간격 하나다. 목록 안에서는 행과 같은 위아래 여백(`pad-row-block`), 카드 목록·메뉴 안에서는 좌우 `pad-box-inline`이다",
           "작은 빈 상태 위아래가 16px씩 줄어든다. 상자처럼 둘 자리면 `ui-card` 안에 둔다"
          ],
          [
           "밑줄 탭의 첫 탭은 앞 여백이 0이다. 첫 글자와 밑줄이 위 제목·아래 본문과 같은 x에서 시작한다. 분할 단추(`--segmented`)는 그대로다",
           "할 일이 없다. 첫 탭 글자가 12px 왼쪽으로 온다"
          ],
          [
           "목록 앞 칸(`ui-list__leading`)의 폭이 목록 단위로 같다. 목록에 아바타가 있으면 그 지름(24·32·40·64)이 앞 칸 폭이고, 앞 표시는 칸 왼쪽에 붙는다. 앞 칸이 모두 아이콘·아바타인 목록에서는 앞 표시 없는 행의 본문(좁은 폭에서 아래 줄로 내려간 메타·동작도)이 앞 칸 폭 + 칸 사이만큼 밀려 제목이 한 x에 선다. 앞 칸에 번호 글자·사진이 있는 목록은 밀지 않는다. 좁은 폭에서 행에 바로 넣은 아바타는 위로 쌓이지 않고 첫 칸에 남는다",
           "아이콘 행의 아이콘이 가운데가 아니라 칸 왼쪽에 선다. 앞 표시 없는 행을 일부러 왼쪽 끝에 두던 목록은 다른 목록으로 나눈다. 앞 칸에 사이트가 폭을 준 요소를 넣고 앞 표시 없는 행도 제목 열에 맞추려면 그 행 본문에 앞 칸 폭 + 칸 사이만큼 여백을 직접 준다"
          ],
          [
           "인라인 코드(`ui-prose`의 `code`, `ui-code`)가 줄 안 상자(`inline-block`, `max-width: 100%`)다. 붙임표에서 꺾이지 않고(「radius- / md」) 통째로 다음 줄로 넘어가며, 줄 폭보다 긴 코드만 안에서 꺾인다. 표 칸 안의 `code`·`time`과 숫자 칸(`td.ui-table__num`)은 한 줄이다",
           "할 일이 없다. 코드가 많은 문단은 줄 끝이 조금 더 들쭉날쭉해진다. 표 칸의 긴 코드는 열을 넓히고, 모자라면 표가 가로로 스크롤된다"
          ],
          [
           "`ui-root`가 `text-wrap-style: pretty`를 물리고, 그 안의 `<time>`은 한 줄이다. 글 문단 마지막 줄에 한 어절만 남지 않고, 「10-17 / 09:12」로 갈리지 않는다",
           "날짜·시각을 `<time>`으로 감싼다. 표 칸의 「10-17 09:12」 같은 글자는 감싸야 한 줄이 된다"
          ],
          [
           "입력창 키 안내에 `ui-composer__hint--keys`가 생겼다. 입력창 폭 420px 미만·손가락 화면에서 숨는다",
           "「Enter 보내기 · Shift+Enter 줄바꿈」 안내에 `ui-composer__hint--keys`를 단다. 달지 않으면 좁은 폭에서 「줄바꿈」만 다음 줄로 떨어진다"
          ],
          [
           "표의 짧은 열이 내용 폭이다(`width: 1%`, 한 줄): 숫자 칸(`ui-table__num`)·꺾지 않는 칸(`td.ui-table__nowrap`)·배지 하나만 든 칸·펼침 단추 칸·`data-type=\"number\"`·`\"date\"` 열 머리. 남는 폭은 글 열로 가서, 상태 열 뒤가 수백 px 비던 모습을 없앴다. 오른쪽 정렬 숫자 열(`ui-table__num`) 머리의 정렬 화살표는 글자 왼쪽으로 옮겨 머리 끝과 값 끝이 맞는다(`data-type=\"number\"`만 단 왼쪽 정렬 열은 그대로)",
           "글 열이 둘 이상인 표(이름·역할, 함수·하는 일)는 남는 폭을 가질 열 머리 하나에 `ui-table__primary`를 단다. 그 열에 말줄임 글이 있으면 칸에도 단다. 짧은 열에 일부러 넓은 폭을 주던 화면은 `ui-table--fixed`와 `col`로 폭을 준다"
          ],
          [
           "원시 회색 `neutral-100`을 97.2%에서 96%로 내렸다. 밝은 테마의 `surface-sunken`·`surface-hover`·`accent-soft`가 흰 면과 1.08:1에서 1.12:1이 된다. 고른 칩·눌린 토글·고른 행·꺼진 칸이 흰 면과 거의 같아 보였다",
           "할 일이 없다. 제품이 `neutral-100` 값을 직접 적어 둔 곳이 있으면 토큰으로 바꾼다"
          ],
          [
           "어두운 테마 `bg-side`를 18.5%에서 `neutral-900`(22%)으로, `bg-side-hover`를 23%에서 `neutral-850`(24.5%)으로 올렸다. 옆 띠와 본문이 1.04:1이라 한 면으로 보였다(이제 1.12:1). 사이드바 지금 항목 알약은 `surface`에서 `surface-raised`(밝은 테마는 같은 흰 면, 어두운 테마 `neutral-800`)로 바꿔 옆 띠와 1.23:1로 띄우고 hover보다 강하게 했다",
           "제품 CSS가 사이드바 지금 항목을 `surface`로 덮어 칠했으면 `surface-raised`로 바꾼다. 어두운 테마에서 `surface`는 옆 띠와 1.07:1이라 hover보다 약해 보인다"
          ],
          [
           "새 토큰 `control-disabled`(꺼진·읽기 전용 입력 칸 바탕, 밝은 `neutral-100`·어두운 `neutral-950`)와 `surface-skeleton`(스켈레톤 덩어리, 밝은 `neutral-200`·어두운 `neutral-750`, 두 테마 모두 `border`와 같은 단계)을 더했다. 입력·선택 상자·태그 입력·여러 개 고르기·숫자·OTP·기간 입력·메시지 입력의 꺼짐·읽기 전용 바탕이 `surface-sunken`에서 `control-disabled`로, `Skeleton`이 `control-track`에서 `surface-skeleton`으로 바뀌었다",
           "제품 CSS가 꺼진 칸을 `surface-sunken`으로 칠했으면 `control-disabled`로 바꾼다. 어두운 테마에서 `surface-sunken`은 보통 칸(`surface`)과 1.07:1 이라 꺼진 칸이 보통 칸과 같아 보인다"
          ],
          [
           "꺼진 토글 단추(`ui-toggle-button:disabled`)가 회색 바탕을 잃고 글자색(`text-disabled`)만 낮춘다. 테두리 변형은 테두리를 `border`로 낮춘다. 꺼진 칸이 켜진 칸(`accent-soft`)과 같은 회색이라 켜진 것처럼 보였다. 켜진 채 꺼진 단추(`aria-pressed=\"true\"`·`aria-checked=\"true\"` + `disabled`)는 켜짐 바탕을 남기고 글자만 낮춘다(테두리 변형은 `border-strong`). 전에는 꺼짐 규칙이 이겨 켜지지 않은 꺼진 단추와 같아 보였다",
           "할 일이 없다"
          ],
          [
           "탭 안 중립 개수 원의 바탕이 `surface-sunken`에서 `surface-hover`로 바뀌었다(밝은 테마는 같은 `neutral-100`). 어두운 테마 카드 안 탭에서 원이 카드 면과 1.07:1 이라 사라졌다. 분할 탭(`ui-tabs--segmented`)에서 고르지 않은 탭의 개수 원은 `surface-pressed`다. 틀(`surface-sunken`)과 같은 값이라 원이 사라지고 숫자만 떴다",
           "할 일이 없다"
          ],
          [
           "`ActionBar`의 767px 이하 기본 좌우 여백이 `--page-gutter`(16)에서 0이 됐다. 상자·폼 안에 놓인 단추 줄의 단추가 위 글·선보다 양쪽 16px씩 들어가던 모습을 없앴다. 쪽 틀·앱 틀 본문 끝에서 부품 규칙으로 가장자리까지 나간 줄은 그대로 `--page-gutter`다",
           "직접 화면 끝까지 낸 줄이면 `padding-inline: var(--page-gutter)`를 준다. 제품 CSS의 음수 여백처럼 부품의 쪽 틀·앱 틀 규칙 밖에서 줄을 넓히면 단추가 화면 가장자리에 붙는다. 상자·폼 안에 둔 줄은 할 일이 없다"
          ],
          [
           "폭을 푼 쪽(`ui-page[data-width=\"full\"]`)의 내용 폭 상한이 `content-max + 2 × side-width`(1680)다. 넓은 화면에서는 좌우 여백이 같게 늘어난다. 2560px에서 `TemplateTable`의 표가 화면 끝까지 퍼져 상품 열 뒤 1,500px이 비었다(이제 표 561~2239). 앱 틀 안 쪽은 앱 틀 본문 폭이, `TopNav` 아래 쪽은 막대 안쪽 폭이 같은 상한을 따라 막대 제목과 쪽 제목이 같은 x에 선다",
           "넓은 화면에서 표가 끝까지 퍼지기를 바랐으면 그 쪽에 `padding-inline: var(--page-gutter)`를 직접 준다"
          ],
          [
           "붙는 폼 동작 줄(`ui-form-layout__actions--sticky`) 위에 `space-24` 높이의 바탕색 흐림이 생겼다. 줄 바로 위에서 입력 칸이 잘린 채 멈춰 보였다",
           "할 일이 없다"
          ],
          [
           "본문 폭(1200)보다 넓은 쪽(`ui-page[data-width=\"full\"]`, 2560 화면에서 1680)의 표는 남는 폭을 한 열(`ui-table__primary`)에 몰지 않고 열마다 내용 폭에 비례해 나눈다. 2560에서 `TemplateTable` 상품 열이 이름 뒤로 약 1,000px 비고 짧은 열이 오른쪽 끝에 뭉쳤다. 1200 화면과 보통 쪽은 그대로다",
           "넓은 쪽에서도 한 열이 남는 폭을 다 갖기를 바라면 그 열에 `col` 폭을 주는 고정 배치(`ui-table--fixed`)로 바꾼다"
          ]
         ]
        }
       ],
       "count": 39
      },
      {
       "title": "새로 생긴 것",
       "id": "next-2",
       "blocks": [
        {
         "t": "ul",
         "items": [
          {
           "blocks": [
            {
             "t": "p",
             "text": "**claude.ai 페이지 운영 중단(2026-12-08):** claude.ai에 올려 저장소와 맞추던 디자인 시스템 페이지를 더 갱신하지 않는다. 공개 [문서 사이트](https://yjun1806.github.io/armatura/examples/sample-site/system/)가 GitHub Pages로 `main`을 그대로 보여 주기 때문이다. 동기화 안내 `SYNC.md`와 페이지 목차 파일 `artifact/design-system.json`을 지우고, 「바꾼 뒤 할 일」과 「판 번호와 따라잡기」는 `CONTRIBUTING.md`로 옮겼다. `USING.md`에 공개 주소에서 `dist/armatura.css`·`armatura.js`를 받는 법을 더했다. 그대로 복사해 돌리는 명령이 지금 `main`의 커밋을 `SHA`에 담아 raw 주소로 두 파일을 받으므로, 파일 첫 줄에 적는 커밋이 받은 파일과 맞는다. 견본 테마 주소(`themes/<id>.css`, `dist/` 밖)도 그대로 적었고, 목록 카드(`Catalog`)의 이름은 문서 사이트의 그 컴포넌트 쪽으로 잇는다. 아티팩트를 만들 때 Armatura 페이지를 디자인 시스템으로 고르던 단계는 지웠다 — 고른 합본을 인라인으로 넣는다(`USING.md` 「아티팩트에서」)."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**템플릿 크게 보기 대화상자와 「Template」 없는 이름(2026-12-08):** 문서 사이트 템플릿 쪽 카드와 템플릿 상세의 「크게 열기」가 새 탭 대신 거의 화면 전체의 대화상자로 `preview.html`을 연다(상하좌우 여백 24px, 390px 에서 화면 전체, 머리 줄에 폭 넓게·태블릿·390 · 테마 · 새 탭에서 열기 · 놀이터에서 열기 · 닫기, 주소 `#preview=`로 공유·뒤로 가기). 이를 위해 Dialog 에 `ui-dialog--full`(거의 화면 전체)과 머리 도구 자리 `ui-dialog__tools`를 더했다. 패턴 쪽 절 끝 「화면 견본」 링크도 같은 대화상자를 연다. 화면에 보이는 템플릿 이름은 폴더 이름에서 「Template」을 뗐다(TemplateDashboard → Dashboard, 패턴 쪽 링크 포함). 템플릿 상세의 탭 제목에는 「템플릿」을 붙여 같은 이름의 부품 쪽(Calendar·Chat·Table)과 가른다. 폴더 이름과 주소의 `name=`은 그대로다. 시험은 `node tools/capture/test-templates-page.mjs`다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**샘플 사이트 설명 화면 그림(2026-12-08):** 문서 사이트 샘플 쪽의 사이트 설명(`samples.html?site=<폴더>`) 맨 위 그림이 카드용 880×550을 늘려 쓰지 않고 2040×1275 그림(`<폴더>-<테마>-large.jpg`)을 쓴다. 그림 틀이 최대 약 1020px이라 1440px 이상에서 1.16배, 2배 화면에서 2.3배로 커져 글자가 뭉개지던 것을 없앴다. `tools/capture/sample-thumbs.mjs`가 1200×750 화면을 2배로 한 번 찍어 두 크기를 함께 만든다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**Armatura 상징(2026-12-08):** 위와 옆을 감싸는 굵은 ㄱ(뼈대, 잉크색)과 남은 자리를 채우는 본문 면(체리 키 색 `brand-400` #E64885)으로 된 상징을 `docs/brand/`에 두었다(48 격자, ㄱ 굵기 12·틈 5). `mark.svg`(ㄱ이 `currentColor`)·`mark-light.svg`·`mark-dark.svg`·`favicon.svg`(시스템 테마로 ㄱ 색이 바뀐다)와 PNG 여섯 장(`png/`: 파비콘 16·32, apple-touch 180, 512 투명·흰 바탕·어두운 바탕용). PNG는 `node tools/capture/brand-png.mjs`가 SVG에서 굽는다. 문서 사이트 위 막대 상표가 「상징 24px + 이름」이 되고, 문서 사이트의 모든 쪽과 샘플 묶음 첫 쪽(문서 사이트로 넘기는 쪽)에 파비콘이 붙었다. README 머리가 GitHub 테마를 따라 바뀌는 상징을 보인다. 쪽 검사 「상표와 쪽 제목」은 상표 시작을 첫 글자 대신 첫 잉크(상징 svg의 왼쪽 끝)로 잰다. 쓰는 법은 `docs/brand/README.md`."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**영역 틀·폭 선·조립 예시·틀 검사(2026-12-08):** `ui-frame`(영역 여섯을 4열 × 4행 격자에 놓고 틀 폭으로 접기 `over`·`stack`·`swap`·서랍, 스크롤 주인, 붙기를 맡는 틀)과 `ui-lines`(쪽 여백·본문 최대 폭을 `bleed`·`content`·`text` 세 줄 이름으로 주는 폭 선), 쌓임 토큰 `z-stick` 10·`z-head` 20·`z-panel` 30을 더했다. `examples/layouts/`에 조립 예시 아홉(앱·옆 칸·메일·편집기·대화·문서·랜딩·가입·대화상자)을 두고 캡처에 `Layout-*`로 넣었다. 캡처 경고 「영역 겹침」·「접기 일치」·「뜬 면이 맨 위」·「선 맞춤」과 날 z-index 검사(`tools/capture/zindex.mjs`)를 더했다(모두 경고, 관문 승격 시점은 `docs/layout.md`). 구조와 새 배치를 만드는 법은 `docs/layout.md`에 있다. 기존 `AppShell`·`Page`는 그대로 둔다. 탐색 서랍은 열면 포커스를 서랍 안 현재 항목으로 옮기고 Tab을 서랍 안에 가두며, Esc로 닫으면 연 단추로 포커스를 돌려준다(`tools/capture/test-frame-checks.mjs`가 조립 예시 일곱 개에서 시험한다)."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**나란한 절의 본문 윗선 맞추기와 절 안 짧은 본문(2026-12-08):** `ui-grid--align-heads`는 같은 줄 절(`ui-section`)이 머리 행·본문 행을 함께 써(subgrid) 한쪽 머리에만 단추·두 줄 설명이 있어도 목록·표 상자가 같은 높이에서 시작한다(소담 공방 오늘 현황 아래 두 열이 20px 어긋나던 것) 본문 상자는 제 내용 높이에서 끝난다(짧은 목록이 옆 표 높이까지 늘어나 아래 73px가 비던 것). 쪽 검사 「나란한 절 윗선」은 본문 상자가 내용보다 8px 넘게 긴 것도 경고한다. `ui-prose--nested`는 상세 칸·서랍의 「설명」 절처럼 절 제목 아래 놓인 글의 제목을 label 크기로 낮춰 절 제목보다 커지지 않게 한다(한마당 이슈 상세)."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**샘플 사이트 화면 구성 판정(2026-12-08):** 쪽 검사 「제목 순서」(관문)가 절 제목과 그 절 본문 안 글 제목을 견준다. 경고 「나란한 절 윗선」(격자 한 줄 두 절의 본문 윗선이 2px 넘게 어긋남)·「오류 요약 순서」(요약 링크의 칸이 문서 순서가 아님)를 더했다. 「제목 되풀이」는 앱 틀에서 상단 막대 h1 대신 본문 칸의 쪽 제목을 보고, 상세 맨 위 상태 줄의 배지도 알림 제목과 견준다. `node tools/capture/test-site-layout.mjs`가 시험한다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**소담 공방·살림·한마당·모아 가입 화면 구성(2026-12-08):** 소담 공방 설정에 쪽 제목 「설정」과 가운데 한 열, 상점 닫기를 설정 행 꼴로 바꿨다. 오늘 현황의 세 목록을 카드 목록 하나로 통일하고, 출고할 주문이 없으면 머리 단추를 빼되 두 절은 나란히 둔다(목록을 본문 폭 전체로 펴면 2560px에서 상품 이름과 수량이 1,100px 떨어진다). 주문 상세 알림 제목은 배지를 되풀이하지 않고 다음 할 일을 말하며, 환불 주문의 상품 줄은 「반품됨」, 환불 금액 옆에 차액 까닭을 적는다. 살림은 상단 막대도 상표 「살림」을 쓰고, 오류 상태에서도 프로필 자리를 남기며, 두 알림을 같은 채운 꼴로 맞췄다. 한마당 일정은 달력에 마감 점을 달고 같은 말을 되풀이하던 「이달 마감」 표를 걷었다. 보드 열의 「N개 더 보기」는 보조 단추라 열 폭을 채운 채 글자가 가운데에 서도 줄 시작선 판정에 걸리지 않는다. 세 앱 틀 사이트의 오류·빈 화면은 쪽 제목을 화면 이름으로 남긴다. 모아 가입 오류 요약은 칸 순서이고, 칸 아래 오류 문장은 도움말을 되풀이하지 않고, 칸 아래 오류 문장은 칸 안 예시 글(placeholder)도 되풀이하지 않는다. 전화번호 검사는 줄 바꿈 없는 하이픈(U+2011)·대시를 붙여 넣어도 구분 기호로 지운다. 소담 공방 주문 상세 알림 문구는 상태 사전(`catalog.js`) 한곳에 두고, 상점 잘못 반품은 수량 2개 이상 줄을 「1개 반품됨」으로 적는다. 한마당 팀원 쪽의 첫 절 이름은 쪽 제목을 되풀이하지 않고 「참여 중」(옆 절 「초대 대기」와 짝)이다. 소담 공방 설정의 메일 형식 오류는 도움말의 「메일 주소」를 되풀이하지 않고 고칠 것(「@ 뒤 도메인까지」)을 말한다. 쪽 검사의 첫 묶음 제목 되풀이는 앱 틀에서 머리 막대 제목과도 견준다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**상태 화면 규칙과 가운데 한 열 쪽(2026-12-08):** 빈 상태·오류 화면도 쪽 머리(쪽 제목·설명·주 동작)는 정상 화면과 같게 두고 목록 자리에만 `EmptyState`를 넣는다는 규칙을 `patterns.md` 「빈·불러오는 중·오류 세 상태 고르기」, `EmptyState`·`Page` README에 적었다. 한 열 폼처럼 좁은 내용만 있는 쪽에 다는 `.ui-page[data-width=\"narrow\"]`(쪽 머리와 본문을 `measure` 한 열에 담아 가운데에 둔다)를 더하고 커뮤니티 글쓰기·랜딩 가입·`TemplateForm`에 달았다. 1200·1440·2560px에서 좌우 여백이 같다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**쪽 검사 셋(2026-12-08):** `auditPage`에 경고 「제목 되풀이」(빈 상태가 보이는 쪽의 제목이 상태 문장이거나 빈 상태와 같은 말을 하거나 쪽 제목이 없다, 머리 배지와 알림 제목이 같은 말이다)·「바닥글 위치」(쪽이 창보다 짧은데 바닥글 아래가 100px 넘게 빈다)·「그림 틀 빈칸」(비율 틀 안 사진이 틀을 다 채우지 못하거나 늘어난다)을 더했다. 「상표와 쪽 제목」은 가운데 한 열 쪽에서 좌우 여백이 같은지 잰다. `tools/capture/test-page-state.mjs`가 양성·음성을 시험한다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**미리보기 견본 틀 통일(2026-12-08):** 부품 미리보기의 견본 묶음 사이를 `gap-section` 하나로 맞췄다(57개 미리보기가 16·24·30·60px로 흩어져 있었다). 견본 이름표(`pv-cap`)는 견본 위의 `div`다. Switch 「설정 목록」 이름표가 `span`이라 스위치 옆에 붙던 것, Timeline 「기록 추가」 단추가 이름표 위에 서던 것, Divider 조작 단추가 견본 아래 굵은 글자처럼 남던 것을 고쳤다. Card·FormLayout 밀도 견본은 위 견본과 같은 최대 폭(480·720)이고, Pagination 마지막 견본도 같은 768 틀 안이다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**미리보기 선택 상자 화살표:** Stack·Cluster·Grid·FormLayout 미리보기의 선택 상자에 아래 화살표(`caret-down`)를 넣었다. Stack·Cluster 「정렬」 기본 항목은 빈 값 대신 실제 값(`stretch`·`start`)이라 자리 글자처럼 옅게 보이지 않는다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**미리보기 견본 내용:** Table·DataTable 밀도 견본의 「상태」 열은 배지만, 「초대 다시 보내기」는 동작 열, 아바타는 선택 표의 사진 열에 둔다(열 이름과 값이 어긋났다). List 밀도 견본의 두 번째 「배송 지연」은 「운송장 미등록」, FormLayout 밀도 견본의 역할 칸 묶음 이름은 「권한」이다. MobileNav 본문 제목은 막대 제목을 되풀이하지 않는다(「홈」 → 「오늘 할 일」). Progress 마지막 견본의 설명 문장을 이름표로 옮기고 칸 이름은 「교통비」다. Stat 셋째 견본 설명이 16px 본문 글자로 보이던 것(이름표 규칙 없음)을 고쳤다. Diagram 설명은 「굵은 선으로 그린 경로」, Alert 테두리 변형 이름표는 600px 미만 모습까지 적는다. StatusBar 표 아래에 여섯 상태 범례를 더했다. FilterBar 좁은 틀 자리 글자는 「주문 찾기」다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**미리보기 견본 배치:** NumberInput·OtpInput·Combobox·MultiSelect·TagInput 견본 칸은 이름표·부품·결과 줄을 부모 격자 행에 맞춰(subgrid) 이름표 줄 수가 달라도 입력 칸 윗선이 한 줄에 선다(16px 계단). Toolbar 편집기 견본은 막대와 글 칸이 테두리 하나 안에 있다(맞닿은 두 줄 테두리). Timer 견본 틀은 내용 폭이라 카드 안 오른쪽만 비지 않는다. Text의 줄 수 자르기·숫자 정렬, TableOfContents의 좁은 폭 두 견본은 나란한 두 칸이다. Card 상품 카드는 390px에서도 2열(칸 최소 160px). Chart의 항목 적은 차트(4~6개)는 두 칸에 나란히 둔다. Icon 타일 최소 폭이 152px라 이름이 한 줄이다. StatusDot 상태 일곱은 6열 격자 대신 줄바꿈 줄이다. TableOfContents 견본 본문 소제목이 위·아래 문단 사이에 떠 있던 것(남는 높이 분배)을 고쳤다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**Markdown 견본 그림:** `components/Markdown/deploy-stages.svg`의 세 상자에 「빌드」「시험」「승인」 글자와 화살표를 넣었다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**쪽 검사 「select 화살표 없음」(관문)·견본 묶음 사이:** `auditPage`가 `ui-select-wrap`에 아래 화살표(`ui-icon`·그린 `svg`)가 없으면 샘플과 미리보기 모두에서 실패로 센다. 「같은 관계의 다른 단계」는 부품 미리보기에서 견본 묶음 사이를 잰다 — 가장 바깥 그릇은 `gap-section` 하나, 안쪽 그릇은 값 하나다. `test-page.mjs`에 양성·음성 시험을 더했다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**Chart 미리보기 나란한 칸(2026-12-08):** 두 칸 짝을 생김이 같은 차트끼리 다시 지었다. 「질감과 범례」는 「누적 막대」(범례 있는 세로 막대끼리), 「한 계열 막대」는 「상태 글자」(범례 없는 한 계열 막대끼리, 둘 다 `height: 200`)와 선다. 「누적 비율 막대」는 가로 막대라 한 줄 폭을 다 쓴다. 이름표 줄은 subgrid로 맞춰, 「질감 켜기」 단추가 한 칸에만 있어도 두 카드 윗선이 같다. 전에는 카드 윗선이 43px, 아랫선이 36~100px 어긋났다. 숫자·OTP·콤보·다중 선택·태그 입력 미리보기의 짧은 이름표는 이름표 줄 아래에 붙어 제 입력 칸과 8px 거리다(전에는 35px)."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**쪽 검사 「나란한 견본 윗선·아랫선」:** 「같은 관계의 다른 단계」가 부품 미리보기에서 한 줄에 나란히 선 견본의 주 상자(테두리를 두른 바깥 상자 중 가장 높은 것) 윗선을 견준다. 1px 넘게 다르면 실패다. 120px 이상인 판은 아랫선도 견준다. `test-page.mjs`에 양성 둘·음성 둘을 더했다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**「줄 맨 앞 아이콘」 판정이 칸 폭 단추를 빼게 함:** 담은 상자 폭을 다 쓰고 글자가 가운데인 단추(workspace 보드 칸 맨 아래 「17개 더 보기」)를 줄 맨 앞 글자로 보고 실패로 세던 것을 뺐다. 같은 폭이라도 글자가 왼쪽에 붙어 들어가 있으면 여전히 잡는다. `test-icon-start.mjs`에 양성·음성을 하나씩 더했다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**문서 사이트 위 막대(2026-12-08):** 문서 사이트(`system`)의 겉 틀을 `AppShell`에서 `TopNav --full` + `ui-page-shell`로 바꿨다. 위 막대는 왼쪽 상표, 화면 한가운데 구역 링크 여섯(문서·컴포넌트·템플릿·테마·놀이터·샘플, 지금 구역은 `text` 600 + 밑줄), 오른쪽 검색·테마 아이콘 단추와 알약 「시작하기」다. 왼쪽 탐색은 지금 구역의 묶음만 보이고, 쪽이 하나뿐인 테마·놀이터는 왼쪽 탐색 없이 좌우 여백이 같다. 1023px 이하에서는 메뉴 단추 하나가 구역 링크와 지금 구역 나무를 서랍으로 열고, 연 채 창을 넓히면 서랍이 닫힌다. 이를 위해 `ui-top-nav--center`(1fr auto 1fr 세 칸, 창 폭 1023px 이하 접힘 — 왼쪽 탐색과 같은 기준이라 스크롤 막대가 폭을 차지해도 둘이 함께 접힌다, 구역 링크의 `aria-current=\"true\"`), `ui-page-shell--fold-lg`와 탐색 칸 없는 `ui-page-shell`, `ui-btn--pill`, `ui-tooltip--end`를 더했다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**조사 고르기(2026-12-08):** `Armatura.format.particle(낱말, \"은/는\")`이 받침에 맞춰 「은/는」「이/가」「을/를」「과/와」「으로/로」 가운데 하나를 붙인다(「으로/로」는 ㄹ 받침도 「로」). 조사만 돌려주는 `Armatura.format.josa`도 있다 — 낱말과 조사 사이에 따옴표가 낄 때 쓴다. 상점 샘플의 「국그릇은(는)」「상품을(를)」, TagInput 검증 문구 셋(“…”은(는)), Drawer 뒤로 단추의 `aria-label`(「(으)로 돌아가기」), Diagram 자동 설명, ButtonGroup·BottomSheet 미리보기, community 글쓰기의 태그 검증·고정 글 토스트를 이것으로 바꿨다. `copy.md` 날짜·숫자 꼴 표에도 적었다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**쪽 검사 둘(2026-12-08):** `auditPage`에 경고 「조사 겹쳐 적기」(보이는 글자에 「은(는)」처럼 조사 둘을 함께 적었다)와 「홀로 꺾인 단추」(감싸는 flex 줄의 마지막 단추만 다음 줄에 홀로 떨어졌다)를 더했다. 이 둘은 열린 대화상자·바닥 시트·토스트 안도 본다(처음에는 떠 있는 층을 빼서 실제 사례인 나가기 대화상자 단추 줄과 장바구니 토스트를 놓쳤다). 경고 「빈 상태 주 단추」(빈 상태 안 주 단추와 쪽 머리 주 단추가 함께 보인다)도 더했다. `tools/capture/test-page-copy.mjs`가 양성 아홉·음성 열셋을 시험하고, 캡처에 안 나오는 글자는 소스 문자열에서 「은(는)」꼴이 0건인지 본다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**만든 파일 최신 시험(2026-12-08):** `tools/capture/test-built-fresh.mjs`가 빌드 셋을 다시 돌려 `components/bundle.*`·`dist/`·문서 사이트 `data.js`·`component-docs.js`·`playground-data.js`가 소스와 맞는지 본다. 문서 사이트 데이터를 다시 만들지 않아 README 조사 규칙과 부품 쓰는 곳 목록이 빠졌던 일을 막는다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**샘플 사이트 반대 검토 반영(2026-12-08):** community 신고·차단 대화상자의 보통 길이 별명은 「망원필름 님을 차단할까요?」 한 줄에 서고, 제목 칸보다 긴 별명만 말줄임한다(별명을 늘 블록으로 두어 짧은 별명도 두 줄로 갈렸다). 빈 게시판은 빈 상태 단추를 빼 쪽 머리 「글쓰기」만 주 단추로 둔다(한 게시판만 빈 경우는 보조 단추 「이 게시판에 글쓰기」). booking 결제 단계 본문에서 「결제 금액」을 빼 요약 카드·결제 단추와 세 번 겹치지 않게 했고, 시간 바꾸기 선택지는 묶음 제목이 말한 날짜를 되풀이하지 않는다. store는 수저받침을 「화병과 소품」으로 옮겨 그 분류에 상품이 하나만 남지 않게 했고, 상점에서 빼 둔 향꽂이(P13) 주소는 다른 상품 사진 대신 「지금은 판매하지 않는 상품입니다」를 보인다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**샘플 사이트 blog·booking·community·store 화면 정리(2026-12-08):** blog는 옆 칸 태그를 개수 붙은 칩으로, 표지 사진을 글마다 다르게, 오류 쪽에 쪽 머리를 남겼다. booking은 휴대폰에서 조건 칸을 요약 단추 하나로 접고 결과를 가로 카드로 놓았다. 상세 쪽 예약 칸을 휴대폰에서 제목 바로 아래로 올리고, 모든 시간이 찬 수업은 빈자리 알림 단추만 둔다. 예약 단계의 행동 줄을 「이전」 왼쪽·주 단추 오른쪽으로 맞추고, 내 예약의 시간 바꾸기를 열린 시간대 고르기로 바꿨다. community는 오류 쪽에 쪽 머리를 남기고, 신고·차단 대화상자 제목에서 긴 별명을 한 줄 말줄임으로 떼고, 「저장하지 않고 나가기」를 테두리 단추로 낮추고 600px 미만에서 단추 셋을 세로로 쌓았다. 남의 프로필 「…」 단추는 좁은 폭에서도 머리 오른쪽 위에 둔다. store는 상품 사진을 이름에 맞는 그릇·잔으로 다시 고르고, 맞는 사진이 없는 향꽂이를 목록에서 빼 12개(2·3·4열 모두 마지막 줄이 찬다)로 맞췄다. 적용한 쿠폰 줄의 「쿠폰 빼기」는 배지와 같은 줄 끝에 고정하고, 각인 상품에도 휴대폰 폭 「새길 글자」 요약 줄을 두었다. 상품 목록 오류 쪽에도 쪽 머리를 남긴다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**공용 부품 단독 결함 고침(2026-12-08):** TopNav 프로필 원을 `<a>`로 감싸도 글자가 기본 링크 파랑·밑줄을 받지 않는다(`ui-top-nav__avatar`에 `color: inherit; text-decoration: none`). CodeBlock은 `nohighlight`·`plain`을 「텍스트」로, 목록에 없는 언어는 첫 글자만 대문자(`rust` → Rust)로 보인다. Chat 시각(`ui-chat__time`)이 고정폭 대신 본문 글꼴 + `tabular-nums`다. CommandPalette 입력 아래 선이 포커스 때 2px 잉크 선으로 바뀌지 않는다. 켜진 채 꺼진 Switch는 트랙이 `border-strong` 회색이다. 강조 인용(`ui-blockquote--pull`)은 기호와 본문 시작선이 기본 인용과 같고 줄바꿈이 `pretty`다. AspectRatio 칸 바로 뒤 `figcaption`은 `space-8` 띄운다. Section·TemplateListDetail 미리보기의 구분선 위 간격과 표 잘림을 고쳤다. 디자인 시스템 문서의 글자 쪽 견본은 토큰 변수로 그려 휴대폰에서 좁은 폭 값으로 보이고, 랜딩 첫 화면의 차례 번호는 손으로 적은 32px 대신 `display` 단계다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**캡처 판정 여섯:** 모든 캡처에서 「떠 있는 층과 기준」(열린 `Armatura.float` 층이 기준 요소를 덮거나, 기준과 가로로 겹치지 않는 칸에 뜨거나, 화면 왼쪽·오른쪽 끝에 붙음 → `float-anchor` 실패), 「대화상자 발이 본문을 덮음」(스크롤 없는 대화상자에서 발 위 끝이 앞 형제 아래 끝보다 위 → `foot-cover` 실패), 「켜진 아이콘 칠 면적」(켜진 토글의 `fill` 아이콘이 잉크 상자의 75% 초과 → `filled-icon` 실패), 「ui-* 안 기본 링크 색」(`rgb(0,0,238)`·`rgb(85,26,139)` → `link-color` 실패), 「프로그램 포커스 링」(`tabindex=\"-1\"` 포커스 자리에 윤곽 → `program-focus-ring` 실패)을 본다. 샘플 쪽 관문 「390px 수렴」은 600px 미만에서 좁은 폭 `display`(31px)보다 큰 글자도 잡는다. 시험은 `tools/capture/test-audit-marks.mjs`."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**상태 면 대비 검사:** `tools/capture/capture.mjs`가 모든 폭·두 테마에서 고른·지금·눌린 요소, 꺼지거나 읽기 전용인 입력 칸, 그 안 태그·배지의 바탕이 이웃 면과 1.1:1 이상인지 잰다(1px 고리가 있으면 통과, 꺼진 칸의 테두리는 고리로 치지 않는다). 미달이면 실패(`state-surface`)다. `scripts/check_contrast.py`도 같은 하한으로 토큰 짝 여덟(`control-selected`/`surface-sunken`, `accent-soft`/`bg`·`surface`, `control-disabled`/`surface`, `bg-side`/`bg`, `surface-skeleton`/`bg`·`surface`·`surface-raised`, `surface-raised`/`bg-side`, `surface-hover`/`bg`·`surface`·`surface-raised`, `surface-pressed`/`surface-sunken`)을 잰다. 같은 목록 안 상태 세기 순서도 본다: 사이드바 지금 알약이 hover 바탕보다 옆 띠와 덜 갈리면 실패다(`check_contrast`의 `SIDE_ORDER`, 캡처의 「지금과 hover 순서」). 중립 개수 원이 놓인 면과 같은 회색이어도 실패다(「개수 원」). 켜진 채 꺼진 형제는 「꺼짐과 고름」에서 뺀다. 시험은 `tools/capture/test-state-surface.mjs`."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**어두운 테마 상태 구별:** 분할 탭(`ui-tabs--segmented`)의 고른 알약이 `surface` 대신 `SegmentedControl`과 같은 `control-selected`다(어두운 테마 틀과 1.07:1 → 2.04:1). 휴대폰 메뉴(`MobileNav`)의 현재 쪽에 1px `border` 고리를 더했다(어두운 테마 `accent-soft`가 메뉴 면 `surface-raised`와 같다). 꺼진·읽기 전용 `TagInput`·`MultiSelect` 칸 안 태그는 바탕을 지우지 않고 흰 면(`surface`)으로 띄운다. 고른 행·지금 행 위 중립 배지는 흰 면(밝은 테마)에 1px `border` 고리다. 겹친 아바타 묶음(`ui-avatar-stack`)의 얼굴에 안쪽 1px `border` 선을 더해, 밝은 테마에서 흰 고리만으로는 붙어 보이던 얼굴을 가른다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**쪽 검사 「열 폭 불균형」(관문)·「표 가로 스크롤」·「열 머리 정렬선」(경고):** 한 열이 절반 넘게(48px 이상) 비는데 다른 열 글이 두 줄로 꺾이거나 말줄임으로 잘리면 실패다. 1200px 이상에서 표 감싸개가 가로로 밀리면 경고이고(첫 열 고정 표는 뺀다), 읽는 글 표 감싸개(`ui-prose__scroll`)는 모든 폭에서 본다. 열 머리 글자의 시작(오른쪽 정렬 열은 끝)이 값들이 선 선과 2px 넘게 어긋나면 경고다. `capture.mjs`는 부품 미리보기의 밝음 1200·390에서도 표 판정 다섯(칸 빈칸·긴 짧은 칸·열 폭 불균형·표 가로 스크롤·열 머리 정렬선)을 「절 안 시작선」 판정과 함께 돌리고, 「열 폭 불균형」은 미리보기에서도 실패다. 시험은 `tools/capture/test-page.mjs`."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**DataTable 열 폭:** 숫자·날짜 열(`data-type`) 칸에 `ui-table__nowrap`을 달아 「12-07 / 20:56」처럼 감기지 않는다. 남는 폭을 가질 열이 있는 표는 거르기·탭을 바꿔도 짧은 열이 한 번 넓어진 폭 아래로 줄지 않는다(창 폭이 바뀌거나 글꼴을 다 받으면 다시 잰다. 대체 글꼴 폭을 잠그지 않는다). 펼친 하위 표의 첫 칸 글자는 부모 이름 칸의 글자(썸네일 뒤)에 맞춘다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**읽는 글 표(`ui-prose__scroll`):** 600px 미만에서 긴 열 머리가 낱말 단위로 꺾여, 한 줄 머리가 열을 넓혀 옆 열 값을 「주말 / 전날 / 밤」처럼 꺾던 모습을 없앴다. 칸 하한 폭은 두지 않는다(네 열 표가 358px 칸에 들어간다). 가로로 넘치면 오른쪽 끝에 그림자가 생기고 끝까지 밀면 사라진다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**쌓기 표 이름표:** 값이 빈 `block` 칸은 이름표와 함께 숨는다. 1행 제목 칸에도 `data-label`을 달 수 있다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**샘플 표 정리:** 대시보드 「나에게 배정된 이슈」에서 우선순위 열을 빼 520px 칸에 맞췄다. API 참조 매개변수 표는 기본값을 설명 아래 보조 줄로 옮겨 세 열로 줄이고 설명 열이 남는 폭을 갖는다. API 함수 목록 표는 「하는 일」 열 하한을 96px로 내리고 「생긴 버전」 머리를 「버전」으로 줄여 1200px 본문 606px 칸에서 끝 열이 잘리지 않는다. 팀원 표의 현지 시각 보조 줄을 「베를린 · 8시간 늦음 · 업무 외」로 줄였다. 문서 사이트 「쓰는 부품」 표는 쌓기 표다. 요금제 비교 표의 요금제 열은 가운데 정렬이다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**줄 맨 앞 바탕 없는 단추의 시작선(`ui-flush-start`):** 바탕 없는 단추(아이콘 도구 단추, 테두리 없는 토글)는 아이콘이 단추 가장자리에서 12px쯤 들어가 있어, 줄 맨 앞에 두면 위 글보다 들어가 보였다. 단추가 그 차이를 `--_flush`로 알려 주고, `ui-flush-start`를 단 단추는 그만큼 음수 `margin-inline-start`를 받아 아이콘의 왼쪽 끝이 시작선에 선다. 바탕·테두리 있는 단추는 0이다. `Composer` 도구 줄 첫 단추(아이콘이 입력 글자 x에 선다, 좁은 폭에서도 보이는 크기 32px. 좁은 폭·손가락 화면에서는 도구 단추 사이를 20px 띄워 이웃 누름 범위가 겹치지 않는다), 좁은 `List` 행에서 아래 줄로 내려간 첫 동작 단추, `TopNav` 메뉴·끝 단추가 이 값을 쓴다. `ToggleButton`·`Tooltip`·`Badge` 미리보기와 커뮤니티 샘플 댓글의 추천 토글(손으로 준 -8px 대신)도 맞췄다. 줄 맨 앞 아이콘의 말풍선은 `ui-tooltip--start`로 앵커 왼쪽 끝에 맞춘다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**`Mermaid` 머리줄 도구 묶음:** 확대·축소·맞추기·복사 묶음이 머리줄 오른쪽 끝에 선다(`margin-inline-start: auto`). 좁은 폭에서 다음 줄로 감기면 전에는 왼쪽에 붙어 축소 아이콘이 제목보다 14px 들어가 보였다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**`TopNav` 미리보기 본문 여백:** 본문이 막대 안쪽과 같은 식(`max(page-gutter, (100% − content-max) ÷ 2)`, 틀 767px 이하는 좁은 쪽 여백)을 써서 상표와 쪽 제목이 같은 x에서 시작한다(전에는 49 · 33)."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**캡처 판정 「줄 맨 앞 아이콘」(`auditIconStart`):** 밝음 1200·390px의 모든 화면에서 바탕 없는 단추가 줄 맨 앞에 있고 아이콘·글자의 왼쪽 끝이 줄 시작선보다 0.5px 넘게 들어가 있으면 캡처 실패(`icon-start`)다. 쪽 검사 「상자 안 글자 시작」도 첫 내용이 아이콘이면 글리프의 왼쪽 끝을 잰다. 거꾸로 더 당겨진 것(이미 맞은 단추에 음수 여백을 또 줘 아이콘이 시작선 밖으로 나감, 줄 맨 앞이 아닌 단추에 `ui-flush-start`를 달아 앞 요소와 겹침)도 실패다. 시험은 `tools/capture/test-icon-start.mjs`."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**캡처 판정 「누름 범위 겹침」(`auditHitOverlap`):** 밝음 390px의 모든 화면에서 같은 줄 이웃 단추의 누름 범위(`::after`로 넓힌 44px)가 한 단추의 보이는 면까지 겹치면 캡처 실패(`hit-overlap`)다. 보이는 면을 눌러도 옆 단추가 잡히는 배치를 막는다. `Composer` 미리보기 첫 견본에 도구 단추 둘(파일·사진)을 둬 이 경우를 캡처에 드러낸다. 시험은 `tools/capture/test-hit-overlap.mjs`."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**화면 견본 넷(갤러리·긴 글·소개·요금제):** `TemplateGallery`(분류 거르기 · 정사각 사진 격자 · 크게 보기 대화상자, ←·→로 넘김), `TemplateArticle`(`data-width=\"read\"`로 가운데 선 읽는 쪽 · 오른쪽 목차 · 글 끝 글쓴이 카드), `TemplateProfile`(머리글자 아바타 머리 · 활동·맡은 일·소개 탭 · 팀·연락 카드), `TemplatePricing`(결제 주기 전환 · 세 칸 · 기능 비교표 · 자주 묻는 질문). README 둘째 줄에 분류 주석(`<!-- template: category=… -->`, 갤러리는 `gallery`, 나머지는 `content`)이 있고 썸네일이 있다. 사진은 샘플 사이트 공용 사진(`examples/sample-site/shared/images.js`)에서 읽는다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**읽는 글 코드 상자 간격:** `ui-prose` 안의 감싸지 않은 `pre`가 `margin-block: 0`으로 흐름 간격(`gap-block`)을 지워, 표·문단 바로 뒤 코드 상자가 붙었다. 이 0을 지웠다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**목차 기준선:** `TableOfContents`가 지금 절을 고르는 선에 절 제목의 `scroll-margin-top`을 더한다(`data-offset`을 적은 목차는 그대로). 목차 링크로 간 제목은 `scroll-padding-top` + `scroll-margin-top`(상단 막대 56 + `ui-prose` 제목 24 = 80px)에 멈추는데 기준선은 64px이라, 방금 누른 절 대신 바로 앞 절이 지금 절로 표시됐다. 목차 격자 칸을 `minmax(0, 1fr)`로 상자 폭에 묶어, 접힌 목차 단추의 지금 절 이름이 길면(`scheduleRecurringReminderWithTimezoneAwareness`) 말줄임으로 줄고 390px 쪽을 가로로 밀지 않는다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**README 「쓰지 않을 때」 소제목:** 부품 README의 「언제 쓰나」 절이 `### 쓰지 않을 때` 소제목으로 쓸 때와 쓰지 않을 때를 가른다(부품 90개). 문서 사이트 상세는 이 소제목이 있는 부품만 「쓸 때」「쓰지 않을 때」 두 묶음으로 보이고, 없는 부품(표·문단 하나로 된 절)은 차례 그대로 둔다. 글을 읽어 짐작하지 않는다. 그 밖의 `###` 소제목(Diagram 「그리기 전에」)도 「쓸 때」와 같은 층의 제목으로 보인다. 쓰지 않을 때가 따로 없는 부품은 절 첫머리에 `<!-- 쓰지 않을 때: 없음 -->`을 적는다(Container·MobileNav·Page·Timestamp). `build.py`가 목록 항목이 있는데 소제목도 이 표시도 없는 README를 「언제 쓰나」 소제목 규약 경고로 센다(지금 0건)."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**동시 찍기 고정:** `tools/capture/capture.mjs`가 한 번에 한 쪽만 찍는다(불러오기·기다리기·검사는 그대로 동시). 여러 탭이 함께 전체 쪽을 찍으면 화면 밖 부분이 다른 탭·예전 크기의 조각으로 채워져, 위 띠가 아래로 되풀이되거나 예시 틀 막대가 다른 막대로 바뀌어 찍혔다(`Example` 6장 × 6회 중 4장). 찍은 그림에서 예시 틀(`Example`) 막대의 조작 묶음 자리에 글자·테두리가 있는지도 보고(`exampleControls`), 없으면 두 번까지 다시 찍고 그래도 없으면 실패(`example-controls`)다. 좌표를 못 잰 묶음과 그림 밖 묶음은 `skipped`로, 묶음마다 보이는 조작 수가 예시 틀 설정(테마·폭·코드·복사)보다 적은 것은 `short`로 센다. `report.json`의 `summary`에 이 합계와 걸린 시간(`elapsedSeconds`)이 있다. 다른 예시의 막대가 같은 자리에 찍힌 경우는 이 검사가 잡지 못한다. `tools/capture/test-capture-stable.mjs`가 동시 찍기 70장이 한 쪽씩 찍은 그림과 같은지 본다. 32×32 칸 하나에서 다른 화소가 64개를 넘으면 실패이고, 글자 경계에 흩어진 안티에일리어싱 흔들림은 넘긴다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**썸네일 검사:** `tools/capture/thumbs.mjs`가 미리보기를 저장소 서버에서 주소로 연다(상대 주소 `../standalone.js`도 열린다). 찍을 영역은 상자가 아니라 실제로 그려진 글자·그림·테두리로 재고, 끝에 걸린 글자는 영역을 넓혀 들인다. 말풍선·호버 카드·오른쪽 단추 메뉴·날짜 입력 달력은 연 모습을 찍고, 열리는 부품이 열리지 않으면 종료 코드 1이다. 아래 끝에 걸린 큰 글자·타일은 영역을 그 위에서 끊고, 걸린 입력 칸 묶음은 이름표째 숨긴다. 자동 영역이 카드에서 읽히지 않는 다섯 부품(AspectRatio·ChatPanel·ActionBar·Typography·Icon)은 예외 표로 영역을 정하고, Skeleton은 내용이 드러난 뒤 찍는다. 찍은 그림이 거의 한 색이면 종료 코드 1이고 원래 파일 대신 `<이름>-<테마>.blank.jpg`로 쓴다. 끝에서 잘린 글자·옆 끝에서 잘린 큰 상자·아무것도 그려지지 않은 칸이 65%를 넘는 썸네일은 경고한다. `--check`는 찍지 않고 두 테마 썸네일이 모두 있는지·크기·빈 그림을 본다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**채우는 읽는 쪽(`.ui-page[data-frame=\"read\"][data-width=\"fill\"]`):** 본문 폭(`content-max`)은 가운데에 두고, 그 안에서 본문 칸이 `measure`에서 멈추지 않고 남는 폭을 받는다. 목차가 본문 폭 오른쪽 끝에 붙어, 넓은 화면에서 본문 왼쪽과 목차 오른쪽 여백이 같다(2560px에서 둘 다 560). 문서 사이트(system)의 읽는 쪽이 모두 쓴다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**문서 사이트 왼쪽 탐색 아이콘:** 쪽과 컴포넌트 묶음마다 Phosphor 아이콘을 붙였다. 아이콘 24개를 새로 들였다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**문서 사이트 코드 색:** 시스템 문서 쪽이 highlight.js를 불러와, 코드 블록이 `code-*` 토큰 색으로 칠해진다. 전에는 불러오지 않아 모든 코드가 한 색이었다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**상자 밖 구분선 목록 정렬:** 테두리 상자 밖에 놓인 `ui-list--divided`는 행 좌우 안쪽 여백이 0이라 행 글자가 절 제목·구분선과 같은 x에서 시작한다. 첫 행 위·끝 행 아래 여백도 빠져, 목록 위아래가 절의 다른 덩어리와 같은 간격이다. 카드·팝오버·메뉴 안 목록과 `ui-list--card`는 그대로다(서랍·대화상자·상세 칸 본문은 위 「고칠 것」 표)."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**쪽 검사 「절 안 시작선」(관문):** `tools/capture/audit.mjs`의 `auditPage`가 테두리·바탕 없는 덩어리(상자 밖 목록의 행·묶음 머리·목록 안 빈 상태, 작은 빈 상태, 밑줄 탭 첫 탭)마다 첫 잉크(글자·아이콘·아바타, 면이 있는 배지·코드 조각이면 그 면)의 x가 덩어리 왼쪽 끝과 0.5px 넘게 다르면 실패로 센다. 앞 표시 없는 행이 다른 행의 제목 열에 맞춘 것은 통과다. 카드·카드 목록 안 목록까지 모든 목록에서는 앞 표시 있는 행끼리 제목 x가 같은지, 앞 표시 없는 행의 본문이 그 제목 x나 앞 표시 x에 서는지(어중간한 x 금지), 본문 아래 줄로 내려간 메타·동작이 본문 x에 서는지도 잰다. 「시작선 수」는 덩어리 상자의 x만 재서 행 안쪽 여백만큼 들어간 글자를 놓쳤다. `capture.mjs`는 부품 미리보기의 밝음 1200·390에서도 이 판정(관문)과 「시작선 수」(경고, 미리보기 틀이 일부러 시작선을 여럿 둔다)를 돈다. main 기준 이 판정에 걸리던 20화면(List·EmptyState·Tabs·TemplateProfile, booking·community·docs·system 등 샘플)이 이번 수정으로 0이다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**캡처 브라우저를 전용 창 없는 브라우저로:** 캡처·시험 도구가 설치된 Google Chrome 대신 Playwright의 `chromium-headless-shell`을 띄운다(`tools/capture/browser.mjs`). 캡처할 때마다 Chrome 창·Dock 아이콘이 잠깐 뜨던 일이 없어지고 브라우저를 더 빨리 띄운다. 처음 한 번 `node tools/capture/node_modules/playwright-core/cli.js install chromium-headless-shell`로 내려받는다. 없으면 설치된 Chrome으로 대신 띄운다. 글자 렌더링이 조금 달라 예전 캡처와 비교하면 한 번은 「바뀜」이 많이 나온다. 강제 종료로 부모가 죽고 남은 전용 브라우저는 다음 실행이 처음 띄울 때 끈다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**캡처가 약 35% 빨라짐:** `tools/capture/capture.mjs`가 쪽마다 고정으로 쉬던 2초 대신 쪽이 조용해질 때(짧은 타이머·프레임 요청·끝나는 애니메이션·스크롤·요청이 없을 때)까지만 기다린다(`settle.mjs`). 반복 애니메이션이 남은 쪽은 예전처럼 2초 뒤 프레임을 찍는다. 전용 브라우저로 띄우면 찍기를 한 줄로 세우지 않는다(설치된 Chrome으로 대신 띄우면 그대로 세운다). 부품 30개·샘플 30쪽 360장이 348초에서 209~233초로 줄었고, 실패·경고 목록과 그림은 재촬영 흔들림 안에서 같다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**바뀐 것만 찍기(`capture.mjs --changed`):** `origin/main`과 견줘 바뀐 파일이 닿는 화면만 찍는다. 부품 폴더는 그 부품, 공용 CSS 한 파일은 그 클래스를 쓰는 부품·샘플, 샘플 사이트 폴더는 그 사이트, 토큰·핵심 스크립트·검사기는 전체다. 예: `src/css/calendar.css`만 바꾸면 1,600여 장 대신 27개 화면(× 6조건)을 찍는다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**찍은 그림 판정 넷:** `tools/capture/capture.mjs`가 찍은 그림을 보고, 걸리면 두 번까지 다시 찍은 뒤 실패로 센다. 「그림 폭 = 요청 폭」(`image-width`), 「같은 띠 반복 없음」(`image-repeat`, 위·왼쪽 띠가 다른 자리에 그대로 다시 나옴, `image-check.mjs`), 「찍을 때 scrollY 0」(`scroll`), 「Mermaid 뼈대 남음」(`mermaid`)이다. 이전 전체 캡처 1,608장에 반복 판정을 돌리니 19장이 걸렸고 모두 실제로 망가진 그림이었다. 시험은 `test-image-check.mjs`·`test-capture-checks.mjs`다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**캡처가 화면을 잘못 찍던 경우:** 찍기 전에 창과 앱 틀 본문 칸을 맨 위로 되돌린다(앵커로 내려간 쪽의 상단 막대가 쪽 중간에 찍혔다). 첫 화면 밖 Mermaid 틀도 그리게 하고 다 그릴 때까지 기다린다. 앱 틀 쪽은 아래 탭 막대 높이까지 창을 늘린다(막대가 본문 끝 57px을 덮었다). 열린 모달·팝오버·메뉴가 있는 상태 화면은 창 높이(900, 600px 미만 844)로만 찍는다(막이 900px까지만 덮었고, 보드 오른쪽 클릭 메뉴는 창을 늘릴 때 닫혔다). 아래에 붙는 고정·sticky 막대는 검사를 마친 뒤 끝까지 스크롤한 자리로 옮겨 찍는다(먼저 옮기면 쪽 검사가 실제 화면에 없는 간격을 잡았다). 16,000px 보다 긴 쪽은 조각으로 찍어 잇는다(16,384px 아래가 맨 위로 다시 채워졌다). 쪽마다 따로 연 컨텍스트에서 찍어 다른 쪽의 localStorage 가 상태를 바꾸지 않는다. 도중에 브라우저가 죽으면 한 번 다시 띄워 이어 찍고, 그래도 못 연 쪽은 `capture` 실패로 남겨 `report.json`을 끝까지 쓴다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**겹침 부품 미리보기의 열린 모양:** Dialog·CommandPalette·Toast·Tooltip·HoverCard 미리보기에 열린 채 그린 정적 견본(「열린 모양」·「모양」)을 더했다. 닫힌 미리보기는 큰 빈 상자에 단추 하나만 보였다. 이 견본은 `data-example-figure` 묶음이라 문서 사이트 상세 쪽에서 코드 칸과 「놀이터에서 열기」 없이 그림만 보이고 놀이터 불러오기 목록에서도 빠지며(따라 쓰면 닫기·포커스 가두기가 없는 가짜 부품이 된다), `inert`·`aria-hidden`으로 낭독과 포커스에서 빠진다. Dialog·CommandPalette의 여는 단추는 빈 회색 틀 대신 다른 부품처럼 「눌러 보기」 줄에 둔다. 다섯 미리보기 모두 이름표와 견본 사이 8px, 묶음 사이 24px로 맞췄다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**Mermaid 상태 속성:** `.ui-mermaid` 틀이 `data-state`(`idle`·`loading`·`drawn`·`error`)로 그리기 상태를 알린다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**상점 샘플 예시 장바구니 고정:** 주소에 `?cart=`가 있는 쪽은 그 쪽 안 장바구니만 읽는다. 다른 탭이 장바구니를 비워도 `store-checkout-done`이 빈 장바구니 화면으로 바뀌지 않는다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**토큰 이름 옆 판 배지 없앰:** 기초·토큰 쪽 표의 토큰 이름 옆 「판 3」 배지를 지웠다. 어느 판에 더한 토큰인지는 「새로 생긴 토큰」 절의 「더한 판」 칸에 있다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**채우는 읽는 쪽 마무리(#37 뒤):** 예시 「넓게」가 옆 칸 끝(쪽 안쪽 폭)까지 편다. 남는 폭을 받을 열이 없는 문서 표는 읽는 폭에서 멈춘다. 쪽 검사 「끝선 수」가 `fill` 쪽에서 끝선 둘(문단 · 본문 칸)을 허용한다. 레이아웃 쪽 좌표 표에 「본문 폭을 채우는 문서 사이트」 행을 더했다(1440px 본문 272~1120, 옆 칸 1168~1408)."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**AI 도구로 시작하기:** `USING.md` 맨 앞 「AI 도구에 붙여 넣기」 절에 AI 도구에 그대로 붙여 넣는 여섯 줄 안내문(원본 가져오기 · 규칙 읽기 · 규칙 요약 파일 복사 · 견본에서 시작 · 검사 · 두 테마와 390px 확인)이 있다. 문서 사이트 시작하기 쪽은 이 절을 맨 위에 두고, 안내문 코드 블록 머리줄의 복사 단추로 가져가게 한다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**규칙 요약 파일 `dist/AGENTS.armatura.md`:** 가져다 쓰는 프로젝트 루트에 두는 파일이다. `scripts/build_rules.py`가 만든다. `USING.md`의 절(넣는 법 표가 있는 3단계 포함)과 `README.md` 「간격 — 그릇이 정한다」「상태 색」은 그대로 옮긴다. `README.md` 「글자」(항목 안 표 포함)와 원칙 절(내용·조립·사람이 짠 화면처럼·접근성·아이콘)은 항목마다 첫 문장만 옮기고, 첫 문장이 30자 이하이거나 다음 문장이 예외·대신을 말하면 둘째 문장까지 옮긴다. 원본 경로는 `<Armatura 원본>/README.md`처럼 앞에 원본 표시를 붙인다. 검사 절에는 제품용 판정 설명만 옮긴다(샘플 메모는 문서 사이트 기초 쪽에만). `build_dist.py`도 함께 만들고 `--pick` 최소 묶음에도 들어간다. 원천을 고치고 다시 만들지 않으면 `test_build_dist.py`·`test_build_rules.py`가 실패하고 `build_rules.py --check`는 종료 코드 1이다. 시작하기 쪽 「규칙 요약 파일」 절에 글 그대로 보인다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**다른 프로젝트 폴더 간격 검사:** `check_spacing.py --root <폴더>`가 제품 폴더에서 `.scss`·`.jsx`·`.ts`·`.tsx`·`.vue`·`.svelte`도 읽는다. 스크립트의 style 객체(`style={{ padding: 16 }}`, Vue `:style`, `{ gap: '24px' }`), styled-components·emotion 템플릿 글자, Svelte `style:` 도 읽고, `.scss`의 `//` 주석은 읽지 않는다. `node_modules`·`vendor`·`dist`·`build`·`.git`·`.next`·`.nuxt`·`.svelte-kit`은 건너뛰고 `src/lib`는 본다. 복사해 온 Armatura는 이름(`armatura.css`·`armatura.js`), 첫 세 줄의 원본 머리(`/* Armatura @`·`/* Armatura —`·`/* @ds-bundle`), CSS의 `@layer armatura {` 블록으로 알아보고 건너뛴다. 밀도는 `--density`로 주거나 `--root`에서 위로 올라가며 `index.html`·`public/index.html`·`src/app.html`·`app.html`에서 찾고, 못 찾으면 출력에 알린다. 파일 이름은 그 폴더에서 센 상대 경로로 나온다. `--strict`는 경고가 하나라도 있으면 종료 코드 1이고, 없는 폴더는 종료 코드 2다. 샘플 검사 결과는 그대로다. 시작하기 쪽 「내 코드가 규칙을 지키나」(`getting-started.html#u-check`) 절이 쓰는 법과 판정 표를 보인다. 새 두 절은 고정 id(`u-paste`·`u-check`)라 전부터 있던 절 id(`u-1`~`u-4`)는 그대로다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**부품 상세 구성 요소·색 대비·거르기 칸:** 문서 사이트 부품 상세의 「구성」 절이 「구성 요소」 표가 됐다(템플릿은 표 없이 「구성」 그대로). 원천이 있는 부품만 만든다(지금 15개). README에 부분 클래스를 행 머리에 둔 표(「클래스 | 뜻」 등)가 있으면 첫 칸이 클래스 이름만인 행을 옮기고(상태 선택자 행은 뺀다), 없으면 「마크업」 코드의 부분 클래스를 나온 차례로 적고 안에 든 부분은 들여 쓴다. 이름 칸은 README가 부분을 「이름(`__부분`)」이나 「이름은 `__부분`」으로 부른 낱말이고, 문장 칸은 그 부분이 주어이거나 그 부분을 정의하는 README 문장, 없으면 그 부분만 부르는 문장(「언급」)이다. 표 칸과 번호 목록의 조각은 쓰지 않는다. 빈 행이 절반을 넘으면 표 없이 메모만 둔다. 「접근성과 키보드」 절에는 「색 대비」 표를 더했다(지금 87개 부품). 부품 몫 CSS 규칙(다른 부품 클래스를 꾸미는 규칙은 그 부품 몫)이 읽는 색 토큰의 조합 가운데 `check_contrast.py`가 재는 쌍과, 바탕 짝이 없는 글자·선 토큰을 쪽 바탕(`bg`·`surface`) 위에서 잰 쌍을 같은 계산식으로 두 테마에서 잰 값이고, 기준(4.5:1 · 3:1)과 WCAG 항목(1.4.3 · 1.4.11)을 함께 보인다. 표가 없는 부품은 까닭을 적는다. 왼쪽 탐색과 휴대폰 메뉴의 컴포넌트 묶음 위에는 이름 거르기 칸이 있다. ↓는 첫 결과로, Enter는 첫 결과를 열고(한글 조합 중 Enter는 받지 않는다), Esc는 지운다. 휴대폰 메뉴에서는 칸에 들어가면 칸이 메뉴 머리 아래로 올라온다. `tools/capture/test-component-docs.mjs`가 셋을 본다(대비 표는 1440·1200·700·390 두 테마에서 표 상자 가로 스크롤 없음)."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**AI 화면 견본 셋(분류 `ai`):** `TemplateChat`(대화 목록 · 메시지 · 입력 칸, 접힌 도구 호출과 코드 상자), `TemplateAgentWork`(작업 기록 옆 넓은 상세 칸에 만든 문서), `TemplateAiStart`(「무엇부터 시작할까요?」 제목 · 첨부 칩이 있는 큰 입력 칸 · 추천 작업 카드). README 첫 줄 아래에 `<!-- template: category=ai -->`를 단다. 이 견본을 맞추며 부품 셋을 고쳤다. `Chat`: `ui-prose`를 함께 단 답 글은 줄바꿈 글자를 그리지 않는다(전에는 문단 사이에 빈 줄이 생겼다). 근거 단추의 누를 영역이 손가락 화면과 600px 미만에서 28이다(보이는 높이 24 그대로, 두 줄로 접혀도 겹치지 않는다). `Tag`: 지우기 단추의 누를 영역이 손가락 화면과 600px 미만에서 칩 안 가로 22 × 세로 20이다(보이는 16 그대로, 칩 상자 밖은 덮지 않는다). `Card`: `button.ui-card`가 단추 글꼴·가운데 정렬을 카드 글로 되돌린다. 썸네일 도구(`thumbs.mjs`)는 두 대화 견본의 대화를 맨 위로 올려 찍고, `TemplateAgentWork`는 문서 칸이 열리는 1280px 폭으로 찍는다. `AppShell`: 1024px 이상에서 상세 칸이 열리면 상단 막대의 단추가 본문 열 오른쪽 끝선에 선다(전에는 막대 전체 폭으로 재어, 2560px `TemplateAgentWork`에서 단추가 본문 열 끝 1520이 아닌 1743에 떴다). `TemplateAiStart`는 앱 틀의 본문 폭을 `measure`로 걸어 상단 막대 얼굴이 입력 칸 오른쪽 끝선에 선다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**부품 상세 변경 기록의 판 이름:** 「2 — 2026-12-07」 대신 변경 기록 쪽과 같은 「판 2 · 2026-12-07」로 보인다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**문서 사이트 놀이터(`playground.html`):** 왼쪽 HTML 편집 칸과 오른쪽 미리보기(iframe `srcdoc`)를 두었다. iframe은 `sandbox`(`allow-same-origin` 없음)라 공유 주소로 받은 코드의 스크립트가 문서 사이트의 문서·저장소에 닿지 못한다. srcdoc 문서에서 `history.replaceState`가 던지는 오류는 미리보기에만 끼운 짧은 스크립트가 삼킨다(TemplateGallery 사진 크게 보기가 열린다). 편집 칸은 textarea를 코드 블록 면 위에 겹쳐, 밑의 칸이 highlight.js 문법 색(`code-*` 토큰)으로 같은 글을 그린다. 빌드 도구는 없다. 미리보기 테마(밝음·어두움)와 폭(1280·390)은 미리보기에만 걸고, 무대가 고른 폭보다 좁으면 그 폭 화면을 `transform: scale`로 줄여 보인다(줄인 비율을 막대에 적는다). 무대가 640px보다 좁은 휴대폰 화면은 390으로 연다. 밀도(`data-density`)와 견본 테마(`themes/themes.json`이 있을 때, `<link>`를 tokens.css와 bundle.css 사이에 넣는다)는 코드를 고친다. 템플릿 전부와 부품 예시 묶음 전부를 불러온다. 목록 파일 없이 `build.py`(새 `playground.py`)가 `Template*` 폴더와 예시 묶음을 읽어 `assets/playground-data.js`를 만든다. 고칠 때마다 주소 `#c=`에 코드·테마·폭을 `CompressionStream`(deflate-raw)으로 줄여 담아, 「주소 복사」로 나눈 주소를 다시 열면 같은 코드가 열린다. deflate-raw를 못 하는 브라우저는 `#t=`에 줄이지 않은 글을 담는다. 잘린 주소를 열면 경고 토스트를, 8,000자를 넘는 주소를 복사하면 내려받기를 권하는 경고 토스트를 띄운다. 「HTML 내려받기」는 상대 주소를 절대 주소로 바꾼 파일이다. 컴포넌트 상세 「변형과 상태」의 예시 틀마다 막대에 「놀이터에서 열기」를, 템플릿 상세 쪽 머리에 같은 링크를 두었다. 왼쪽 탐색에 「놀이터」 묶음(아이콘 `play`)이 생겼다. 시험은 `examples/sample-site/system/test_playground.py`와 `tools/capture/test-playground.mjs`다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**문서 사이트 템플릿 쪽(`templates.html`):** 화면 견본(`Template*`)을 컴포넌트 목록 대신 템플릿 쪽에 싣는다. 분류 탭(전체 + 견본이 있는 분류)과 큰 썸네일 카드(이름 · 한 줄 설명 · 분류 · 밀도 · README · 크게 열기)를 두고, 왼쪽 탐색에 「템플릿」 묶음(전체 목록 + 분류마다 접히는 묶음)과 ⌘K 검색 「템플릿」 묶음을 더했다. 분류는 템플릿 README 둘째 줄의 `<!-- template: category=<값> -->` 주석에서 읽는다. 값은 dashboard · table · form · settings · auth · tools · content · ai · gallery · shell · state 가운데 하나이고, 주석이 없거나 모르는 값이면 `build.py`가 멈춘다. 기존 여덟 견본에 주석을 달았다(Empty·Error는 state, Docs는 shell, ListDetail은 table). 새 `Template*` 폴더는 `build.py` 재실행만으로 쪽에 나타난다. 템플릿 상세는 컴포넌트 상세(`component.html`)를 그대로 쓰고 클래스 표·샘플에서 쓴 곳은 그리지 않는다. `tools/capture/thumbs.mjs`는 템플릿을 1200×750 화면으로 열고, 글자·그림이 그려진 범위에 맞춘 576×360 창을 880×550으로 찍는다(카드에서 원래 크기의 0.5배 이상, 다른 부품은 440×275 그대로). 덜 찬 마지막 카드 줄은 가운데로 민다. 템플릿 상세는 README 「바꿔 쓸 때 지킬 것」을 「하지 말 것」 바로 앞 절로, 「화면 순서」를 「구성」으로 두고, 「쓰는 부품」은 미리보기에 실제로 나오는 부품의 표다. 견본 여섯 미리보기에 `data-density=\"regular\"`를 적었다. 쪽 검사는 `tools/capture/test-templates-page.mjs`다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**도구 견본 셋(분류 `tools`):** `TemplateEditor`(레이어 나무 · 캔버스 · 속성 패널 · 도구 막대, 판 단위 자리와 배율), `TemplateBoard`(칸반 열 넷 · 카드 · 담당 · 끌기 자리, Alt+화살표로 옮기기), `TemplateCalendar`(`ui-calendar--fill` 한 달 달력 · 그날 일정 목록 · 새 일정 대화상자). README 둘째 줄에 `<!-- template: category=tools -->`가 있다. 셋 다 `.pv-*` 틀 없이 쪽 전체가 검사 범위이고, `tools/capture/test-template-tools.mjs`가 1440·1200·700·390px × 두 테마에서 쪽 검사(`auditPage`) 경고 0 · 가로 넘침 0 · 대비 미달 0 · 상자 안 한쪽만 빈 덩어리 0과 견본별 행동을 본다. 편집기 판은 사용자 문서라 테마와 상관없이 밝은 색(`data-theme=\"light\"`)이고, 확대해 판이 캔버스보다 커지면 위 · 왼쪽부터 스크롤된다. 보드는 거르기를 켠 채 끌어 놓아도 화면에서 놓은 자리에 들어간다(자리를 순번이 아니라 「이 카드 앞」으로 넘긴다). 달력은 두 칸일 때 카드와 옆 칸이 본문 아래 끝까지 같은 높이로 서고, 새 일정에 「하루 종일」 스위치가 있다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**600px 미만 누를 자리 44px:** 손가락 화면(`pointer: coarse`)과 600px 미만 폭에서 `Calendar` 날 칸 높이가 밀도와 상관없이 44px 이다. `Dialog`·`Drawer` 닫기 단추는 보이는 크기를 두고 `::after`로 누름 범위만 44 × 44px 로 넓힌다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**README 화면 견본 수 자동:** README 「한눈에」 표의 화면 견본 수를 `<!-- count:templates -->` 표식으로 바꿔 `build_catalog.py`가 `components/Template*` 폴더를 세어 채운다(부품 수 `count:components`와 같은 방법)."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**한쪽 빈 상자 검사:** 쪽 검사(`auditPage`)에 「한쪽 빈 상자」·「감긴 마지막 줄」 경고를 더했다. 덩어리가 놓인 칸(부모 안쪽 폭, 그리드 칸)보다 좁아 좌우 빈 폭 차가 max(24px, 칸 안쪽 폭 8%) 이상이면 걸린다. 어떤 CSS로 좁아졌는지는 따지지 않고 결과 좌표로 본다. 칸을 다 쓰지 않는 그리드(빈 옆 칸, 열 합 < 그릇 폭)와 앞으로 모은 상자 줄, 테두리 상자로 묶인 칸 줄의 덜 찬 마지막 줄(3 + 1)도 잡는다(읽는 폭의 글 요소·폼 조작 칸·작은 요소·가로 줄의 칸·600px 미만의 시작선 정렬은 뺀다). 폼(`FormLayout`)은 글이 아니라 `measure`에서 멈추면 걸린다. `tools/capture/check-balance.mjs`가 샘플 사이트 모든 쪽과 부품 미리보기를 1440·1200·700·390px에서 돌린다. 예약·업무 달력, 쪽 틀 폼 폭, 옆 칸 없는 읽는 쪽, 문서 샘플(docs) 쪽의 `fill`, 커뮤니티 글 머리·상점 주문 완료·팀 초대 폼, 지표 묶음의 감긴 줄, 부품 미리보기의 견본 묶음·견본 줄·휴대폰 틀(600px 이상에서만 가운데), 문서 사이트 그림 두 곳을 고치고, 폭 자체가 보여 줄 대상인 견본 둘(Cover·Stack)은 이유를 달아 빼서 0건이다. 기준과 고친 목록은 `components/Page/README.md` 「한쪽 빈 상자」."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**견본 테마와 문서 사이트 테마 쪽(`themes.html`):** `themes/`에 견본 테마 세 벌(먹·숲·자두)을 더했다. 원천 `themes/themes.json`에서 `scripts/build_themes.py`(`build_tokens.py`가 함께 부른다)가 `themes/<id>.css`를 만든다. 테마는 브랜드 색 열 단계(대표색 하나에서 `brand.py`와 같은 계산)·글꼴·모서리·그림자만 바꾸고, 다른 토큰을 적으면 빌드가 멈춘다. `check_contrast.py`가 견본 테마마다 두 테마 × 기본·consumer 프리셋 대비(1,452쌍)·상태 짝·hover 단계와 키·위험 색상각을 재고, 미달이면 종료 코드 1이다. 문서 사이트 「테마」 쪽은 왼쪽 목록(기본 스타일 + 세 벌, 브랜드 색 띠·글꼴·모서리)과 오른쪽 견본 화면(`theme-preview.html`: 소담 공방 데이터로 그린 상품 카드·주문 폼·상담 대화·재고 표)을 두고, 고른 테마로 견본 화면 전체가 바뀐다(주소 `?id=`). 견본 화면은 「넓은 화면」(1,024px 배치를 줄여 보임)·「휴대폰」(390px)으로 바꿔 보고, 넓은 쪽에서는 목록 칸이 위 막대 아래에 붙으며 600px 미만은 목록이 위에 붙는 Segmented 가 된다. 「이 테마 CSS 복사」가 파일 글 그대로를 클립보드에 넣고, 막히면 코드 상자를 펼쳐 글자를 선택하고 오류 문장을 낭독한다. `dist/armatura.css` 합본과 함께 쓸 때는 테마를 합본 뒤에 불러온다(`themes/README.md`). `build_themes.py`는 머리줄이 있는 낡은 파일만 지우고 손으로 둔 `themes/*.css`는 남긴다. 왼쪽 탐색에 「테마 · 견본 테마」 항목과 아이콘 `swatches`를 더했다. 쪽 시험은 `tools/capture/test-themes-page.mjs`, 원천 시험은 `scripts/test_build_themes.py`다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**데이터 화면 견본 셋:** `TemplateTable`(쪽 전체 데이터 표: 거르기 막대 · 열 고르기 · 고른 행 일괄 동작 · 쪽 넘김, `data-width=\"full\"`, 분류 `table`), `TemplateAnalytics`(분석: 지표 타일 · 지난 기간과 견주는 선 차트 · 유입 경로와 분포 막대 · 기간 고르기, 분류 `dashboard`), `TemplateInbox`(폴더 · 목록 · 읽기 창 세 칸 셸, 앱 틀 본문이 720px 미만이면 한 칸씩, 분류 `shell`). README 둘째 줄의 `<!-- template: category=… -->`가 분류다. `tools/capture/test-template-data.mjs`가 네 폭 × 두 테마의 넘침·오류와 칸 바꾸기·지표 줄·열 끄기를 시험한다. 함께 `DataTable`의 쌓인 행에서 「고르기」로 선택 칸이 나오면 2행(메타)도 1행 제목과 같은 선(선택 칸 뒤)에서 시작한다. 레이아웃 검사는 390px에서 손가락 화면 높이(44px)를 눈금으로 보고, `align-self`로 가운데를 벗어난 자식(여러 줄 목록 행의 메타)을 세로 중심 비교에서 뺀다. 썸네일 도구는 화면 한 장짜리 미리보기(`@dsCard … page`)의 높이를 끊지 않아, 오른쪽 끝(주 단추·마지막 열)까지 찍는다. 받은편지함 목록 행은 칸 머리와 같은 안쪽 여백을 쓰고(상자 밖 구분선 목록의 0 여백을 되돌림), 세 칸이 본문 끝까지 쓰므로 상단 막대도 본문 폭 제한을 푼다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**좁은 폭 배치(390px):** 두 달 달력(`data-months=\"2\"`)이 600px 미만에서 두 달을 세로로 쌓는다. `DateTimeInput`의 날짜·시각 칸이 한 줄에 안 들어가면 시각 칸이 다음 줄로 내려가고, 날짜·시각 입력 값은 칸보다 길면 줄임표로 끝난다(지우기 단추 밑으로 들어가지 않는다). `List`의 아바타 행(`> .ui-avatar`)이 좁은 목록에서 아바타를 왼쪽 열에 두고 시간·동작을 본문 아래 한 줄에 놓는다. 분할 단추의 아이콘 쪽(▾)이 묶음 글자 단추와 같은 높이다. 묶음(`ui-choice-group`) 안 체크·라디오 행, 분할 탭, 앱 틀 상단 막대의 글자 단추가 손가락 화면·600px 미만에서 44px 이다. `SectionSummary`의 열 수가 타일 수와 놓인 칸의 폭으로 정해진다. 칸 폭이 열 수의 상한(한 칸 148px 이상)을 정하고, 그 안에서 마지막 줄이 하나로 끝나지 않는 열 수를 고른다(390px에서 4개 2 × 2, 5개 3 + 2는 세 열 칸에서). 어떤 열 수로도 하나가 남으면(두 열의 홀수 개) 마지막 타일이 그 줄을 다 쓴다. 가로 `Stepper`는 600px 미만에서 지금 단계의 설명만 보인다. `SidebarNav` 미리보기·소개 사이트 첫 화면 판·상점 장바구니 수량 칸·가계부 나누기 줄의 금액 칸(분류 : 금액 = 2 : 3)도 고쳤다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**좁은 폭 검사(`auditNarrow`):** `capture.mjs`가 부품 미리보기와 샘플 사이트의 밝음 모든 폭에서 관문 셋을 잰다. 「칸 넘침」(입력 값이 칸보다 길거나 칸 안 단추와 겹침, 조작 요소가 놓인 칸·화면 밖으로 나감), 「누름 높이」(600px 미만에서 단추·입력·묶음 안 선택지·탭 등의 누를 자리 < 44px), 「390px 수렴」(미리보기 견본 안의 표·목록 행 < 44px)이다. 걸리면 캡처가 실패(`narrow`)다. 시험은 `tools/capture/test-narrow.mjs`. 미리보기 견본 밖의 경우(RowList `+n`·`data-collapse` 행의 끝선과 시작선, SectionSummary 타일 1~30개 × 칸 폭 280~2560px의 마지막 줄)는 `tools/capture/test-narrow-lists.mjs`가 잰다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**메타 줄(`ui-text--meta`):** 가운뎃점으로 잇는 메타 줄을 항목 span 으로 감싸 쓴다. 점은 항목 앞에 그리고 줄 첫머리 점은 숨긴다. 줄 끝에 「·」가 매달리지 않고 「담당 / 선이안」처럼 항목이 갈리지 않는다. 커뮤니티 글 목록·글 머리·프로필, 예약 내 예약 카드, 이슈 보드 카드, `TemplateBoard`·`TemplateDashboard`·`Text` 미리보기에 적용했다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**줄바꿈 단위 검사(`auditWrap`):** `capture.mjs`가 모든 화면의 밝음 세 폭에서 「낱말 안 줄바꿈」(인라인 코드·표 칸·`time` 안에서 공백이 아닌 자리, 또는 숫자 묶음 사이에서 줄이 바뀜)과 「감긴 마지막 줄」(글 문단 마지막 줄이 한 어절), 「줄 끝 가운뎃점」(메타 줄의 「 · 」가 줄 끝에 매달림), 「빈 들여쓰기 줄」(코드 상자 줄이 감기며 들여쓰기 빈칸만 든 줄이 생김), 「링크 밑줄 빠짐」(밑줄 있는 링크 안 코드에 밑줄이 없음)을 경고로 센다. `inert` 안(첫 화면 목업)도 본다. 글 문단 안에서는 붙임표로 이은 번호·날짜가 갈린 자리(「12- / 05(토)」)를 본다. 보고서 `report.wrap`에 합계가 남는다. `tools/capture/test-wrap.mjs`가 걸릴 것과 안 걸릴 것을 시험한다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**오류 번호 표기:** 샘플 사이트 서버 오류 문구가 「…않습니다(503).」에서 「…않습니다(오류 503).」로 바뀌었다. 「오류」와 숫자 사이는 줄바꿈 없는 빈칸이라 「(503).」만 다음 줄 첫머리로 떨어지지 않는다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**코드 상자 줄바꿈(`--wrap`):** 칠한 낱조각(문자열·속성 이름)이 한 덩어리로 다음 줄로 넘어간다. 예시 틀 코드 칸의 「ui- / field__label」이 사라졌다. 태그 전체 같은 묶음·주석·줄 첫 조각은 덩어리로 만들지 않아, 감긴 줄이 들여쓰기를 지키고 빈칸만 든 줄이 생기지 않는다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**인라인 코드 칩 뒤 글자 묶기(`ui-code-glue`):** 인라인 코드가 줄 안 상자가 되면서 칩 바로 뒤 쉼표·조사가 「surface / ,」, 「TopNav / 의」처럼 다음 줄 첫머리로 떨어지던 것을 막는다. `bundle.js`가 `ui-code`·글 속 `code`(칩 하나만 담은 링크면 그 링크)와 바로 뒤 글자 조각을 `<span class=\"ui-code-glue\">`로 감싼다. 화면 검사 「낱말 안 줄바꿈」이 칩 뒤 갈림(「칩 뒤 갈림」)도 센다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**링크 안 인라인 코드 밑줄:** `a .ui-code`와 `.ui-prose a code`가 링크 밑줄을 그대로 받는다(`text-decoration: inherit`). 인라인 코드가 줄 안 상자가 되면서 링크인 코드와 그냥 코드가 똑같아 보이던 것을 되돌렸다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**메타 줄로 바꾼 곳:** 랜딩 대기 목록·첫 화면 목업, 상거래 상품 표 보조 줄, 가계부 거래 요약, 문서 사이트(표 칸의 「 · 」 목록, 테마 쪽 글꼴·모서리, 쪽 틀 「쓰는 샘플」, 대비 표, 글자 견본), `Typography` 미리보기 값 줄이 `ui-text--meta`를 쓴다. 문서 사이트 예시 틀 아래 「이 모양을 만드는 클래스·속성」과 「가리키는 역할」은 쉼표로 잇는다. 가계부 보고서 차트 부제는 문장으로 고쳤다. 첫 화면 목업 날짜는 `<time>`이다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**문서 사이트 날짜:** 문서 사이트(`system`)가 글 속 날짜(「2026-12-07」, 「10-17 14:20」)를 `<time>`으로 감싼다. 예약 「내 예약」 머리 설명의 날짜·시각도 `<time>`이다. 「2026- / 12-07」로 갈리지 않는다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**결과 줄 글꼴:** `DataTable`·`DateInput`·`DateRangeInput`·`DateTimeInput`·`TimeInput` 미리보기의 결과 줄(「폼 값: …」, 이벤트 기록)이 고정폭 대신 본문 글꼴(`type-body-sm`, `tabular-nums`)이다. 고정폭 빈칸 때문에 낱말 사이가 벌어져 보였다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**템플릿 화면 구성:** `TemplateDashboard`가 768px 미만에서 상단 막대 메뉴 단추와 탐색 서랍을 가진다. 전에는 사이드를 숨겨 다른 화면으로 갈 길이 없었다. 카드 바닥의 퍼센트와 `완료 / 전체`를 양 끝에 떼어 「81 %47 / 58」로 붙어 읽히던 것을 고쳤다. 요약 숫자 넷은 한 면 묶음(`ui-stat-group--joined`)이 되어 카드 열한 개가 같은 무게로 보이지 않는다. 넓은 폭 범례는 세로로 서고 건수가 오른쪽 끝에 맞는다. `TemplateSettings` 첫 묶음 제목이 쪽 제목을 되풀이하지 않는다(「공개 정보」·「알림 받을 일」). `TemplateEmpty` 빈 상태는 쪽 제목과 같은 시작선에 서고 도움말이 빈 상태 아래로 들어갔다. `TemplateAuth` 비밀번호 줄의 「잊으셨나요?」 링크가 이름표와 같은 글자 크기다. `TemplateDashboard` 영역 카드 4장은 4열·2열·1열로만 놓여, 1200 화면에서 3 + 1로 감겨 오른쪽 2/3가 비던 것과 메타 줄 「문서 4개」가 꺾이던 것이 사라졌다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**샘플 사이트 구성:** 문서 사이트 변경 기록의 배지 열이 가장 넓은 배지 폭에 맞아 설명이 한 x에서 시작한다(전에는 371·395). 옛 버전으로 볼 때 함수마다 붙던 알림 상자 대신 쪽 머리 설명 한 줄과 제목 아래 「3.1에 없음 · 3.2부터」 배지 하나가 보인다. 겹치던 배지(「3.2부터」 둘, 「2.0부터」와 「4.0에서 없앰」)를 하나로 합쳤다. API 매개변수 표의 긴 타입은 공백에서만 꺾이고, 표 넷이 600px 미만에서 행 목록으로 쌓인다. 포털은 디자인 시스템을 따로 한 절로 두고 「샘플 사이트 9」를 센다. 랜딩은 기능 절의 무관한 사진을 지웠고, 오류 요약이 화면 순서대로 늘어선다. 가입 폼의 담당자 휴대폰 칸 오류는 도움말(「인증번호를 문자로 보냅니다」)을 되풀이하지 않는다. 문서 사이트(`system`)는 대비 표의 같은 쌍을 한 번만 보이고, 넓은 부품·템플릿의 개요 미리보기를 「넓게」로 연다. 쌓인 표에서 값 없는 이름표 칸을 숨기고, 토큰 쪽 「더한 판」을 보조 줄로 옮겼다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**화면 검사 경고:** 「머리표 뒤 글 시작」(배지가 앞에 서는 목록에서 글 시작 x가 행마다 다르다), 「쌓인 표 빈 이름표」(600px 미만 쌓인 표에서 값 없는 이름표 칸), 「한 열 몰림」(본문 폭보다 넓은 표에서 한 열이 표 폭의 40% 넘게 빈다. `--widths`로 1600px 이상을 찍을 때 잰다), 「도움말 되풀이」(칸 오류의 한 문장이 도움말을 되풀이한다)를 더했다. 「제목 되풀이」는 쪽 제목과 첫 묶음 제목이 글자까지 같은 경우도 잡고, 앱 틀 머리 막대의 쪽 제목도 견준다(판정은 하나다). 「감긴 마지막 줄」은 테두리 없는 카드 격자에서 카드가 두 줄 이하이고 마지막 줄이 첫 줄의 절반에 못 미칠 때도 걸린다. 부품 미리보기 가운데 `Template*` 화면은 제목 되풀이·도움말 되풀이·감긴 마지막 줄·머리표 뒤 글 시작·쌓인 표 빈 이름표도 잰다. `tools/capture/test-site-compose.mjs`가 양성·음성을 시험한다."
            }
           ]
          }
         ]
        }
       ],
       "count": 88
      }
     ]
    },
    {
     "title": "3 — 2026-12-07",
     "id": "v3",
     "version": "3",
     "date": "2026-12-07",
     "intro": [
      {
       "t": "p",
       "text": "사이트 최상위 요소(`<html>`)에 `data-density`(`compact` 촘촘·`regular` 보통·`spacious` 여유)를 달면 간격·쪽 여백·행 높이·조작 높이·글자 역할이 함께 바뀌는 밀도 체계를 냈다. 2026-12-07에 사용자 요구 「사이트의 특성에 맞춰서 일관된 간격과 구성으로 보여야해. 예를들어 주문목록같은경우는 밀도있는 구성으로 한다면, api문서같은건 평범한 밀도, 블로그같은건 좀더 여유있는 밀도, 랜딩페이지도 여유있는 밀도 구성으로 해야지.」에 따라 「밀도 토큰은 만들지 않는다(2026-12-06 확인)」를 뒤집었다(`ROADMAP.md`의 「밀도 체계」). 이 판에는 역할 토큰과 빌드 검사, 역할 토큰을 읽는 부품, 쪽 틀(`ui-page`)·쪽 머리(`ui-page-header`)·띠(`ui-band`)·왼쪽 탐색 틀(`ui-page-shell`) 부품, 간격 정적 검사와 쪽 단위 검사가 들었다. 샘플 사이트 여덟 곳과 샘플 모음 쪽, 문서 두 사이트(system·docs)를 모두 쪽 틀로 옮겼고, 쪽 단위 검사의 관문 아홉은 샘플에서 실패다. 속성이 없는 사이트는 `regular`로 그려지고, 아래 「고칠 것」 표의 자리가 움직인다. 이 판부터 `tokens.json`의 `version`은 `3`이다."
      }
     ],
     "parts": [
      {
       "title": "복사해 간 제품이 고칠 것",
       "id": "v3-1",
       "blocks": [
        {
         "t": "table",
         "head": [
          "무엇이 바뀌었나",
          "제품이 할 일"
         ],
         "rows": [
          [
           "`--page-gutter`가 원시 간격(`spacing`)에서 밀도 역할(`density.roles`)로 옮겼다. `:root`의 값이 768px 이상에서 16에서 32가 된다(`regular`. `compact`는 24). 768px 미만은 세 밀도 모두 16 그대로다. `Container`·`TopNav`·`AppShell` 본문은 더 이상 자기 안에서 다시 선언하지 않고 이 값을 읽는다(아래 행)",
           "제품 CSS가 이 세 부품 밖에서 넓은 화면의 `var(--page-gutter)`를 읽어 16을 기대했다면 그 자리를 `var(--space-16)`으로 바꾼다"
          ],
          [
           "`DataTable` 행 높이 탭의 속성이 `data-density`에서 `data-rows`로, 값 `compact`가 `single`로 바뀌었다. 라벨은 「한 줄 · 기본 · 넉넉」이다. 「한 줄」은 33px 행에 보조 줄(`ui-table__sub`)을 화면에서만 숨기고(`ui-table--single`, 화면 낭독기는 읽는다), 숨긴 글을 그 칸의 `title`로도 옮긴다. 600px 미만에서 쌓인 표는 보조 줄을 숨기지 않는다. 판 3 동안은 옛 속성(`data-density`)과 옛 값(`compact`)도 읽는다. 스크립트가 시작할 때 옛 속성을 `data-rows`로 바꿔 쓰고 지운다",
           "탭 단추의 `data-density=\"compact\"`·`\"default\"`·`\"comfortable\"`을 `data-rows=\"single\"`·`\"default\"`·`\"comfortable\"`로 바꾸고 라벨 「촘촘」을 「한 줄」로 바꾼다. 보조 줄의 내용이 행 상세에도 있는지 본다. 스크립트가 돌기 전(또는 스크립트 없이)에는 옛 속성에 밀도 선택자(`[data-density]`)가 걸려, 그 탭 단추 하나에 밀도 역할 토큰이 다시 선언된다"
          ],
          [
           "제목 스타일 넷의 좁은 폭 값이 `heading.css`의 클래스 규칙에서 글자 토큰(`tokens.json`의 `narrow`)으로 올라갔다. 경계도 500px에서 599.98px 하나로 합쳤다. 600px 미만에서 `display` 31/38, `heading-1` 24/32, `heading-2` 18/26 600(자간 -0.01em), `heading-3` 17/24다. 그래서 `ui-heading--*`뿐 아니라 `--type-display*`·`--type-heading-1~3*`을 읽는 모든 자리가 함께 바뀐다. 카드·빈 상태·폼 묶음 제목, 대화상자·서랍·시트 제목, 읽는 글 h1~h3, 클래스 없는 `ui-heading`, 상단 막대 상표, 요약 숫자(`ui-section-summary__count`), 타이머 숫자, OTP 칸이 그렇다. 500~599px에서는 `ui-heading--1`·`--display`도 이제 작은 값이다. 600px 미만의 `ui-heading--display-lg`는 36/44가 아니라 `display`의 좁은 폭 값(31/38)으로 내려간다. 읽는 글(`ui-prose`)의 h2와 h3은 600px 미만에서 18/26 600과 17/24 600이 된다(전에는 20/28 700과 16/24 600). 둘의 크기 차는 1px이고 굵기가 같다. 같은 쪽 절 제목(`ui-section__title`, 17/24 600)과 h3도 같다",
           "제품 CSS가 600px 미만에서 이 변수를 읽어 넓은 폭 크기를 기대했다면 그 자리를 다시 본다. 500px 경계에 맞춰 제목 크기를 따로 적은 규칙은 지운다. 읽는 글 h2와 h3을 600px 미만에서도 갈라 보여야 하면 제품 층에서 `.ui-prose h2`의 굵기를 700으로 둔다"
          ],
          [
           "`Container`·`TopNav` 안쪽의 좌우 여백이 768px 이상에서 24→32, 안쪽 최대 폭이 1152→1200이 됐다. 세 부품(`AppShell` 본문 포함)이 `max(--page-gutter, (100% − content-max) ÷ 2)` 한 식을 쓴다. 1440px에서 상표와 쪽 제목이 x=144에서 x=120으로 옮긴다. 1200px 화면에서는 안쪽 폭이 1152→1136으로 준다. `AppShell`의 `--_gutter`는 없어졌다(`--_content`는 남는다)",
           "768~1200px에서 줄바꿈이 달라진 자리를 다시 본다. `.ui-app-shell { --_gutter: … }`를 적었다면 지우고 사이트 밀도로 고른다. `.ui-container`·`.ui-top-nav__inner`에 `max-width`를 따로 준 제품 CSS는 지운다"
          ],
          [
           "요약 타일(`ui-stat-group`) 사이 12→16, 구분선 절(`ui-section--divided`) 선 아래 24→32, 폼 묶음(`ui-form-layout`) 사이 24→32. 768px 미만의 카드·요약 타일 안쪽 여백 20→16(480px 이하 타일은 전에도 16)",
           "이 간격을 제품 CSS로 다시 맞춘 곳이 있으면 지운다"
          ],
          [
           "표 첫 칸 왼쪽·끝 칸 오른쪽 여백이 768px 이상에서 16→20(`pad-box-inline`)이다. 600px 미만에서 쌓인 표(`ui-table--stack`)는 전처럼 0이다. 한 줄 표 행은 높이가 `row-h`(33·45·55)로 고정된다. 글자 칸의 위아래 여백은 전과 같은 12(`regular`)라 줄이 감기는 설명 칸의 여백은 그대로다. 단추·입력 칸·체크 상자·배지·태그·아바타·펼침 단추를 바로 아래 자식으로 둔 칸은 여백이 `(row-h − 1 − control-h-row) ÷ 2`(`regular` 6)로 줄어, 그 행도 45px(`regular`)이다. 행 동작 칸의 위아래 4px 덮기는 없어졌다. 보조 줄(`ui-table__sub`)이 있는 행은 61px(`regular`)이다. 행 안 단추·입력 칸은 `control-h-row`(28·32·32)가 되고, 행 안의 `ui-btn--sm`·`ui-input--sm`·`ui-select--sm`도 이 높이를 따른다(`compact` 표에서 32→28). `ui-table--compact`·`--comfortable`이 `--_py` 대신 `--row-h`·`--pad-row-block`을 다시 선언하고, 손가락 화면·600px 미만에서 `--compact` 행은 45px다",
           "표 칸에 `--_py`를 적었다면 지우고 `ui-table--compact`·`--comfortable`을 쓴다. 행 안 단추의 `ui-btn--sm`은 지워도 된다(어느 밀도에서나 `control-h-row`다). 표 칸에 높이나 위아래 여백을 따로 준 제품 CSS는 지운다. 조작 요소를 다른 상자로 감싼 칸은 여러 줄 칸으로 보고 여백을 줄이지 않으므로, 한 줄 행으로 맞추려면 요소를 칸의 바로 아래 자식으로 둔다"
          ],
          [
           "목록 행(`ui-list__row`)의 좌우 여백이 768px 이상에서 16→20(`pad-box-inline`), 칸 사이가 12→`gap-item`(`compact`·`regular` 8, `spacious` 12)이다. 한 줄 행의 높이 하한은 `row-h − 1`(32·44·54)이다. 단추·스위치·체크 상자가 든 한 줄 행은 위아래 여백이 줄어 글자 행과 같은 높이다(`regular`에서 크기 변형 없는 글자가 든 단추의 행 64→44). 행 안 단추는 `control-h-row`(32)이고 `ui-btn--sm`도 같다. 나눔 없는 카드 목록(`ui-list--card`)은 행 좌우를 4px 덜어 768px 미만에서 행 글자가 x=20→16에서 시작한다(카드와 같다)",
           "목록 행 높이·여백을 제품 CSS로 맞춘 곳이 있으면 지운다. 단추가 든 목록 행이 낮아진 화면은 단추 누를 영역(`control-h-row`, 손가락 화면 44)을 다시 본다"
          ],
          [
           "`RowList` 행의 높이 하한이 44→45(`row-h`, 아래 선 포함), 좌우 여백이 12/16→16/20(768px 이상, `pad-box-inline`)이다. 768px 미만은 12/16 그대로다. 행 안 단추는 `control-h-row`다",
           "없음. 행 높이나 여백을 제품 CSS로 맞춘 곳이 있으면 지운다"
          ],
          [
           "`ui-card--compact`의 좌우 여백이 768px 미만에서 20→16(`pad-box-inline`)이다. 보통 카드와 같은 시작선이다",
           "없음"
          ],
          [
           "절 제목(`ui-section__title`)이 600px 이상에서 15/24→17/24다(밀도 역할 `heading-section`)",
           "절 제목 크기를 제품 CSS로 올렸다면 지운다"
          ],
          [
           "카드 제목(`ui-card__title`)이 16/24→15/24다(밀도 역할 `heading-card`). 600px 미만에서 17/24로 올리던 규칙도 없어져 390px에서도 15/24다",
           "카드 제목을 절 제목보다 크게 쓰던 화면은 제목 위계를 다시 본다"
          ],
          [
           "읽는 글(`ui-prose`) h3이 16/24→17/24, h4가 15/24→16/26(본문 크기에 600)이다",
           "없음. 글 안 제목 크기를 제품 CSS로 고친 곳이 있으면 지운다"
          ],
          [
           "읽는 폭 `measure`(옛 이름 `prose-max`)가 640→680이다. `ui-prose`·쪽 머리 설명(`ui-heading__desc`)·폼 설명·`ui-container--prose`·인용·그림 설명이 함께 넓어진다. 판 1의 「글 폭은 640px에서 멈춘다」는 이제 680이다",
           "640에 맞춰 둔 그림·표 폭이 있으면 680으로 다시 본다"
          ],
          [
           "크기 변형 없는 글자가 든 단추·입력 칸·선택 상자·숫자 입력·기간 입력·토글 단추·분할 선택·`Combobox`·`MultiSelect`·`TagInput` 틀이 밀도 역할 `control-h`를 읽는다. 마우스를 쓰는 600px 미만 화면에서 입력 칸·선택 상자·숫자 입력·기간 입력·토글 단추가 40→44다(글자가 든 단추는 전에도 44). `button.css`·`segmented.css`가 600px 미만에서 `--control-md`를 44로 바꾸던 규칙은 없어졌다",
           "600px 미만에서 입력 칸 높이를 40으로 가정한 제품 CSS를 다시 본다. 단추 안에서 `--control-md`를 바꿔 높이를 조절했다면 `--control-h`를 쓴다"
          ],
          [
           "**글자 단추와 아이콘 도구 단추를 나눴다.** 새 변형 `ui-btn--text`(글자 단추)는 좌우 여백·바탕·테두리가 없고 높이만 다른 단추와 같다(`control-h`, 크기 변형이면 그 높이). hover는 밑줄이다. `ui-btn--ghost`는 이제 아이콘 도구 단추다. `ui-btn--icon` 없이도 `control-icon` 정사각이고 테두리 두께가 0이다. 그래서 글자가 든 `ui-btn--ghost`는 40px 정사각에 갇혀 글자가 넘친다. 두 변형의 꺼짐은 회색 상자(`surface-sunken`·`border`) 없이 글자색(`text-disabled`)만 바뀐다. 회색 상자는 바탕·테두리가 있는 단추(주·키·보조·위험)에만 남는다. 부품 안 글자 단추도 바꿨다. `CodeBlock` 복사·펼치기, `Calendar` 달·해 제목, `DateInput` 빠른 고르기, `Example` 코드 열기, `InlineConfirm` 취소가 `--text`다. `DateRangeInput`의 미리 정한 기간은 눌림 상태가 있어 `ui-toggle-button--sm` 모양이 됐다. 눌림 상태(`aria-pressed`)는 `DateRangeInput`이 고른 기간에 맞춰 정하고, `ToggleButton` 스크립트는 이 단추를 붙잡지 않는다(`ui-toggle:change`를 보내지 않는다). 글자 단추는 여백이 없어, 부품의 단추 묶음에서 글자 단추 옆의 가로 간격(`column-gap`)을 16으로 넓혔다. 이름을 적은 묶음에만 건다. `ui-btn-group`, 카드·대화상자·서랍·팝오버·호버 카드 바닥, 폼·알림·띠 알림·절·쪽 머리·목록·빈 상태·인라인 확인·거르기 막대·타이머 단추 줄, 모바일 메뉴 바닥은 8→16, `DataTable` 일괄 동작·`DateInput` 빠른 고르기는 4→16이다. 배치 부품(`ui-cluster`·`ui-grid`)과 다른 부품의 내부 상자(`Calendar` 머리 등), 제품이 만든 상자는 간격을 바꾸지 않는다. `DataTable` 일괄 동작은 「N건 고름」에서 24 떨어지고, 막대의 좌우 여백은 12·8에서 12·12가 됐다(끝의 「선택 해제」 글자가 오른쪽 끝에서 12). `CodeBlock` 머리줄의 좌우 여백은 16·8에서 16·16이 됐다. 600px 미만 폼 바닥(`ui-form-layout__actions`)의 글자 단추는 반 폭으로 늘지 않고 글자 폭 그대로 시작선에 선다. 600px 미만·손가락 화면에서 글자 단추의 누를 영역은 높이만 44px로 넓고 폭은 글자 폭이다. `TopNav`·`AppShell` 머리 막대 동작 묶음에서 글자 단추 옆은 16(간격 4 + `margin` 12)이다. 첫 글자 단추를 안쪽 여백만큼 왼쪽으로 내던 규칙(`Alert` 단추 묶음, 600px 미만 `DataTable` 일괄 동작, 767px 이하 `TopNav` 마지막 글자 단추)은 없어졌다. `AppShell` 머리 막대의 흐린 보조 링크(`text-2`)는 `a.ui-btn--text`에 걸린다",
           "글자가 든 `ui-btn--ghost`(아이콘만 든 `ui-btn--ghost ui-btn--icon`을 뺀 전부)를 `ui-btn--text`로 바꾼다. 아이콘만 든 단추는 그대로 둔다. 글자 단추를 간격 없는 블록 상자에 늘어놓았다면 `ui-cluster ui-cluster--16`으로 묶는다. `ui-cluster`에서 글자 단추를 다른 글자 단추나 상자 단추(주·보조) 옆에 두었다면 `ui-cluster--16`을 단다. 제품이 만든 상자(`ui-stack`·제품 grid 등)에 글자 단추를 늘어놓았다면 제품 CSS에서 가로 간격을 16으로 준다. `ui-form-layout__actions` 안 글자 단추에 600px 미만에서 `flex`를 따로 준 제품 CSS는 지운다. 꺼진 ghost 단추의 회색 상자를 기대한 화면이나, ghost 단추에 hover 면·좌우 여백을 따로 준 제품 CSS는 지운다. `.ui-date-range-input__presets .ui-btn`을 꾸몄다면 `.ui-toggle-button`으로 옮긴다"
          ],
          [
           "**쪽 틀이 생겼다.** `ui-page`가 쪽 위(`page-pad-top`)·아래(`page-pad-bottom`)·좌우(`max(page-gutter, (100% − content-max) ÷ 2)`) 여백과 큰 덩어리 사이(`gap-section`)를 준다. `ActionBar`가 쪽 틀의 마지막 자식이면 768px 미만에서 이 여백만큼 음수 여백을 써서 화면 끝과 바닥글 윗선에 닿는다. 앱 틀 본문 안의 쪽 틀(`.ui-app-shell__main > .ui-page`)은 여백이 없고 배치만 준다. 띠 쪽(`data-frame=\"bands\"`)은 쪽 틀 여백이 0이라 `ActionBar`에 음수 여백을 주지 않는다. 쪽 틀을 쓰지 않는 옛 마크업(`main`의 마지막 `ActionBar`가 `--page-bottom`을 읽는 규칙)은 판 3 동안 그대로 둔다. `check_spacing.py`가 남은 `--page-bottom` 선언을 「옛 쪽 여백」 경고로 센다",
           "`main`에 선언하던 `--page-gutter`·`--page-bottom`은 `ui-page`로 옮긴다. `<main class=\"app-main\">`처럼 쪽 여백을 준 감싸개를 `<main class=\"ui-page\">`로 바꾸고, 감싸개의 `padding`·`--page-gutter`·`--page-bottom` 선언을 지운다. 여백 크기는 사이트 밀도(`data-density`)로 고른다. 쪽 틀은 `flex: 1 1 auto`로 남는 폭을 받으므로, 감싸개가 가로 flex 줄 안에 있었어도 폭을 따로 주지 않는다. 세로 flex 줄(`body`) 안에서는 남는 높이도 받아 바닥글이 화면 아래에 붙는다"
          ],
          [
           "쪽 틀 안의 한 열 폼(`ui-form-layout`)이 글 끝선 `measure`(680)에서 멈춘다. 두 열 줄(`__row`)이 섞인 폼도 680에서 멈춘다. 라벨이 왼쪽에 서는 폼(`--horizontal`), 세 열 줄(`__row--3`)이 있는 폼, 카드 안 폼, 쪽 틀 밖의 폼은 전처럼 놓인 상자 폭이다",
           "폼을 쪽 틀로 옮길 때 680보다 넓던 폼(제출 줄의 오른쪽 끝)이 680으로 줄어드는지 본다. 넓게 둬야 하는 폼은 라벨 왼쪽 폼(`--horizontal`), 세 열 줄(`__row--3`), 요약 + 폼 격자(폼을 카드에 넣는다)로 짠다. 이런 폼은 680에서 멈추지 않는다"
          ],
          [
           "`TableOfContents`가 앱 틀 본문(`ui-app-shell__main`) 안에 있으면 `data-scroll-target` 없이도 그 본문을 스크롤 상자로 쓴다. 읽는 쪽 틀의 옆 칸 안 목차는 `data-fold` 대신 쪽 틀 폭(896px)으로 접힌다",
           "앱 틀 본문 안 목차에 본문 id를 `data-scroll-target`으로 적었다면 그대로 둬도 된다. 창 스크롤을 기대하고 앱 틀 본문 안에 둔 목차는 없어야 한다"
          ],
          [
           "`Table`의 표 감싸개(`ui-table-wrap`)가 `position: relative`다. 칸 안의 화면 낭독기용 글자(`ui-sr-only`)가 감싸개 스크롤 밖에 놓여, 표를 옆으로 미는 폭에서 쪽 전체가 가로로 넘쳤다(소개 샘플 요금제 견줌표, 390px에서 508px)",
           "감싸개 안에 `position: absolute`로 붙인 제품 요소가 있으면 기준 상자가 감싸개로 바뀐다. 그 요소의 자리를 다시 본다"
          ],
          [
           "`Table` 펼친 상세 행의 칸 여백 규칙이 `.ui-table tr.ui-table__detail > td`로 좁아졌다. 전에는 상세 행 안에 든 하위 표의 칸까지 같은 여백(16)과 바탕(`surface-sunken`)을 받아 하위 표 행이 53px로 늘었다",
           "상세 행 안 하위 표의 칸 여백을 제품 CSS로 되돌려 둔 곳이 있으면 지운다. 상세 행 안의 다른 표 칸이 상세 행 여백을 기대했다면 그 칸에 여백을 따로 준다"
          ],
          [
           "`OtpInput`의 남은 시간 숫자 규칙이 `.numeric`에서 README 마크업과 같은 `.ui-type-numeric`을 고른다. 전에는 README대로 짠 마크업에 규칙이 걸리지 않아 숫자 폭이 고르지 않았다",
           "README 마크업(`ui-type-numeric`)을 쓰면 할 일이 없다. 옛 CSS에 맞춰 `numeric` 클래스를 달았다면 `ui-type-numeric`으로 바꾼다"
          ],
          [
           "**표의 남는 폭을 한 열이 갖는다.** 열 머리(`thead th`·`th[scope=\"col\"]`)나 `col`에 `ui-table__primary`를 달면 그 열이 `width: 100%`(최소 `--_min`, 기본 160px)로 남는 폭을 모두 갖고, 그 표의 다른 열 머리는 줄을 바꾸지 않는다. 그 열 칸(`td.ui-table__primary`) 안의 말줄임 글(`ui-table__truncate`)은 240px에서 멈추지 않고 열 폭을 다 쓴다. 칸 안 글자(`span.ui-table__primary`)의 뜻(굵기 500·본문 색)은 그대로다. 전에는 열 머리에 이 클래스를 단 표가 없어 넓힌 폭이 모든 열에 고르게 나뉘었다(주문 표 1920px에서 상태 열 내용 105px에 실제 226px)",
           "할 일 없음(열 머리에 단 적이 없으면 바뀌지 않는다). 표마다 이름·제목 같은 글 열 하나의 머리에 `ui-table__primary`를 단다. 다른 열 칸 중 띄어쓰기가 있는 짧은 값(날짜·결제 수단·금액 보조 줄)에는 `ui-table__nowrap`을 단다. 달지 않으면 그 열이 낱말 폭까지 줄어 줄이 감긴다. 말줄임 글이 남는 폭을 다 쓰게 하려면 그 열 칸에도 `ui-table__primary`를 단다"
          ],
          [
           "`AppShell` 상단 막대의 단추를 `control-sm`(32)으로 맞추는 규칙이 막대에서 열리는 팝오버·메뉴·대화상자·호버 카드 안 단추에는 걸리지 않는다. 600px 미만에서 팝오버 바닥 단추(「모두 읽음」 등)가 32px가 아니라 44px(`control-h`)다",
           "상단 막대 팝오버 안 단추에 `ui-btn--sm`을 달아 높이를 맞춰 두었다면 그대로 두어도 된다(넓은 폭 32, 600px 미만 44). 크기 변형 없이 32px를 기대했다면 `ui-btn--sm`을 단다"
          ],
          [
           "바탕이 바뀌는 띠(`ui-band--subtle`)가 위아래 선(`border`)을 긋는다. 이어진 회색 띠 사이에는 선을 한 번만 긋는다",
           "제품 CSS가 `.ui-band--subtle`에 `border-block`을 덧입혔다면 지운다"
          ],
          [
           "**사이드 현재 위치가 흰 알약 하나로 바뀐다.** `SidebarNav`의 `aria-current=\"page\"` 항목·하위 링크와 사이드바 안 `TreeList`의 고른 행이 어디서나 흰 면(`surface`) + `shadow-sm` + 1px `border` 고리, 글자 `text` 600, 아이콘 `key`다. 연한 회색 칠은 없어졌다. 사이드 바탕은 `bg-side`, hover는 `bg-side-hover`다. `AppShell`·`ui-page-shell`이 사이드마다 따로 덮던 현재 위치 규칙을 지웠고, 서랍 안 사이드도 `bg-side`다. 모바일 메뉴(`ui-mobile-menu`)의 현재 항목만 `accent-soft`로 남는다",
           "현재 위치를 제품 CSS로 칠한 곳이 있으면 지운다. 사이드 바탕을 `surface`로 덮었다면 흰 알약이 바탕에 묻히므로 `bg-side`로 둔다"
          ],
          [
           "`SidebarNav`(`ui-sidebar`)의 오른쪽 1px 선(`border-right`)이 없어졌다. 바탕도 `bg-subtle`에서 `bg-side`가 됐다. 사이드와 본문의 경계는 바탕 차이다. 밝은 테마는 `bg-side`와 흰 `bg`가 1.10:1이지만, 어두운 테마는 `bg-side`(18.5%)와 `bg`(`neutral-950`, 16%)가 1.04:1이라 경계가 거의 보이지 않는다. 앱 틀 사이드(`ui-app-shell__side`)는 이 변경 전에도 같은 바탕·같은 대비였다",
           "앱 틀·왼쪽 탐색 틀 밖에서 `SidebarNav`를 단독으로 쓰는 제품은 오른쪽 선이 사라진다. 경계가 필요하면 바탕 차이로 두거나, 사이드바를 놓는 제품 틀에서 `border-right: 1px solid var(--border)`를 긋는다. 어두운 테마에서 경계를 보여야 하는 화면은 선을 긋는 쪽을 고른다"
          ],
          [
           "표에서 복사 단추가 붙은 이름(`ui-copy-text`)이 든 칸도 조작 요소 칸이라 위아래 여백이 `(row-h − 1 − control-h-row) ÷ 2`로 준다. 칸의 바로 아래 자식이거나, 이름 칸 글자(`ui-table__primary`·`ui-table__nowrap`)에 한 겹 싸였거나, 조작 요소만 든 `ui-cluster` 안에 있어도 같다. 그런 행이 51px에서 45px(`regular`)가 된다",
           "없음. 이런 행 높이를 제품 CSS로 맞춘 곳이 있으면 지운다"
          ],
          [
           "사이드바 안 트리(`TreeList`) 행이 사이드바 항목과 같은 높이 36·안쪽 여백 0 8이다(전에는 32·4 8). 그래서 현재 위치 알약의 크기가 다섯 사이드 사이트에서 같다. 「상표와 쪽 제목」 판정의 `ui-page-shell` 대상은 탐색 항목 안쪽 x(항목 왼쪽 + 안쪽 여백)다. 트리 행에서는 첫 펼침 화살표가 이 x에 서고 글자는 그 뒤에서 시작한다",
           "사이드바 안 트리 행 높이를 제품 CSS로 맞춘 곳이 있으면 지운다"
          ],
          [
           "앱 틀 상단 막대의 아이콘 단추(`ui-btn--icon`·`ui-btn--ghost`)가 손가락 화면과 600px 미만에서 메뉴 단추와 같은 `control-md`(손가락 화면 44)다. 상단 막대 단추를 `control-sm`으로 맞추는 규칙이 아이콘 단추를 36으로 줄이던 것을 되돌렸다. 본문 상자가 스크롤하는 앱 틀(`--window` 없음)에서 읽는 쪽 옆 칸 목차의 붙는 위치(`--_top`)가 0이다. 스크롤 상자의 위 여백이 이미 쪽 위 여백이라, 처음 화면에서 목차가 쪽 머리와 같은 줄에서 시작한다",
           "없음. 상단 막대 아이콘 단추나 목차 위치를 제품 CSS로 고쳐 두었다면 지운다"
          ],
          [
           "꺾지 않는 칸(`ui-table__nowrap`)이 있는 행에서 칸 자체에 `ui-table__primary`를 단 열이 남는 폭을 모두 갖는다(API 참조 표의 설명 열). 식별자 열은 내용 폭에 맞는다. 꺾지 않는 칸이 없는 행은 전과 같다",
           "설명 열을 넓히려 제품 CSS로 `width`를 준 곳이 있으면 `ui-table__primary`로 바꾼다"
          ],
          [
           "`Example`의 폭 고르기가 「기본 · 넓게 · 390」이다. **「넓게」 글자의 뜻이 바뀌었다.** 전에는 놓인 상자 폭(값 `wide`)이었고, 이제 그 자리는 「기본」이다. 새 「넓게」(값 `full`, `data-width=\"full\"`)는 읽는 쪽 틀 안에서 본문 680을 넘어 본문 + 옆 칸 묶음 끝(1440px 앱 틀에서 272~1240)까지 펼친다. 읽는 쪽 틀 밖의 예시에는 「넓게」 칸이 없어 「기본 · 390」 둘이다. 값 `wide`·`390`과 `set({ width })`는 그대로다",
           "「넓게」 글자로 폭 단추를 고르던 시험·스크립트는 「기본」으로 바꾸거나, 글자 대신 값(`wide`)으로 고른다. 미리보기 폭을 제품 CSS로 넓혀 두었다면 지우고 「넓게」를 쓴다"
          ]
         ]
        }
       ],
       "count": 31
      },
      {
       "title": "새로 생긴 것",
       "id": "v3-2",
       "blocks": [
        {
         "t": "ul",
         "items": [
          {
           "blocks": [
            {
             "t": "p",
             "text": "**문서 사이트 색 쪽과 토큰 표 폭:** system 색 쪽의 역할 토큰 표를 열 셋(펼침 · 견본 칩과 이름 · 쓰임 한 줄)으로 줄였다. 견본 칩은 왼쪽 반이 밝음, 오른쪽 반이 어두움 테마다. 열 폭은 색 쪽의 모든 역할 표가 같아 쓰임 열이 같은 x에서 시작한다. 밝음·어두움 값, 대비, 쓰임 전문은 펼친 상세 행에 둔다. 쪽 머리 동작 자리의 「값·대비 모두 펼치기」, 주소 `#token-<이름>`, 같은 쪽 안에서 고른 검색 결과가 행을 연다. 600px 미만 감싸개 폭에서는 두 줄 목록 행(견본·이름·펼침 / 두 테마 값·쓰임)이다. 원시 팔레트는 단계마다 한 칸인 띠 한 줄이고, 값 표는 띠 아래 접히는 상자 안에 있다. 1440px에서 색 쪽 덩어리가 본문 끝선(952)에서 멈추고 가로로 넘치지 않는다. 390px 색 쪽 길이는 34,534px에서 20,983px로 줄었다(완료 기준 1/3인 11,511px에는 못 미친다). 글자·간격·모서리·그림자·레이아웃 쪽 표도 남는 폭을 가질 열을 하나로 두고, 첫 열(이름과 새 토큰 배지)은 꺾지 않는다. 레이아웃 쪽 크기 표는 열 둘(이름 아래 값 · 견본 아래 쓰임)로 줄여 1200px에서 쓰임이 눌리지 않는다. 새로 생긴 토큰 절의 「같은 판에 더한 다른 토큰」 표는 읽는 부품 링크를 쓰임 아래 보조 줄로 옮겼다. `tools/capture/test-token-pages.mjs`가 기초·토큰 쪽의 폭 규칙, 감긴 열, 펼침, 누름 범위를 잰다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**문서 사이트 색 쪽 390px 접힘:** system 색 쪽의 새로 생긴 토큰 카드와 README 두 절(「색 — 두 층」·「상태 색」)을 본문 폭 600px 미만에서 접는 상자(Accordion) 하나에 넣었다. 기준은 화면 폭이 아니라 본문 폭이라, 390px 같은 좁은 화면 말고도 사이드가 보이는 768~999px 화면(본문 464~596px)과 600~631px 화면에서 접힌다. 역할 표가 두 줄 목록 행으로 바뀌는 기준과 같다. 1000px 이상과 700px 화면은 접지 않아 1440·1200·1000·700px 색 쪽의 DOM과 요소 위치가 origin/main과 같다. 절 제목은 접힌 상자 위에 그대로 있고, 머리 글자는 출처 파일과 화면에 보이는 카드·목록 항목(겹친 목록 포함)·표의 개수다(「README.md 원문 — 항목 23개 · 표 1개」). 접힌 상자의 아래 테두리는 다음 절 구분선과 한 줄로 겹친다. 주소 `#id`, 쪽 안 주소 이동, 목차 링크(같은 링크를 다시 눌러도)가 접힌 절의 제목이나 그 안을 가리키면 그 절을 펼치고, 창을 굴려 그 자리를 위 막대 아래(브라우저의 `#id` 이동과 같은 기준)에 둔다. 펼친 상자 안의 표는 쪽 여백 안의 테두리 상자다. 상자 내용 칸이 넘치는 부분을 자르므로 화면 끝까지 붙는 역할 표와 끝선이 다르다. 390px 색 쪽 길이는 웹 글꼴을 막은 조건(`test-token-pages.mjs`, 대체 글꼴)에서 20,983px에서 11,425px로 줄었고, 완료 기준 11,511px(같은 조건에서 잰 #32 전 34,534px의 1/3) 이하다. Pretendard·IBM Plex Mono 웹 글꼴을 불러온 조건에서는 21,513px에서 11,673px이고, 같은 조건의 #32 전 길이 36,238px의 1/3(12,079px) 이하다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**색 토큰 요약(`summary`):** `tokens.json` 색 토큰 일부에 `summary`를 더했다. 쓰임의 첫 문장 뒤에 금지·한정 규칙(「넓은 면·제목·본문 글자·주 단추에는 쓰지 않는다」, 「결정적 동작에만 쓴다」 등)이 있는 역할 토큰 20개다. 쓰임과 규칙을 한 줄로 줄인 글이고, 전문은 그대로 `usage`에 있다. 문서 사이트 색 쪽의 쓰임 한 줄과 검색 결과 설명이 이 글을 쓴다. 토큰 목록을 한 줄씩 보여 주는 제품 도구가 있으면 `summary`를 먼저 읽고 없으면 `usage` 첫 문장을 쓴다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**표 펼침 단추의 누름 범위:** 손가락 화면과 600px 미만에서 `ui-table__expand`는 보이는 크기(24px)를 두고 누름 범위만 44×44px로 넓힌다. 아이콘 단추의 누름 면과 같은 방식이다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**창 스크롤 앱 틀:** `ui-app-shell--window`는 본문 상자 대신 창이 스크롤하고, 사이드와 상단 막대가 창에 붙어 따라온다. 주소의 `#절`로 바로 가는 긴 문서 사이트용이다. 옆 칸 붙는 목차는 상단 막대 아래에서 멈춘다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**문서 쪽 견본(`TemplateDocs`):** 앱 틀 + 왼쪽 탐색 + 읽는 쪽 틀 + 오른쪽 목차. README·미리보기·썸네일이 있다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**목차 줄 바꿈:** `TableOfContents`가 항목 글자의 camelCase 경계에 `<wbr>`을 넣어, `scheduleRecurringReminderWithTimezoneAwareness` 같은 긴 이름이 낱말 경계에서 줄을 바꾼다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**문서 두 사이트의 틀:** 디자인 시스템 문서(`examples/sample-site/system`)는 `AppShell --window` + 쪽 틀(글 쪽은 읽는 쪽, 컴포넌트 목록은 한 열)로, 개발 문서(`examples/sample-site/docs`)는 `TopNav --full` + `ui-page-shell` + 읽는 쪽 틀로 다시 짰다. 두 사이트 모두 `data-density=\"regular\"`다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**쪽 단위 검사: 알림 띠 아래 쪽 머리.** 상단 막대와 쪽 틀 사이에 알림 띠(`ui-banner`)가 끼면 「막대 아래 ↔ 쪽 머리」를 재지 않는다(옛 판 문서 알림이 뜬 개발 문서 쪽). 디자인 시스템 문서의 기초 카드 줄 사이는 `gap-group`이고, 움직임 쪽 재생 칸이 든 표는 `data-audit-skip`으로 행 높이 판정에서 뺀다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**쪽 틀(`Page`):** `ui-page`(본문 배치 `data-frame`: `content` 기본 · `read` · `bands`, 쪽 하나의 폭 제한 풀기 `data-width=\"full\"`), 쪽 머리 `ui-page-header`(경로 또는 라벨 · 제목 줄 · 설명 · 메타 줄. 520px 미만에서 동작이 설명 아래 줄), 띠 `ui-band`(`band-pad`, 바탕이 같은 띠가 이어지면 둘째 띠의 위 여백을 접는다. 바탕이 바뀌는 띠는 `ui-band--subtle`), 왼쪽 탐색 틀 `ui-page-shell`(탐색 240, 탐색 항목 글자가 상표와 같은 x, 768px 미만에서 서랍). 읽는 쪽은 본문 608~680과 옆 칸 240을 시작선에 붙이고, 쪽 안쪽 폭 896px 미만에서 옆 칸이 본문 위 접힌 목차가 된다. 1440px `AppShell` 안에서 쪽 제목 x=272, 본문 272~952, 목차 1000~1240이다. `data-width=\"full\"` 쪽은 겉 틀의 막대(앱 틀 상단 막대, `TopNav` 안쪽)도 넓혀, 1920px에서도 막대 제목·상표와 쪽 제목이 같은 x에서 시작한다. 쪽 머리 제목 줄의 동작 단추는 줄 높이를 늘리지 않아, 제목 ↔ 설명이 단추가 있든 없든 `gap-tight`다. 읽는 쪽 틀이 600px 미만이면 접힌 목차 단추가 44px다. `tools/capture/test-page-frame.mjs`가 이 좌표와 접힘, 띠 여백 접기, 390px `ActionBar`(띠 쪽 포함), 서랍, 1920px `data-width=\"full\"` 막대 정렬, 긴 목차와 짧은 본문, 폼 폭, 가로 flex 안 쪽 폭, 제목 ↔ 설명 간격을 잰다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**읽는 쪽의 뒤 옆 칸:** `ui-page__aside--end`. 목차가 아닌 옆 칸(글쓴이 소개·태그·관련 글)은 쪽 안쪽 폭 896px 미만에서 본문 위가 아니라 본문 뒤로 간다. 목차 옆 칸은 전처럼 본문 위의 접힌 한 줄이다. `components/Page/preview.html`의 「본문 뒤로 가는 옆 칸」 견본(`#pf-aside-end`)이 넓은 폭과 좁은 폭을 보인다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**쪽 단위 검사 보정:** 샘플을 쪽 틀로 옮기며 드러난 잘못 잰 자리 다섯을 고쳤다. 주소의 `#절`로 내려온 쪽은 창과 앱 틀 본문을 맨 위로 올려 재고 되돌린다(붙어 따라오는 막대 아래 ↔ 쪽 머리가 음수로 나왔다). 좁은 폭에서 메뉴 단추가 상표 앞에 서면 「상표와 쪽 제목」은 메뉴 아이콘의 왼쪽 끝과 쪽 제목을 견준다. 형제 사이는 화면에 놓인 차례(위→아래)로 잰다(접힌 옆 칸이 `order`로 본문 위에 온다). 「글 폭」은 가로로 스크롤하는 코드·표·그림 안 글자를 세지 않는다. 「끝선 수」는 가로 flex 줄(`Cluster`)의 늘지 않는 자식을 내용 폭 요소로 본다. 띠 쪽(`data-frame=\"bands\"`)의 막대 아래 ↔ 첫 띠 제목은 쪽 위 여백이 아니라 띠 안쪽 여백(`band-pad`)으로 잰다. 「행 높이」는 열 묶음 머리 행(`th[scope=\"colgroup\"]`)을 항목 행에서 빼고, 아래 선이 없는 표 마지막 행을 선 두께만큼 보정해 잰다. `tools/capture/test-page.mjs`에 이 여덟 경우를 더했다. `Breadcrumb` 감싸개(`ui-breadcrumb`)와 `CodeBlock` 복사 단추 글자(`ui-code-block__copy-label`), `Stepper` 상태 글자(`ui-stepper__status`)에 규칙이 없어 「없는 클래스」로 잡히던 것은 규칙을 더해 고쳤다(감싸개가 flex 줄 안에서 줄어들고, 「복사함」이 줄을 바꾸지 않는다)."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**샘플을 쪽 틀로 옮김:** 주문·업무 화면(`commerce`·`workspace`)은 `compact`, 가계부·상점·예약·커뮤니티와 샘플 모음 쪽은 `regular`, 블로그(읽는 쪽 틀)·소개(띠 쪽 틀)는 `spacious`다. 각 사이트가 `<html data-density>`를 달고, 본문 감싸개(`ui-container`·`app-main`·`app-page`)를 쪽 틀(`ui-page`)로 바꿨다. 주문 목록·이슈 목록은 `data-width=\"full\"`이다. 숫자 변형과 `--space-16` 이상을 직접 읽던 간격은 역할(`gap-*`·`pad-box-*`)로, 옛 `--page-gutter`·`--page-bottom` 선언은 지웠다. `compact` 사이트의 작은 변형(`ui-btn--sm`·`ui-table--compact`·`ui-card--compact`)을 지웠고, 가계부는 거래 내역 표에만 `ui-table--compact`를 단다. 주문 표에는 행 높이 탭(`data-rows`)을 달았다. 샘플 제품 CSS에는 직접 적은 바탕색이 없다. 사이드는 `AppShell`의 `bg-side`, 본문은 `bg`를 그대로 쓴다. 사이트마다 바뀐 것은 각 README의 「고친 기록(2026-12-07, 밀도 적용)」에 있다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**쪽 단위 검사 보정(이어서):** 「없는 클래스」는 `bundle.css`에 더해 `bundle.js`가 다는 `ui-` 클래스도 있는 클래스로 본다(`layout-tokens.mjs`의 `bundleClasses(css, js)`). 알림 띠(`ui-banner`)를 상자로 본다. 칸이 좁아 행이 쌓인 표는 행 높이를 재지 않는다. 쪽 머리 위에 보이는 내용(경로 줄 밖의 알림 등)이 있으면 막대 아래 ↔ 쪽 머리를 재지 않는다. 테두리·여백이 없는 상품 카드(`ui-card--product`)는 「상자 안 글자 시작」에서 뺀다. 제목이 배지·태그(공지·말머리)로 시작하면 배지 상자의 왼쪽 끝을 제목 시작선으로 잰다. `tools/capture/test-page.mjs`에 시험을 더했다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**칸 안 글자 색:** `ui-table__muted`(`text-2`)와 `ui-table__danger`(`danger-text`, 600). `ui-text--muted`·`--danger`는 본문 글자(`copy-body`)를 다시 정해 칸 글자와 크기가 갈리므로, 칸 안 짧은 상태 값은 이 둘을 쓴다. 꺾지 않는 칸(`ui-table__nowrap`) 안의 태그 묶음(`ui-tag-group`)은 한 줄로 둔다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**좁은 폭에서 흰 바탕이 되는 회색 띠:** `ui-band--plain-narrow`. `ui-band--subtle`에 함께 달면 600px 미만에서 바탕을 `bg`로, 선을 `border-subtle`로 바꾼다. 띠 안의 움푹한 판(`surface-sunken`)이 화면 끝까지 붙는 좁은 폭에서 회색 두 겹을 피한다(소개 샘플 기능·자주 묻는 질문 띠)."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**샘플 표 열 폭 시험:** `tools/capture/test-sample-density.mjs`가 샘플을 띄워 1920·1440·1280px에서 표마다 남는 폭을 가진 열이 머리에 표시된 한 열뿐인지(다른 열의 남는 폭 48px 이하), 1280px 이슈 표가 가로로 넘치지 않는지, 390px 알림 팝오버 단추가 44px인지, 390px 소개 쪽 회색 띠가 흰 바탕인지, 1920·1440px `auditPage`의 「칸 빈칸」·「끝선 수」 경고가 없는지 잰다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**문서 쪽 「간격과 밀도」·「레이아웃」:** system 문서 사이트의 `foundations-space.html`(탐색 이름 「간격」에서 바꿈)이 그릇 다섯 겹 그림, 밀도 역할 표(역할마다 `id=\"token-<이름>\"`, 판 3 표시), 견본의 밀도를 분할 선택으로 바꿔 보는 상자, 샘플 사이트별 밀도, 섞는 규칙, 행 높이, 좁은 폭 값, 원시 눈금, 검사기 셋의 판정 목록을 보인다. `foundations-layout.html`은 폭 토큰과 시작선 하나·끝선 둘 그림, 쪽 틀 셋·겉 틀 셋·폭 속성 둘과 그것을 쓰는 샘플 쪽, 쪽 머리 값, 절 리듬과 제목 순서, 읽는 쪽 1440px 좌표 세 경우, 띠 값, 표와 폼의 폭을 보인다. 값은 `tokens.json`, 샘플 배정은 각 쪽 HTML, 판정 이름은 검사기 원천(`scripts/density.py`·`scripts/check_spacing.py`·`tools/capture/audit.mjs`)에서 `build.py`가 읽는다. 밀도 역할의 ⌘K 검색 결과와 상세 쪽 「토큰 의존」 표는 이 역할 표 행으로 간다. 600px 미만에서 밀도 값 표는 세 단계 값을 「촘촘 24 · 보통 32 · 여유 48」 한 줄로 잇는다. 좁은 폭 값은 조건(768px 미만 · 손가락 화면과 600px 미만 · 600px 미만 글자)마다 표 하나다. `tools/capture/test-foundation-pages.mjs`가 두 쪽의 관문 0건과 표 감싸개 가로 넘침 0건, 390px 쪽 길이 상한, 역할 표 세 단계 값과 좁은 폭 값이 띄운 쪽에서 잰 값과 같은지, 390px에서 바뀌는 역할이 모두 좁은 폭 표에 있는지, 견본의 행 높이, 샘플 표와 띄운 쪽의 겉 틀·쪽 틀, 계산한 읽는 쪽 좌표와 샘플에서 잰 좌표가 같은지 본다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**원시 간격의 쓰임:** `tokens.json`의 `spacing.note`와 `space-16`~`space-64`의 `usage`를 부품 안에서 직접 쓰는 자리로 고쳤다(전에는 「절 사이는 `space-32`」, 「데스크톱 화면 가장자리 `space-24`」처럼 밀도 역할이 맡은 자리를 적었다). 화면을 조립하는 간격은 밀도 역할을 읽는다. 문서 쪽 원시 눈금 표는 쓰임 아랫줄에 그 값을 가리키는 역할을 보인다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**`USING.md` 「밀도와 폭을 고른다」:** 사이트 성격으로 `data-density`를 고르고 쪽 틀·`data-width`를 다는 단계와, 부품 CSS와 `tokens.css`를 같은 판으로 복사하는 규칙을 더했다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**간격 정적 검사:** `scripts/check_spacing.py`가 샘플 사이트의 마크업·CSS 글자를 읽어 판정 일곱을 센다. 밀도 속성 누락, 원시 px 간격, 역할 건너뛰기(`--space-16` 이상을 `gap`·`padding`·`margin`에 직접 씀, 줄 끝 `/* spacing: 이유 */`로 뺀다), 숫자 변형(`ui-stack--16`·`ui-grid--gap-16` 이상), 역할 토큰 덮기, `compact` 사이트의 작은 변형(`ui-btn--sm`·`ui-table--compact`·`ui-card--compact`), 쪽 틀 이전의 옛 이름 `--page-bottom` 선언(「옛 쪽 여백」)이다. 샘플에서 역할 토큰을 다시 선언하거나 `--page-bottom`을 선언하면 종료 코드 1이고(샘플을 쪽 틀로 옮긴 뒤 「옛 쪽 여백」도 실패로 올렸다) 나머지는 경고다. `--root 제품 폴더`로 제품 코드를 보면 모두 경고다. `scripts/test_check_spacing.py`가 판정마다 고정 글자로 시험한다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**쪽 단위 검사:** `tools/capture/capture.mjs`가 샘플 사이트의 밝음 1200·700·390px에서 `auditPage`를 돌린다. 관문 아홉(밀도 속성과 섬, 상표와 쪽 제목, 시작선 수, 같은 관계의 다른 단계, 행 높이, 제목 순서, 390px 수렴, 없는 클래스, 제목 아래 < 제목 위)과 끝까지 경고인 아홉을 본다. 관문에 걸리면 캡처가 실패하고 종료 코드가 1이다(`--page-advisory`를 붙이면 관문도 경고로만 남긴다). 결과 JSON의 `page.strict`가 어느 쪽으로 돌렸는지 적는다. 기대값은 그 자리의 역할 값을 탐침으로 읽고, `data-audit-skip=\"판정: 이유\"`로 요소를 뺀다. `tools/capture/test-page.mjs`가 관문 아홉을 고정 HTML로 시험한다. 간격 눈금은 `tools/capture/layout-tokens.mjs`가 `tokens.json`에서 읽는다. `audit.mjs`에 손으로 적던 목록은 없어졌다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**짧은 칸·중간 칸:** `ui-field--short`(`field-short` 120, 우편번호·연도·수량)와 `ui-field--medium`(`field-medium` 240, 전화번호·날짜·금액). 라벨·도움말은 묶음 폭을 그대로 쓴다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**글자 단추·아이콘 도구 단추:** `ui-btn--text`(좌우 여백 0, 높이 `control-h`, hover 밑줄, 600px 미만·손가락 화면 누를 영역 44px)와 정사각 아이콘 도구 단추로 뜻을 좁힌 `ui-btn--ghost`. `tools/capture/test-button-text.mjs`가 세 밀도 × 1200·390px에서 단추 줄 시작선·세로 가운데·꺼짐 모양·누를 영역을 잰다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**부품이 읽는 역할:** `Stack`·`Cluster`·`Grid`·`Section`·`Heading`·`Card`·`Stat`·`FormLayout`·`Field`·`Markdown`·`Text`·`Table`·`List`·`RowList`·`Container`·`TopNav`·`AppShell`과 조작 요소가 간격·여백·행 높이·조작 높이·글자 역할을 읽는다. 사이트 최상위나 상자에 `data-density`를 달면 이 부품들이 함께 바뀐다. 각 부품 `preview.html`에 세 밀도를 나란히 보이는 절이 있다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**역할 변형:** `ui-stack`·`ui-cluster`의 `--tight`·`--item`·`--group`·`--block`·`--section`, `ui-grid--gap-section`. 숫자 변형은 남는다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**표 변형:** `ui-table--single`(보조 줄을 화면에서만 숨김. 600px 미만 쌓기에서는 보인다)."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**선언 없는 `var()` 검사:** `build_bundle.py`·`build_dist.py`가 묶음을 쓸 때, 폴백 없이 읽는데 묶음 안 어디에도 선언이 없는 `var(--x)`를 찾으면 종료 코드 1로 끝난다(`scripts/check_vars.py`). 최소 묶음(`--pick`)마다도 본다. `--_`로 시작하지 않는 이름(토큰·역할)은 전역 블록(`:root`·`html`·`[data-density]`·`[data-theme]`·`[data-preset]`·`.ui-root`)이나 읽는 규칙과 같은 선택자에서 선언돼 있어야 한다. 스크립트 값은 `style.setProperty(\"--x\", …)`로 넣는 이름만 선언으로 센다. 이 검사는 이름과 선언 자리만 본다. 전역 이름을 어떤 부품이 자기 안에서 다시 선언해 값이 바뀌는지, 선언이 읽는 요소의 조상에 걸리는지(캐스케이드)는 보지 않는다. 부품 CSS의 역할 토큰은 폴백을 적지 않으므로 `tokens.css`를 같은 판으로 함께 복사한다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**묶음 최신 검사:** `scripts/test_build_dist.py`가 커밋된 `components/bundle.css`와 `dist/*`가 `src`에서 새로 묶은 결과와 같은지 본다. `tools/capture/test-density-rows.mjs`가 세 밀도의 표·목록 행 높이, 감기는 칸 여백, 카드·카드 목록·표의 글자 시작선, 쌓인 표의 첫 칸·끝 칸 여백을 잰다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**캡처 폭:** `tools/capture/capture.mjs`가 1200·700·390px를 찍는다. `--widths`로 바꾼다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**밀도 역할(`tokens.json`의 `density`):** 단계 셋(`compact`·`regular`·`spacious`, 속성이 없으면 `regular`)과 역할 토큰. 간격 `gap-tight`·`gap-item`·`gap-group`·`gap-block`·`gap-section`·`gap-aside`, 쪽 여백 `page-pad-top`·`page-pad-bottom`·`page-gutter`(좁은 값 `-narrow`), 띠 `band-pad`, 안쪽 여백 `pad-box-block`·`pad-box-inline`·`pad-row-block`, 조작 높이 `control-h`·`control-icon`·`control-h-row`, 행 높이 `row-h`(33·45·55, 손가락 화면과 600px 미만 45·45·55), 글자 `copy-body`·`copy-prose`·`copy-lead`·`copy-cell`·`copy-card`·`heading-page`·`heading-section`·`heading-card`·`heading-prose-2`·`heading-prose-3`, 폭 `read-max`. 글자 역할은 축약값과 `-size`·`-line`·`-tracking`을 낸다. 안쪽 상자에 `data-density`를 달면 그 상자만 바뀐다(섬). 섬은 쪽 여백 역할(`page-gutter`·`page-pad-*`)을 다시 선언하지 않고 바깥 값을 물려받는다. 그 역할은 `<html>`과 `.ui-page`의 `data-density`만 따른다. 뜨는 면(대화상자·서랍·팝오버·메뉴 등)은 가장 가까운 `data-density` 조상이 `spacious`이면 `regular` 값이고, 자기 `data-density`를 달면 그 값이다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**읽는 쪽 틀 블록:** `.ui-page[data-frame=\"read\"]` 안에서 쪽 머리 설명(`copy-lead`)은 본문(`copy-prose`) 크기, `regular`의 표 칸(`copy-cell`)은 `body`(14/22), 절 제목(`heading-section`)은 읽는 글 h2(`heading-prose-2`)가 된다. `compact`의 절 제목은 쪽 제목(`heading-2`)과 같아지지 않게 그대로 둔다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**폭 속성:** `<html data-width=\"read\">`는 `content-max`를 `read-max`로 줄이고, `.ui-page[data-width=\"full\"]`은 그 쪽의 `content-max`를 없앤다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**토큰:** `space-96`(`spacious` 띠 여백), `measure`(읽는 글 폭 680), `side-width`(240), `field-short`(120), `field-medium`(240). 글자 스타일 `title-lg`(17/24 600)와 `body-xl`(17/28 400)."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**옛 이름:** 읽는 글 폭 토큰 `prose-max`는 이제 `var(--measure)`를 가리킨다. 새 CSS는 `--measure`를 읽는다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**빌드 검사:** `build_tokens.py`가 밀도 역할을 `tokens.css`에 낼 때 일곱 가지를 본다. 세 밀도의 변수 집합이 같은지, 블록 순서, 참조하는 토큰과 간격 눈금, 모든 밀도·폭에서 `gap-section` = 2 × `gap-block`, 제목 순서, 뜨는 면 목록과 `00-base.css`(목록 밖 뜨는 면은 `floating.outsideBase`에 따로 적는다), 읽는 쪽 틀 안의 `copy-lead` ≥ `copy-prose`다. 제목 순서와 읽는 쪽 검사는 `tokens.css`에 낸 블록의 선언을 따라가 크기를 구하고, 읽는 쪽 틀에서도 제목 순서를 본다. 어기면 `tokens.css`를 쓰지 않고 종료 코드 1로 끝난다. `scripts/test_density.py`가 일곱 검사를 하나씩 어겨 본다. `tools/capture/test-datatable-rows.mjs`가 `DataTable` 행 높이 탭의 새·옛 속성을 시험하고, `tools/capture/test-density-css.mjs`가 뜨는 면·섬·읽는 쪽 틀의 계산값을 잰다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**미리보기 예시 묶음:** `preview.html`의 예시마다 `data-example=\"<이름>\"`을 단다(`data-example-note` 한 줄 설명, `data-example-with` 묶음 밖 짝 요소, `<template data-example-code>` 코드 글자 직접 주기, `<script data-example-script>` 예시를 채우는 스크립트, 머리의 `<script data-example-lib>` 예시마다 앞에 붙일 바깥 라이브러리, `data-example-unwrap` 걷어 낼 미리보기 틀). 문서 사이트의 「변형과 상태」가 이 묶음마다 예시 틀 하나를 만들고, 코드에서 미리보기 도우미(`pv-*`)를 걷어 내 붙여 넣으면 같은 모양이 나오게 한다. 늘어놓는 `pv-*` 틀은 `Stack`·`Cluster`로 바꾸고, 목록·표 태그는 남긴다. `examples/sample-site/system/build.py`는 표시가 빠진 미리보기, Stack·Cluster로 바꿀 수 없는 배치, 코드에 남은 미리보기 고리(`pv-*`·`data-preview-*`), 빈 요소, 줄인 주소, 한 줄 설명이 빈 예시가 있으면 1로 끝난다. `tools/capture/test-example-code.mjs`가 예시 코드를 빈 쪽에 붙여 넣어 미리보기와 부품 요소 수·실행 오류를 견준다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**`components/standalone.js`의 `?example=<이름>`:** 미리보기 문서에서 그 예시 묶음(과 짝 요소)만 남긴다. 예전 `?section=<번호>`도 열린다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**`Example`의 한 줄 설명과 처음 펼친 코드:** 무대와 코드 사이 `p.ui-example__note`(안의 `code`는 이름 중간에서 줄을 끊지 않는다), 코드 칸을 처음부터 펼치는 `data-code=\"open\"`. 문서 사이트는 30줄 이하인 코드만 처음부터 펼친다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**`DoDont` 그림 칸의 뜨는 부품:** 예시 자리 안의 `Menu`·`Popover`·`HoverCard`·`BottomSheet` 판·`Drawer`·`ChatPanel` 단추와 창·`Toast`는 제자리에, `Tooltip`은 늘 보이게 그린다. 예시 자리는 `contain: layout`이라 화면에 붙는 요소도 칸 밖으로 나가지 않고, 그림은 칸 폭을 넘지 않는다. 자기 폭을 재는 부품(`ui-heading-row` 등)은 칸 폭을 채운다. 컴포넌트 README의 「해야 할 것」「하지 말 것」 절 끝마다 그 절의 첫 항목을 그린 `html` 예시를 두었다. 예시 폭은 `min(100%, Npx)`로 적는다."
            }
           ]
          }
         ]
        }
       ],
       "count": 40
      }
     ]
    },
    {
     "title": "2 — 2026-12-07",
     "id": "v2",
     "version": "2",
     "date": "2026-12-07",
     "intro": [
      {
       "t": "p",
       "text": "휴대폰(390px)과 손가락 화면에서 맞는 규칙을 부품 기본값에 넣었다. 조작 요소 테두리를 옅은 회색 하나로 맞췄고, `Select`가 OS 목록 대신 Armatura 목록 팝업을 연다. 글꼴을 Pretendard로 바꿨고, 키 컬러를 위험 빨강에서 떼어 냈다. 개편안 2(PR #6~#10)으로 제목 굵기, 선 두 단계, 선택 표시 색, 600px 미만 끝까지 붙기, 조작 요소 테두리, 44px 컨트롤, 차트 막대가 바뀌었다. 부품 스크립트가 정보를 `title` 말풍선에만 두지 않게 `title`을 걷었고, 상대 시각은 하루가 넘으면 날짜로 보인다. 부품이 문서에서 빠지면 행동을 정리하고 다시 붙으면 상태를 잇는다(`Armatura.onRemove` 추가). 이 판부터 `tokens.json`의 `version`은 `2`다."
      }
     ],
     "parts": [
      {
       "title": "복사해 간 제품이 고칠 것",
       "id": "v2-1",
       "blocks": [
        {
         "t": "table",
         "head": [
          "무엇이 바뀌었나",
          "제품이 할 일"
         ],
         "rows": [
          [
           "본문·제목 글꼴이 IBM Plex Sans KR(제목은 Space Grotesk 대체)에서 Pretendard Variable로 바뀌었다. 코드는 IBM Plex Mono 그대로다",
           "글꼴 링크를 `USING.md`의 두 줄(Pretendard 분할판, IBM Plex Mono)로 바꾼다. 글자 폭이 달라지므로 px로 폭을 못 박은 자리는 다시 본다"
          ],
          [
           "Pretendard 주소가 jsDelivr GitHub 경로(`cdn.jsdelivr.net/gh/…/pretendard@v1.3.9/…`)에서 npm 경로(`cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css`)로 바뀌었다. 같은 판(1.3.9) 같은 파일이다. claude.ai 아티팩트의 CSP가 GitHub 경로를 막아 아티팩트에서 글꼴이 대체 글꼴로 그려졌다",
           "글꼴 링크의 주소를 npm 경로로 바꾼다. 아티팩트에 넣은 페이지는 꼭 바꾼다"
          ],
          [
           "토큰 `ease-bounce-strong`을 지웠다",
           "`var(--ease-bounce-strong)`을 `var(--ease-bounce)`로 바꾼다. 남겨 두면 그 전환은 곡선 없이 기본값으로 돈다"
          ],
          [
           "입력 칸·선택 상자·OTP·숫자 입력 칸과 `Combobox`·`MultiSelect`·`TagInput` 입력 틀의 테두리가 `border-strong`에서 `control-border`로 바뀌었다. `control-border` 값은 아래 「조작 요소 테두리를 옅게」 줄을 따른다",
           "제품이 `border-strong`을 바꿔 입력 칸 테두리를 조절했다면, 그 값을 `control-border`로 옮긴다"
          ],
          [
           "`border-hover`가 바뀌었다(밝은 `neutral-400`→`oklch(74% 0.008 260)`, 어두운 `neutral-500`→`neutral-400`). 밝은 테마는 전보다 옅다. 바탕과 3:1 을 요구하지 않고 `control-border`와 1.4:1 이상만 지킨다. 63%는 「검은 테두리」로 보인다는 의견을 받은 값이라 hover 때도 쓰지 않는다. 같은 토큰을 쓰는 링크 밑줄(`ui-link`)·`ui-composer` hover·`ui-chat__cite` hover·`ui-chat-launcher` hover·`ui-overflow__more` hover와 열림도 함께 옅어졌다",
           "링크 밑줄이나 hover 선을 진하게 두어야 하는 제품은 제품 층에서 `--border-hover`를 덮는다"
          ],
          [
           "**조작 요소 테두리를 옅게(2026-12-06).** `control-border`가 3:1 회색(밝은 `oklch(63% 0.01 260)`, 어두운 `oklch(58% 0.012 260)`)에서 `border-strong`과 같은 옅은 회색(밝은 `neutral-300` 86%, 어두운 `neutral-600` 46%)으로 바뀌었다. 사용자가 「분할 선택의 검정 테두리가 별로이고, 검정 테두리를 단 조작 요소들이 이질감이 든다」고 했다. 입력 칸의 평소 경계는 이제 바탕과 3:1(WCAG 1.4.11)이 되지 않는다. 평소 경계는 WCAG 1.4.11 미충족이고, 사용자 결정에 따른 예외다. hover 선은 손가락·키보드 사용자에게 생기지 않으므로 이 예외를 메우지 못한다. `check_contrast.py`는 포커스 윤곽(`focus-ring`)을 모든 바탕 위, 포커스 테두리(`accent`)를 hover 바탕을 뺀 모든 바탕 위 3:1로 검사하고, hover 선은 「hover 가 보이는지」(`control-border`와 1.4:1)만 본다. 보조 단추·필터 칩·`ui-toggle-button--outline`도 마우스를 올리면 `border-hover`가 된다. 답의 근거 칩(`ui-chat__cite`)과 대화 여는 단추(`ui-chat-launcher`)는 `border-strong`에서 `control-border`로 옮겼다",
           "제품이 3:1 테두리가 필요한 화면(공공·접근성 인증 대상)이면 제품 층에서 `--control-border`를 `var(--check-border)`로 덮는다. `control-border`를 따로 덮어 두었다면 그 값이 의도한 것인지 본다"
          ],
          [
           "체크박스·라디오·스위치 트랙·슬라이더 손잡이의 꺼진 윤곽이 `control-border`에서 새 토큰 `check-border`(전의 3:1 값 그대로)로 옮겼다. `SelectableCard` 표식(`ui-selectable-card__mark`)과 `RowList` 빈 원(`ui-row-list__mark`)도 `border-strong`에서 `check-border`로 옮겼다. 선택 카드 표식의 hover 선은 `text-3`다",
           "이 표식들의 윤곽을 `--control-border`·`--border-strong`으로 덮었다면 `--check-border`로 옮긴다"
          ],
          [
           "**`SegmentedControl` 바깥 틀에서 선을 뺐다.** 옅은 바탕(`--_frame`, 기본 `surface-sunken`)과 모서리로만 묶고 고른 칸은 그 위에 뜬 알약이다. 앱 틀 옆 띠·`ui-sidebar`·`ui-card--sunken`·표 펼친 행 안과 `ui-segmented--on-sunken` 변형은 한 단계 진한 `surface-pressed` 틀이다(옆 띠 `bg-side` 96.6% 위에서 `surface-sunken` 97.2% 틀은 바탕보다 밝아 사라진다). `check_contrast.py`가 틀과 놓인 바탕이 같아지는 조합을 막는다. 칸 높이(`--_h`)는 틀 높이에서 안쪽 여백 4px만 뺀다(전에는 테두리 2px도 뺐다)",
           "칸 높이를 px로 맞춰 둔 제품 CSS가 있으면 2px 커진 칸을 다시 본다"
          ],
          [
           "**`Select`가 OS 목록 대신 Armatura 목록 팝업을 연다.** `select.ui-select`마다 스크립트(`select.js`)가 같은 모양의 트리거 단추(`role=\"combobox\"`)와 목록(`role=\"listbox\"`, Menu와 같은 면)을 만든다. 600px 미만 손가락 화면에서는 바닥 시트로 연다. 원본 `select`는 값·폼 제출·`required`·`disabled`·`change`의 원천으로 남고, 트리거 아래에 투명하게 겹쳐 있다",
           "마크업은 그대로 둔다. 원본 `select`에 직접 단 `click`·`focus`·`mousedown` 처리기는 더 불리지 않으므로 `change`로 옮긴다. `option`을 더하거나 지우거나, `option`의 `selected`·`label`·`hidden`·`disabled` 속성을 바꾸면 트리거가 따라오고, `select.value = …`·`selectedIndex`도 따라온다. 속성값(`option.selected = true`)을 바꾸는 것처럼 그 밖의 길로 값을 바꿨다면 `Armatura.select.sync(select)`를 부른다. 원본의 `aria-invalid`는 한 박자 늦게 트리거로 옮겨지므로, 묶음 안 틀린 칸을 직접 센다면 `.ui-select__trigger`를 빼고 센다"
          ],
          [
           "**떠 있는 층의 틈 변수 이름이 `--_gap`에서 `--_float-gap`으로 바뀌었다.** `ui-popover`·`ui-menu`·`ui-listbox`·`ui-hover-card`·`ui-overflow__panel`의 `[popover]`가 기준 요소와 띄우는 틈이다. 전에는 stack·grid·cluster가 상속해 주는 `--_gap`(배치 간격 24·32px)을 그대로 받아, 배치 안에 둔 목록이 그만큼 떨어져 뜨고 아래 칸을 덮었다",
           "떠 있는 층의 틈을 `--_gap`으로 바꿨다면 `--_float-gap`으로 옮긴다"
          ],
          [
           "열린 `Select` 트리거가 테두리 색을 바꾸지 않는다(전에는 `border-hover`). 틀린 칸은 열어도 빨간 테두리가 남는다. `Select` 목록의 꺼진 항목은 바탕 없이 옅은 글자로만 보인다",
           "바꿀 것은 없다 `--pick`으로 고른 묶음은 `ui-select`를 쓰면 `select.js`·`bottom-sheet.js`·`menu.css`를 함께 담는다"
          ],
          [
           "어두운 테마의 선이 갈렸다. `border`는 `neutral-700`→`neutral-750`(더 어둡게), `border-strong`은 `neutral-700`→`neutral-600`(더 밝게)",
           "어두운 테마 화면에서 `border`와 `border-strong`이 같은 색이라고 기대한 자리가 있으면 다시 본다"
          ],
          [
           "대표색이 `#EB4766`에서 `#E64885`(`oklch(64% 0.199 1)`)로 바뀌었고, `brand-50`~`900`의 색상각이 모두 1도가 되었다",
           "기본 체리를 그대로 쓰는 제품은 `tokens.json`의 `brand-*` 열 단계를 새로 가져온다. 자기 대표색을 쓰는 제품은 바꿀 것이 없다"
          ],
          [
           "`brand.py`와 `check_contrast.py`가 `key`와 `danger`의 색상각이 30도 미만이면 실패한다",
           "대표색이 빨강에 가까운 제품은 `python3 scripts/brand.py \"#대표색\"`을 다시 돌려 본다. 실패하면 대표색의 색상을 옮기거나 `--force`로 쓴다"
          ],
          [
           "글자 스타일 `numeric`이 고정폭(IBM Plex Mono)에서 본문 글꼴(Pretendard)+`tabular-nums`로 바뀌었다",
           "`font: var(--type-numeric)` 축약을 쓰는 제품 CSS에는 `font-variant-numeric: tabular-nums`를 더한다. 축약은 이 속성을 담지 못한다. `ui-type-numeric` 클래스는 그대로 맞는다"
          ],
          [
           "599px 이하 화면에서 `body`가 14/22→16/24, `body-sm`이 13/20→14/20, `section-title`이 15/24→17/24가 된다",
           "높이를 px로 못 박은 제품 요소(한 줄 칸, 고정 높이 카드)가 있으면 390px에서 넘치지 않는지 본다"
          ],
          [
           "손가락 화면(`pointer: coarse`)에서 `control-md`가 40→44px, `control-sm`이 32→36px이 된다",
           "단추·입력 칸 높이에 맞춰 px로 짠 배치가 있으면 휴대폰에서 다시 본다"
          ],
          [
           "`DataTable`이 600px 미만에서 열 머리를 숨기고 행을 두 줄 목록으로 쌓는다(기본)",
           "가로 스크롤을 남기려면 바깥 요소에 `data-narrow-layout=\"scroll\"`을 단다. 쌓을 때 상태 열이 2행으로 밀리면 `th`에 `data-narrow=\"end\"`를 단다(`patterns.md`의 「390px 목록 화면」)"
          ],
          [
           "hover 바탕·테두리·밑줄을 `@media (hover: hover)` 안으로 옮겼다(hover가 있는 부품 거의 전부)",
           "제품 CSS가 부품의 `:hover`를 덮어썼다면 같은 `@media`로 감싼다. 감싸지 않으면 손가락 화면에서 누른 뒤 hover 모양이 남는다"
          ],
          [
           "`ui-btn[aria-busy=\"true\"]`가 포인터 누름과 Enter·Space를 모두 막는다",
           "진행 중 단추에 클릭 처리기를 따로 달아 두 번 보내기를 막던 코드는 지워도 된다. 진행 중에도 눌려야 하는 단추에는 `aria-busy`를 달지 않는다"
          ],
          [
           "`SelectableCard` 가격(`__price`) 글자가 `heading-1`에서 `title`로 작아졌다",
           "큰 가격을 원하면 제품 층에서 덮는다"
          ],
          [
           "앱 틀(`AppShell`) 사이드 영역이 `bg-subtle` 바탕과 오른쪽 선에서 `bg-side` 바탕, 선 없음으로 바뀌었다. 사이드의 지금 항목은 흰 면(`surface`)+`shadow-xs`+1px `border` 고리다",
           "사이드 바탕이나 지금 항목을 제품 CSS로 칠했다면 지운다. 사이드바를 앱 틀 밖에서 쓰거나 서랍 안에 두면 지금처럼 `accent-soft`다"
          ],
          [
           "제목 굵기가 올랐다. `display-lg`·`display`·`heading-1`·`heading-2`가 700이다(전에는 500·500·600·600). `display-lg`는 56/60, -0.04em에서 56/64, -0.035em으로, `display`는 36/40에서 36/44로 줄 높이가 늘었다",
           "제목 높이를 px로 못 박은 자리(머리 줄, 한 줄 카드)가 있으면 두 줄 제목이 넘치지 않는지 본다. 굵기를 제품 CSS로 덮어 500·600으로 두었다면 지운다"
          ],
          [
           "누르거나 입력하는 요소의 테두리가 `control-border` 하나가 됐다. 보조 단추(`ui-btn--secondary`)·필터 칩(`ui-tag--filter`)·「+N」(`ui-overflow__more`)·`Composer`·`ui-toggle-button--outline`·`ui-toggle-group--outline`이 `border-strong`에서 `control-border`로 바뀌어 전보다 진하다. `border-strong`의 설명에서 「보조 단추·태그·칩 테두리」를 뺐다",
           "제품 CSS가 보조 단추·칩·토글 테두리를 `border-strong`으로 칠했다면 `control-border`로 바꾼다"
          ],
          [
           "요약 타일 숫자(`ui-stat__number`)가 `display` 굵기(500)·20~36px에서 글자 스타일 `stat`(600, `clamp(20px, 13cqi, 28px)`/1.2, 자간 -0.02em)으로 바뀌었다. 제목보다 한 단계 가볍고 작다",
           "숫자 크기를 px로 맞춰 둔 배치가 있으면 다시 본다. 제품 CSS로 숫자를 키웠다면 `font: var(--type-stat)`과 견준다"
          ],
          [
           "`Timer` 숫자 굵기가 500(작은 판 600)에서 600으로 고정됐다. 큰 판 줄 높이는 `display`를 따라 40→44px이다",
           "타이머 높이를 px로 못 박았다면 다시 본다"
          ],
          [
           "대화상자·서랍·바닥 시트 제목이 600 고정에서 `--type-heading-2-weight`(700)를 읽는다. 화면 안 `heading-2` 절 제목과 같은 굵기다",
           "바꿀 것은 없다. 제목 굵기를 제품 CSS로 덮었다면 지운다"
          ],
          [
           "600px 미만에서 표 감싸개(`ui-table-wrap`)·카드 목록(`ui-list--card`)·한 면 요약 묶음(`ui-stat-group--joined`)·테두리 알림(`ui-alert--outline`)이 바깥 상자를 버리고 화면 끝까지 붙는다. 음수 여백은 `--page-gutter`다. `ui-container`·`ui-app-shell__main`이 이 값을 내려 준다. `ui-top-nav`는 막대 안에만 이 값을 두므로 그 아래 본문은 따로 감싸야 한다. 카드·대화상자·서랍·시트·팝오버·앱 틀 상세 안은 상자 그대로다",
           "`TopNav` 아래 본문을 `ui-container`로 감싸지 않은 화면과, 쪽 여백을 `ui-container`나 앱 틀이 아닌 제품 CSS로 준 화면은 그 요소에 `--page-gutter`를 같은 값으로 둔다. 안 두면 기본 16px만큼 밀린다. 상자를 남겨야 하는 자리는 그 요소나 조상에 `data-bleed=\"off\"`를 단다"
          ],
          [
           "구분선이 있는 카드 목록(`.ui-list--card.ui-list--divided`)이 안쪽 여백 0과 `overflow: hidden`이 됐다. 행과 구분선이 상자 끝까지 닿고, 행의 hover·고름 바탕은 상자 모서리가 자른다. 개편안 1은 `ui-list--card` 전체의 여백 0을 「캡처에서 다시 확인되지 않았다」는 이유로 뺐다. 이번에는 구분선이 상자 끝에서 끊기는 결함이 확인된 구분선 있는 카드 목록으로 범위를 좁혔다. 구분선 없는 `ui-list--card`는 그대로다",
           "제품 CSS가 이 목록에 안쪽 여백을 따로 주었다면 지운다. 행 안 글자의 시작선이 상자 여백만큼 바깥으로 옮겨지므로 목록 옆 글과 줄을 맞춘 자리는 다시 본다"
          ],
          [
           "표 행 사이(행 머리 칸·`td`·쌓인 행)·목록 구분선·요약 칸 사이·카드 발 위 선이 `border`에서 `border-subtle`로 옅어졌다. 바깥 틀과 열 머리 아래는 `border` 그대로다. 회색 사이드와 떠 있는 면(팝오버·메뉴·대화상자·서랍·시트·휴대폰 메뉴) 안에서는 `00-base.css`가 `--border-subtle`을 `--border`로 덮는다. 이 덮기는 언제나 들어가는 파일에 있어 `--pick` 묶음에도 빠지지 않는다",
           "바꿀 것은 없다. 제품 CSS가 이 선을 `border`로 다시 칠했다면 지운다"
          ],
          [
           "읽는 글(`ui-prose`) 안에서 표를 `ui-table-wrap`으로 감싸면 표 자신의 테두리·모서리가 빠지고 틀은 감싸개만 그린다. 전에는 선이 두 겹이었고, 600px 미만에서 감싸개가 화면 끝까지 붙을 때 표의 왼쪽 선과 둥근 모서리가 화면 끝에 남았다",
           "바꿀 것은 없다. 제품 CSS로 두 겹 선을 지워 두었다면 그 규칙을 지운다"
          ],
          [
           "앱 틀 머리 막대(`ui-app-shell__top`)와 위 내비게이션(`ui-top-nav`)의 바탕이 `surface`에서 `bg`로 바뀌었다. 밝은 테마는 같은 흰색이고, 어두운 테마에서 막대가 본문과 같은 색이 된다",
           "어두운 테마에서 막대가 밝은 띠이길 기대했다면 제품 층에서 덮는다"
          ],
          [
           "머리 막대 제목(`ui-app-shell__title`)이 600 고정이고, 그 옆 보조 링크(`ui-app-shell__actions` 안 글자 `a.ui-btn--ghost`)가 `text-2`로 한 단계 흐려졌다. 767px 이하 머리 막대·위 내비게이션의 양 끝 ghost 단추(메뉴 단추, 마지막 동작 단추)는 음수 여백으로 아이콘·글자가 쪽 여백선(16)에 닿는다",
           "보조 링크를 본문 색으로 두려면 제품 층에서 덮는다. 막대 양 끝에 여백을 따로 준 제품 CSS가 있으면 지운다"
          ],
          [
           "앱 틀 본문(`ui-app-shell__main`) 안의 `ui-container`가 좌우 여백을 0으로 두고 본문의 `--page-gutter`를 물려받는다. `ui-container--prose`는 그 자리에서 640px(판 3부터 680px)에서 멈춘다. 넓은 화면의 글 위치는 그대로이고, 767px 이하에서 글이 32에서 16으로 당겨진다",
           "앱 틀 안 `ui-container`에 여백을 기대어 배치를 맞춘 자리가 있으면 390px에서 다시 본다"
          ],
          [
           "767px 이하 앱 틀 본문 위 여백이 16에서 24px로 늘었다",
           "첫 화면 높이를 px로 맞춘 배치가 있으면 다시 본다"
          ],
          [
           "정렬 화살표(`ui-table__sort`)가 정렬되지 않은 열에서는 hover·초점일 때만 보인다",
           "바꿀 것은 없다"
          ],
          [
           "탭(`ui-tabs__tab`) 안 개수 배지(`ui-badge--count`)가 체리 원에서 중립 회색 원(`surface-sunken` 바탕, `text-2` 글자, 고른 탭은 `text`)으로 바뀌었다. 탭 밖 개수 배지(아이콘 단추 위 건수 등)는 체리 그대로다",
           "탭 개수를 체리로 두어 강조하던 화면은 강조가 정말 필요한지 본다. 체리는 한 화면 세 자리까지다"
          ],
          [
           "600px 미만에서 `ui-heading--2`가 18/26·600, `ui-heading--3`·`ui-card__title`이 17/24, 500px 이하 `ui-heading--1`이 22/28에서 24/32가 되고, 절·서랍 안 4단 소제목이 16/24·600이 된다. 절 제목(`ui-section__title`)과 알림 제목(`ui-alert__title`)은 `section-title`을 쓴다",
           "제목 높이를 px로 못 박은 자리가 있으면 390px에서 다시 본다"
          ],
          [
           "사진 칸(`ui-aspect`)에 `::after` 사진 고리(`photo-ring`, `z-index: 1`)가 생겼다",
           "사진 위에 얹은 배지·단추는 `z-index: 2` 이상으로 둔다. `ui-aspect::after`를 제품이 따로 쓰고 있었다면 다른 요소로 옮긴다"
          ],
          [
           "앱 틀 밖 `main`의 마지막 자식인 `ActionBar`가 767px 이하에서 `main` 아래 여백만큼 내려가 바닥에 붙는다",
           "`main`의 아래 여백을 `--page-bottom`으로 둔다(예: `--page-bottom: var(--space-64); padding-bottom: var(--page-bottom)`). 안 두면 지금처럼 여백 위에 멈춘다"
          ],
          [
           "손가락 화면(`pointer: coarse`)과 600px 미만 화면에서 `ui-btn--sm`·`ui-input--sm`·`ui-select--sm`·`ui-segmented`(기본·`--sm`)와 `FilterBar`(좁은 폭 「필터」 시트 안 포함)·DataTable 도구 줄·일괄 동작 줄·바닥 줄·`Pagination` 안의 컨트롤이 44px가 된다. 마우스를 쓰는 600px 미만 화면에서도 글자가 있는 기본 단추가 44px다. `FilterBar`와 DataTable 도구 줄 컨트롤의 글자는 `body-sm`(13px, 좁은 폭 14px)으로 맞췄다. 600px 미만 검색 칸만 `body`(16px)다 — 초점이 갈 때 화면 확대를 막는다. DataTable 쌓인 행의 선택 칸은 44×44px 누를 자리다. 아이콘 단추·`xs` 단추의 44×44 누름 범위도 600px 미만 화면에 생긴다",
           "작은 단추 높이(32·36px)에 맞춰 px로 짠 배치가 있으면 390px에서 다시 본다. 겉모양을 작게 둬야 하는 자리는 `ui-btn--icon`처럼 `::after` 누름 범위로 넓힌다"
          ],
          [
           "`SegmentedControl` 바깥 틀에 `control-border` 1px 선이 생겼다(뒤에 다시 뺐다 — 위 「`SegmentedControl` 바깥 틀에서 선을 뺐다」). 높이 변수는 칸 높이(`--_h`) 대신 틀 바깥 높이(`--_size`)다. 고른 칸은 600 굵기다. 세로 쌓기(`ui-stack`) 바로 안의 분할 선택은 줄 폭으로 늘지 않고 내용 폭(`width: fit-content`)이다. 스크립트가 칸 폭 변화(글꼴 로딩, 600 굵기, 건수 글자 교체, 칸 교체)를 모두 다시 재어 알약을 고른 칸에 맞춘다",
           "제품 CSS가 `.ui-segmented { --_h: … }`로 높이를 맞췄다면 `--_size`(틀 바깥 높이)로 바꾼다. 600px 미만에서 쪽 안 분할 선택이 넘치면 화면 끝까지 밀리므로, 쪽 여백을 제품 CSS로 준 화면은 `--page-gutter`를 같은 값으로 둔다"
          ],
          [
           "차트가 놓인 바탕색(`ui-chart`의 `--_surface`) 기본값이 `surface`에서 `bg`로 바뀌었다. 카드·통계 칸(`ui-stat`)·앱 틀 상세(`ui-app-shell__detail`) 안은 `surface`, 대화상자·서랍·바닥 시트·팝오버·호버 카드 안은 `surface-raised`, `ui-card--sunken` 안은 `surface-sunken`이다. 600px 미만 이어 붙인 통계 띠의 칸 안은 칸 바탕(`--_cell-bg`, `bg`)을 따른다. 이 값은 값 이름표 글자 둘레선·점 둘레선·집계 중 막대 섞임색에 쓰인다. 전에는 어두운 테마 본문 위 차트에서 이름표마다 회청색 상자가 보였다",
           "차트를 위 목록에 없는 면(제품이 칠한 바탕) 위에 두었다면 그 요소에 `.ui-chart { --_surface: 그 바탕색 }`을 둔다"
          ],
          [
           "600px 미만에서 세로 쌓기(`ui-stack`) 바로 안의 분할 선택이 목록·표(`ui-datatable`·`ui-table-wrap`·`ui-list`·`ui-row-list`) 바로 위에 있으면, 칸이 넘치지 않아도 화면 끝까지 밀린 띠가 된다. 끝까지 밀린 띠의 첫 칸 글자는 쪽 제목과 같은 선(`--page-gutter`)에서 시작한다(안쪽 시작 여백이 쪽 여백 − 12px). 전에는 칸 상자 왼쪽이 그 선에 있어 글자가 12px 안쪽이었다. 넘친 띠에서 칸을 고르면 스크립트가 띠의 `scroll-padding`(시작 = 쪽 여백 − 칸 여백, 끝 24px)만큼 비켜 칸을 보이게 하므로, 고른 칸 글자도 같은 선에 온다",
           "목록 위 분할 선택을 상자로 남겨야 하면 그 요소나 조상에 `data-bleed=\"off\"`를 단다. 띠가 되는 조건은 목록·표가 바로 다음 형제일 때뿐이다. 합계 글처럼 사이에 낀 요소가 있으면 상자로 남으므로 그 글을 분할 선택 위로 옮긴다. 분할 선택 칸 좌우 여백을 `.ui-segmented__item { padding-inline }`으로 바꿨다면 분할 선택 요소의 `--_pad-x`로 옮긴다. 그래야 끝까지 밀린 띠의 첫 칸 글자가 쪽 여백선에 온다. 분할 선택에 `scroll-padding`을 따로 줬다면 스크립트가 그 값을 비켜 둘 여백으로 쓴다"
          ],
          [
           "「+N」(`ui-overflow__more`)이 옆 항목 모양을 따른다. 거르기 칩 줄에서는 칩 모양(`control-sm`·`radius-md`·13px·`surface` 바탕), 아바타 줄에서는 원(기본 32px, 작은 아바타 줄 24px), 태그 줄에서는 지금처럼 22px 태그다. 테두리는 `control-border`다",
           "+N 모양을 제품 CSS로 맞춰 뒀다면 지운다"
          ],
          [
           "체크박스·라디오·스위치·슬라이더 채움·`SelectableCard`의 선택 표시가 `accent`·`text-on-accent`에서 `check-fill`·`check-mark`로 바뀌었다. consumer 프리셋에서도 체리가 아니라 잉크다. `SelectableCard`의 고른 바탕은 `accent-soft`에서 `surface`다",
           "제품이 `--accent`를 바꿔 선택 표시 색을 맞췄다면 `--check-fill`·`--check-mark`를 같은 짝으로 바꾼다. 두 값의 대비가 3:1 아래로 내려가면 `check_contrast.py`가 실패한다"
          ],
          [
           "`MobileNav`의 고른 탭이 채운 아이콘으로 바뀌지 않는다. 같은 선 아이콘에 색만 `key`다. 두 번째(`data-weight=\"fill\"`) 아이콘은 그리지 않는다",
           "탭마다 넣은 두 번째 아이콘은 지워도 된다"
          ],
          [
           "`Pagination`·DataTable 바닥 줄이 600px 미만에서 건수 글자를 빼고 「이전 · 1 / 7 · 다음」만 가운데 둔다. `--compact` 쪽 넘김에도 위치 글자(`ui-pagination__position`)가 생겼고, 건수 글자에 `ui-pagination__range`가 붙었다. 예외로 쪽이 하나뿐인 `--compact`는 스크립트가 `data-single`을 달아, 600px 미만에서도 건수 글자를 남기고 넘길 곳 없는 이전·다음을 숨긴다",
           "건수를 390px에서도 보여야 하면 쪽 넘김 밖 제품 글로 둔다"
          ],
          [
           "아이콘 단추와 `--xs` 단추의 누를 영역(`::after`)이 손가락 화면과 600px 미만에서 44×44px다. 전에는 테두리 1px만큼 모자란 42×42px였다",
           "이 차이를 메우려고 제품 CSS에 단추마다 `::after` 누를 영역을 따로 뒀다면 지운다"
          ],
          [
           "넘치는 분할 선택·탭 줄·다이어그램(`ui-diagram__scroll`)의 끝 흐림(`mask-image`)이 테두리 자리를 비켜 간다. 분할 선택 틀과 다이어그램 상자의 위·아래·끝 선과 모서리, 탭 줄 아래 선이 흐림 쪽 끝에서 더는 사라지지 않는다. 흐림은 `mask-image` 세 층과 `mask-clip`·`mask-composite`로 테두리 고리만 남긴다",
           "이 세 부품의 `mask-image`를 제품 CSS에서 한 층으로 덮어썼다면 `mask-clip`·`mask-composite`도 같은 세 층으로 맞춘다. 제품이 만든 가로 스크롤 줄에 테두리와 흐림이 함께 있으면 같은 방법을 쓴다(상점 샘플 분류 줄이 그 예)"
          ],
          [
           "아이콘 단추 위 건수 배지(`.ui-btn--icon > .ui-badge--count`)가 18px에서 16px로 작아지고 자리가 옮겨졌다. 전에는 16px 아이콘의 위쪽 11px, 오른쪽 7px을 덮어 종·장바구니 모양을 알아볼 수 없었다. 이제 배지의 왼쪽 아래 4×4px(바탕색 고리까지 6px)만 아이콘 오른쪽 위 모서리에 겹친다. 단추의 누를 자리는 그대로다",
           "제품 CSS로 배지 `top`·`left`를 옮겨 두었다면 지운다. 배지를 18px로 기대해 둔 배치가 있으면 다시 본다"
          ],
          [
           "손가락 화면과 600px 미만에서 「+N」(`ui-overflow__more`)의 누를 영역이 `::after`로 44×44px까지 넓어진다. 보이는 모양(태그 줄 22px, 아바타 줄 32·24px 원)은 그대로다. 줄(`ui-overflow__track`)은 같은 폭에서 사방 11px 안쪽 여백과 같은 크기의 음수 바깥 여백을 받아, Safari에서도 넓힌 영역이 잘리지 않는다. 가로는 앞 항목을 덮지 않게 「보이는 폭 + 양쪽 줄 간격」까지만 넓히고, 작은 아바타 줄은 이 폭에서 줄 간격이 10px다",
           "제품 CSS로 +N을 키워 누를 자리를 맞췄다면 지운다. 제품 CSS가 줄에 안쪽 여백이나 바깥 여백을 줬다면 이 폭에서 덮이니 다시 본다"
          ],
          [
           "600px 미만의 알림 본문 재배치(아이콘은 제목 옆, 본문 글·목록·단추는 상자 안쪽 여백 16에서 시작)가 테두리 변형(`ui-alert--outline`)만이 아니라 모든 `ui-alert`에 걸린다. 옅은 바탕 알림의 본문이 390px에서 x=64에서 시작하던 것이 상자 안쪽 여백 선으로 온다. 옅은 바탕 알림의 상자(모서리·바탕)는 그대로이고, 화면 끝까지 붙는 띠는 지금처럼 테두리 변형만이다. 닫기 단추처럼 오른쪽 칸에 놓일 것이 없으면 열을 둘로 둬 제목이 본문과 같은 폭을 쓴다. 본문 안 목록의 점은 이 폭에서 본문과 같은 안쪽 여백 선에 온다",
           "제품 CSS로 좁은 폭 알림의 격자나 본문 여백을 덮었다면 지운다"
          ],
          [
           "차트 막대가 가늘어졌다(칸의 60%, 최대 20px, 끝 모서리 2px). 전에는 칸의 72%, 최대 24px, 모서리 4px였다. 8px보다 가늘면 칸의 70%·모서리 0에 `is-thin`이다. 집계 중(partial) 막대는 45% 옅은 채움에서 30% 채움 + 계열색 1.5px 테두리가 됐고, `is-thin` 막대는 테두리 없이 55% 채움이다. 채움은 `color-mix(in oklab, …)`로 섞어 계열색의 색상각을 지킨다. 격자선이 `border-subtle`, 제목이 `type-section-title`이고, 그림 영역의 좌우 안쪽 여백이 없어졌다",
           "차트 옆에 그림 영역 왼쪽 여백(28px)을 기대어 맞춘 글·범례가 있으면 다시 본다. 그림 폭이 400px 미만이면 x축 눈금이 5개 이하로 솎인다"
          ],
          [
           "**정보를 `title` 말풍선에만 두지 않는다(2026-12-07).** 마우스를 올려야 보이는 OS 기본 말풍선은 휴대폰에서 볼 길이 없다. 부품 스크립트가 `title`을 달지 않는다: `Timestamp`(전체 시각), `Stat` 줄인 꼴(정확한 값), `TreeList`(잘린 이름), `FileUpload`(파일 이름), `MultiSelect` 모두 지우기 단추(`aria-label`은 그대로), `Chart` 줄인 축 라벨(SVG `title`). `Markdown`은 글 사이 그림·링크의 따옴표 제목을 `title`로 남기지 않고 요소 뒤에 「(설명)」 글자로 붙인다(문단에 그림 하나면 지금처럼 `figcaption`)",
           "제품이 이 `title`을 읽거나 CSS `[title]`로 골랐다면 지운다. 줄인 꼴 `Stat`의 정확한 값이 필요하면 묶음을 `exact`로 바꾼다. 잘린 트리 이름을 고른 뒤 다른 자리에 보이지 않는 트리는 `ui-tree--wrap`을 단다. 제품 마크업의 `title`도 같은 규칙으로 본다(`README.md` 「접근성」)"
          ],
          [
           "**상대 시각이 하루가 넘으면 날짜다.** `Armatura.format.relative`(그래서 `Timestamp`의 `relative`)가 「어제」「3일 전」과 7일 넘은 `10-07` 대신 「12월 3일」을 돌려준다. 해가 다르면 「2025년 12월 3일」, 영어 화면은 `Dec 3`이다. 미래도 하루가 넘으면 「내일」 대신 「후」 없는 날짜(「12월 9일」)다. 하루 안(「방금」「3분 전」「3시간 전」)은 그대로이고, 영어 로캘에서도 한국어 글자다. 그래서 영어 화면에서는 「2시간 전」과 `Dec 1`이 한 화면에 섞인다",
           "「N일 전」이 꼭 필요한 자리(날짜 바로 아래에서 지난 날수를 세는 칸)는 제품 코드가 날수를 직접 센다(`copy.md` 「날짜·숫자 꼴」의 예외). 영어 화면은 `relative` 대신 `datetime`을 고른다. 날짜 줄 바로 아래에 `relative`를 두었다면 같은 날짜가 두 번 찍히는지 본다"
          ],
          [
           "`FileUpload`의 파일 이름(`ui-upload__name`)이 말줄임 대신 글자 단위로 꺾여 여러 줄로 보인다",
           "올린 행 높이를 px로 못 박았다면 지운다"
          ],
          [
           "**`data-ui` 행동이 요소가 문서에서 빠질 때 정리된다.** 전에는 `Select` 같은 선택자 행동만 정리 함수가 불렸다. 이제 `data-ui`로 붙은 행동의 정리 함수도 그 요소나 조상이 빠지면 불린다. 같은 요소가 다시 붙으면 행동 함수가 다시 돈다. 같은 순간에 다른 자리로 옮겨진 요소는 건드리지 않는다. 샘플 열아홉 쪽에서 `render`를 다섯 번 다시 부른 시험에서, 전에는 `document`·`window` 듣개(가계부 예산 쪽 140개)와 살아 있는 감시자(이슈 쪽 `MutationObserver`·`ResizeObserver` 각 110개), `body` 아래 시트가 쌓였다. 이제 모두 0개 늘어난다",
           "제품이 직접 등록한 행동(`Armatura.register`)의 정리 함수가 요소 안에 지은 칸을 걷지 않으면, 요소가 다시 붙을 때 칸이 두 겹이 된다. 정리 함수에서 지은 칸을 걷고 `document`·`window`에 단 듣개를 뗀다. 값은 `data-*`로 넘긴다(`README.md`의 「행동」)"
          ],
          [
           "날짜·시각·기간 칸(`DateInput`·`TimeInput`·`DateTimeInput`·`DateRangeInput`), `CodeBlock`, `Mermaid`, `Example`의 정리 함수가 지은 칸을 걷어 처음 마크업으로 되돌린다. 지금 값은 `data-value`(기간은 `data-start`·`data-end`)에 적어 둔다. 다시 붙은 부품은 빠질 때의 상태를 잇는다. `Combobox`는 옵션과 고른 값(지운 경우 빈 값)을 잇고 원문 `<option selected>`로 돌아가지 않는다. `MultiSelect`는 옵션과 고른 값, `TagInput`은 태그·제안·검사 함수, `OtpInput`은 친 숫자·오류 문장·남은 시간, `Timer`는 상태와 지난 시간(도는 중이면 떨어져 있던 시간도 센다)을 잇는다. `Calendar`는 `setOptions`로 바꾼 설정·고른 날·날마다 표시·보는 달을, `DateRangeInput`은 잘못 친 글자와 오류 문장을, `TimeInput`은 잘못 친 글자를 잇는다. `Mermaid`는 보기(다이어그램·원문)와 배율, `Example`은 코드 펼침, `TableOfContents`는 펼침을 잇는다. `DataTable`은 쪽·불러오는 중·고른 행·펼친 행을 잇고, 빠질 때 모든 행을 처음 순서로 `tbody`에 되돌려 둔다",
           "문서에서 뺀 칸의 `data-value`·`data-start`·`data-end`를 읽는 코드가 있으면, 그 값이 이제 빠질 때의 값이라는 점을 본다"
          ],
          [
           "`Calendar`가 보는 판(날·달·연)을 `data-mode`가 아니라 `data-view`에 적는다. 전에는 선택 방식 `data-mode=\"range\"`를 `days`로 덮어써, 범위 달력을 다시 붙이면 하루 고르기 달력이 됐다",
           "제품 CSS가 `.ui-calendar[data-mode=\"months\"]`·`[data-mode=\"years\"]`로 꾸몄다면 `data-view`로 바꾼다"
          ],
          [
           "`Armatura.chart.render`로 그린 차트도 요소가 빠지면 크기 감시(`ResizeObserver`)를 멈추고, 다시 붙으면 다시 건다. 원문 없이 `data-ui=\"chart\"`만 단 차트도 같다. 떨어져 있는 동안과 다시 붙은 뒤에도 `Armatura.chart.update`가 된다",
           "바꿀 것은 없다"
          ],
          [
           "시트가 열린 채 `FilterBar`가 문서에서 빠지면 시트를 바로 닫는다. `Armatura.modal.top()`은 문서 밖이거나 닫힌 dialog를 건너뛴다. 전에는 문서 밖 dialog가 맨 위 모달로 남아 그 뒤 토스트가 모두 그 안에 들어가 보이지 않았다",
           "바꿀 것은 없다"
          ],
          [
           "`Combobox`·`MultiSelect` 목록과 `Menu`의 꺼진 항목이 바탕 없이 글자색(`text-disabled`)으로만 보인다. 전에는 `surface-sunken` 바탕이라 밝은 테마에서 가리키는 항목(`surface-hover`)과 같은 회색이었다. `Select` 목록(#16)과 같은 규칙이다. 꺼진 메뉴 항목은 마우스를 올려도 칠하지 않는다",
           "꺼진 항목에 바탕을 기대한 제품 CSS가 있으면 지운다"
          ],
          [
           "가로형 `MetadataList`(`ui-metadata--horizontal`)의 키 열이 키 글자 6자 폭(`6em`, 목록 폭의 40% 이하)보다 좁아지지 않는다. 키가 짧은 목록을 이어 두면(아코디언 항목마다 목록 하나) 값의 시작선이 같아진다. 예약 상세·예약하기 쪽 목록의 값 시작선이 같아졌다. 상점 상품 쪽 1200px에서 「배송 안내」와 「상품 정보」의 값 시작선이 x=790과 767로 어긋나던 것은, 쪽 CSS가 `--_key-min: 4.5em`을 주어 둘 다 790이 됐다(기본 6em이면 첫 목록 값 칸이 좁아져 한 줄 는다). 최소 폭은 `--_key-min`으로 바꾼다",
           "키가 짧은 가로형 목록의 값이 전보다 오른쪽에서 시작한다. 더 좁게 두려면 `--_key-min`이나 `--_key-width`를 준다. 6자보다 긴 키가 섞인 목록을 이어 두면 공통 부모에 `--_key-width`를 준다"
          ]
         ]
        }
       ],
       "count": 64
      },
      {
       "title": "새로 생긴 것",
       "id": "v2-2",
       "blocks": [
        {
         "t": "ul",
         "items": [
          {
           "blocks": [
            {
             "t": "p",
             "text": "**코어:** `Armatura.onRemove(el, fn)`. `data-ui` 없이 명령형으로 붙인 행동의 정리 함수를 건다. 요소가 문서에서 빠지면 `fn`을 한 번 부른다. `fn`이 함수를 돌려주면 같은 요소가 다시 문서에 붙을 때 그 함수를 한 번 부른다. `onRemove`가 돌려준 함수를 부르면 등록을 지운다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**화면 캡처(`tools/capture`):** 지연 로딩 사진과 iframe을 load 뒤에 그려진 것까지 불러온 다음 찍는다(`images.mjs`). 전에는 데이터를 받은 뒤 그리는 상점 목록·「많이 팔린 상품」 사진이 빈 칸으로 찍혔다. 쪽을 스크롤하지 않으므로 목차의 현재 절 표시 같은 스크롤 상태가 바뀌지 않는다. `test-lifecycle.mjs`가 행동의 정리와 다시 붙이기, 상태를 가진 부품 열일곱 경우의 「값 바꿈 → 뗌 → 붙임 → 값 비교」를 시험한다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**토큰:** `bg-side`·`bg-side-hover`(앱 틀 사이드), `shadow-xs`(회색 사이드 위 지금 항목), `key-solid-pressed`, `danger-hover`·`danger-pressed`·`text-on-danger`(위험 단추). 위험 단추는 이제 hover·누름 색이 따로 있다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**토큰(개편안 2):** `border-subtle`(묶음 안 행 사이·목록 구분선·차트 격자선), `check-fill`·`check-mark`(선택 표시 짝, 프리셋이 바꾸지 않는다), `photo-ring`(사진 안쪽 1px 고리), `page-gutter`(쪽 여백, 기본 `space-16`). 글자 스타일 `section-title`(15/24 600, 599px 이하 17/24)과 `stat`(600, `clamp(20px, 13cqi, 28px)`/1.2). `check_contrast.py`가 `check-mark`/`check-fill`·`check-fill`/`bg` 3:1, `border-subtle`과 `border`가 다른지, 프리셋이 `check-*`를 바꾸지 않는지 잰다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**프리셋:** `data-preset=\"consumer\"`. 상점·가입처럼 손님이 보는 화면 묶음의 최상위 요소에 달면 주 단추가 검정 대신 체리 면이 된다. 기본값은 여전히 검정이다(`README.md`의 「색 — 두 층」)."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**부품:** `ActionBar`(화면 주 동작 1~2개, 768px 미만에서 바닥에 붙음)."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**부품(문서용):** `TableOfContents`(쪽 안 목차, 지금 절 표시, 좁은 폭에서 접힘), `DoDont`(해야 할 것·하지 말 것 두 칸), `CopyButton`(이름 옆 복사 단추와 「복사했습니다」 말풍선), `Example`(예시 틀: 테마·폭 390 전환, 코드 펼치기·복사). `MobileNav`의 전체 화면 메뉴 본문에 `ui-sidebar`(묶음·접히는 하위 목록)를 그대로 넣을 수 있다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**미리보기 문서(`components/standalone.js`):** `preview.html?section=<번호>`로 열면 그 번째 절만 남기고 그 절의 이름표 글은 숨긴다. 절 이름표는 `<caption>`이 아니고 앞 절 안에 들지 않은 `pv-cap`이다. 그림 아래 이름표·줄 안 이름표는 절로 세지 않는다. 문서 사이트의 「변형과 상태」 예시 틀이 이 주소를 쓴다. iframe 안에서 ⌘K·Ctrl+K를 누르면 `armatura:shortcut` 메시지로 부모 문서에 넘기고, 부모의 `CommandPalette`가 받아 연다. 미리보기를 iframe으로 넣는 제품은 `standalone.js`를 새로 가져가면 된다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**테마 경계:** 테마별 부품 규칙(어두운 테마의 중립 `Badge` 바탕, `Mermaid` 색)이 가장 가까운 `data-theme`을 따른다. 어두운 쪽 안에 `data-theme=\"light\"` 상자를 두면 그 안은 밝은 규칙으로 그려진다. `data-preset` 안의 `data-theme` 상자에도 프리셋 값이 다시 걸린다. 쪽 일부만 다른 테마로 보이는 제품은 따로 고칠 것이 없다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**문구(`copy.md`):** 복사 실패(「복사하지 못했습니다」·「선택된 글자를 직접 복사해 주세요.」·단추 옆 「선택했습니다」)와 필터 없는 검색 0개(「「<검색어>」와 맞는 결과가 없습니다」·「검색어를 바꿔 보세요.」) 줄을 더했다. 컴포넌트 분류 `Foundations`의 한국어 이름을 「기초」에서 「기본 요소」로 바꿨다(문서 사이트의 토큰·기초 쪽 묶음과 겹치지 않게)."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**토큰:** `check-border`(체크박스·라디오·스위치·슬라이더 손잡이의 꺼진 윤곽, 모든 바탕 위 3:1)."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**Select:** `Armatura.select.open(select, { focus, sheet })`·`close(select)`·`sync(select)`. 목록은 ↑↓·Home·End·PageUp·PageDown으로 움직이고, 글자를 치면 그 글자로 시작하는 항목으로 간다(한글은 첫소리로도 맞춘다). Enter·Space로 고르고 Esc로 닫는다. 고르면 원본에서 `input`·`change`가 난다. 값이 빈 첫 항목(「선택해 주세요」)이 골라져 있으면 트리거 글자가 옅다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**build_dist:** `Armatura.register(이름, 함수, { selector })`로 붙는 행동도 `--pick` 의존에 들어간다. 미리보기나 다른 부품 스크립트가 그 선택자의 `ui-` 클래스를 쓰면 담는다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**변형:** `ui-badge--subtle`(회색 바탕, 점만 상태색), `ui-alert--outline`(흰 바탕, 테두리, 아이콘만 상태색), `ui-stat-group--joined`(통계 타일을 한 면으로), `ui-stat-group[data-format=\"exact|compact\"]`, `ui-card--product`와 `ui-card__price`(상품 격자 카드), `ui-progress-track`과 `ui-progress__mark`(진행 막대 위 「오늘」 눈금), `ui-heading--display-lg`(랜딩 첫 제목), `ui-table-wrap--stack`·`ui-table--stack`(마크업 표 쌓기)."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**차트:** `series[].role = \"current\" | \"comparison\"`(비교 계열이 함께 있을 때 지금 계열은 키 색, 비교 계열은 회색. 계열이 하나뿐이면 `data-1`), `spec.highlight`(한 계열 막대 차트에서 막대 하나만 키 색), `spec.partialFrom` 또는 행의 `partial: true`(집계가 끝나지 않은 구간을 옅은 막대·점선으로)."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**차트:** 행의 `note`·`tone`(상태 글자 「 · 예산 넘음」을 값 라벨 뒤에 tone 글자색으로 붙인다. 막대 색은 그대로). 480px 미만 가로 막대는 이름·값을 막대 위 한 줄로 올린다. 선 끝 이름이 그려지면 범례를 숨긴다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**Badge:** 아이콘 단추(`ui-btn--icon`) 안 마지막의 `ui-badge--count`가 아이콘 오른쪽 위 모서리에 겹쳐 붙는다. 어두운 테마의 중립 배지 바탕이 `surface-raised`이고, 고른 행·지금 행 안에서는 한 단계 더 밝은 `control-selected`다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**Table:** 열 묶음 머리(`th[scope=\"colgroup\"]`)가 13px 600 글자에 `bg-subtle` 바탕이다. 여러 칸을 덮는(colspan) 고정 열 칸에는 세로선을 긋지 않는다. 고대비 모드에서 쌓인 행 사이 선을 `CanvasText` 아래 테두리로 긋는다. 쌓인 표(`ui-table--stack`)에 칸 종류 `data-narrow=\"block\"`이 생겼다. 설명 문장·견본처럼 긴 칸이 1행 아래에서 한 줄을 다 쓰고, 「·」로 잇지 않는다. `data-label=\"쓰임\"`을 달면 그 글자가 칸 위 작은 이름표가 된다(열 머리가 숨으므로)."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**끝까지 붙기 끄기:** `data-bleed=\"off\"`를 요소나 조상에 달면 600px 미만에서도 상자 그대로다. 표 감싸개·카드 목록·한 면 요약 묶음·테두리 알림·쪽 안 분할 선택이 모두 이 표시를 따른다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**문서(개편안 2):** `README.md` 「글자」 표와 굵기·요약 숫자·좁은 폭 절 제목 규칙, 「색 — 두 층」의 선 두 단계·조작 요소 테두리·체리 세 자리, 차트 그리기 규칙, 「면과 그림자」의 상자 안 상자 금지, 「배치」의 600px 미만 끝까지 붙기. `patterns.md`의 「쪽 머리」(상단 막대 제목과 h1, 휴대폰 주 동작 자리)·「도구 줄」·쌓인 행 두 줄 규칙. `copy.md`의 좁은 폭 검색 자리표시와 「짧게 쓰는 문구」. `USING.md`의 `--page-gutter` 쓰는 법."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**FilterBar:** 거르기 묶음에 `data-narrow=\"sheet\"`를 달면 600px 미만에서 「필터 N」 단추 뒤 시트로 접힌다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**DataTable:** `th[data-narrow=\"title|end|meta|hide\"]`, `data-narrow-select`, `Armatura.datatable.setCurrent(표, 키 | null)`(상세를 연 행에 `aria-current=\"true\"`, 표시가 있는 동안 ↑↓가 옆 행 상세를 연다). 행 키보드 이동(↑↓ Home End Enter)."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**누름 표시:** 단추·토글 단추·분할 선택 칸·필터 칩은 누르는 동안 `scale-medium`(0.97)으로 줄어든다. 행·메뉴 항목·탭·날짜 칸·트리 항목은 누르는 동안 `surface-pressed`를 칠한다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**접근성:** 고대비 모드(`forced-colors`)에서 선택 상태는 `SelectedItem` 윤곽, 포커스는 `Highlight`. 손가락 화면에서 아이콘 단추·`xs` 단추의 누름 범위가 44px."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**문서:** `README.md`의 「사진」 절, `patterns.md`의 「상태 낱말을 색에 놓는 대응표」·「390px 목록 화면」·「데이터 화면의 밀도」, `copy.md`의 「위치 단어와 조작 설명」, `README.md` 부품 수 자동 채움(`<!-- count:components -->`)."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**서식:** `Armatura.format.day(v, now?)` — 「12월 3일」, 해가 다르면 「2025년 12월 3일」."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**문서:** `README.md` 「접근성」의 「정보를 `title` 말풍선에만 두지 않는다」, `copy.md`의 상대 시각·말풍선 줄."
            }
           ]
          }
         ]
        }
       ],
       "count": 27
      },
      {
       "title": "390px에서 달라지는 것",
       "id": "v2-3",
       "blocks": [
        {
         "t": "table",
         "head": [
          "부품",
          "390px에서"
         ],
         "rows": [
          [
           "글자",
           "본문 16px, 표 칸 14px"
          ],
          [
           "`FilterBar`",
           "첫 줄에 검색 칸·「필터 N」·동작 아이콘. `data-narrow=\"sheet\"` 묶음은 시트로"
          ],
          [
           "`DataTable`",
           "행이 두 줄 목록(1행 제목·끝 칸, 2행 meta). 행 최소 높이 44px, 가로 스크롤과 고정 열은 꺼짐"
          ],
          [
           "`DataTable` 일괄 동작 줄",
           "두 줄로 고정. 1행은 「N건 고름」과 오른쪽 끝 「고르기 해제」, 2행은 일괄 동작 단추이고 첫 글자 단추가 「N건 고름」과 같은 선에서 시작한다. 단추가 그때그때 감겨 해제 단추만 둘째 줄 끝에 떨어지던 것을 고쳤다"
          ],
          [
           "`Table`",
           "기본은 지금처럼 가로 스크롤. `ui-table--stack`을 달면 `DataTable`처럼 쌓임. 1행 끝 칸(`end`)이 없는 쌓인 행에서 제목 칸이 폭 0으로 줄던 것을 고쳤다(제목 칸 최소 폭 1px)"
          ],
          [
           "`ActionBar`",
           "스크롤 상자 바닥에 붙음. 단추 높이 48px, 폭을 반씩"
          ],
          [
           "`AppShell`",
           "767px 이하에서 사이드가 숨고 서랍으로 열림(전과 같음). 서랍 안 지금 항목은 `accent-soft`"
          ],
          [
           "`ui-stat-group--joined`",
           "2열, 칸 사이에만 1px `border-subtle` 선. 바깥 상자 없이 화면 끝까지 붙는다"
          ],
          [
           "`ui-table-wrap`·`ui-list--card`",
           "바깥 상자 없이 화면 끝까지 붙는다. 행 글자가 쪽 제목과 같은 x=16에서 시작한다. 카드·대화상자·서랍·시트 안은 상자 그대로"
          ],
          [
           "`ui-alert--outline`",
           "아이콘을 제목 옆에 두고, 상자 대신 옅은 상태색 띠로 화면 끝까지 붙는다. 본문이 x=16에서 시작한다"
          ],
          [
           "`ui-alert`(옅은 바탕)",
           "아이콘을 제목 옆에 두고, 본문 글·단추가 상자 안쪽 여백 16에서 시작한다. 상자 모양은 그대로다"
          ],
          [
           "아이콘 단추 위 건수·「+N」",
           "건수 배지는 아이콘 오른쪽 위 모서리에만 겹친다. +N은 보이는 모양 그대로 누를 영역이 44×44px다"
          ],
          [
           "`SegmentedControl`",
           "44px. 쪽 안 분할 선택이 넘치거나 목록·표 바로 위에 있으면 화면 끝까지 밀리고, 넘칠 때 오른쪽 끝 24px를 흐린다"
          ],
          [
           "`Pagination`·DataTable 바닥 줄",
           "「이전 · 1 / 7 · 다음」만 가운데. 건수 글자는 숨는다"
          ],
          [
           "`Select`",
           "손가락 화면이면 목록을 바닥 시트로 연다. 항목 높이 48px, 시트 제목은 칸 이름표. 바닥 시트(「필터」 시트 등) 안의 선택 상자는 시트를 겹쳐 쌓지 않고 팝업으로 연다"
          ],
          [
           "`Heading`·절 제목",
           "`ui-heading--2` 18/26 600, `ui-heading--3`·카드 제목·절 제목 17/24, 절 안 소제목 16/24, 500px 이하 `ui-heading--1` 24/32"
          ],
          [
           "`AppShell` 본문",
           "위 여백 24px(767px 이하), 앱 틀 안 `ui-container`는 여백 0으로 본문 여백을 물려받는다"
          ],
          [
           "`ui-heading--display-lg`",
           "`display` 크기(36/44)로 내려감"
          ],
          [
           "손가락 화면 전체",
           "hover 모양이 누른 뒤 남지 않음. 기본 단추·입력 칸과 작은 컨트롤 44px"
          ]
         ]
        }
       ],
       "count": 19
      },
      {
       "title": "알려진 한계",
       "id": "v2-4",
       "blocks": [
        {
         "t": "ul",
         "items": [
          {
           "blocks": [
            {
             "t": "p",
             "text": "`Tag` 지우기 단추(16px)와 `Slider` 손잡이(18px)는 누름 범위를 44px로 넓히지 않았다. 이웃 요소와 누름 범위가 겹친다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "`DataTable` 쌓기에서는 열 머리를 화면에서 숨기므로 정렬 단추가 보이지 않는다. 좁은 폭용 정렬 선택은 아직 없다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "샘플 사이트 상품 사진은 바꾸지 않았다(`README.md`의 「사진」)."
            }
           ]
          }
         ]
        }
       ],
       "count": 3
      }
     ]
    },
    {
     "title": "1 — 2026-12-06",
     "id": "v1",
     "version": "1",
     "date": "2026-12-06",
     "intro": [
      {
       "t": "p",
       "text": "이 기록을 시작한 판이다. `origin/main`을 병합한 시점(커밋 `45264e0`)의 상태이고, 그 전 변경은 `git log`에 있다."
      }
     ],
     "parts": []
    }
   ]
  },
  "contributing": {
   "doc": {
    "title": "기여 안내",
    "intro": [
     {
      "t": "p",
      "text": "이 저장소가 Armatura의 원본이다. [문서 사이트](https://yjun1806.github.io/armatura/examples/sample-site/system/)는 GitHub Pages가 `main`의 파일을 그대로 내보낸 화면이라, `main`에 병합하면 문서 사이트도 함께 바뀐다. 따로 맞출 사본은 없다."
     }
    ],
    "sections": [
     {
      "title": "바꾼 뒤 할 일",
      "id": "y-1",
      "blocks": [
       {
        "t": "ol",
        "items": [
         {
          "blocks": [
           {
            "t": "p",
            "text": "바꾼 원본에 따라 만든 파일을 다시 만든다."
           },
           {
            "t": "ul",
            "items": [
             {
              "blocks": [
               {
                "t": "p",
                "text": "`tokens.json`을 바꿨으면 `python3 scripts/build_tokens.py`로 `tokens.css`를 다시 만든다."
               }
              ]
             },
             {
              "blocks": [
               {
                "t": "p",
                "text": "`src/`를 바꿨으면 `python3 scripts/build_bundle.py`로 `components/bundle.css`·`bundle.js`를 다시 만든다. 이 두 파일은 직접 고치지 않는다."
               }
              ]
             },
             {
              "blocks": [
               {
                "t": "p",
                "text": "JS를 바꿨으면 `python3 scripts/check_js_syntax.py`로 `var`가 없는지 본다(ES2022 문법). 있으면 종료 코드가 1이다."
               }
              ]
             },
             {
              "blocks": [
               {
                "t": "p",
                "text": "합본이나 규칙 문서를 바꿨으면 `python3 scripts/build_dist.py`로 `dist/`(합본·컴포넌트 목록·규칙 요약 파일)를 다시 만든다."
               }
              ]
             },
             {
              "blocks": [
               {
                "t": "p",
                "text": "문서 사이트가 읽는 원천(`README.md`·`USING.md`·`patterns.md`·`copy.md`·`CHANGELOG.md`·`CONTRIBUTING.md`·`tokens.json`·`components/`)을 바꿨으면 `python3 examples/sample-site/system/build.py`로 문서 사이트의 데이터 파일(`assets/data.js` 등)을 다시 만든다."
               }
              ]
             }
            ]
           }
          ],
          "num": 1
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "검사하고, 화면이 바뀌었으면 찍어 본다."
           },
           {
            "t": "ul",
            "items": [
             {
              "blocks": [
               {
                "t": "p",
                "text": "`python3 scripts/check_contrast.py`로 두 테마의 대비를 잰다. 미달이 있으면 종료 코드가 1이다."
               }
              ]
             },
             {
              "blocks": [
               {
                "t": "p",
                "text": "화면을 바꿨으면 `node tools/capture/capture.mjs`(처음 한 번 `npm ci --prefix tools/capture`)로 모든 미리보기를 밝음·어두움 × 1200·390px로 찍어 검사한다. 실패가 있으면 종료 코드가 1이고, 결과는 `out/capture/<시각>/index.html`에서 본다. 지난 결과와 견주려면 `--compare <이전 폴더>`."
               }
              ]
             },
             {
              "blocks": [
               {
                "t": "p",
                "text": "화면을 바꿨으면 `examples/sample-site/index.html`(문서 사이트 개요로 넘어간다)을 열고 위 막대 「샘플」의 사이트에서 컴포넌트끼리 맞물린 화면을 본다. 점검 순서는 `examples/sample-site/README.md`와 샘플 쪽 끝에 있다."
               }
              ]
             },
             {
              "blocks": [
               {
                "t": "p",
                "text": "미리보기가 바뀌었거나 컴포넌트를 더했으면 `node tools/capture/thumbs.mjs --only <이름,…>`(전체는 인자 없이)로 목록 카드 썸네일을 다시 찍고 `python3 scripts/build_bundle.py`로 목록 카드를 다시 만든다."
               }
              ]
             }
            ]
           }
          ],
          "num": 2
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "커밋하고 PR을 연다. `main`은 보호돼 있어 PR을 스쿼시 병합해야 들어간다. 병합하면 GitHub Pages가 문서 사이트를 다시 내보낸다."
           }
          ],
          "num": 3
         }
        ]
       }
      ]
     },
     {
      "title": "판 번호와 따라잡기",
      "id": "y-2",
      "blocks": [
       {
        "t": "p",
        "text": "바뀐 내용은 `CHANGELOG.md`에 판마다 적는다. 기본값이 바뀌어 복사해 간 제품이 고쳐야 하는 것이 있으면, 그 항목을 「복사해 간 제품이 고칠 것」에 쓴다. 판 번호는 `tokens.json`의 `version`이고, git tag는 아직 달지 않는다. 스크립트에는 판 번호가 없다(판 3까지 있던 `Armatura.version`의 `\"0.2.0\"`은 판 번호와 달라 판 3 뒤에 지웠다). 판을 확인할 때는 `tokens.json`의 `version`을 본다."
       },
       {
        "t": "p",
        "text": "가져갈 때 `CHANGELOG.md`에서 날짜가 붙은 맨 위 판 번호를 제품 쪽에 적고(맨 위 「다음 판(미출시)」은 아직 낸 판이 아니다), 다음에는 그 판 이후 항목만 읽어 따라잡는다."
       }
      ]
     }
    ]
   },
   "addSteps": [
    {
     "lines": [
      {
       "text": "**새 컴포넌트 만들기:** 이름은 `ui-<이름>`, 부분은 `__<부분>`, 변형은 `--<변형>`이다. 값은 의미 토큰에서만 가져오고, 상태는 클래스가 아니라 `aria-*`·`data-*`·`:disabled`로 건다. 포커스는 아래 「상태 표시」의 링을 그대로 쓴다.",
       "source": "README.md 「변형하고 확장하는 법」",
       "anchor": ""
      }
     ],
     "commands": []
    },
    {
     "lines": [
      {
       "text": "`src/css`·`src/js`: 컴포넌트 원본. 컴포넌트마다 한 파일이고, `build_bundle.py`가 이 파일들을 묶어 `components/bundle.*`를 만든다",
       "source": "README.md 「저장소 지도」",
       "anchor": ""
      }
     ],
     "commands": []
    },
    {
     "lines": [
      {
       "text": "컴포넌트마다 `components/<이름>/README.md`(언제 쓰나·마크업·하지 말 것)와 `preview.html`(그대로 옮겨 쓰는 예시)이 있다.",
       "source": "README.md 「빨리 시작하기」",
       "anchor": "k-readme"
      }
     ],
     "commands": []
    },
    {
     "lines": [
      {
       "text": "`src/`를 바꿨으면 `python3 scripts/build_bundle.py`로 `components/bundle.css`·`bundle.js`를 다시 만든다. 이 두 파일은 직접 고치지 않는다.",
       "source": "CONTRIBUTING.md 「바꾼 뒤 할 일」",
       "anchor": "y-1"
      }
     ],
     "commands": [
      "python3 scripts/build_bundle.py"
     ]
    },
    {
     "lines": [
      {
       "text": "JS를 바꿨으면 `python3 scripts/check_js_syntax.py`로 `var`가 없는지 본다(ES2022 문법). 있으면 종료 코드가 1이다.",
       "source": "CONTRIBUTING.md 「바꾼 뒤 할 일」",
       "anchor": "y-1"
      }
     ],
     "commands": [
      "python3 scripts/check_js_syntax.py"
     ]
    },
    {
     "lines": [
      {
       "text": "`python3 scripts/check_contrast.py`로 두 테마의 대비를 잰다. 미달이 있으면 종료 코드가 1이다.",
       "source": "CONTRIBUTING.md 「바꾼 뒤 할 일」",
       "anchor": "y-1"
      }
     ],
     "commands": [
      "python3 scripts/check_contrast.py"
     ]
    },
    {
     "lines": [
      {
       "text": "화면을 바꿨으면 `node tools/capture/capture.mjs`(처음 한 번 `npm ci --prefix tools/capture`)로 모든 미리보기를 밝음·어두움 × 1200·390px로 찍어 검사한다. 실패가 있으면 종료 코드가 1이고, 결과는 `out/capture/<시각>/index.html`에서 본다. 지난 결과와 견주려면 `--compare <이전 폴더>`.",
       "source": "CONTRIBUTING.md 「바꾼 뒤 할 일」",
       "anchor": "y-1"
      }
     ],
     "commands": [
      "node tools/capture/capture.mjs"
     ]
    },
    {
     "lines": [
      {
       "text": "미리보기가 바뀌었거나 컴포넌트를 더했으면 `node tools/capture/thumbs.mjs --only <이름,…>`(전체는 인자 없이)로 목록 카드 썸네일을 다시 찍고 `python3 scripts/build_bundle.py`로 목록 카드를 다시 만든다.",
       "source": "CONTRIBUTING.md 「바꾼 뒤 할 일」",
       "anchor": "y-1"
      }
     ],
     "commands": [
      "node tools/capture/thumbs.mjs --only <이름,…>",
      "python3 scripts/build_bundle.py"
     ]
    }
   ],
   "map": [
    {
     "t": "table",
     "head": [
      "자리",
      "무엇"
     ],
     "rows": [
      [
       "`tokens.json` → `tokens.css`",
       "토큰 원본과 만들어진 CSS 변수"
      ],
      [
       "`themes/`",
       "견본 테마 세 벌의 원천 `themes.json`과 덮어쓰기 CSS(`<id>.css`, `tokens.css` 다음에 불러온다)"
      ],
      [
       "`src/css`·`src/js`",
       "컴포넌트 원본. 컴포넌트마다 한 파일이고, `build_bundle.py`가 이 파일들을 묶어 `components/bundle.*`를 만든다"
      ],
      [
       "`components/`",
       "컴포넌트별 문서·미리보기와 합본 `bundle.css`·`bundle.js`"
      ],
      [
       "`dist/`",
       "한 파일 합본과 컴포넌트 목록 `components.json`, 가져다 쓰는 프로젝트에 두는 규칙 요약 파일 `AGENTS.armatura.md`"
      ],
      [
       "`patterns.md`·`copy.md`",
       "반복 문제의 해법, 표준 문구"
      ],
      [
       "`docs/brand/`",
       "Armatura 상징 SVG·PNG와 쓰는 법(`docs/brand/README.md`)"
      ],
      [
       "`docs/layout.md`·`examples/layouts/`",
       "배치 구조(원시 블록 다섯, 쌓임 설계, 옮기기 단계)와 영역 틀·폭 선 조립 예시 아홉 개"
      ],
      [
       "`scripts/`",
       "만들기와 검사(아래)"
      ],
      [
       "`ROADMAP.md`·`CONTRIBUTING.md`",
       "앞으로 할 일, 고친 뒤 다시 만들고 검사하는 순서"
      ]
     ]
    },
    {
     "t": "code",
     "lang": "bash",
     "text": "python3 scripts/build_tokens.py     # tokens.json → tokens.css, themes/themes.json → themes/*.css\npython3 scripts/build_bundle.py     # src → components/bundle.*, 전체 목록\npython3 scripts/build_dist.py       # dist/ 합본과 규칙 요약 파일\npython3 scripts/build_rules.py --check   # dist/AGENTS.armatura.md 가 README.md·USING.md 와 맞는지\npython3 scripts/check_contrast.py   # 글자·바탕 대비 검사\npython3 scripts/brand.py \"#E64885\"  # 대표색 하나로 brand 열 단계 만들기"
    },
    {
     "t": "p",
     "text": "만든 파일(`tokens.css` · `components/bundle.*` · `components/Catalog/preview.html` · `dist/` · `examples/sample-site/system/assets/data.js`·`component-docs.js`, README 의 `count:` 표식 안 숫자)은 손으로 고치지 않는다. 브랜치를 합칠 때 이 파일들이 충돌하면 원본(`src/` · `components/*/README.md`·`preview.html` · `tokens.json`)만 풀고, main 위에서 위 명령과 `python3 examples/sample-site/system/build.py`를 다시 돌려 만든다."
    }
   ],
   "extend": [
    {
     "t": "ul",
     "items": [
      {
       "blocks": [
        {
         "t": "p",
         "text": "**브랜드 색 바꾸기:** `brand-50`~`brand-900` 열 단계만 갈아 끼운다(`python3 scripts/brand.py \"#대표색\"`). `key`·`key-solid`·`key-text` 같은 의미 토큰은 이 단계를 가리키는 별칭이라 그대로 따라온다. 대표색이 `brand-400`이 되고, 세 조건을 지킨다: `brand-400`이 `neutral-950` 위 4.5:1 이상, `brand-500`이 흰 글자와 4.5:1 이상, `brand-600`이 흰 바탕 위 4.5:1 이상. 대표색의 색상각은 `danger`와 30도 이상 떨어져야 한다. 더 가까우면 `brand.py`가 값을 쓰지 않고 종료 코드 1로 멈춘다(「색 — 두 층」). 주 단추를 브랜드 색으로 칠하려면 `accent` 묶음을 `brand-*`로 다시 가리킨다."
        }
       ]
      },
      {
       "blocks": [
        {
         "t": "p",
         "text": "**글꼴 바꾸기:** `type.families`의 `sans`(본문·표지)·`display`(제목·큰 숫자)·`mono`(코드) 세 줄만 바꾼다. 스타일 이름(`heading-1`, `body` …)은 그대로 둔다. 화면에서 쓰는 클래스는 `ui-type-heading-1`, `ui-type-body`처럼 `ui-type-` 접두가 붙는다."
        }
       ]
      },
      {
       "blocks": [
        {
         "t": "p",
         "text": "**모양 바꾸기:** 모서리를 더 둥글게, 그림자를 더 깊게 하려면 `radius-*`·`shadow-*` 값을 바꾼다. 컴포넌트 CSS는 손대지 않아도 따라온다."
        }
       ]
      },
      {
       "blocks": [
        {
         "t": "p",
         "text": "**견본 테마에서 시작하기:** `themes/<id>.css`(먹·숲·자두)를 `tokens.css` 바로 다음에 불러오면 브랜드 색·글꼴·모서리·그림자가 한꺼번에 바뀐다. 한 파일 합본 `dist/armatura.css`를 쓰면 테마를 그 뒤에 불러온다. 합본의 토큰이 층 밖 맨 위에 있어 앞에 둔 테마는 지기 때문이다. 합본을 `<style>`에 통째로 넣는 아티팩트는 테마를 별도 `<style>`로 두고 `@import`를 그 맨 위에 둔다(`themes/README.md` 「쓰는 법」). 내 테마는 `themes/themes.json`에 대표색 하나와 글꼴·모서리·그림자 값을 적고 `python3 scripts/build_tokens.py`로 만든다. 이 네 묶음 밖의 토큰(의미 토큰·간격·밀도)을 적으면 `build_themes.py`가 멈추고, `check_contrast.py`가 견본 테마마다 두 테마 × 프리셋 대비와 키·위험 색상각을 다시 잰다."
        }
       ]
      },
      {
       "blocks": [
        {
         "t": "p",
         "text": "**테마 더하기:** 새 테마는 의미 토큰만 다시 정의하는 블록 하나다. 원시 팔레트는 건드리지 않는다."
        },
        {
         "t": "code",
         "lang": "css",
         "text": "[data-theme=\"ocean\"] {\n  --bg: var(--neutral-50);\n  --accent: oklch(55% 0.13 200);\n  --accent-text: oklch(48% 0.12 200);\n  --focus-ring: oklch(60% 0.13 200);\n}"
        }
       ]
      },
      {
       "blocks": [
        {
         "t": "p",
         "text": "**변형 더하기:** 기존 컴포넌트에 `ui-<이름>--<새 변형>` 클래스를 제품 층에 더한다. 컴포넌트가 내부 변수(`--_h`, `--_soft`, `--_ink` 같은 `--_` 접두)로 짜인 곳은 그 변수만 바꾸면 된다."
        },
        {
         "t": "code",
         "lang": "css",
         "text": "@layer product {\n  .ui-btn--brand-outline { background: transparent; color: var(--accent-text); border-color: var(--accent); }\n  .ui-badge--neutral-strong { --_soft: var(--text); --_ink: var(--bg); --_dot: var(--bg); }\n}"
        }
       ]
      },
      {
       "blocks": [
        {
         "t": "p",
         "text": "**새 컴포넌트 만들기:** 이름은 `ui-<이름>`, 부분은 `__<부분>`, 변형은 `--<변형>`이다. 값은 의미 토큰에서만 가져오고, 상태는 클래스가 아니라 `aria-*`·`data-*`·`:disabled`로 건다. 포커스는 아래 「상태 표시」의 링을 그대로 쓴다."
        }
       ]
      },
      {
       "blocks": [
        {
         "t": "p",
         "text": "**토큰 더하기:** 새 의미 토큰이 필요하면 쓰임 이름으로 짓고(`sidebar-bg`, `chart-grid`), 값은 원시 팔레트의 별칭으로 둔다. 화면 코드가 원시 팔레트(`neutral-*`, `brand-*`)를 직접 쓰게 하지 않는다."
        }
       ]
      }
     ]
    }
   ],
   "readmeHeads": [
    {
     "title": "하지 말 것",
     "count": 120
    },
    {
     "title": "마크업",
     "count": 100
    },
    {
     "title": "언제 쓰나",
     "count": 100
    },
    {
     "title": "소비자가 주는 것",
     "count": 98
    },
    {
     "title": "해야 할 것",
     "count": 93
    },
    {
     "title": "행동",
     "count": 88
    },
    {
     "title": "움직임",
     "count": 84
    },
    {
     "title": "좁은 폭",
     "count": 23
    },
    {
     "title": "바꿔 쓸 때 지킬 것",
     "count": 21
    },
    {
     "title": "좁은 폭·손가락 화면",
     "count": 21
    },
    {
     "title": "푸는 문제",
     "count": 21
    },
    {
     "title": "좁은 폭과 넘침",
     "count": 15
    },
    {
     "title": "쓰는 컴포넌트",
     "count": 14
    },
    {
     "title": "반응형",
     "count": 13
    },
    {
     "title": "화면 순서 (위에서 아래로)",
     "count": 7
    },
    {
     "title": "쓰는 부품",
     "count": 6
    },
    {
     "title": "화면 순서",
     "count": 6
    },
    {
     "title": "접근성",
     "count": 3
    }
   ],
   "readmeTotal": 122,
   "previewHead": "<!-- @dsCard group=\"Actions\" height=400 -->",
   "groups": [
    {
     "id": "Overview",
     "label": "둘러보기"
    },
    {
     "id": "Foundations",
     "label": "기본 요소"
    },
    {
     "id": "Layout",
     "label": "배치"
    },
    {
     "id": "Navigation",
     "label": "탐색"
    },
    {
     "id": "Actions",
     "label": "동작"
    },
    {
     "id": "Forms",
     "label": "입력"
    },
    {
     "id": "Feedback",
     "label": "상태"
    },
    {
     "id": "Overlays",
     "label": "겹침"
    },
    {
     "id": "Data",
     "label": "데이터"
    },
    {
     "id": "Content",
     "label": "내용"
    },
    {
     "id": "Identity",
     "label": "사람"
    },
    {
     "id": "Templates",
     "label": "화면 견본"
    }
   ]
  },
  "foundations": {
   "rules": {
    "color": [
     {
      "title": "색 — 두 층",
      "blocks": [
       {
        "t": "p",
        "text": "토큰은 두 층이다. 원시 팔레트(`neutral-*`, `brand-*`)는 값을 담고, 의미 토큰(`bg`, `surface`, `text`, `accent` …)은 쓰임을 담는다. **화면 코드는 의미 토큰만 쓴다.** 원시 팔레트를 직접 쓰면 테마를 바꿀 때 그 자리만 따라오지 않는다."
       },
       {
        "t": "ul",
        "items": [
         {
          "blocks": [
           {
            "t": "p",
            "text": "바탕은 흰색 한 장이 기본이다. 페이지 `bg`, 카드·표·입력 칸 `surface`, 대화상자·메뉴처럼 뜨는 것 `surface-raised`, 움푹한 자리(코드 블록·꺼진 스위치) `surface-sunken`. 꺼지거나 읽기 전용인 입력 칸은 `control-disabled`, 스켈레톤은 `surface-skeleton`이다. 넓은 면에 색을 깔지 않는다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "앱 틀(`AppShell`)의 사이드 영역만 회색 `bg-side`다. 본문은 흰 `bg` 그대로이고, 두 영역 사이에 선을 긋지 않는다. 사이드에서 지금 있는 메뉴 항목은 뜬 면(`surface-raised`, 밝은 테마는 흰 면)에 `shadow-sm`과 1px `border` 고리를 둔다. 회색 사이드 위의 hover 바탕은 `bg-side-hover`다(`surface-hover`는 회색 위에서 거의 보이지 않는다). 지금 항목은 hover보다 옆 띠와 더 갈려야 한다. 어두운 테마에서는 알약 `neutral-800`(옆 띠와 1.23:1), hover `neutral-850`(1.07:1)이다(`check_contrast`의 상태 순서 검사). 사이드바를 앱 틀 밖에 따로 쓰거나 휴대폰 서랍 안에 둘 때는 지금 항목이 회색 `accent-soft` 바탕이다. 서랍 면이 흰 `surface-raised`라 흰 면 강조가 보이지 않기 때문이다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "글자는 세 단계다. 제목·본문 `text`, 보조 `text-2`, 메타·자리표시 `text-3`. 표 칸·목록 행처럼 읽어야 하는 값은 `text`이고, `text-2`는 설명 문장에만 쓴다. 옅은 글자가 많아지면 화면 전체가 흐려 보인다. 세 단계 모두 `bg`·`surface`·`surface-sunken` 위에서 4.5:1 이상이다. 꺼진 요소만 `text-disabled`를 쓴다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "화면의 대부분은 회색이다. 바탕·면·선·글자가 모두 `neutral-*`에서 오고, 색은 상태와 브랜드 표시에만 남긴다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "`accent`(검정)는 주 동작 색이다. 주 단추·탭 밑줄·진행 막대에 쓴다. 켜진 체크박스·라디오·스위치는 `accent`가 아니라 아래 `check-fill` 자리다. 링크와 선택된 탭 글자는 `accent-text`(본문과 같은 잉크)이고, 글 안의 링크는 밑줄로 구분한다. 메뉴 항목·목록 행·사이드바·카드·타일처럼 덩어리째 눌리는 링크는 `<a>`여도 밑줄을 긋지 않는다. 생김새(바탕·테두리·올렸을 때 바뀜)가 이미 눌린다고 말하기 때문이다. 선택된 행·메뉴 항목의 바탕은 회색 `accent-soft`다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "`key`(체리 캔디 #E64885, `oklch(64% 0.199 1)`)는 브랜드 키 컬러다. 면을 칠하지 않고, 회색 화면에서 **시선이 가야 할 강조 포인트**에만 켠다:"
           },
           {
            "t": "ul",
            "items": [
             {
              "blocks": [
               {
                "t": "p",
                "text": "진행 막대(`ui-progress`), 선택된 탭·상단 메뉴의 밑줄, 사이드바·하단 메뉴에서 지금 있는 곳의 아이콘"
               }
              ]
             },
             {
              "blocks": [
               {
                "t": "p",
                "text": "개수 배지(`ui-badge--count`), 새 소식 점(`ui-status-dot--key`)"
               }
              ]
             },
             {
              "blocks": [
               {
                "t": "p",
                "text": "차트 하나에 한 곳. 비교 계열이 함께 있을 때의 지금 계열(가계부의 이번 달 선, 비교 계열은 회색), 또는 막대 하나(오늘·선택된 막대, `Chart`의 `highlight`)다. 계열이 하나뿐인 막대·선 차트와 스파크라인은 `data-1`로 그린다. 막대 30개나 선 전체를 체리로 칠하면 화면이 진해진다"
               }
              ]
             },
             {
              "blocks": [
               {
                "t": "p",
                "text": "할인율·혜택 숫자 같은 한두 글자 강조(`key-text`)"
               }
              ]
             },
             {
              "blocks": [
               {
                "t": "p",
                "text": "상세 화면에 하나뿐인 결정적 동작의 키 단추(`ui-btn--key`) — 「결제하기」「가입하기」 정도. 목록·설정·폼의 주 단추는 검정이다."
               }
              ]
             }
            ]
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "**체리는 한 화면 세 자리까지다.** 지금 위치(메뉴 아이콘·탭 밑줄) 하나, 차트 한 점 하나, 결정 단추나 개수 배지 하나다. 네 번째 자리가 필요해 보이면 그중 덜 중요한 것을 회색이나 잉크로 내린다. 예를 들어 탭 안 개수 배지는 중립 회색 원이다. 탭 넷의 개수가 모두 체리면 밑줄과 합쳐 다섯 자리가 된다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "체리를 넓은 면·제목·본문 글자·카드 바탕·주 단추·장식·선택 표시에 칠하지 않는다. 한 화면에서 키 컬러가 여러 곳에 보여도 하나하나는 작은 표시여야 한다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "`key`와 `danger`는 색상각(oklch hue)이 30도 이상 떨어져야 한다. 더 가까우면 개수 배지·진행 막대 같은 키 컬러 표시가 오류로 읽힌다. `python3 scripts/brand.py`가 두 테마에서 이 간격을 재고, 30도 미만이면 `tokens.json`을 고치지 않고 종료 코드 1로 끝낸다(`--force`로만 넘긴다). `check_contrast.py`도 같은 간격을 잰다. 기본 스타일은 두 테마 모두 32도 떨어져 있다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "**소비자 화면 프리셋.** 상점·가입처럼 손님이 보는 화면 묶음은 최상위 요소에 `data-preset=\"consumer\"`를 달 수 있다. 그 안에서만 `accent`·`accent-hover`·`accent-pressed`가 `key-solid` 계열로, `text-on-accent`가 `text-on-key`로 바뀌어 주 단추가 체리 면이 된다. `accent-soft`·`accent-text`·`focus-ring`은 회색·잉크 그대로다. 선택 표시 짝 `check-fill`·`check-mark`도 바꾸지 않는다. 그래서 프리셋 안에서도 켜진 체크박스·라디오·스위치와 고른 선택 카드는 잉크다. 기본값은 여전히 검정 주 단추이고, 프리셋은 고객 화면 묶음에만 건다. 업무 화면·설정·폼에 걸면 체리가 화면 곳곳의 주 단추를 칠해 위의 「작은 표시」 규칙이 깨진다. 샘플에서는 `examples/sample-site/store`만 이 프리셋을 쓴다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "**선은 두 단계다.** 묶기만 하는 상자(표·카드·목록)는 바깥 틀에 `border`, 그 안의 행 사이에 한 단계 옅은 `border-subtle`을 쓴다. 회색 사이드(`bg-side`)와 떠 있는 면(`surface-raised`: 팝오버·메뉴·대화상자·서랍·시트) 위에서는 `border-subtle`이 바탕에 묻히므로 안쪽 선도 `border`다. 언제나 들어가는 바탕 CSS(`00-base.css`)가 그 안에서 `--border-subtle`을 `--border`로 덮어 둔다. 그래서 `--pick`으로 `AppShell` 없이 만든 묶음에도 이 덮기가 들어간다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "**누르거나 입력하는 요소의 테두리는 옅은 `control-border` 하나다.** 입력 칸·선택 상자·보조 단추·거르기 칩·토글·「+N」이 같은 선을 쓴다. 한 줄에 입력 칸과 단추가 나란히 있을 때 테두리 색이 갈리지 않는다. 마우스를 올리면 한 단계 진한 `border-hover`(밝은 테마 74%), 포커스는 포커스 윤곽이다. 분할 선택(`SegmentedControl`) 틀은 선 없이 옅은 바탕(`surface-sunken`)으로만 묶고, 옆 띠·사이드바·움푹한 면 위에서는 한 단계 진한 `surface-pressed`를 쓴다(`ui-segmented--on-sunken`)."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "**조작 요소 테두리를 3:1 로 진하게 두지 않는다(2026-12-06 결정).** 전에는 `control-border`가 바탕과 3:1(WCAG 1.4.11)이 되는 63% 회색이었다. 사용자가 「분할 선택에 검정 테두리가 생긴 것이 별로이고, 검정 테두리를 단 조작 요소들이 이질감이 든다」고 해 `border-strong`과 같은 옅은 회색(밝은 테마 86%, 어두운 테마 46%)으로 내렸다. 그래서 입력 칸의 평소 경계는 3:1 이 되지 않는다. 칸이 어디 있는지는 이름표·칸 안 글자·칸 바탕(`surface`)이 함께 알린다. **평소 경계는 WCAG 1.4.11 을 채우지 않는다. 사용자 결정에 따른 예외다.** hover 선은 손가락 화면·키보드 사용자에게 생기지 않으므로 이 예외를 메우지 못한다. 그래서 hover 선도 3:1 로 진하게 두지 않는다(74%, 흰 바탕과 2.31:1). 포커스 때 테두리(`accent`)·윤곽(`focus-ring`)은 3:1 이상이다. 체크박스·라디오·스위치·슬라이더 손잡이·선택 카드 표식·RowList 표식처럼 테두리가 곧 모양인 표식은 `check-border`로 3:1 을 지킨다."
           },
           {
            "t": "table",
            "head": [
             "토큰",
             "쓰는 곳",
             "대비"
            ],
            "rows": [
             [
              "`border-subtle`",
              "묶음 안의 선: 표 행 사이·목록 구분선·차트 격자선·요약 칸 사이. `bg-side`·`surface-raised` 위에서는 `border`를 쓴다",
              "요구 없음. `border`와 값이 같으면 `check_contrast.py`가 실패한다"
             ],
             [
              "`border`",
              "묶음의 경계: 카드·표 바깥 틀·표 머리 아래 선",
              "요구 없음"
             ],
             [
              "`border-strong`",
              "`border`보다 진한 구분선",
              "요구 없음(장식에 가까운 선)"
             ],
             [
              "`control-border`",
              "누르거나 입력하는 모든 요소: 입력 칸·선택 상자·OTP·숫자 입력 칸·보조 단추·칩·토글·「+N」·파일 올리기 점선",
              "요구 없음(일부러 옅다, 1.4.11 예외). `border-hover`와 1.4:1 미만이면 `check_contrast.py`가 실패한다(hover 가 안 보인다)"
             ],
             [
              "`border-hover`",
              "포인터가 올라간 조작 요소, 링크 밑줄색",
              "바탕과 3:1 을 요구하지 않는다. `control-border`와 1.4:1 이상(hover 가 보이는지)"
             ],
             [
              "`check-border`",
              "꺼진 체크박스·라디오·스위치 트랙·슬라이더 손잡이·선택 카드 표식·RowList 빈 원",
              "`bg`·`bg-side`·`surface`·`surface-raised`·`surface-sunken` 위 3:1 이상(WCAG 1.4.11)"
             ]
            ]
           },
           {
            "t": "p",
            "text": "조작 요소 테두리를 `border-strong`으로 칠하지 않는다. 지금은 두 값이 같지만 하는 일이 다르다. `check_contrast.py`는 `check-border`의 3:1과, 포커스 윤곽(`focus-ring`)의 모든 바탕 위 3:1, 포커스 때 테두리(`accent`)의 hover 바탕을 뺀 모든 바탕 위 3:1을 검사한다. hover 선은 「hover 가 보이는지」(`control-border`와 1.4:1)만, 분할 선택 틀은 「놓인 바탕과 다른 색인지」만 따로 본다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "선택 표시(켜진 체크박스·라디오·스위치, 고른 선택 카드)는 `check-fill` 바탕에 `check-mark` 모양이다. 두 테마 모두 잉크(밝은 테마 검정, 어두운 테마 흰색)이고 프리셋이 바꾸지 않는다. 그래서 `consumer` 프리셋에서 주 단추가 체리가 되어도 선택 표시는 잉크로 남는다. `check_contrast.py`가 모든 테마·프리셋에서 `check-mark`/`check-fill`과 `check-fill`/`bg` 3:1을 재고, 프리셋이 이 둘을 바꾸면 실패한다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "차트 색은 하는 일로 고른다. 계열 구분은 `data-1`~`data-8`을 이 순서대로 고정해 쓰고(필터로 계열이 줄어도 남은 계열의 색은 바뀌지 않는다), 아홉째부터는 `data-other`(회색 「기타」)로 묶는다. 크기는 한 색상의 `data-seq-1`~`5`, 양·음은 `data-div-neg`·`data-div-mid`·`data-div-pos`. 상태 색(`success` 등)을 차트 계열로 쓰지 않는다. 이 팔레트는 dataviz 스킬의 검증된 기본값이며, 색만으로 계열을 구분하지 않도록 범례와 직접 라벨을 함께 둔다(자세히는 `Chart`)."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "**차트 막대는 가볍게 그린다.** `Chart`의 그리기 상수는 끝 모서리 R 2px, 막대 폭 상한 CAP 20px, 칸 대비 막대 비율 band 0.6이다. 그렇게 잰 막대가 8px보다 가늘면 band 0.7, R 0으로 그리고 막대에 `is-thin`을 단다. 390px에서 30일 막대도 모두 그린다. 격자선은 `border-subtle`이다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "**집계가 끝나지 않은 구간(partial)은 계열 색을 지킨다.** `spec.partialFrom`이나 행의 `partial: true`가 붙은 막대는 계열 색 30%를 면 색에 섞은 채움에 계열 색 1.5px 테두리다. `is-thin` 막대는 테두리 없이 55% 채움이다. 선은 점선, 점은 속이 빈 원이다. 체리는 그 막대가 `highlight`일 때만 나온다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "**차트의 상태는 글자 라벨로 알린다.** 예산을 넘은 분류처럼 상태가 있는 막대도 색을 바꾸지 않는다. 행에 `note`·`tone`을 주면 값 라벨 뒤에 「 · 예산 넘음」이 tone 글자색(`danger-text` 등)으로 붙는다. 상태 색을 차트 계열로 쓰지 않는다는 위 규칙은 그대로다."
           }
          ]
         }
        ]
       }
      ]
     },
     {
      "title": "상태 색 — 색 하나에 뜻 하나",
      "blocks": [
       {
        "t": "table",
        "head": [
         "상태",
         "진한 색(아이콘·점·테두리)",
         "옅은 바탕",
         "글자",
         "뜻"
        ],
        "rows": [
         [
          "success",
          "`success`",
          "`success-soft`",
          "`success-text`",
          "끝났다·정상이다"
         ],
         [
          "info",
          "`info`",
          "`info-soft`",
          "`info-text`",
          "진행 중이다·알아 두면 좋다"
         ],
         [
          "warning",
          "`warning`",
          "`warning-soft`",
          "`warning-text`",
          "누군가의 답·확인을 기다린다·곧 문제가 된다"
         ],
         [
          "danger",
          "`danger`",
          "`danger-soft`",
          "`danger-text`",
          "막혔다·실패했다·되돌릴 수 없다"
         ],
         [
          "중립",
          "`text-3`",
          "`surface-sunken`",
          "`text-2`",
          "시작 전·꺼짐·판단할 수 없음"
         ]
        ]
       },
       {
        "t": "ul",
        "items": [
         {
          "blocks": [
           {
            "t": "p",
            "text": "자리마다 낱말이 달라도(완료·반영됨·성공) 뜻이 같으면 같은 상태 색을 쓴다. 제품은 낱말을 상태에 놓는 대응표를 하나 갖는다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "상태 색은 브랜드 색을 따라 바뀌지 않는다. 브랜드가 빨강이어도 `danger`는 그대로다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "색만으로 상태를 말하지 않는다. 낱말이나 아이콘이 늘 같이 간다(`Badge`, `Alert`, `Toast`)."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "분류(종류·출처·부서)는 상태가 아니다. 상태 색 대신 테두리만 있는 중립 `Tag`로 그린다. 같은 색이 상태로 읽히기 때문이다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "상태 색은 두 벌이다. 점·아이콘·테두리처럼 작은 표식은 진한 색(`success` …), 누적 막대 칸처럼 면적이 있는 표식은 채도를 낮춘 채움 색(`success-fill`·`info-fill`·`warning-fill`·`danger-fill`)이다. 진한 색을 넓게 칠하면 여러 칸이 이어질 때 화면이 시끄러워진다. 채움 색도 `surface` 위 3:1 이상이다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "상태를 더 나눠야 하면(예: 「이번 범위 밖」) 새 색을 만들지 말고 기존 색에 모양(빗금·속 빈 점)을 더한 변형으로 만든다."
           }
          ]
         }
        ]
       }
      ]
     }
    ],
    "type": [
     {
      "title": "글자",
      "blocks": [
       {
        "t": "ul",
        "items": [
         {
          "blocks": [
           {
            "t": "p",
            "text": "세 역할이다. 제목·큰 숫자는 `font-display`(`display-lg`, `display`, `heading-*`), 본문은 `font-sans`(Pretendard), 코드는 `font-mono`(IBM Plex Mono, `code`)다. 자릿수를 맞추는 숫자(`numeric`)는 고정폭 글꼴이 아니라 본문 글꼴에 `tabular-nums`를 켠 것이다. `ui-type-numeric` 클래스는 `tabular-nums`까지 입히지만, `font: var(--type-numeric)` 축약은 `font-variant-numeric`을 담지 못한다. 그래서 부품·제품 CSS에서 축약을 쓰면 `font-variant-numeric: tabular-nums`를 따로 단다. 표지 글자(`overline`)는 한글이므로 본문 글꼴로 쓴다. 고정폭 글꼴에는 한글이 없어 한글 문장에 쓰면 낱말 사이가 벌어진다. 그래서 `mono` 스택은 한글이 나오면 Pretendard → Apple SD Gothic Neo → Malgun Gothic 순으로 받는다. 그래도 빈칸은 고정폭 글꼴의 넓은 빈칸이라 낱말 사이가 벌어져 보인다. 한글 문장(폼 값 결과 줄, 이벤트 기록, 안내)은 `mono`로 쓰지 않고 본문 글꼴에 `tabular-nums`를 켠다. 코드 속 주석의 한글만 `mono`다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "**제목 굵기는 크기로 정한다.** 20px 이상 제목은 700, 15~17px 제목과 요약 숫자는 600, 라벨·캡션은 500, 본문은 400이다. 650처럼 중간 굵기는 쓰지 않는다. 대체 글꼴(Apple SD Gothic Neo, Malgun Gothic)에 그런 굵기가 없다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "스타일은 아래 표에서 고른다. 새 크기는 밀도 역할 표(`tokens.json`의 `density.roles`)에 그 크기가 들어갈 자리가 있을 때만 더한다. `title-lg`·`body-xl`이 그렇게 더한 것이다(2026-12-07). 크기·줄 높이는 px이다. 「좁은 폭」은 599px 이하 화면이다. 「…만」이라고 적은 칸은 토큰 값은 그대로이고 그 클래스만 바뀐다."
           },
           {
            "t": "table",
            "head": [
             "스타일",
             "크기/줄 높이",
             "굵기",
             "좁은 폭",
             "쓰는 곳"
            ],
            "rows": [
             [
              "`display-lg`",
              "56/64",
              "700",
              "31/38(`display`의 좁은 폭 값과 같다)",
              "랜딩 첫 제목. 한 화면에 하나"
             ],
             [
              "`display`",
              "36/44",
              "700",
              "31/38",
              "답 숫자를 담은 화면 제목(「오늘 출고할 주문 9건」)"
             ],
             [
              "`heading-1`",
              "26/32",
              "700",
              "24/32",
              "화면 제목 h1, 상품 이름"
             ],
             [
              "`heading-2`",
              "20/28",
              "700",
              "18/26 600, 자간 -0.01em",
              "대화상자·서랍·시트 제목, 랜딩 절 제목"
             ],
             [
              "`heading-3`",
              "16/24",
              "600",
              "17/24",
              "카드 제목, 상단 막대 제목"
             ],
             [
              "`title`",
              "15/24",
              "600",
              "15/24 그대로",
              "입력 칸 글자, 체크·스위치 라벨, 큰 단추, 목록 상자 항목"
             ],
             [
              "`section-title`",
              "15/24",
              "600",
              "17/24",
              "절 제목(`ui-section__title`), 차트 제목, 알림 제목"
             ],
             [
              "`title-lg`",
              "17/24",
              "600",
              "그대로",
              "밀도 역할용. `regular`의 절 제목·읽는 글 h3, `spacious`의 카드 제목"
             ],
             [
              "`stat`",
              "`clamp(20px, 13cqi, 28px)`/1.2",
              "600",
              "같은 식(390px 2열에서 20)",
              "요약 타일 숫자. `tabular-nums`"
             ],
             [
              "`body-xl`",
              "17/28",
              "400",
              "그대로",
              "밀도 역할용. `spacious`의 읽는 글과 쪽 머리 설명"
             ],
             [
              "`body-lg`",
              "16/26",
              "400",
              "그대로",
              "읽는 글, 랜딩 소개 문단"
             ],
             [
              "`body`",
              "14/22",
              "400",
              "16/24",
              "기본 본문"
             ],
             [
              "`body-sm`",
              "13/20",
              "400",
              "14/20",
              "표 칸, 도움말, 도구 줄 컨트롤 글자, 쌓인 행 메타 줄"
             ],
             [
              "`label`",
              "14/20",
              "500",
              "그대로",
              "단추·탭·입력 칸 이름"
             ],
             [
              "`label-sm`",
              "12/16",
              "600",
              "그대로",
              "작은 단추, 사진 위 배지"
             ],
             [
              "`caption`·`overline`",
              "12/16",
              "500",
              "그대로",
              "시각·메타, 요약 타일 라벨"
             ],
             [
              "`code`",
              "12.5/18",
              "400",
              "그대로",
              "코드(IBM Plex Mono)"
             ],
             [
              "`numeric`",
              "13/20",
              "500",
              "그대로",
              "자릿수를 맞추는 숫자"
             ]
            ]
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "**요약 숫자는 제목보다 한 단계 가볍다.** `stat`은 600이고 상한 28px이다. 화면 제목 `display` 36px의 78%라, 요약 타일 숫자가 화면 제목과 겨루지 않는다. 상품 상세의 대표 가격도 이름보다 작게 둔다. 샘플 상점은 가격 22/28 600(좁은 폭 20), 이름 `heading-1` 26(599px 이하 24)이다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "**좁은 폭에서 절 제목은 본문보다 크다.** 599px 이하에서 본문이 16px로 커지므로 `section-title`·`ui-heading--3`·카드 제목은 17/24, 절·서랍 안 소제목은 16/24 600이다. 컨트롤이 빌려 쓰는 `title` 토큰은 바꾸지 않는다. 입력 칸 글자와 단추 글자가 17px로 커지지 않게 하려는 것이다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "제품 CSS 는 글자 크기·줄 높이를 숫자로 쓰지 않고 변수로 쓴다. 스타일마다 `--type-<이름>-size`·`-line`·`-weight`, 자간이 있는 것(`display-lg`·`display`·`heading-1`~`3`·`stat`)은 `-tracking`, 그리고 한 줄로 쓰는 `--type-<이름>`(`<굵기> <크기>/<줄 높이> <글꼴>`)이 있다. 이름은 위 19개 스타일과 같다. `font: var(--type-body-sm)` 또는 `font-size: var(--type-body-sm-size); line-height: var(--type-body-sm-line)`. `font` 축약은 자간을 건드리지 않으니 자간이 있으면 `letter-spacing: var(--type-heading-2-tracking)`을 따로 쓴다. 크기와 줄 높이를 서로 다른 스타일에서 섞지 않는다(`-size`는 `body`, `-line`은 `body-sm` 같은 조합 금지). 값은 테마에 따라 바뀌지 않고 `:root`에 있다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "**좁은 화면(599px 이하)에서는 본문 두 단계와 절 제목(`section-title`)이 커지고, 큰 제목 넷의 값이 바뀐다.** `body`가 14/22에서 16/24로, `body-sm`이 13/20에서 14/20으로, `section-title`이 15/24에서 17/24로 바뀐다. `display`는 31/38, `heading-1`은 24/32, `heading-2`는 18/26 600(자간 -0.01em), `heading-3`은 17/24다(2026-12-07에 `heading.css`의 클래스 규칙에서 토큰으로 올렸다. 경계도 500px에서 599px 하나로 합쳤다). 390px 휴대폰에서 본문은 16px, 표 칸 글자는 14px이다. `:root` 변수는 컨테이너 쿼리로 바꿀 수 없어 화면 폭 `@media (max-width: 599.98px)`로 나눈다. 그래서 넓은 화면 안의 좁은 상자에서는 커지지 않는다. 변수를 읽는 부품은 따로 고치지 않아도 따라온다. 이 일곱 밖의 스타일(`label`·`caption`·`stat` 등)은 미디어 쿼리로 바뀌지 않는다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "마크업에서 스타일을 통째로 입히는 클래스는 `ui-type-display`, `ui-type-heading-1`, `ui-type-body`, `ui-type-label`, `ui-type-code` …처럼 `ui-type-` 접두가 붙고 `@layer armatura` 안에 있다. 값은 위 변수를 읽는다. 제품의 `.title`·`.label`·`.code` 같은 이름과 부딪치지 않는다. 접두 없는 옛 이름(`.title`, `.body` …)은 없앴다. 옛 이름을 쓰던 제품은 마크업을 `ui-type-*`로 바꾸거나, 바꾸는 동안 제품 CSS에 `.title { font: var(--type-title); }`처럼 필요한 줄만 둔다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "`hidden` 속성은 부품이 `display`를 정해 둔 곳(`ui-alert`·`ui-card`·`ui-btn`·`ui-stack` …)에서도 늘 감춘다(`00-base`의 전역 규칙, 층 안 `!important`). 보이려면 `hidden`을 뗀다. 브라우저 찾기에 열리는 `hidden=\"until-found\"`는 뺀다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "한글 본문에는 `word-break: keep-all`(`ui-root`가 건다), 제목에는 `text-wrap: balance`. 그 밖의 글에는 `ui-root`가 `text-wrap-style: pretty`를 물려, 문단 마지막 줄에 한 어절(「주세요.」)만 남지 않는다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "**줄바꿈 단위.** 한 덩어리로 읽는 값은 줄 사이에서 갈라지지 않는다. 인라인 코드(`ui-prose`의 `code`, `ui-code`)는 줄 안 상자라 붙임표(「radius- / md」)에서 꺾이지 않고 통째로 다음 줄로 넘어간다. 줄 폭보다 긴 코드만 안에서 꺾인다. 표 칸 안의 코드·날짜는 아예 꺾지 않는다. 날짜·시각은 `<time>`으로 감싼다(`ui-root` 안의 `time`은 한 줄이다). 표의 숫자 칸(`ui-table__num`, 「12 / 24」)도 한 줄이다. 주문 번호처럼 붙임표가 든 값은 `ui-table__nowrap`. 가운뎃점으로 잇는 메타 줄은 글자 「 · 」로 잇지 않고 항목마다 span 으로 감싸 `ui-text--meta`를 단다. 점이 줄 끝에 매달리지 않고, 「담당 / 선이안」처럼 항목이 갈리지 않는다. 문장 속에 이름을 늘어놓을 때(「클래스·속성: `ui-btn`, `ui-btn--primary`」)는 쉼표로 잇는다. 링크 안 인라인 코드는 링크 밑줄을 그대로 받는다(줄 안 상자라 `text-decoration: inherit`로 잇는다). 칩 바로 뒤에 붙은 쉼표·조사는 칩과 한 덩어리다(`bundle.js`가 `ui-code-glue`로 감싼다). 오류 번호는 문장 끝 괄호 「(503).」 대신 「(오류 503).」로 쓰고 「오류」와 숫자 사이는 줄바꿈 없는 빈칸(U+00A0)이다. 화면 검사의 「낱말 안 줄바꿈」·「감긴 마지막 줄」·「줄 끝 가운뎃점」·「빈 들여쓰기 줄」·「링크 밑줄 빠짐」 경고가 이 규칙을 본다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "읽는 글은 `measure`(680px, 옛 이름 `prose-max`)에서 멈춘다. 16px 글자로 한 줄 약 42자, 줄 번호가 붙은 코드 상자에 약 80자가 들어간다. 줄을 맞추는 숫자는 `tabular-nums`."
           }
          ]
         }
        ]
       }
      ]
     }
    ],
    "space": [
     {
      "title": "간격 — 그릇이 정한다",
      "blocks": [
       {
        "t": "ul",
        "items": [
         {
          "blocks": [
           {
            "t": "p",
            "text": "간격은 원시 값(`space-*`)이 아니라 역할 토큰에서 고른다. 역할은 요소가 어느 그릇 안에 있느냐로 정해진다. 항목 안 낱말과 아이콘 사이는 `space-4`, 한 항목의 두 줄 사이 `gap-tight`, 줄 안 `gap-item`, 상자 안 `gap-group`, 절 안 `gap-block`, 쪽 안 `gap-section`이다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "**묶음 안은 가깝게, 묶음 사이는 멀게.** 절 안 덩어리 사이(`gap-block`)와 쪽 안 덩어리 사이(`gap-section`)는 모든 밀도와 모든 폭에서 1:2다. 두 값이 비슷하면 모든 것이 고르게 떠서 답답해 보인다. 그래서 절 제목 아래(`gap-block`)는 절 위(`gap-section`)보다 좁다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "한 그릇 안의 형제 사이는 한 값이다. 요소마다 margin을 주지 않고 부모의 `gap`으로 준다. 쪽의 위·아래·좌우 여백과 큰 덩어리 사이는 쪽 틀(`ui-page`)이 준다(`Page`)."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "카드·타일 안쪽은 `pad-box-block`·`pad-box-inline`, 표·목록 행의 위아래는 `pad-row-block`이다. 행의 첫 칸 왼쪽과 끝 칸 오른쪽은 `pad-box-inline`이라 카드 안 글자와 표 안 글자가 같은 선에서 시작한다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "부품 안쪽의 고정 치수(배지 안쪽, 메뉴 항목 높이)만 `space-*`를 직접 쓴다. 화면을 조립하는 CSS는 `space-16` 이상을 직접 쓰지 않는다. `scripts/check_spacing.py`가 샘플 사이트에서 이 자리를 센다."
           }
          ]
         }
        ]
       }
      ]
     },
     {
      "title": "밀도 — 사이트 성격에 맞춘다",
      "blocks": [
       {
        "t": "ul",
        "items": [
         {
          "blocks": [
           {
            "t": "p",
            "text": "사이트 최상위 요소에 `data-density`를 단다. 값은 `compact`(촘촘)·`regular`(보통, 기본값)·`spacious`(여유) 셋이다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "행을 훑고 고치는 업무 화면은 `compact`, 문서와 소비자 앱은 `regular`, 읽는 글과 랜딩은 `spacious`다."
           },
           {
            "t": "table",
            "head": [
             "",
             "`compact`",
             "`regular`",
             "`spacious`"
            ],
            "rows": [
             [
              "절 안 / 쪽 안 간격",
              "12 / 24",
              "16 / 32",
              "24 / 48"
             ],
             [
              "쪽 위 여백(`page-pad-top`)",
              "24",
              "32",
              "48"
             ],
             [
              "쪽 좌우 여백(`page-gutter`)",
              "24",
              "32",
              "32"
             ],
             [
              "카드 안쪽(위아래 · 좌우)",
              "16 · 20",
              "20 · 20",
              "24 · 24"
             ],
             [
              "표 행 높이(`row-h`)",
              "33",
              "45",
              "55"
             ],
             [
              "조작 요소 기본 높이 / 행 안",
              "32 / 28",
              "40 / 32",
              "40 / 32"
             ],
             [
              "기본 본문 / 읽는 글",
              "14 / 14",
              "14 / 16",
              "16 / 17"
             ],
             [
              "쪽 / 절 / 카드 제목",
              "20 / 15 / 14",
              "26 / 17 / 15",
              "36 / 20 / 17"
             ],
             [
              "본문 ↔ 옆 칸(`gap-aside`)",
              "32",
              "48",
              "64"
             ],
             [
              "띠 위아래(`band-pad`)",
              "48",
              "64",
              "96"
             ]
            ]
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "본문 폭(`content-max` 1200)과 읽는 폭(`measure` 680)은 밀도와 무관하다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "사이트 하나에 밀도 하나다. 다른 밀도는 네 경우에만 둔다. `spacious` 쪽 안의 폼·표·가격 견줌표는 `regular` 섬, 제품 화면을 보여 주는 판은 그 제품의 밀도, `regular` 쪽의 긴 데이터 표 하나는 `ui-table--compact`, 사용자가 행 높이를 고르는 표는 고른 변형이다. 섬은 테두리나 바탕이 있는 상자에 단다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "`compact` 사이트에서는 `ui-btn--sm`·`ui-table--compact`를 적지 않는다. 행 안의 단추에도 크기 변형을 적지 않는다. 행이 조작 요소 크기를 정한다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "768px 미만에서는 쪽 좌우 16, 카드 안쪽 16으로 모인다. 손가락 화면과 600px 미만에서는 글자 조작 요소와 행이 44px 이상이 된다. 44px 규칙은 밀도보다 먼저다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "제품 CSS가 역할 토큰 값을 다시 선언하지 않는다. 맞는 단계가 없으면 이 저장소의 `tokens.json`을 고친다. 샘플 사이트에서 다시 선언하면 `scripts/check_spacing.py`가 실패한다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "띄운 화면은 `tools/capture/capture.mjs`의 쪽 단위 검사(`auditPage`)가 샘플 사이트의 밝음 1200·700·390px에서 잰다. 관문 열넷(밀도 속성과 섬, 상표와 쪽 제목, 시작선 수, 절 안 시작선, 같은 관계의 다른 단계, 행 높이, 제목 순서, 390px 수렴, 없는 클래스, 제목 아래 < 제목 위, 열 폭 불균형, select 화살표 없음, 사이드바 간격, 옆 칸 겹침)에 걸리면 캡처가 실패하고 종료 코드가 1이다. 부품 미리보기는 밝음 1200·390px에서 「절 안 시작선」·「열 폭 불균형」·「select 화살표 없음」·견본 묶음 사이의 「같은 관계의 다른 단계」(실패)와 「시작선 수」·표 판정 넷·그림 틀 빈칸(경고)만 잰다. 견본 묶음 사이는 `gap-section` 하나이고, 한 줄에 나란히 둔 견본은 카드·입력 칸 같은 주 상자의 윗선이 같아야 한다(120px 이상 판은 아랫선도). 한 칸에만 상자 위 조작부·긴 이름표가 있으면 이름표 줄을 subgrid로 맞추고, 짝은 생김이 같은 견본끼리 짓는다. 견본 이름표(`pv-cap`)는 견본 위에 블록(`div`)으로 둔다. 리듬 밖 값·끝선 수·제목 되풀이·바닥글 위치·그림 틀 빈칸·한 열 몰림·도움말 되풀이·조사 겹쳐 적기·홀로 꺾인 단추·빈 상태 주 단추·나란한 절 윗선·오류 요약 순서 같은 나머지 스물다섯 판정은 경고로만 남는다. 좁은 폭 검사(`auditNarrow`)는 부품 미리보기와 샘플 사이트의 밝음 모든 폭에서 칸 넘침(입력 값이 칸보다 길거나 칸 안 단추와 겹침, 조작 요소가 칸·화면 밖으로 나감)·누름 높이(600px 미만 44px)·390px 수렴(미리보기의 표·목록 행 44px)을 재고, 걸리면 캡처가 실패한다."
           }
          ]
         }
        ]
       }
      ]
     }
    ],
    "radius": [
     {
      "title": "모양 — 모양 하나에 뜻 하나",
      "blocks": [
       {
        "t": "p",
        "text": "모서리·높이·테두리가 그 요소가 **누르는 것인지 읽는 것인지**를 말한다. 크기만으로 가르지 않는다."
       },
       {
        "t": "table",
        "head": [
         "역할",
         "무엇",
         "모서리",
         "높이",
         "테두리·바탕",
         "반응"
        ],
        "rows": [
         [
          "조작",
          "단추·필터 칩·검색·입력 칸·선택 상자·분할 선택",
          "`radius-md`(8), 28px는 `radius-sm`(6)",
          "28 이상(`control-xs`~`lg`)",
          "테두리 또는 잉크 채움",
          "hover·누름·포커스"
         ],
         [
          "표식",
          "배지·태그·키",
          "`radius-xs`(4)",
          "22 이하",
          "테두리 없이 옅은 바탕",
          "없음"
         ],
         [
          "면",
          "카드·표·알림",
          "`radius-lg`(10)",
          "—",
          "`border`",
          "눌리는 카드만"
         ],
         [
          "떠 있는 것",
          "대화상자·떠 있는 창",
          "`radius-xl`(14)",
          "—",
          "그림자(떠 있는 단계 하나)",
          "—"
         ],
         [
          "동그란 것",
          "개수 배지·아바타·스위치·점·떠 있는 단추",
          "`radius-full`",
          "—",
          "—",
          "—"
         ]
        ]
       },
       {
        "t": "ul",
        "items": [
         {
          "blocks": [
           {
            "t": "p",
            "text": "**한 줄에 놓이는 조작 요소는 같은 높이**다. 도구 막대는 모두 `control-sm`(32), 폼은 모두 `control-md`(40)다. 검색 칸 옆의 칩이 더 작거나 둥글면 줄이 어긋나 보인다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "**「+N」은 옆 항목의 모양을 따른다.** `ui-overflow__more`는 태그 줄이면 태그(22px·`radius-xs`), 거르기 칩 줄이면 칩(`control-sm`·`radius-md`·13px·`surface` 바탕), 아바타 줄이면 아바타 크기의 원이다. 테두리는 어느 줄에서나 `control-border`다. 표식 줄 안의 다른 조작 요소(답 안의 근거 칩)도 단추 크기를 쓰지 않고 그 줄의 표식 높이·모서리를 따른다. 한 줄에 크기가 다른 상자가 섞이지 않게 한다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "표식은 조작보다 진해 보이지 않는다. 배지·태그 글자는 500이고, 꺼진 단추도 테두리를 남겨 회색 배지와 헷갈리지 않게 한다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "손가락으로 누르는 화면의 주 동작은 `control-lg`다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "**손가락 화면(`pointer: coarse`)에서는 높이 토큰 둘이 커진다.** `control-md`가 40에서 44px, `control-sm`이 32에서 36px이 된다. `control-xs`(28)와 `control-lg`(48)는 그대로다. 폭과 상관없이 기기의 포인터로 가른다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "**손가락 화면과 600px 미만 화면에서 작은 컨트롤도 44px다.** 작은 단추(`ui-btn--sm`)·작은 입력 칸·작은 선택 상자·분할 선택, 그리고 `FilterBar`·DataTable 도구 줄·일괄 동작 줄·바닥 줄·`Pagination` 안의 컨트롤이 44px로 선다. 한 화면의 글자가 든 단추가 36·44 두 높이로 갈리지 않게 하려는 것이다. 아이콘 단추(`ui-btn--icon`)와 `ui-btn--xs`는 보이는 크기를 두고 누름 범위만 44×44px로 넓힌다."
           }
          ]
         }
        ]
       }
      ]
     }
    ],
    "shadow": [
     {
      "title": "면과 그림자",
      "blocks": [
       {
        "t": "ul",
        "items": [
         {
          "blocks": [
           {
            "t": "p",
            "text": "평소 면은 그림자 없이 `border`로 가른다. 누르지 않는 묶음은 카드로 감싸기보다 절 제목과 구분선으로 나누고, 카드 모양은 눌리는 것에 우선 쓴다. 옆줄 강조(왼쪽 색 막대)는 쓰지 않는다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "**상자 안에 상자를 넣지 않는다.** 회색 판 안의 카드는 테두리를 지운다. **같은 줄의 형제 덩어리는 같은 처리다.** 한 줄에 목록과 차트가 나란하면 둘 다 상자에 넣거나 둘 다 상자 없이 절 제목과 `border-subtle` 행으로 둔다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "그림자는 떠 있는 것에만 쓰고, 떠 있는 단계는 하나다: 메뉴·툴팁·토스트 `shadow-md`, 대화상자·서랍 `shadow-lg`. 겹 그림자와 어두운 테마의 1px 고리는 토큰이 정한다. 밝은 테마 `shadow-lg`는 두 겹이고, 어두운 테마 `shadow-md`·`shadow-lg`는 그림자에 고리를 더한다. 눌리는 카드의 hover만 `shadow-sm`을 더한다. 예외는 회색 `bg-side` 위에서 지금 항목을 띄우는 `shadow-xs` 하나다. 이 그림자를 흰 바탕 위의 평소 면(카드·표·목록)에 쓰지 않는다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "어두운 테마에서는 뜨는 면을 한 단계 밝은 바탕(`surface-raised`)으로 띄운다. 토큰이 이미 그렇게 짜여 있다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "겹침 순서는 `z-sticky` < `z-dropdown` < `z-overlay` < `z-modal` < `z-toast` < `z-tooltip`이다."
           }
          ]
         }
        ]
       }
      ]
     },
     {
      "title": "사진",
      "blocks": [
       {
        "t": "ul",
        "items": [
         {
          "blocks": [
           {
            "t": "p",
            "text": "사람은 머리글자 아바타가 기본이다(`Avatar`의 머리글자 변형). 얼굴 사진은 그 사람이 직접 올린 사진이 있을 때만 쓴다. 지어낸 인물 사진이나 남의 얼굴 사진을 자리 채우기로 넣지 않는다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "상품 사진은 실제 상품과 맞는 것만 쓴다. 이름은 「가죽 지갑」인데 사진이 다른 물건이면 손님은 사진을 믿고, 화면 전체를 믿지 않게 된다. 맞는 사진이 없으면 중립 자리표시를 쓴다. 자리표시는 `ui-aspect`(1:1) 상자에 `surface-sunken` 바탕과 회색 아이콘 하나다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "사진에는 무엇이 찍혔는지 `alt`를 단다. 장식 사진만 `alt=\"\"`다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "현재 상태: 샘플 사이트의 상품 사진은 아직 바꾸지 않았다. `examples/sample-site/shared/images.js`가 picsum.photos 사진을 번호로 고정해 쓰는데, 일부는 상품과 다르다(예: 「분청 접시」 자리에 샐러드 그릇 사진). 사진이 저장소 밖에 있어 인터넷이 없으면 빈다. 맞는 사진 원천을 구하면 저장소 안 사진으로 바꾼다."
           }
          ]
         }
        ]
       }
      ]
     }
    ],
    "motion": [
     {
      "title": "움직임",
      "blocks": [
       {
        "t": "p",
        "text": "움직임은 [transitions.dev](https://transitions.dev/)의 모션 토큰과 방식을 이름·값 그대로 따른다. 새 길이·곡선을 만들지 않고 아래 토큰에서 고른다."
       },
       {
        "t": "ul",
        "items": [
         {
          "blocks": [
           {
            "t": "p",
            "text": "**길이:** `duration-stagger`(40ms, 항목 간격) · `duration-micro`(80ms) · `duration-quick`(150ms) · `duration-fast`(250ms) · `duration-medium`(350ms) · `duration-slow`(400ms) · `duration-very-slow`(500ms, 강조 순간)."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "**곡선:** 기본은 `ease-smooth-out`이다. 제자리에서 바뀌는 것은 `ease-in-out`, 툴팁은 `ease-out`, 되풀이는 `ease-linear`, 한 번 튀어나오는 것은 `ease-bounce`다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "**거리·크기·흐림:** 움직임은 `distance-*`(4·6·8·12·30px)만큼 옮기고, 떠오르는 것은 `scale-*`(0.96~0.99)에서 1로 커지며, 바뀌는 순간에 `blur-*`(2·3·8px)를 짧게 건다."
           }
          ]
         }
        ]
       },
       {
        "t": "table",
        "head": [
         "무엇",
         "열림",
         "닫힘"
        ],
        "rows": [
         [
          "대화상자",
          "`duration-fast`, `scale-large`→1, 투명도, `ease-smooth-out`",
          "`duration-quick`, 1→`scale-large`"
         ],
         [
          "메뉴·팝오버",
          "`duration-fast`, `scale-medium`→1, 위쪽 기준",
          "`duration-quick`, 1→`scale-tiny`"
         ],
         [
          "서랍·패널",
          "`duration-slow`, 옆에서 들어옴, `blur-small`",
          "`duration-medium`"
         ],
         [
          "토스트",
          "`duration-medium`, 16px 아래·`scale-medium`·`blur-small`에서",
          "`duration-fast`"
         ],
         [
          "툴팁",
          "`duration-micro` 기다린 뒤 `duration-quick`, `scale-small`→1, `ease-out`",
          "50ms"
         ],
         [
          "탭 표시줄",
          "선택 탭으로 미끄러짐 `duration-fast`, `ease-smooth-out`",
          "—"
         ],
         [
          "체크박스",
          "상자 채움 `duration-quick`, 체크 선 그리기 `duration-medium`",
          "`duration-quick`"
         ],
         [
          "스위치",
          "손잡이 이동 `duration-medium`, `ease-bounce`",
          "같음"
         ],
         [
          "개수 배지",
          "`duration-very-slow`, `ease-bounce`로 튀어나옴",
          "—"
         ],
         [
          "입력 오류",
          "`distance-small`·`distance-base` 좌우 흔들림, `duration-micro` 토막",
          "—"
         ],
         [
          "스켈레톤",
          "맥박 1000ms `ease-linear`, 내용 드러남 `duration-slow`·`blur-small`·`ease-in-out`",
          "—"
         ]
        ]
       },
       {
        "t": "ul",
        "items": [
         {
          "blocks": [
           {
            "t": "p",
            "text": "닫을 때가 열 때보다 빠르다. 사람은 닫은 뒤를 기다리지 않는다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "`opacity`·`transform`·`filter`만 움직인다. 너비·높이·위치(레이아웃)를 직접 움직이지 않고, `transition: all`을 쓰지 않는다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "움직이는 것은 상태가 바뀐 것뿐이다. 데이터를 읽는 그림(차트·흐름도·표)은 움직이지 않는다. `prefers-reduced-motion: reduce`에서는 옮김·커짐·흐림을 끄고 투명도·색 변화만 남긴다. `ui-root`가 `distance-*`를 0, `scale-*`를 1, `blur-*`를 0으로 덮고 전환 길이를 `duration-quick` 하나로 맞춘다. 이 토큰을 읽는 부품은 따로 고치지 않아도 따라온다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "나가는 움직임은 `data-state=\"closing\"`으로 건다. 스크립트는 `Armatura.motion.leave(el, done)`으로 그 움직임이 끝난 뒤 요소를 치운다."
           }
          ]
         }
        ]
       }
      ]
     }
    ],
    "icons": [
     {
      "title": "아이콘",
      "blocks": [
       {
        "t": "ul",
        "items": [
         {
          "blocks": [
           {
            "t": "p",
            "text": "아이콘은 [Phosphor](https://phosphoricons.com)(MIT) 한 벌만 쓴다. 다른 세트를 섞지 않고, 손으로 그리지 않는다. 없는 아이콘이 필요하면 Phosphor 안에서 가장 가까운 것을 고른다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "마크업은 `<i class=\"ui-icon\" data-icon=\"trash\"></i>`다. `bundle.js`가 실제 svg로 바꾼다. 스크립트에서는 `Armatura.icon('trash')`. 저장소에는 쓰는 아이콘만 `vendor/phosphor/`에 들여 두고, 새로 쓰려면 `python3 scripts/build_icons.py add --from <@phosphor-icons/core 의 assets> <이름>`으로 들인다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "굵기는 `regular`가 기본이다. 선택·켜짐 상태(선택된 내비 항목 등)는 `data-weight=\"fill\"`(글자·정렬 아이콘은 채우면 속이 찬 네모가 되므로 제외), 16px 이하에서 가늘어 보이면 `bold`. 그 밖의 굵기(thin·light·duotone)는 쓰지 않는다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "색은 글자색을 따르고(`fill: currentColor`), 상태 아이콘만 상태의 진한 색을 쓴다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "크기는 `icon-sm`(16px)·`icon-md`(20px)·`icon-lg`(24px) 셋이다. 바깥으로 나가는 링크는 아이콘 대신 끝에 ↗를 붙인다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "다른 스택에서는 같은 아이콘을 공식 패키지로 쓴다: React `@phosphor-icons/react`, Vue `@phosphor-icons/vue`. 이름이 같아서 마크업을 옮겨도 아이콘이 바뀌지 않는다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "체크박스의 체크 선, 단계 표시의 체크, 스피너, 표의 정렬 표시는 아이콘이 아니라 컴포넌트가 그리는 표식이다. 선을 그리는 움직임이 있어 Phosphor로 바꾸지 않는다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "글자 없는 아이콘 단추(`ui-btn--icon`)에는 `aria-label`을 달고 툴팁으로 이름을 보인다. 장식 아이콘은 `aria-hidden=\"true\"`다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "로고와 마스코트는 뼈대에 없다. 제품이 자기 파일로 넣는다."
           }
          ]
         }
        ]
       }
      ]
     }
    ],
    "layout": [
     {
      "title": "배치",
      "blocks": [
       {
        "t": "ul",
        "items": [
         {
          "blocks": [
           {
            "t": "p",
            "text": "**새 화면의 큰 칸은 영역 틀(`Frame`)과 폭 선(`Lines`)으로 짠다.** 접기·스크롤·붙기·겹침 순서는 영역 틀이, 쪽 여백과 본문 최대 폭은 폭 선이 한 번만 계산한다. 가장 가까운 조립 예시(`examples/layouts/`)를 복사해 시작하고, 배치마다 CSS를 새로 쓰지 않는다. 구조와 옮기기 단계는 `docs/layout.md`에 있다. `AppShell`·`Page`·`Container`는 옮기기가 끝날 때까지 그대로 쓸 수 있다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "폭 기준은 `bp-sm`(480px)·`bp-md`(768px)·`bp-lg`(1024px)·`bp-xl`(1440px)이다. 기본 스타일은 데스크톱 업무 화면을 먼저 짜고, 고객용 제품은 휴대폰부터 짠다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "본문 영역은 `content-max`(1200px)에서 멈춘다. `AppShell`이 기본으로 그렇게 둔다. 480px 이하에서 대화상자는 아래에서 올라오는 시트(`ui-overlay--sheet`)가 된다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "내용을 접어 숨기지 않는 것이 기본이다. 훑기 좋게 하려면 소제목과 개요 목록을 쓴다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "묶음 간격은 요소마다 margin을 주지 않고 부모의 `gap`으로 준다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "**600px 미만에서 목록·표·요약 묶음은 화면 끝까지 붙는다.** 표 감싸개(`ui-table-wrap`)·카드 목록(`ui-list--card`)·한 면 요약 묶음(`ui-stat-group--joined`)이 좌우 테두리·모서리를 버리고 쪽 여백(`--page-gutter`)만큼 밖으로 나간다. 위·아래 선만 `border-subtle`로 남고 바탕은 페이지 바탕 `bg`다. 행 안쪽 여백이 쪽 여백(16)과 같아져, 행 글자가 쪽 제목과 같은 선(x=16)에서 시작한다. 넓은 화면에서는 지금처럼 상자다."
           },
           {
            "t": "ul",
            "items": [
             {
              "blocks": [
               {
                "t": "p",
                "text": "예외: 카드·대화상자·서랍·시트·팝오버·앱 틀 상세 안은 붙지 않는다. 요금제 카드처럼 상자 자체가 뜻인 것도 상자로 남긴다. 그런 자리에는 요소나 조상에 `data-bleed=\"off\"`를 단다."
               }
              ]
             },
             {
              "blocks": [
               {
                "t": "p",
                "text": "테두리 알림(`ui-alert--outline`)은 상자 대신 옅은 상태색 띠로 끝까지 붙는다. 띠 색이 알림이라는 뜻을 남기고, 본문 글자가 쪽 제목과 같은 선에서 시작한다."
               }
              ]
             },
             {
              "blocks": [
               {
                "t": "p",
                "text": "목록 위 쪽 안 분할 선택(`ui-segmented`)이 넘치면 화면 끝까지 밀리고 오른쪽 끝 24px를 흐린다. 표·목록과 같은 예외를 따라, 앱 틀 상세 안이나 `data-bleed=\"off\"` 안에서는 밀리지 않는다."
               }
              ]
             },
             {
              "blocks": [
               {
                "t": "p",
                "text": "쪽 여백(`--page-gutter`)은 사이트 밀도가 정한다. `AppShell` 본문·`Container`·쪽 틀(`ui-page`)이 이 값을 읽는다. TopNav 아래 본문은 `<main class=\"ui-page\">`로 감싼다. 제품 CSS에서 `--page-gutter`를 다시 선언하지 않는다."
               }
              ]
             }
            ]
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "좁은 폭 규칙은 부품 기본값에 들어 있다. 부품 안의 배치는 컨테이너 쿼리로 자기 폭을 보고 바뀌고, `:root` 토큰처럼 컨테이너로 바꿀 수 없는 것만 화면 폭 `@media`를 쓴다. 좁은 폭에서 모양이 바뀌는 부품은 390px에서 무엇이 바뀌는지를 자기 README에 적었다. 목록 화면을 390px에서 짜는 법은 `patterns.md`의 「390px 목록 화면」이다."
           }
          ]
         }
        ]
       }
      ]
     },
     {
      "title": "정렬 — 선을 잇는다",
      "blocks": [
       {
        "t": "ul",
        "items": [
         {
          "blocks": [
           {
            "t": "p",
            "text": "**세로선:** 상단 막대의 제목과 본문의 제목은 같은 세로선에서 시작한다. `AppShell`의 상단 막대와 본문은 같은 좌우 여백 식을 쓴다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "**한 사이트의 시작선은 하나다.** 상단 막대 상표와 모든 쪽의 제목이 같은 x에서 시작한다. `TopNav`·`Container`·`AppShell`·`ui-page`가 같은 식(`max(page-gutter, (100% − content-max) ÷ 2)`)으로 좌우 여백을 준다. 1440px `TopNav` 사이트에서는 x=120이다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "**상자 밖 덩어리의 글자는 덩어리 끝에서 시작한다.** 테두리·바탕 없이 절 안에 놓인 목록·묶음 머리·작은 빈 상태·밑줄 탭은 안쪽 여백을 두지 않아, 행 글자·아이콘·첫 탭 글자가 절 제목과 같은 x에 선다. 서랍·대화상자·상세 칸 본문 안도 같다. 안쪽 여백은 테두리 상자(카드 목록·카드·팝오버·메뉴) 안에서만 둔다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "**보이는 시작으로 맞춘다.** 시작선에 서는 것은 상자 가장자리가 아니라 보이는 첫 모양이다. 바탕 없는 단추(아이콘 도구 단추, 테두리 없는 토글)가 줄 맨 앞에 오면 `ui-flush-start`로 아이콘의 왼쪽 끝을 시작선에 세운다. 바탕·테두리 있는 단추는 테두리가 곧 시작이다. `capture.mjs`가 밝음 1200·390px의 모든 화면에서 재고(「줄 맨 앞 아이콘」), 걸리면 캡처가 실패한다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "**끝선은 둘까지다.** 끝선은 글 끝선(`measure`)과 쪽 끝선뿐이다. 읽는 글·쪽 머리 설명은 글 끝선에서, 표·격자·도구 줄·폼은 쪽 끝선(놓인 칸 끝)에서 멈춘다. 한 열 폼처럼 좁은 내용만 있는 쪽은 칸을 억지로 채우지 않고 쪽 전체를 가운데 한 열(`.ui-page[data-width=\"narrow\"]`, 폭 `measure`)로 두어 좌우 여백을 같게 한다. 상자 안에서 한쪽만 비는 배치는 어느 경우에도 두지 않는다. 표에서 남는 폭을 가질 열은 하나다: 숫자·날짜·상태(배지 하나)·꺾지 않는 칸은 내용 폭(`width: 1%`)이고, 글 열이 둘 이상이면 하나의 열 머리에 `ui-table__primary`를 단다. 한 열이 절반 넘게 비는데 다른 열 글이 꺾이면 쪽 검사 「열 폭 불균형」이 실패다. 본문 폭보다 넓은 쪽(`data-width=\"full\"`)에서는 남는 폭을 열마다 나눈다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "**옆 칸은 본문에 붙인다.** 목차·요약 칸은 본문 오른쪽 끝에서 `gap-aside`만큼 떨어진 자리에 둔다(`.ui-page[data-frame=\"read\"]`). 묶음은 시작선에 붙이고, 읽는 사이트는 `data-width=\"read\"`로 사이트 폭을 묶음 폭까지 줄인다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "**가로선:** 사이드바 이름 줄·상단 막대·서랍 머리·떠 있는 창의 머리는 같은 높이(56px)에 아래 선을 둔다. 화면을 가로지르는 선이 하나로 이어진다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "**끝 맞추기:** 나란한 카드는 높이를 맞추고, 큰 숫자·링크 줄·발은 바닥에 붙인다(`ui-card__end`, `ui-card__foot`). 내용 길이가 달라도 숫자들이 한 수평선에 놓인다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "**머리 한 줄:** 표·목록 위의 절 제목과 거르기·정렬은 한 줄에 둔다(제목 왼쪽, 도구 오른쪽). 제목 줄과 도구 줄을 따로 쌓지 않는다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "**성격이 다르면 간격도 다르다:** 한 줄의 도구는 찾기·거르기·정렬과 동작(내보내기·만들기)으로 묶는다. 묶음 안은 4~8, 묶음 사이는 16 이상, 동작은 오른쪽 끝이다(`FilterBar`). 같은 모양의 상자가 같은 간격으로 이어지면 한 묶음으로 읽힌다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "**최대 폭:** 본문은 `content-max`에서 멈추고 가운데에 놓인다. 넓은 화면에서 표의 열 사이가 벌어지지 않는다. 열이 7개 이상인 업무 목록 쪽은 `.ui-page[data-width=\"full\"]`로 그 쪽만 폭 제한을 푼다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "숫자 열은 오른쪽 정렬·`tabular-nums`, 숫자와 단위는 기준선(baseline)으로 맞춘다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "**키·값, 라벨·글처럼 옆으로 놓인 글은 기준선으로 맞춘다.** 가운데 맞춤은 한쪽에 단추·배지가 들어와 줄이 커지는 순간 어긋난다. 글줄 안에 놓이는 작은 단추(복사·편집)와 배지는 위아래 음수 여백으로 줄 높이를 키우지 않는다."
           }
          ]
         }
        ]
       }
      ]
     },
     {
      "title": "덜 그리기 — 업무용 대시보드",
      "blocks": [
       {
        "t": "p",
        "text": "회색 화면이 깔끔하게 읽히는 것은 토큰보다 **화면에 그리는 요소의 개수**에서 온다. 정보가 많은 업무용 화면(상황판·관리 콘솔)은 아래를 기본으로 한다."
       },
       {
        "t": "ul",
        "items": [
         {
          "blocks": [
           {
            "t": "p",
            "text": "큰 막대는 화면 맨 위에 하나만 둔다(`StatusBar --lg` 또는 `Progress`). 표에는 진행 열의 작은 막대만, 요약 타일에는 숫자만 둔다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "단추·변화량 글자 옆에 덧붙이는 장식 아이콘은 뺀다. 아이콘은 글자를 대신할 때(아이콘만 있는 단추, 상태 아이콘)와 사이드바 메뉴처럼 훑을 때 자리를 잡아 주는 곳에 쓴다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "표는 테두리 하나로 감싼다. 행마다 테두리를 두르지 않는다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "묶음은 간격(12/32)과 절 제목으로 나눈다. 구분선은 화면 머리·사이드바처럼 영역이 바뀌는 곳에만 긋는다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "접지 않는다. 아코디언·더보기 뒤에 내용을 숨기지 않고, 훑기 좋게 하려면 절 제목과 개요 목록을 쓴다."
           }
          ]
         }
        ]
       }
      ]
     }
    ],
    "accessibility": [
     {
      "title": "접근성",
      "blocks": [
       {
        "t": "ul",
        "items": [
         {
          "blocks": [
           {
            "t": "p",
            "text": "글자 대비는 두 테마 모두 4.5:1 이상(24px 이상 제목은 3:1), 포커스 링·뜻을 가진 아이콘은 3:1 이상이다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "체크박스·라디오·스위치·슬라이더 손잡이의 꺼진 윤곽은 `check-border`이고, 두 테마의 모든 바탕(`bg`·`bg-side`·`surface`·`surface-raised`·`surface-sunken`) 위 3:1 이상이다(WCAG 1.4.11)."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "입력 칸·선택 상자·보조 단추의 평소 테두리(`control-border`)는 3:1 이 되지 않는다. 사용자 의견으로 정한 예외다(「색」 절의 2026-12-06 결정). 평소 경계는 WCAG 1.4.11 미충족이다. hover 선은 손가락·키보드 사용자에게 생기지 않으므로 이 예외를 대신 채우지 못한다. 포커스 윤곽(`focus-ring`)은 모든 바탕 위, 포커스 때 테두리(`accent`)는 칸이 놓이는 바탕 위 3:1 이상이다. `check_contrast.py`가 이 쌍을 검사한다. 값을 바꾸거나 테마를 더하면 같은 검사를 다시 돌린다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "고대비 모드(`forced-colors: active`)를 지원한다. 선택·켜짐 상태는 시스템 색 `SelectedItem` 윤곽으로, 포커스는 `Highlight`로 보인다. 바탕색에만 기댄 상태 표시가 사라지지 않게 한다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "손가락 화면(`pointer: coarse`)과 600px 미만 화면에서 기본 단추·입력 칸과 작은 컨트롤(`--sm` 단추·입력 칸·선택 상자, 분할 선택, 도구 줄·쪽 넘김 안 컨트롤)은 44px이다. 아이콘 단추와 `xs` 단추는 보이는 크기를 두고 누름 범위만 44×44px로 넓힌다. 남은 한계: 태그 지우기 단추(16px)와 슬라이더 손잡이(18px)는 이웃 요소와 겹쳐 누름 범위를 넓히지 않았다(각 부품 README)."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "**정보를 `title` 말풍선에만 두지 않는다(2026-12-07 결정).** 마우스를 올려야 보이는 OS 기본 말풍선은 휴대폰에서 볼 길이 없다. 필요한 정보는 화면에 보이는 글자로 쓰고, 필요 없으면 지운다. 줄인 글자는 줄이지 않거나 줄을 바꿔 전체를 보이고, 줄여야 하면 전체를 펼친 행·상세처럼 보이는 자리에 둔다. 상대 시각은 하루 안은 「3시간 전」, 그보다 오래면 날짜(「12월 3일」)다(`Timestamp`). 부품 스크립트도 `title`을 달지 않는다. 예외는 셋이다. `iframe`의 `title`은 접근성 이름이라 둔다(`Example`). `<abbr title>`은 줄임말의 정식 풀이라 둔다. SVG `<title>`은 낭독기가 읽는 그림 이름이라 둔다(`Diagram`)."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "움직임 줄이기(`prefers-reduced-motion: reduce`)에서는 투명도·색 변화만 남는다(「움직임」)."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "누르는 것은 실제 `button`·`a`·`input`으로 만든다. `div`에 클릭을 달아야 하면 `role`, `tabindex=\"0\"`, Enter·Space 처리를 함께 단다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "모든 입력 칸에는 보이는 `label`이 있다. 도움말과 오류는 `aria-describedby`로 칸에 잇는다. 화면 낭독기에만 읽힐 글자는 `ui-sr-only`로 단다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "대화상자·서랍·시트는 `<dialog>`를 `showModal()`로 열고 `aria-labelledby`(또는 `aria-label`)를 `<dialog>`에 단다. 뒤 문서 비활성, 포커스 가두기와 복귀, Esc는 브라우저가 한다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "토스트 영역은 `role=\"status\"`(오류는 `role=\"alert\"`)라 화면 낭독기가 읽는다."
           }
          ]
         }
        ]
       }
      ]
     },
     {
      "title": "상태 표시(조작 요소)",
      "blocks": [
       {
        "t": "ul",
        "items": [
         {
          "blocks": [
           {
            "t": "p",
            "text": "hover는 바탕을 한 단계(`surface-hover`), 누름은 두 단계(`surface-pressed`) 바꾼다. 칠한 단추는 바탕 토큰마다 hover·누름 짝이 있다."
           },
           {
            "t": "table",
            "head": [
             "단추",
             "바탕",
             "hover",
             "누름",
             "글자"
            ],
            "rows": [
             [
              "주(`--primary`)",
              "`accent`",
              "`accent-hover`",
              "`accent-pressed`",
              "`text-on-accent`"
             ],
             [
              "키(`--key`)",
              "`key-solid`",
              "`key-solid-hover`",
              "`key-solid-pressed`",
              "`text-on-key`"
             ],
             [
              "위험(`--danger`)",
              "`danger`",
              "`danger-hover`",
              "`danger-pressed`",
              "`text-on-danger`"
             ]
            ]
           },
           {
            "t": "p",
            "text": "카드는 바탕 대신 테두리(`border` → `border-strong`)로 알린다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "**hover는 hover가 되는 기기에서만 그린다.** hover 바탕·테두리·밑줄은 `@media (hover: hover)` 안에 둔다. 손가락 화면은 누른 뒤에도 `:hover`가 남아, 감싸지 않으면 방금 누른 행이 계속 칠해져 보인다. 대신 손가락 화면에서도 누르는 동안(`:active`)의 모양은 보인다. 행·메뉴 항목·탭·날짜 칸은 누르는 동안 `surface-pressed`를 칠한다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "**누름은 작게 줄어든다.** 단추(`ui-btn`)·토글 단추·분할 선택 칸·필터 칩은 `:active`에서 `scale: var(--scale-medium)`(0.97)이다. 꺼진 단추와 `aria-busy=\"true\"` 단추는 줄지 않는다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "키보드 포커스는 모든 요소가 같다: `focus-ring` 2px 실선, 오프셋 2px. `:focus-visible`에만 그리고, 지우지 않는다. 예외는 스크립트가 옮긴 포커스다. 오류 요약·결과 알림·절 제목처럼 `tabindex=\"-1\"`로 포커스만 받는 자리(Tab으로 닿지 않는 곳)에는 링을 그리지 않는다. 낭독기에 읽을 자리를 알리는 포커스라 링이 뜻을 더하지 않고, 빨강·초록 알림 테두리 밖에 파란 테가 한 겹 더 생긴다(2026-12-07)."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "꺼짐은 `text-disabled` 글자로 알린다. 흐리게(opacity) 만들지 않는다. 입력 칸(입력·선택 상자·태그 입력·숫자·OTP·기간)은 `control-disabled` 바탕을 더하고, 칸 안 태그는 흰 면(`surface`)으로 띄워 모양을 남긴다. 토글 단추는 바탕 없이 글자색만 낮춘다 — 회색 바탕을 두면 고른 칸(`accent-soft`)과 같은 회색이라 꺼짐이 고름처럼 보인다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "**상태 면은 놓인 면과 1.1:1 이상이다(두 테마 모두).** 고른 알약·눌린 토글·지금 항목·꺼진 칸·옆 띠처럼 면으로 상태를 보이는 자리는 바탕 대비가 1.1:1 이상이거나 1px 고리(`border`)를 둔다. 어두운 테마에서 `surface`와 `surface-sunken`은 1.07:1 이라 이 둘만으로 고름·꺼짐을 가를 수 없다. `scripts/check_contrast.py`가 토큰 짝을, 캡처 검사의 「상태 면 대비」가 그린 화면을 잰다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "오류는 `aria-invalid=\"true\"`로 걸고, 테두리 `danger`와 그 아래 `danger-text` 문장이 같이 간다."
           }
          ]
         },
         {
          "blocks": [
           {
            "t": "p",
            "text": "불러오는 중은 자리 모양을 아는 곳이면 `Skeleton`, 단추 안이면 `ui-spinner`다. 진행률을 모르면 숫자를 지어내지 않는다."
           }
          ]
         }
        ]
       }
      ]
     }
    ]
   },
   "newTokens": [
    {
     "name": "gap-tight",
     "kind": "role",
     "var": "gap-tight",
     "usage": "한 항목을 이루는 두 줄 사이. 제목과 설명, 이름표와 입력 칸, 목록 행의 제목과 메타.",
     "release": "판 3",
     "releaseId": "v3",
     "line": "밀도 역할(`tokens.json`의 `density`)",
     "earlier": [],
     "components": [
      "Heading",
      "Cluster",
      "Lines",
      "Page",
      "Section",
      "Select",
      "Stack",
      "TextField"
     ],
     "files": []
    },
    {
     "name": "gap-item",
     "kind": "role",
     "var": "gap-item",
     "usage": "한 줄에 나란한 요소 사이. 단추와 단추, 칩과 칩.",
     "release": "판 3",
     "releaseId": "v3",
     "line": "밀도 역할(`tokens.json`의 `density`)",
     "earlier": [],
     "components": [
      "Page",
      "Cluster",
      "Stack",
      "DataTable",
      "Lines",
      "List"
     ],
     "files": []
    },
    {
     "name": "gap-group",
     "kind": "role",
     "var": "gap-group",
     "usage": "테두리나 면으로 묶인 상자 안의 세로 줄 사이. 카드 안 머리·본문·발, 글 제목과 그 아래 첫 문단.",
     "release": "판 3",
     "releaseId": "v3",
     "line": "밀도 역할(`tokens.json`의 `density`)",
     "earlier": [],
     "components": [
      "Page",
      "Card",
      "Cluster",
      "Lines",
      "Markdown",
      "Stack"
     ],
     "files": []
    },
    {
     "name": "gap-block",
     "kind": "role",
     "var": "gap-block",
     "usage": "절 안의 덩어리 사이. 절 머리와 본문, 도구 줄과 표, 카드와 카드, 폼 칸과 칸, 문단과 문단.",
     "release": "판 3",
     "releaseId": "v3",
     "line": "밀도 역할(`tokens.json`의 `density`)",
     "earlier": [],
     "components": [
      "FormLayout",
      "Grid",
      "Markdown",
      "Stat",
      "Cluster",
      "Lines",
      "Section",
      "Stack"
     ],
     "files": []
    },
    {
     "name": "gap-section",
     "kind": "role",
     "var": "gap-section",
     "usage": "쪽 안의 큰 덩어리 사이. 쪽 머리와 첫 덩어리, 절과 절, 폼 묶음과 묶음, 큰 열과 큰 열. 모든 밀도와 폭에서 `gap-block`의 2배다.",
     "release": "판 3",
     "releaseId": "v3",
     "line": "밀도 역할(`tokens.json`의 `density`)",
     "earlier": [],
     "components": [
      "Frame",
      "Page",
      "Cluster",
      "FormLayout",
      "Grid",
      "Lines",
      "Markdown",
      "Section",
      "Stack"
     ],
     "files": []
    },
    {
     "name": "gap-aside",
     "kind": "role",
     "var": "gap-aside",
     "usage": "읽는 본문과 옆 칸(목차·요약 칸) 사이.",
     "release": "판 3",
     "releaseId": "v3",
     "line": "밀도 역할(`tokens.json`의 `density`)",
     "earlier": [],
     "components": [
      "Page",
      "Frame"
     ],
     "files": []
    },
    {
     "name": "page-pad-top",
     "kind": "role",
     "var": "page-pad-top",
     "usage": "쪽 위 여백. 상단 막대 아래에서 쪽 머리까지.",
     "release": "판 3",
     "releaseId": "v3",
     "line": "밀도 역할(`tokens.json`의 `density`)",
     "earlier": [],
     "components": [
      "Page",
      "AppShell",
      "Lines"
     ],
     "files": []
    },
    {
     "name": "page-pad-bottom",
     "kind": "role",
     "var": "page-pad-bottom",
     "usage": "쪽 아래 여백. 마지막 덩어리 아래에서 쪽 끝까지.",
     "release": "판 3",
     "releaseId": "v3",
     "line": "밀도 역할(`tokens.json`의 `density`)",
     "earlier": [],
     "components": [
      "ActionBar",
      "AppShell",
      "Page",
      "Lines"
     ],
     "files": []
    },
    {
     "name": "page-gutter",
     "kind": "role",
     "var": "page-gutter",
     "usage": "쪽 좌우 여백. 시작선과 쪽 끝선을 정한다. 600px 미만에서 표·목록·요약 묶음이 화면 끝까지 붙을 때 이 값만큼 음수 여백을 쓰고, 행 글자가 쪽 제목과 같은 선에 선다.",
     "release": "판 3",
     "releaseId": "v3",
     "line": "밀도 역할(`tokens.json`의 `density`)",
     "earlier": [
      "판 2"
     ],
     "components": [
      "ActionBar",
      "AppShell",
      "Lines",
      "Page",
      "Table",
      "Alert",
      "List",
      "SegmentedControl",
      "Stat",
      "Container",
      "TopNav"
     ],
     "files": []
    },
    {
     "name": "band-pad",
     "kind": "role",
     "var": "band-pad",
     "usage": "화면 폭 띠(랜딩의 구역)의 안쪽 위아래 여백.",
     "release": "판 3",
     "releaseId": "v3",
     "line": "밀도 역할(`tokens.json`의 `density`)",
     "earlier": [],
     "components": [
      "Lines",
      "Page"
     ],
     "files": []
    },
    {
     "name": "pad-box-block",
     "kind": "role",
     "var": "pad-box-block",
     "usage": "카드·요약 타일·판·알림 상자의 안쪽 위아래 여백.",
     "release": "판 3",
     "releaseId": "v3",
     "line": "밀도 역할(`tokens.json`의 `density`)",
     "earlier": [],
     "components": [
      "Card",
      "Stat"
     ],
     "files": []
    },
    {
     "name": "pad-box-inline",
     "kind": "role",
     "var": "pad-box-inline",
     "usage": "카드·요약 타일·판·알림 상자의 안쪽 좌우 여백. 표 첫 칸 왼쪽·끝 칸 오른쪽과 목록 행 좌우도 이 값이라 카드 안 글자와 표 안 글자가 같은 선에서 시작한다.",
     "release": "판 3",
     "releaseId": "v3",
     "line": "밀도 역할(`tokens.json`의 `density`)",
     "earlier": [],
     "components": [
      "Table",
      "Card",
      "List",
      "RowList",
      "Stat",
      "EmptyState"
     ],
     "files": []
    },
    {
     "name": "pad-row-block",
     "kind": "role",
     "var": "pad-row-block",
     "usage": "표·목록 행의 위아래 여백. 보조 줄이 있는 두 줄 행이 이 값을 쓴다.",
     "release": "판 3",
     "releaseId": "v3",
     "line": "밀도 역할(`tokens.json`의 `density`)",
     "earlier": [],
     "components": [
      "List",
      "EmptyState"
     ],
     "files": []
    },
    {
     "name": "control-h",
     "kind": "role",
     "var": "control-h",
     "usage": "크기 변형을 적지 않은 글자 단추·입력 칸·선택 상자·분할 선택·토글 단추의 높이.",
     "release": "판 3",
     "releaseId": "v3",
     "line": "밀도 역할(`tokens.json`의 `density`)",
     "earlier": [],
     "components": [
      "AppShell",
      "Button",
      "ButtonGroup",
      "DateRangeInput",
      "NumberInput",
      "Page",
      "SegmentedControl",
      "Select",
      "TextField",
      "ToggleButton"
     ],
     "files": [
      "listbox.css"
     ]
    },
    {
     "name": "control-icon",
     "kind": "role",
     "var": "control-icon",
     "usage": "크기 변형을 적지 않은 아이콘 단추의 보이는 크기. 누를 영역은 `::after`로 44px까지 넓힌다.",
     "release": "판 3",
     "releaseId": "v3",
     "line": "밀도 역할(`tokens.json`의 `density`)",
     "earlier": [],
     "components": [
      "Button"
     ],
     "files": []
    },
    {
     "name": "control-h-row",
     "kind": "role",
     "var": "control-h-row",
     "usage": "표·목록 행 안에 놓인 조작 요소의 높이. 행 높이(`row-h`)를 넘지 않는다.",
     "release": "판 3",
     "releaseId": "v3",
     "line": "밀도 역할(`tokens.json`의 `density`)",
     "earlier": [],
     "components": [
      "Table",
      "List",
      "RowList"
     ],
     "files": []
    },
    {
     "name": "row-h",
     "kind": "role",
     "var": "row-h",
     "usage": "한 줄 표·목록 행의 높이(아래 선 1px 포함). 글자만 있는 행과 행 안에 조작 요소가 있는 행이 같은 높이다.",
     "release": "판 3",
     "releaseId": "v3",
     "line": "밀도 역할(`tokens.json`의 `density`)",
     "earlier": [],
     "components": [
      "Table",
      "List",
      "RowList"
     ],
     "files": []
    },
    {
     "name": "copy-body",
     "kind": "role",
     "var": "copy-body",
     "usage": "화면 기본 본문(`ui-text`, 폼 설명).",
     "release": "판 3",
     "releaseId": "v3",
     "line": "밀도 역할(`tokens.json`의 `density`)",
     "earlier": [],
     "components": [
      "Text"
     ],
     "files": []
    },
    {
     "name": "copy-prose",
     "kind": "role",
     "var": "copy-prose",
     "usage": "읽는 글(`ui-prose`).",
     "release": "판 3",
     "releaseId": "v3",
     "line": "밀도 역할(`tokens.json`의 `density`)",
     "earlier": [],
     "components": [
      "Markdown"
     ],
     "files": []
    },
    {
     "name": "copy-lead",
     "kind": "role",
     "var": "copy-lead",
     "usage": "쪽 머리 설명(`ui-heading__desc`), 띠 소개 문단.",
     "release": "판 3",
     "releaseId": "v3",
     "line": "밀도 역할(`tokens.json`의 `density`)",
     "earlier": [],
     "components": [
      "Heading",
      "Page"
     ],
     "files": []
    },
    {
     "name": "copy-cell",
     "kind": "role",
     "var": "copy-cell",
     "usage": "표 칸, 목록 메타.",
     "release": "판 3",
     "releaseId": "v3",
     "line": "밀도 역할(`tokens.json`의 `density`)",
     "earlier": [],
     "components": [
      "Table"
     ],
     "files": []
    },
    {
     "name": "copy-card",
     "kind": "role",
     "var": "copy-card",
     "usage": "카드 본문(`ui-card__body`).",
     "release": "판 3",
     "releaseId": "v3",
     "line": "밀도 역할(`tokens.json`의 `density`)",
     "earlier": [],
     "components": [
      "Card"
     ],
     "files": []
    },
    {
     "name": "heading-page",
     "kind": "role",
     "var": "heading-page",
     "usage": "쪽 제목 h1, 띠 제목.",
     "release": "판 3",
     "releaseId": "v3",
     "line": "밀도 역할(`tokens.json`의 `density`)",
     "earlier": [],
     "components": [
      "Page"
     ],
     "files": []
    },
    {
     "name": "heading-section",
     "kind": "role",
     "var": "heading-section",
     "usage": "절 제목(`ui-section__title`).",
     "release": "판 3",
     "releaseId": "v3",
     "line": "밀도 역할(`tokens.json`의 `density`)",
     "earlier": [],
     "components": [
      "Section"
     ],
     "files": []
    },
    {
     "name": "heading-card",
     "kind": "role",
     "var": "heading-card",
     "usage": "카드 제목(`ui-card__title`).",
     "release": "판 3",
     "releaseId": "v3",
     "line": "밀도 역할(`tokens.json`의 `density`)",
     "earlier": [],
     "components": [
      "Card"
     ],
     "files": []
    },
    {
     "name": "heading-prose-2",
     "kind": "role",
     "var": "heading-prose-2",
     "usage": "읽는 글 h2.",
     "release": "판 3",
     "releaseId": "v3",
     "line": "밀도 역할(`tokens.json`의 `density`)",
     "earlier": [],
     "components": [
      "Markdown"
     ],
     "files": []
    },
    {
     "name": "heading-prose-3",
     "kind": "role",
     "var": "heading-prose-3",
     "usage": "읽는 글 h3.",
     "release": "판 3",
     "releaseId": "v3",
     "line": "밀도 역할(`tokens.json`의 `density`)",
     "earlier": [],
     "components": [
      "Markdown"
     ],
     "files": []
    },
    {
     "name": "read-max",
     "kind": "role",
     "var": "read-max",
     "usage": "읽는 사이트의 본문 폭. `<html data-width=\"read\">`가 `content-max`로 쓴다.",
     "release": "판 3",
     "releaseId": "v3",
     "line": "밀도 역할(`tokens.json`의 `density`)",
     "earlier": [],
     "components": [],
     "files": []
    },
    {
     "name": "space-96",
     "kind": "spacing",
     "var": "space-96",
     "usage": "`spacious` 밀도의 띠 안쪽 위아래 여백(`band-pad`).",
     "release": "판 3",
     "releaseId": "v3",
     "line": "토큰",
     "earlier": [],
     "components": [],
     "files": []
    },
    {
     "name": "measure",
     "kind": "size",
     "var": "measure",
     "usage": "읽는 글 한 줄의 최대 폭. 읽는 글·한 열 폼·쪽 머리 설명이 이 폭에서 멈춘다. 밀도와 무관하다.",
     "release": "판 3",
     "releaseId": "v3",
     "line": "토큰",
     "earlier": [],
     "components": [
      "Page",
      "Container",
      "Diagram",
      "Lines",
      "Blockquote",
      "EmptyState",
      "FormLayout",
      "Heading",
      "Markdown",
      "Text"
     ],
     "files": []
    },
    {
     "name": "side-width",
     "kind": "size",
     "var": "side-width",
     "usage": "왼쪽 탐색, 오른쪽 목차·옆 칸의 폭.",
     "release": "판 3",
     "releaseId": "v3",
     "line": "토큰",
     "earlier": [],
     "components": [
      "Page",
      "Frame",
      "AppShell",
      "SidebarNav"
     ],
     "files": []
    },
    {
     "name": "field-short",
     "kind": "size",
     "var": "field-short",
     "usage": "내용이 짧은 입력 칸의 폭. 우편번호·수량·연도.",
     "release": "판 3",
     "releaseId": "v3",
     "line": "토큰",
     "earlier": [],
     "components": [
      "Select",
      "TextField"
     ],
     "files": []
    },
    {
     "name": "field-medium",
     "kind": "size",
     "var": "field-medium",
     "usage": "중간 길이 입력 칸의 폭. 전화번호·날짜·금액.",
     "release": "판 3",
     "releaseId": "v3",
     "line": "토큰",
     "earlier": [],
     "components": [
      "Select",
      "TextField"
     ],
     "files": []
    },
    {
     "name": "title-lg",
     "kind": "type",
     "var": "type-title-lg",
     "usage": "`regular` 밀도의 절 제목·읽는 글 h3, `spacious` 밀도의 카드 제목(밀도 역할 `heading-section`·`heading-prose-3`·`heading-card`).",
     "release": "판 3",
     "releaseId": "v3",
     "line": "토큰",
     "earlier": [],
     "components": [],
     "files": []
    },
    {
     "name": "body-xl",
     "kind": "type",
     "var": "type-body-xl",
     "usage": "`spacious` 밀도의 읽는 글과 쪽 머리 설명(밀도 역할 `copy-prose`·`copy-lead`).",
     "release": "판 3",
     "releaseId": "v3",
     "line": "토큰",
     "earlier": [],
     "components": [],
     "files": []
    },
    {
     "name": "bg-side",
     "kind": "color",
     "var": "bg-side",
     "usage": "앱 틀 사이드 영역 바탕. 본문 `bg`와 선 없이 면으로 가른다. 밝은 테마는 흰 본문보다 어둡고(1.10:1), 어두운 테마는 본문보다 밝다(`neutral-900`, 1.12:1 — 18.5%일 때는 1.04:1 이라 사이드와 본문이 한 면으로 보였다). 그 위 글자는 `text`·`text-2`·`text-3`, 지금 항목은 `surface-raised`(밝은 테마 흰 면, 어두운 테마 `neutral-800`으로 옆 띠와 1.23:1)에 `shadow-sm`과 1px `border` 고리.",
     "release": "판 2",
     "releaseId": "v2",
     "line": "토큰",
     "earlier": [],
     "components": [
      "AppShell",
      "Frame",
      "Page",
      "SidebarNav"
     ],
     "files": []
    },
    {
     "name": "bg-side-hover",
     "kind": "color",
     "var": "bg-side-hover",
     "usage": "`bg-side` 위 메뉴 항목에 포인터가 올라갔을 때의 바탕. `surface-hover`는 회색 사이드 위에서 거의 안 보여 따로 둔다. `bg-side`와 밝은 테마 1.10, 어두운 테마 1.07(`neutral-850`)로 갈리고 글자도 `text`로 올라간다. `text-2`가 밝은 테마 8.97, 어두운 테마 10.6으로 4.5:1 을 넘는다. 지금 항목 알약(`surface-raised`)보다 옅어야 한다 — 어두운 테마에서 hover 를 26%로 두면 알약(당시 `surface` 24.5%)보다 밝아져 마우스를 올린 항목이 지금 항목보다 눈에 띄었다(`check_contrast`의 SIDE_ORDER).",
     "release": "판 2",
     "releaseId": "v2",
     "line": "토큰",
     "earlier": [],
     "components": [
      "SidebarNav"
     ],
     "files": []
    },
    {
     "name": "shadow-xs",
     "kind": "shadow",
     "var": "shadow-xs",
     "usage": "바탕 바로 위 한 단계. 회색 사이드(`bg-side`) 위의 선택된 항목처럼 면을 살짝만 띄울 때 `surface`와 함께 쓴다.",
     "release": "판 2",
     "releaseId": "v2",
     "line": "토큰",
     "earlier": [],
     "components": [],
     "files": []
    },
    {
     "name": "key-solid-pressed",
     "kind": "color",
     "var": "key-solid-pressed",
     "usage": "`key-solid` 바탕을 누르고 있는 동안. hover(`brand-600`)보다 한 단계 어둡다. 그 위 글자는 `text-on-key`.",
     "release": "판 2",
     "releaseId": "v2",
     "line": "토큰",
     "earlier": [],
     "components": [
      "Button"
     ],
     "files": []
    },
    {
     "name": "danger-hover",
     "kind": "color",
     "var": "danger-hover",
     "usage": "위험 단추(`danger` 바탕)에 포인터가 올라갔을 때. `accent` 짝과 같이 밝은 테마는 한 단계 어둡게, 어두운 테마도 한 단계 어둡게 둔다. `text-on-danger`와 밝은 테마 6.34, 어두운 테마 5.79.",
     "release": "판 2",
     "releaseId": "v2",
     "line": "토큰",
     "earlier": [],
     "components": [
      "Button"
     ],
     "files": []
    },
    {
     "name": "danger-pressed",
     "kind": "color",
     "var": "danger-pressed",
     "usage": "위험 단추를 누르고 있는 동안. `danger-hover`보다 한 단계 더 어둡다. `text-on-danger`와 밝은 테마 7.82, 어두운 테마 4.95.",
     "release": "판 2",
     "releaseId": "v2",
     "line": "토큰",
     "earlier": [],
     "components": [
      "Button",
      "ButtonGroup"
     ],
     "files": []
    },
    {
     "name": "text-on-danger",
     "kind": "color",
     "var": "text-on-danger",
     "usage": "`danger`·`danger-hover`·`danger-pressed` 바탕(위험 단추) 위의 글자와 아이콘. 4.5:1 이상.",
     "release": "판 2",
     "releaseId": "v2",
     "line": "토큰",
     "earlier": [],
     "components": [
      "Button"
     ],
     "files": []
    },
    {
     "name": "border-subtle",
     "kind": "color",
     "var": "border-subtle",
     "usage": "묶음 안의 옅은 선: 표 행 사이·목록 구분선·차트 격자선·요약 칸 사이. 흰 바탕 위 1.16:1로 `border`(1.25:1)보다 한 단계 옅다. `bg-side`·`surface-raised` 위에서는 거의 보이지 않아(밝은 테마 `bg-side` 위 1.05:1) 그 위에서는 `border`를 쓴다. 장식 선이라 3:1 을 요구하지 않는다.",
     "release": "판 2",
     "releaseId": "v2",
     "line": "토큰(개편안 2)",
     "earlier": [],
     "components": [
      "Table",
      "Stat",
      "List",
      "TableOfContents",
      "Card",
      "Chart",
      "DoDont",
      "Page"
     ],
     "files": []
    },
    {
     "name": "check-fill",
     "kind": "color",
     "var": "check-fill",
     "usage": "선택 표시의 바탕: 켜진 체크박스·라디오·스위치, 슬라이더 채움, 고른 선택 카드·썸네일 테두리. `accent`와 값이 같지만 프리셋이 바꾸지 않는다 — `consumer` 프리셋에서 주 단추가 체리가 되어도 선택 표시는 잉크로 남는다. `bg` 위 3:1 이상.",
     "release": "판 2",
     "releaseId": "v2",
     "line": "토큰(개편안 2)",
     "earlier": [],
     "components": [
      "Checkbox",
      "Radio",
      "SelectableCard",
      "Switch",
      "Slider"
     ],
     "files": []
    },
    {
     "name": "check-mark",
     "kind": "color",
     "var": "check-mark",
     "usage": "`check-fill` 위의 체크 모양과 라디오 점. `text-on-accent`를 따르지 않아 프리셋이 바꿔도 `check-fill`과 짝이 맞는다. `check-fill` 위 3:1 이상.",
     "release": "판 2",
     "releaseId": "v2",
     "line": "토큰(개편안 2)",
     "earlier": [],
     "components": [
      "Checkbox",
      "Radio",
      "SelectableCard",
      "Switch"
     ],
     "files": []
    },
    {
     "name": "photo-ring",
     "kind": "shadow",
     "var": "photo-ring",
     "usage": "사진 안쪽 1px 고리. 밝은 사진이 흰 바탕에 녹지 않게 사진 틀(`.ui-aspect::after`) 위에 그린다. 떠 있는 정도를 나타내는 그림자가 아니다.",
     "release": "판 2",
     "releaseId": "v2",
     "line": "토큰(개편안 2)",
     "earlier": [],
     "components": [
      "AspectRatio"
     ],
     "files": []
    },
    {
     "name": "section-title",
     "kind": "type",
     "var": "type-section-title",
     "usage": "절 제목·차트 제목·알림 상자 제목. 599px 이하 화면에서는 17px / 24px 로 올려 좁은 폭 본문(16px)보다 작아지지 않는다.",
     "release": "판 2",
     "releaseId": "v2",
     "line": "토큰(개편안 2)",
     "earlier": [],
     "components": [
      "Alert",
      "Chart"
     ],
     "files": []
    },
    {
     "name": "stat",
     "kind": "type",
     "var": "type-stat",
     "usage": "요약 타일 숫자. 타일 폭(컨테이너 쿼리)을 따라 20~28px 사이에서 바뀐다. 제목(700)보다 한 단계 가벼운 600이다.",
     "release": "판 2",
     "releaseId": "v2",
     "line": "토큰(개편안 2)",
     "earlier": [],
     "components": [
      "Stat"
     ],
     "files": []
    },
    {
     "name": "check-border",
     "kind": "color",
     "var": "check-border",
     "usage": "체크박스·라디오·스위치 트랙·슬라이더 손잡이처럼 테두리가 곧 모양인 표식의 꺼진 윤곽. 입력 칸 틀과 달리 선이 없으면 표식이 보이지 않으므로 WCAG 1.4.11 에 맞춰 `bg`·`bg-side`·`surface`·`surface-raised`·`surface-sunken` 위 3:1 이상이다(밝은 테마 63%: `bg` 3.50, `bg-side` 3.17, `surface-sunken` 3.23. 어두운 테마 58%: `surface-raised` 3.30, `surface` 3.79, `bg` 4.53).",
     "release": "판 2",
     "releaseId": "v2",
     "line": "토큰",
     "earlier": [],
     "components": [
      "Slider",
      "Checkbox",
      "Radio",
      "RowList",
      "SelectableCard",
      "Switch"
     ],
     "files": []
    }
   ],
   "icons": {
    "weights": [
     "bold",
     "fill",
     "regular"
    ],
    "items": [
     {
      "name": "archive",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "Icon",
       "SelectableCard",
       "SidebarNav",
       "TemplateInbox"
      ]
     },
     {
      "name": "arrow-clockwise",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "Icon",
       "TemplateEditor"
      ]
     },
     {
      "name": "arrow-counter-clockwise",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "TemplateEditor",
       "Timer"
      ]
     },
     {
      "name": "arrow-down",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "Chart",
       "Chat",
       "ChatPanel",
       "Composer",
       "Icon",
       "Stat",
       "TemplateAgentWork",
       "TemplateAiStart",
       "TemplateChat",
       "TemplateDashboard"
      ]
     },
     {
      "name": "arrow-left",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "ActionBar",
       "AppShell",
       "Drawer",
       "Frame",
       "Icon",
       "Page",
       "TemplateAgentWork",
       "TemplateAiStart",
       "TemplateAnalytics",
       "TemplateArticle",
       "TemplateBoard",
       "TemplateCalendar",
       "TemplateChat",
       "TemplateDashboard",
       "TemplateDocs",
       "TemplateEditor",
       "TemplateEmpty",
       "TemplateGallery",
       "TemplateInbox",
       "TemplateListDetail",
       "TemplateSettings",
       "TemplateTable"
      ]
     },
     {
      "name": "arrow-right",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "Icon",
       "Menu",
       "TemplateArticle",
       "TemplateGallery"
      ]
     },
     {
      "name": "arrow-u-up-left",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "TemplateInbox",
       "Toolbar"
      ]
     },
     {
      "name": "arrow-u-up-right",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "TemplateInbox",
       "Toolbar"
      ]
     },
     {
      "name": "arrow-up",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "Chart",
       "Chat",
       "ChatPanel",
       "Composer",
       "Icon",
       "Stat",
       "TemplateAgentWork",
       "TemplateAiStart",
       "TemplateChat",
       "TemplateDashboard"
      ]
     },
     {
      "name": "article",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": []
     },
     {
      "name": "bell",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "AppShell",
       "Badge",
       "Icon",
       "List",
       "MobileNav",
       "TemplateAnalytics",
       "TemplateBoard",
       "TemplateCalendar",
       "TemplateListDetail",
       "TemplateSettings",
       "TemplateTable",
       "ToggleButton",
       "TopNav"
      ]
     },
     {
      "name": "bounding-box",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "TemplateEditor"
      ]
     },
     {
      "name": "brackets-curly",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "TemplateAiStart"
      ]
     },
     {
      "name": "calendar-blank",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "Frame",
       "Icon",
       "TemplateBoard",
       "TemplateCalendar"
      ]
     },
     {
      "name": "calendar-plus",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "TemplateCalendar"
      ]
     },
     {
      "name": "calendar-x",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": []
     },
     {
      "name": "cards",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": []
     },
     {
      "name": "caret-down",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "Accordion",
       "ButtonGroup",
       "Cluster",
       "CodeBlock",
       "Combobox",
       "CopyButton",
       "DataTable",
       "DoDont",
       "Example",
       "FilterBar",
       "FormLayout",
       "Grid",
       "Icon",
       "Markdown",
       "Menu",
       "MultiSelect",
       "Page",
       "Select",
       "Stack",
       "TableOfContents",
       "TemplateAgentWork",
       "TemplateAiStart",
       "TemplateArticle",
       "TemplateBoard",
       "TemplateCalendar",
       "TemplateChat",
       "TemplateDocs",
       "TemplateEditor",
       "TemplateForm",
       "TemplateInbox",
       "TemplatePricing",
       "TemplateSettings",
       "TemplateTable",
       "Text",
       "Timestamp",
       "TopNav"
      ]
     },
     {
      "name": "caret-left",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "Calendar",
       "DataTable",
       "DateInput",
       "DateRangeInput",
       "DateTimeInput",
       "Icon",
       "Pagination",
       "TemplateAnalytics",
       "TemplateBoard",
       "TemplateCalendar",
       "TemplateInbox",
       "TemplateListDetail",
       "TemplateTable",
       "TimeInput"
      ]
     },
     {
      "name": "caret-right",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "Breadcrumb",
       "Calendar",
       "CommandPalette",
       "ContextMenu",
       "DataTable",
       "DateInput",
       "DateRangeInput",
       "DateTimeInput",
       "Icon",
       "List",
       "MobileNav",
       "Page",
       "Pagination",
       "SidebarNav",
       "Table",
       "TemplateAnalytics",
       "TemplateArticle",
       "TemplateBoard",
       "TemplateCalendar",
       "TemplateDocs",
       "TemplateEditor",
       "TemplateForm",
       "TemplateGallery",
       "TemplateInbox",
       "TemplateListDetail",
       "TemplatePricing",
       "TemplateProfile",
       "TemplateTable",
       "TimeInput",
       "TopNav",
       "TreeList"
      ]
     },
     {
      "name": "caret-up",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "Icon"
      ]
     },
     {
      "name": "chart-bar",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "AppShell",
       "TemplateAnalytics",
       "TopNav"
      ]
     },
     {
      "name": "chat-circle",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "AppShell",
       "List",
       "MobileNav",
       "TemplateProfile"
      ]
     },
     {
      "name": "chat-text",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": []
     },
     {
      "name": "check",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "Chat",
       "ChatPanel",
       "Cluster",
       "CodeBlock",
       "Combobox",
       "Composer",
       "CopyButton",
       "DataTable",
       "DoDont",
       "Example",
       "FilterBar",
       "FormLayout",
       "Grid",
       "Icon",
       "List",
       "Markdown",
       "Menu",
       "Mermaid",
       "MetadataList",
       "MultiSelect",
       "Page",
       "Select",
       "Stack",
       "TableOfContents",
       "TagInput",
       "TemplateAgentWork",
       "TemplateAiStart",
       "TemplateArticle",
       "TemplateBoard",
       "TemplateCalendar",
       "TemplateChat",
       "TemplateDashboard",
       "TemplateDocs",
       "TemplateEditor",
       "TemplateForm",
       "TemplateInbox",
       "TemplatePricing",
       "TemplateSettings",
       "TemplateTable",
       "Text",
       "Timestamp",
       "Toolbar"
      ]
     },
     {
      "name": "check-circle",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "Alert",
       "Banner",
       "DoDont",
       "Icon",
       "Toast"
      ]
     },
     {
      "name": "check-square",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "AppShell",
       "Frame",
       "Icon",
       "SidebarNav",
       "TemplateDashboard",
       "TemplateListDetail"
      ]
     },
     {
      "name": "clock",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "Icon",
       "TemplateDashboard"
      ]
     },
     {
      "name": "clock-counter-clockwise",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": []
     },
     {
      "name": "columns",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "DataTable",
       "Icon",
       "TemplateBoard",
       "TemplateCalendar",
       "TemplateDocs",
       "TemplateTable"
      ]
     },
     {
      "name": "compass",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": []
     },
     {
      "name": "copy",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "Chat",
       "ChatPanel",
       "CodeBlock",
       "Composer",
       "ContextMenu",
       "CopyButton",
       "DoDont",
       "Example",
       "Icon",
       "Markdown",
       "Menu",
       "Mermaid",
       "MetadataList",
       "Page",
       "TableOfContents",
       "TemplateAgentWork",
       "TemplateAiStart",
       "TemplateArticle",
       "TemplateChat",
       "TemplateDashboard",
       "TemplateDocs",
       "TemplateInbox",
       "TemplateProfile",
       "Text",
       "Timestamp"
      ]
     },
     {
      "name": "corners-in",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": []
     },
     {
      "name": "cube",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "TemplateTable"
      ]
     },
     {
      "name": "cursor-click",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "TemplateEditor"
      ]
     },
     {
      "name": "dots-three",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "Breadcrumb",
       "Icon",
       "Menu",
       "TemplateChat",
       "TemplateEditor",
       "Toolbar"
      ]
     },
     {
      "name": "dots-three-vertical",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "DataTable",
       "Icon",
       "Table"
      ]
     },
     {
      "name": "download-simple",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "Icon",
       "TemplateInbox",
       "TemplateTable"
      ]
     },
     {
      "name": "export",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "BottomSheet",
       "ContextMenu",
       "DataTable",
       "FilterBar",
       "TemplateChat",
       "TemplateEditor"
      ]
     },
     {
      "name": "eye",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "Icon",
       "SegmentedControl",
       "TemplateAuth"
      ]
     },
     {
      "name": "eye-slash",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "Icon",
       "TemplateInbox"
      ]
     },
     {
      "name": "file",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "Icon",
       "TemplateEditor",
       "TemplateInbox",
       "TreeList"
      ]
     },
     {
      "name": "file-text",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "CommandPalette",
       "ContextMenu",
       "TemplateAgentWork",
       "TemplateDocs"
      ]
     },
     {
      "name": "folder",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "AppShell",
       "Icon",
       "SidebarNav",
       "TemplateEmpty",
       "TemplateInbox",
       "TemplateListDetail",
       "TopNav",
       "TreeList"
      ]
     },
     {
      "name": "folder-open",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "ContextMenu",
       "TreeList"
      ]
     },
     {
      "name": "funnel",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "FilterBar",
       "Icon",
       "Popover",
       "TemplateAnalytics",
       "TemplateBoard",
       "TemplateCalendar",
       "TemplateTable"
      ]
     },
     {
      "name": "gear",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "AppShell",
       "CommandPalette",
       "Icon",
       "SidebarNav",
       "TemplateAnalytics",
       "TemplateEmpty",
       "TemplateListDetail",
       "TemplateTable",
       "TopNav"
      ]
     },
     {
      "name": "git-pull-request",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": []
     },
     {
      "name": "globe-hemisphere-east",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "DateTimeInput"
      ]
     },
     {
      "name": "globe-simple",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "Combobox",
       "TemplateAnalytics"
      ]
     },
     {
      "name": "heart",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "Icon",
       "ToggleButton"
      ]
     },
     {
      "name": "house",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "AppShell",
       "CommandPalette",
       "Frame",
       "Icon",
       "MobileNav",
       "SelectableCard",
       "SidebarNav",
       "TemplateBoard",
       "TemplateCalendar",
       "TemplateDocs",
       "TemplateEmpty",
       "TemplateListDetail",
       "TemplateTable"
      ]
     },
     {
      "name": "image",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "AspectRatio",
       "Card",
       "Composer",
       "Icon",
       "TemplateArticle",
       "TemplateEditor",
       "TemplateGallery",
       "Toolbar"
      ]
     },
     {
      "name": "info",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "Alert",
       "Banner",
       "Icon",
       "Toast"
      ]
     },
     {
      "name": "layout",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": []
     },
     {
      "name": "link-simple",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "Icon",
       "Toolbar"
      ]
     },
     {
      "name": "list",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "AppShell",
       "Frame",
       "Icon",
       "MobileNav",
       "Page",
       "TemplateAgentWork",
       "TemplateAiStart",
       "TemplateAnalytics",
       "TemplateArticle",
       "TemplateBoard",
       "TemplateCalendar",
       "TemplateChat",
       "TemplateDashboard",
       "TemplateDocs",
       "TemplateEditor",
       "TemplateEmpty",
       "TemplateGallery",
       "TemplateInbox",
       "TemplateListDetail",
       "TemplatePricing",
       "TemplateProfile",
       "TemplateSettings",
       "TemplateTable",
       "TopNav"
      ]
     },
     {
      "name": "list-bullets",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "SegmentedControl",
       "TemplateAiStart"
      ]
     },
     {
      "name": "lock-simple",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "Icon",
       "SegmentedControl"
      ]
     },
     {
      "name": "magnifying-glass",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "AppShell",
       "Button",
       "CommandPalette",
       "DataTable",
       "EmptyState",
       "FilterBar",
       "Icon",
       "MobileNav",
       "Table",
       "TemplateAiStart",
       "TemplateArticle",
       "TemplateBoard",
       "TemplateChat",
       "TemplateDashboard",
       "TemplateDocs",
       "TemplateInbox",
       "TemplateListDetail",
       "TemplateTable",
       "TextField",
       "Tooltip",
       "TopNav"
      ]
     },
     {
      "name": "magnifying-glass-minus",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "TemplateEditor"
      ]
     },
     {
      "name": "magnifying-glass-plus",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "TemplateEditor"
      ]
     },
     {
      "name": "map-pin",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "Combobox",
       "TemplateProfile"
      ]
     },
     {
      "name": "minus",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": []
     },
     {
      "name": "moon",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": []
     },
     {
      "name": "palette",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "TemplateDocs"
      ]
     },
     {
      "name": "paperclip",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "Chat",
       "Composer",
       "Icon",
       "TemplateAgentWork",
       "TemplateAiStart",
       "TemplateChat",
       "TemplateInbox"
      ]
     },
     {
      "name": "pause",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "Timer"
      ]
     },
     {
      "name": "pencil-simple",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "ContextMenu",
       "Icon",
       "Menu",
       "TemplateAgentWork",
       "TemplateAiStart",
       "TemplateChat",
       "TemplateInbox"
      ]
     },
     {
      "name": "person-arms-spread",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": []
     },
     {
      "name": "play",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "Timer"
      ]
     },
     {
      "name": "plus",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "Button",
       "Combobox",
       "EmptyState",
       "FilterBar",
       "Icon",
       "MultiSelect",
       "Page",
       "TagInput",
       "TemplateBoard",
       "TemplateCalendar",
       "TemplateEmpty",
       "TemplateListDetail",
       "TemplateTable",
       "Tooltip"
      ]
     },
     {
      "name": "puzzle-piece",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": []
     },
     {
      "name": "question",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "Icon",
       "Tooltip"
      ]
     },
     {
      "name": "quotes",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "Blockquote"
      ]
     },
     {
      "name": "receipt",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": []
     },
     {
      "name": "rocket-launch",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": []
     },
     {
      "name": "ruler",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": []
     },
     {
      "name": "shapes",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "TemplateEditor"
      ]
     },
     {
      "name": "shield-check",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "TemplateSettings"
      ]
     },
     {
      "name": "shopping-bag",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "Badge"
      ]
     },
     {
      "name": "shopping-cart",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": []
     },
     {
      "name": "sidebar-simple",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "Icon",
       "TemplateAgentWork",
       "TemplateDocs",
       "TemplateEditor"
      ]
     },
     {
      "name": "sign-out",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "Icon",
       "TopNav"
      ]
     },
     {
      "name": "signpost",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": []
     },
     {
      "name": "sort-ascending",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "Icon"
      ]
     },
     {
      "name": "sparkle",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "Banner",
       "Chat",
       "ChatPanel",
       "TemplateAgentWork",
       "TemplateChat",
       "TemplateDashboard"
      ]
     },
     {
      "name": "squares-four",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "SegmentedControl",
       "TemplateAnalytics",
       "TemplateDashboard",
       "TemplateDocs"
      ]
     },
     {
      "name": "stack",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "TemplateEditor"
      ]
     },
     {
      "name": "star",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "Icon",
       "TemplateInbox",
       "ToggleButton"
      ]
     },
     {
      "name": "storefront",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": []
     },
     {
      "name": "sun",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": []
     },
     {
      "name": "swatches",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": []
     },
     {
      "name": "table",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "TemplateAiStart"
      ]
     },
     {
      "name": "text-aa",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "TemplateEditor"
      ]
     },
     {
      "name": "text-align-center",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "SegmentedControl",
       "TemplateEditor",
       "ToggleGroup",
       "Toolbar"
      ]
     },
     {
      "name": "text-align-left",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "SegmentedControl",
       "TemplateEditor",
       "ToggleGroup",
       "Toolbar"
      ]
     },
     {
      "name": "text-align-right",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "SegmentedControl",
       "TemplateEditor",
       "ToggleGroup",
       "Toolbar"
      ]
     },
     {
      "name": "text-b",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "TemplateDocs",
       "TemplateEditor",
       "ToggleButton",
       "ToggleGroup",
       "Toolbar"
      ]
     },
     {
      "name": "text-italic",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "ToggleButton",
       "Toolbar"
      ]
     },
     {
      "name": "text-underline",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "ToggleButton",
       "Toolbar"
      ]
     },
     {
      "name": "textbox",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": []
     },
     {
      "name": "timer",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": []
     },
     {
      "name": "trash",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "ActionBar",
       "AppShell",
       "Button",
       "Chat",
       "ChatPanel",
       "Cluster",
       "CodeBlock",
       "Combobox",
       "CommandPalette",
       "Composer",
       "ContextMenu",
       "CopyButton",
       "DataTable",
       "DoDont",
       "Drawer",
       "Example",
       "FilterBar",
       "FormLayout",
       "Grid",
       "Icon",
       "InlineConfirm",
       "Markdown",
       "Menu",
       "Mermaid",
       "MetadataList",
       "MultiSelect",
       "NumberInput",
       "OtpInput",
       "Page",
       "Select",
       "Stack",
       "TableOfContents",
       "TagInput",
       "TemplateAgentWork",
       "TemplateAiStart",
       "TemplateAnalytics",
       "TemplateArticle",
       "TemplateAuth",
       "TemplateBoard",
       "TemplateCalendar",
       "TemplateChat",
       "TemplateDashboard",
       "TemplateDocs",
       "TemplateEditor",
       "TemplateEmpty",
       "TemplateForm",
       "TemplateInbox",
       "TemplateListDetail",
       "TemplateSettings",
       "TemplateTable",
       "Text",
       "Timestamp",
       "ToggleGroup",
       "Toolbar",
       "TreeList"
      ]
     },
     {
      "name": "tray",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "DataTable",
       "EmptyState",
       "Icon",
       "TemplateEmpty",
       "TemplateInbox",
       "TemplateListDetail",
       "TemplateTable"
      ]
     },
     {
      "name": "truck",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "TemplateTable"
      ]
     },
     {
      "name": "upload-simple",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "FileUpload",
       "Icon",
       "TemplateGallery"
      ]
     },
     {
      "name": "user",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "Icon",
       "MobileNav",
       "TemplateSettings",
       "TopNav"
      ]
     },
     {
      "name": "user-circle",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": []
     },
     {
      "name": "users",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "AppShell",
       "CommandPalette",
       "Icon",
       "SegmentedControl",
       "SidebarNav",
       "TemplateBoard",
       "TemplateCalendar",
       "TemplateEmpty",
       "TemplateListDetail",
       "TemplateTable",
       "TopNav"
      ]
     },
     {
      "name": "wallet",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": []
     },
     {
      "name": "warning",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "Alert",
       "Banner",
       "Icon",
       "TemplateDashboard"
      ]
     },
     {
      "name": "warning-circle",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "Alert",
       "Chat",
       "ChatPanel",
       "Combobox",
       "Composer",
       "EmptyState",
       "FormLayout",
       "Icon",
       "InlineConfirm",
       "Markdown",
       "Mermaid",
       "MultiSelect",
       "NumberInput",
       "OtpInput",
       "Select",
       "TagInput",
       "TemplateAgentWork",
       "TemplateAiStart",
       "TemplateAuth",
       "TemplateCalendar",
       "TemplateChat",
       "TemplateDashboard",
       "TemplateEditor",
       "TemplateForm",
       "TemplateListDetail",
       "TemplateSettings",
       "TextField",
       "Toast"
      ]
     },
     {
      "name": "wave-sine",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": []
     },
     {
      "name": "wifi-slash",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "Banner"
      ]
     },
     {
      "name": "x",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "AppShell",
       "Banner",
       "BottomSheet",
       "ChatPanel",
       "Cluster",
       "Combobox",
       "DataTable",
       "Dialog",
       "Drawer",
       "FileUpload",
       "FilterBar",
       "FormLayout",
       "Grid",
       "Icon",
       "MobileNav",
       "MultiSelect",
       "Page",
       "Select",
       "Stack",
       "Tag",
       "TagInput",
       "TemplateAgentWork",
       "TemplateAiStart",
       "TemplateAnalytics",
       "TemplateArticle",
       "TemplateBoard",
       "TemplateCalendar",
       "TemplateChat",
       "TemplateDashboard",
       "TemplateDocs",
       "TemplateEditor",
       "TemplateEmpty",
       "TemplateForm",
       "TemplateGallery",
       "TemplateInbox",
       "TemplateListDetail",
       "TemplatePricing",
       "TemplateProfile",
       "TemplateSettings",
       "TemplateTable",
       "Toast",
       "TopNav"
      ]
     },
     {
      "name": "x-circle",
      "weights": [
       "bold",
       "fill",
       "regular"
      ],
      "components": [
       "DoDont",
       "Icon"
      ]
     }
    ]
   },
   "contrast": {
    "presets": [
     {
      "id": "",
      "name": "기본",
      "usage": "",
      "pairs": [
       {
        "fg": "text",
        "on": "bg",
        "need": 4.5,
        "light": 17.31,
        "dark": 18.64
       },
       {
        "fg": "text",
        "on": "bg-subtle",
        "need": 4.5,
        "light": 16.63,
        "dark": 16.63
       },
       {
        "fg": "text",
        "on": "bg-side",
        "need": 4.5,
        "light": 15.69,
        "dark": 16.63
       },
       {
        "fg": "text",
        "on": "bg-side-hover",
        "need": 4.5,
        "light": 14.3,
        "dark": 15.59
       },
       {
        "fg": "text",
        "on": "surface",
        "need": 4.5,
        "light": 17.31,
        "dark": 15.59
       },
       {
        "fg": "text",
        "on": "surface-raised",
        "need": 4.5,
        "light": 17.31,
        "dark": 13.56
       },
       {
        "fg": "text",
        "on": "surface-sunken",
        "need": 4.5,
        "light": 15.41,
        "dark": 16.63
       },
       {
        "fg": "text",
        "on": "surface-hover",
        "need": 4.5,
        "light": 15.41,
        "dark": 11.73
       },
       {
        "fg": "text-2",
        "on": "bg",
        "need": 4.5,
        "light": 10.86,
        "dark": 12.68
       },
       {
        "fg": "text-2",
        "on": "bg-subtle",
        "need": 4.5,
        "light": 10.43,
        "dark": 11.31
       },
       {
        "fg": "text-2",
        "on": "bg-side",
        "need": 4.5,
        "light": 9.84,
        "dark": 11.31
       },
       {
        "fg": "text-2",
        "on": "bg-side-hover",
        "need": 4.5,
        "light": 8.97,
        "dark": 10.6
       },
       {
        "fg": "text-2",
        "on": "surface",
        "need": 4.5,
        "light": 10.86,
        "dark": 10.6
       },
       {
        "fg": "text-2",
        "on": "surface-raised",
        "need": 4.5,
        "light": 10.86,
        "dark": 9.22
       },
       {
        "fg": "text-2",
        "on": "surface-sunken",
        "need": 4.5,
        "light": 9.67,
        "dark": 11.31
       },
       {
        "fg": "text-2",
        "on": "surface-hover",
        "need": 4.5,
        "light": 9.67,
        "dark": 7.98
       },
       {
        "fg": "text-3",
        "on": "bg",
        "need": 4.5,
        "light": 5.75,
        "dark": 7.83
       },
       {
        "fg": "text-3",
        "on": "bg-subtle",
        "need": 4.5,
        "light": 5.52,
        "dark": 6.98
       },
       {
        "fg": "text-3",
        "on": "bg-side",
        "need": 4.5,
        "light": 5.21,
        "dark": 6.98
       },
       {
        "fg": "text-3",
        "on": "bg-side-hover",
        "need": 4.5,
        "light": 4.75,
        "dark": 6.55
       },
       {
        "fg": "text-3",
        "on": "surface",
        "need": 4.5,
        "light": 5.75,
        "dark": 6.55
       },
       {
        "fg": "text-3",
        "on": "surface-raised",
        "need": 4.5,
        "light": 5.75,
        "dark": 5.69
       },
       {
        "fg": "text-3",
        "on": "surface-sunken",
        "need": 4.5,
        "light": 5.12,
        "dark": 6.98
       },
       {
        "fg": "text-3",
        "on": "surface-hover",
        "need": 4.5,
        "light": 5.12,
        "dark": 4.93
       },
       {
        "fg": "text",
        "on": "accent-soft",
        "need": 4.5,
        "light": 15.41,
        "dark": 13.56
       },
       {
        "fg": "accent-text",
        "on": "bg",
        "need": 4.5,
        "light": 17.31,
        "dark": 18.64
       },
       {
        "fg": "accent-text",
        "on": "surface",
        "need": 4.5,
        "light": 17.31,
        "dark": 15.59
       },
       {
        "fg": "accent-text",
        "on": "surface-raised",
        "need": 4.5,
        "light": 17.31,
        "dark": 13.56
       },
       {
        "fg": "accent-text",
        "on": "accent-soft",
        "need": 4.5,
        "light": 15.41,
        "dark": 13.56
       },
       {
        "fg": "text-on-accent",
        "on": "accent",
        "need": 4.5,
        "light": 17.31,
        "dark": 18.64
       },
       {
        "fg": "text-on-accent",
        "on": "accent-hover",
        "need": 4.5,
        "light": 14.11,
        "dark": 15.56
       },
       {
        "fg": "text-on-accent",
        "on": "accent-pressed",
        "need": 4.5,
        "light": 8.46,
        "dark": 12.68
       },
       {
        "fg": "text-on-danger",
        "on": "danger",
        "need": 4.5,
        "light": 5.14,
        "dark": 6.77
       },
       {
        "fg": "text-on-danger",
        "on": "danger-hover",
        "need": 4.5,
        "light": 6.34,
        "dark": 5.79
       },
       {
        "fg": "text-on-danger",
        "on": "danger-pressed",
        "need": 4.5,
        "light": 7.82,
        "dark": 4.95
       },
       {
        "fg": "tooltip-text",
        "on": "tooltip-bg",
        "need": 4.5,
        "light": 18.64,
        "dark": 18.64
       },
       {
        "fg": "accent-text",
        "on": "accent-soft",
        "need": 4.5,
        "light": 15.41,
        "dark": 13.56
       },
       {
        "fg": "text-2",
        "on": "surface-sunken",
        "need": 4.5,
        "light": 9.67,
        "dark": 11.31
       },
       {
        "fg": "text-on-key",
        "on": "key-solid",
        "need": 4.5,
        "light": 4.61,
        "dark": 4.61
       },
       {
        "fg": "text-on-key",
        "on": "key-solid-hover",
        "need": 4.5,
        "light": 6.4,
        "dark": 6.4
       },
       {
        "fg": "text-on-key",
        "on": "key-solid-pressed",
        "need": 4.5,
        "light": 8.52,
        "dark": 8.52
       },
       {
        "fg": "key-text",
        "on": "bg",
        "need": 4.5,
        "light": 6.4,
        "dark": 8.8
       },
       {
        "fg": "key-text",
        "on": "surface",
        "need": 4.5,
        "light": 6.4,
        "dark": 7.36
       },
       {
        "fg": "key",
        "on": "bg",
        "need": 3,
        "light": 3.73,
        "dark": 5.2
       },
       {
        "fg": "key",
        "on": "surface",
        "need": 3,
        "light": 3.73,
        "dark": 4.35
       },
       {
        "fg": "key",
        "on": "surface-raised",
        "need": 3,
        "light": 3.73,
        "dark": 3.78
       },
       {
        "fg": "key",
        "on": "surface-sunken",
        "need": 3,
        "light": 3.32,
        "dark": 4.64
       },
       {
        "fg": "key",
        "on": "accent-soft",
        "need": 3,
        "light": 3.32,
        "dark": 3.78
       },
       {
        "fg": "focus-ring",
        "on": "bg",
        "need": 3,
        "light": 17.31,
        "dark": 18.64
       },
       {
        "fg": "accent",
        "on": "bg",
        "need": 3,
        "light": 17.31,
        "dark": 18.64
       },
       {
        "fg": "focus-ring",
        "on": "bg-subtle",
        "need": 3,
        "light": 16.63,
        "dark": 16.63
       },
       {
        "fg": "accent",
        "on": "bg-subtle",
        "need": 3,
        "light": 16.63,
        "dark": 16.63
       },
       {
        "fg": "focus-ring",
        "on": "bg-side",
        "need": 3,
        "light": 15.69,
        "dark": 16.63
       },
       {
        "fg": "accent",
        "on": "bg-side",
        "need": 3,
        "light": 15.69,
        "dark": 16.63
       },
       {
        "fg": "focus-ring",
        "on": "bg-side-hover",
        "need": 3,
        "light": 14.3,
        "dark": 15.59
       },
       {
        "fg": "focus-ring",
        "on": "surface",
        "need": 3,
        "light": 17.31,
        "dark": 15.59
       },
       {
        "fg": "accent",
        "on": "surface",
        "need": 3,
        "light": 17.31,
        "dark": 15.59
       },
       {
        "fg": "focus-ring",
        "on": "surface-raised",
        "need": 3,
        "light": 17.31,
        "dark": 13.56
       },
       {
        "fg": "accent",
        "on": "surface-raised",
        "need": 3,
        "light": 17.31,
        "dark": 13.56
       },
       {
        "fg": "focus-ring",
        "on": "surface-sunken",
        "need": 3,
        "light": 15.41,
        "dark": 16.63
       },
       {
        "fg": "accent",
        "on": "surface-sunken",
        "need": 3,
        "light": 15.41,
        "dark": 16.63
       },
       {
        "fg": "focus-ring",
        "on": "surface-hover",
        "need": 3,
        "light": 15.41,
        "dark": 11.73
       },
       {
        "fg": "check-border",
        "on": "bg",
        "need": 3,
        "light": 3.5,
        "dark": 4.53
       },
       {
        "fg": "check-border",
        "on": "surface",
        "need": 3,
        "light": 3.5,
        "dark": 3.79
       },
       {
        "fg": "check-border",
        "on": "surface-raised",
        "need": 3,
        "light": 3.5,
        "dark": 3.3
       },
       {
        "fg": "check-border",
        "on": "surface-sunken",
        "need": 3,
        "light": 3.11,
        "dark": 4.04
       },
       {
        "fg": "check-border",
        "on": "bg-side",
        "need": 3,
        "light": 3.17,
        "dark": 4.04
       },
       {
        "fg": "check-mark",
        "on": "check-fill",
        "need": 3,
        "light": 17.31,
        "dark": 18.64
       },
       {
        "fg": "check-fill",
        "on": "bg",
        "need": 3,
        "light": 17.31,
        "dark": 18.64
       },
       {
        "fg": "success-text",
        "on": "success-soft",
        "need": 4.5,
        "light": 6.27,
        "dark": 9.48
       },
       {
        "fg": "success-text",
        "on": "surface",
        "need": 4.5,
        "light": 6.95,
        "dark": 10.74
       },
       {
        "fg": "success-text",
        "on": "bg",
        "need": 4.5,
        "light": 6.95,
        "dark": 12.85
       },
       {
        "fg": "success",
        "on": "surface",
        "need": 3,
        "light": 4.12,
        "dark": 7.51
       },
       {
        "fg": "success-fill",
        "on": "surface",
        "need": 3,
        "light": 3.24,
        "dark": 5.44
       },
       {
        "fg": "success-fill",
        "on": "bg",
        "need": 3,
        "light": 3.24,
        "dark": 6.51
       },
       {
        "fg": "warning-text",
        "on": "warning-soft",
        "need": 4.5,
        "light": 5.6,
        "dark": 9.52
       },
       {
        "fg": "warning-text",
        "on": "surface",
        "need": 4.5,
        "light": 6.27,
        "dark": 10.84
       },
       {
        "fg": "warning-text",
        "on": "bg",
        "need": 4.5,
        "light": 6.27,
        "dark": 12.97
       },
       {
        "fg": "warning",
        "on": "surface",
        "need": 3,
        "light": 3.0,
        "dark": 8.48
       },
       {
        "fg": "warning-fill",
        "on": "surface",
        "need": 3,
        "light": 3.2,
        "dark": 6.91
       },
       {
        "fg": "warning-fill",
        "on": "bg",
        "need": 3,
        "light": 3.2,
        "dark": 8.26
       },
       {
        "fg": "danger-text",
        "on": "danger-soft",
        "need": 4.5,
        "light": 5.8,
        "dark": 8.69
       },
       {
        "fg": "danger-text",
        "on": "surface",
        "need": 4.5,
        "light": 6.6,
        "dark": 9.42
       },
       {
        "fg": "danger-text",
        "on": "bg",
        "need": 4.5,
        "light": 6.6,
        "dark": 11.27
       },
       {
        "fg": "danger",
        "on": "surface",
        "need": 3,
        "light": 5.14,
        "dark": 5.66
       },
       {
        "fg": "danger-fill",
        "on": "surface",
        "need": 3,
        "light": 4.03,
        "dark": 4.56
       },
       {
        "fg": "danger-fill",
        "on": "bg",
        "need": 3,
        "light": 4.03,
        "dark": 5.46
       },
       {
        "fg": "info-text",
        "on": "info-soft",
        "need": 4.5,
        "light": 6.19,
        "dark": 9.21
       },
       {
        "fg": "info-text",
        "on": "surface",
        "need": 4.5,
        "light": 6.99,
        "dark": 10.15
       },
       {
        "fg": "info-text",
        "on": "bg",
        "need": 4.5,
        "light": 6.99,
        "dark": 12.14
       },
       {
        "fg": "info",
        "on": "surface",
        "need": 3,
        "light": 4.69,
        "dark": 6.4
       },
       {
        "fg": "info-fill",
        "on": "surface",
        "need": 3,
        "light": 3.35,
        "dark": 5.24
       },
       {
        "fg": "info-fill",
        "on": "bg",
        "need": 3,
        "light": 3.35,
        "dark": 6.27
       },
       {
        "fg": "code-text",
        "on": "code-bg",
        "need": 4.5,
        "light": 15.41,
        "dark": 16.63
       },
       {
        "fg": "code-text",
        "on": "code-line-highlight",
        "need": 4.5,
        "light": 14.92,
        "dark": 13.12
       },
       {
        "fg": "code-text",
        "on": "code-added-bg",
        "need": 4.5,
        "light": 15.17,
        "dark": 12.83
       },
       {
        "fg": "code-text",
        "on": "code-removed-bg",
        "need": 4.5,
        "light": 14.71,
        "dark": 13.42
       },
       {
        "fg": "code-comment",
        "on": "code-bg",
        "need": 4.5,
        "light": 5.34,
        "dark": 6.48
       },
       {
        "fg": "code-comment",
        "on": "code-line-highlight",
        "need": 4.5,
        "light": 5.17,
        "dark": 5.12
       },
       {
        "fg": "code-comment",
        "on": "code-added-bg",
        "need": 4.5,
        "light": 5.26,
        "dark": 5.0
       },
       {
        "fg": "code-comment",
        "on": "code-removed-bg",
        "need": 4.5,
        "light": 5.1,
        "dark": 5.23
       },
       {
        "fg": "code-keyword",
        "on": "code-bg",
        "need": 4.5,
        "light": 6.32,
        "dark": 8.33
       },
       {
        "fg": "code-keyword",
        "on": "code-line-highlight",
        "need": 4.5,
        "light": 6.12,
        "dark": 6.57
       },
       {
        "fg": "code-keyword",
        "on": "code-added-bg",
        "need": 4.5,
        "light": 6.22,
        "dark": 6.43
       },
       {
        "fg": "code-keyword",
        "on": "code-removed-bg",
        "need": 4.5,
        "light": 6.03,
        "dark": 6.72
       },
       {
        "fg": "code-string",
        "on": "code-bg",
        "need": 4.5,
        "light": 5.8,
        "dark": 9.7
       },
       {
        "fg": "code-string",
        "on": "code-line-highlight",
        "need": 4.5,
        "light": 5.61,
        "dark": 7.65
       },
       {
        "fg": "code-string",
        "on": "code-added-bg",
        "need": 4.5,
        "light": 5.71,
        "dark": 7.48
       },
       {
        "fg": "code-string",
        "on": "code-removed-bg",
        "need": 4.5,
        "light": 5.53,
        "dark": 7.83
       },
       {
        "fg": "code-number",
        "on": "code-bg",
        "need": 4.5,
        "light": 5.62,
        "dark": 9.04
       },
       {
        "fg": "code-number",
        "on": "code-line-highlight",
        "need": 4.5,
        "light": 5.44,
        "dark": 7.14
       },
       {
        "fg": "code-number",
        "on": "code-added-bg",
        "need": 4.5,
        "light": 5.53,
        "dark": 6.98
       },
       {
        "fg": "code-number",
        "on": "code-removed-bg",
        "need": 4.5,
        "light": 5.36,
        "dark": 7.3
       },
       {
        "fg": "code-function",
        "on": "code-bg",
        "need": 4.5,
        "light": 6.16,
        "dark": 8.7
       },
       {
        "fg": "code-function",
        "on": "code-line-highlight",
        "need": 4.5,
        "light": 5.96,
        "dark": 6.87
       },
       {
        "fg": "code-function",
        "on": "code-added-bg",
        "need": 4.5,
        "light": 6.06,
        "dark": 6.71
       },
       {
        "fg": "code-function",
        "on": "code-removed-bg",
        "need": 4.5,
        "light": 5.87,
        "dark": 7.02
       },
       {
        "fg": "code-type",
        "on": "code-bg",
        "need": 4.5,
        "light": 5.85,
        "dark": 9.6
       },
       {
        "fg": "code-type",
        "on": "code-line-highlight",
        "need": 4.5,
        "light": 5.67,
        "dark": 7.58
       },
       {
        "fg": "code-type",
        "on": "code-added-bg",
        "need": 4.5,
        "light": 5.76,
        "dark": 7.41
       },
       {
        "fg": "code-type",
        "on": "code-removed-bg",
        "need": 4.5,
        "light": 5.58,
        "dark": 7.75
       }
      ]
     },
     {
      "id": "consumer",
      "name": "소비자 화면",
      "usage": "상점·가입처럼 손님이 보는 화면. 주 단추를 검정 대신 키 컬러 면(`key-solid`)으로 칠한다. `accent-soft`·`accent-text`·`focus-ring`은 회색·잉크 그대로 둔다.",
      "pairs": [
       {
        "fg": "text",
        "on": "bg",
        "need": 4.5,
        "light": 17.31,
        "dark": 18.64
       },
       {
        "fg": "text",
        "on": "bg-subtle",
        "need": 4.5,
        "light": 16.63,
        "dark": 16.63
       },
       {
        "fg": "text",
        "on": "bg-side",
        "need": 4.5,
        "light": 15.69,
        "dark": 16.63
       },
       {
        "fg": "text",
        "on": "bg-side-hover",
        "need": 4.5,
        "light": 14.3,
        "dark": 15.59
       },
       {
        "fg": "text",
        "on": "surface",
        "need": 4.5,
        "light": 17.31,
        "dark": 15.59
       },
       {
        "fg": "text",
        "on": "surface-raised",
        "need": 4.5,
        "light": 17.31,
        "dark": 13.56
       },
       {
        "fg": "text",
        "on": "surface-sunken",
        "need": 4.5,
        "light": 15.41,
        "dark": 16.63
       },
       {
        "fg": "text",
        "on": "surface-hover",
        "need": 4.5,
        "light": 15.41,
        "dark": 11.73
       },
       {
        "fg": "text-2",
        "on": "bg",
        "need": 4.5,
        "light": 10.86,
        "dark": 12.68
       },
       {
        "fg": "text-2",
        "on": "bg-subtle",
        "need": 4.5,
        "light": 10.43,
        "dark": 11.31
       },
       {
        "fg": "text-2",
        "on": "bg-side",
        "need": 4.5,
        "light": 9.84,
        "dark": 11.31
       },
       {
        "fg": "text-2",
        "on": "bg-side-hover",
        "need": 4.5,
        "light": 8.97,
        "dark": 10.6
       },
       {
        "fg": "text-2",
        "on": "surface",
        "need": 4.5,
        "light": 10.86,
        "dark": 10.6
       },
       {
        "fg": "text-2",
        "on": "surface-raised",
        "need": 4.5,
        "light": 10.86,
        "dark": 9.22
       },
       {
        "fg": "text-2",
        "on": "surface-sunken",
        "need": 4.5,
        "light": 9.67,
        "dark": 11.31
       },
       {
        "fg": "text-2",
        "on": "surface-hover",
        "need": 4.5,
        "light": 9.67,
        "dark": 7.98
       },
       {
        "fg": "text-3",
        "on": "bg",
        "need": 4.5,
        "light": 5.75,
        "dark": 7.83
       },
       {
        "fg": "text-3",
        "on": "bg-subtle",
        "need": 4.5,
        "light": 5.52,
        "dark": 6.98
       },
       {
        "fg": "text-3",
        "on": "bg-side",
        "need": 4.5,
        "light": 5.21,
        "dark": 6.98
       },
       {
        "fg": "text-3",
        "on": "bg-side-hover",
        "need": 4.5,
        "light": 4.75,
        "dark": 6.55
       },
       {
        "fg": "text-3",
        "on": "surface",
        "need": 4.5,
        "light": 5.75,
        "dark": 6.55
       },
       {
        "fg": "text-3",
        "on": "surface-raised",
        "need": 4.5,
        "light": 5.75,
        "dark": 5.69
       },
       {
        "fg": "text-3",
        "on": "surface-sunken",
        "need": 4.5,
        "light": 5.12,
        "dark": 6.98
       },
       {
        "fg": "text-3",
        "on": "surface-hover",
        "need": 4.5,
        "light": 5.12,
        "dark": 4.93
       },
       {
        "fg": "text",
        "on": "accent-soft",
        "need": 4.5,
        "light": 15.41,
        "dark": 13.56
       },
       {
        "fg": "accent-text",
        "on": "bg",
        "need": 4.5,
        "light": 17.31,
        "dark": 18.64
       },
       {
        "fg": "accent-text",
        "on": "surface",
        "need": 4.5,
        "light": 17.31,
        "dark": 15.59
       },
       {
        "fg": "accent-text",
        "on": "surface-raised",
        "need": 4.5,
        "light": 17.31,
        "dark": 13.56
       },
       {
        "fg": "accent-text",
        "on": "accent-soft",
        "need": 4.5,
        "light": 15.41,
        "dark": 13.56
       },
       {
        "fg": "text-on-accent",
        "on": "accent",
        "need": 4.5,
        "light": 4.61,
        "dark": 4.61,
        "changed": true
       },
       {
        "fg": "text-on-accent",
        "on": "accent-hover",
        "need": 4.5,
        "light": 6.4,
        "dark": 6.4,
        "changed": true
       },
       {
        "fg": "text-on-accent",
        "on": "accent-pressed",
        "need": 4.5,
        "light": 8.52,
        "dark": 8.52,
        "changed": true
       },
       {
        "fg": "text-on-danger",
        "on": "danger",
        "need": 4.5,
        "light": 5.14,
        "dark": 6.77
       },
       {
        "fg": "text-on-danger",
        "on": "danger-hover",
        "need": 4.5,
        "light": 6.34,
        "dark": 5.79
       },
       {
        "fg": "text-on-danger",
        "on": "danger-pressed",
        "need": 4.5,
        "light": 7.82,
        "dark": 4.95
       },
       {
        "fg": "tooltip-text",
        "on": "tooltip-bg",
        "need": 4.5,
        "light": 18.64,
        "dark": 18.64
       },
       {
        "fg": "accent-text",
        "on": "accent-soft",
        "need": 4.5,
        "light": 15.41,
        "dark": 13.56
       },
       {
        "fg": "text-2",
        "on": "surface-sunken",
        "need": 4.5,
        "light": 9.67,
        "dark": 11.31
       },
       {
        "fg": "text-on-key",
        "on": "key-solid",
        "need": 4.5,
        "light": 4.61,
        "dark": 4.61
       },
       {
        "fg": "text-on-key",
        "on": "key-solid-hover",
        "need": 4.5,
        "light": 6.4,
        "dark": 6.4
       },
       {
        "fg": "text-on-key",
        "on": "key-solid-pressed",
        "need": 4.5,
        "light": 8.52,
        "dark": 8.52
       },
       {
        "fg": "key-text",
        "on": "bg",
        "need": 4.5,
        "light": 6.4,
        "dark": 8.8
       },
       {
        "fg": "key-text",
        "on": "surface",
        "need": 4.5,
        "light": 6.4,
        "dark": 7.36
       },
       {
        "fg": "key",
        "on": "bg",
        "need": 3,
        "light": 3.73,
        "dark": 5.2
       },
       {
        "fg": "key",
        "on": "surface",
        "need": 3,
        "light": 3.73,
        "dark": 4.35
       },
       {
        "fg": "key",
        "on": "surface-raised",
        "need": 3,
        "light": 3.73,
        "dark": 3.78
       },
       {
        "fg": "key",
        "on": "surface-sunken",
        "need": 3,
        "light": 3.32,
        "dark": 4.64
       },
       {
        "fg": "key",
        "on": "accent-soft",
        "need": 3,
        "light": 3.32,
        "dark": 3.78
       },
       {
        "fg": "focus-ring",
        "on": "bg",
        "need": 3,
        "light": 17.31,
        "dark": 18.64
       },
       {
        "fg": "accent",
        "on": "bg",
        "need": 3,
        "light": 4.61,
        "dark": 4.21,
        "changed": true
       },
       {
        "fg": "focus-ring",
        "on": "bg-subtle",
        "need": 3,
        "light": 16.63,
        "dark": 16.63
       },
       {
        "fg": "accent",
        "on": "bg-subtle",
        "need": 3,
        "light": 4.43,
        "dark": 3.76,
        "changed": true
       },
       {
        "fg": "focus-ring",
        "on": "bg-side",
        "need": 3,
        "light": 15.69,
        "dark": 16.63
       },
       {
        "fg": "accent",
        "on": "bg-side",
        "need": 3,
        "light": 4.18,
        "dark": 3.76,
        "changed": true
       },
       {
        "fg": "focus-ring",
        "on": "bg-side-hover",
        "need": 3,
        "light": 14.3,
        "dark": 15.59
       },
       {
        "fg": "focus-ring",
        "on": "surface",
        "need": 3,
        "light": 17.31,
        "dark": 15.59
       },
       {
        "fg": "accent",
        "on": "surface",
        "need": 3,
        "light": 4.61,
        "dark": 3.52,
        "changed": true
       },
       {
        "fg": "focus-ring",
        "on": "surface-raised",
        "need": 3,
        "light": 17.31,
        "dark": 13.56
       },
       {
        "fg": "accent",
        "on": "surface-raised",
        "need": 3,
        "light": 4.61,
        "dark": 3.06,
        "changed": true
       },
       {
        "fg": "focus-ring",
        "on": "surface-sunken",
        "need": 3,
        "light": 15.41,
        "dark": 16.63
       },
       {
        "fg": "accent",
        "on": "surface-sunken",
        "need": 3,
        "light": 4.1,
        "dark": 3.76,
        "changed": true
       },
       {
        "fg": "focus-ring",
        "on": "surface-hover",
        "need": 3,
        "light": 15.41,
        "dark": 11.73
       },
       {
        "fg": "check-border",
        "on": "bg",
        "need": 3,
        "light": 3.5,
        "dark": 4.53
       },
       {
        "fg": "check-border",
        "on": "surface",
        "need": 3,
        "light": 3.5,
        "dark": 3.79
       },
       {
        "fg": "check-border",
        "on": "surface-raised",
        "need": 3,
        "light": 3.5,
        "dark": 3.3
       },
       {
        "fg": "check-border",
        "on": "surface-sunken",
        "need": 3,
        "light": 3.11,
        "dark": 4.04
       },
       {
        "fg": "check-border",
        "on": "bg-side",
        "need": 3,
        "light": 3.17,
        "dark": 4.04
       },
       {
        "fg": "check-mark",
        "on": "check-fill",
        "need": 3,
        "light": 17.31,
        "dark": 18.64
       },
       {
        "fg": "check-fill",
        "on": "bg",
        "need": 3,
        "light": 17.31,
        "dark": 18.64
       },
       {
        "fg": "success-text",
        "on": "success-soft",
        "need": 4.5,
        "light": 6.27,
        "dark": 9.48
       },
       {
        "fg": "success-text",
        "on": "surface",
        "need": 4.5,
        "light": 6.95,
        "dark": 10.74
       },
       {
        "fg": "success-text",
        "on": "bg",
        "need": 4.5,
        "light": 6.95,
        "dark": 12.85
       },
       {
        "fg": "success",
        "on": "surface",
        "need": 3,
        "light": 4.12,
        "dark": 7.51
       },
       {
        "fg": "success-fill",
        "on": "surface",
        "need": 3,
        "light": 3.24,
        "dark": 5.44
       },
       {
        "fg": "success-fill",
        "on": "bg",
        "need": 3,
        "light": 3.24,
        "dark": 6.51
       },
       {
        "fg": "warning-text",
        "on": "warning-soft",
        "need": 4.5,
        "light": 5.6,
        "dark": 9.52
       },
       {
        "fg": "warning-text",
        "on": "surface",
        "need": 4.5,
        "light": 6.27,
        "dark": 10.84
       },
       {
        "fg": "warning-text",
        "on": "bg",
        "need": 4.5,
        "light": 6.27,
        "dark": 12.97
       },
       {
        "fg": "warning",
        "on": "surface",
        "need": 3,
        "light": 3.0,
        "dark": 8.48
       },
       {
        "fg": "warning-fill",
        "on": "surface",
        "need": 3,
        "light": 3.2,
        "dark": 6.91
       },
       {
        "fg": "warning-fill",
        "on": "bg",
        "need": 3,
        "light": 3.2,
        "dark": 8.26
       },
       {
        "fg": "danger-text",
        "on": "danger-soft",
        "need": 4.5,
        "light": 5.8,
        "dark": 8.69
       },
       {
        "fg": "danger-text",
        "on": "surface",
        "need": 4.5,
        "light": 6.6,
        "dark": 9.42
       },
       {
        "fg": "danger-text",
        "on": "bg",
        "need": 4.5,
        "light": 6.6,
        "dark": 11.27
       },
       {
        "fg": "danger",
        "on": "surface",
        "need": 3,
        "light": 5.14,
        "dark": 5.66
       },
       {
        "fg": "danger-fill",
        "on": "surface",
        "need": 3,
        "light": 4.03,
        "dark": 4.56
       },
       {
        "fg": "danger-fill",
        "on": "bg",
        "need": 3,
        "light": 4.03,
        "dark": 5.46
       },
       {
        "fg": "info-text",
        "on": "info-soft",
        "need": 4.5,
        "light": 6.19,
        "dark": 9.21
       },
       {
        "fg": "info-text",
        "on": "surface",
        "need": 4.5,
        "light": 6.99,
        "dark": 10.15
       },
       {
        "fg": "info-text",
        "on": "bg",
        "need": 4.5,
        "light": 6.99,
        "dark": 12.14
       },
       {
        "fg": "info",
        "on": "surface",
        "need": 3,
        "light": 4.69,
        "dark": 6.4
       },
       {
        "fg": "info-fill",
        "on": "surface",
        "need": 3,
        "light": 3.35,
        "dark": 5.24
       },
       {
        "fg": "info-fill",
        "on": "bg",
        "need": 3,
        "light": 3.35,
        "dark": 6.27
       },
       {
        "fg": "code-text",
        "on": "code-bg",
        "need": 4.5,
        "light": 15.41,
        "dark": 16.63
       },
       {
        "fg": "code-text",
        "on": "code-line-highlight",
        "need": 4.5,
        "light": 14.92,
        "dark": 13.12
       },
       {
        "fg": "code-text",
        "on": "code-added-bg",
        "need": 4.5,
        "light": 15.17,
        "dark": 12.83
       },
       {
        "fg": "code-text",
        "on": "code-removed-bg",
        "need": 4.5,
        "light": 14.71,
        "dark": 13.42
       },
       {
        "fg": "code-comment",
        "on": "code-bg",
        "need": 4.5,
        "light": 5.34,
        "dark": 6.48
       },
       {
        "fg": "code-comment",
        "on": "code-line-highlight",
        "need": 4.5,
        "light": 5.17,
        "dark": 5.12
       },
       {
        "fg": "code-comment",
        "on": "code-added-bg",
        "need": 4.5,
        "light": 5.26,
        "dark": 5.0
       },
       {
        "fg": "code-comment",
        "on": "code-removed-bg",
        "need": 4.5,
        "light": 5.1,
        "dark": 5.23
       },
       {
        "fg": "code-keyword",
        "on": "code-bg",
        "need": 4.5,
        "light": 6.32,
        "dark": 8.33
       },
       {
        "fg": "code-keyword",
        "on": "code-line-highlight",
        "need": 4.5,
        "light": 6.12,
        "dark": 6.57
       },
       {
        "fg": "code-keyword",
        "on": "code-added-bg",
        "need": 4.5,
        "light": 6.22,
        "dark": 6.43
       },
       {
        "fg": "code-keyword",
        "on": "code-removed-bg",
        "need": 4.5,
        "light": 6.03,
        "dark": 6.72
       },
       {
        "fg": "code-string",
        "on": "code-bg",
        "need": 4.5,
        "light": 5.8,
        "dark": 9.7
       },
       {
        "fg": "code-string",
        "on": "code-line-highlight",
        "need": 4.5,
        "light": 5.61,
        "dark": 7.65
       },
       {
        "fg": "code-string",
        "on": "code-added-bg",
        "need": 4.5,
        "light": 5.71,
        "dark": 7.48
       },
       {
        "fg": "code-string",
        "on": "code-removed-bg",
        "need": 4.5,
        "light": 5.53,
        "dark": 7.83
       },
       {
        "fg": "code-number",
        "on": "code-bg",
        "need": 4.5,
        "light": 5.62,
        "dark": 9.04
       },
       {
        "fg": "code-number",
        "on": "code-line-highlight",
        "need": 4.5,
        "light": 5.44,
        "dark": 7.14
       },
       {
        "fg": "code-number",
        "on": "code-added-bg",
        "need": 4.5,
        "light": 5.53,
        "dark": 6.98
       },
       {
        "fg": "code-number",
        "on": "code-removed-bg",
        "need": 4.5,
        "light": 5.36,
        "dark": 7.3
       },
       {
        "fg": "code-function",
        "on": "code-bg",
        "need": 4.5,
        "light": 6.16,
        "dark": 8.7
       },
       {
        "fg": "code-function",
        "on": "code-line-highlight",
        "need": 4.5,
        "light": 5.96,
        "dark": 6.87
       },
       {
        "fg": "code-function",
        "on": "code-added-bg",
        "need": 4.5,
        "light": 6.06,
        "dark": 6.71
       },
       {
        "fg": "code-function",
        "on": "code-removed-bg",
        "need": 4.5,
        "light": 5.87,
        "dark": 7.02
       },
       {
        "fg": "code-type",
        "on": "code-bg",
        "need": 4.5,
        "light": 5.85,
        "dark": 9.6
       },
       {
        "fg": "code-type",
        "on": "code-line-highlight",
        "need": 4.5,
        "light": 5.67,
        "dark": 7.58
       },
       {
        "fg": "code-type",
        "on": "code-added-bg",
        "need": 4.5,
        "light": 5.76,
        "dark": 7.41
       },
       {
        "fg": "code-type",
        "on": "code-removed-bg",
        "need": 4.5,
        "light": 5.58,
        "dark": 7.75
       }
      ]
     }
    ],
    "states": [
     {
      "names": [
       "border-subtle",
       "border"
      ],
      "values": {
       "light": [
        "oklch(94.8% 0.003 260)",
        "oklch(92.5% 0.004 260)"
       ],
       "dark": [
        "oklch(33% 0.013 260)",
        "oklch(36% 0.013 260)"
       ]
      },
      "ok": {
       "light": true,
       "dark": true
      }
     },
     {
      "names": [
       "border",
       "border-strong"
      ],
      "values": {
       "light": [
        "oklch(92.5% 0.004 260)",
        "oklch(86% 0.005 260)"
       ],
       "dark": [
        "oklch(36% 0.013 260)",
        "oklch(46% 0.012 260)"
       ]
      },
      "ok": {
       "light": true,
       "dark": true
      }
     },
     {
      "names": [
       "accent",
       "accent-hover",
       "accent-pressed"
      ],
      "values": {
       "light": [
        "oklch(22% 0.012 260)",
        "oklch(29% 0.014 260)",
        "oklch(42% 0.012 260)"
       ],
       "dark": [
        "oklch(98.6% 0.002 260)",
        "oklch(92.5% 0.004 260)",
        "oklch(86% 0.005 260)"
       ]
      },
      "ok": {
       "light": true,
       "dark": true
      }
     },
     {
      "names": [
       "key-solid",
       "key-solid-hover",
       "key-solid-pressed"
      ],
      "values": {
       "light": [
        "oklch(59.0% 0.211 1)",
        "oklch(51.0% 0.189 1)",
        "oklch(44.0% 0.165 1)"
       ],
       "dark": [
        "oklch(59.0% 0.211 1)",
        "oklch(51.0% 0.189 1)",
        "oklch(44.0% 0.165 1)"
       ]
      },
      "ok": {
       "light": true,
       "dark": true
      }
     },
     {
      "names": [
       "danger",
       "danger-hover",
       "danger-pressed"
      ],
      "values": {
       "light": [
        "oklch(56% 0.205 33)",
        "oklch(51% 0.2 33)",
        "oklch(46% 0.19 33)"
       ],
       "dark": [
        "oklch(70% 0.17 33)",
        "oklch(66% 0.17 33)",
        "oklch(62% 0.165 33)"
       ]
      },
      "ok": {
       "light": true,
       "dark": true
      }
     },
     {
      "names": [
       "surface-hover",
       "surface-pressed"
      ],
      "values": {
       "light": [
        "oklch(96% 0.003 260)",
        "oklch(92.5% 0.004 260)"
       ],
       "dark": [
        "oklch(33% 0.014 260)",
        "oklch(37% 0.014 260)"
       ]
      },
      "ok": {
       "light": true,
       "dark": true
      }
     },
     {
      "names": [
       "bg-side",
       "bg-side-hover"
      ],
      "values": {
       "light": [
        "oklch(96.6% 0.004 260)",
        "oklch(93.5% 0.005 260)"
       ],
       "dark": [
        "oklch(22% 0.012 260)",
        "oklch(24.5% 0.014 260)"
       ]
      },
      "ok": {
       "light": true,
       "dark": true
      }
     }
    ],
    "hue": [
     {
      "theme": "light",
      "gap": 32.0,
      "min": 30
     },
     {
      "theme": "dark",
      "gap": 32.0,
      "min": 30
     }
    ],
    "presetFixed": [
     {
      "preset": "consumer",
      "name": "소비자 화면",
      "token": "check-fill",
      "ok": true
     },
     {
      "preset": "consumer",
      "name": "소비자 화면",
      "token": "check-mark",
      "ok": true
     }
    ]
   },
   "focusCss": "/* 포커스 — 모든 조작 요소가 같은 윤곽선을 쓴다 */\n.ui-focusable:focus-visible,\n.ui-btn:focus-visible,\n.ui-input:focus-visible,\n.ui-select:focus-visible,\n.ui-check input:focus-visible + .ui-check__box,\n.ui-radio input:focus-visible + .ui-radio__dot,\n.ui-switch input:focus-visible + .ui-switch__track,\n.ui-tabs__tab:focus-visible,\n.ui-card--interactive:focus-visible,\n.ui-table__row--interactive:focus-visible,\n.ui-tag__remove:focus-visible,\n.ui-dialog__close:focus-visible,\n.ui-toast__close:focus-visible {\n  outline: 2px solid var(--focus-ring);\n  outline-offset: 2px;\n}",
   "reducedMotionCss": "/* 움직임 줄이기 — 미끄러짐·확대·흐림은 없애고 투명도·색 전환만 짧게 남긴다.\n   움직임 토큰(거리·배율·흐림)을 .ui-root 에서 덮어, 토큰으로 움직이는 부품은 따로 손대지 않아도 제자리에서 나타나고 사라진다.\n   토큰은 :root 에 층 밖으로 선언되어 있어 :root 에서는 덮지 못한다. 그래서 ui-root 를 단 요소(보통 body)에서 덮는다 */\n@media (prefers-reduced-motion: reduce) {\n  .ui-root {\n    --distance-micro: 0px; --distance-small: 0px; --distance-base: 0px; --distance-medium: 0px; --distance-large: 0px;\n    --scale-large: 1; --scale-medium: 1; --scale-small: 1; --scale-tiny: 1;\n    --blur-small: 0px; --blur-medium: 0px; --blur-large: 0px;\n  }\n  /* 전환은 duration-quick(150ms) 하나로 맞춘다. 움직임이 빠진 뒤라 남는 것은 투명도·색 변화다 */\n  .ui-root *, .ui-root *::before, .ui-root *::after { transition-duration: var(--duration-quick) !important; transition-delay: 0s !important; }\n  /* 키프레임 움직임은 바로 끝낸다. 불러오는 중 표시(ui-spinner)는 멈추면 「멈춘 화면」으로 읽혀 계속 돈다 */\n  .ui-root :not(.ui-spinner), .ui-root ::before, .ui-root ::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; }\n  .ui-skeleton::after { display: none; }\n  /* 토큰을 쓰지 않고 자리를 옮기는 전환: 미끄러지지 않고 바로 옮긴다 */\n  .ui-switch__track::after { transition-property: background-color; }\n  .ui-segmented[data-ready] > .ui-segmented__thumb { transition: none; }\n  .ui-slider__input:active::-webkit-slider-thumb { transform: none; }\n  .ui-slider__input:active::-moz-range-thumb { transform: none; }\n  /* 눌림 줄어듦도 없앤다. 토큰이 1이 되어 이미 줄지 않지만, 제품 CSS 가 배율을 숫자로 덮어도 줄지 않게 !important 로 둔다 */\n  .ui-btn:active, .ui-toggle-button:active, .ui-segmented__item:active, .ui-tag--filter:active { scale: 1 !important; }\n}",
   "layout": {
    "Container": {
     "summary": "본문 폭을 제한하고 가운데에 놓는 상자다. 좌우 여백은 「쪽 여백(`--page-gutter`)」과 「본문 최대 폭(`content-max`, 1200px)을 넘는 만큼의 절반」 중 큰 값이다. 그래서 안쪽 폭은 넓은 화면에서 1200px이고, 좁은 화면에서는 쪽 여백만 남는다.",
     "markup": [
      {
       "t": "code",
       "lang": "html",
       "text": "<main class=\"ui-container\">…</main>\n<article class=\"ui-container ui-container--prose\">…</article>\n<div class=\"ui-container ui-container--fluid\">…</div>"
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "기본: `content-max`(1200px)에서 멈춘다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "`ui-container--prose`: 본문 최대 폭이 `measure`(680px)다. 좌우 여백은 같은 식으로 더한다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "`ui-container--fluid`: 폭 제한이 없고 좌우 여백만 준다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "쪽 여백은 밀도 역할이다. 768px 이상에서 `regular`·`spacious` 32px, `compact` 24px이고, 768px 미만은 세 밀도 모두 16px이다. 이 상자는 쪽 여백을 다시 선언하지 않는다. `TopNav` 안쪽과 `AppShell` 본문도 같은 식을 쓰므로 상표와 쪽 제목이 같은 세로선에서 시작한다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "`ui-container--prose`는 본문 최대 폭을 읽는 폭(`measure`)으로, `ui-container--fluid`는 100%로 바꾼다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "이 여백을 `--page-gutter`로 내려 준다. 600px 미만에서 안의 표·카드 목록·한 면 요약 묶음·테두리 알림은 이 값만큼 음수 여백을 써서 화면 끝까지 붙는다(각 부품 README의 「좁은 폭」)."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "앱 틀 본문(`ui-app-shell__main`) 안에 둔 `ui-container`는 좌우 여백이 0이고 본문의 `--page-gutter`를 그대로 물려받는다. 본문이 이미 쪽 여백을 준다. 안쪽 상자가 여백을 한 번 더 얹으면 글은 32에서 시작하는데 끝까지 붙는 목록은 16까지만 나가 화면 끝에도 글 시작선에도 닿지 않는다. `ui-container--prose`는 이때 글 폭 `measure`에서 멈춘다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "읽는 글 상자 안의 이미지나 표는 글 폭보다 넓게 두지 않는다. 넓게 보여야 하면 그 부분만 기본 상자로 뺀다."
          }
         ]
        }
       ]
      }
     ]
    },
    "Grid": {
     "summary": "열 격자다. 고정 열, 자동 열, 칸 걸치기를 갖고 768px 미만에서는 한 열이 된다.",
     "markup": [
      {
       "t": "code",
       "lang": "html",
       "text": "<div class=\"ui-grid ui-grid--3 ui-grid--gap-24\">…</div>\n\n<div class=\"ui-grid ui-grid--12\">\n  <div class=\"ui-grid__span-8\">…</div>\n  <div class=\"ui-grid__span-4\">…</div>\n</div>\n\n<div class=\"ui-grid ui-grid--auto\" style=\"--_min: 200px\">…</div>\n\n<div class=\"ui-grid ui-grid--12 ui-grid--gap-section ui-grid--top ui-grid--align-heads\">\n  <section class=\"ui-grid__span-7 ui-section\"><div class=\"ui-section__header\">…</div><div class=\"ui-table-wrap\">…</div></section>\n  <section class=\"ui-grid__span-5 ui-section\"><div class=\"ui-section__header\">…</div><ul class=\"ui-list ui-list--card\">…</ul></section>\n</div>"
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "고정 열: `ui-grid--2|3|4|6|12`. 768px 미만에서는 전부 한 열이다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "자동 열: `ui-grid--auto`. 칸의 최소 너비는 `--_min`(기본 240px)이고, 남는 폭은 칸이 나눠 가진다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "칸 걸치기: `ui-grid__span-2|3|4|5|6|7|8|9|10|12`, 한 줄을 다 쓰는 `ui-grid__full`. 12칸을 나누는 짝(2+10, 3+9, 4+8, 5+7, 6+6)이 모두 있다. 한 열로 접히면 풀린다. 없는 이름(예: `span-11`)은 오류 없이 한 칸짜리가 되니 이 목록에서만 고른다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "간격: 없으면 절 안 덩어리 사이(`gap-block`, `regular` 16 · `compact` 12 · `spacious` 24)다. 큰 열 사이는 `ui-grid--gap-section`(`regular` 32)이다. 숫자 변형 `ui-grid--gap-8|12|16|24|32`는 밀도가 바뀌어도 그대로다. 맞춤은 `ui-grid--top`."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "나란한 절의 본문 윗선: `ui-grid--align-heads`. 같은 줄에 놓인 절(`ui-section`, 자식은 머리와 본문 둘)이 머리 행과 본문 행을 함께 쓴다(subgrid). 한쪽 머리에만 단추나 두 줄 설명이 있어도 두 절의 목록·표 상자가 같은 높이에서 시작한다. 본문 상자는 제 내용 높이에서 끝난다(본문 행 높이는 긴 쪽이 정하지만 짧은 쪽 상자가 그만큼 늘어나지 않는다). 절을 칸 걸치기 클래스와 함께 격자 바로 아래에 둔다(감싸는 `div`를 두지 않는다). 768px 미만에서 한 열로 접히면 걸리지 않는다. 쪽 검사 「나란한 절 윗선」이 윗선 어긋남과, 본문 상자가 내용보다 8px 넘게 길어 아래가 비는 것을 경고한다."
          }
         ]
        }
       ]
      }
     ]
    }
   },
   "page": {
    "쪽 틀과 겉 틀": [
     {
      "t": "p",
      "text": "`data-frame`은 본문 배치만 뜻한다. 값은 셋이고, 없으면 `content`다. 선택자는 언제나 `.ui-page[data-frame=\"…\"]`처럼 클래스와 함께 쓴다(`DateRangeInput`의 `data-layout`과 섞이지 않게 이름도 다르다)."
     },
     {
      "t": "table",
      "head": [
       "`data-frame`",
       "배치",
       "쓰는 쪽"
      ],
      "rows": [
       [
        "`content`(기본)",
        "한 열. 표·격자·카드 줄이 쪽 끝선까지 간다",
        "목록·설정·상점·예약, 격자뿐인 목록 쪽"
       ],
       [
        "`read`",
        "글 본문(`measure` 680)과 옆 칸(`side-width` 240)을 한 묶음으로 시작선에 붙인다. 옆 칸은 본문 오른쪽 끝에서 `gap-aside` 떨어진다",
        "문서 글 쪽, 블로그 글, 커뮤니티 글"
       ],
       [
        "`bands`",
        "화면 폭 띠(`ui-band`)를 쌓는다. 쪽 틀은 여백과 간격을 두지 않는다",
        "랜딩"
       ]
      ]
     },
     {
      "t": "p",
      "text": "겉 틀은 `data-frame`이 아니라 어떤 부품을 쓰느냐로 정한다. `AppShell`(사이드 240 + 위 막대 56), `TopNav --full` + `ui-page-shell`(왼쪽 탐색 240), `TopNav` 셋이다. 그래서 「앱 틀 안의 읽는 쪽」도 적을 수 있다."
     },
     {
      "t": "ul",
      "items": [
       {
        "blocks": [
         {
          "t": "p",
          "text": "**여백.** `ui-page`는 위 `page-pad-top`, 아래 `page-pad-bottom`, 좌우 `max(page-gutter, (100% − content-max) ÷ 2)`를 준다. 좌우 식은 `Container`·`TopNav` 안쪽·`AppShell` 본문과 같다. 1440px `TopNav` 사이트에서 상표와 쪽 제목이 x=120에서 만난다."
         }
        ]
       },
       {
        "blocks": [
         {
          "t": "p",
          "text": "**앱 틀 안.** `.ui-app-shell__main > .ui-page`는 여백이 0이다. 앱 틀 본문이 같은 식으로 여백을 이미 준다. 쪽 틀은 배치(`gap-section`, `read` 격자)만 준다."
         }
        ]
       },
       {
        "blocks": [
         {
          "t": "p",
          "text": "**큰 덩어리 사이.** 쪽 머리 ↔ 첫 덩어리, 절 ↔ 절은 `gap-section`이다. 쪽 머리는 아래 여백을 갖지 않는다. `ui-page__body`도 자식 사이를 `gap-section`으로 둔다."
         }
        ]
       },
       {
        "blocks": [
         {
          "t": "p",
          "text": "**폭.** `.ui-page[data-width=\"full\"]`은 그 쪽만 본문 폭을 `content-max` + 옆 칸 둘(1200 + 240 × 2 = 1680)까지 넓힌다. 열이 7개 이상인 업무 목록 쪽에 단다. 상한이 없으면 2560 화면에서 표가 2,300px로 늘고 남는 폭을 갖는 열 하나에 1,500px이 빈다. 상한보다 넓은 화면에서는 좌우 여백이 같게 가운데에 선다. 겉 틀의 막대도 함께 넓어진다. 앱 틀 안에서는 본문과 상단 막대의 좌우 여백이 모두 `page-gutter` 하나가 되고, `TopNav` 사이트에서는 쪽 틀과 같은 부모 아래의 `TopNav` 안쪽 여백이 `page-gutter`가 된다. 그래서 1920px에서도 막대 제목·상표와 쪽 제목이 같은 x에서 시작한다. 사이트 전체가 읽는 사이트면 `<html data-width=\"read\">`를 단다(`content-max`가 `read-max`가 된다)."
         }
        ]
       },
       {
        "blocks": [
         {
          "t": "p",
          "text": "**채우는 읽는 쪽.** `.ui-page[data-frame=\"read\"][data-width=\"fill\"]`은 본문 칸이 `measure`에서 멈추지 않고 남는 폭을 받는다. 옆 칸이 있으면 쪽 안쪽 폭 상한이 `content-max` + `gap-aside` + 옆 칸(1200 + 48 + 240 = 1488)이라, 넓은 화면에서 본문 칸 자체가 `content-max`(1200)까지 넓어지고 목차는 그 오른쪽에 선다. 2560px 문서 사이트에서 본문 656~1856, 목차 1904~2144다(전에는 본문이 912에서 멈췄다). 목차는 쪽 안쪽 폭 오른쪽 끝에 붙어 넓은 화면에서도 좌우 여백이 같다. 앱 틀 안에서는 앱 틀 본문 폭(`--_content`)을 같은 상한으로 넓히고, TopNav 사이트에서는 같은 부모 아래 막대(`ui-top-nav__inner`)도 같은 상한을 써서 상표와 쪽 제목이 한 세로선에서 시작한다(1920px에서 둘 다 216). 표·코드·견본이 많은 문서 사이트(system)에 단다. 문단(`ui-text--prose`·쪽 머리 설명·`ui-prose`)은 여전히 `measure`에서 멈춘다."
         }
        ]
       },
       {
        "blocks": [
         {
          "t": "p",
          "text": "**밀도.** 쪽 여백(`page-pad-*`·`page-gutter`)은 `<html>`과 `.ui-page`의 `data-density`만 따른다. 쪽 안의 상자에 단 `data-density`(섬)는 쪽 여백을 바꾸지 않는다."
         }
        ]
       },
       {
        "blocks": [
         {
          "t": "p",
          "text": "**폼 폭.** `FormLayout`은 쪽 틀 안이든 밖이든 놓인 칸의 폭을 그대로 쓴다. 글 끝선(`measure`)에서 왼쪽에 붙어 멈추면 넓은 화면에서 폼 오른쪽만 빈다(아래 「한쪽 빈 상자」). 칸 하나하나의 폭은 필드가 정한다(`ui-field--short` 120 · `ui-field--medium` 240). 폼을 좁게 두려면 읽는 쪽(`read`)의 옆 칸에 도움말·요약을 두거나, 쪽 전체를 가운데 한 열(`data-width=\"narrow\"`)로 둔다."
         }
        ]
       },
       {
        "blocks": [
         {
          "t": "p",
          "text": "**가운데 한 열.** `.ui-page[data-width=\"narrow\"]`는 쪽 머리와 본문을 글 폭(`measure` 680) 한 열에 담고 쪽 안쪽 폭 가운데에 둔다. 한 열 폼·가입 흐름처럼 좁은 내용만 있는 쪽에 단다(커뮤니티 글쓰기, 랜딩 가입, `TemplateForm`). 칸을 억지로 채우지 않고 좌우 여백을 같게 해 1200·1440·2560px에서 균형이 같다. 쪽 제목은 상단 막대 상표와 다른 x에서 시작한다. 쪽 검사 「상표와 쪽 제목」은 이 쪽에서 상표 x 대신 한 열의 좌우 여백이 같은지(1px 안) 잰다. 옆 칸이 있는 읽는 쪽에는 달지 않는다. 쪽 폭이 `measure`보다 좁으면 한 열이 쪽 폭을 다 쓴다."
         }
        ]
       },
       {
        "blocks": [
         {
          "t": "p",
          "text": "**가로 flex 안.** 쪽 틀은 `inline-size` 컨테이너라 안 내용으로 폭을 정하지 못한다. 그래서 `flex: 1 1 auto`로 남는 폭을 받는다. 제품이 짠 가로 flex 줄(사이드바 + 쪽)에 `ui-page`를 놓아도 0 폭이 되지 않는다. 세로 flex 줄 안에서는 쪽 틀이 남는 높이를 받는다."
         }
        ]
       },
       {
        "blocks": [
         {
          "t": "p",
          "text": "**바닥글.** 쪽 틀(`ui-page`·`ui-page-shell`)을 `body`에 바로 둔 사이트는 `body`가 화면 높이(`min-height: 100dvh`)의 세로 flex 줄이 된다(`page.css`의 `body.ui-root:has(> .ui-page, > .ui-page-shell)`). 쪽 틀이 남는 높이를 받아, 빈 상태·오류처럼 내용이 짧은 쪽에서도 바닥글이 화면 아래에 붙는다. 제품 CSS가 `body`를 다시 세로 flex로 짤 필요가 없다. 쪽 검사 「바닥글 위치」가 쪽이 창보다 짧은데 바닥글 아래가 100px 넘게 비면 경고한다."
         }
        ]
       },
       {
        "blocks": [
         {
          "t": "p",
          "text": "**상태 화면.** 빈 상태·오류 화면도 쪽 머리(쪽 제목·설명·주 동작)는 정상 화면과 같게 두고, 목록·본문 자리에만 `EmptyState`를 넣는다(`patterns.md` 「빈·불러오는 중·오류 세 상태 고르기」). 쪽 제목을 「아직 글이 없습니다」 같은 상태 문장으로 바꾸거나 쪽 머리를 지우지 않는다. 쪽 검사 「제목 되풀이」가 잰다."
         }
        ]
       }
      ]
     }
    ],
    "읽는 쪽(`read`)": [
     {
      "t": "table",
      "head": [
       "",
       "2560px `AppShell`(`fill`)",
       "1440px `AppShell`(`fill`)",
       "1280px `AppShell`(`fill`)",
       "1200px `AppShell`(`fill`)",
       "1440px `TopNav`"
      ],
      "rows": [
       [
        "쪽 제목 x",
        "656",
        "272",
        "272",
        "272",
        "120"
       ],
       [
        "본문",
        "656~1856(1200)",
        "272~1120(848)",
        "272~960(688)",
        "272~1168(896)",
        "120~800"
       ],
       [
        "옆 칸",
        "1904~2144",
        "1168~1408",
        "1008~1248",
        "접혀 본문 위 한 줄",
        "848~1088"
       ]
      ]
     },
     {
      "t": "p",
      "text": "`AppShell` 두 칸은 `ui-page-shell`의 문서 사이트(system)와 같은 자리로, `data-width=\"fill\"`을 단 읽는 쪽이다. `fill`이 없으면 1440px `AppShell`에서 본문 272~952(680), 옆 칸 1000~1240이고 옆 칸 오른쪽 168px이 빈다. 쪽 안쪽 폭이 읽는 묶음(본문 680 + `gap-aside` 48 + 옆 칸 240 = 968)보다 넓은 곳(`AppShell`, `ui-page-shell`)에서는 `fill`을 단다. `TopNav` 사이트는 `<html data-width=\"read\">`로 쪽 안쪽 폭을 묶음 폭에 맞춘다."
     },
     {
      "t": "p",
      "text": "옆 칸이 없는 읽는 쪽은 빈 옆 칸 자리를 남기지 않는다. 본문 칸이 쪽 안쪽 폭을 다 받고, 문단(`ui-text--prose`·쪽 머리 설명·`ui-prose`)은 여전히 `measure`에서 멈춘다. 카드·폼·단계 표시는 쪽 끝선까지 간다."
     },
     {
      "t": "ul",
      "items": [
       {
        "blocks": [
         {
          "t": "p",
          "text": "쪽 안쪽 폭이 896px(본문 최소 608 + `gap-aside` 48 + 옆 칸 240) 이상이면 옆 칸을 둔다. 본문은 608~680 사이에서 남는 폭을 갖는다."
         }
        ]
       },
       {
        "blocks": [
         {
          "t": "p",
          "text": "채우는 읽는 쪽(`fill`)은 경계가 968px(본문 `measure` 680 + 48 + 240)이다. 본문 칸에 미리보기·표·예시 틀이 놓이므로 본문 칸이 글 폭보다 좁아지기 전에 목차를 접는다. 1200px 화면의 `AppShell`·`ui-page-shell`은 안쪽 896이라 목차가 접히고 본문이 896이다. 전에는 목차가 옆에 남고 본문이 608이어서, 화면 견본이 600px 미만 규칙으로 쌓여 보였다."
         }
        ]
       },
       {
        "blocks": [
         {
          "t": "p",
          "text": "본문 요소는 옆 칸에 들어가지 않는다. 예시 틀 「넓게」(`ui-example[data-width=\"full\"]`)를 고르면 그동안 옆 칸을 좁은 폭처럼 접어 쪽 머리 아래 한 줄로 올린다. 칸 나눔은 그대로라 본문 칸 폭이 바뀌지 않고, 고른 예시만 비워진 옆 칸 자리까지 편다(`Example`). 본문 칸을 넓히면 자동 열 격자의 열 수가 늘어 다른 예시가 좁아진다. 쪽 틀은 옆 칸이 옆에 설 때(쪽 안쪽 896px 이상, `fill`은 968px 이상) 본문 자식에 `--_full-extra`(gap-aside + 옆 칸)와 `--_full-ok: 1`을 준다. 전에는 넓은 예시가 목차 칸까지 펴졌고, 붙어 따라오는 목차가 스크롤하면 그 위에 겹쳤다. 캡처 관문 「옆 칸 겹침」이 잰다."
         }
        ]
       },
       {
        "blocks": [
         {
          "t": "p",
          "text": "896px(`fill`은 968px)보다 좁으면 옆 칸이 쪽 머리 바로 아래, 본문 위로 온다. 옆 칸 안의 `TableOfContents`는 접힌 한 줄이 된다. 목차가 아닌 옆 칸(글쓴이 소개·태그·관련 글)은 `ui-page__aside--end`를 달아 본문 뒤로 보낸다. 다 읽은 뒤 이어 갈 곳이라 본문 앞에 두면 글이 화면 아래로 밀린다. 접힘은 `ui-page` 컨테이너 쿼리(와 「넓게」 예시)가 정하고, 목차 스크립트는 쪽 틀이나 옆 칸의 폭이 바뀔 때 그 결과(옆 칸의 `--_folded`)를 읽는다."
         }
        ]
       },
       {
        "blocks": [
         {
          "t": "p",
          "text": "옆 칸은 쪽 머리와 본문 두 줄을 함께 차지한다. 목차가 쪽 머리 높이에서 시작해 본문 끝까지 따라온다. 목차가 쪽 머리와 본문을 합친 것보다 길면 남는 높이는 본문 줄이 받는다. 쪽 머리와 본문 사이는 그대로 `gap-section`이다."
         }
        ]
       },
       {
        "blocks": [
         {
          "t": "p",
          "text": "본문은 `ui-page__body` 하나에 담는다. 절을 쪽 틀에 바로 넣으면 첫 절이 본문 줄이 되어, 목차가 길 때 첫 절과 둘째 절 사이가 벌어진다. 앱 틀 안에서는 목차가 본문 위 여백(`page-pad-top`) 높이에 멈추고, 목차의 스크롤 상자는 앱 틀 본문이다."
         }
        ]
       },
       {
        "blocks": [
         {
          "t": "p",
          "text": "묶음을 가운데에 놓지 않는다. 옆 칸이 없는 쪽도 본문 x가 같다."
         }
        ]
       },
       {
        "blocks": [
         {
          "t": "p",
          "text": "끝선은 하나다. 글·표·코드 상자·그림이 모두 본문 오른쪽 끝에서 멈춘다. 옆 칸으로 튀어나오는 덩어리는 없다. `fill` 쪽은 끝선이 둘이다: 문단은 `measure`에서, 표·코드 상자·그림은 본문 칸 끝에서 멈춘다."
         }
        ]
       },
       {
        "blocks": [
         {
          "t": "p",
          "text": "`read` 안에서는 글자 역할 셋을 다시 선언한다(`tokens.css`). 쪽 머리 설명(`copy-lead`)이 본문(`copy-prose`) 크기가 되고, `regular`의 표 칸(`copy-cell`)은 `body` 14/22, 절 제목(`heading-section`)은 읽는 글 h2(`heading-prose-2`)가 된다."
         }
        ]
       }
      ]
     }
    ],
    "Band": [
     {
      "t": "ul",
      "items": [
       {
        "blocks": [
         {
          "t": "p",
          "text": "`ui-band`는 화면 폭 전체를 쓰는 가로 구역이다. 안쪽 위아래 여백은 `band-pad`(`compact` 48 · `regular` 64 · `spacious` 96, 768px 미만 32·48·64)다. 좌우는 쪽 틀과 같은 식이라 띠 안의 내용이 `content-max` 안에 놓인다."
         }
        ]
       },
       {
        "blocks": [
         {
          "t": "p",
          "text": "띠 제목 묶음은 `ui-page-header`를 쓴다. 제목이 `heading-page`(`spacious` 36)라 띠 소개 문단(`copy-lead`, `spacious` 17)과 2배 넘게 차이 난다. 띠 제목 묶음 ↔ 띠 내용은 `gap-section`이다."
         }
        ]
       },
       {
        "blocks": [
         {
          "t": "p",
          "text": "**바탕이 같은 띠가 이어지면 둘째 띠의 위 여백을 접는다.** 내용 사이가 `band-pad` 한 번이다. 바탕이 바뀌는 띠(`ui-band--subtle`, 바탕 `bg-subtle`)에서만 위아래 여백을 모두 둔다."
         }
        ]
       },
       {
        "blocks": [
         {
          "t": "p",
          "text": "바탕이 바뀌는 띠(`ui-band--subtle`)는 위아래 선(`border`)을 긋는다. 밝음에서 `bg`와 `bg-subtle`의 차이가 옅어서다. 이어진 회색 띠 사이에는 선을 한 번만 긋는다."
         }
        ]
       },
       {
        "blocks": [
         {
          "t": "p",
          "text": "`ui-band--plain-narrow`를 `ui-band--subtle`에 함께 달면 600px 미만에서 띠 바탕이 `bg`, 선이 `border-subtle`이 된다. 띠 안의 움푹한 판(`surface-sunken`)이 좁은 폭에서 화면 끝까지 붙는 띠에 단다. 달지 않으면 회색 띠 위에 회색 판이 두 겹으로 겹친다."
         }
        ]
       },
       {
        "blocks": [
         {
          "t": "p",
          "text": "띠 제목은 왼쪽 정렬이 기본이다. 가운데 정렬은 히어로나 마지막 가입 띠 하나에만 쓴다."
         }
        ]
       }
      ]
     }
    ]
   },
   "sites": [
    {
     "folder": "system",
     "name": "Armatura 디자인 시스템",
     "field": "디자인 시스템",
     "density": "regular",
     "pages": [
      {
       "file": "changelog.html",
       "title": "변경 기록",
       "density": "regular",
       "width": "",
       "frame": "read",
       "full": false,
       "fill": true,
       "narrow": false,
       "shell": "page-shell",
       "aside": false
      },
      {
       "file": "component.html",
       "title": "컴포넌트",
       "density": "regular",
       "width": "",
       "frame": "read",
       "full": false,
       "fill": true,
       "narrow": false,
       "shell": "page-shell",
       "aside": false
      },
      {
       "file": "components.html",
       "title": "컴포넌트",
       "density": "regular",
       "width": "",
       "frame": "content",
       "full": false,
       "fill": false,
       "narrow": false,
       "shell": "page-shell",
       "aside": false
      },
      {
       "file": "content.html",
       "title": "문구",
       "density": "regular",
       "width": "",
       "frame": "read",
       "full": false,
       "fill": true,
       "narrow": false,
       "shell": "page-shell",
       "aside": false
      },
      {
       "file": "contributing.html",
       "title": "기여",
       "density": "regular",
       "width": "",
       "frame": "read",
       "full": false,
       "fill": true,
       "narrow": false,
       "shell": "page-shell",
       "aside": false
      },
      {
       "file": "foundations-accessibility.html",
       "title": "접근성",
       "density": "regular",
       "width": "",
       "frame": "read",
       "full": false,
       "fill": true,
       "narrow": false,
       "shell": "page-shell",
       "aside": false
      },
      {
       "file": "foundations-color.html",
       "title": "색",
       "density": "regular",
       "width": "",
       "frame": "read",
       "full": false,
       "fill": true,
       "narrow": false,
       "shell": "page-shell",
       "aside": false
      },
      {
       "file": "foundations-icons.html",
       "title": "아이콘",
       "density": "regular",
       "width": "",
       "frame": "read",
       "full": false,
       "fill": true,
       "narrow": false,
       "shell": "page-shell",
       "aside": false
      },
      {
       "file": "foundations-layout.html",
       "title": "레이아웃",
       "density": "regular",
       "width": "",
       "frame": "read",
       "full": false,
       "fill": true,
       "narrow": false,
       "shell": "page-shell",
       "aside": false
      },
      {
       "file": "foundations-motion.html",
       "title": "움직임",
       "density": "regular",
       "width": "",
       "frame": "read",
       "full": false,
       "fill": true,
       "narrow": false,
       "shell": "page-shell",
       "aside": false
      },
      {
       "file": "foundations-radius.html",
       "title": "모서리",
       "density": "regular",
       "width": "",
       "frame": "read",
       "full": false,
       "fill": true,
       "narrow": false,
       "shell": "page-shell",
       "aside": false
      },
      {
       "file": "foundations-shadow.html",
       "title": "그림자",
       "density": "regular",
       "width": "",
       "frame": "read",
       "full": false,
       "fill": true,
       "narrow": false,
       "shell": "page-shell",
       "aside": false
      },
      {
       "file": "foundations-space.html",
       "title": "간격과 밀도",
       "density": "regular",
       "width": "",
       "frame": "read",
       "full": false,
       "fill": true,
       "narrow": false,
       "shell": "page-shell",
       "aside": false
      },
      {
       "file": "foundations-type.html",
       "title": "글자",
       "density": "regular",
       "width": "",
       "frame": "read",
       "full": false,
       "fill": true,
       "narrow": false,
       "shell": "page-shell",
       "aside": false
      },
      {
       "file": "getting-started.html",
       "title": "시작하기",
       "density": "regular",
       "width": "",
       "frame": "read",
       "full": false,
       "fill": true,
       "narrow": false,
       "shell": "page-shell",
       "aside": false
      },
      {
       "file": "index.html",
       "title": "개요",
       "density": "regular",
       "width": "",
       "frame": "read",
       "full": false,
       "fill": true,
       "narrow": false,
       "shell": "page-shell",
       "aside": false
      },
      {
       "file": "patterns.html",
       "title": "패턴",
       "density": "regular",
       "width": "",
       "frame": "read",
       "full": false,
       "fill": true,
       "narrow": false,
       "shell": "page-shell",
       "aside": false
      },
      {
       "file": "playground.html",
       "title": "놀이터",
       "density": "regular",
       "width": "",
       "frame": "content",
       "full": true,
       "fill": false,
       "narrow": false,
       "shell": "page-shell",
       "aside": false
      },
      {
       "file": "principles.html",
       "title": "원칙",
       "density": "regular",
       "width": "",
       "frame": "read",
       "full": false,
       "fill": true,
       "narrow": false,
       "shell": "page-shell",
       "aside": false
      },
      {
       "file": "samples.html",
       "title": "샘플 사이트",
       "density": "regular",
       "width": "",
       "frame": "content",
       "full": false,
       "fill": false,
       "narrow": false,
       "shell": "page-shell",
       "aside": false
      },
      {
       "file": "templates.html",
       "title": "템플릿",
       "density": "regular",
       "width": "",
       "frame": "content",
       "full": false,
       "fill": false,
       "narrow": false,
       "shell": "page-shell",
       "aside": false
      },
      {
       "file": "theme-preview.html",
       "title": "테마 견본 화면",
       "density": "regular",
       "width": "",
       "frame": "content",
       "full": false,
       "fill": false,
       "narrow": false,
       "shell": "TopNav",
       "aside": false
      },
      {
       "file": "themes.html",
       "title": "테마",
       "density": "regular",
       "width": "",
       "frame": "content",
       "full": false,
       "fill": false,
       "narrow": false,
       "shell": "page-shell",
       "aside": false
      },
      {
       "file": "tokens.html",
       "title": "토큰",
       "density": "regular",
       "width": "",
       "frame": "content",
       "full": false,
       "fill": false,
       "narrow": false,
       "shell": "page-shell",
       "aside": false
      }
     ]
    },
    {
     "folder": "commerce",
     "name": "소담 공방 주문 관리",
     "field": "업무 관리",
     "density": "compact",
     "pages": [
      {
       "file": "index.html",
       "title": "오늘 현황",
       "density": "compact",
       "width": "",
       "frame": "content",
       "full": false,
       "fill": false,
       "narrow": false,
       "shell": "AppShell",
       "aside": false
      },
      {
       "file": "orders.html",
       "title": "주문",
       "density": "compact",
       "width": "",
       "frame": "content",
       "full": true,
       "fill": false,
       "narrow": false,
       "shell": "AppShell",
       "aside": false
      },
      {
       "file": "products.html",
       "title": "상품",
       "density": "compact",
       "width": "",
       "frame": "content",
       "full": false,
       "fill": false,
       "narrow": false,
       "shell": "AppShell",
       "aside": false
      },
      {
       "file": "settings.html",
       "title": "설정",
       "density": "compact",
       "width": "",
       "frame": "read",
       "full": false,
       "fill": false,
       "narrow": true,
       "shell": "AppShell",
       "aside": false
      }
     ]
    },
    {
     "folder": "blog",
     "name": "느린 기록",
     "field": "블로그",
     "density": "spacious",
     "pages": [
      {
       "file": "about.html",
       "title": "소개",
       "density": "spacious",
       "width": "read",
       "frame": "read",
       "full": false,
       "fill": false,
       "narrow": false,
       "shell": "TopNav",
       "aside": true
      },
      {
       "file": "archive.html",
       "title": "보관함",
       "density": "spacious",
       "width": "read",
       "frame": "read",
       "full": false,
       "fill": false,
       "narrow": false,
       "shell": "TopNav",
       "aside": true
      },
      {
       "file": "index.html",
       "title": "글",
       "density": "spacious",
       "width": "read",
       "frame": "read",
       "full": false,
       "fill": false,
       "narrow": false,
       "shell": "TopNav",
       "aside": true
      },
      {
       "file": "post.html",
       "title": "글",
       "density": "spacious",
       "width": "read",
       "frame": "read",
       "full": false,
       "fill": false,
       "narrow": false,
       "shell": "TopNav",
       "aside": true
      }
     ]
    },
    {
     "folder": "landing",
     "name": "모아",
     "field": "랜딩 페이지",
     "density": "spacious",
     "pages": [
      {
       "file": "index.html",
       "title": "모아",
       "density": "spacious",
       "width": "",
       "frame": "bands",
       "full": false,
       "fill": false,
       "narrow": false,
       "shell": "TopNav",
       "aside": false
      },
      {
       "file": "signup.html",
       "title": "가입",
       "density": "spacious",
       "width": "read",
       "frame": "read",
       "full": false,
       "fill": false,
       "narrow": true,
       "shell": "TopNav",
       "aside": false
      }
     ]
    },
    {
     "folder": "docs",
     "name": "잇다 문서",
     "field": "개발 문서",
     "density": "regular",
     "pages": [
      {
       "file": "api.html",
       "title": "API 참조",
       "density": "regular",
       "width": "",
       "frame": "read",
       "full": false,
       "fill": true,
       "narrow": false,
       "shell": "page-shell",
       "aside": true
      },
      {
       "file": "changelog.html",
       "title": "변경 기록",
       "density": "regular",
       "width": "",
       "frame": "read",
       "full": false,
       "fill": true,
       "narrow": false,
       "shell": "page-shell",
       "aside": true
      },
      {
       "file": "guide.html",
       "title": "반복 알림과 시간대",
       "density": "regular",
       "width": "",
       "frame": "read",
       "full": false,
       "fill": true,
       "narrow": false,
       "shell": "page-shell",
       "aside": true
      },
      {
       "file": "index.html",
       "title": "설치와 첫 알림",
       "density": "regular",
       "width": "",
       "frame": "read",
       "full": false,
       "fill": true,
       "narrow": false,
       "shell": "page-shell",
       "aside": true
      }
     ]
    },
    {
     "folder": "workspace",
     "name": "한마당",
     "field": "협업 도구",
     "density": "compact",
     "pages": [
      {
       "file": "calendar.html",
       "title": "일정",
       "density": "compact",
       "width": "",
       "frame": "content",
       "full": false,
       "fill": false,
       "narrow": false,
       "shell": "AppShell",
       "aside": false
      },
      {
       "file": "index.html",
       "title": "내 할 일",
       "density": "compact",
       "width": "",
       "frame": "content",
       "full": false,
       "fill": false,
       "narrow": false,
       "shell": "AppShell",
       "aside": false
      },
      {
       "file": "issues.html",
       "title": "이슈",
       "density": "compact",
       "width": "",
       "frame": "content",
       "full": true,
       "fill": false,
       "narrow": false,
       "shell": "AppShell",
       "aside": false
      },
      {
       "file": "team.html",
       "title": "팀원",
       "density": "compact",
       "width": "",
       "frame": "content",
       "full": false,
       "fill": false,
       "narrow": false,
       "shell": "AppShell",
       "aside": false
      }
     ]
    },
    {
     "folder": "store",
     "name": "소담 공방 상점",
     "field": "쇼핑몰",
     "density": "regular",
     "pages": [
      {
       "file": "cart.html",
       "title": "장바구니",
       "density": "regular",
       "width": "",
       "frame": "content",
       "full": false,
       "fill": false,
       "narrow": false,
       "shell": "TopNav",
       "aside": false
      },
      {
       "file": "checkout.html",
       "title": "주문하기",
       "density": "regular",
       "width": "",
       "frame": "content",
       "full": false,
       "fill": false,
       "narrow": false,
       "shell": "TopNav",
       "aside": false
      },
      {
       "file": "index.html",
       "title": "상품",
       "density": "regular",
       "width": "",
       "frame": "content",
       "full": false,
       "fill": false,
       "narrow": false,
       "shell": "TopNav",
       "aside": false
      },
      {
       "file": "product.html",
       "title": "상품 상세",
       "density": "regular",
       "width": "",
       "frame": "content",
       "full": false,
       "fill": false,
       "narrow": false,
       "shell": "TopNav",
       "aside": false
      }
     ]
    },
    {
     "folder": "community",
     "name": "마실",
     "field": "커뮤니티",
     "density": "regular",
     "pages": [
      {
       "file": "index.html",
       "title": "게시판",
       "density": "regular",
       "width": "",
       "frame": "content",
       "full": false,
       "fill": false,
       "narrow": false,
       "shell": "TopNav",
       "aside": false
      },
      {
       "file": "profile.html",
       "title": "프로필",
       "density": "regular",
       "width": "",
       "frame": "content",
       "full": false,
       "fill": false,
       "narrow": false,
       "shell": "TopNav",
       "aside": false
      },
      {
       "file": "thread.html",
       "title": "글",
       "density": "regular",
       "width": "",
       "frame": "content",
       "full": false,
       "fill": false,
       "narrow": false,
       "shell": "TopNav",
       "aside": false
      },
      {
       "file": "write.html",
       "title": "글쓰기",
       "density": "regular",
       "width": "",
       "frame": "read",
       "full": false,
       "fill": false,
       "narrow": true,
       "shell": "TopNav",
       "aside": false
      }
     ]
    },
    {
     "folder": "booking",
     "name": "자리",
     "field": "예약",
     "density": "regular",
     "pages": [
      {
       "file": "detail.html",
       "title": "수업 상세",
       "density": "regular",
       "width": "",
       "frame": "content",
       "full": false,
       "fill": false,
       "narrow": false,
       "shell": "TopNav",
       "aside": false
      },
      {
       "file": "index.html",
       "title": "공방 수업과 작업실 찾기",
       "density": "regular",
       "width": "",
       "frame": "content",
       "full": false,
       "fill": false,
       "narrow": false,
       "shell": "TopNav",
       "aside": false
      },
      {
       "file": "mine.html",
       "title": "내 예약",
       "density": "regular",
       "width": "",
       "frame": "content",
       "full": false,
       "fill": false,
       "narrow": false,
       "shell": "TopNav",
       "aside": false
      },
      {
       "file": "reserve.html",
       "title": "예약하기",
       "density": "regular",
       "width": "",
       "frame": "content",
       "full": false,
       "fill": false,
       "narrow": false,
       "shell": "TopNav",
       "aside": false
      }
     ]
    },
    {
     "folder": "finance",
     "name": "살림",
     "field": "가계부",
     "density": "regular",
     "pages": [
      {
       "file": "budget.html",
       "title": "예산",
       "density": "regular",
       "width": "",
       "frame": "content",
       "full": false,
       "fill": false,
       "narrow": false,
       "shell": "AppShell",
       "aside": false
      },
      {
       "file": "index.html",
       "title": "이번 달",
       "density": "regular",
       "width": "",
       "frame": "content",
       "full": false,
       "fill": false,
       "narrow": false,
       "shell": "AppShell",
       "aside": false
      },
      {
       "file": "report.html",
       "title": "연간 보고",
       "density": "regular",
       "width": "",
       "frame": "content",
       "full": false,
       "fill": false,
       "narrow": false,
       "shell": "AppShell",
       "aside": false
      },
      {
       "file": "transactions.html",
       "title": "거래 내역",
       "density": "regular",
       "width": "",
       "frame": "content",
       "full": false,
       "fill": false,
       "narrow": false,
       "shell": "AppShell",
       "aside": false
      }
     ]
    }
   ],
   "checks": {
    "build": [
     {
      "num": 1,
      "text": "한 묶음(기본 · 미디어 셋, 상자 범위 · 쪽 범위) 안의 세 단계가 같은 변수 집합을 선언한다"
     },
     {
      "num": 2,
      "text": "블록 순서: 기본 단계가 먼저, data-width 규칙은 밀도 블록 뒤"
     },
     {
      "num": 3,
      "text": "참조하는 토큰·글자 스타일·역할이 있고, space 역할 값이 spacing 눈금 안이다."
     },
     {
      "num": 4,
      "text": "모든 단계·폭에서 gap-section = 2 × gap-block"
     },
     {
      "num": 5,
      "text": "제목 순서. 틀이 없는 쪽과 틀마다, 넓은 폭과 좁은 폭에서 본다"
     },
     {
      "num": 6,
      "text": "뜨는 면 목록 = 00-base.css 의 모달 층 · 떠 있는 층 목록 ∪ floating.outsideBase."
     },
     {
      "num": 7,
      "text": "읽는 쪽 틀(read) 안에서 copy-lead ≥ copy-prose. tokens.css 에 낸 틀 블록을 따라간다"
     }
    ],
    "spacing": [
     {
      "name": "밀도 속성",
      "text": "사이트의 `<html>`에 `data-density`가 없거나 값이 `compact`·`regular`·`spacious` 밖이다",
      "product": "사이트의 `<html>`에 `data-density`가 없거나 값이 `compact`·`regular`·`spacious` 밖이다",
      "fail": false
     },
     {
      "name": "원시 간격",
      "text": "`gap`·`padding`·`margin`에 px 숫자가 있다. 0, ±1px(선 겹침), 44·48·56px(누를 영역)는 뺀다",
      "product": "`gap`·`padding`·`margin`에 px 숫자가 있다. 0, ±1px(선 겹침), 44·48·56px(누를 영역)는 뺀다",
      "fail": false
     },
     {
      "name": "역할 건너뛰기",
      "text": "`gap`·`padding`·`margin`이 `--space-16` 이상을 직접 읽는다. 줄에 `/* spacing: 이유 */`가 있으면 뺀다",
      "product": "`gap`·`padding`·`margin`이 `--space-16` 이상을 직접 읽는다. 줄에 `/* spacing: 이유 */`가 있으면 뺀다",
      "fail": false
     },
     {
      "name": "숫자 변형",
      "text": "마크업이 `ui-stack--16` 이상, `ui-grid--gap-16` 이상을 쓴다. `ui-cluster`의 숫자 변형은 뺀다 — 글자 단추·글자 링크 줄은 밀도와 관계없이 16이라 `ui-cluster--16`을 쓴다. 샘플: 그 밖의 `ui-cluster` 숫자 변형은 이 검사가 세지 않으니 샘플 README에 남긴 이유를 적는다(CHANGELOG 「글자 단추와 아이콘 도구 단추를 나눴다」)",
      "product": "마크업이 `ui-stack--16` 이상, `ui-grid--gap-16` 이상을 쓴다. `ui-cluster`의 숫자 변형은 뺀다 — 글자 단추·글자 링크 줄은 밀도와 관계없이 16이라 `ui-cluster--16`을 쓴다",
      "fail": false
     },
     {
      "name": "역할 토큰 덮기",
      "text": "CSS·`style` 속성·`setProperty`가 밀도 역할(`tokens.json`의 `density.roles`)과 `measure`·`content-max`를 다시 선언한다",
      "product": "CSS·`style` 속성·`setProperty`가 밀도 역할(`tokens.json`의 `density.roles`)과 `measure`·`content-max`를 다시 선언한다",
      "fail": true
     },
     {
      "name": "작은 변형",
      "text": "`compact` 사이트의 마크업에 `ui-btn--sm`·`ui-table--compact`·`ui-card--compact`가 있다",
      "product": "`compact` 사이트의 마크업에 `ui-btn--sm`·`ui-table--compact`·`ui-card--compact`가 있다",
      "fail": false
     },
     {
      "name": "옛 쪽 여백",
      "text": "쪽 틀(`ui-page`) 이전의 이름 `--page-bottom`을 선언한다. 쪽 틀로 옮긴 뒤 지울 선언이다. 샘플: 샘플을 쪽 틀로 옮긴 2026-12-07부터 샘플에서 실패다",
      "product": "쪽 틀(`ui-page`) 이전의 이름 `--page-bottom`을 선언한다. 쪽 틀로 옮긴 뒤 지울 선언이다",
      "fail": true
     }
    ],
    "gates": [
     "밀도 속성과 섬",
     "상표와 쪽 제목",
     "시작선 수",
     "절 안 시작선",
     "같은 관계의 다른 단계",
     "행 높이",
     "제목 순서",
     "390px 수렴",
     "없는 클래스",
     "제목 아래 < 제목 위",
     "열 폭 불균형",
     "select 화살표 없음",
     "사이드바 간격",
     "옆 칸 겹침"
    ],
    "warnings": [
     "리듬 밖 값",
     "가운데 축",
     "상자 안 글자 시작",
     "끝선 수",
     "글 폭",
     "옆 칸 거리",
     "막대 안 높이",
     "칸 빈칸",
     "긴 짧은 칸",
     "한쪽 빈 상자",
     "감긴 마지막 줄",
     "표 가로 스크롤",
     "열 머리 정렬선",
     "한 열 몰림",
     "머리표 뒤 글 시작",
     "쌓인 표 빈 이름표",
     "제목 되풀이",
     "도움말 되풀이",
     "바닥글 위치",
     "그림 틀 빈칸",
     "조사 겹쳐 적기",
     "홀로 꺾인 단추",
     "빈 상태 주 단추",
     "나란한 절 윗선",
     "오류 요약 순서"
    ]
   },
   "examples": {
    "Table/밀도 세 단계": {
     "component": "Table",
     "name": "밀도 세 단계",
     "title": "밀도 세 단계",
     "note": "한 줄 행은 글자·행 안 단추·배지·아바타·선택 칸·작은 아이콘 단추(ui-btn--sm)가 든 행 모두 row-h(33 · 45 · 55px)다. 보조 줄이 있는 행은 pad-row-block 여백으로 49 · 61 · 71px다. 줄이 감기는 설명 칸도 pad-row-block 여백을 지켜 글자가 행 선에 닿지 않는다. 첫 칸·끝 칸 여백은 pad-box-inline 이다",
     "source": "<div class=\"ui-stack ui-stack--32\">\n  <section data-density=\"compact\" aria-label=\"표 compact\" class=\"ui-stack ui-stack--8\">\n    <div class=\"ui-table-wrap\">\n      <table class=\"ui-table\">\n        <caption class=\"ui-sr-only\">팀원 (compact)</caption>\n        <thead>\n          <tr>\n            <th scope=\"col\" class=\"ui-table__primary\">이름</th>\n            <th scope=\"col\">역할</th>\n            <th scope=\"col\">상태</th>\n            <th scope=\"col\" class=\"ui-table__num\">프로젝트</th>\n            <th scope=\"col\" class=\"ui-table__actions\"><span class=\"ui-sr-only\">동작</span></th>\n          </tr>\n        </thead>\n        <tbody>\n          <tr>\n            <td class=\"ui-table__primary\">김하늘</td>\n            <td class=\"ui-table__nowrap\">편집자</td>\n            <td><span class=\"ui-badge ui-badge--success\"><span class=\"ui-badge__dot\"></span>활성</span></td>\n            <td class=\"ui-table__num\">12</td>\n            <td class=\"ui-table__actions\"></td>\n          </tr>\n          <tr>\n            <td class=\"ui-table__primary\">박서준</td>\n            <td class=\"ui-table__nowrap\">편집자</td>\n            <td><span class=\"ui-badge\"><span class=\"ui-badge__dot\"></span>초대 만료</span></td>\n            <td class=\"ui-table__num\">3</td>\n            <td class=\"ui-table__actions\">\n              <button type=\"button\" class=\"ui-btn ui-btn--secondary\">초대 다시 보내기</button>\n            </td>\n          </tr>\n          <tr>\n            <td class=\"ui-table__primary\">이도윤</td>\n            <td class=\"ui-table__nowrap\">관리자</td>\n            <td><span class=\"ui-badge ui-badge--warning\"><span class=\"ui-badge__dot\"></span>초대 대기</span></td>\n            <td class=\"ui-table__num\">7</td>\n            <td class=\"ui-table__actions\"></td>\n          </tr>\n          <tr>\n            <td><span class=\"ui-table__primary\">정민호</span><span class=\"ui-table__sub\">minho.jung@example.com</span></td>\n            <td class=\"ui-table__nowrap\">보기 전용</td>\n            <td><span class=\"ui-badge ui-badge--success\"><span class=\"ui-badge__dot\"></span>활성</span></td>\n            <td class=\"ui-table__num\">0</td>\n            <td class=\"ui-table__actions\"></td>\n          </tr>\n          <tr>\n            <td class=\"ui-table__primary\">최유진</td>\n            <td class=\"ui-table__nowrap\">편집자</td>\n            <td><span class=\"ui-badge ui-badge--success\"><span class=\"ui-badge__dot\"></span>활성</span></td>\n            <td class=\"ui-table__num\">5</td>\n            <td class=\"ui-table__actions\"></td>\n          </tr>\n        </tbody>\n      </table>\n    </div>\n    <div class=\"ui-table-wrap\">\n      <table class=\"ui-table\">\n        <caption class=\"ui-sr-only\">선택 칸과 행 동작 (compact)</caption>\n        <thead>\n          <tr>\n            <th scope=\"col\" class=\"ui-table__select\"><span class=\"ui-sr-only\">선택</span></th>\n            <th scope=\"col\"><span class=\"ui-sr-only\">사진</span></th>\n            <th scope=\"col\" class=\"ui-table__primary\">이름</th>\n            <th scope=\"col\">역할</th>\n            <th scope=\"col\" class=\"ui-table__actions\"><span class=\"ui-sr-only\">동작</span></th>\n          </tr>\n        </thead>\n        <tbody>\n          <tr>\n            <td class=\"ui-table__select\">\n              <label class=\"ui-check\">\n                <input type=\"checkbox\" aria-label=\"김하늘 선택 (compact)\">\n                <span class=\"ui-check__box\">\n                  <svg class=\"ui-check__tick\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polyline points=\"20 6 9 17 4 12\"/></svg>\n                  <svg class=\"ui-check__dash\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><line x1=\"5\" y1=\"12\" x2=\"19\" y2=\"12\"/></svg>\n                </span>\n              </label>\n            </td>\n            <td><span class=\"ui-avatar ui-avatar--sm\" aria-hidden=\"true\">김</span></td>\n            <td class=\"ui-table__primary\">김하늘</td>\n            <td class=\"ui-table__nowrap\">편집자</td>\n            <td class=\"ui-table__actions\">\n              <button type=\"button\" class=\"ui-btn ui-btn--ghost ui-btn--icon ui-btn--sm\" aria-label=\"김하늘 더보기 (compact)\"><i class=\"ui-icon\" data-icon=\"dots-three-vertical\"></i></button>\n            </td>\n          </tr>\n          <tr>\n            <td class=\"ui-table__select\">\n              <label class=\"ui-check\">\n                <input type=\"checkbox\" aria-label=\"박서준 선택 (compact)\">\n                <span class=\"ui-check__box\">\n                  <svg class=\"ui-check__tick\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polyline points=\"20 6 9 17 4 12\"/></svg>\n                  <svg class=\"ui-check__dash\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><line x1=\"5\" y1=\"12\" x2=\"19\" y2=\"12\"/></svg>\n                </span>\n              </label>\n            </td>\n            <td><span class=\"ui-avatar ui-avatar--sm\" aria-hidden=\"true\">박</span></td>\n            <td class=\"ui-table__primary\">박서준</td>\n            <td class=\"ui-table__nowrap\">편집자</td>\n            <td class=\"ui-table__actions\">\n              <button type=\"button\" class=\"ui-btn ui-btn--ghost ui-btn--icon ui-btn--sm\" aria-label=\"박서준 더보기 (compact)\"><i class=\"ui-icon\" data-icon=\"dots-three-vertical\"></i></button>\n            </td>\n          </tr>\n        </tbody>\n      </table>\n    </div>\n    <div class=\"ui-table-wrap ui-table-wrap--stack\">\n      <table class=\"ui-table ui-table--stack\">\n        <caption class=\"ui-sr-only\">표 변형 (compact)</caption>\n        <thead>\n          <tr>\n            <th scope=\"col\">변형</th>\n            <th scope=\"col\">하는 일</th>\n          </tr>\n        </thead>\n        <tbody>\n          <tr>\n            <td class=\"ui-table__nowrap\" data-narrow=\"title\"><code>ui-table--single</code></td>\n            <td data-narrow=\"block\" data-label=\"하는 일\">보조 줄(<code>ui-table__sub</code>)을 화면에서만 숨겨 모든 행을 한 줄 행 높이로 둔다. 화면 낭독기는 보조 줄을 그대로 읽고, 600px 미만에서 쌓인 표는 보조 줄을 숨기지 않는다.</td>\n          </tr>\n          <tr>\n            <td class=\"ui-table__nowrap\" data-narrow=\"title\"><code>ui-table--compact</code></td>\n            <td data-narrow=\"block\" data-label=\"하는 일\">이 표 하나만 행 높이를 33px로 바꾼다. 손가락 화면과 600px 미만에서는 행 안 조작 요소(44px)가 들어가는 45px 행이다.</td>\n          </tr>\n        </tbody>\n      </table>\n    </div>\n  </section>\n  <section data-density=\"regular\" aria-label=\"표 regular\" class=\"ui-stack ui-stack--8\">\n    <div class=\"ui-table-wrap\">\n      <table class=\"ui-table\">\n        <caption class=\"ui-sr-only\">팀원 (regular)</caption>\n        <thead>\n          <tr>\n            <th scope=\"col\" class=\"ui-table__primary\">이름</th>\n            <th scope=\"col\">역할</th>\n            <th scope=\"col\">상태</th>\n            <th scope=\"col\" class=\"ui-table__num\">프로젝트</th>\n            <th scope=\"col\" class=\"ui-table__actions\"><span class=\"ui-sr-only\">동작</span></th>\n          </tr>\n        </thead>\n        <tbody>\n          <tr>\n            <td class=\"ui-table__primary\">김하늘</td>\n            <td class=\"ui-table__nowrap\">편집자</td>\n            <td><span class=\"ui-badge ui-badge--success\"><span class=\"ui-badge__dot\"></span>활성</span></td>\n            <td class=\"ui-table__num\">12</td>\n            <td class=\"ui-table__actions\"></td>\n          </tr>\n          <tr>\n            <td class=\"ui-table__primary\">박서준</td>\n            <td class=\"ui-table__nowrap\">편집자</td>\n            <td><span class=\"ui-badge\"><span class=\"ui-badge__dot\"></span>초대 만료</span></td>\n            <td class=\"ui-table__num\">3</td>\n            <td class=\"ui-table__actions\">\n              <button type=\"button\" class=\"ui-btn ui-btn--secondary\">초대 다시 보내기</button>\n            </td>\n          </tr>\n          <tr>\n            <td class=\"ui-table__primary\">이도윤</td>\n            <td class=\"ui-table__nowrap\">관리자</td>\n            <td><span class=\"ui-badge ui-badge--warning\"><span class=\"ui-badge__dot\"></span>초대 대기</span></td>\n            <td class=\"ui-table__num\">7</td>\n            <td class=\"ui-table__actions\"></td>\n          </tr>\n          <tr>\n            <td><span class=\"ui-table__primary\">정민호</span><span class=\"ui-table__sub\">minho.jung@example.com</span></td>\n            <td class=\"ui-table__nowrap\">보기 전용</td>\n            <td><span class=\"ui-badge ui-badge--success\"><span class=\"ui-badge__dot\"></span>활성</span></td>\n            <td class=\"ui-table__num\">0</td>\n            <td class=\"ui-table__actions\"></td>\n          </tr>\n          <tr>\n            <td class=\"ui-table__primary\">최유진</td>\n            <td class=\"ui-table__nowrap\">편집자</td>\n            <td><span class=\"ui-badge ui-badge--success\"><span class=\"ui-badge__dot\"></span>활성</span></td>\n            <td class=\"ui-table__num\">5</td>\n            <td class=\"ui-table__actions\"></td>\n          </tr>\n        </tbody>\n      </table>\n    </div>\n    <div class=\"ui-table-wrap\">\n      <table class=\"ui-table\">\n        <caption class=\"ui-sr-only\">선택 칸과 행 동작 (regular)</caption>\n        <thead>\n          <tr>\n            <th scope=\"col\" class=\"ui-table__select\"><span class=\"ui-sr-only\">선택</span></th>\n            <th scope=\"col\"><span class=\"ui-sr-only\">사진</span></th>\n            <th scope=\"col\" class=\"ui-table__primary\">이름</th>\n            <th scope=\"col\">역할</th>\n            <th scope=\"col\" class=\"ui-table__actions\"><span class=\"ui-sr-only\">동작</span></th>\n          </tr>\n        </thead>\n        <tbody>\n          <tr>\n            <td class=\"ui-table__select\">\n              <label class=\"ui-check\">\n                <input type=\"checkbox\" aria-label=\"김하늘 선택 (regular)\">\n                <span class=\"ui-check__box\">\n                  <svg class=\"ui-check__tick\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polyline points=\"20 6 9 17 4 12\"/></svg>\n                  <svg class=\"ui-check__dash\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><line x1=\"5\" y1=\"12\" x2=\"19\" y2=\"12\"/></svg>\n                </span>\n              </label>\n            </td>\n            <td><span class=\"ui-avatar ui-avatar--sm\" aria-hidden=\"true\">김</span></td>\n            <td class=\"ui-table__primary\">김하늘</td>\n            <td class=\"ui-table__nowrap\">편집자</td>\n            <td class=\"ui-table__actions\">\n              <button type=\"button\" class=\"ui-btn ui-btn--ghost ui-btn--icon ui-btn--sm\" aria-label=\"김하늘 더보기 (regular)\"><i class=\"ui-icon\" data-icon=\"dots-three-vertical\"></i></button>\n            </td>\n          </tr>\n          <tr>\n            <td class=\"ui-table__select\">\n              <label class=\"ui-check\">\n                <input type=\"checkbox\" aria-label=\"박서준 선택 (regular)\">\n                <span class=\"ui-check__box\">\n                  <svg class=\"ui-check__tick\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polyline points=\"20 6 9 17 4 12\"/></svg>\n                  <svg class=\"ui-check__dash\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><line x1=\"5\" y1=\"12\" x2=\"19\" y2=\"12\"/></svg>\n                </span>\n              </label>\n            </td>\n            <td><span class=\"ui-avatar ui-avatar--sm\" aria-hidden=\"true\">박</span></td>\n            <td class=\"ui-table__primary\">박서준</td>\n            <td class=\"ui-table__nowrap\">편집자</td>\n            <td class=\"ui-table__actions\">\n              <button type=\"button\" class=\"ui-btn ui-btn--ghost ui-btn--icon ui-btn--sm\" aria-label=\"박서준 더보기 (regular)\"><i class=\"ui-icon\" data-icon=\"dots-three-vertical\"></i></button>\n            </td>\n          </tr>\n        </tbody>\n      </table>\n    </div>\n    <div class=\"ui-table-wrap ui-table-wrap--stack\">\n      <table class=\"ui-table ui-table--stack\">\n        <caption class=\"ui-sr-only\">표 변형 (regular)</caption>\n        <thead>\n          <tr>\n            <th scope=\"col\">변형</th>\n            <th scope=\"col\">하는 일</th>\n          </tr>\n        </thead>\n        <tbody>\n          <tr>\n            <td class=\"ui-table__nowrap\" data-narrow=\"title\"><code>ui-table--single</code></td>\n            <td data-narrow=\"block\" data-label=\"하는 일\">보조 줄(<code>ui-table__sub</code>)을 화면에서만 숨겨 모든 행을 한 줄 행 높이로 둔다. 화면 낭독기는 보조 줄을 그대로 읽고, 600px 미만에서 쌓인 표는 보조 줄을 숨기지 않는다.</td>\n          </tr>\n          <tr>\n            <td class=\"ui-table__nowrap\" data-narrow=\"title\"><code>ui-table--compact</code></td>\n            <td data-narrow=\"block\" data-label=\"하는 일\">이 표 하나만 행 높이를 33px로 바꾼다. 손가락 화면과 600px 미만에서는 행 안 조작 요소(44px)가 들어가는 45px 행이다.</td>\n          </tr>\n        </tbody>\n      </table>\n    </div>\n  </section>\n  <section data-density=\"spacious\" aria-label=\"표 spacious\" class=\"ui-stack ui-stack--8\">\n    <div class=\"ui-table-wrap\">\n      <table class=\"ui-table\">\n        <caption class=\"ui-sr-only\">팀원 (spacious)</caption>\n        <thead>\n          <tr>\n            <th scope=\"col\" class=\"ui-table__primary\">이름</th>\n            <th scope=\"col\">역할</th>\n            <th scope=\"col\">상태</th>\n            <th scope=\"col\" class=\"ui-table__num\">프로젝트</th>\n            <th scope=\"col\" class=\"ui-table__actions\"><span class=\"ui-sr-only\">동작</span></th>\n          </tr>\n        </thead>\n        <tbody>\n          <tr>\n            <td class=\"ui-table__primary\">김하늘</td>\n            <td class=\"ui-table__nowrap\">편집자</td>\n            <td><span class=\"ui-badge ui-badge--success\"><span class=\"ui-badge__dot\"></span>활성</span></td>\n            <td class=\"ui-table__num\">12</td>\n            <td class=\"ui-table__actions\"></td>\n          </tr>\n          <tr>\n            <td class=\"ui-table__primary\">박서준</td>\n            <td class=\"ui-table__nowrap\">편집자</td>\n            <td><span class=\"ui-badge\"><span class=\"ui-badge__dot\"></span>초대 만료</span></td>\n            <td class=\"ui-table__num\">3</td>\n            <td class=\"ui-table__actions\">\n              <button type=\"button\" class=\"ui-btn ui-btn--secondary\">초대 다시 보내기</button>\n            </td>\n          </tr>\n          <tr>\n            <td class=\"ui-table__primary\">이도윤</td>\n            <td class=\"ui-table__nowrap\">관리자</td>\n            <td><span class=\"ui-badge ui-badge--warning\"><span class=\"ui-badge__dot\"></span>초대 대기</span></td>\n            <td class=\"ui-table__num\">7</td>\n            <td class=\"ui-table__actions\"></td>\n          </tr>\n          <tr>\n            <td><span class=\"ui-table__primary\">정민호</span><span class=\"ui-table__sub\">minho.jung@example.com</span></td>\n            <td class=\"ui-table__nowrap\">보기 전용</td>\n            <td><span class=\"ui-badge ui-badge--success\"><span class=\"ui-badge__dot\"></span>활성</span></td>\n            <td class=\"ui-table__num\">0</td>\n            <td class=\"ui-table__actions\"></td>\n          </tr>\n          <tr>\n            <td class=\"ui-table__primary\">최유진</td>\n            <td class=\"ui-table__nowrap\">편집자</td>\n            <td><span class=\"ui-badge ui-badge--success\"><span class=\"ui-badge__dot\"></span>활성</span></td>\n            <td class=\"ui-table__num\">5</td>\n            <td class=\"ui-table__actions\"></td>\n          </tr>\n        </tbody>\n      </table>\n    </div>\n    <div class=\"ui-table-wrap\">\n      <table class=\"ui-table\">\n        <caption class=\"ui-sr-only\">선택 칸과 행 동작 (spacious)</caption>\n        <thead>\n          <tr>\n            <th scope=\"col\" class=\"ui-table__select\"><span class=\"ui-sr-only\">선택</span></th>\n            <th scope=\"col\"><span class=\"ui-sr-only\">사진</span></th>\n            <th scope=\"col\" class=\"ui-table__primary\">이름</th>\n            <th scope=\"col\">역할</th>\n            <th scope=\"col\" class=\"ui-table__actions\"><span class=\"ui-sr-only\">동작</span></th>\n          </tr>\n        </thead>\n        <tbody>\n          <tr>\n            <td class=\"ui-table__select\">\n              <label class=\"ui-check\">\n                <input type=\"checkbox\" aria-label=\"김하늘 선택 (spacious)\">\n                <span class=\"ui-check__box\">\n                  <svg class=\"ui-check__tick\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polyline points=\"20 6 9 17 4 12\"/></svg>\n                  <svg class=\"ui-check__dash\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><line x1=\"5\" y1=\"12\" x2=\"19\" y2=\"12\"/></svg>\n                </span>\n              </label>\n            </td>\n            <td><span class=\"ui-avatar ui-avatar--sm\" aria-hidden=\"true\">김</span></td>\n            <td class=\"ui-table__primary\">김하늘</td>\n            <td class=\"ui-table__nowrap\">편집자</td>\n            <td class=\"ui-table__actions\">\n              <button type=\"button\" class=\"ui-btn ui-btn--ghost ui-btn--icon ui-btn--sm\" aria-label=\"김하늘 더보기 (spacious)\"><i class=\"ui-icon\" data-icon=\"dots-three-vertical\"></i></button>\n            </td>\n          </tr>\n          <tr>\n            <td class=\"ui-table__select\">\n              <label class=\"ui-check\">\n                <input type=\"checkbox\" aria-label=\"박서준 선택 (spacious)\">\n                <span class=\"ui-check__box\">\n                  <svg class=\"ui-check__tick\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polyline points=\"20 6 9 17 4 12\"/></svg>\n                  <svg class=\"ui-check__dash\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><line x1=\"5\" y1=\"12\" x2=\"19\" y2=\"12\"/></svg>\n                </span>\n              </label>\n            </td>\n            <td><span class=\"ui-avatar ui-avatar--sm\" aria-hidden=\"true\">박</span></td>\n            <td class=\"ui-table__primary\">박서준</td>\n            <td class=\"ui-table__nowrap\">편집자</td>\n            <td class=\"ui-table__actions\">\n              <button type=\"button\" class=\"ui-btn ui-btn--ghost ui-btn--icon ui-btn--sm\" aria-label=\"박서준 더보기 (spacious)\"><i class=\"ui-icon\" data-icon=\"dots-three-vertical\"></i></button>\n            </td>\n          </tr>\n        </tbody>\n      </table>\n    </div>\n    <div class=\"ui-table-wrap ui-table-wrap--stack\">\n      <table class=\"ui-table ui-table--stack\">\n        <caption class=\"ui-sr-only\">표 변형 (spacious)</caption>\n        <thead>\n          <tr>\n            <th scope=\"col\">변형</th>\n            <th scope=\"col\">하는 일</th>\n          </tr>\n        </thead>\n        <tbody>\n          <tr>\n            <td class=\"ui-table__nowrap\" data-narrow=\"title\"><code>ui-table--single</code></td>\n            <td data-narrow=\"block\" data-label=\"하는 일\">보조 줄(<code>ui-table__sub</code>)을 화면에서만 숨겨 모든 행을 한 줄 행 높이로 둔다. 화면 낭독기는 보조 줄을 그대로 읽고, 600px 미만에서 쌓인 표는 보조 줄을 숨기지 않는다.</td>\n          </tr>\n          <tr>\n            <td class=\"ui-table__nowrap\" data-narrow=\"title\"><code>ui-table--compact</code></td>\n            <td data-narrow=\"block\" data-label=\"하는 일\">이 표 하나만 행 높이를 33px로 바꾼다. 손가락 화면과 600px 미만에서는 행 안 조작 요소(44px)가 들어가는 45px 행이다.</td>\n          </tr>\n        </tbody>\n      </table>\n    </div>\n  </section>\n</div>",
     "shape": {
      "classes": [
       "ui-table-wrap",
       "ui-table",
       "ui-table-wrap--stack",
       "ui-table--stack"
      ],
      "attrs": [
       "data-narrow=\"title\" · data-narrow=\"block\"",
       "data-label"
      ]
     }
    },
    "DataTable/밀도 세 단계": {
     "component": "DataTable",
     "name": "밀도 세 단계",
     "title": "밀도 세 단계",
     "note": "표 행이 밀도를 따른다(33 · 45 · 55px). 도구 막대의 찾기 칸·거르기 칩·행 높이 탭·단추는 크기 변형 없이도 세 밀도 모두 32px이고, 손가락 화면·600px 미만에서 44px다. 도구 막대 밖의 분할 선택(ui-segmented)은 control-h(32 · 40 · 40)를 따른다. 「한 줄 · 기본 · 넉넉」 탭은 그 탭이 든 표 하나만 바꾼다",
     "source": "<div class=\"ui-stack ui-stack--32\">\n  <section data-density=\"compact\" aria-label=\"데이터 표 compact\" class=\"ui-stack ui-stack--8\">\n    <div class=\"ui-segmented\" data-ui=\"segmented\" style=\"justify-self:start\" role=\"radiogroup\" aria-label=\"상태로 보기 (compact)\">\n      <span class=\"ui-segmented__thumb\" aria-hidden=\"true\"></span>\n      <label class=\"ui-segmented__item\">\n        <input class=\"ui-segmented__input\" type=\"radio\" name=\"dt-status-compact\" value=\"모두\" checked>\n        <span>모두</span>\n      </label>\n      <label class=\"ui-segmented__item\">\n        <input class=\"ui-segmented__input\" type=\"radio\" name=\"dt-status-compact\" value=\"활성\">\n        <span>활성</span>\n      </label>\n      <label class=\"ui-segmented__item\">\n        <input class=\"ui-segmented__input\" type=\"radio\" name=\"dt-status-compact\" value=\"초대 대기\">\n        <span>초대 대기</span>\n      </label>\n    </div>\n    <div class=\"ui-datatable\" data-ui=\"datatable\">\n      <div class=\"ui-datatable__head\">\n        <div class=\"ui-datatable__toolbar\">\n          <div class=\"ui-input-wrap ui-datatable__search\">\n            <i class=\"ui-icon\" data-icon=\"magnifying-glass\"></i>\n            <input class=\"ui-input\" type=\"search\" data-dt=\"search\" placeholder=\"이름·이메일로 찾기\" aria-label=\"팀원 검색 (compact)\">\n          </div>\n          <div class=\"ui-datatable__filters\" role=\"group\" aria-label=\"역할로 거르기 (compact)\">\n            <button type=\"button\" class=\"ui-tag ui-tag--filter\" aria-pressed=\"false\" data-dt-filter data-col=\"role\" data-value=\"관리자\">관리자</button>\n            <button type=\"button\" class=\"ui-tag ui-tag--filter\" aria-pressed=\"false\" data-dt-filter data-col=\"role\" data-value=\"편집자\">편집자</button>\n          </div>\n          <div class=\"ui-datatable__tools\">\n            <div class=\"ui-tabs ui-tabs--segmented\" data-ui=\"tabs\">\n              <div class=\"ui-tabs__list\" role=\"tablist\" aria-label=\"행 높이 (compact)\">\n                <button type=\"button\" class=\"ui-tabs__tab\" role=\"tab\" aria-selected=\"false\" tabindex=\"-1\" data-rows=\"single\">한 줄</button>\n                <button type=\"button\" class=\"ui-tabs__tab\" role=\"tab\" aria-selected=\"true\" data-rows=\"default\">기본</button>\n                <button type=\"button\" class=\"ui-tabs__tab\" role=\"tab\" aria-selected=\"false\" tabindex=\"-1\" data-rows=\"comfortable\">넉넉</button>\n              </div>\n            </div>\n            <button type=\"button\" class=\"ui-btn ui-btn--primary\">팀원 초대</button>\n          </div>\n        </div>\n      </div>\n      <div class=\"ui-table-wrap\">\n        <table class=\"ui-table\">\n          <caption class=\"ui-sr-only\">팀원 목록 (compact)</caption>\n          <thead>\n            <tr>\n              <th scope=\"col\" class=\"ui-table__primary\" data-narrow=\"title\">이름</th>\n              <th scope=\"col\" data-narrow=\"meta\">역할</th>\n              <th scope=\"col\" data-narrow=\"meta\">상태</th>\n              <th scope=\"col\" class=\"ui-table__num\" data-col=\"projects\" data-narrow=\"meta\">프로젝트</th>\n              <th scope=\"col\" class=\"ui-table__actions\" data-narrow=\"end\"><span class=\"ui-sr-only\">동작</span></th>\n            </tr>\n          </thead>\n          <tbody>\n            <tr data-key=\"member-1\">\n              <td class=\"ui-table__primary\">김하늘</td>\n              <td class=\"ui-table__nowrap\" data-col=\"role\" data-value=\"편집자\">편집자</td>\n              <td><span class=\"ui-badge ui-badge--success\"><span class=\"ui-badge__dot\"></span>활성</span></td>\n              <td class=\"ui-table__num\">12</td>\n              <td class=\"ui-table__actions\"></td>\n            </tr>\n            <tr data-key=\"member-2\">\n              <td class=\"ui-table__primary\">박서준</td>\n              <td class=\"ui-table__nowrap\" data-col=\"role\" data-value=\"편집자\">편집자</td>\n              <td><span class=\"ui-badge\"><span class=\"ui-badge__dot\"></span>초대 만료</span></td>\n              <td class=\"ui-table__num\">3</td>\n              <td class=\"ui-table__actions\">\n                <button type=\"button\" class=\"ui-btn ui-btn--secondary\">초대 다시 보내기</button>\n              </td>\n            </tr>\n            <tr data-key=\"member-3\">\n              <td class=\"ui-table__primary\">이도윤</td>\n              <td class=\"ui-table__nowrap\" data-col=\"role\" data-value=\"관리자\">관리자</td>\n              <td><span class=\"ui-badge ui-badge--warning\"><span class=\"ui-badge__dot\"></span>초대 대기</span></td>\n              <td class=\"ui-table__num\">7</td>\n              <td class=\"ui-table__actions\"></td>\n            </tr>\n            <tr data-key=\"member-4\">\n              <td><span class=\"ui-table__primary\">정민호</span><span class=\"ui-table__sub\">minho.jung@example.com</span></td>\n              <td class=\"ui-table__nowrap\" data-col=\"role\" data-value=\"보기 전용\">보기 전용</td>\n              <td><span class=\"ui-badge ui-badge--success\"><span class=\"ui-badge__dot\"></span>활성</span></td>\n              <td class=\"ui-table__num\">0</td>\n              <td class=\"ui-table__actions\"></td>\n            </tr>\n            <tr data-key=\"member-5\">\n              <td class=\"ui-table__primary\">최유진</td>\n              <td class=\"ui-table__nowrap\" data-col=\"role\" data-value=\"편집자\">편집자</td>\n              <td><span class=\"ui-badge ui-badge--success\"><span class=\"ui-badge__dot\"></span>활성</span></td>\n              <td class=\"ui-table__num\">5</td>\n              <td class=\"ui-table__actions\"></td>\n            </tr>\n          </tbody>\n        </table>\n      </div>\n    </div>\n  </section>\n  <section data-density=\"regular\" aria-label=\"데이터 표 regular\" class=\"ui-stack ui-stack--8\">\n    <div class=\"ui-segmented\" data-ui=\"segmented\" style=\"justify-self:start\" role=\"radiogroup\" aria-label=\"상태로 보기 (regular)\">\n      <span class=\"ui-segmented__thumb\" aria-hidden=\"true\"></span>\n      <label class=\"ui-segmented__item\">\n        <input class=\"ui-segmented__input\" type=\"radio\" name=\"dt-status-regular\" value=\"모두\" checked>\n        <span>모두</span>\n      </label>\n      <label class=\"ui-segmented__item\">\n        <input class=\"ui-segmented__input\" type=\"radio\" name=\"dt-status-regular\" value=\"활성\">\n        <span>활성</span>\n      </label>\n      <label class=\"ui-segmented__item\">\n        <input class=\"ui-segmented__input\" type=\"radio\" name=\"dt-status-regular\" value=\"초대 대기\">\n        <span>초대 대기</span>\n      </label>\n    </div>\n    <div class=\"ui-datatable\" data-ui=\"datatable\">\n      <div class=\"ui-datatable__head\">\n        <div class=\"ui-datatable__toolbar\">\n          <div class=\"ui-input-wrap ui-datatable__search\">\n            <i class=\"ui-icon\" data-icon=\"magnifying-glass\"></i>\n            <input class=\"ui-input\" type=\"search\" data-dt=\"search\" placeholder=\"이름·이메일로 찾기\" aria-label=\"팀원 검색 (regular)\">\n          </div>\n          <div class=\"ui-datatable__filters\" role=\"group\" aria-label=\"역할로 거르기 (regular)\">\n            <button type=\"button\" class=\"ui-tag ui-tag--filter\" aria-pressed=\"false\" data-dt-filter data-col=\"role\" data-value=\"관리자\">관리자</button>\n            <button type=\"button\" class=\"ui-tag ui-tag--filter\" aria-pressed=\"false\" data-dt-filter data-col=\"role\" data-value=\"편집자\">편집자</button>\n          </div>\n          <div class=\"ui-datatable__tools\">\n            <div class=\"ui-tabs ui-tabs--segmented\" data-ui=\"tabs\">\n              <div class=\"ui-tabs__list\" role=\"tablist\" aria-label=\"행 높이 (regular)\">\n                <button type=\"button\" class=\"ui-tabs__tab\" role=\"tab\" aria-selected=\"false\" tabindex=\"-1\" data-rows=\"single\">한 줄</button>\n                <button type=\"button\" class=\"ui-tabs__tab\" role=\"tab\" aria-selected=\"true\" data-rows=\"default\">기본</button>\n                <button type=\"button\" class=\"ui-tabs__tab\" role=\"tab\" aria-selected=\"false\" tabindex=\"-1\" data-rows=\"comfortable\">넉넉</button>\n              </div>\n            </div>\n            <button type=\"button\" class=\"ui-btn ui-btn--primary\">팀원 초대</button>\n          </div>\n        </div>\n      </div>\n      <div class=\"ui-table-wrap\">\n        <table class=\"ui-table\">\n          <caption class=\"ui-sr-only\">팀원 목록 (regular)</caption>\n          <thead>\n            <tr>\n              <th scope=\"col\" class=\"ui-table__primary\" data-narrow=\"title\">이름</th>\n              <th scope=\"col\" data-narrow=\"meta\">역할</th>\n              <th scope=\"col\" data-narrow=\"meta\">상태</th>\n              <th scope=\"col\" class=\"ui-table__num\" data-col=\"projects\" data-narrow=\"meta\">프로젝트</th>\n              <th scope=\"col\" class=\"ui-table__actions\" data-narrow=\"end\"><span class=\"ui-sr-only\">동작</span></th>\n            </tr>\n          </thead>\n          <tbody>\n            <tr data-key=\"member-6\">\n              <td class=\"ui-table__primary\">김하늘</td>\n              <td class=\"ui-table__nowrap\" data-col=\"role\" data-value=\"편집자\">편집자</td>\n              <td><span class=\"ui-badge ui-badge--success\"><span class=\"ui-badge__dot\"></span>활성</span></td>\n              <td class=\"ui-table__num\">12</td>\n              <td class=\"ui-table__actions\"></td>\n            </tr>\n            <tr data-key=\"member-7\">\n              <td class=\"ui-table__primary\">박서준</td>\n              <td class=\"ui-table__nowrap\" data-col=\"role\" data-value=\"편집자\">편집자</td>\n              <td><span class=\"ui-badge\"><span class=\"ui-badge__dot\"></span>초대 만료</span></td>\n              <td class=\"ui-table__num\">3</td>\n              <td class=\"ui-table__actions\">\n                <button type=\"button\" class=\"ui-btn ui-btn--secondary\">초대 다시 보내기</button>\n              </td>\n            </tr>\n            <tr data-key=\"member-8\">\n              <td class=\"ui-table__primary\">이도윤</td>\n              <td class=\"ui-table__nowrap\" data-col=\"role\" data-value=\"관리자\">관리자</td>\n              <td><span class=\"ui-badge ui-badge--warning\"><span class=\"ui-badge__dot\"></span>초대 대기</span></td>\n              <td class=\"ui-table__num\">7</td>\n              <td class=\"ui-table__actions\"></td>\n            </tr>\n            <tr data-key=\"member-9\">\n              <td><span class=\"ui-table__primary\">정민호</span><span class=\"ui-table__sub\">minho.jung@example.com</span></td>\n              <td class=\"ui-table__nowrap\" data-col=\"role\" data-value=\"보기 전용\">보기 전용</td>\n              <td><span class=\"ui-badge ui-badge--success\"><span class=\"ui-badge__dot\"></span>활성</span></td>\n              <td class=\"ui-table__num\">0</td>\n              <td class=\"ui-table__actions\"></td>\n            </tr>\n            <tr data-key=\"member-10\">\n              <td class=\"ui-table__primary\">최유진</td>\n              <td class=\"ui-table__nowrap\" data-col=\"role\" data-value=\"편집자\">편집자</td>\n              <td><span class=\"ui-badge ui-badge--success\"><span class=\"ui-badge__dot\"></span>활성</span></td>\n              <td class=\"ui-table__num\">5</td>\n              <td class=\"ui-table__actions\"></td>\n            </tr>\n          </tbody>\n        </table>\n      </div>\n    </div>\n  </section>\n  <section data-density=\"spacious\" aria-label=\"데이터 표 spacious\" class=\"ui-stack ui-stack--8\">\n    <div class=\"ui-segmented\" data-ui=\"segmented\" style=\"justify-self:start\" role=\"radiogroup\" aria-label=\"상태로 보기 (spacious)\">\n      <span class=\"ui-segmented__thumb\" aria-hidden=\"true\"></span>\n      <label class=\"ui-segmented__item\">\n        <input class=\"ui-segmented__input\" type=\"radio\" name=\"dt-status-spacious\" value=\"모두\" checked>\n        <span>모두</span>\n      </label>\n      <label class=\"ui-segmented__item\">\n        <input class=\"ui-segmented__input\" type=\"radio\" name=\"dt-status-spacious\" value=\"활성\">\n        <span>활성</span>\n      </label>\n      <label class=\"ui-segmented__item\">\n        <input class=\"ui-segmented__input\" type=\"radio\" name=\"dt-status-spacious\" value=\"초대 대기\">\n        <span>초대 대기</span>\n      </label>\n    </div>\n    <div class=\"ui-datatable\" data-ui=\"datatable\">\n      <div class=\"ui-datatable__head\">\n        <div class=\"ui-datatable__toolbar\">\n          <div class=\"ui-input-wrap ui-datatable__search\">\n            <i class=\"ui-icon\" data-icon=\"magnifying-glass\"></i>\n            <input class=\"ui-input\" type=\"search\" data-dt=\"search\" placeholder=\"이름·이메일로 찾기\" aria-label=\"팀원 검색 (spacious)\">\n          </div>\n          <div class=\"ui-datatable__filters\" role=\"group\" aria-label=\"역할로 거르기 (spacious)\">\n            <button type=\"button\" class=\"ui-tag ui-tag--filter\" aria-pressed=\"false\" data-dt-filter data-col=\"role\" data-value=\"관리자\">관리자</button>\n            <button type=\"button\" class=\"ui-tag ui-tag--filter\" aria-pressed=\"false\" data-dt-filter data-col=\"role\" data-value=\"편집자\">편집자</button>\n          </div>\n          <div class=\"ui-datatable__tools\">\n            <div class=\"ui-tabs ui-tabs--segmented\" data-ui=\"tabs\">\n              <div class=\"ui-tabs__list\" role=\"tablist\" aria-label=\"행 높이 (spacious)\">\n                <button type=\"button\" class=\"ui-tabs__tab\" role=\"tab\" aria-selected=\"false\" tabindex=\"-1\" data-rows=\"single\">한 줄</button>\n                <button type=\"button\" class=\"ui-tabs__tab\" role=\"tab\" aria-selected=\"true\" data-rows=\"default\">기본</button>\n                <button type=\"button\" class=\"ui-tabs__tab\" role=\"tab\" aria-selected=\"false\" tabindex=\"-1\" data-rows=\"comfortable\">넉넉</button>\n              </div>\n            </div>\n            <button type=\"button\" class=\"ui-btn ui-btn--primary\">팀원 초대</button>\n          </div>\n        </div>\n      </div>\n      <div class=\"ui-table-wrap\">\n        <table class=\"ui-table\">\n          <caption class=\"ui-sr-only\">팀원 목록 (spacious)</caption>\n          <thead>\n            <tr>\n              <th scope=\"col\" class=\"ui-table__primary\" data-narrow=\"title\">이름</th>\n              <th scope=\"col\" data-narrow=\"meta\">역할</th>\n              <th scope=\"col\" data-narrow=\"meta\">상태</th>\n              <th scope=\"col\" class=\"ui-table__num\" data-col=\"projects\" data-narrow=\"meta\">프로젝트</th>\n              <th scope=\"col\" class=\"ui-table__actions\" data-narrow=\"end\"><span class=\"ui-sr-only\">동작</span></th>\n            </tr>\n          </thead>\n          <tbody>\n            <tr data-key=\"member-11\">\n              <td class=\"ui-table__primary\">김하늘</td>\n              <td class=\"ui-table__nowrap\" data-col=\"role\" data-value=\"편집자\">편집자</td>\n              <td><span class=\"ui-badge ui-badge--success\"><span class=\"ui-badge__dot\"></span>활성</span></td>\n              <td class=\"ui-table__num\">12</td>\n              <td class=\"ui-table__actions\"></td>\n            </tr>\n            <tr data-key=\"member-12\">\n              <td class=\"ui-table__primary\">박서준</td>\n              <td class=\"ui-table__nowrap\" data-col=\"role\" data-value=\"편집자\">편집자</td>\n              <td><span class=\"ui-badge\"><span class=\"ui-badge__dot\"></span>초대 만료</span></td>\n              <td class=\"ui-table__num\">3</td>\n              <td class=\"ui-table__actions\">\n                <button type=\"button\" class=\"ui-btn ui-btn--secondary\">초대 다시 보내기</button>\n              </td>\n            </tr>\n            <tr data-key=\"member-13\">\n              <td class=\"ui-table__primary\">이도윤</td>\n              <td class=\"ui-table__nowrap\" data-col=\"role\" data-value=\"관리자\">관리자</td>\n              <td><span class=\"ui-badge ui-badge--warning\"><span class=\"ui-badge__dot\"></span>초대 대기</span></td>\n              <td class=\"ui-table__num\">7</td>\n              <td class=\"ui-table__actions\"></td>\n            </tr>\n            <tr data-key=\"member-14\">\n              <td><span class=\"ui-table__primary\">정민호</span><span class=\"ui-table__sub\">minho.jung@example.com</span></td>\n              <td class=\"ui-table__nowrap\" data-col=\"role\" data-value=\"보기 전용\">보기 전용</td>\n              <td><span class=\"ui-badge ui-badge--success\"><span class=\"ui-badge__dot\"></span>활성</span></td>\n              <td class=\"ui-table__num\">0</td>\n              <td class=\"ui-table__actions\"></td>\n            </tr>\n            <tr data-key=\"member-15\">\n              <td class=\"ui-table__primary\">최유진</td>\n              <td class=\"ui-table__nowrap\" data-col=\"role\" data-value=\"편집자\">편집자</td>\n              <td><span class=\"ui-badge ui-badge--success\"><span class=\"ui-badge__dot\"></span>활성</span></td>\n              <td class=\"ui-table__num\">5</td>\n              <td class=\"ui-table__actions\"></td>\n            </tr>\n          </tbody>\n        </table>\n      </div>\n    </div>\n  </section>\n</div>",
     "shape": {
      "classes": [
       "ui-datatable"
      ],
      "attrs": [
       "data-density=\"compact\" · data-density=\"regular\" · data-density=\"spacious\"",
       "aria-hidden=\"true\"",
       "checked",
       "data-dt=\"search\"",
       "aria-pressed=\"false\"",
       "data-dt-filter",
       "data-col",
       "data-value",
       "aria-selected=\"false\" · aria-selected=\"true\"",
       "data-rows=\"single\" · data-rows=\"default\" · data-rows=\"comfortable\"",
       "data-narrow=\"title\" · data-narrow=\"meta\" · data-narrow=\"end\"",
       "data-key",
       "data-ui=segmented",
       "data-ui=datatable",
       "data-ui=tabs"
      ]
     }
    },
    "Card/밀도 세 단계": {
     "component": "Card",
     "name": "밀도 세 단계",
     "title": "밀도 세 단계",
     "note": "안쪽 여백(pad-box)·머리와 본문 사이(gap-group)·제목(heading-card)·본문(copy-card)·단추 높이(control-h)가 함께 바뀐다",
     "source": "<div class=\"ui-stack ui-stack--32\">\n  <section data-density=\"compact\" aria-label=\"카드 compact\">\n    <article class=\"ui-card\">\n      <div class=\"ui-card__head\">\n        <div>\n          <h3 class=\"ui-card__title\">3분기 보고서</h3>\n          <div class=\"ui-card__meta\">김하늘 · 3분 전 수정</div>\n        </div>\n        <span class=\"ui-badge ui-badge--success\"><span class=\"ui-badge__dot\"></span>게시됨</span>\n      </div>\n      <div class=\"ui-card__body\">매출과 방문자 수를 분기 기준으로 정리했습니다.</div>\n      <div class=\"ui-card__foot\">\n        <button type=\"button\" class=\"ui-btn ui-btn--text\">삭제</button>\n        <button type=\"button\" class=\"ui-btn ui-btn--primary\">저장</button>\n      </div>\n    </article>\n  </section>\n  <section data-density=\"regular\" aria-label=\"카드 regular\">\n    <article class=\"ui-card\">\n      <div class=\"ui-card__head\">\n        <div>\n          <h3 class=\"ui-card__title\">3분기 보고서</h3>\n          <div class=\"ui-card__meta\">김하늘 · 3분 전 수정</div>\n        </div>\n        <span class=\"ui-badge ui-badge--success\"><span class=\"ui-badge__dot\"></span>게시됨</span>\n      </div>\n      <div class=\"ui-card__body\">매출과 방문자 수를 분기 기준으로 정리했습니다.</div>\n      <div class=\"ui-card__foot\">\n        <button type=\"button\" class=\"ui-btn ui-btn--text\">삭제</button>\n        <button type=\"button\" class=\"ui-btn ui-btn--primary\">저장</button>\n      </div>\n    </article>\n  </section>\n  <section data-density=\"spacious\" aria-label=\"카드 spacious\">\n    <article class=\"ui-card\">\n      <div class=\"ui-card__head\">\n        <div>\n          <h3 class=\"ui-card__title\">3분기 보고서</h3>\n          <div class=\"ui-card__meta\">김하늘 · 3분 전 수정</div>\n        </div>\n        <span class=\"ui-badge ui-badge--success\"><span class=\"ui-badge__dot\"></span>게시됨</span>\n      </div>\n      <div class=\"ui-card__body\">매출과 방문자 수를 분기 기준으로 정리했습니다.</div>\n      <div class=\"ui-card__foot\">\n        <button type=\"button\" class=\"ui-btn ui-btn--text\">삭제</button>\n        <button type=\"button\" class=\"ui-btn ui-btn--primary\">저장</button>\n      </div>\n    </article>\n  </section>\n</div>",
     "shape": {
      "classes": [
       "ui-card"
      ],
      "attrs": []
     }
    },
    "Section/밀도 세 단계": {
     "component": "Section",
     "name": "밀도 세 단계",
     "title": "밀도 세 단계",
     "note": "절 제목(heading-section 15 · 17 · 20)이 카드 제목(heading-card 14 · 15 · 17)보다 크고, 머리와 본문 사이(gap-block)와 구분선 절의 선 아래 여백(gap-section)이 함께 바뀐다",
     "source": "<div class=\"ui-stack ui-stack--32\">\n  <section data-density=\"compact\" aria-label=\"절 compact\">\n    <div class=\"ui-stack ui-stack--section\">\n      <section class=\"ui-section\" aria-labelledby=\"dn-compact\">\n        <div class=\"ui-section__header\">\n          <div class=\"ui-section__heading\">\n            <div class=\"ui-section__titleline\">\n              <h2 class=\"ui-section__title\" id=\"dn-compact\">열린 항목</h2>\n              <span class=\"ui-section__count\">3</span>\n            </div>\n            <p class=\"ui-section__desc\">아직 끝나지 않은 일을 마감이 가까운 순서로 보여 줍니다.</p>\n          </div>\n          <div class=\"ui-section__actions\">\n            <button type=\"button\" class=\"ui-btn ui-btn--secondary ui-btn--sm\">항목 추가</button>\n          </div>\n        </div>\n        <article class=\"ui-card\">\n          <div class=\"ui-card__head\">\n            <h3 class=\"ui-card__title\">디자인 검토</h3>\n          </div>\n          <div class=\"ui-card__body\">10-17</div>\n        </article>\n      </section>\n      <section class=\"ui-section ui-section--divided\" aria-labelledby=\"dn2-compact\">\n        <div class=\"ui-section__header\">\n          <div class=\"ui-section__heading\">\n            <div class=\"ui-section__titleline\">\n              <h2 class=\"ui-section__title\" id=\"dn2-compact\">완료한 항목</h2>\n              <span class=\"ui-section__count\">12</span>\n            </div>\n          </div>\n        </div>\n        <article class=\"ui-card\">\n          <div class=\"ui-card__head\">\n            <h3 class=\"ui-card__title\">요구사항 정리</h3>\n          </div>\n          <div class=\"ui-card__body\">10-12</div>\n        </article>\n      </section>\n    </div>\n  </section>\n  <section data-density=\"regular\" aria-label=\"절 regular\">\n    <div class=\"ui-stack ui-stack--section\">\n      <section class=\"ui-section\" aria-labelledby=\"dn-regular\">\n        <div class=\"ui-section__header\">\n          <div class=\"ui-section__heading\">\n            <div class=\"ui-section__titleline\">\n              <h2 class=\"ui-section__title\" id=\"dn-regular\">열린 항목</h2>\n              <span class=\"ui-section__count\">3</span>\n            </div>\n            <p class=\"ui-section__desc\">아직 끝나지 않은 일을 마감이 가까운 순서로 보여 줍니다.</p>\n          </div>\n          <div class=\"ui-section__actions\">\n            <button type=\"button\" class=\"ui-btn ui-btn--secondary ui-btn--sm\">항목 추가</button>\n          </div>\n        </div>\n        <article class=\"ui-card\">\n          <div class=\"ui-card__head\">\n            <h3 class=\"ui-card__title\">디자인 검토</h3>\n          </div>\n          <div class=\"ui-card__body\">10-17</div>\n        </article>\n      </section>\n      <section class=\"ui-section ui-section--divided\" aria-labelledby=\"dn2-regular\">\n        <div class=\"ui-section__header\">\n          <div class=\"ui-section__heading\">\n            <div class=\"ui-section__titleline\">\n              <h2 class=\"ui-section__title\" id=\"dn2-regular\">완료한 항목</h2>\n              <span class=\"ui-section__count\">12</span>\n            </div>\n          </div>\n        </div>\n        <article class=\"ui-card\">\n          <div class=\"ui-card__head\">\n            <h3 class=\"ui-card__title\">요구사항 정리</h3>\n          </div>\n          <div class=\"ui-card__body\">10-12</div>\n        </article>\n      </section>\n    </div>\n  </section>\n  <section data-density=\"spacious\" aria-label=\"절 spacious\">\n    <div class=\"ui-stack ui-stack--section\">\n      <section class=\"ui-section\" aria-labelledby=\"dn-spacious\">\n        <div class=\"ui-section__header\">\n          <div class=\"ui-section__heading\">\n            <div class=\"ui-section__titleline\">\n              <h2 class=\"ui-section__title\" id=\"dn-spacious\">열린 항목</h2>\n              <span class=\"ui-section__count\">3</span>\n            </div>\n            <p class=\"ui-section__desc\">아직 끝나지 않은 일을 마감이 가까운 순서로 보여 줍니다.</p>\n          </div>\n          <div class=\"ui-section__actions\">\n            <button type=\"button\" class=\"ui-btn ui-btn--secondary ui-btn--sm\">항목 추가</button>\n          </div>\n        </div>\n        <article class=\"ui-card\">\n          <div class=\"ui-card__head\">\n            <h3 class=\"ui-card__title\">디자인 검토</h3>\n          </div>\n          <div class=\"ui-card__body\">10-17</div>\n        </article>\n      </section>\n      <section class=\"ui-section ui-section--divided\" aria-labelledby=\"dn2-spacious\">\n        <div class=\"ui-section__header\">\n          <div class=\"ui-section__heading\">\n            <div class=\"ui-section__titleline\">\n              <h2 class=\"ui-section__title\" id=\"dn2-spacious\">완료한 항목</h2>\n              <span class=\"ui-section__count\">12</span>\n            </div>\n          </div>\n        </div>\n        <article class=\"ui-card\">\n          <div class=\"ui-card__head\">\n            <h3 class=\"ui-card__title\">요구사항 정리</h3>\n          </div>\n          <div class=\"ui-card__body\">10-12</div>\n        </article>\n      </section>\n    </div>\n  </section>\n</div>",
     "shape": {
      "classes": [
       "ui-section",
       "ui-section--divided"
      ],
      "attrs": []
     }
    },
    "FormLayout/밀도 세 단계": {
     "component": "FormLayout",
     "name": "밀도 세 단계",
     "title": "밀도 세 단계",
     "note": "묶음 사이(gap-section)·칸 사이(gap-block)·이름표와 칸 사이(gap-tight)·입력 칸 높이(control-h)가 함께 바뀐다",
     "source": "<div class=\"ui-stack ui-stack--32\">\n  <section data-density=\"compact\" aria-label=\"폼 compact\">\n    <form class=\"ui-form-layout\" aria-label=\"프로필 편집 (compact)\" onsubmit=\"return false\">\n      <fieldset class=\"ui-form-layout__group\">\n        <legend class=\"ui-form-layout__legend\">기본 정보</legend>\n        <p class=\"ui-form-layout__desc\">이름과 이메일은 다른 멤버에게 보입니다.</p>\n        <div class=\"ui-field\">\n          <label class=\"ui-field__label\" for=\"dn-name-compact\">이름</label>\n          <input class=\"ui-input\" id=\"dn-name-compact\" type=\"text\" autocomplete=\"off\">\n        </div>\n        <div class=\"ui-field\">\n          <label class=\"ui-field__label\" for=\"dn-mail-compact\">이메일</label>\n          <input class=\"ui-input\" id=\"dn-mail-compact\" type=\"email\" autocomplete=\"off\" placeholder=\"name@example.com\" aria-describedby=\"dn-mail-h-compact\">\n          <div class=\"ui-field__help\" id=\"dn-mail-h-compact\">로그인과 알림에 쓰입니다.</div>\n        </div>\n      </fieldset>\n      <fieldset class=\"ui-form-layout__group\">\n        <legend class=\"ui-form-layout__legend\">권한</legend>\n        <p class=\"ui-form-layout__desc\">이 멤버가 할 수 있는 일을 정합니다.</p>\n        <div class=\"ui-field\">\n          <label class=\"ui-field__label\" for=\"dn-role-compact\">역할</label>\n          <div class=\"ui-select-wrap\">\n            <select class=\"ui-select\" id=\"dn-role-compact\">\n              <option>편집자</option>\n              <option>관리자</option>\n              <option>보기 전용</option>\n            </select>\n            <i class=\"ui-icon\" data-icon=\"caret-down\"></i>\n          </div>\n        </div>\n      </fieldset>\n      <div class=\"ui-form-layout__actions\">\n        <button type=\"reset\" class=\"ui-btn ui-btn--text\">취소</button>\n        <button type=\"submit\" class=\"ui-btn ui-btn--primary\">저장</button>\n      </div>\n    </form>\n  </section>\n  <section data-density=\"regular\" aria-label=\"폼 regular\">\n    <form class=\"ui-form-layout\" aria-label=\"프로필 편집 (regular)\" onsubmit=\"return false\">\n      <fieldset class=\"ui-form-layout__group\">\n        <legend class=\"ui-form-layout__legend\">기본 정보</legend>\n        <p class=\"ui-form-layout__desc\">이름과 이메일은 다른 멤버에게 보입니다.</p>\n        <div class=\"ui-field\">\n          <label class=\"ui-field__label\" for=\"dn-name-regular\">이름</label>\n          <input class=\"ui-input\" id=\"dn-name-regular\" type=\"text\" autocomplete=\"off\">\n        </div>\n        <div class=\"ui-field\">\n          <label class=\"ui-field__label\" for=\"dn-mail-regular\">이메일</label>\n          <input class=\"ui-input\" id=\"dn-mail-regular\" type=\"email\" autocomplete=\"off\" placeholder=\"name@example.com\" aria-describedby=\"dn-mail-h-regular\">\n          <div class=\"ui-field__help\" id=\"dn-mail-h-regular\">로그인과 알림에 쓰입니다.</div>\n        </div>\n      </fieldset>\n      <fieldset class=\"ui-form-layout__group\">\n        <legend class=\"ui-form-layout__legend\">권한</legend>\n        <p class=\"ui-form-layout__desc\">이 멤버가 할 수 있는 일을 정합니다.</p>\n        <div class=\"ui-field\">\n          <label class=\"ui-field__label\" for=\"dn-role-regular\">역할</label>\n          <div class=\"ui-select-wrap\">\n            <select class=\"ui-select\" id=\"dn-role-regular\">\n              <option>편집자</option>\n              <option>관리자</option>\n              <option>보기 전용</option>\n            </select>\n            <i class=\"ui-icon\" data-icon=\"caret-down\"></i>\n          </div>\n        </div>\n      </fieldset>\n      <div class=\"ui-form-layout__actions\">\n        <button type=\"reset\" class=\"ui-btn ui-btn--text\">취소</button>\n        <button type=\"submit\" class=\"ui-btn ui-btn--primary\">저장</button>\n      </div>\n    </form>\n  </section>\n  <section data-density=\"spacious\" aria-label=\"폼 spacious\">\n    <form class=\"ui-form-layout\" aria-label=\"프로필 편집 (spacious)\" onsubmit=\"return false\">\n      <fieldset class=\"ui-form-layout__group\">\n        <legend class=\"ui-form-layout__legend\">기본 정보</legend>\n        <p class=\"ui-form-layout__desc\">이름과 이메일은 다른 멤버에게 보입니다.</p>\n        <div class=\"ui-field\">\n          <label class=\"ui-field__label\" for=\"dn-name-spacious\">이름</label>\n          <input class=\"ui-input\" id=\"dn-name-spacious\" type=\"text\" autocomplete=\"off\">\n        </div>\n        <div class=\"ui-field\">\n          <label class=\"ui-field__label\" for=\"dn-mail-spacious\">이메일</label>\n          <input class=\"ui-input\" id=\"dn-mail-spacious\" type=\"email\" autocomplete=\"off\" placeholder=\"name@example.com\" aria-describedby=\"dn-mail-h-spacious\">\n          <div class=\"ui-field__help\" id=\"dn-mail-h-spacious\">로그인과 알림에 쓰입니다.</div>\n        </div>\n      </fieldset>\n      <fieldset class=\"ui-form-layout__group\">\n        <legend class=\"ui-form-layout__legend\">권한</legend>\n        <p class=\"ui-form-layout__desc\">이 멤버가 할 수 있는 일을 정합니다.</p>\n        <div class=\"ui-field\">\n          <label class=\"ui-field__label\" for=\"dn-role-spacious\">역할</label>\n          <div class=\"ui-select-wrap\">\n            <select class=\"ui-select\" id=\"dn-role-spacious\">\n              <option>편집자</option>\n              <option>관리자</option>\n              <option>보기 전용</option>\n            </select>\n            <i class=\"ui-icon\" data-icon=\"caret-down\"></i>\n          </div>\n        </div>\n      </fieldset>\n      <div class=\"ui-form-layout__actions\">\n        <button type=\"reset\" class=\"ui-btn ui-btn--text\">취소</button>\n        <button type=\"submit\" class=\"ui-btn ui-btn--primary\">저장</button>\n      </div>\n    </form>\n  </section>\n</div>",
     "shape": {
      "classes": [
       "ui-form-layout"
      ],
      "attrs": []
     }
    },
    "Page/쪽 머리 자리 넷과 밀도": {
     "component": "Page",
     "name": "쪽 머리 자리 넷과 밀도",
     "title": "쪽 머리 자리 넷과 밀도",
     "note": "경로 · 제목 줄(배지 · 동작) · 설명 · 메타 줄. 520px 미만에서 동작이 설명 아래로 내려간다",
     "source": "<div class=\"ui-page\" data-density=\"compact\">\n  <header class=\"ui-page-header\">\n    <nav class=\"ui-breadcrumb\" aria-label=\"경로 (compact)\">\n      <ol class=\"ui-breadcrumb__list\">\n        <li class=\"ui-breadcrumb__item\"><a class=\"ui-breadcrumb__link\" href=\"#\">주문</a><span class=\"ui-breadcrumb__sep\" aria-hidden=\"true\"><i class=\"ui-icon\" data-icon=\"caret-right\"></i></span></li>\n        <li class=\"ui-breadcrumb__item\"><span class=\"ui-breadcrumb__current\" aria-current=\"page\">목록</span></li>\n      </ol>\n    </nav>\n    <div class=\"ui-page-header__row\">\n      <h2 class=\"ui-page-header__title\">compact — 쪽 제목 20</h2>\n      <span class=\"ui-badge ui-badge--info\">미리보기</span>\n      <div class=\"ui-page-header__actions\">\n        <button type=\"button\" class=\"ui-btn ui-btn--secondary\">내보내기</button>\n        <button type=\"button\" class=\"ui-btn ui-btn--primary\"><i class=\"ui-icon\" data-icon=\"plus\"></i>새로 만들기</button>\n      </div>\n    </div>\n    <p class=\"ui-page-header__desc\">쪽 위 여백 24, 동작 단추 32, 쪽 머리 아래 24.</p>\n  </header>\n</div>\n<div class=\"ui-page\">\n  <header class=\"ui-page-header\">\n    <p class=\"ui-page-header__label\">기초</p>\n    <div class=\"ui-page-header__row\">\n      <h2 class=\"ui-page-header__title\">regular — 쪽 제목 26</h2>\n      <div class=\"ui-page-header__actions\">\n        <button type=\"button\" class=\"ui-btn ui-btn--secondary\">내보내기</button>\n        <button type=\"button\" class=\"ui-btn ui-btn--primary\"><i class=\"ui-icon\" data-icon=\"plus\"></i>새로 만들기</button>\n      </div>\n    </div>\n    <p class=\"ui-page-header__desc\">쪽 위 여백 32, 동작 단추 40, 쪽 머리 아래 32.</p>\n  </header>\n</div>\n<div class=\"ui-page\" data-density=\"spacious\">\n  <header class=\"ui-page-header\">\n    <p class=\"ui-page-header__label\">글</p>\n    <div class=\"ui-page-header__row\">\n      <h2 class=\"ui-page-header__title\">spacious — 쪽 제목 36</h2>\n    </div>\n    <p class=\"ui-page-header__desc\">쪽 위 여백 48, 설명 17/28. 동작은 설명 아래 줄에 둔다.</p>\n    <div class=\"ui-page-header__actions\">\n      <button type=\"button\" class=\"ui-btn ui-btn--primary\">구독하기</button>\n    </div>\n    <div class=\"ui-page-header__meta\"><span>디자인 시스템 문서</span><span aria-hidden=\"true\">·</span><time datetime=\"2026-12-07\">2026년 12월 7일</time></div>\n  </header>\n</div>",
     "shape": {
      "classes": [
       "ui-page",
       "ui-page-header"
      ],
      "attrs": []
     }
    },
    "Page/앱 틀 안의 읽는 쪽": {
     "component": "Page",
     "name": "앱 틀 안의 읽는 쪽",
     "title": "앱 틀 안의 읽는 쪽",
     "note": "AppShell + ui-page[data-frame=\"read\"][data-width=\"fill\"]. 쪽 안쪽 폭이 896px 이상이면 목차가 본문 폭 오른쪽 끝에 붙고, 본문 칸이 남는 폭을 받는다(오른쪽만 비지 않게)",
     "source": "<div class=\"ui-app-shell\" data-ui=\"app-shell\">\n  <a class=\"ui-app-shell__skip\" href=\"#pf-read-main\">본문으로 건너뛰기</a>\n  <div class=\"ui-app-shell__grid\">\n    <div class=\"ui-app-shell__side\">\n      <nav class=\"ui-sidebar\" data-ui=\"sidebar\" aria-label=\"문서 탐색\">\n        <p class=\"ui-sidebar__brand\">Armatura</p>\n        <div class=\"ui-sidebar__group\">\n          <p class=\"ui-sidebar__group-title\">기초</p>\n          <ul class=\"ui-sidebar__list\">\n            <li><a class=\"ui-sidebar__item\" href=\"#\"><span class=\"ui-sidebar__label\">색</span></a></li>\n            <li><a class=\"ui-sidebar__item\" href=\"#\"><span class=\"ui-sidebar__label\">글자</span></a></li>\n            <li><a class=\"ui-sidebar__item\" href=\"#\" aria-current=\"page\"><span class=\"ui-sidebar__label\">간격과 밀도</span></a></li>\n            <li><a class=\"ui-sidebar__item\" href=\"#\"><span class=\"ui-sidebar__label\">레이아웃</span></a></li>\n          </ul>\n        </div>\n      </nav>\n    </div>\n    <header class=\"ui-app-shell__top\">\n      <button type=\"button\" class=\"ui-btn ui-btn--ghost ui-btn--icon ui-app-shell__menu\" data-ui-open=\"pf-read-nav\" aria-label=\"메뉴 열기\" aria-haspopup=\"dialog\"><i class=\"ui-icon\" data-icon=\"list\"></i></button>\n      <div class=\"ui-app-shell__spacer\"></div>\n      <div class=\"ui-app-shell__actions\"><a class=\"ui-btn ui-btn--text\" href=\"#\">변경 기록</a></div>\n    </header>\n    <main class=\"ui-app-shell__main\" id=\"pf-read-main\" tabindex=\"-1\">\n      <div class=\"ui-page\" data-frame=\"read\" data-width=\"fill\">\n        <header class=\"ui-page-header\">\n          <nav class=\"ui-breadcrumb\" aria-label=\"경로\">\n            <ol class=\"ui-breadcrumb__list\">\n              <li class=\"ui-breadcrumb__item\"><a class=\"ui-breadcrumb__link\" href=\"#\">기초</a><span class=\"ui-breadcrumb__sep\" aria-hidden=\"true\"><i class=\"ui-icon\" data-icon=\"caret-right\"></i></span></li>\n              <li class=\"ui-breadcrumb__item\"><span class=\"ui-breadcrumb__current\" aria-current=\"page\">간격과 밀도</span></li>\n            </ol>\n          </nav>\n          <div class=\"ui-page-header__row\">\n            <h1 class=\"ui-page-header__title\">간격과 밀도</h1>\n          </div>\n          <p class=\"ui-page-header__desc\">간격은 숫자가 아니라 요소가 어느 그릇 안에 있느냐로 고른다. 사이트 최상위 요소에 data-density 하나를 달면 간격·여백·글자·조작 높이가 함께 바뀐다.</p>\n        </header>\n        <div class=\"ui-page__body\">\n          <section class=\"ui-section\" aria-labelledby=\"pf-s1\">\n            <div class=\"ui-section__header\">\n              <h2 class=\"ui-section__title\" id=\"pf-s1\">그릇이 간격을 정한다</h2>\n            </div>\n            <div class=\"ui-prose\">\n              <p>역할은 요소가 어느 그릇 안에 있느냐로 정해진다. 줄 안은 <code>gap-item</code>, 상자 안은 <code>gap-group</code>, 절 안은 <code>gap-block</code>, 쪽 안은 <code>gap-section</code>이다.</p>\n              <p>절 안 덩어리 사이와 쪽 안 덩어리 사이는 모든 밀도와 모든 폭에서 1:2다. 두 값이 비슷하면 모든 것이 고르게 떠서 답답해 보인다.</p>\n            </div>\n          </section>\n          <section class=\"ui-section\" aria-labelledby=\"pf-s2\">\n            <div class=\"ui-section__header\">\n              <h2 class=\"ui-section__title\" id=\"pf-s2\">밀도 셋</h2>\n            </div>\n            <div class=\"ui-table-wrap\">\n              <table class=\"ui-table\">\n                <caption class=\"ui-sr-only\">밀도별 값</caption>\n                <thead>\n                  <tr>\n                    <th scope=\"col\">값</th>\n                    <th scope=\"col\" class=\"ui-table__num\">compact</th>\n                    <th scope=\"col\" class=\"ui-table__num\">regular</th>\n                    <th scope=\"col\" class=\"ui-table__num\">spacious</th>\n                  </tr>\n                </thead>\n                <tbody>\n                  <tr>\n                    <td class=\"ui-table__primary\">절 안 / 쪽 안 간격</td>\n                    <td class=\"ui-table__num\">12 / 24</td>\n                    <td class=\"ui-table__num\">16 / 32</td>\n                    <td class=\"ui-table__num\">24 / 48</td>\n                  </tr>\n                  <tr>\n                    <td class=\"ui-table__primary\">표 행 높이</td>\n                    <td class=\"ui-table__num\">33</td>\n                    <td class=\"ui-table__num\">45</td>\n                    <td class=\"ui-table__num\">55</td>\n                  </tr>\n                  <tr>\n                    <td class=\"ui-table__primary\">본문 ↔ 옆 칸</td>\n                    <td class=\"ui-table__num\">32</td>\n                    <td class=\"ui-table__num\">48</td>\n                    <td class=\"ui-table__num\">64</td>\n                  </tr>\n                </tbody>\n              </table>\n            </div>\n          </section>\n          <section class=\"ui-section\" aria-labelledby=\"pf-s3\">\n            <div class=\"ui-section__header\">\n              <h2 class=\"ui-section__title\" id=\"pf-s3\">읽는 쪽 틀</h2>\n            </div>\n            <div class=\"ui-prose\">\n              <p>본문과 옆 칸을 한 묶음으로 만들어 시작선에 붙인다. 본문은 680px에서 멈추고, 옆 칸은 본문 오른쪽 끝에서 <code>gap-aside</code>만큼 떨어진다.</p>\n              <p>쪽 안쪽 폭이 896px보다 좁으면 옆 칸이 본문 위의 접힌 목차가 된다.</p>\n            </div>\n          </section>\n        </div>\n        <aside class=\"ui-page__aside\">\n          <nav class=\"ui-toc ui-toc--sticky\" data-ui=\"toc\" aria-label=\"이 쪽 목차\">\n            <p class=\"ui-toc__title\">이 쪽 목차</p>\n            <ol class=\"ui-toc__list\">\n              <li><a class=\"ui-toc__link\" href=\"#pf-s1\">그릇이 간격을 정한다</a></li>\n              <li><a class=\"ui-toc__link\" href=\"#pf-s2\">밀도 셋</a></li>\n              <li><a class=\"ui-toc__link\" href=\"#pf-s3\">읽는 쪽 틀</a></li>\n            </ol>\n          </nav>\n        </aside>\n      </div>\n    </main>\n  </div>\n  <dialog class=\"ui-overlay ui-overlay--drawer ui-app-shell__drawer\" id=\"pf-read-nav\" data-ui=\"drawer\" aria-label=\"문서 탐색\">\n    <section class=\"ui-drawer ui-drawer--left\">\n      <div class=\"ui-drawer__head\">\n        <h2 class=\"ui-drawer__title\">Armatura</h2>\n        <button type=\"button\" class=\"ui-drawer__close\" data-ui-close aria-label=\"메뉴 닫기\"><i class=\"ui-icon\" data-icon=\"x\"></i></button>\n      </div>\n      <div class=\"ui-drawer__body\">\n        <nav class=\"ui-sidebar\" data-ui=\"sidebar\" aria-label=\"문서 탐색\">\n          <div class=\"ui-sidebar__group\">\n            <p class=\"ui-sidebar__group-title\">기초</p>\n            <ul class=\"ui-sidebar__list\">\n              <li><a class=\"ui-sidebar__item\" href=\"#\"><span class=\"ui-sidebar__label\">색</span></a></li>\n              <li><a class=\"ui-sidebar__item\" href=\"#\"><span class=\"ui-sidebar__label\">글자</span></a></li>\n              <li><a class=\"ui-sidebar__item\" href=\"#\" aria-current=\"page\"><span class=\"ui-sidebar__label\">간격과 밀도</span></a></li>\n              <li><a class=\"ui-sidebar__item\" href=\"#\"><span class=\"ui-sidebar__label\">레이아웃</span></a></li>\n            </ul>\n          </div>\n        </nav>\n      </div>\n    </section>\n  </dialog>\n</div>",
     "shape": {
      "classes": [
       "ui-page",
       "ui-page-header"
      ],
      "attrs": [
       "data-frame=\"read\"",
       "data-width=\"fill\"",
       "data-ui=app-shell",
       "data-ui=sidebar",
       "data-ui=toc",
       "data-ui=drawer"
      ]
     }
    },
    "Page/상단 막대 사이트의 한 열 쪽": {
     "component": "Page",
     "name": "상단 막대 사이트의 한 열 쪽",
     "title": "상단 막대 사이트의 한 열 쪽",
     "note": "TopNav + ui-page(data-frame 없음 = content). 상표와 쪽 제목이 같은 세로선에서 시작한다",
     "source": "<header class=\"ui-top-nav\" data-ui=\"top-nav\">\n  <div class=\"ui-top-nav__inner\">\n    <button type=\"button\" class=\"ui-btn ui-btn--ghost ui-btn--icon ui-top-nav__toggle\" data-ui-open=\"pf-content-menu\" aria-label=\"메뉴 열기\" aria-haspopup=\"dialog\" aria-expanded=\"false\"><i class=\"ui-icon\" data-icon=\"list\"></i></button>\n    <a class=\"ui-top-nav__brand\" href=\"#\">Armatura</a>\n    <nav class=\"ui-top-nav__links\" aria-label=\"주요 메뉴\">\n      <a class=\"ui-top-nav__link\" href=\"#\">시작하기</a>\n      <a class=\"ui-top-nav__link\" href=\"#\" aria-current=\"page\">컴포넌트</a>\n      <a class=\"ui-top-nav__link\" href=\"#\">변경 기록</a>\n    </nav>\n  </div>\n</header>\n<main class=\"ui-page\">\n  <header class=\"ui-page-header\">\n    <div class=\"ui-page-header__row\">\n      <h1 class=\"ui-page-header__title\">배치 부품</h1>\n      <span class=\"ui-badge\">4</span>\n      <div class=\"ui-page-header__actions\">\n        <a class=\"ui-btn ui-btn--text\" href=\"#\">README 열기</a>\n        <button type=\"button\" class=\"ui-btn ui-btn--secondary\">묶음 내려받기</button>\n      </div>\n    </div>\n    <p class=\"ui-page-header__desc\">화면을 조립하는 틀이다. 간격은 부모의 gap 으로 주고, 요소마다 margin 을 주지 않는다.</p>\n  </header>\n  <div class=\"ui-grid ui-grid--auto\" style=\"--_min: 240px\">\n    <article class=\"ui-card\">\n      <h2 class=\"ui-card__title\">Stack</h2>\n      <div class=\"ui-card__body\">자식을 세로로 쌓고 간격을 부모의 gap 으로 준다.</div>\n    </article>\n    <article class=\"ui-card\">\n      <h2 class=\"ui-card__title\">Cluster</h2>\n      <div class=\"ui-card__body\">자식을 가로로 놓다가 폭이 모자라면 다음 줄로 내린다.</div>\n    </article>\n    <article class=\"ui-card\">\n      <h2 class=\"ui-card__title\">Grid</h2>\n      <div class=\"ui-card__body\">열 격자다. 열 사이는 절 안 간격이다.</div>\n    </article>\n    <article class=\"ui-card\">\n      <h2 class=\"ui-card__title\">Page</h2>\n      <div class=\"ui-card__body\">쪽의 여백과 큰 덩어리 사이 간격을 준다.</div>\n    </article>\n  </div>\n</main>\n<dialog class=\"ui-mobile-menu\" id=\"pf-content-menu\" data-ui=\"mobile-menu\" aria-label=\"메뉴\">\n  <div class=\"ui-mobile-menu__panel\">\n    <div class=\"ui-mobile-menu__head\">\n      <p class=\"ui-mobile-menu__title\">Armatura</p>\n      <button type=\"button\" class=\"ui-btn ui-btn--ghost ui-btn--icon\" data-ui-close aria-label=\"메뉴 닫기\"><i class=\"ui-icon\" data-icon=\"x\"></i></button>\n    </div>\n    <nav class=\"ui-mobile-menu__body\" aria-label=\"전체 메뉴\">\n      <ul class=\"ui-mobile-menu__list\">\n        <li><a class=\"ui-mobile-menu__link\" href=\"#\">시작하기<i class=\"ui-icon\" data-icon=\"caret-right\"></i></a></li>\n        <li><a class=\"ui-mobile-menu__link\" href=\"#\" aria-current=\"page\">컴포넌트<i class=\"ui-icon\" data-icon=\"caret-right\"></i></a></li>\n        <li><a class=\"ui-mobile-menu__link\" href=\"#\">변경 기록<i class=\"ui-icon\" data-icon=\"caret-right\"></i></a></li>\n      </ul>\n    </nav>\n  </div>\n</dialog>",
     "shape": {
      "classes": [
       "ui-page",
       "ui-page-header"
      ],
      "attrs": [
       "data-ui=top-nav",
       "data-ui=mobile-menu"
      ]
     }
    },
    "Page/왼쪽 탐색이 있는 문서 사이트": {
     "component": "Page",
     "name": "왼쪽 탐색이 있는 문서 사이트",
     "title": "왼쪽 탐색이 있는 문서 사이트",
     "note": "TopNav --full + ui-page-shell + 읽는 쪽. 탐색 항목 글자가 상표와 같은 x에서 시작한다",
     "source": "<header class=\"ui-top-nav ui-top-nav--full\" data-ui=\"top-nav\">\n  <div class=\"ui-top-nav__inner\">\n    <button type=\"button\" class=\"ui-btn ui-btn--ghost ui-btn--icon ui-top-nav__toggle\" data-ui-open=\"pf-shell-menu\" aria-label=\"메뉴 열기\" aria-haspopup=\"dialog\" aria-expanded=\"false\"><i class=\"ui-icon\" data-icon=\"list\"></i></button>\n    <a class=\"ui-top-nav__brand\" href=\"#\">Armatura</a>\n    <nav class=\"ui-top-nav__links\" aria-label=\"주요 메뉴\">\n      <a class=\"ui-top-nav__link\" href=\"#\" aria-current=\"page\">문서</a>\n      <a class=\"ui-top-nav__link\" href=\"#\">변경 기록</a>\n    </nav>\n  </div>\n</header>\n<div class=\"ui-page-shell\">\n  <nav class=\"ui-page-shell__nav\" aria-label=\"문서 탐색\">\n    <div class=\"ui-sidebar\" data-ui=\"sidebar\">\n      <div class=\"ui-sidebar__group\">\n        <p class=\"ui-sidebar__group-title\">시작</p>\n        <ul class=\"ui-sidebar__list\">\n          <li><a class=\"ui-sidebar__item\" href=\"#\"><span class=\"ui-sidebar__label\">시작하기</span></a></li>\n          <li><a class=\"ui-sidebar__item\" href=\"#\" aria-current=\"page\"><span class=\"ui-sidebar__label\">쪽 틀 고르기</span></a></li>\n          <li><a class=\"ui-sidebar__item\" href=\"#\"><span class=\"ui-sidebar__label\">밀도 고르기</span></a></li>\n        </ul>\n      </div>\n    </div>\n  </nav>\n  <main class=\"ui-page\" data-frame=\"read\">\n    <header class=\"ui-page-header\">\n      <p class=\"ui-page-header__label\">시작</p>\n      <div class=\"ui-page-header__row\">\n        <h1 class=\"ui-page-header__title\">쪽 틀 고르기</h1>\n      </div>\n      <p class=\"ui-page-header__desc\">겉 틀은 AppShell · TopNav · ui-page-shell 중 무엇을 쓰느냐로 정하고, 본문 배치는 data-frame 으로 고른다.</p>\n    </header>\n    <div class=\"ui-page__body\">\n      <section class=\"ui-section\" aria-labelledby=\"pf-t1\">\n        <div class=\"ui-section__header\">\n          <h2 class=\"ui-section__title\" id=\"pf-t1\">본문 배치 셋</h2>\n        </div>\n        <div class=\"ui-prose\">\n          <p><code>content</code>는 한 열이고 표·격자가 쪽 끝선까지 간다. <code>read</code>는 글 본문 680px와 옆 칸 240px다. <code>bands</code>는 화면 폭 띠를 쌓는다.</p>\n        </div>\n      </section>\n    </div>\n  </main>\n</div>\n<dialog class=\"ui-overlay ui-overlay--drawer\" id=\"pf-shell-menu\" data-ui=\"drawer\" aria-label=\"문서 탐색\">\n  <section class=\"ui-drawer ui-drawer--left\">\n    <div class=\"ui-drawer__head\">\n      <h2 class=\"ui-drawer__title\">Armatura</h2>\n      <button type=\"button\" class=\"ui-drawer__close\" data-ui-close aria-label=\"메뉴 닫기\"><i class=\"ui-icon\" data-icon=\"x\"></i></button>\n    </div>\n    <div class=\"ui-drawer__body\">\n      <nav class=\"ui-sidebar\" data-ui=\"sidebar\" aria-label=\"문서 탐색\">\n        <div class=\"ui-sidebar__group\">\n          <p class=\"ui-sidebar__group-title\">시작</p>\n          <ul class=\"ui-sidebar__list\">\n            <li><a class=\"ui-sidebar__item\" href=\"#\"><span class=\"ui-sidebar__label\">시작하기</span></a></li>\n            <li><a class=\"ui-sidebar__item\" href=\"#\" aria-current=\"page\"><span class=\"ui-sidebar__label\">쪽 틀 고르기</span></a></li>\n            <li><a class=\"ui-sidebar__item\" href=\"#\"><span class=\"ui-sidebar__label\">밀도 고르기</span></a></li>\n          </ul>\n        </div>\n      </nav>\n    </div>\n  </section>\n</dialog>",
     "shape": {
      "classes": [
       "ui-page-shell",
       "ui-page",
       "ui-page-header"
      ],
      "attrs": [
       "data-frame=\"read\"",
       "data-ui=top-nav",
       "data-ui=sidebar",
       "data-ui=drawer"
      ]
     }
    },
    "Page/띠 쪽": {
     "component": "Page",
     "name": "띠 쪽",
     "title": "띠 쪽",
     "note": "ui-page[data-frame=\"bands\"] + ui-band. 바탕이 같은 띠가 이어지면 둘째 띠의 위 여백을 접는다",
     "source": "<main class=\"ui-page\" data-frame=\"bands\">\n  <section class=\"ui-band\" aria-labelledby=\"pf-b1\">\n    <header class=\"ui-page-header\">\n      <div class=\"ui-page-header__row\">\n        <h2 class=\"ui-page-header__title\" id=\"pf-b1\">사이트 성격에 맞춘 밀도</h2>\n      </div>\n      <p class=\"ui-page-header__desc\">행을 훑고 고치는 업무 화면은 compact, 문서와 소비자 앱은 regular, 읽는 글과 랜딩은 spacious 다.</p>\n      <div class=\"ui-page-header__actions\"><a class=\"ui-btn ui-btn--primary\" href=\"#\">밀도 고르기</a></div>\n    </header>\n  </section>\n  <section class=\"ui-band\" aria-labelledby=\"pf-b2\">\n    <header class=\"ui-page-header\">\n      <div class=\"ui-page-header__row\">\n        <h2 class=\"ui-page-header__title\" id=\"pf-b2\">본문 폭은 밀도와 무관하다</h2>\n      </div>\n      <p class=\"ui-page-header__desc\">본문 폭(content-max 1200)과 읽는 폭(measure 680)은 세 밀도에서 같다.</p>\n    </header>\n  </section>\n  <section class=\"ui-band ui-band--subtle\" aria-labelledby=\"pf-b3\">\n    <header class=\"ui-page-header\">\n      <div class=\"ui-page-header__row\">\n        <h2 class=\"ui-page-header__title\" id=\"pf-b3\">44px 규칙은 밀도보다 먼저다</h2>\n      </div>\n      <p class=\"ui-page-header__desc\">손가락 화면과 600px 미만에서는 글자 조작 요소와 행이 44px 이상이 된다.</p>\n    </header>\n  </section>\n</main>",
     "shape": {
      "classes": [
       "ui-page",
       "ui-band",
       "ui-page-header",
       "ui-band--subtle"
      ],
      "attrs": [
       "data-frame=\"bands\""
      ]
     }
    }
   }
  }
 }
};
