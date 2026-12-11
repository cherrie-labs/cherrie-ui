/* build.py 가 만든 파일. 손으로 고치지 않는다 — 디자인 시스템을 바꾸면
   python3 examples/sample-site/system/build.py 를 다시 실행한다. */
window.SystemData = {
 "repo": {
  "name": "yjun1806/armatura",
  "url": "https://github.com/yjun1806/armatura",
  "pages": "https://yjun1806.github.io/armatura/"
 },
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
   "usage": "키 단추(`cherrie-btn--key`)의 바탕. 상세 화면에 하나뿐인 결정적 동작(결제하기·가입하기)에만 쓴다. 목록·설정·폼 등 일반 화면의 주 단추는 `accent`(검정)다. 그 위 글자는 `text-on-key`.",
   "summary": "키 단추(`cherrie-btn--key`)의 바탕. 상세 화면에 하나뿐인 결정적 동작에만 쓴다.",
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
      "usage": "랜딩 첫 제목. 한 화면에 하나만. 640px 미만 화면에서는 좁은 화면의 `display`와 같은 31px / 38px로 내린다. 그래야 390 폭에서 열 자리 숫자·짧은 제목이 한 글자만 다음 줄로 넘어가지 않고, 쪽 제목보다 커지지 않는다.",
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
      "usage": "답 숫자를 담은 화면 제목(「오늘 출고할 주문 9건」)·첫 화면의 큰 숫자. 숫자에는 `tabular-nums`를 켠다. 640px 미만 화면에서는 31px / 38px.",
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
      "usage": "화면 제목 h1. 640px 미만 화면에서는 24px / 32px.",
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
      "usage": "대화상자·서랍 제목, 큰 절 제목. 640px 미만 화면에서는 18px / 26px, 굵기 600, 자간 -0.01em.",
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
      "usage": "카드 제목·상단 바 제목. 640px 미만 화면에서는 17px / 24px(좁은 폭 본문 16px보다 크다).",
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
      "usage": "절 제목·차트 제목·알림 상자 제목. 640px 미만 화면에서는 17px / 24px 로 올려 좁은 폭 본문(16px)보다 작아지지 않는다.",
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
      "usage": "기본 본문·입력 칸 글자. 640px 미만 화면에서는 16px / 24px.",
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
      "usage": "표 셀·도움말·보조 설명. 640px 미만 화면에서는 14px / 20px.",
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
    "usage": "사진 안쪽 1px 고리. 밝은 사진이 흰 바탕에 녹지 않게 사진 틀(`.cherrie-aspect::after`) 위에 그린다. 떠 있는 정도를 나타내는 그림자가 아니다."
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
    "value": "640px",
    "usage": "이보다 좁으면 휴대폰 크기 화면이다(`max-width: 639.98px`). 한 열로 쌓는다."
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
    "value": "1280px",
    "usage": "넓은 화면. 본문은 `content-max`에서 멈춘다."
   }
  ]
 },
 "density": {
  "note": "사이트 최상위 요소(`<html>`)에 `data-density=\"<id>\"`를 단다. 속성이 없으면 `default` 단계다. 안쪽 상자에 다시 달면 그 상자 안만 바뀐다(섬). 섬은 쪽 여백 역할(`scope: page`인 `page-gutter`·`page-pad-*`)을 다시 선언하지 않고 바깥 값을 물려받는다. 그 역할은 `<html>`과 `.cherrie-page`에 단 `data-density`만 따른다. 역할 토큰은 원시 토큰을 가리키고, 부품과 제품 CSS는 역할 토큰을 읽는다. 제품 CSS는 역할 토큰 값을 다시 선언하지 않는다.",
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
    "query": "(pointer: coarse), (max-width: 639.98px)",
    "usage": "손가락 화면과 640px 미만. 역할의 `touch` 값을 쓴다."
   },
   "typeNarrow": {
    "query": "(max-width: 639.98px)",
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
    ".cherrie-dialog",
    ".cherrie-drawer",
    ".cherrie-overlay",
    ".cherrie-bottom-sheet",
    ".cherrie-popover",
    ".cherrie-menu",
    ".cherrie-listbox",
    ".cherrie-command-palette",
    ".cherrie-toast",
    ".cherrie-hover-card",
    ".cherrie-tooltip",
    ".cherrie-context-menu",
    ".cherrie-mobile-menu",
    ".cherrie-overflow__panel"
   ],
   "outsideBase": [
    ".cherrie-dialog",
    ".cherrie-drawer",
    ".cherrie-toast",
    ".cherrie-tooltip",
    ".cherrie-context-menu"
   ],
   "outsideBaseUsage": "00-base.css 목록 밖에서 뜨는 면. `cherrie-dialog`·`cherrie-drawer`는 `dialog.cherrie-overlay` 안의 상자이고, 토스트·툴팁·컨텍스트 메뉴는 자기 CSS로 띄운다."
  },
  "frames": {
   "read": {
    "usage": "읽는 쪽 틀(`.cherrie-page[data-frame=\"read\"]`) 안에서 다시 선언하는 글자 역할. 값이 역할 이름이면 그 역할을 가리키고, 글자 스타일 이름이면 그 스타일이다. 쪽 머리 설명은 본문(`copy-prose`)과 같은 크기로 둔다. `regular`의 표 칸은 `body`로 올려 본문 아래 두 단계로 내려가지 않게 한다. 절 제목은 읽는 글 h2(`heading-prose-2`)와 같게 두어, `Section`으로 짠 절과 마크다운 절의 제목이 같은 크기가 된다. `compact`는 쪽 제목(`heading-2`)과 같아지므로 자기 절 제목을 그대로 쓴다. `build_tokens.py`가 이 값으로 `.cherrie-page[data-frame=\"read\"]` 블록과 도움 변수 `--cherrie-read-<역할>`을 내고, 검사 5·7이 그 블록을 따라가 본다.",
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
   "usage": "폭을 바꾸는 속성. `<html data-width=\"read\">`는 사이트 전체를 읽는 사이트로 만들어 `content-max`를 `read-max`로 줄인다. `cherrie-page`에 단 `data-width=\"full\"`은 그 쪽만 `content-max`를 없앤다.",
   "rules": [
    {
     "selector": ":root[data-width=\"read\"]",
     "values": {
      "content-max": "var(--read-max)"
     }
    },
    {
     "selector": ".cherrie-page[data-width=\"full\"]",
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
    "usage": "쪽 좌우 여백. 시작선과 쪽 끝선을 정한다. 640px 미만에서 표·목록·요약 묶음이 화면 끝까지 붙을 때 이 값만큼 음수 여백을 쓰고, 행 글자가 쪽 제목과 같은 선에 선다.",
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
    "usage": "화면 기본 본문(`cherrie-text`, 폼 설명).",
    "values": {
     "compact": "body",
     "regular": "body",
     "spacious": "body-lg"
    }
   },
   {
    "name": "copy-prose",
    "kind": "type",
    "usage": "읽는 글(`cherrie-prose`).",
    "values": {
     "compact": "body",
     "regular": "body-lg",
     "spacious": "body-xl"
    }
   },
   {
    "name": "copy-lead",
    "kind": "type",
    "usage": "쪽 머리 설명(`cherrie-heading__desc`), 띠 소개 문단.",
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
    "usage": "카드 본문(`cherrie-card__body`).",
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
    "usage": "절 제목(`cherrie-section__title`).",
    "values": {
     "compact": "section-title",
     "regular": "title-lg",
     "spacious": "heading-2"
    }
   },
   {
    "name": "heading-card",
    "kind": "type",
    "usage": "카드 제목(`cherrie-card__title`).",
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
    },
    {
     "site": "cloud",
     "name": "띄움",
     "pages": [
      {
       "file": "index.html",
       "title": "띄움"
      },
      {
       "file": "pricing.html",
       "title": "요금제"
      },
      {
       "file": "service.html",
       "title": "배포"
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
    },
    {
     "site": "cloud",
     "name": "띄움",
     "pages": [
      {
       "file": "pricing.html",
       "title": "요금제"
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
    },
    {
     "site": "cloud",
     "name": "띄움",
     "pages": [
      {
       "file": "index.html",
       "title": "띄움"
      },
      {
       "file": "pricing.html",
       "title": "요금제"
      },
      {
       "file": "service.html",
       "title": "배포"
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
    },
    {
     "site": "cloud",
     "name": "띄움",
     "pages": [
      {
       "file": "index.html",
       "title": "띄움"
      },
      {
       "file": "service.html",
       "title": "배포"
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
    },
    {
     "site": "cloud",
     "name": "띄움",
     "pages": [
      {
       "file": "index.html",
       "title": "띄움"
      },
      {
       "file": "pricing.html",
       "title": "요금제"
      },
      {
       "file": "service.html",
       "title": "배포"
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
    },
    {
     "site": "cloud",
     "name": "띄움",
     "pages": [
      {
       "file": "index.html",
       "title": "띄움"
      },
      {
       "file": "service.html",
       "title": "배포"
      }
     ]
    }
   ]
  },
  {
   "name": "Container",
   "group": "Layout",
   "summary": "본문 폭을 제한하고 가운데에 놓는 상자다. 좌우 여백은 「쪽 여백(`--cherrie-page-gutter`)」과 「본문 최대 폭(`content-max`, 1200px)을 넘는 만큼의 절반」 중 큰 값이다. 그래서 안쪽 폭은 넓은 화면에서 1200px이고, 좁은 화면에서는 쪽 여백만 남는다.",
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
    },
    {
     "site": "cloud",
     "name": "띄움",
     "pages": [
      {
       "file": "index.html",
       "title": "띄움"
      },
      {
       "file": "pricing.html",
       "title": "요금제"
      },
      {
       "file": "service.html",
       "title": "배포"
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
    },
    {
     "site": "cloud",
     "name": "띄움",
     "pages": [
      {
       "file": "index.html",
       "title": "띄움"
      },
      {
       "file": "pricing.html",
       "title": "요금제"
      },
      {
       "file": "service.html",
       "title": "배포"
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
    },
    {
     "site": "cloud",
     "name": "띄움",
     "pages": [
      {
       "file": "pricing.html",
       "title": "요금제"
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
    },
    {
     "site": "cloud",
     "name": "띄움",
     "pages": [
      {
       "file": "index.html",
       "title": "띄움"
      },
      {
       "file": "pricing.html",
       "title": "요금제"
      },
      {
       "file": "service.html",
       "title": "배포"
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
   "summary": "글 안에서 다른 곳으로 이어 주는 링크. 색은 `accent-text`이고 밑줄은 늘 긋는다. 평소 밑줄은 옅은 `border-hover`이고, 올리면 글자색으로 진해진다.",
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
    },
    {
     "site": "cloud",
     "name": "띄움",
     "pages": [
      {
       "file": "index.html",
       "title": "띄움"
      }
     ]
    }
   ]
  },
  {
   "name": "Page",
   "group": "Layout",
   "summary": "쪽의 위·아래·좌우 여백과 큰 덩어리 사이 간격을 주는 쪽 틀(`cherrie-page`)이다. 같은 폴더에 쪽 머리(`cherrie-page-header`)·띠(`cherrie-band`)·왼쪽 탐색 틀(`cherrie-page-shell`)이 있다.",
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
    },
    {
     "site": "cloud",
     "name": "띄움",
     "pages": [
      {
       "file": "index.html",
       "title": "띄움"
      },
      {
       "file": "pricing.html",
       "title": "요금제"
      },
      {
       "file": "service.html",
       "title": "배포"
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
    },
    {
     "site": "cloud",
     "name": "띄움",
     "pages": [
      {
       "file": "index.html",
       "title": "띄움"
      },
      {
       "file": "service.html",
       "title": "배포"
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
    },
    {
     "site": "cloud",
     "name": "띄움",
     "pages": [
      {
       "file": "index.html",
       "title": "띄움"
      },
      {
       "file": "pricing.html",
       "title": "요금제"
      },
      {
       "file": "service.html",
       "title": "배포"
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
    },
    {
     "site": "cloud",
     "name": "띄움",
     "pages": [
      {
       "file": "index.html",
       "title": "띄움"
      },
      {
       "file": "pricing.html",
       "title": "요금제"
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
    },
    {
     "site": "cloud",
     "name": "띄움",
     "pages": [
      {
       "file": "index.html",
       "title": "띄움"
      },
      {
       "file": "service.html",
       "title": "배포"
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
    },
    {
     "site": "cloud",
     "name": "띄움",
     "pages": [
      {
       "file": "index.html",
       "title": "띄움"
      },
      {
       "file": "pricing.html",
       "title": "요금제"
      },
      {
       "file": "service.html",
       "title": "배포"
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
    },
    {
     "site": "cloud",
     "name": "띄움",
     "pages": [
      {
       "file": "index.html",
       "title": "띄움"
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
    },
    {
     "site": "cloud",
     "name": "띄움",
     "pages": [
      {
       "file": "service.html",
       "title": "배포"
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
    },
    {
     "site": "cloud",
     "name": "띄움",
     "pages": [
      {
       "file": "index.html",
       "title": "띄움"
      },
      {
       "file": "pricing.html",
       "title": "요금제"
      },
      {
       "file": "service.html",
       "title": "배포"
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
    },
    {
     "site": "cloud",
     "name": "띄움",
     "pages": [
      {
       "file": "index.html",
       "title": "띄움"
      },
      {
       "file": "pricing.html",
       "title": "요금제"
      },
      {
       "file": "service.html",
       "title": "배포"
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
    },
    {
     "site": "cloud",
     "name": "띄움",
     "pages": [
      {
       "file": "index.html",
       "title": "띄움"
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
    },
    {
     "site": "cloud",
     "name": "띄움",
     "pages": [
      {
       "file": "pricing.html",
       "title": "요금제"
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
    },
    {
     "site": "cloud",
     "name": "띄움",
     "pages": [
      {
       "file": "index.html",
       "title": "띄움"
      }
     ]
    }
   ]
  },
  {
   "name": "Select",
   "group": "Forms",
   "summary": "정해진 목록에서 하나를 고르는 칸. 기본 `select`를 쓰고, 스크립트가 그 위에 Cherrie 목록 팝업(Menu와 같은 면)을 얹는다. 휴대폰에서는 같은 목록을 바닥 시트로 연다.",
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
    },
    {
     "site": "cloud",
     "name": "띄움",
     "pages": [
      {
       "file": "index.html",
       "title": "띄움"
      },
      {
       "file": "pricing.html",
       "title": "요금제"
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
   "summary": "한 줄·여러 줄 글자 입력 칸. 이름(label)·도움말·오류·글자 수가 한 틀(`cherrie-field`)로 묶인다.",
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
    },
    {
     "site": "cloud",
     "name": "띄움",
     "pages": [
      {
       "file": "index.html",
       "title": "띄움"
      },
      {
       "file": "pricing.html",
       "title": "요금제"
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
    },
    {
     "site": "cloud",
     "name": "띄움",
     "pages": [
      {
       "file": "index.html",
       "title": "띄움"
      },
      {
       "file": "pricing.html",
       "title": "요금제"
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
    },
    {
     "site": "cloud",
     "name": "띄움",
     "pages": [
      {
       "file": "index.html",
       "title": "띄움"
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
    },
    {
     "site": "cloud",
     "name": "띄움",
     "pages": [
      {
       "file": "index.html",
       "title": "띄움"
      },
      {
       "file": "pricing.html",
       "title": "요금제"
      },
      {
       "file": "service.html",
       "title": "배포"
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
    },
    {
     "site": "cloud",
     "name": "띄움",
     "pages": [
      {
       "file": "index.html",
       "title": "띄움"
      },
      {
       "file": "pricing.html",
       "title": "요금제"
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
    },
    {
     "site": "cloud",
     "name": "띄움",
     "pages": [
      {
       "file": "index.html",
       "title": "띄움"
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
    },
    {
     "site": "cloud",
     "name": "띄움",
     "pages": [
      {
       "file": "index.html",
       "title": "띄움"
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
   "summary": "`Table`에 정렬·검색·선택·쪽 나눔·열 보이기를 얹은 데이터 표. `data-cherrie=\"datatable\"` 하나로 도구 막대, 일괄 동작 막대, 표, 발이 함께 움직인다.",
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
    },
    {
     "site": "cloud",
     "name": "띄움",
     "pages": [
      {
       "file": "index.html",
       "title": "띄움"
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
    },
    {
     "site": "cloud",
     "name": "띄움",
     "pages": [
      {
       "file": "pricing.html",
       "title": "요금제"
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
    },
    {
     "site": "cloud",
     "name": "띄움",
     "pages": [
      {
       "file": "service.html",
       "title": "배포"
      }
     ]
    }
   ]
  },
  {
   "name": "Diagram",
   "group": "Content",
   "summary": "손으로 자리를 잡아 그리는 편집용 다이어그램이다. 설명하는 글, 발표, 문서의 대표 그림에 쓴다. 인라인 SVG 위에 `cherrie-diagram__*` 클래스로 색과 글꼴을 입히고, 값은 전부 토큰에서 온다. 밝은 테마와 어두운 테마를 같은 마크업으로 따라간다.",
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
   "summary": "해야 할 것과 하지 말 것을 나란히 놓는 두 칸이다. 칸은 예시 그림과 그 아래 캡션이고, 캡션 첫 줄의 판정(아이콘 + 「해야 할 것」·「하지 말 것」)이 어느 쪽인지 알린다. 칸에는 면·테두리·색 띠가 없다.",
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
    },
    {
     "site": "cloud",
     "name": "띄움",
     "pages": [
      {
       "file": "index.html",
       "title": "띄움"
      },
      {
       "file": "pricing.html",
       "title": "요금제"
      },
      {
       "file": "service.html",
       "title": "배포"
      }
     ]
    }
   ]
  },
  {
   "name": "Kbd",
   "group": "Content",
   "summary": "키보드 키를 글자로 보이는 작은 자판 모양 표시. 기본 `cherrie-kbd`는 툴팁 CSS에 있고, 이 컴포넌트가 크기와 키 조합을 더한다.",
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
   "summary": "마크다운이 바뀐 HTML 을 시스템 글꼴과 간격으로 읽게 하는 글 스타일 `cherrie-prose` 와, 변환·정화·렌더를 한 번에 하는 `Cherrie.markdown.render` 다.",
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
   "summary": "본문 글자의 크기·색·굵기와 줄 자르기, 형광 강조. 날짜·숫자를 같은 꼴로 만드는 `Cherrie.format`도 이 폴더의 규칙이다.",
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
    },
    {
     "site": "cloud",
     "name": "띄움",
     "pages": [
      {
       "file": "index.html",
       "title": "띄움"
      },
      {
       "file": "pricing.html",
       "title": "요금제"
      },
      {
       "file": "service.html",
       "title": "배포"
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
   "summary": "가운데 카드 하나로 이루어진 로그인 화면 견본이다. 화면 전체가 쪽 틀(`cherrie-page`)이고, 카드 안 제목과 설명은 쪽 머리(`cherrie-page-header`)다.",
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
   "summary": "왼쪽 탐색, 읽는 본문, 오른쪽 목차로 이루어진 문서 쪽 견본이다. 겉 틀은 앱 틀(`cherrie-app-shell`)이고, 본문은 읽는 쪽 틀(`cherrie-page data-frame=\"read\"`)이다.",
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
      "숫자는 손으로 적지 않고 화면 코드가 데이터에서 센다. 천 단위 쉼표(`1,284`), 단위는 붙여 쓴다(`10MB`, `3분 전`). 자리가 좁은 큰 수는 `Cherrie.format.compact`로 줄인다 — 한국어 화면은 `1.2만`·`3.5억`, 영어 화면은 `1.2K`·`2.5M`. 표처럼 정확한 값을 견줘야 하는 자리에서는 줄이지 않는다.",
      "이름 뒤 조사는 `Cherrie.format.particle(이름, \"은/는\")`으로 받침에 맞춰 고른다. 이름과 조사 사이에 따옴표가 끼면 조사만 주는 `Cherrie.format.josa`를 쓴다(`「${t}」${josa(t, \"은/는\")}`). 「국그릇은(는)」처럼 둘을 함께 적지 않는다 — 토스트·대화상자·접근성 이름(`aria-label`)도 같다.",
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
    "모델이 만든 화면에 유독 자주 나오고 사람 디자이너의 작업에는 드문 습관들이 있다. 하나하나가 틀린 것은 아니지만, 여럿이 겹치면 화면이 기계로 찍어 낸 것처럼 읽힌다. 근거는 전문 디자이너가 사람과 AI의 결과물을 블라인드로 고른 평가(Contra Labs Frontier Design, 2026-11)다. 이 평가에서는 규칙 점수가 높아도 이런 습관이 많은 쪽이 졌다. Cherrie의 부품은 이 습관을 기본값으로 갖지 않는다. 화면을 조립할 때도 아래를 지킨다."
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
      "모든 내용을 카드에 담지 않는다. 구역은 제목, 여백, 구분선으로 나눈다. `cherrie-card`는 눌리는 것이나 서로 바꿀 수 있는 항목(상품, 글, 요금제)에만 쓴다.",
      "구역에 01·02·03 번호를 붙이지 않는다. 번호는 실제 순서가 있는 절차(`cherrie-stepper`, 설치 단계)에만 쓴다.",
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
   "css": "@import url(\"https://fonts.googleapis.com/css2?family=Hahmlet:wght@400;500;600;700&display=swap\");\n\n/* Armatura 견본 테마 「먹」(ink) — themes/themes.json 에서 만든 파일이다. 손으로 고치지 않는다.\n   남색 키 컬러에 명조 제목, 각진 모서리, 얕고 또렷한 그림자다. 글을 오래 읽는 문서·잡지 화면에 맞춘다.\n   대표색 #3b5bdb → brand-50~900. tokens.css 다음에 불러온다. 바꾸는 값: 브랜드 색 · 글꼴 · 모서리 · 그림자. */\n\n:root, [data-theme=\"light\"] {\n  --cherrie-brand-50: oklch(97.5% 0.016 268);\n  --cherrie-brand-100: oklch(94.0% 0.036 268);\n  --cherrie-brand-200: oklch(87.0% 0.080 268);\n  --cherrie-brand-300: oklch(77.0% 0.134 268);\n  --cherrie-brand-400: oklch(59.1% 0.199 268);\n  --cherrie-brand-500: oklch(58.0% 0.211 268);\n  --cherrie-brand-600: oklch(51.0% 0.189 268);\n  --cherrie-brand-700: oklch(44.0% 0.164 268);\n  --cherrie-brand-800: oklch(36.0% 0.129 268);\n  --cherrie-brand-900: oklch(28.0% 0.094 268);\n  --cherrie-shadow-xs: 0 1px 0 oklch(22% 0.02 268 / 0.08);\n  --cherrie-shadow-sm: 0 1px 2px oklch(22% 0.02 268 / 0.12);\n  --cherrie-shadow-md: 0 2px 6px oklch(22% 0.02 268 / 0.12), 0 0 0 1px oklch(22% 0.02 268 / 0.06);\n  --cherrie-shadow-lg: 0 6px 16px oklch(22% 0.02 268 / 0.16), 0 0 0 1px oklch(22% 0.02 268 / 0.06);\n}\n\n[data-theme=\"dark\"] {\n  --cherrie-shadow-xs: 0 1px 0 oklch(0% 0 0 / 0.5);\n  --cherrie-shadow-sm: 0 1px 2px oklch(0% 0 0 / 0.5);\n  --cherrie-shadow-md: 0 2px 6px oklch(0% 0 0 / 0.55), 0 0 0 1px oklch(100% 0 0 / 0.08);\n  --cherrie-shadow-lg: 0 6px 16px oklch(0% 0 0 / 0.6), 0 0 0 1px oklch(100% 0 0 / 0.1);\n}\n\n@media (prefers-color-scheme: dark) {\n  :root:not([data-theme]) {\n    --cherrie-shadow-xs: 0 1px 0 oklch(0% 0 0 / 0.5);\n    --cherrie-shadow-sm: 0 1px 2px oklch(0% 0 0 / 0.5);\n    --cherrie-shadow-md: 0 2px 6px oklch(0% 0 0 / 0.55), 0 0 0 1px oklch(100% 0 0 / 0.08);\n    --cherrie-shadow-lg: 0 6px 16px oklch(0% 0 0 / 0.6), 0 0 0 1px oklch(100% 0 0 / 0.1);\n  }\n}\n\n:root {\n  --cherrie-font-display: Hahmlet, \"Pretendard Variable\", Pretendard, \"Apple SD Gothic Neo\", \"Malgun Gothic\", serif;\n  --cherrie-radius-xs: 2px;\n  --cherrie-radius-sm: 3px;\n  --cherrie-radius-md: 4px;\n  --cherrie-radius-lg: 6px;\n  --cherrie-radius-xl: 8px;\n}\n",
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
   "css": "@import url(\"https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@400;500;600;700&display=swap\");\n\n/* Armatura 견본 테마 「숲」(forest) — themes/themes.json 에서 만든 파일이다. 손으로 고치지 않는다.\n   초록 키 컬러에 IBM Plex Sans KR, 둥근 모서리, 넓게 퍼지는 그림자다. 손님이 보는 상점·예약 화면에 맞춘다.\n   대표색 #2f9e44 → brand-50~900. tokens.css 다음에 불러온다. 바꾸는 값: 브랜드 색 · 글꼴 · 모서리 · 그림자. */\n\n:root, [data-theme=\"light\"] {\n  --cherrie-brand-50: oklch(97.5% 0.013 146);\n  --cherrie-brand-100: oklch(94.0% 0.029 146);\n  --cherrie-brand-200: oklch(87.0% 0.065 146);\n  --cherrie-brand-300: oklch(77.0% 0.110 146);\n  --cherrie-brand-400: oklch(61.7% 0.162 146);\n  --cherrie-brand-500: oklch(54.5% 0.172 146);\n  --cherrie-brand-600: oklch(51.0% 0.154 146);\n  --cherrie-brand-700: oklch(44.0% 0.134 146);\n  --cherrie-brand-800: oklch(36.0% 0.106 146);\n  --cherrie-brand-900: oklch(28.0% 0.077 146);\n  --cherrie-shadow-xs: 0 1px 3px oklch(30% 0.04 146 / 0.08);\n  --cherrie-shadow-sm: 0 2px 8px oklch(30% 0.04 146 / 0.1);\n  --cherrie-shadow-md: 0 12px 32px oklch(30% 0.04 146 / 0.12);\n  --cherrie-shadow-lg: 0 24px 56px oklch(30% 0.04 146 / 0.18), 0 4px 12px oklch(30% 0.04 146 / 0.08);\n}\n\n[data-theme=\"dark\"] {\n  --cherrie-shadow-xs: 0 1px 3px oklch(0% 0 0 / 0.45);\n  --cherrie-shadow-sm: 0 2px 8px oklch(0% 0 0 / 0.45);\n  --cherrie-shadow-md: 0 12px 32px oklch(0% 0 0 / 0.55), 0 0 0 1px oklch(100% 0 0 / 0.06);\n  --cherrie-shadow-lg: 0 24px 56px oklch(0% 0 0 / 0.65), 0 0 0 1px oklch(100% 0 0 / 0.08);\n}\n\n@media (prefers-color-scheme: dark) {\n  :root:not([data-theme]) {\n    --cherrie-shadow-xs: 0 1px 3px oklch(0% 0 0 / 0.45);\n    --cherrie-shadow-sm: 0 2px 8px oklch(0% 0 0 / 0.45);\n    --cherrie-shadow-md: 0 12px 32px oklch(0% 0 0 / 0.55), 0 0 0 1px oklch(100% 0 0 / 0.06);\n    --cherrie-shadow-lg: 0 24px 56px oklch(0% 0 0 / 0.65), 0 0 0 1px oklch(100% 0 0 / 0.08);\n  }\n}\n\n:root {\n  --cherrie-font-sans: \"IBM Plex Sans KR\", \"Apple SD Gothic Neo\", \"Malgun Gothic\", system-ui, sans-serif;\n  --cherrie-font-display: \"IBM Plex Sans KR\", \"Apple SD Gothic Neo\", \"Malgun Gothic\", system-ui, sans-serif;\n  --cherrie-radius-xs: 6px;\n  --cherrie-radius-sm: 8px;\n  --cherrie-radius-md: 12px;\n  --cherrie-radius-lg: 16px;\n  --cherrie-radius-xl: 20px;\n}\n",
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
   "css": "/* Armatura 견본 테마 「자두」(plum) — themes/themes.json 에서 만든 파일이다. 손으로 고치지 않는다.\n   자주 키 컬러에 운영체제 글꼴, 조금 좁힌 모서리, 그림자 대신 1px 고리다. 글꼴을 내려받지 않는 업무 도구에 맞춘다.\n   대표색 #ae3ec9 → brand-50~900. tokens.css 다음에 불러온다. 바꾸는 값: 브랜드 색 · 글꼴 · 모서리 · 그림자. */\n\n:root, [data-theme=\"light\"] {\n  --cherrie-brand-50: oklch(97.5% 0.017 319);\n  --cherrie-brand-100: oklch(94.0% 0.039 319);\n  --cherrie-brand-200: oklch(87.0% 0.087 319);\n  --cherrie-brand-300: oklch(77.0% 0.148 319);\n  --cherrie-brand-400: oklch(60.8% 0.219 319);\n  --cherrie-brand-500: oklch(59.0% 0.232 319);\n  --cherrie-brand-600: oklch(51.0% 0.208 319);\n  --cherrie-brand-700: oklch(44.0% 0.180 319);\n  --cherrie-brand-800: oklch(36.0% 0.142 319);\n  --cherrie-brand-900: oklch(28.0% 0.104 319);\n  --cherrie-shadow-xs: 0 0 0 1px oklch(22% 0.01 319 / 0.08);\n  --cherrie-shadow-sm: 0 0 0 1px oklch(22% 0.01 319 / 0.1);\n  --cherrie-shadow-md: 0 0 0 1px oklch(22% 0.01 319 / 0.14), 0 2px 4px oklch(22% 0.01 319 / 0.06);\n  --cherrie-shadow-lg: 0 0 0 1px oklch(22% 0.01 319 / 0.16), 0 4px 8px oklch(22% 0.01 319 / 0.08);\n}\n\n[data-theme=\"dark\"] {\n  --cherrie-shadow-xs: 0 0 0 1px oklch(100% 0 0 / 0.08);\n  --cherrie-shadow-sm: 0 0 0 1px oklch(100% 0 0 / 0.1);\n  --cherrie-shadow-md: 0 0 0 1px oklch(100% 0 0 / 0.14), 0 2px 4px oklch(0% 0 0 / 0.4);\n  --cherrie-shadow-lg: 0 0 0 1px oklch(100% 0 0 / 0.16), 0 4px 8px oklch(0% 0 0 / 0.5);\n}\n\n@media (prefers-color-scheme: dark) {\n  :root:not([data-theme]) {\n    --cherrie-shadow-xs: 0 0 0 1px oklch(100% 0 0 / 0.08);\n    --cherrie-shadow-sm: 0 0 0 1px oklch(100% 0 0 / 0.1);\n    --cherrie-shadow-md: 0 0 0 1px oklch(100% 0 0 / 0.14), 0 2px 4px oklch(0% 0 0 / 0.4);\n    --cherrie-shadow-lg: 0 0 0 1px oklch(100% 0 0 / 0.16), 0 4px 8px oklch(0% 0 0 / 0.5);\n  }\n}\n\n:root {\n  --cherrie-font-sans: system-ui, -apple-system, \"Apple SD Gothic Neo\", \"Malgun Gothic\", \"Noto Sans KR\", sans-serif;\n  --cherrie-font-display: system-ui, -apple-system, \"Apple SD Gothic Neo\", \"Malgun Gothic\", \"Noto Sans KR\", sans-serif;\n  --cherrie-font-mono: ui-monospace, Menlo, Consolas, \"Apple SD Gothic Neo\", \"Malgun Gothic\", monospace;\n  --cherrie-radius-xs: 3px;\n  --cherrie-radius-sm: 5px;\n  --cherrie-radius-md: 6px;\n  --cherrie-radius-lg: 8px;\n  --cherrie-radius-xl: 10px;\n}\n",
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
      "key": "headless",
      "href": "headless.html",
      "label": "헤드리스 층",
      "exists": true
     },
     {
      "key": "tailwind",
      "href": "tailwind.html",
      "label": "Tailwind",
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
     },
     {
      "key": "tokens",
      "href": "tokens.html",
      "label": "토큰 전체",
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
    "label": "가이드",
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
     "note": "상태도(Mermaid → Cherrie 렌더), 좁은 폭에서 가로 스크롤, 영문 선 라벨이 대문자로 바뀌는 결함"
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
   "focus": "상품 격자와 상세, 옵션, 장바구니, 단계형 주문. 열 사이트 가운데 이곳만 소비자 화면 프리셋(`<html data-preset=\"consumer\">`, 주 단추가 체리)을 쓴다",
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
  },
  {
   "dir": "cloud",
   "name": "띄움",
   "kind": "개발자용 클라우드 서비스 소개",
   "focus": "공지 띠, 가운데 메뉴 상단 막대, 제품 화면 모형(배포 목록), 4열 카드 격자, 어두운 띠, 사진 카드, 코드 탭, 월 요금 계산기, 스크롤 등장",
   "icon": "rocket-launch",
   "desc": "배포·모니터링·로그를 한 곳에서 하는 개발자용 클라우드 서비스 소개. 제품 화면 모형, 부가 서비스 격자, 어두운 띠, 팀 사례 사진, 코드 탭, 월 요금 계산기, 스크롤 등장이 있다.",
   "parts": [
    "TopNav",
    "Banner",
    "Table",
    "Tabs",
    "CodeBlock",
    "Stepper",
    "NumberInput",
    "Accordion"
   ],
   "density": "spacious",
   "pages": [
    {
     "file": "index.html",
     "title": "띄움"
    },
    {
     "file": "service.html",
     "title": "배포"
    },
    {
     "file": "pricing.html",
     "title": "요금제"
    }
   ],
   "states": [
    {
     "path": "index.html?scenario=empty",
     "file": "index.html",
     "note": "제품 모형 배포 목록과 공지 목록이 비었다"
    },
    {
     "path": "index.html?scenario=error",
     "file": "index.html",
     "note": "제품 모형 배포 목록 오류와 공지 불러오기 실패, 「다시 불러오기」"
    },
    {
     "path": "index.html?scenario=long",
     "file": "index.html",
     "note": "아주 긴 서비스 이름과 커밋 메시지, 한 시간 넘는 빌드, 긴 공지 제목"
    },
    {
     "path": "service.html?lang=config&step=4",
     "file": "service.html",
     "note": "설정 파일(TOML) 예제 탭과 배포 흐름 4단계(승인)"
    },
    {
     "path": "pricing.html?plan=pro&build=12000&band=2000",
     "file": "pricing.html",
     "note": "프로 요금제로 많이 쓸 때: 넘은 사용량 요금과 「팀 요금제가 덜 나온다」 안내"
    },
    {
     "path": "pricing.html?scenario=error",
     "file": "pricing.html",
     "note": "요금제 표 불러오기 실패와 「다시 불러오기」"
    },
    {
     "path": "pricing.html?scenario=long",
     "file": "pricing.html",
     "note": "아주 긴 요금제 이름이 비교 표 머리와 요금제 고르기에 들어간다"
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
    "hint": "쪽의 위·아래·좌우 여백과 큰 덩어리 사이 간격을 주는 쪽 틀(cherrie-page)이다."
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
    "hint": "마크다운이 바뀐 HTML 을 시스템 글꼴과 간격으로 읽게 하는 글 스타일 cherrie-prose 와, 변환·정화·렌더를 한 번에 하는 Che…"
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
    "hint": "키 단추(`cherrie-btn--key`)의 바탕. 상세 화면에 하나뿐인 결정적 동작에만 쓴다.",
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
    "hint": "이보다 좁으면 휴대폰 크기 화면이다(max-width: 639.98px).",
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
    "hint": "화면 기본 본문(cherrie-text, 폼 설명).",
    "href": "foundations-space.html#token-copy-body"
   },
   {
    "name": "copy-prose",
    "kind": "밀도 역할",
    "hint": "읽는 글(cherrie-prose).",
    "href": "foundations-space.html#token-copy-prose"
   },
   {
    "name": "copy-lead",
    "kind": "밀도 역할",
    "hint": "쪽 머리 설명(cherrie-heading__desc), 띠 소개 문단.",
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
    "hint": "카드 본문(cherrie-card__body).",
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
    "hint": "절 제목(cherrie-section__title).",
    "href": "foundations-space.html#token-heading-section"
   },
   {
    "name": "heading-card",
    "kind": "밀도 역할",
    "hint": "카드 제목(cherrie-card__title).",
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
    "name": "cherrie-accordion",
    "component": "Accordion"
   },
   {
    "name": "cherrie-accordion__content",
    "component": "Accordion"
   },
   {
    "name": "cherrie-accordion__icon",
    "component": "Accordion"
   },
   {
    "name": "cherrie-accordion__inner",
    "component": "Accordion"
   },
   {
    "name": "cherrie-accordion__item",
    "component": "Accordion"
   },
   {
    "name": "cherrie-accordion__title",
    "component": "Accordion"
   },
   {
    "name": "cherrie-accordion__trigger",
    "component": "Accordion"
   },
   {
    "name": "cherrie-action-bar",
    "component": "ActionBar"
   },
   {
    "name": "cherrie-alert",
    "component": "Alert"
   },
   {
    "name": "cherrie-alert--danger",
    "component": "Alert"
   },
   {
    "name": "cherrie-alert--outline",
    "component": "Alert"
   },
   {
    "name": "cherrie-alert--success",
    "component": "Alert"
   },
   {
    "name": "cherrie-alert--warning",
    "component": "Alert"
   },
   {
    "name": "cherrie-alert__actions",
    "component": "Alert"
   },
   {
    "name": "cherrie-alert__body",
    "component": "Alert"
   },
   {
    "name": "cherrie-alert__text",
    "component": "Alert"
   },
   {
    "name": "cherrie-alert__title",
    "component": "Alert"
   },
   {
    "name": "cherrie-app-shell",
    "component": "AppShell"
   },
   {
    "name": "cherrie-app-shell--wide-detail",
    "component": "AppShell"
   },
   {
    "name": "cherrie-app-shell--window",
    "component": "AppShell"
   },
   {
    "name": "cherrie-app-shell__actions",
    "component": "AppShell"
   },
   {
    "name": "cherrie-app-shell__detail",
    "component": "AppShell"
   },
   {
    "name": "cherrie-app-shell__detail-body",
    "component": "AppShell"
   },
   {
    "name": "cherrie-app-shell__detail-head",
    "component": "AppShell"
   },
   {
    "name": "cherrie-app-shell__detail-title",
    "component": "AppShell"
   },
   {
    "name": "cherrie-app-shell__drawer",
    "component": "AppShell"
   },
   {
    "name": "cherrie-app-shell__grid",
    "component": "AppShell"
   },
   {
    "name": "cherrie-app-shell__main",
    "component": "AppShell"
   },
   {
    "name": "cherrie-app-shell__side",
    "component": "AppShell"
   },
   {
    "name": "cherrie-app-shell__skip",
    "component": "AppShell"
   },
   {
    "name": "cherrie-app-shell__spacer",
    "component": "AppShell"
   },
   {
    "name": "cherrie-app-shell__title",
    "component": "AppShell"
   },
   {
    "name": "cherrie-app-shell__top",
    "component": "AppShell"
   },
   {
    "name": "cherrie-aspect",
    "component": "AspectRatio"
   },
   {
    "name": "cherrie-aspect--1-1",
    "component": "AspectRatio"
   },
   {
    "name": "cherrie-aspect--16-9",
    "component": "AspectRatio"
   },
   {
    "name": "cherrie-aspect--21-9",
    "component": "AspectRatio"
   },
   {
    "name": "cherrie-aspect--4-3",
    "component": "AspectRatio"
   },
   {
    "name": "cherrie-aspect__placeholder",
    "component": "AspectRatio"
   },
   {
    "name": "cherrie-avatar",
    "component": "Avatar"
   },
   {
    "name": "cherrie-avatar--lg",
    "component": "Avatar"
   },
   {
    "name": "cherrie-avatar--more",
    "component": "Avatar"
   },
   {
    "name": "cherrie-avatar--sm",
    "component": "Avatar"
   },
   {
    "name": "cherrie-avatar--xl",
    "component": "Avatar"
   },
   {
    "name": "cherrie-avatar-stack",
    "component": "Avatar"
   },
   {
    "name": "cherrie-avatar__status",
    "component": "Avatar"
   },
   {
    "name": "cherrie-avatar__status--away",
    "component": "Avatar"
   },
   {
    "name": "cherrie-avatar__status--busy",
    "component": "Avatar"
   },
   {
    "name": "cherrie-avatar__status--online",
    "component": "Avatar"
   },
   {
    "name": "cherrie-badge",
    "component": "Badge"
   },
   {
    "name": "cherrie-badge--accent",
    "component": "Badge"
   },
   {
    "name": "cherrie-badge--count",
    "component": "Badge"
   },
   {
    "name": "cherrie-badge--danger",
    "component": "Badge"
   },
   {
    "name": "cherrie-badge--info",
    "component": "Badge"
   },
   {
    "name": "cherrie-badge--ring",
    "component": "Badge"
   },
   {
    "name": "cherrie-badge--subtle",
    "component": "Badge"
   },
   {
    "name": "cherrie-badge--success",
    "component": "Badge"
   },
   {
    "name": "cherrie-badge--warning",
    "component": "Badge"
   },
   {
    "name": "cherrie-badge__dot",
    "component": "Badge"
   },
   {
    "name": "cherrie-badge__text",
    "component": "Badge"
   },
   {
    "name": "cherrie-band",
    "component": "Page"
   },
   {
    "name": "cherrie-band--plain-narrow",
    "component": "Page"
   },
   {
    "name": "cherrie-band--subtle",
    "component": "Page"
   },
   {
    "name": "cherrie-banner",
    "component": "Banner"
   },
   {
    "name": "cherrie-banner--brand",
    "component": "Banner"
   },
   {
    "name": "cherrie-banner--danger",
    "component": "Banner"
   },
   {
    "name": "cherrie-banner--success",
    "component": "Banner"
   },
   {
    "name": "cherrie-banner--warning",
    "component": "Banner"
   },
   {
    "name": "cherrie-banner-stack",
    "component": "Banner"
   },
   {
    "name": "cherrie-banner__actions",
    "component": "Banner"
   },
   {
    "name": "cherrie-banner__close",
    "component": "Banner"
   },
   {
    "name": "cherrie-banner__icon",
    "component": "Banner"
   },
   {
    "name": "cherrie-banner__link",
    "component": "Banner"
   },
   {
    "name": "cherrie-banner__text",
    "component": "Banner"
   },
   {
    "name": "cherrie-banner__title",
    "component": "Banner"
   },
   {
    "name": "cherrie-blockquote",
    "component": "Blockquote"
   },
   {
    "name": "cherrie-blockquote__body",
    "component": "Blockquote"
   },
   {
    "name": "cherrie-blockquote__cite",
    "component": "Blockquote"
   },
   {
    "name": "cherrie-blockquote__mark",
    "component": "Blockquote"
   },
   {
    "name": "cherrie-bottom-sheet",
    "component": "BottomSheet"
   },
   {
    "name": "cherrie-bottom-sheet--adaptive",
    "component": "BottomSheet"
   },
   {
    "name": "cherrie-bottom-sheet__body",
    "component": "BottomSheet"
   },
   {
    "name": "cherrie-bottom-sheet__close",
    "component": "BottomSheet"
   },
   {
    "name": "cherrie-bottom-sheet__foot",
    "component": "BottomSheet"
   },
   {
    "name": "cherrie-bottom-sheet__grabber",
    "component": "BottomSheet"
   },
   {
    "name": "cherrie-bottom-sheet__head",
    "component": "BottomSheet"
   },
   {
    "name": "cherrie-bottom-sheet__panel",
    "component": "BottomSheet"
   },
   {
    "name": "cherrie-bottom-sheet__title",
    "component": "BottomSheet"
   },
   {
    "name": "cherrie-breadcrumb",
    "component": "Breadcrumb"
   },
   {
    "name": "cherrie-breadcrumb__current",
    "component": "Breadcrumb"
   },
   {
    "name": "cherrie-breadcrumb__item",
    "component": "Breadcrumb"
   },
   {
    "name": "cherrie-breadcrumb__link",
    "component": "Breadcrumb"
   },
   {
    "name": "cherrie-breadcrumb__list",
    "component": "Breadcrumb"
   },
   {
    "name": "cherrie-breadcrumb__more",
    "component": "Breadcrumb"
   },
   {
    "name": "cherrie-breadcrumb__sep",
    "component": "Breadcrumb"
   },
   {
    "name": "cherrie-btn",
    "component": "Button"
   },
   {
    "name": "cherrie-btn--block",
    "component": "Button"
   },
   {
    "name": "cherrie-btn--danger",
    "component": "Button"
   },
   {
    "name": "cherrie-btn--ghost",
    "component": "Button"
   },
   {
    "name": "cherrie-btn--icon",
    "component": "Button"
   },
   {
    "name": "cherrie-btn--key",
    "component": "Button"
   },
   {
    "name": "cherrie-btn--lg",
    "component": "Button"
   },
   {
    "name": "cherrie-btn--pill",
    "component": "Button"
   },
   {
    "name": "cherrie-btn--primary",
    "component": "Button"
   },
   {
    "name": "cherrie-btn--secondary",
    "component": "Button"
   },
   {
    "name": "cherrie-btn--sm",
    "component": "Button"
   },
   {
    "name": "cherrie-btn--text",
    "component": "Button"
   },
   {
    "name": "cherrie-btn--xs",
    "component": "Button"
   },
   {
    "name": "cherrie-button-group",
    "component": "ButtonGroup"
   },
   {
    "name": "cherrie-button-group--vertical",
    "component": "ButtonGroup"
   },
   {
    "name": "cherrie-calendar",
    "component": "Calendar"
   },
   {
    "name": "cherrie-calendar--fill",
    "component": "Calendar"
   },
   {
    "name": "cherrie-calendar--fixed",
    "component": "Calendar"
   },
   {
    "name": "cherrie-calendar__body",
    "component": "Calendar"
   },
   {
    "name": "cherrie-calendar__day",
    "component": "Calendar"
   },
   {
    "name": "cherrie-calendar__enter",
    "component": "Calendar"
   },
   {
    "name": "cherrie-calendar__ghost",
    "component": "Calendar"
   },
   {
    "name": "cherrie-calendar__grid",
    "component": "Calendar"
   },
   {
    "name": "cherrie-calendar__head",
    "component": "Calendar"
   },
   {
    "name": "cherrie-calendar__nav",
    "component": "Calendar"
   },
   {
    "name": "cherrie-calendar__nav--next",
    "component": "Calendar"
   },
   {
    "name": "cherrie-calendar__nav--prev",
    "component": "Calendar"
   },
   {
    "name": "cherrie-calendar__panes",
    "component": "Calendar"
   },
   {
    "name": "cherrie-calendar__pick",
    "component": "Calendar"
   },
   {
    "name": "cherrie-calendar__picker",
    "component": "Calendar"
   },
   {
    "name": "cherrie-calendar__title",
    "component": "Calendar"
   },
   {
    "name": "cherrie-card",
    "component": "Card"
   },
   {
    "name": "cherrie-card--compact",
    "component": "Card"
   },
   {
    "name": "cherrie-card--interactive",
    "component": "Card"
   },
   {
    "name": "cherrie-card--product",
    "component": "Card"
   },
   {
    "name": "cherrie-card--sunken",
    "component": "Card"
   },
   {
    "name": "cherrie-card__body",
    "component": "Card"
   },
   {
    "name": "cherrie-card__end",
    "component": "Card"
   },
   {
    "name": "cherrie-card__foot",
    "component": "Card"
   },
   {
    "name": "cherrie-card__head",
    "component": "Card"
   },
   {
    "name": "cherrie-card__meta",
    "component": "Card"
   },
   {
    "name": "cherrie-card__price",
    "component": "Card"
   },
   {
    "name": "cherrie-card__title",
    "component": "Card"
   },
   {
    "name": "cherrie-chat",
    "component": "Chat"
   },
   {
    "name": "cherrie-chat__actions",
    "component": "Chat"
   },
   {
    "name": "cherrie-chat__author",
    "component": "Chat"
   },
   {
    "name": "cherrie-chat__avatar",
    "component": "Chat"
   },
   {
    "name": "cherrie-chat__caret",
    "component": "Chat"
   },
   {
    "name": "cherrie-chat__cite",
    "component": "Chat"
   },
   {
    "name": "cherrie-chat__cites",
    "component": "Chat"
   },
   {
    "name": "cherrie-chat__day",
    "component": "Chat"
   },
   {
    "name": "cherrie-chat__foot",
    "component": "Chat"
   },
   {
    "name": "cherrie-chat__head",
    "component": "Chat"
   },
   {
    "name": "cherrie-chat__intro",
    "component": "Chat"
   },
   {
    "name": "cherrie-chat__jump",
    "component": "Chat"
   },
   {
    "name": "cherrie-chat__msg",
    "component": "Chat"
   },
   {
    "name": "cherrie-chat__msg--mine",
    "component": "Chat"
   },
   {
    "name": "cherrie-chat__note",
    "component": "Chat"
   },
   {
    "name": "cherrie-chat__retry",
    "component": "Chat"
   },
   {
    "name": "cherrie-chat__status",
    "component": "Chat"
   },
   {
    "name": "cherrie-chat__status--failed",
    "component": "Chat"
   },
   {
    "name": "cherrie-chat__suggest",
    "component": "Chat"
   },
   {
    "name": "cherrie-chat__text",
    "component": "Chat"
   },
   {
    "name": "cherrie-chat__time",
    "component": "Chat"
   },
   {
    "name": "cherrie-chat__typing",
    "component": "Chat"
   },
   {
    "name": "cherrie-check",
    "component": "Checkbox"
   },
   {
    "name": "cherrie-check__box",
    "component": "Checkbox"
   },
   {
    "name": "cherrie-check__dash",
    "component": "Checkbox"
   },
   {
    "name": "cherrie-check__desc",
    "component": "Checkbox"
   },
   {
    "name": "cherrie-check__text",
    "component": "Checkbox"
   },
   {
    "name": "cherrie-check__tick",
    "component": "Checkbox"
   },
   {
    "name": "cherrie-choice-group",
    "component": "Checkbox"
   },
   {
    "name": "cherrie-cluster",
    "component": "Cluster"
   },
   {
    "name": "cherrie-cluster--12",
    "component": "Cluster"
   },
   {
    "name": "cherrie-cluster--16",
    "component": "Cluster"
   },
   {
    "name": "cherrie-cluster--2",
    "component": "Cluster"
   },
   {
    "name": "cherrie-cluster--24",
    "component": "Cluster"
   },
   {
    "name": "cherrie-cluster--32",
    "component": "Cluster"
   },
   {
    "name": "cherrie-cluster--4",
    "component": "Cluster"
   },
   {
    "name": "cherrie-cluster--8",
    "component": "Cluster"
   },
   {
    "name": "cherrie-cluster--baseline",
    "component": "Cluster"
   },
   {
    "name": "cherrie-cluster--between",
    "component": "Cluster"
   },
   {
    "name": "cherrie-cluster--block",
    "component": "Cluster"
   },
   {
    "name": "cherrie-cluster--bottom",
    "component": "Cluster"
   },
   {
    "name": "cherrie-cluster--center",
    "component": "Cluster"
   },
   {
    "name": "cherrie-cluster--end",
    "component": "Cluster"
   },
   {
    "name": "cherrie-cluster--group",
    "component": "Cluster"
   },
   {
    "name": "cherrie-cluster--item",
    "component": "Cluster"
   },
   {
    "name": "cherrie-cluster--nowrap",
    "component": "Cluster"
   },
   {
    "name": "cherrie-cluster--section",
    "component": "Cluster"
   },
   {
    "name": "cherrie-cluster--start",
    "component": "Cluster"
   },
   {
    "name": "cherrie-cluster--tight",
    "component": "Cluster"
   },
   {
    "name": "cherrie-cluster--top",
    "component": "Cluster"
   },
   {
    "name": "cherrie-code",
    "component": "CodeBlock"
   },
   {
    "name": "cherrie-code-block",
    "component": "CodeBlock"
   },
   {
    "name": "cherrie-code-block--wrap",
    "component": "CodeBlock"
   },
   {
    "name": "cherrie-code-block__body",
    "component": "CodeBlock"
   },
   {
    "name": "cherrie-code-block__copy",
    "component": "CodeBlock"
   },
   {
    "name": "cherrie-code-block__copy-icon",
    "component": "CodeBlock"
   },
   {
    "name": "cherrie-code-block__copy-label",
    "component": "CodeBlock"
   },
   {
    "name": "cherrie-code-block__file",
    "component": "CodeBlock"
   },
   {
    "name": "cherrie-code-block__head",
    "component": "CodeBlock"
   },
   {
    "name": "cherrie-code-block__lang",
    "component": "CodeBlock"
   },
   {
    "name": "cherrie-code-block__line",
    "component": "CodeBlock"
   },
   {
    "name": "cherrie-code-block__more",
    "component": "CodeBlock"
   },
   {
    "name": "cherrie-code-block__sign",
    "component": "CodeBlock"
   },
   {
    "name": "cherrie-code-block__status",
    "component": "CodeBlock"
   },
   {
    "name": "cherrie-command-palette",
    "component": "CommandPalette"
   },
   {
    "name": "cherrie-command-palette__crumb",
    "component": "CommandPalette"
   },
   {
    "name": "cherrie-command-palette__empty",
    "component": "CommandPalette"
   },
   {
    "name": "cherrie-command-palette__foot",
    "component": "CommandPalette"
   },
   {
    "name": "cherrie-command-palette__group-label",
    "component": "CommandPalette"
   },
   {
    "name": "cherrie-command-palette__hint",
    "component": "CommandPalette"
   },
   {
    "name": "cherrie-command-palette__icon",
    "component": "CommandPalette"
   },
   {
    "name": "cherrie-command-palette__input",
    "component": "CommandPalette"
   },
   {
    "name": "cherrie-command-palette__item",
    "component": "CommandPalette"
   },
   {
    "name": "cherrie-command-palette__keys",
    "component": "CommandPalette"
   },
   {
    "name": "cherrie-command-palette__list",
    "component": "CommandPalette"
   },
   {
    "name": "cherrie-command-palette__mark",
    "component": "CommandPalette"
   },
   {
    "name": "cherrie-command-palette__name",
    "component": "CommandPalette"
   },
   {
    "name": "cherrie-command-palette__next",
    "component": "CommandPalette"
   },
   {
    "name": "cherrie-command-palette__panel",
    "component": "CommandPalette"
   },
   {
    "name": "cherrie-command-palette__search",
    "component": "CommandPalette"
   },
   {
    "name": "cherrie-command-palette__status",
    "component": "CommandPalette"
   },
   {
    "name": "cherrie-command-palette__text",
    "component": "CommandPalette"
   },
   {
    "name": "cherrie-composer",
    "component": "Chat"
   },
   {
    "name": "cherrie-composer__bar",
    "component": "Chat"
   },
   {
    "name": "cherrie-composer__hint",
    "component": "Chat"
   },
   {
    "name": "cherrie-composer__hint--keys",
    "component": "Chat"
   },
   {
    "name": "cherrie-composer__input",
    "component": "Chat"
   },
   {
    "name": "cherrie-composer__send",
    "component": "Chat"
   },
   {
    "name": "cherrie-composer__stop",
    "component": "Chat"
   },
   {
    "name": "cherrie-composer__tools",
    "component": "Chat"
   },
   {
    "name": "cherrie-container",
    "component": "Container"
   },
   {
    "name": "cherrie-container--fluid",
    "component": "Container"
   },
   {
    "name": "cherrie-container--prose",
    "component": "Container"
   },
   {
    "name": "cherrie-context-menu__sub",
    "component": "ContextMenu"
   },
   {
    "name": "cherrie-copy",
    "component": "CopyButton"
   },
   {
    "name": "cherrie-copy-text",
    "component": "CopyButton"
   },
   {
    "name": "cherrie-copy__bubble",
    "component": "CopyButton"
   },
   {
    "name": "cherrie-copy__icon",
    "component": "CopyButton"
   },
   {
    "name": "cherrie-datatable",
    "component": "DataTable"
   },
   {
    "name": "cherrie-datatable__bulk",
    "component": "DataTable"
   },
   {
    "name": "cherrie-datatable__bulk-actions",
    "component": "DataTable"
   },
   {
    "name": "cherrie-datatable__bulk-end",
    "component": "DataTable"
   },
   {
    "name": "cherrie-datatable__count",
    "component": "DataTable"
   },
   {
    "name": "cherrie-datatable__filters",
    "component": "DataTable"
   },
   {
    "name": "cherrie-datatable__foot",
    "component": "DataTable"
   },
   {
    "name": "cherrie-datatable__foot-end",
    "component": "DataTable"
   },
   {
    "name": "cherrie-datatable__head",
    "component": "DataTable"
   },
   {
    "name": "cherrie-datatable__range",
    "component": "DataTable"
   },
   {
    "name": "cherrie-datatable__search",
    "component": "DataTable"
   },
   {
    "name": "cherrie-datatable__size",
    "component": "DataTable"
   },
   {
    "name": "cherrie-datatable__toolbar",
    "component": "DataTable"
   },
   {
    "name": "cherrie-datatable__tools",
    "component": "DataTable"
   },
   {
    "name": "cherrie-date-input__clear",
    "component": "DateInput"
   },
   {
    "name": "cherrie-date-input__open",
    "component": "DateInput"
   },
   {
    "name": "cherrie-date-input__quick",
    "component": "DateInput"
   },
   {
    "name": "cherrie-date-range-input__box",
    "component": "DateRangeInput"
   },
   {
    "name": "cherrie-date-range-input__clear",
    "component": "DateRangeInput"
   },
   {
    "name": "cherrie-date-range-input__field",
    "component": "DateRangeInput"
   },
   {
    "name": "cherrie-date-range-input__main",
    "component": "DateRangeInput"
   },
   {
    "name": "cherrie-date-range-input__open",
    "component": "DateRangeInput"
   },
   {
    "name": "cherrie-date-range-input__presets",
    "component": "DateRangeInput"
   },
   {
    "name": "cherrie-date-range-input__sep",
    "component": "DateRangeInput"
   },
   {
    "name": "cherrie-date-range-input__status",
    "component": "DateRangeInput"
   },
   {
    "name": "cherrie-datetime-input__clear",
    "component": "DateTimeInput"
   },
   {
    "name": "cherrie-datetime-input__row",
    "component": "DateTimeInput"
   },
   {
    "name": "cherrie-datetime-input__tz",
    "component": "DateTimeInput"
   },
   {
    "name": "cherrie-datetime-input__tz-inline",
    "component": "DateTimeInput"
   },
   {
    "name": "cherrie-diagram",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram--bare",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram__budget",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram__caption",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram__dot",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram__dot--focal",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram__dot-ring",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram__dot-ring--focal",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram__edge",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram__edge--async",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram__edge--focal",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram__edge--link",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram__frame",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram__head",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram__head--focal",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram__head--link",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram__label",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram__label--focal",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram__label--ko",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram__label--link",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram__label-mask",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram__legend-text",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram__lifeline",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram__name",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram__node",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram__node--async",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram__node--external",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram__node--focal",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram__node--store",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram__node-mask",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram__note-text",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram__overflow-hint",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram__row-label",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram__rule",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram__scroll",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram__sub",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram__svg",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram__tag",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram__tag--focal",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram__tag-text",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram__tag-text--focal",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram__zone",
    "component": "Diagram"
   },
   {
    "name": "cherrie-diagram__zone-label",
    "component": "Diagram"
   },
   {
    "name": "cherrie-dialog",
    "component": "Dialog"
   },
   {
    "name": "cherrie-dialog--full",
    "component": "Dialog"
   },
   {
    "name": "cherrie-dialog--lg",
    "component": "Dialog"
   },
   {
    "name": "cherrie-dialog__body",
    "component": "Dialog"
   },
   {
    "name": "cherrie-dialog__close",
    "component": "Dialog"
   },
   {
    "name": "cherrie-dialog__foot",
    "component": "Dialog"
   },
   {
    "name": "cherrie-dialog__head",
    "component": "Dialog"
   },
   {
    "name": "cherrie-dialog__title",
    "component": "Dialog"
   },
   {
    "name": "cherrie-divider",
    "component": "Divider"
   },
   {
    "name": "cherrie-divider--label",
    "component": "Divider"
   },
   {
    "name": "cherrie-divider--strong",
    "component": "Divider"
   },
   {
    "name": "cherrie-divider--vertical",
    "component": "Divider"
   },
   {
    "name": "cherrie-divider__label",
    "component": "Divider"
   },
   {
    "name": "cherrie-do-dont",
    "component": "DoDont"
   },
   {
    "name": "cherrie-do-dont__body",
    "component": "DoDont"
   },
   {
    "name": "cherrie-do-dont__context",
    "component": "DoDont"
   },
   {
    "name": "cherrie-do-dont__example",
    "component": "DoDont"
   },
   {
    "name": "cherrie-do-dont__item",
    "component": "DoDont"
   },
   {
    "name": "cherrie-do-dont__item--dont",
    "component": "DoDont"
   },
   {
    "name": "cherrie-do-dont__list",
    "component": "DoDont"
   },
   {
    "name": "cherrie-do-dont__text",
    "component": "DoDont"
   },
   {
    "name": "cherrie-do-dont__verdict",
    "component": "DoDont"
   },
   {
    "name": "cherrie-drawer",
    "component": "Drawer"
   },
   {
    "name": "cherrie-drawer--bottom",
    "component": "Drawer"
   },
   {
    "name": "cherrie-drawer--left",
    "component": "Drawer"
   },
   {
    "name": "cherrie-drawer__back",
    "component": "Drawer"
   },
   {
    "name": "cherrie-drawer__body",
    "component": "Drawer"
   },
   {
    "name": "cherrie-drawer__close",
    "component": "Drawer"
   },
   {
    "name": "cherrie-drawer__foot",
    "component": "Drawer"
   },
   {
    "name": "cherrie-drawer__head",
    "component": "Drawer"
   },
   {
    "name": "cherrie-drawer__title",
    "component": "Drawer"
   },
   {
    "name": "cherrie-empty",
    "component": "EmptyState"
   },
   {
    "name": "cherrie-empty--compact",
    "component": "EmptyState"
   },
   {
    "name": "cherrie-empty__actions",
    "component": "EmptyState"
   },
   {
    "name": "cherrie-empty__mark",
    "component": "EmptyState"
   },
   {
    "name": "cherrie-empty__mark--art",
    "component": "EmptyState"
   },
   {
    "name": "cherrie-empty__mark--wiggle",
    "component": "EmptyState"
   },
   {
    "name": "cherrie-empty__text",
    "component": "EmptyState"
   },
   {
    "name": "cherrie-empty__title",
    "component": "EmptyState"
   },
   {
    "name": "cherrie-example",
    "component": "Example"
   },
   {
    "name": "cherrie-example__bar",
    "component": "Example"
   },
   {
    "name": "cherrie-example__canvas",
    "component": "Example"
   },
   {
    "name": "cherrie-example__code",
    "component": "Example"
   },
   {
    "name": "cherrie-example__controls",
    "component": "Example"
   },
   {
    "name": "cherrie-example__frame",
    "component": "Example"
   },
   {
    "name": "cherrie-example__note",
    "component": "Example"
   },
   {
    "name": "cherrie-example__stage",
    "component": "Example"
   },
   {
    "name": "cherrie-example__title",
    "component": "Example"
   },
   {
    "name": "cherrie-example__toggle",
    "component": "Example"
   },
   {
    "name": "cherrie-field",
    "component": "TextField"
   },
   {
    "name": "cherrie-field--medium",
    "component": "TextField"
   },
   {
    "name": "cherrie-field--short",
    "component": "TextField"
   },
   {
    "name": "cherrie-field__count",
    "component": "TextField"
   },
   {
    "name": "cherrie-field__error",
    "component": "TextField"
   },
   {
    "name": "cherrie-field__help",
    "component": "TextField"
   },
   {
    "name": "cherrie-field__label",
    "component": "TextField"
   },
   {
    "name": "cherrie-filter-bar",
    "component": "FilterBar"
   },
   {
    "name": "cherrie-filter-bar__action-label",
    "component": "FilterBar"
   },
   {
    "name": "cherrie-filter-bar__actions",
    "component": "FilterBar"
   },
   {
    "name": "cherrie-filter-bar__group",
    "component": "FilterBar"
   },
   {
    "name": "cherrie-filter-bar__label",
    "component": "FilterBar"
   },
   {
    "name": "cherrie-filter-bar__search",
    "component": "FilterBar"
   },
   {
    "name": "cherrie-filter-bar__sep",
    "component": "FilterBar"
   },
   {
    "name": "cherrie-filter-bar__sheet",
    "component": "FilterBar"
   },
   {
    "name": "cherrie-filter-bar__sheet-actions",
    "component": "FilterBar"
   },
   {
    "name": "cherrie-filter-bar__sheet-toggle",
    "component": "FilterBar"
   },
   {
    "name": "cherrie-form-layout",
    "component": "FormLayout"
   },
   {
    "name": "cherrie-form-layout__actions",
    "component": "FormLayout"
   },
   {
    "name": "cherrie-form-layout__actions--sticky",
    "component": "FormLayout"
   },
   {
    "name": "cherrie-form-layout__desc",
    "component": "FormLayout"
   },
   {
    "name": "cherrie-form-layout__errors",
    "component": "FormLayout"
   },
   {
    "name": "cherrie-form-layout__group",
    "component": "FormLayout"
   },
   {
    "name": "cherrie-form-layout__legend",
    "component": "FormLayout"
   },
   {
    "name": "cherrie-form-layout__row",
    "component": "FormLayout"
   },
   {
    "name": "cherrie-form-layout__row--3",
    "component": "FormLayout"
   },
   {
    "name": "cherrie-form-layout__summary",
    "component": "FormLayout"
   },
   {
    "name": "cherrie-frame",
    "component": "Frame"
   },
   {
    "name": "cherrie-grid",
    "component": "Grid"
   },
   {
    "name": "cherrie-grid--12",
    "component": "Grid"
   },
   {
    "name": "cherrie-grid--2",
    "component": "Grid"
   },
   {
    "name": "cherrie-grid--3",
    "component": "Grid"
   },
   {
    "name": "cherrie-grid--4",
    "component": "Grid"
   },
   {
    "name": "cherrie-grid--6",
    "component": "Grid"
   },
   {
    "name": "cherrie-grid--auto",
    "component": "Grid"
   },
   {
    "name": "cherrie-grid--gap-12",
    "component": "Grid"
   },
   {
    "name": "cherrie-grid--gap-16",
    "component": "Grid"
   },
   {
    "name": "cherrie-grid--gap-24",
    "component": "Grid"
   },
   {
    "name": "cherrie-grid--gap-32",
    "component": "Grid"
   },
   {
    "name": "cherrie-grid--gap-8",
    "component": "Grid"
   },
   {
    "name": "cherrie-grid--gap-section",
    "component": "Grid"
   },
   {
    "name": "cherrie-grid--top",
    "component": "Grid"
   },
   {
    "name": "cherrie-grid__full",
    "component": "Grid"
   },
   {
    "name": "cherrie-grid__span-10",
    "component": "Grid"
   },
   {
    "name": "cherrie-grid__span-12",
    "component": "Grid"
   },
   {
    "name": "cherrie-grid__span-2",
    "component": "Grid"
   },
   {
    "name": "cherrie-grid__span-3",
    "component": "Grid"
   },
   {
    "name": "cherrie-grid__span-4",
    "component": "Grid"
   },
   {
    "name": "cherrie-grid__span-5",
    "component": "Grid"
   },
   {
    "name": "cherrie-grid__span-6",
    "component": "Grid"
   },
   {
    "name": "cherrie-grid__span-7",
    "component": "Grid"
   },
   {
    "name": "cherrie-grid__span-8",
    "component": "Grid"
   },
   {
    "name": "cherrie-grid__span-9",
    "component": "Grid"
   },
   {
    "name": "cherrie-heading",
    "component": "Heading"
   },
   {
    "name": "cherrie-heading--1",
    "component": "Heading"
   },
   {
    "name": "cherrie-heading--2",
    "component": "Heading"
   },
   {
    "name": "cherrie-heading--3",
    "component": "Heading"
   },
   {
    "name": "cherrie-heading--4",
    "component": "Heading"
   },
   {
    "name": "cherrie-heading--display",
    "component": "Heading"
   },
   {
    "name": "cherrie-heading--display-lg",
    "component": "Heading"
   },
   {
    "name": "cherrie-heading-group",
    "component": "Heading"
   },
   {
    "name": "cherrie-heading-row",
    "component": "Heading"
   },
   {
    "name": "cherrie-heading-row__actions",
    "component": "Heading"
   },
   {
    "name": "cherrie-heading__desc",
    "component": "Heading"
   },
   {
    "name": "cherrie-heading__eyebrow",
    "component": "Heading"
   },
   {
    "name": "cherrie-hover-card",
    "component": "HoverCard"
   },
   {
    "name": "cherrie-hover-card-anchor",
    "component": "HoverCard"
   },
   {
    "name": "cherrie-hover-card__body",
    "component": "HoverCard"
   },
   {
    "name": "cherrie-hover-card__foot",
    "component": "HoverCard"
   },
   {
    "name": "cherrie-hover-card__head",
    "component": "HoverCard"
   },
   {
    "name": "cherrie-hover-card__meta",
    "component": "HoverCard"
   },
   {
    "name": "cherrie-hover-card__name",
    "component": "HoverCard"
   },
   {
    "name": "cherrie-hover-card__who",
    "component": "HoverCard"
   },
   {
    "name": "cherrie-icon",
    "component": "Icon"
   },
   {
    "name": "cherrie-icon--lg",
    "component": "Icon"
   },
   {
    "name": "cherrie-icon--muted",
    "component": "Icon"
   },
   {
    "name": "cherrie-icon--sm",
    "component": "Icon"
   },
   {
    "name": "cherrie-inline-confirm",
    "component": "InlineConfirm"
   },
   {
    "name": "cherrie-inline-confirm__actions",
    "component": "InlineConfirm"
   },
   {
    "name": "cherrie-inline-confirm__box",
    "component": "InlineConfirm"
   },
   {
    "name": "cherrie-inline-confirm__error",
    "component": "InlineConfirm"
   },
   {
    "name": "cherrie-inline-confirm__text",
    "component": "InlineConfirm"
   },
   {
    "name": "cherrie-input",
    "component": "TextField"
   },
   {
    "name": "cherrie-input--lg",
    "component": "TextField"
   },
   {
    "name": "cherrie-input--sm",
    "component": "TextField"
   },
   {
    "name": "cherrie-input-wrap",
    "component": "TextField"
   },
   {
    "name": "cherrie-input-wrap__end",
    "component": "TextField"
   },
   {
    "name": "cherrie-kbd",
    "component": "Kbd"
   },
   {
    "name": "cherrie-kbd--lg",
    "component": "Kbd"
   },
   {
    "name": "cherrie-kbd--sm",
    "component": "Kbd"
   },
   {
    "name": "cherrie-kbd-combo",
    "component": "Kbd"
   },
   {
    "name": "cherrie-kbd-combo__sep",
    "component": "Kbd"
   },
   {
    "name": "cherrie-lines",
    "component": "Lines"
   },
   {
    "name": "cherrie-link",
    "component": "Link"
   },
   {
    "name": "cherrie-link--external",
    "component": "Link"
   },
   {
    "name": "cherrie-link--more",
    "component": "Link"
   },
   {
    "name": "cherrie-link--subtle",
    "component": "Link"
   },
   {
    "name": "cherrie-link__ext",
    "component": "Link"
   },
   {
    "name": "cherrie-list",
    "component": "List"
   },
   {
    "name": "cherrie-list--card",
    "component": "List"
   },
   {
    "name": "cherrie-list--divided",
    "component": "List"
   },
   {
    "name": "cherrie-list__actions",
    "component": "List"
   },
   {
    "name": "cherrie-list__body",
    "component": "List"
   },
   {
    "name": "cherrie-list__description",
    "component": "List"
   },
   {
    "name": "cherrie-list__description--truncate",
    "component": "List"
   },
   {
    "name": "cherrie-list__heading",
    "component": "List"
   },
   {
    "name": "cherrie-list__leading",
    "component": "List"
   },
   {
    "name": "cherrie-list__meta",
    "component": "List"
   },
   {
    "name": "cherrie-list__row",
    "component": "List"
   },
   {
    "name": "cherrie-list__title",
    "component": "List"
   },
   {
    "name": "cherrie-list__title--truncate",
    "component": "List"
   },
   {
    "name": "cherrie-loading",
    "component": "Spinner"
   },
   {
    "name": "cherrie-mark",
    "component": "Text"
   },
   {
    "name": "cherrie-menu",
    "component": "Menu"
   },
   {
    "name": "cherrie-menu--end",
    "component": "Menu"
   },
   {
    "name": "cherrie-menu-anchor",
    "component": "Menu"
   },
   {
    "name": "cherrie-menu__check",
    "component": "Menu"
   },
   {
    "name": "cherrie-menu__item",
    "component": "Menu"
   },
   {
    "name": "cherrie-menu__item--danger",
    "component": "Menu"
   },
   {
    "name": "cherrie-menu__label",
    "component": "Menu"
   },
   {
    "name": "cherrie-menu__sep",
    "component": "Menu"
   },
   {
    "name": "cherrie-menu__text",
    "component": "Menu"
   },
   {
    "name": "cherrie-metadata",
    "component": "MetadataList"
   },
   {
    "name": "cherrie-metadata--columns",
    "component": "MetadataList"
   },
   {
    "name": "cherrie-metadata--horizontal",
    "component": "MetadataList"
   },
   {
    "name": "cherrie-metadata__copy",
    "component": "MetadataList"
   },
   {
    "name": "cherrie-metadata__empty",
    "component": "MetadataList"
   },
   {
    "name": "cherrie-metadata__item",
    "component": "MetadataList"
   },
   {
    "name": "cherrie-metadata__value",
    "component": "MetadataList"
   },
   {
    "name": "cherrie-mobile-menu",
    "component": "MobileNav"
   },
   {
    "name": "cherrie-mobile-menu__body",
    "component": "MobileNav"
   },
   {
    "name": "cherrie-mobile-menu__foot",
    "component": "MobileNav"
   },
   {
    "name": "cherrie-mobile-menu__group-title",
    "component": "MobileNav"
   },
   {
    "name": "cherrie-mobile-menu__head",
    "component": "MobileNav"
   },
   {
    "name": "cherrie-mobile-menu__link",
    "component": "MobileNav"
   },
   {
    "name": "cherrie-mobile-menu__list",
    "component": "MobileNav"
   },
   {
    "name": "cherrie-mobile-menu__panel",
    "component": "MobileNav"
   },
   {
    "name": "cherrie-mobile-menu__title",
    "component": "MobileNav"
   },
   {
    "name": "cherrie-mobile-nav",
    "component": "MobileNav"
   },
   {
    "name": "cherrie-mobile-nav--fixed",
    "component": "MobileNav"
   },
   {
    "name": "cherrie-mobile-nav__badge",
    "component": "MobileNav"
   },
   {
    "name": "cherrie-mobile-nav__icon",
    "component": "MobileNav"
   },
   {
    "name": "cherrie-mobile-nav__item",
    "component": "MobileNav"
   },
   {
    "name": "cherrie-mobile-nav__label",
    "component": "MobileNav"
   },
   {
    "name": "cherrie-number-input",
    "component": "NumberInput"
   },
   {
    "name": "cherrie-number-input--block",
    "component": "NumberInput"
   },
   {
    "name": "cherrie-number-input--lg",
    "component": "NumberInput"
   },
   {
    "name": "cherrie-number-input--sm",
    "component": "NumberInput"
   },
   {
    "name": "cherrie-number-input__btn",
    "component": "NumberInput"
   },
   {
    "name": "cherrie-number-input__input",
    "component": "NumberInput"
   },
   {
    "name": "cherrie-number-input__minus",
    "component": "NumberInput"
   },
   {
    "name": "cherrie-number-input__plus",
    "component": "NumberInput"
   },
   {
    "name": "cherrie-number-input__unit",
    "component": "NumberInput"
   },
   {
    "name": "cherrie-otp-input",
    "component": "OtpInput"
   },
   {
    "name": "cherrie-otp-input__cell",
    "component": "OtpInput"
   },
   {
    "name": "cherrie-otp-input__cells",
    "component": "OtpInput"
   },
   {
    "name": "cherrie-otp-input__resend",
    "component": "OtpInput"
   },
   {
    "name": "cherrie-overflow",
    "component": "OverflowList"
   },
   {
    "name": "cherrie-overflow__item",
    "component": "OverflowList"
   },
   {
    "name": "cherrie-overflow__measure",
    "component": "OverflowList"
   },
   {
    "name": "cherrie-overflow__more",
    "component": "OverflowList"
   },
   {
    "name": "cherrie-overflow__panel",
    "component": "OverflowList"
   },
   {
    "name": "cherrie-overflow__panel-list",
    "component": "OverflowList"
   },
   {
    "name": "cherrie-overflow__track",
    "component": "OverflowList"
   },
   {
    "name": "cherrie-page",
    "component": "Page"
   },
   {
    "name": "cherrie-page-header",
    "component": "Page"
   },
   {
    "name": "cherrie-page-header__actions",
    "component": "Page"
   },
   {
    "name": "cherrie-page-header__desc",
    "component": "Page"
   },
   {
    "name": "cherrie-page-header__label",
    "component": "Page"
   },
   {
    "name": "cherrie-page-header__meta",
    "component": "Page"
   },
   {
    "name": "cherrie-page-header__row",
    "component": "Page"
   },
   {
    "name": "cherrie-page-header__title",
    "component": "Page"
   },
   {
    "name": "cherrie-page-shell",
    "component": "Page"
   },
   {
    "name": "cherrie-page-shell--fold-lg",
    "component": "Page"
   },
   {
    "name": "cherrie-page-shell__nav",
    "component": "Page"
   },
   {
    "name": "cherrie-page__aside",
    "component": "Page"
   },
   {
    "name": "cherrie-page__body",
    "component": "Page"
   },
   {
    "name": "cherrie-pagination",
    "component": "Pagination"
   },
   {
    "name": "cherrie-pagination--compact",
    "component": "Pagination"
   },
   {
    "name": "cherrie-pagination__gap",
    "component": "Pagination"
   },
   {
    "name": "cherrie-pagination__list",
    "component": "Pagination"
   },
   {
    "name": "cherrie-pagination__nav",
    "component": "Pagination"
   },
   {
    "name": "cherrie-pagination__page",
    "component": "Pagination"
   },
   {
    "name": "cherrie-pagination__position",
    "component": "Pagination"
   },
   {
    "name": "cherrie-pagination__range",
    "component": "Pagination"
   },
   {
    "name": "cherrie-pagination__summary",
    "component": "Pagination"
   },
   {
    "name": "cherrie-popover",
    "component": "Popover"
   },
   {
    "name": "cherrie-popover--end",
    "component": "Popover"
   },
   {
    "name": "cherrie-popover--top",
    "component": "Popover"
   },
   {
    "name": "cherrie-popover-anchor",
    "component": "Popover"
   },
   {
    "name": "cherrie-popover__body",
    "component": "Popover"
   },
   {
    "name": "cherrie-popover__foot",
    "component": "Popover"
   },
   {
    "name": "cherrie-popover__title",
    "component": "Popover"
   },
   {
    "name": "cherrie-progress",
    "component": "Progress"
   },
   {
    "name": "cherrie-progress--danger",
    "component": "Progress"
   },
   {
    "name": "cherrie-progress--sm",
    "component": "Progress"
   },
   {
    "name": "cherrie-progress--success",
    "component": "Progress"
   },
   {
    "name": "cherrie-progress--warning",
    "component": "Progress"
   },
   {
    "name": "cherrie-progress-field",
    "component": "Progress"
   },
   {
    "name": "cherrie-progress-field__head",
    "component": "Progress"
   },
   {
    "name": "cherrie-progress-field__label",
    "component": "Progress"
   },
   {
    "name": "cherrie-progress-field__value",
    "component": "Progress"
   },
   {
    "name": "cherrie-progress-steps",
    "component": "Progress"
   },
   {
    "name": "cherrie-progress-steps__step",
    "component": "Progress"
   },
   {
    "name": "cherrie-progress-track",
    "component": "Progress"
   },
   {
    "name": "cherrie-progress__bar",
    "component": "Progress"
   },
   {
    "name": "cherrie-progress__mark",
    "component": "Progress"
   },
   {
    "name": "cherrie-progress__mark-label",
    "component": "Progress"
   },
   {
    "name": "cherrie-prose",
    "component": "Markdown"
   },
   {
    "name": "cherrie-prose--nested",
    "component": "Markdown"
   },
   {
    "name": "cherrie-prose--raw",
    "component": "Markdown"
   },
   {
    "name": "cherrie-prose--sm",
    "component": "Markdown"
   },
   {
    "name": "cherrie-prose__anchor",
    "component": "Markdown"
   },
   {
    "name": "cherrie-prose__scroll",
    "component": "Markdown"
   },
   {
    "name": "cherrie-radio",
    "component": "Checkbox"
   },
   {
    "name": "cherrie-radio__dot",
    "component": "Checkbox"
   },
   {
    "name": "cherrie-reveal",
    "component": "Skeleton"
   },
   {
    "name": "cherrie-row-list",
    "component": "RowList"
   },
   {
    "name": "cherrie-row-list__cell",
    "component": "RowList"
   },
   {
    "name": "cherrie-row-list__cell--accent",
    "component": "RowList"
   },
   {
    "name": "cherrie-row-list__cell--end",
    "component": "RowList"
   },
   {
    "name": "cherrie-row-list__cell--strong",
    "component": "RowList"
   },
   {
    "name": "cherrie-row-list__head",
    "component": "RowList"
   },
   {
    "name": "cherrie-row-list__kind",
    "component": "RowList"
   },
   {
    "name": "cherrie-row-list__mark",
    "component": "RowList"
   },
   {
    "name": "cherrie-row-list__more",
    "component": "RowList"
   },
   {
    "name": "cherrie-row-list__row",
    "component": "RowList"
   },
   {
    "name": "cherrie-row-list__rows",
    "component": "RowList"
   },
   {
    "name": "cherrie-row-list__title",
    "component": "RowList"
   },
   {
    "name": "cherrie-scroll-area",
    "component": "ScrollArea"
   },
   {
    "name": "cherrie-scroll-area--horizontal",
    "component": "ScrollArea"
   },
   {
    "name": "cherrie-section",
    "component": "Section"
   },
   {
    "name": "cherrie-section--divided",
    "component": "Section"
   },
   {
    "name": "cherrie-section-summary",
    "component": "SectionSummary"
   },
   {
    "name": "cherrie-section-summary__count",
    "component": "SectionSummary"
   },
   {
    "name": "cherrie-section-summary__item",
    "component": "SectionSummary"
   },
   {
    "name": "cherrie-section-summary__item--danger",
    "component": "SectionSummary"
   },
   {
    "name": "cherrie-section-summary__item--info",
    "component": "SectionSummary"
   },
   {
    "name": "cherrie-section-summary__item--success",
    "component": "SectionSummary"
   },
   {
    "name": "cherrie-section-summary__item--warning",
    "component": "SectionSummary"
   },
   {
    "name": "cherrie-section-summary__label",
    "component": "SectionSummary"
   },
   {
    "name": "cherrie-section-summary__list",
    "component": "SectionSummary"
   },
   {
    "name": "cherrie-section__actions",
    "component": "Section"
   },
   {
    "name": "cherrie-section__count",
    "component": "Section"
   },
   {
    "name": "cherrie-section__desc",
    "component": "Section"
   },
   {
    "name": "cherrie-section__eyebrow",
    "component": "Section"
   },
   {
    "name": "cherrie-section__header",
    "component": "Section"
   },
   {
    "name": "cherrie-section__heading",
    "component": "Section"
   },
   {
    "name": "cherrie-section__none",
    "component": "Section"
   },
   {
    "name": "cherrie-section__title",
    "component": "Section"
   },
   {
    "name": "cherrie-section__titleline",
    "component": "Section"
   },
   {
    "name": "cherrie-segmented",
    "component": "SegmentedControl"
   },
   {
    "name": "cherrie-segmented--block",
    "component": "SegmentedControl"
   },
   {
    "name": "cherrie-segmented--on-sunken",
    "component": "SegmentedControl"
   },
   {
    "name": "cherrie-segmented--sm",
    "component": "SegmentedControl"
   },
   {
    "name": "cherrie-segmented__input",
    "component": "SegmentedControl"
   },
   {
    "name": "cherrie-segmented__item",
    "component": "SegmentedControl"
   },
   {
    "name": "cherrie-segmented__item--icon",
    "component": "SegmentedControl"
   },
   {
    "name": "cherrie-segmented__thumb",
    "component": "SegmentedControl"
   },
   {
    "name": "cherrie-select-wrap",
    "component": "Select"
   },
   {
    "name": "cherrie-selectable-card",
    "component": "SelectableCard"
   },
   {
    "name": "cherrie-selectable-card-group",
    "component": "SelectableCard"
   },
   {
    "name": "cherrie-selectable-card__body",
    "component": "SelectableCard"
   },
   {
    "name": "cherrie-selectable-card__desc",
    "component": "SelectableCard"
   },
   {
    "name": "cherrie-selectable-card__head",
    "component": "SelectableCard"
   },
   {
    "name": "cherrie-selectable-card__input",
    "component": "SelectableCard"
   },
   {
    "name": "cherrie-selectable-card__list",
    "component": "SelectableCard"
   },
   {
    "name": "cherrie-selectable-card__mark",
    "component": "SelectableCard"
   },
   {
    "name": "cherrie-selectable-card__price",
    "component": "SelectableCard"
   },
   {
    "name": "cherrie-sidebar",
    "component": "SidebarNav"
   },
   {
    "name": "cherrie-sidebar__brand",
    "component": "SidebarNav"
   },
   {
    "name": "cherrie-sidebar__chevron",
    "component": "SidebarNav"
   },
   {
    "name": "cherrie-sidebar__count",
    "component": "SidebarNav"
   },
   {
    "name": "cherrie-sidebar__count--danger",
    "component": "SidebarNav"
   },
   {
    "name": "cherrie-sidebar__group",
    "component": "SidebarNav"
   },
   {
    "name": "cherrie-sidebar__group-title",
    "component": "SidebarNav"
   },
   {
    "name": "cherrie-sidebar__item",
    "component": "SidebarNav"
   },
   {
    "name": "cherrie-sidebar__label",
    "component": "SidebarNav"
   },
   {
    "name": "cherrie-sidebar__list",
    "component": "SidebarNav"
   },
   {
    "name": "cherrie-sidebar__logo",
    "component": "SidebarNav"
   },
   {
    "name": "cherrie-sidebar__sub",
    "component": "SidebarNav"
   },
   {
    "name": "cherrie-sidebar__sublink",
    "component": "SidebarNav"
   },
   {
    "name": "cherrie-skeleton",
    "component": "Skeleton"
   },
   {
    "name": "cherrie-skeleton--block",
    "component": "Skeleton"
   },
   {
    "name": "cherrie-skeleton--circle",
    "component": "Skeleton"
   },
   {
    "name": "cherrie-skeleton--text",
    "component": "Skeleton"
   },
   {
    "name": "cherrie-skeleton--title",
    "component": "Skeleton"
   },
   {
    "name": "cherrie-slider",
    "component": "Slider"
   },
   {
    "name": "cherrie-slider__head",
    "component": "Slider"
   },
   {
    "name": "cherrie-slider__input",
    "component": "Slider"
   },
   {
    "name": "cherrie-slider__label",
    "component": "Slider"
   },
   {
    "name": "cherrie-slider__scale",
    "component": "Slider"
   },
   {
    "name": "cherrie-slider__value",
    "component": "Slider"
   },
   {
    "name": "cherrie-spinner",
    "component": "Spinner"
   },
   {
    "name": "cherrie-spinner--accent",
    "component": "Spinner"
   },
   {
    "name": "cherrie-spinner--lg",
    "component": "Spinner"
   },
   {
    "name": "cherrie-spinner--md",
    "component": "Spinner"
   },
   {
    "name": "cherrie-spinner--xl",
    "component": "Spinner"
   },
   {
    "name": "cherrie-stack",
    "component": "Stack"
   },
   {
    "name": "cherrie-stack--12",
    "component": "Stack"
   },
   {
    "name": "cherrie-stack--16",
    "component": "Stack"
   },
   {
    "name": "cherrie-stack--2",
    "component": "Stack"
   },
   {
    "name": "cherrie-stack--24",
    "component": "Stack"
   },
   {
    "name": "cherrie-stack--32",
    "component": "Stack"
   },
   {
    "name": "cherrie-stack--4",
    "component": "Stack"
   },
   {
    "name": "cherrie-stack--8",
    "component": "Stack"
   },
   {
    "name": "cherrie-stack--block",
    "component": "Stack"
   },
   {
    "name": "cherrie-stack--center",
    "component": "Stack"
   },
   {
    "name": "cherrie-stack--end",
    "component": "Stack"
   },
   {
    "name": "cherrie-stack--group",
    "component": "Stack"
   },
   {
    "name": "cherrie-stack--item",
    "component": "Stack"
   },
   {
    "name": "cherrie-stack--section",
    "component": "Stack"
   },
   {
    "name": "cherrie-stack--start",
    "component": "Stack"
   },
   {
    "name": "cherrie-stack--stretch",
    "component": "Stack"
   },
   {
    "name": "cherrie-stack--tight",
    "component": "Stack"
   },
   {
    "name": "cherrie-stat",
    "component": "Stat"
   },
   {
    "name": "cherrie-stat--interactive",
    "component": "Stat"
   },
   {
    "name": "cherrie-stat-group",
    "component": "Stat"
   },
   {
    "name": "cherrie-stat-group--joined",
    "component": "Stat"
   },
   {
    "name": "cherrie-stat__delta",
    "component": "Stat"
   },
   {
    "name": "cherrie-stat__delta--danger",
    "component": "Stat"
   },
   {
    "name": "cherrie-stat__delta--success",
    "component": "Stat"
   },
   {
    "name": "cherrie-stat__digit",
    "component": "Stat"
   },
   {
    "name": "cherrie-stat__label",
    "component": "Stat"
   },
   {
    "name": "cherrie-stat__number",
    "component": "Stat"
   },
   {
    "name": "cherrie-stat__spark",
    "component": "Stat"
   },
   {
    "name": "cherrie-stat__unit",
    "component": "Stat"
   },
   {
    "name": "cherrie-stat__value",
    "component": "Stat"
   },
   {
    "name": "cherrie-stat__vs",
    "component": "Stat"
   },
   {
    "name": "cherrie-status",
    "component": "StatusDot"
   },
   {
    "name": "cherrie-status--sm",
    "component": "StatusDot"
   },
   {
    "name": "cherrie-status-bar",
    "component": "StatusBar"
   },
   {
    "name": "cherrie-status-bar--lg",
    "component": "StatusBar"
   },
   {
    "name": "cherrie-status-bar-field",
    "component": "StatusBar"
   },
   {
    "name": "cherrie-status-bar-field__value",
    "component": "StatusBar"
   },
   {
    "name": "cherrie-status-bar__key",
    "component": "StatusBar"
   },
   {
    "name": "cherrie-status-bar__key--danger",
    "component": "StatusBar"
   },
   {
    "name": "cherrie-status-bar__key--info",
    "component": "StatusBar"
   },
   {
    "name": "cherrie-status-bar__key--later",
    "component": "StatusBar"
   },
   {
    "name": "cherrie-status-bar__key--success",
    "component": "StatusBar"
   },
   {
    "name": "cherrie-status-bar__key--warning",
    "component": "StatusBar"
   },
   {
    "name": "cherrie-status-bar__legend",
    "component": "StatusBar"
   },
   {
    "name": "cherrie-status-bar__n",
    "component": "StatusBar"
   },
   {
    "name": "cherrie-status-bar__seg",
    "component": "StatusBar"
   },
   {
    "name": "cherrie-status-bar__seg--danger",
    "component": "StatusBar"
   },
   {
    "name": "cherrie-status-bar__seg--info",
    "component": "StatusBar"
   },
   {
    "name": "cherrie-status-bar__seg--later",
    "component": "StatusBar"
   },
   {
    "name": "cherrie-status-bar__seg--success",
    "component": "StatusBar"
   },
   {
    "name": "cherrie-status-bar__seg--warning",
    "component": "StatusBar"
   },
   {
    "name": "cherrie-status-dot",
    "component": "StatusDot"
   },
   {
    "name": "cherrie-status-dot--danger",
    "component": "StatusDot"
   },
   {
    "name": "cherrie-status-dot--hollow",
    "component": "StatusDot"
   },
   {
    "name": "cherrie-status-dot--info",
    "component": "StatusDot"
   },
   {
    "name": "cherrie-status-dot--key",
    "component": "StatusDot"
   },
   {
    "name": "cherrie-status-dot--lg",
    "component": "StatusDot"
   },
   {
    "name": "cherrie-status-dot--live",
    "component": "StatusDot"
   },
   {
    "name": "cherrie-status-dot--neutral",
    "component": "StatusDot"
   },
   {
    "name": "cherrie-status-dot--sm",
    "component": "StatusDot"
   },
   {
    "name": "cherrie-status-dot--success",
    "component": "StatusDot"
   },
   {
    "name": "cherrie-status-dot--warning",
    "component": "StatusDot"
   },
   {
    "name": "cherrie-stepper",
    "component": "Stepper"
   },
   {
    "name": "cherrie-stepper--vertical",
    "component": "Stepper"
   },
   {
    "name": "cherrie-stepper__body",
    "component": "Stepper"
   },
   {
    "name": "cherrie-stepper__check",
    "component": "Stepper"
   },
   {
    "name": "cherrie-stepper__desc",
    "component": "Stepper"
   },
   {
    "name": "cherrie-stepper__marker",
    "component": "Stepper"
   },
   {
    "name": "cherrie-stepper__num",
    "component": "Stepper"
   },
   {
    "name": "cherrie-stepper__status",
    "component": "Stepper"
   },
   {
    "name": "cherrie-stepper__step",
    "component": "Stepper"
   },
   {
    "name": "cherrie-stepper__title",
    "component": "Stepper"
   },
   {
    "name": "cherrie-switch",
    "component": "Switch"
   },
   {
    "name": "cherrie-switch__track",
    "component": "Switch"
   },
   {
    "name": "cherrie-table",
    "component": "Table"
   },
   {
    "name": "cherrie-table--comfortable",
    "component": "Table"
   },
   {
    "name": "cherrie-table--compact",
    "component": "Table"
   },
   {
    "name": "cherrie-table--fixed",
    "component": "Table"
   },
   {
    "name": "cherrie-table--single",
    "component": "Table"
   },
   {
    "name": "cherrie-table--stack",
    "component": "Table"
   },
   {
    "name": "cherrie-table-wrap",
    "component": "Table"
   },
   {
    "name": "cherrie-table-wrap--scroll",
    "component": "Table"
   },
   {
    "name": "cherrie-table-wrap--stack",
    "component": "Table"
   },
   {
    "name": "cherrie-table__danger",
    "component": "Table"
   },
   {
    "name": "cherrie-table__expand",
    "component": "Table"
   },
   {
    "name": "cherrie-table__group-name",
    "component": "Table"
   },
   {
    "name": "cherrie-table__muted",
    "component": "Table"
   },
   {
    "name": "cherrie-table__nowrap",
    "component": "Table"
   },
   {
    "name": "cherrie-table__num",
    "component": "Table"
   },
   {
    "name": "cherrie-table__primary",
    "component": "Table"
   },
   {
    "name": "cherrie-table__row--interactive",
    "component": "Table"
   },
   {
    "name": "cherrie-table__sort",
    "component": "Table"
   },
   {
    "name": "cherrie-table__sort-down",
    "component": "Table"
   },
   {
    "name": "cherrie-table__sort-up",
    "component": "Table"
   },
   {
    "name": "cherrie-table__sub",
    "component": "Table"
   },
   {
    "name": "cherrie-table__truncate",
    "component": "Table"
   },
   {
    "name": "cherrie-tabs__indicator",
    "component": "Tabs"
   },
   {
    "name": "cherrie-tabs__list",
    "component": "Tabs"
   },
   {
    "name": "cherrie-tabs__panel",
    "component": "Tabs"
   },
   {
    "name": "cherrie-tabs__tab",
    "component": "Tabs"
   },
   {
    "name": "cherrie-tag",
    "component": "Tag"
   },
   {
    "name": "cherrie-tag--filter",
    "component": "Tag"
   },
   {
    "name": "cherrie-tag-group",
    "component": "Tag"
   },
   {
    "name": "cherrie-tag__n",
    "component": "Tag"
   },
   {
    "name": "cherrie-tag__remove",
    "component": "Tag"
   },
   {
    "name": "cherrie-tag__text",
    "component": "Tag"
   },
   {
    "name": "cherrie-text",
    "component": "Text"
   },
   {
    "name": "cherrie-text--caption",
    "component": "Text"
   },
   {
    "name": "cherrie-text--clamp-2",
    "component": "Text"
   },
   {
    "name": "cherrie-text--clamp-3",
    "component": "Text"
   },
   {
    "name": "cherrie-text--danger",
    "component": "Text"
   },
   {
    "name": "cherrie-text--lg",
    "component": "Text"
   },
   {
    "name": "cherrie-text--medium",
    "component": "Text"
   },
   {
    "name": "cherrie-text--meta",
    "component": "Text"
   },
   {
    "name": "cherrie-text--muted",
    "component": "Text"
   },
   {
    "name": "cherrie-text--prose",
    "component": "Text"
   },
   {
    "name": "cherrie-text--sm",
    "component": "Text"
   },
   {
    "name": "cherrie-text--strong",
    "component": "Text"
   },
   {
    "name": "cherrie-text--subtle",
    "component": "Text"
   },
   {
    "name": "cherrie-text--success",
    "component": "Text"
   },
   {
    "name": "cherrie-text--tabular",
    "component": "Text"
   },
   {
    "name": "cherrie-text--truncate",
    "component": "Text"
   },
   {
    "name": "cherrie-time-input__list",
    "component": "TimeInput"
   },
   {
    "name": "cherrie-time-input__open",
    "component": "TimeInput"
   },
   {
    "name": "cherrie-time-input__option",
    "component": "TimeInput"
   },
   {
    "name": "cherrie-timeline",
    "component": "Timeline"
   },
   {
    "name": "cherrie-timeline__body",
    "component": "Timeline"
   },
   {
    "name": "cherrie-timeline__desc",
    "component": "Timeline"
   },
   {
    "name": "cherrie-timeline__dot",
    "component": "Timeline"
   },
   {
    "name": "cherrie-timeline__item",
    "component": "Timeline"
   },
   {
    "name": "cherrie-timeline__item--danger",
    "component": "Timeline"
   },
   {
    "name": "cherrie-timeline__item--info",
    "component": "Timeline"
   },
   {
    "name": "cherrie-timeline__item--success",
    "component": "Timeline"
   },
   {
    "name": "cherrie-timeline__item--warning",
    "component": "Timeline"
   },
   {
    "name": "cherrie-timeline__time",
    "component": "Timeline"
   },
   {
    "name": "cherrie-timeline__title",
    "component": "Timeline"
   },
   {
    "name": "cherrie-timeline__who",
    "component": "Timeline"
   },
   {
    "name": "cherrie-timer",
    "component": "Timer"
   },
   {
    "name": "cherrie-timer-resend",
    "component": "Timer"
   },
   {
    "name": "cherrie-timer-resend__count",
    "component": "Timer"
   },
   {
    "name": "cherrie-timer__actions",
    "component": "Timer"
   },
   {
    "name": "cherrie-timer__display",
    "component": "Timer"
   },
   {
    "name": "cherrie-timestamp",
    "component": "Timestamp"
   },
   {
    "name": "cherrie-timestamp--body",
    "component": "Timestamp"
   },
   {
    "name": "cherrie-toast",
    "component": "Toast"
   },
   {
    "name": "cherrie-toast--danger",
    "component": "Toast"
   },
   {
    "name": "cherrie-toast--info",
    "component": "Toast"
   },
   {
    "name": "cherrie-toast--success",
    "component": "Toast"
   },
   {
    "name": "cherrie-toast--warning",
    "component": "Toast"
   },
   {
    "name": "cherrie-toast__action",
    "component": "Toast"
   },
   {
    "name": "cherrie-toast__body",
    "component": "Toast"
   },
   {
    "name": "cherrie-toast__close",
    "component": "Toast"
   },
   {
    "name": "cherrie-toast__text",
    "component": "Toast"
   },
   {
    "name": "cherrie-toast__title",
    "component": "Toast"
   },
   {
    "name": "cherrie-toc",
    "component": "TableOfContents"
   },
   {
    "name": "cherrie-toc--fold",
    "component": "TableOfContents"
   },
   {
    "name": "cherrie-toc--sticky",
    "component": "TableOfContents"
   },
   {
    "name": "cherrie-toc__link",
    "component": "TableOfContents"
   },
   {
    "name": "cherrie-toc__list",
    "component": "TableOfContents"
   },
   {
    "name": "cherrie-toc__title",
    "component": "TableOfContents"
   },
   {
    "name": "cherrie-toc__toggle",
    "component": "TableOfContents"
   },
   {
    "name": "cherrie-toc__toggle-current",
    "component": "TableOfContents"
   },
   {
    "name": "cherrie-toc__toggle-label",
    "component": "TableOfContents"
   },
   {
    "name": "cherrie-toggle-button",
    "component": "ToggleButton"
   },
   {
    "name": "cherrie-toggle-button--icon",
    "component": "ToggleButton"
   },
   {
    "name": "cherrie-toggle-button--outline",
    "component": "ToggleButton"
   },
   {
    "name": "cherrie-toggle-button--sm",
    "component": "ToggleButton"
   },
   {
    "name": "cherrie-toggle-group",
    "component": "ToggleGroup"
   },
   {
    "name": "cherrie-toggle-group--outline",
    "component": "ToggleGroup"
   },
   {
    "name": "cherrie-toolbar",
    "component": "Toolbar"
   },
   {
    "name": "cherrie-toolbar__group",
    "component": "Toolbar"
   },
   {
    "name": "cherrie-toolbar__items",
    "component": "Toolbar"
   },
   {
    "name": "cherrie-toolbar__more",
    "component": "Toolbar"
   },
   {
    "name": "cherrie-toolbar__sep",
    "component": "Toolbar"
   },
   {
    "name": "cherrie-toolbar__spacer",
    "component": "Toolbar"
   },
   {
    "name": "cherrie-tooltip",
    "component": "Tooltip"
   },
   {
    "name": "cherrie-tooltip-anchor",
    "component": "Tooltip"
   },
   {
    "name": "cherrie-top-nav",
    "component": "TopNav"
   },
   {
    "name": "cherrie-top-nav__actions",
    "component": "TopNav"
   },
   {
    "name": "cherrie-top-nav__avatar",
    "component": "TopNav"
   },
   {
    "name": "cherrie-top-nav__brand",
    "component": "TopNav"
   },
   {
    "name": "cherrie-top-nav__inner",
    "component": "TopNav"
   },
   {
    "name": "cherrie-top-nav__link",
    "component": "TopNav"
   },
   {
    "name": "cherrie-top-nav__links",
    "component": "TopNav"
   },
   {
    "name": "cherrie-tree",
    "component": "TreeList"
   },
   {
    "name": "cherrie-tree__caret",
    "component": "TreeList"
   },
   {
    "name": "cherrie-tree__file",
    "component": "TreeList"
   },
   {
    "name": "cherrie-tree__folder",
    "component": "TreeList"
   },
   {
    "name": "cherrie-tree__label",
    "component": "TreeList"
   },
   {
    "name": "cherrie-tree__row",
    "component": "TreeList"
   },
   {
    "name": "cherrie-upload",
    "component": "FileUpload"
   },
   {
    "name": "cherrie-upload__drop",
    "component": "FileUpload"
   },
   {
    "name": "cherrie-upload__error",
    "component": "FileUpload"
   },
   {
    "name": "cherrie-upload__hint",
    "component": "FileUpload"
   },
   {
    "name": "cherrie-upload__icon",
    "component": "FileUpload"
   },
   {
    "name": "cherrie-upload__info",
    "component": "FileUpload"
   },
   {
    "name": "cherrie-upload__input",
    "component": "FileUpload"
   },
   {
    "name": "cherrie-upload__item",
    "component": "FileUpload"
   },
   {
    "name": "cherrie-upload__list",
    "component": "FileUpload"
   },
   {
    "name": "cherrie-upload__name",
    "component": "FileUpload"
   },
   {
    "name": "cherrie-upload__size",
    "component": "FileUpload"
   },
   {
    "name": "cherrie-upload__title",
    "component": "FileUpload"
   }
  ]
 },
 "guides": {
  "using": {
   "title": "Cherrie 쓰는 법",
   "intro": [
    {
     "t": "p",
     "text": "Cherrie를 제품에 넣는 길은 넷이고, 제품이 React를 쓰는지와 파일을 둘 수 있는지로 고른다. 이 문서는 길마다의 설치 절차, 화면을 짤 때 지킬 규칙, Tailwind·TypeScript와 함께 쓰는 법, 0.1(Armatura)에서 옮기는 법을 적는다."
    },
    {
     "t": "ul",
     "items": [
      {
       "blocks": [
        {
         "t": "p",
         "text": "원본: https://github.com/yjun1806/armatura (공개, MIT). npm 패키지 이름은 `cherrie`다."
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
         "text": "브라우저 기준선: 각 브라우저의 최신 판, Safari 26 이다. CSS가 `popover`·`@starting-style`·anchor positioning 을 쓰고, JS는 ES2022 문법이다. 제품이 더 낮은 브라우저를 지원해야 하면 그 제품에서 따로 바꾼다."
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
       "text": "Claude Code·Codex 같은 AI 도구에 아래 안내문을 그대로 붙여 넣는다. 어떤 견본에서 시작하는지, 무엇을 검사하는지는 안내문이 가리키는 목록과 짝 문서에 있어서 안내문에는 경로를 적지 않는다. 특정 쪽 그대로 만들게 하려면 문서 사이트 그 쪽의 링크를 함께 준다."
      },
      {
       "t": "code",
       "lang": "",
       "text": "이 프로젝트의 화면을 Cherrie 디자인 시스템으로 만든다. https://yjun1806.github.io/armatura/llms.txt 를 원문 그대로 받아 읽고, 거기 적힌 시작 순서를 따른다.",
       "label": "AI 도구에 붙여 넣을 안내문"
      },
      {
       "t": "p",
       "text": "CLI(`cherrie init`·`cherrie add`)는 규칙 요약 파일 `AGENTS.cherrie.md`를 제품의 `cherrie/` 폴더에 함께 넣는다. 이 파일은 이 문서와 원칙·기초 규칙의 핵심을 한 파일로 줄인 것이다. 제품의 `AGENTS.md`(없으면 `CLAUDE.md`)에 「화면 규칙은 cherrie/AGENTS.cherrie.md 를 따른다」 한 줄을 더한다."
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
           "text": "문서 사이트의 원칙 쪽과 기초 아홉 쪽(색·상태, 글자, 간격과 밀도, 모서리, 그림자, 움직임, 아이콘, 레이아웃, 접근성)이 규칙 전부다. 원본에서는 `docs/principles.md`와 `docs/foundations/`의 아홉 파일이다. 화면을 만들기 전에 끝까지 읽는다."
          }
         ],
         "num": 1
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "쓸 컴포넌트마다 그 부품의 짝 문서를 읽는다. `npx cherrie docs <부품>`이 터미널에 그대로 출력하고, 공개 주소는 문서 사이트 폴더의 `agents/components/<이름>.md`다. 언제 쓰나, 마크업, React로 쓰기, 행동, 하지 말 것, 끝나면 확인할 것이 한 파일에 있다. 원본에서는 `components/<이름>/README.md`와 `preview.html`이다."
          }
         ],
         "num": 2
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "새 화면은 화면 견본(템플릿)에서 시작한다. 문서 사이트 템플릿 쪽에서 가장 가까운 견본을 고르고 그 짝 문서(`agents/templates/<이름>.md`, CLI는 `npx cherrie docs Template<이름>`)의 「전체 마크업」을 옮긴다."
          }
         ],
         "num": 3
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "되풀이되는 문제의 해법은 `patterns.md`, 표준 문구는 `copy.md`에 있다. 문서 사이트의 패턴 쪽과 문구 쪽이 같은 글이다."
          }
         ],
         "num": 4
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "배치 구조는 `docs/layout.md`에 있다. 화면의 큰 칸은 영역 틀(`Frame`)과 폭 선(`Lines`)으로 짜고, 조립 예시 아홉 개(`examples/layouts/`) 가운데 가장 가까운 것을 복사해 시작한다."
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
       "text": "대표색이 없으면 기본 스타일(검정 주 단추·체리색 키 컬러)을 그대로 쓴다. 견본 테마(`ink`·`forest`·`plum`)는 Cherrie CSS 뒤에 `themes/<id>.css`를 더 불러와 쓴다."
      },
      {
       "t": "p",
       "text": "대표색이 있으면 원본을 임시로 복제한 곳에서 색 열 단계를 만든다. 원본 저장소의 `tokens.json`은 고치지 않는다."
      },
      {
       "t": "code",
       "lang": "bash",
       "text": "git clone https://github.com/yjun1806/armatura.git cherrie-origin && cd cherrie-origin\npython3 scripts/brand.py \"#e8590c\"      # brand-50~900 생성 + tokens.css 다시 쓰기 + 두 테마 대비 검사(실패면 종료 코드 1)"
      },
      {
       "t": "p",
       "text": "글꼴을 바꾸려면 `tokens.json`의 `type.families` 세 줄을 바꾸고 `python3 scripts/build_tokens.py`를 돌린다. 만든 `tokens.css`에서 바뀐 토큰 선언을 제품 CSS로 옮겨 덮어쓴다."
      },
      {
       "t": "h",
       "level": 3,
       "text": "2. 시작하는 길을 고른다",
       "id": "u-2-2"
      },
      {
       "t": "table",
       "head": [
        "길",
        "고르는 조건",
        "받는 것"
       ],
       "rows": [
        [
         "① npm + React",
         "React 앱이고 Cherrie 모양을 그대로 쓴다",
         "`cherrie/react`의 부품과 `cherrie/css`"
        ],
        [
         "② npm + 헤드리스",
         "행동과 접근성만 받고 모양은 직접 정한다(Tailwind 등)",
         "`cherrie/headless`의 코어와 연결 층"
        ],
        [
         "③ CLI로 파일 넣기",
         "프레임워크 없는 HTML·서버 템플릿이거나 쓰는 부품만 파일로 두고 싶다",
         "제품 폴더의 `cherrie/cherrie.css`·`cherrie.js`"
        ],
        [
         "④ 묶음 주소",
         "파일을 둘 수 없다(아티팩트·한 파일 화면)",
         "판을 고정한 jsDelivr 주소 두 줄"
        ]
       ]
      },
      {
       "t": "p",
       "text": "네 길 모두 글꼴 링크 두 줄을 `<head>`에 넣고, 앱 바깥 요소에 `class=\"cherrie-root\"`를 단다(3단계 「공통 규칙」)."
      },
      {
       "t": "h",
       "level": 4,
       "text": "① npm + React",
       "id": "u-2-3"
      },
      {
       "t": "ol",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "패키지를 넣는다. React 18 이상이 있어야 한다."
          },
          {
           "t": "code",
           "lang": "bash",
           "text": "npm i cherrie"
          }
         ],
         "num": 1
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "앱 진입 파일에서 CSS를 한 번 불러온다."
          },
          {
           "t": "code",
           "lang": "js",
           "text": "import \"cherrie/css\";"
          }
         ],
         "num": 2
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "부품을 가져다 쓴다. 부품마다의 부위와 prop은 그 부품 짝 문서의 「React로 쓰기」에 있다."
          },
          {
           "t": "code",
           "lang": "jsx",
           "text": "import { Button, Dialog } from \"cherrie/react\";\n\nexport function DeleteProject({ onDelete }) {\n  return (\n    <Dialog alert>\n      <Dialog.Trigger className=\"cherrie-btn cherrie-btn--danger\">프로젝트 삭제</Dialog.Trigger>\n      <Dialog.Overlay>\n        <Dialog.Content>\n          <Dialog.Header>\n            <Dialog.Title>프로젝트를 삭제할까요?</Dialog.Title>\n            <Dialog.CloseIcon />\n          </Dialog.Header>\n          <Dialog.Body>삭제하면 되돌릴 수 없습니다.</Dialog.Body>\n          <Dialog.Footer>\n            <Dialog.Cancel className=\"cherrie-btn cherrie-btn--secondary\">취소</Dialog.Cancel>\n            <Button variant=\"danger\" onClick={onDelete}>프로젝트 삭제</Button>\n          </Dialog.Footer>\n        </Dialog.Content>\n      </Dialog.Overlay>\n    </Dialog>\n  );\n}"
          }
         ],
         "num": 3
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
           "text": "`cherrie/react`의 부품은 스스로 행동을 붙인다. 바닐라 스크립트(`cherrie/js`)를 함께 부르지 않는다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "부품이 쓰는 아이콘(닫기 X, 갈매기표 등)은 묶음에 들어 있다. 제품이 고르는 다른 아이콘은 `addIcons`로 그림을 등록한 뒤 `icon(\"<이름>\")`으로 그린다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "제어 값(`open`·`onOpenChange`), 사건(`onSelect`), 명령형 API(`apiRef`), 서버 그리기는 문서 사이트 헤드리스 층 쪽(`docs/headless.md`)에 있다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "`Chart`와 `Mermaid`는 `cherrie/react`에 없다. 두 부품은 바닐라 스크립트가 그림을 그린다."
          }
         ]
        }
       ]
      },
      {
       "t": "h",
       "level": 4,
       "text": "② npm + 헤드리스",
       "id": "u-2-4"
      },
      {
       "t": "ol",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "패키지를 넣는다."
          },
          {
           "t": "code",
           "lang": "bash",
           "text": "npm i cherrie"
          }
         ],
         "num": 1
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "React면 코어 명세로 클래스 없는 부품을 만든다."
          },
          {
           "t": "code",
           "lang": "jsx",
           "text": "import { dialog } from \"cherrie/headless\";\nimport { createComponent } from \"cherrie/react\";\n\nconst Dialog = createComponent(dialog);"
          }
         ],
         "num": 2
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "프레임워크가 없으면 `start`로 문서의 `data-cherrie` 요소에 붙인다."
          },
          {
           "t": "code",
           "lang": "js",
           "text": "import { specs, start } from \"cherrie/headless\";\n\nstart(specs);"
          }
         ],
         "num": 3
        }
       ]
      },
      {
       "t": "p",
       "text": "헤드리스 부품은 클래스를 달지 않는다. 상태는 `data-open`·`data-selected` 같은 값 없는 `data-*`로 읽는다. 속성 목록과 예시는 헤드리스 층 쪽에, 토큰을 Tailwind 유틸리티로 쓰는 법은 아래 「Tailwind와 함께 쓰기」에 있다."
      },
      {
       "t": "h",
       "level": 4,
       "text": "③ CLI로 파일 넣기",
       "id": "u-2-5"
      },
      {
       "t": "p",
       "text": "Node 18 이상이 있으면 설치 없이 `npx cherrie`로 돌린다."
      },
      {
       "t": "ol",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "제품 폴더에서 시작 파일을 넣는다."
          },
          {
           "t": "code",
           "lang": "bash",
           "text": "npx cherrie init"
          },
          {
           "t": "p",
           "text": "`cherrie/` 폴더에 `start.css`(층 순서가 맞는 시작 CSS), `AGENTS.cherrie.md`(규칙 요약), `cherrie.json`(기록)이 생긴다. Tailwind와 React를 쓰는지는 `package.json`에서 읽고, 터미널이면 묻는다. `--tailwind`·`--no-tailwind`·`--react`·`--no-react`로 직접 정한다."
          }
         ],
         "num": 1
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "쓰는 부품을 받는다."
          },
          {
           "t": "code",
           "lang": "bash",
           "text": "npx cherrie add Button Dialog Table"
          },
          {
           "t": "p",
           "text": "`cherrie/cherrie.css`와 `cherrie/cherrie.js`가 생긴다. 고른 부품과 그 부품이 쓰는 부품·아이콘만 든다. 받은 판과 부품은 `cherrie/cherrie.json`에 남는다."
          }
         ],
         "num": 2
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "화면에서 두 파일을 부른다."
          },
          {
           "t": "code",
           "lang": "html",
           "text": "<link rel=\"stylesheet\" href=\"cherrie/cherrie.css\">\n<script src=\"cherrie/cherrie.js\" defer></script>"
          }
         ],
         "num": 3
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "부품 마크업을 본다."
          },
          {
           "t": "code",
           "lang": "bash",
           "text": "npx cherrie docs Dialog"
          }
         ],
         "num": 4
        }
       ]
      },
      {
       "t": "table",
       "head": [
        "명령",
        "하는 일"
       ],
       "rows": [
        [
         "`cherrie init`",
         "시작 CSS와 규칙 요약을 넣는다. 이미 있는 파일은 건너뛰고, `--force`면 덮어쓴다"
        ],
        [
         "`cherrie add <부품…>`",
         "부품을 더하고 두 파일을 다시 만든다"
        ],
        [
         "`cherrie remove <부품…>`",
         "부품을 빼고 두 파일을 다시 만든다"
        ],
        [
         "`cherrie update`",
         "같은 부품을 가장 새 판으로 다시 받는다. `--tag v0.2.<N>`이면 그 판이다"
        ],
        [
         "`cherrie list`",
         "받을 수 있는 부품 이름"
        ],
        [
         "`cherrie docs <부품>`",
         "부품 짝 문서를 터미널에 출력한다. 템플릿은 `Template<이름>`"
        ],
        [
         "`cherrie migrate <경로…>`",
         "0.1 이름을 0.2 이름으로 바꾼다(아래 「0.1에서 옮기기」)"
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
           "text": "두 파일은 `cherrie.json`으로 처음부터 다시 만든다. 손으로 고치지 않는다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "부품 이름은 빈칸이나 쉼표로 가른다(`Button Dialog` 또는 `Button,Dialog`)."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "기본은 주석이 있는 원본이다. 주석 없는 압축판은 `--min`을 붙인다. 한 번 정하면 기록에 남는다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "넣을 폴더는 `--dir <폴더>`로 바꾼다. 기본은 `cherrie`다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "쪽 틀(`cherrie-page`)을 쓰는 화면이면 `Page`를 함께 고른다."
          }
         ]
        }
       ]
      },
      {
       "t": "p",
       "text": "**아이콘은 따로 더한다.** 부품에 드는 아이콘은 그 부품 미리보기에 나온 것뿐이다(Button은 `magnifying-glass`·`plus`·`trash`). 제품 마크업이 다른 아이콘(`data-icon=\"arrow-right\"`)을 쓰면 `npx cherrie add --icons arrow-right`로 더한다. 더하지 않으면 그 아이콘은 빈 `<i>`로 남고, 콘솔에는 오류가 아닌 경고(`Armatura: 없는 아이콘 arrow-right …`)만 찍힌다."
      },
      {
       "t": "h",
       "level": 4,
       "text": "④ 묶음 주소",
       "id": "u-2-6"
      },
      {
       "t": "p",
       "text": "파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 주소로 부른다. 문서 사이트 부품 상세의 「이 부품만 불러오기」(템플릿은 「이 템플릿만 불러오기」)에 그 부품의 `<link>`·`<script>` 두 줄이 있다. 부품을 여럿 쓰면 시작하기 쪽 「쓰는 부품만 불러오기」 칸에서 함께 골라 한 묶음으로 받는다."
      },
      {
       "t": "p",
       "text": "두 줄은 판을 고정한 jsDelivr 묶음 주소(`cdn.jsdelivr.net/combine/…`)다. 부품이 쓰는 토큰·CSS·스크립트·아이콘의 압축 파일만 jsDelivr가 차례대로 이어 보낸다. Button 하나면 받는 크기가 약 11KB(brotli)다. 다른 아이콘을 더하려면 「쓰는 부품만 불러오기」의 「더 쓸 아이콘」 칸에서 고른다."
      },
      {
       "t": "p",
       "text": "전체 파일은 시험하거나 여러 부품을 넓게 쓸 때 부른다. 압축판 `armatura.min.css`(토큰 포함)·`armatura.min.js`가 기본이고, 주석이 있는 원본은 `.min`을 뺀 이름이다."
      },
      {
       "t": "code",
       "lang": "text",
       "text": "https://cdn.jsdelivr.net/gh/yjun1806/armatura@v0.2.<N>/dist/armatura.min.css\nhttps://cdn.jsdelivr.net/gh/yjun1806/armatura@v0.2.<N>/dist/armatura.min.js"
      },
      {
       "t": "p",
       "text": "공개 Pages 주소(`https://yjun1806.github.io/armatura/dist/…`)는 PR이 병합될 때마다 바뀌므로 시험에만 쓴다. 제품은 판을 고정한 주소를 부른다."
      },
      {
       "t": "p",
       "text": "견본 테마는 아래 주소의 `<id>`에 테마 이름(`ink`·`forest`·`plum`)을 넣고, Cherrie CSS 줄 뒤에 둔다."
      },
      {
       "t": "code",
       "lang": "text",
       "text": "https://cdn.jsdelivr.net/gh/yjun1806/armatura@v0.2.<N>/themes/<id>.css"
      },
      {
       "t": "h",
       "level": 3,
       "text": "3. 프로젝트에 넣는다",
       "id": "u-2-7"
      },
      {
       "t": "table",
       "head": [
        "프로젝트",
        "넣는 법"
       ],
       "rows": [
        [
         "React",
         "`cherrie/react`의 부품을 쓴다. 부품 짝 문서의 「React로 쓰기」가 부위 컴포넌트와 prop을 적는다. 생성 부품이 없는 부품은 CSS 클래스와 속성(`aria-*`, `data-*`)을 「마크업」 그대로 쓴다."
        ],
        [
         "정적 HTML·서버 템플릿",
         "CLI로 받은 `cherrie/cherrie.css`·`cherrie.js`를 불러온다. 마크업은 부품 짝 문서의 「마크업」에서 옮긴다."
        ],
        [
         "Vue·Svelte",
         "CSS는 그대로 불러오고, 컴포넌트는 그 프레임워크로 짜되 **클래스 이름·속성(`aria-*`, `data-*`)은 「마크업」 그대로** 쓴다. 행동은 바닐라 스크립트(`cherrie.js`)가 `data-cherrie`를 찾아 붙인다."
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
           "text": "바깥 요소(대개 `body`)에 `class=\"cherrie-root\"`를 단다. 움직임 줄이기와 한글 줄바꿈 규칙이 이 아래에서 돈다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "제품 CSS 맨 앞에 `@layer cherrie, product;`를 둔다. 제품 스타일은 `@layer product { … }` 안에 쓴다. Tailwind를 쓰면 층 순서가 다르다(`docs/tailwind.md`)."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "Cherrie 파일(`cherrie.css`·`cherrie.js`, 패키지의 `cherrie/css`)은 고치지 않는다. 바꿀 것은 제품 층에서 덮어쓴다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "토큰과 부품 CSS는 같은 판을 쓴다. 부품 CSS는 같은 판의 토큰이 선언하는 역할 토큰(`--cherrie-gap-block`·`--cherrie-row-h` 등)을 읽고 폴백 값을 적지 않는다. 판이 어긋나면 없는 변수를 읽은 간격이 0이 된다. `cherrie.css`와 `cherrie/css`는 둘을 한 파일에 담았다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "견본 테마(`themes/<id>.css`)는 Cherrie CSS 뒤에 불러온다. 토큰이 층 밖 맨 위에 있어 앞에 둔 테마는 진다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "제품에만 있는 컴포넌트는 `cherrie-` 대신 제품 접두(`app-`)를 쓰고, 값은 Cherrie 토큰(`var(--cherrie-surface)` 등)에서만 가져온다. 새 색·px를 만들지 않는다."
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
           "text": "글꼴은 링크 두 개로 불러온다. 본문·제목은 Pretendard(쓰는 글자만 받는 분할판), 코드는 IBM Plex Mono: `https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css` 와 `https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap` Pretendard는 jsDelivr의 npm 경로(`/npm/pretendard@1.3.9/…`)로 부른다. claude.ai 아티팩트의 CSP(불러올 수 있는 주소 목록)가 이 경로를 허용하고, GitHub 경로(`/gh/…`)는 막는다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "`data-theme`은 `light`·`dark`다. 속성이 없으면 시스템 설정을 따른다."
          }
         ]
        }
       ]
      },
      {
       "t": "h",
       "level": 3,
       "text": "4. 밀도와 폭을 고른다",
       "id": "u-2-8"
      },
      {
       "t": "p",
       "text": "사이트 하나에 밀도 하나다. 사이트 성격으로 단계를 고른다. 값은 `docs/foundations/space.md` 「밀도」와 문서 사이트의 「간격과 밀도」 쪽(`foundations-space.html`)에 있다."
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
           "text": "쪽 본문을 `<main class=\"cherrie-page\">`로 감싼다. `AppShell` 안에서는 `cherrie-app-shell__main` 안의 `<div class=\"cherrie-page\">`다."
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
       "text": "`compact` 사이트에서는 `cherrie-btn--sm`·`cherrie-table--compact`를 적지 않는다. 행과 밀도가 조작 요소 크기를 정한다. 쪽 틀과 겉 틀(`AppShell`·`TopNav --full` + `cherrie-page-shell`·`TopNav`)의 조합은 문서 사이트의 「레이아웃」 쪽(`foundations-layout.html`)에 있다."
      },
      {
       "t": "h",
       "level": 3,
       "text": "5. 화면을 짠다",
       "id": "u-2-9"
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "바깥은 영역 틀 `Frame`(`cherrie-frame`, 머리·탐색·목록·본문·옆 칸·아래 줄)과 폭 선 `Lines`(`cherrie-lines`)로, 화면 안은 `Stack`·`Grid`·`Section`으로 배치한다. 요소마다 margin을 주지 않는다. 기존 화면의 `AppShell`·`Container`는 옮기기 단계(`docs/layout.md`)가 끝날 때까지 그대로 쓴다."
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
           "text": "제품 CSS에서 글자 크기·줄 높이를 직접 쓰지 않는다(`font: 13px/20px …` 금지). `font: var(--cherrie-type-body-sm)` 또는 `font-size: var(--cherrie-type-body-sm-size); line-height: var(--cherrie-type-body-sm-line)`로 쓴다. 변수는 스타일마다 `--cherrie-type-<이름>`(축약)·`-size`·`-line`·`-weight`와, 자간이 있는 `display-lg`·`display`·`heading-1`~`3`·`stat`의 `-tracking`이다. `font` 축약은 자간을 건드리지 않으니 `letter-spacing: var(--cherrie-type-heading-2-tracking)`을 따로 쓴다. 크기와 줄 높이를 서로 다른 스타일에서 섞지 않는다. 목록은 `docs/foundations/type.md` 「글자」."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "문구는 `docs/principles.md` 「내용 원칙」과 `copy.md`를 따른다. 날짜·숫자는 `Cherrie.format`으로 만든다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "쪽 여백은 `--cherrie-page-gutter` 하나로 맞춘다. 640px 미만에서 표 감싸개(`cherrie-table-wrap`)·카드 목록(`cherrie-list--card`)·한 면 요약 묶음(`cherrie-stat-group--joined`)·테두리 알림(`cherrie-alert--outline`)은 바깥 상자를 버리고 화면 끝까지 붙는다. 이것이 기본값이다. 부품은 `--cherrie-page-gutter`만큼 음수 여백을 써서 화면 끝에 닿고, 행 글자는 쪽 제목과 같은 선에서 시작한다. `--cherrie-page-gutter`는 밀도 역할이라 `<html data-density>`가 값을 정한다(768px 이상 `compact` 24 · `regular`·`spacious` 32, 미만 16). 쪽 본문은 쪽 틀 `<main class=\"cherrie-page\">`로 감싼다. 쪽 틀이 이 값으로 좌우 여백을 주고 위·아래 여백(`page-pad-top`·`page-pad-bottom`)과 덩어리 사이(`gap-section`)도 준다(`components/Page`). 제품 CSS에서 `--cherrie-page-gutter`를 다시 선언하지 않는다. 여백을 바꾸려면 사이트 밀도를 고른다. 카드·대화상자·서랍·시트·팝오버 안은 붙지 않는다. 상자를 남겨야 하는 자리에는 그 요소나 조상에 `data-bleed=\"off\"`를 단다. 넘쳐서 끝까지 밀리는 쪽 안 분할 선택(`cherrie-segmented`)도 이 표시를 따른다."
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
     "title": "Tailwind와 함께 쓰기",
     "id": "u-tailwind",
     "blocks": [
      {
       "t": "p",
       "text": "Tailwind v4만 대상으로 한다. `cherrie/tailwind.css`를 불러오면 Cherrie 토큰이 `bg-surface`·`p-space-16`·`rounded-md` 같은 유틸리티가 되고, 상태 별칭 변형(`cherrie-open:`·`cherrie-selected:` 등 열아홉 개)이 생긴다."
      },
      {
       "t": "code",
       "lang": "css",
       "text": "@layer theme, base, cherrie, components, utilities;   /* 반드시 import 앞 */\n\n@import \"tailwindcss\";\n@import \"cherrie/css\";\n@import \"cherrie/tailwind.css\";"
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "층 순서 선언이 `cherrie` 층을 `utilities` 앞에 세운다. 그래서 Cherrie 부품에 유틸리티를 곁들이면 유틸리티가 이긴다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "`npx cherrie init --tailwind`가 층을 나눠 부르는 시작 CSS를 `cherrie/start.css`에 넣는다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "테마와 밀도는 유틸리티에도 닿는다. 어두운 상자 안의 `bg-surface`는 어두운 값이다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "Tailwind 기본 테마와 이름이 같은 13개(`rounded-md`, `shadow-md`, `font-sans` 등)는 Cherrie 값이 덮는다."
          }
         ]
        }
       ]
      },
      {
       "t": "p",
       "text": "이름 대응표, 별칭 변형 목록, preflight가 부품에 주는 영향은 문서 사이트 Tailwind 쪽(`docs/tailwind.md`)에 있다."
      }
     ],
     "role": ""
    },
    {
     "title": "TypeScript",
     "id": "u-typescript",
     "blocks": [
      {
       "t": "p",
       "text": "Cherrie 소스는 JavaScript와 JSDoc이고, 패키지가 타입 선언(`.d.ts`)을 함께 낸다. TypeScript 프로젝트는 설정 없이 `cherrie/react`와 `cherrie/headless`의 타입을 받는다."
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "부품의 변형 prop은 값의 합집합 타입이다(`<Button variant=\"primary\" size=\"sm\">`, `<Dialog.Content size=\"lg\">`). 없는 값은 타입 오류다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "부위 컴포넌트는 그 태그의 네이티브 prop을 받는다. `as`로 태그를 바꾼다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "공급자의 제어 값은 `<이름>`·`default<이름>`·`on<이름>Change`로 타입이 잡혀 있다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "명령형 API 타입은 `ApiOf`로 꺼낸다."
          }
         ]
        }
       ]
      },
      {
       "t": "code",
       "lang": "tsx",
       "text": "import { Dialog, type ApiOf } from \"cherrie/react\";\n\nconst api = React.useRef<ApiOf<typeof Dialog> | null>(null);"
      }
     ],
     "role": ""
    },
    {
     "title": "0.1에서 옮기기",
     "id": "u-migrate",
     "blocks": [
      {
       "t": "p",
       "text": "0.1(Armatura)의 이름은 0.2에서 모두 바뀌었고, 옛 이름을 받아 주는 호환 층은 없다. `cherrie migrate`가 제품 코드의 이름을 바꾼다."
      },
      {
       "t": "table",
       "head": [
        "무엇",
        "0.1",
        "0.2"
       ],
       "rows": [
        [
         "부품 클래스",
         "`ui-dialog`",
         "`cherrie-dialog`"
        ],
        [
         "바깥 요소",
         "`ui-root`",
         "`cherrie-root`"
        ],
        [
         "토큰 변수",
         "`--surface`",
         "`--cherrie-surface`"
        ],
        [
         "행동 붙이기",
         "`data-ui=\"dialog\"`",
         "`data-cherrie=\"dialog\"`"
        ],
        [
         "여는·닫는 단추",
         "`data-ui-open` · `data-ui-close`",
         "`data-cherrie-open` · `data-cherrie-close`"
        ],
        [
         "닫는 중 상태",
         "`data-state=\"closing\"`",
         "`data-closing`"
        ],
        [
         "CSS 층",
         "`@layer armatura`",
         "`@layer cherrie`"
        ],
        [
         "전역 객체",
         "`Armatura`",
         "`Cherrie`"
        ],
        [
         "제품 폴더의 파일",
         "`armatura/armatura.css` · `armatura.js`",
         "`cherrie/cherrie.css` · `cherrie.js`"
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
           "text": "바뀔 목록을 본다. 파일은 바뀌지 않는다."
          },
          {
           "t": "code",
           "lang": "bash",
           "text": "npx cherrie migrate src --dry-run"
          },
          {
           "t": "p",
           "text": "파일마다 바뀔 클래스·속성·변수·층·전역의 수가 나온다. 「바꾸지 않고 알림」 줄은 자동으로 바꾸지 못한 자리다."
          }
         ],
         "num": 1
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "작업 폴더를 커밋해 둔다. `cherrie migrate`는 파일을 그 자리에서 고친다."
          }
         ],
         "num": 2
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "이름을 바꾼다."
          },
          {
           "t": "code",
           "lang": "bash",
           "text": "npx cherrie migrate src"
          },
          {
           "t": "p",
           "text": "같은 목록을 보인 뒤 「이 목록대로 고칠까요?」를 묻는다. `--yes`는 묻지 않고 고친다."
          }
         ],
         "num": 3
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "「바꾸지 않고 알림」에 나온 자리를 직접 고친다."
          }
         ],
         "num": 4
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "0.1 설치 명령으로 받은 `armatura/` 폴더가 있으면 0.2 파일로 다시 받는다."
          },
          {
           "t": "code",
           "lang": "bash",
           "text": "npx cherrie update --from-armatura"
          },
          {
           "t": "p",
           "text": "`armatura.json`의 부품 목록으로 `cherrie/` 폴더를 만든다. 0.1 파일은 지우지 않고 `.bak`을 붙여 남긴다."
          }
         ],
         "num": 5
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "화면의 `<link>`·`<script>` 경로를 `cherrie/cherrie.css`·`cherrie/cherrie.js`로 바꾼다."
          }
         ],
         "num": 6
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "두 테마와 390px 폭에서 화면을 연다. 콘솔 오류가 0개인지 본다."
          }
         ],
         "num": 7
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
           "text": "경로를 주지 않으면 `cherrie migrate`는 돌지 않는다. 현재 폴더 전체를 실수로 바꾸지 않게 한다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "`node_modules`·`vendor`·`dist`·`build`·`.next`·`.git` 폴더와 2MB가 넘는 파일은 건너뛴다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "목록에 없는 `ui-` 이름(제품이 따로 지은 이름일 수 있다)은 그대로 두고 알린다. 모두 바꾸려면 `--prefix-all`을 붙인다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "Tailwind `@theme` 블록이 선언한 변수(`--font-sans`, `--radius-md` 등)는 제품의 테마라 바꾸지 않고 알린다."
          }
         ]
        }
       ]
      }
     ],
     "role": ""
    },
    {
     "title": "판",
     "id": "u-version",
     "blocks": [
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "판은 `v0.2.<N>` 꼴이다. PR이 병합될 때마다 N이 하나씩 오른다. 판 목록과 판마다 바뀐 내용은 <https://github.com/yjun1806/armatura/releases>에 있다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "0.1과 0.2는 이름이 달라 섞어 쓰지 못한다. 0.2 CLI는 `v0.2.<N>` 판만 받는다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "CLI로 받은 파일은 `cherrie/cherrie.json`의 `tag`가 받은 판이다. `npx cherrie update`가 가장 새 판으로 올리고, `--tag v0.2.<N>`으로 판을 정한다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "묶음 주소와 전체 파일 주소는 주소 안의 `@v0.2.<N>`이 판이다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "npm 패키지는 `package.json`의 판 범위로 고정한다."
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
       "text": "간격 정적 검사(`scripts/check_spacing.py`)를 내 프로젝트 폴더에 돌린다. 검사기는 원본 저장소에 있다. `--root`에 화면 코드가 든 폴더를 준다."
      },
      {
       "t": "code",
       "lang": "bash",
       "text": "# 걸린 자리마다 한 줄씩 보인다(<원본을 받은 폴더>는 원본을 내려받은 경로)\npython3 <원본을 받은 폴더>/scripts/check_spacing.py --root ./src --verbose\n# 경고가 하나라도 있으면 종료 코드 1(지속 통합에서 막을 때)\npython3 <원본을 받은 폴더>/scripts/check_spacing.py --root ./src --strict"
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
           "text": "받아 온 Cherrie 파일은 보지 않는다. CSS가 `@layer cherrie {` 블록을 여는 파일, 묶음 주소로 받아 jsDelivr 머리(`Combined by jsDelivr.`)에 원본 저장소 파일이 적힌 파일, 이름이 `armatura.css`·`armatura.js`인 파일이다."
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
           "text": "이 검사는 글자만 읽는다. 브라우저로 띄운 화면은 재지 않으므로, 화면은 두 테마와 390px 폭에서 직접 열어 본다."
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
       "text": "아티팩트 페이지는 외부 파일을 불러올 수 없어서(허용된 CDN·Google Fonts만) Cherrie를 **인라인으로** 넣는다."
      },
      {
       "t": "ol",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "「④ 묶음 주소」의 두 줄을 `curl -fsSL '<주소>'`로 받는다. 쓰는 부품만 담아 크기가 작다. 아티팩트에서는 jsDelivr의 GitHub 경로를 불러올 수 없어 주소를 그대로 걸지 않는다."
          }
         ],
         "num": 1
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "페이지 맨 위 `<style>`에 받은 CSS를 통째로, 맨 아래 `<script>`에 받은 스크립트를 통째로 넣는다. 제품 스타일은 그 뒤 `<style>`에 `@layer product`로. 견본 테마(`themes/<id>.css`)를 쓰면 Cherrie CSS 뒤에 별도 `<style>`로 넣고, 테마의 `@import` 줄을 그 `<style>` 맨 위에 둔다."
          }
         ],
         "num": 2
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "`body`에 `class=\"cherrie-root\"`. `data-theme`은 달지 않는다 — 속성이 없으면 시스템 설정(밝음·어두움)을 따르게 짜여 있어 아티팩트 규칙과 맞는다. `body` 바탕은 `var(--cherrie-bg)`가 이미 칠한다."
          }
         ],
         "num": 3
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "글꼴은 위 두 링크(Pretendard npm 경로, IBM Plex Mono Google Fonts)다. 외부 라이브러리가 필요하면(마크다운·코드 색·머메이드) 각 컴포넌트 문서에 적힌 고정 버전 CDN 주소를 쓴다."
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
     "title": "변형하고 확장하는 법",
     "id": "u-extend",
     "role": "extend",
     "blocks": [
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "**브랜드 색 바꾸기:** `brand-50`~`brand-900` 열 단계만 갈아 끼운다(`python3 scripts/brand.py \"#대표색\"`). `key`·`key-solid`·`key-text` 같은 의미 토큰은 이 단계를 가리키는 별칭이라 그대로 따라온다. 대표색이 `brand-400`이 되고, 세 조건을 지킨다: `brand-400`이 `neutral-950` 위 4.5:1 이상, `brand-500`이 흰 글자와 4.5:1 이상, `brand-600`이 흰 바탕 위 4.5:1 이상. 대표색의 색상각은 `danger`와 30도 이상 떨어져야 한다. 더 가까우면 `brand.py`가 값을 쓰지 않고 종료 코드 1로 멈춘다(기초 「색」 쪽의 키·위험 색상각). 주 단추를 브랜드 색으로 칠하려면 `accent` 묶음을 `brand-*`로 다시 가리킨다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "**글꼴 바꾸기:** `type.families`의 `sans`(본문·표지)·`display`(제목·큰 숫자)·`mono`(코드) 세 줄만 바꾼다. 스타일 이름(`heading-1`, `body` …)은 그대로 둔다. 화면에서 쓰는 클래스는 `cherrie-type-heading-1`, `cherrie-type-body`처럼 `cherrie-type-` 접두가 붙는다."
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
           "text": "**견본 테마에서 시작하기:** `themes/<id>.css`(먹·숲·자두)를 `tokens.css` 바로 다음에 불러오면 브랜드 색·글꼴·모서리·그림자가 한꺼번에 바뀐다. 한 파일 합본 `dist/armatura.css`를 쓰면 테마를 그 뒤에 불러온다. 합본의 토큰이 층 밖 맨 위에 있어 앞에 둔 테마는 지기 때문이다. 합본을 `<style>`에 통째로 넣는 아티팩트는 테마를 별도 `<style>`로 두고 `@import`를 그 맨 위에 둔다(`themes/README.md` 「쓰는 법」). 내 테마는 `themes/themes.json`에 대표색 하나와 글꼴·모서리·그림자 값을 적고 `python3 scripts/build_tokens.py`로 만든다. 이 네 묶음 밖의 토큰(의미 토큰·간격·밀도)을 적으면 `build_tokens.py`가 테마를 만들다 멈추고, `check_contrast.py`가 견본 테마마다 두 테마 × 프리셋 대비와 키·위험 색상각을 다시 잰다."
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
           "text": "[data-theme=\"ocean\"] {\n  --cherrie-bg: var(--cherrie-neutral-50);\n  --cherrie-accent: oklch(55% 0.13 200);\n  --cherrie-accent-text: oklch(48% 0.12 200);\n  --cherrie-focus-ring: oklch(60% 0.13 200);\n}"
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "**변형 더하기:** 기존 컴포넌트에 `cherrie-<이름>--<새 변형>` 클래스를 제품 층에 더한다. 컴포넌트가 내부 변수(`--_h`, `--_soft`, `--_ink` 같은 `--_` 접두)로 짜인 곳은 그 변수만 바꾸면 된다."
          },
          {
           "t": "code",
           "lang": "css",
           "text": "@layer product {\n  .cherrie-btn--brand-outline { background: transparent; color: var(--cherrie-accent-text); border-color: var(--cherrie-accent); }\n  .cherrie-badge--neutral-strong { --_soft: var(--cherrie-text); --_ink: var(--cherrie-bg); --_dot: var(--cherrie-bg); }\n}"
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "**새 컴포넌트 만들기:** 제품에만 있는 컴포넌트는 `cherrie-` 대신 제품 접두를 써서 `app-<이름>`으로 짓는다. `cherrie-`는 Cherrie 부품의 이름이라, 같은 접두를 쓰면 다음에 원본을 다시 복사할 때 이름이 겹친다. 부분은 `__<부분>`, 변형은 `--<변형>`이다. 값은 의미 토큰에서만 가져오고, 상태는 클래스가 아니라 `aria-*`·`data-*`·`:disabled`로 건다. 포커스는 Cherrie의 포커스 링(`--cherrie-focus-ring`, 기초 「접근성」 쪽 「조작 요소의 상태 표시」)을 그대로 쓴다."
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
     ]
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
           "text": "받아 온 Cherrie 파일(`cherrie.css`·`cherrie.js`)을 손으로 고치지 않는다. CLI가 기록으로 다시 만들 때 사라진다."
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
           "text": "문서의 마크업에 있는 접근성 속성을 빼고 옮기지 않는다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "`data-open`·`data-selected` 같은 상태 `data-*`를 손으로 달지 않는다. 처음 상태는 `open`·`aria-selected=\"true\"` 같은 ARIA·브라우저 속성으로 적는다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "짝 문서에 없는 `cherrie-` 클래스나 React prop을 지어내지 않는다."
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
    "text": "# Cherrie 규칙 요약\n\n<!-- 손으로 고치지 않는다. Cherrie 원본의 USING.md·docs/ 에서 만든 요약이다. 원본 CHANGELOG.md 2026-12-11 절까지. -->\n\n이 프로젝트의 화면은 Cherrie의 토큰과 `cherrie-` 부품으로 짠다. 아래는 원본의 `USING.md` 절과 「간격」「상태 색」 절은 그대로, 나머지 `docs/` 규칙 절은 항목마다 첫 문장(짧거나 예외를 말하면 둘째 문장까지)만 옮긴 것이다.\n\n`<Cherrie 원본>/`로 시작하는 경로와 글 속의 `docs/foundations/type.md` 「글자」 같은 문서 이름은 이 프로젝트가 아니라 Cherrie 원본 저장소(<https://github.com/yjun1806/armatura>)를 가리킨다. 부품마다의 마크업과 React 쓰는 법은 `npx cherrie docs <부품>`으로 읽는다.\n\n## 먼저 읽을 것\n\n원천: `USING.md` 「먼저 읽을 것」\n\n1. 문서 사이트의 원칙 쪽과 기초 아홉 쪽(색·상태, 글자, 간격과 밀도, 모서리, 그림자, 움직임, 아이콘, 레이아웃, 접근성)이 규칙 전부다. 원본에서는 `<Cherrie 원본>/docs/principles.md`와 `<Cherrie 원본>/docs/foundations/`의 아홉 파일이다. 화면을 만들기 전에 끝까지 읽는다.\n2. 쓸 컴포넌트마다 그 부품의 짝 문서를 읽는다. `npx cherrie docs <부품>`이 터미널에 그대로 출력하고, 공개 주소는 문서 사이트 폴더의 `agents/components/<이름>.md`다. 언제 쓰나, 마크업, React로 쓰기, 행동, 하지 말 것, 끝나면 확인할 것이 한 파일에 있다. 원본에서는 `<Cherrie 원본>/components/<이름>/README.md`와 `preview.html`이다.\n3. 새 화면은 화면 견본(템플릿)에서 시작한다. 문서 사이트 템플릿 쪽에서 가장 가까운 견본을 고르고 그 짝 문서(`agents/templates/<이름>.md`, CLI는 `npx cherrie docs Template<이름>`)의 「전체 마크업」을 옮긴다.\n4. 되풀이되는 문제의 해법은 `<Cherrie 원본>/patterns.md`, 표준 문구는 `<Cherrie 원본>/copy.md`에 있다. 문서 사이트의 패턴 쪽과 문구 쪽이 같은 글이다.\n5. 배치 구조는 `<Cherrie 원본>/docs/layout.md`에 있다. 화면의 큰 칸은 영역 틀(`Frame`)과 폭 선(`Lines`)으로 짜고, 조립 예시 아홉 개(`<Cherrie 원본>/examples/layouts/`) 가운데 가장 가까운 것을 복사해 시작한다.\n\n## 프로젝트에 넣을 때\n\n원천: `USING.md` 「3. 프로젝트에 넣는다」\n\n| 프로젝트 | 넣는 법 |\n| --- | --- |\n| React | `cherrie/react`의 부품을 쓴다. 부품 짝 문서의 「React로 쓰기」가 부위 컴포넌트와 prop을 적는다. 생성 부품이 없는 부품은 CSS 클래스와 속성(`aria-*`, `data-*`)을 「마크업」 그대로 쓴다. |\n| 정적 HTML·서버 템플릿 | CLI로 받은 `cherrie/cherrie.css`·`cherrie.js`를 불러온다. 마크업은 부품 짝 문서의 「마크업」에서 옮긴다. |\n| Vue·Svelte | CSS는 그대로 불러오고, 컴포넌트는 그 프레임워크로 짜되 **클래스 이름·속성(`aria-*`, `data-*`)은 「마크업」 그대로** 쓴다. 행동은 바닐라 스크립트(`cherrie.js`)가 `data-cherrie`를 찾아 붙인다. |\n| claude.ai 아티팩트 | 아래 「아티팩트에서」. |\n\n공통 규칙:\n- 바깥 요소(대개 `body`)에 `class=\"cherrie-root\"`를 단다. 움직임 줄이기와 한글 줄바꿈 규칙이 이 아래에서 돈다.\n- 제품 CSS 맨 앞에 `@layer cherrie, product;`를 둔다. 제품 스타일은 `@layer product { … }` 안에 쓴다. Tailwind를 쓰면 층 순서가 다르다(`<Cherrie 원본>/docs/tailwind.md`).\n- Cherrie 파일(`cherrie.css`·`cherrie.js`, 패키지의 `cherrie/css`)은 고치지 않는다. 바꿀 것은 제품 층에서 덮어쓴다.\n- 토큰과 부품 CSS는 같은 판을 쓴다. 부품 CSS는 같은 판의 토큰이 선언하는 역할 토큰(`--cherrie-gap-block`·`--cherrie-row-h` 등)을 읽고 폴백 값을 적지 않는다. 판이 어긋나면 없는 변수를 읽은 간격이 0이 된다. `cherrie.css`와 `cherrie/css`는 둘을 한 파일에 담았다.\n- 견본 테마(`<Cherrie 원본>/themes/<id>.css`)는 Cherrie CSS 뒤에 불러온다. 토큰이 층 밖 맨 위에 있어 앞에 둔 테마는 진다.\n- 제품에만 있는 컴포넌트는 `cherrie-` 대신 제품 접두(`app-`)를 쓰고, 값은 Cherrie 토큰(`var(--cherrie-surface)` 등)에서만 가져온다. 새 색·px를 만들지 않는다.\n- 아이콘은 Phosphor 한 벌. 손으로 그리지 않는다.\n- 글꼴은 링크 두 개로 불러온다. 본문·제목은 Pretendard(쓰는 글자만 받는 분할판), 코드는 IBM Plex Mono:\n  `https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css` 와 `https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap`\n  Pretendard는 jsDelivr의 npm 경로(`/npm/pretendard@1.3.9/…`)로 부른다. claude.ai 아티팩트의 CSP(불러올 수 있는 주소 목록)가 이 경로를 허용하고, GitHub 경로(`/gh/…`)는 막는다.\n- `data-theme`은 `light`·`dark`다. 속성이 없으면 시스템 설정을 따른다.\n\n## 밀도와 폭\n\n원천: `USING.md` 「4. 밀도와 폭을 고른다」\n\n사이트 하나에 밀도 하나다. 사이트 성격으로 단계를 고른다. 값은 `<Cherrie 원본>/docs/foundations/space.md` 「밀도」와 문서 사이트의 「간격과 밀도」 쪽(`foundations-space.html`)에 있다.\n\n| 사이트 성격 | 단계 | 샘플(`<Cherrie 원본>/examples/sample-site/`) |\n| --- | --- | --- |\n| 행 수십~수백 개를 훑고 고치는 업무 화면(주문·재고 관리, 이슈 목록, 관리 콘솔) | `compact` | `commerce`·`workspace` |\n| 찾아 읽고 조금 조작하는 화면(문서, 소비자 앱, 설정) | `regular`(기본값) | `docs`·`store`·`community`·`booking`·`finance`·`system` |\n| 처음부터 끝까지 읽거나 한 가지를 결정하는 화면(읽는 글, 랜딩) | `spacious` | `blog`·`landing` |\n\n1. 고른 단계를 `<html data-density=\"…\">`로 단다. `regular`도 적는다. 속성이 없으면 정적 검사(`<Cherrie 원본>/scripts/check_spacing.py`)가 경고한다.\n2. 쪽 본문을 `<main class=\"cherrie-page\">`로 감싼다. `AppShell` 안에서는 `cherrie-app-shell__main` 안의 `<div class=\"cherrie-page\">`다.\n3. 글 쪽은 쪽 틀에 `data-frame=\"read\"`를 단다. 랜딩 띠 쪽은 `data-frame=\"bands\"`다. 목록·설정 쪽은 달지 않는다.\n4. 사이트 전체가 읽는 글이면 `<html>`에 `data-width=\"read\"`를 더 단다. 본문 폭이 `read-max`로 줄어든다.\n5. 열이 7개 이상인 업무 목록 쪽은 그 쪽 틀에 `data-width=\"full\"`을 단다.\n6. `spacious` 쪽 안의 폼·표·가격 견줌표는 테두리나 바탕이 있는 상자에 `data-density=\"regular\"`를 단다.\n\n`compact` 사이트에서는 `cherrie-btn--sm`·`cherrie-table--compact`를 적지 않는다. 행과 밀도가 조작 요소 크기를 정한다. 쪽 틀과 겉 틀(`AppShell`·`TopNav --full` + `cherrie-page-shell`·`TopNav`)의 조합은 문서 사이트의 「레이아웃」 쪽(`foundations-layout.html`)에 있다.\n\n## 화면을 짤 때\n\n원천: `USING.md` 「5. 화면을 짠다」\n\n- 바깥은 영역 틀 `Frame`(`cherrie-frame`, 머리·탐색·목록·본문·옆 칸·아래 줄)과 폭 선 `Lines`(`cherrie-lines`)로, 화면 안은 `Stack`·`Grid`·`Section`으로 배치한다. 요소마다 margin을 주지 않는다. 기존 화면의 `AppShell`·`Container`는 옮기기 단계(`<Cherrie 원본>/docs/layout.md`)가 끝날 때까지 그대로 쓴다.\n- 상태는 `Badge`(상태)와 `Tag`(분류)를 섞지 않는다. 빈 자리·불러오는 중·오류는 `EmptyState`·`Skeleton`으로.\n- 제품 CSS에서 글자 크기·줄 높이를 직접 쓰지 않는다(`font: 13px/20px …` 금지). `font: var(--cherrie-type-body-sm)` 또는 `font-size: var(--cherrie-type-body-sm-size); line-height: var(--cherrie-type-body-sm-line)`로 쓴다. 변수는 스타일마다 `--cherrie-type-<이름>`(축약)·`-size`·`-line`·`-weight`와, 자간이 있는 `display-lg`·`display`·`heading-1`~`3`·`stat`의 `-tracking`이다. `font` 축약은 자간을 건드리지 않으니 `letter-spacing: var(--cherrie-type-heading-2-tracking)`을 따로 쓴다. 크기와 줄 높이를 서로 다른 스타일에서 섞지 않는다. 목록은 `<Cherrie 원본>/docs/foundations/type.md` 「글자」.\n- 문구는 `<Cherrie 원본>/docs/principles.md` 「내용 원칙」과 `<Cherrie 원본>/copy.md`를 따른다. 날짜·숫자는 `Cherrie.format`으로 만든다.\n- 쪽 여백은 `--cherrie-page-gutter` 하나로 맞춘다. 640px 미만에서 표 감싸개(`cherrie-table-wrap`)·카드 목록(`cherrie-list--card`)·한 면 요약 묶음(`cherrie-stat-group--joined`)·테두리 알림(`cherrie-alert--outline`)은 바깥 상자를 버리고 화면 끝까지 붙는다. 이것이 기본값이다. 부품은 `--cherrie-page-gutter`만큼 음수 여백을 써서 화면 끝에 닿고, 행 글자는 쪽 제목과 같은 선에서 시작한다. `--cherrie-page-gutter`는 밀도 역할이라 `<html data-density>`가 값을 정한다(768px 이상 `compact` 24 · `regular`·`spacious` 32, 미만 16). 쪽 본문은 쪽 틀 `<main class=\"cherrie-page\">`로 감싼다. 쪽 틀이 이 값으로 좌우 여백을 주고 위·아래 여백(`page-pad-top`·`page-pad-bottom`)과 덩어리 사이(`gap-section`)도 준다(`<Cherrie 원본>/components/Page`). 제품 CSS에서 `--cherrie-page-gutter`를 다시 선언하지 않는다. 여백을 바꾸려면 사이트 밀도를 고른다. 카드·대화상자·서랍·시트·팝오버 안은 붙지 않는다. 상자를 남겨야 하는 자리에는 그 요소나 조상에 `data-bleed=\"off\"`를 단다. 넘쳐서 끝까지 밀리는 쪽 안 분할 선택(`cherrie-segmented`)도 이 표시를 따른다.\n- 끝나면 두 테마(`data-theme=\"light\"`·`\"dark\"`)와 휴대폰 폭(390px)에서 한 번씩 본다.\n\n## 간격\n\n원천: `docs/foundations/space.md` 「간격 — 그릇이 정한다」\n\n- 간격은 원시 값(`space-*`)이 아니라 역할 토큰에서 고른다. 역할은 요소가 어느 그릇 안에 있느냐로 정해진다. 항목 안 낱말과 아이콘 사이는 `space-4`, 한 항목의 두 줄 사이 `gap-tight`, 줄 안 `gap-item`, 상자 안 `gap-group`, 절 안 `gap-block`, 쪽 안 `gap-section`이다.\n- **묶음 안은 가깝게, 묶음 사이는 멀게.** 절 안 덩어리 사이(`gap-block`)와 쪽 안 덩어리 사이(`gap-section`)는 모든 밀도와 모든 폭에서 1:2다. 두 값이 비슷하면 모든 것이 고르게 떠서 답답해 보인다. 그래서 절 제목 아래(`gap-block`)는 절 위(`gap-section`)보다 좁다.\n- 한 그릇 안의 형제 사이는 한 값이다. 요소마다 margin을 주지 않고 부모의 `gap`으로 준다. 쪽의 위·아래·좌우 여백과 큰 덩어리 사이는 쪽 틀(`cherrie-page`)이 준다(`Page`).\n- 카드·타일 안쪽은 `pad-box-block`·`pad-box-inline`, 표·목록 행의 위아래는 `pad-row-block`이다. 행의 첫 칸 왼쪽과 끝 칸 오른쪽은 `pad-box-inline`이라 카드 안 글자와 표 안 글자가 같은 선에서 시작한다.\n- 부품 안쪽의 고정 치수(배지 안쪽, 메뉴 항목 높이)만 `space-*`를 직접 쓴다. 화면을 조립하는 CSS는 `space-16` 이상을 직접 쓰지 않는다. `<Cherrie 원본>/scripts/check_spacing.py`가 샘플 사이트에서 이 자리를 센다.\n\n## 상태 색\n\n원천: `docs/foundations/color.md` 「상태 색 — 색 하나에 뜻 하나」\n\n| 상태 | 진한 색(아이콘·점·테두리) | 옅은 바탕 | 글자 | 뜻 |\n| --- | --- | --- | --- | --- |\n| success | `success` | `success-soft` | `success-text` | 끝났다·정상이다 |\n| info | `info` | `info-soft` | `info-text` | 진행 중이다·알아 두면 좋다 |\n| warning | `warning` | `warning-soft` | `warning-text` | 누군가의 답·확인을 기다린다·곧 문제가 된다 |\n| danger | `danger` | `danger-soft` | `danger-text` | 막혔다·실패했다·되돌릴 수 없다 |\n| 중립 | `text-3` | `surface-sunken` | `text-2` | 시작 전·꺼짐·판단할 수 없음 |\n\n- 자리마다 낱말이 달라도(완료·반영됨·성공) 뜻이 같으면 같은 상태 색을 쓴다. 제품은 낱말을 상태에 놓는 대응표를 하나 갖는다.\n- 상태 색은 브랜드 색을 따라 바뀌지 않는다. 브랜드가 빨강이어도 `danger`는 그대로다.\n- 색만으로 상태를 말하지 않는다. 낱말이나 아이콘이 늘 같이 간다(`Badge`, `Alert`, `Toast`).\n- 분류(종류·출처·부서)는 상태가 아니다. 상태 색 대신 테두리만 있는 중립 `Tag`로 그린다. 같은 색이 상태로 읽히기 때문이다.\n- 상태 색은 두 벌이다. 점·아이콘·테두리처럼 작은 표식은 진한 색(`success` …), 누적 막대 칸처럼 면적이 있는 표식은 채도를 낮춘 채움 색(`success-fill`·`info-fill`·`warning-fill`·`danger-fill`)이다. 진한 색을 넓게 칠하면 여러 칸이 이어질 때 화면이 시끄러워진다. 채움 색도 `surface` 위 3:1 이상이다.\n- 상태를 더 나눠야 하면(예: 「이번 범위 밖」) 새 색을 만들지 말고 기존 색에 모양(빗금·속 빈 점)을 더한 변형으로 만든다.\n\n## 글자\n\n원천: `docs/foundations/type.md` 「글자」 · 항목마다 첫 문장\n\n- 세 역할이다. 제목·큰 숫자는 `font-display`(`display-lg`, `display`, `heading-*`), 본문은 `font-sans`(Pretendard), 코드는 `font-mono`(IBM Plex Mono, `code`)다.\n- **제목 굵기는 크기로 정한다.** 20px 이상 제목은 700, 15~17px 제목과 요약 숫자는 600, 라벨·캡션은 500, 본문은 400이다.\n- 스타일은 아래 표에서 고른다. 새 크기는 밀도 역할 표(`<Cherrie 원본>/tokens.json`의 `density.roles`)에 그 크기가 들어갈 자리가 있을 때만 더한다.\n\n  | 스타일 | 크기/줄 높이 | 굵기 | 좁은 폭 | 쓰는 곳 |\n  | --- | --- | --- | --- | --- |\n  | `display-lg` | 56/64 | 700 | 31/38(`display`의 좁은 폭 값과 같다) | 랜딩 첫 제목. 한 화면에 하나 |\n  | `display` | 36/44 | 700 | 31/38 | 답 숫자를 담은 화면 제목(「오늘 출고할 주문 9건」) |\n  | `heading-1` | 26/32 | 700 | 24/32 | 화면 제목 h1, 상품 이름 |\n  | `heading-2` | 20/28 | 700 | 18/26 600, 자간 -0.01em | 대화상자·서랍·시트 제목, 랜딩 절 제목 |\n  | `heading-3` | 16/24 | 600 | 17/24 | 카드 제목, 상단 막대 제목 |\n  | `title` | 15/24 | 600 | 15/24 그대로 | 입력 칸 글자, 체크·스위치 라벨, 큰 단추, 목록 상자 항목 |\n  | `section-title` | 15/24 | 600 | 17/24 | 절 제목(`cherrie-section__title`), 차트 제목, 알림 제목 |\n  | `title-lg` | 17/24 | 600 | 그대로 | 밀도 역할용. `regular`의 절 제목·읽는 글 h3, `spacious`의 카드 제목 |\n  | `stat` | `clamp(20px, 13cqi, 28px)`/1.2 | 600 | 같은 식(390px 2열에서 20) | 요약 타일 숫자. `tabular-nums` |\n  | `body-xl` | 17/28 | 400 | 그대로 | 밀도 역할용. `spacious`의 읽는 글과 쪽 머리 설명 |\n  | `body-lg` | 16/26 | 400 | 그대로 | 읽는 글, 랜딩 소개 문단 |\n  | `body` | 14/22 | 400 | 16/24 | 기본 본문 |\n  | `body-sm` | 13/20 | 400 | 14/20 | 표 칸, 도움말, 도구 줄 컨트롤 글자, 쌓인 행 메타 줄 |\n  | `label` | 14/20 | 500 | 그대로 | 단추·탭·입력 칸 이름 |\n  | `label-sm` | 12/16 | 600 | 그대로 | 작은 단추, 사진 위 배지 |\n  | `caption`·`overline` | 12/16 | 500 | 그대로 | 시각·메타, 요약 타일 라벨 |\n  | `code` | 12.5/18 | 400 | 그대로 | 코드(IBM Plex Mono) |\n  | `numeric` | 13/20 | 500 | 그대로 | 자릿수를 맞추는 숫자 |\n\n- **요약 숫자는 제목보다 한 단계 가볍다.** `stat`은 600이고 상한 28px이다.\n- **좁은 폭에서 절 제목은 본문보다 크다.** 640px 미만에서 본문이 16px로 커지므로 `section-title`·`cherrie-heading--3`·카드 제목은 17/24, 절·서랍 안 소제목은 16/24 600이다.\n- 제품 CSS 는 글자 크기·줄 높이를 숫자로 쓰지 않고 변수로 쓴다.\n- **좁은 화면(640px 미만)에서는 본문 두 단계와 절 제목(`section-title`)이 커지고, 큰 제목 넷의 값이 바뀐다.** `body`가 14/22에서 16/24로, `body-sm`이 13/20에서 14/20으로, `section-title`이 15/24에서 17/24로 바뀐다.\n- 마크업에서 스타일을 통째로 입히는 클래스는 `cherrie-type-display`, `cherrie-type-heading-1`, `cherrie-type-body`, `cherrie-type-label`, `cherrie-type-code` …처럼 `cherrie-type-` 접두가 붙고 `@layer cherrie` 안에 있다.\n- `hidden` 속성은 부품이 `display`를 정해 둔 곳(`cherrie-alert`·`cherrie-card`·`cherrie-btn`·`cherrie-stack` …)에서도 늘 감춘다(`00-base`의 전역 규칙, 층 안 `!important`).\n- 한글 본문에는 `word-break: keep-all`(`cherrie-root`가 건다), 제목에는 `text-wrap: balance`.\n- **줄바꿈 단위.** 한 덩어리로 읽는 값은 줄 사이에서 갈라지지 않는다.\n- 읽는 글의 폭은 본문 칸이 정한다. 글 묶음(`cherrie-prose`·`cherrie-text--prose`·쪽 머리 설명)은 자기 최대 폭을 두지 않고 놓인 칸 끝까지 간다.\n\n## 문구\n\n원천: `docs/principles.md` 「내용 원칙」 · 항목마다 첫 문장\n\n- 화면 문구는 한 제품 안에서 한 말투로 통일한다. 고객이 보는 화면은 합니다체(「저장했습니다」), 내부 도구는 한다체(「막힌 항목이 없다」)가 기본값이다.\n- 단추 글자는 무슨 일이 일어나는지 동사로 쓴다: 「저장」「초대 보내기」.\n- 오류 문구는 무엇이 잘못됐고 어떻게 고치는지를 한 문장씩 쓴다: 「비밀번호가 맞지 않습니다. 대소문자를 확인해 주세요.」 사과나 「알 수 없는 오류」로 끝내지 않는다.\n- 사람이 아는 이름으로 부른다. 「웹훅 설정」 대신 「알림 받을 곳」.\n- 빈 상태는 무엇이 비었는지와 첫 동작을 쓴다: 「아직 프로젝트가 없습니다」 + 「새 프로젝트」 단추.\n- 빈 상태·오류 화면도 쪽 머리는 정상 화면과 같다. 목록 자리에만 빈 상태·오류를 넣고, 쪽 제목을 상태 문장으로 바꾸거나 쪽 머리를 지우지 않는다(`<Cherrie 원본>/patterns.md` 「빈·불러오는 중·오류 세 상태 고르기」).\n- 숫자는 손으로 적지 않고 화면 코드가 데이터에서 센다. 천 단위 쉼표(`1,284`), 단위는 붙여 쓴다(`10MB`, `3분 전`).\n- 이름 뒤 조사는 `Cherrie.format.particle(이름, \"은/는\")`으로 받침에 맞춰 고른다.\n- 날짜·시각은 한 제품 안에서 한 꼴로 통일하고, 한 함수에서 만든다.\n- 제품 이름은 공식 표기 그대로 쓴다(GitHub, Slack).\n\n## 조립\n\n원천: `docs/principles.md` 「조립 원칙」 · 항목마다 첫 문장\n\n- **기본값만으로 맞는다.** 부품을 어디에 붙여도 덮어쓰기 없이 높이·간격·글자 위계가 맞아야 한다.\n- **같은 역할은 같은 값이다.** 같은 관계의 요소 사이 간격은 같은 단계, 같은 역할의 글자는 같은 크기와 굵기다.\n- **어려운 내용에서 깨지지 않는다.** 긴 이름, 0건, 수천 건, 오류, 390px 폭, 어두운 테마에서도 잘리거나 넘치거나 겹치지 않아야 한다.\n\n## 사람이 짠 화면처럼\n\n원천: `docs/principles.md` 「사람이 짠 화면처럼」 · 항목마다 첫 문장\n\n**위계와 강조**\n\n- 제목 하나로 말한다. 제목 위의 작은 라벨(`overline`)은 제목에 없는 정보(날짜, 분류)가 있을 때만 쓰고, 제목을 되풀이하지 않는다.\n- 강조는 크기와 굵기의 위계로 한다. 제목 속 한 단어만 기울이거나 다른 색으로 칠하지 않는다.\n- 글자 크기는 정해진 단계(`type`)에서 고른다. 제목이 본문의 네 배를 넘는 것은 첫 화면의 결과 숫자나 이름 하나뿐이다.\n- 첫 화면에는 시선을 받을 것 하나(큰 숫자, 그림, 제목)에 힘을 준다.\n\n**묶음과 배치**\n\n- 모든 내용을 카드에 담지 않는다. 구역은 제목, 여백, 구분선으로 나눈다.\n- 구역에 01·02·03 번호를 붙이지 않는다. 번호는 실제 순서가 있는 절차(`cherrie-stepper`, 설치 단계)에만 쓴다.\n- 구역 제목은 왼쪽 정렬이 기본이다. 가운데 정렬은 첫 화면 한 구역이나 빈 상태처럼 홀로 선 블록에만 쓴다.\n- 똑같은 크기의 카드 세 개를 가로로 나란히 두는 배치를 습관으로 쓰지 않는다.\n- 장식으로 기울이지 않는다. 카드, 휴대폰 목업, 스티커를 비스듬히 놓는 것은 기울임에 뜻이 있을 때만 쓴다.\n\n**장식과 기호**\n\n- 단추와 링크 끝에 `→`·`↗`를 붙이지 않는다. 동사로 된 단추 글자로 충분하다.\n- 독자가 쓰지 않는 기술 수치(상태 표시, 버전 번호, 좌표)를 장식으로 붙이지 않는다.\n- 곳곳에 작은 보조 문구를 달지 않는다. 보조 문구 없이 읽히게 본문을 고친다.\n- 보라·파랑 그라데이션 배경, 네온 강조색, 카드 왼쪽의 색 막대, 아이콘 대신 쓴 이모지를 쓰지 않는다.\n\n**내용**\n\n- 제목은 무엇을 주는지 한 문장으로 쓴다. 「빠르게. 쉽게. 함께.」처럼 짧은 구절을 늘어놓은 슬로건으로 쓰지 않는다.\n- 혜택만 말하고 멈추지 않는다. 어떻게, 얼마나, 무엇으로 증명되는지까지 쓴다.\n- 지어낸 후기, 실적 숫자, 인증, 고객 로고를 넣지 않는다.\n\n**취향**\n\n- 주제에서 출발한다. 색, 사진, 글꼴 변형은 그 제품의 세계에서 가져온다.\n- 대담함보다 마감이 먼저다. 눌림, 포커스, 꺼짐, 빈 상태, 오류, 바닥글까지 빈 데 없이 채운 화면이 반쯤 만든 대담한 화면을 이긴다.\n\n## 접근성\n\n원천: `docs/foundations/accessibility.md` 「접근성」 · 항목마다 첫 문장\n\n- 글자 대비는 두 테마 모두 4.5:1 이상(24px 이상 제목은 3:1), 포커스 링·뜻을 가진 아이콘은 3:1 이상이다.\n- 체크박스·라디오·스위치·슬라이더 손잡이의 꺼진 윤곽은 `check-border`이고, 두 테마의 모든 바탕(`bg`·`bg-side`·`surface`·`surface-raised`·`surface-sunken`) 위 3:1 이상이다(WCAG 1.4.11).\n- 입력 칸·선택 상자·보조 단추의 평소 테두리(`control-border`)는 3:1 이 되지 않는다. 사용자 결정에 따른 예외다(`<Cherrie 원본>/docs/decisions.md` 「조작 요소 테두리를 3:1 로 두지 않는다」).\n- 고대비 모드(`forced-colors: active`)를 지원한다.\n- 손가락 화면(`pointer: coarse`)과 640px 미만 화면에서 기본 단추·입력 칸과 작은 컨트롤(`--sm` 단추·입력 칸·선택 상자, 분할 선택, 도구 줄·쪽 넘김 안 컨트롤)은 44px이다.\n- **정보를 `title` 말풍선에만 두지 않는다.** 마우스를 올려야 보이는 OS 기본 말풍선은 휴대폰에서 볼 길이 없다.\n- 움직임 줄이기(`prefers-reduced-motion: reduce`)에서는 투명도·색 변화만 남는다(「움직임」).\n- 누르는 것은 실제 `button`·`a`·`input`으로 만든다.\n- 모든 입력 칸에는 보이는 `label`이 있다. 도움말과 오류는 `aria-describedby`로 칸에 잇는다.\n- 대화상자·서랍·시트는 `<dialog>`를 `showModal()`로 열고 `aria-labelledby`(또는 `aria-label`)를 `<dialog>`에 단다.\n- 토스트 영역은 `role=\"status\"`(오류는 `role=\"alert\"`)라 화면 낭독기가 읽는다.\n\n## 아이콘\n\n원천: `docs/foundations/icons.md` 「아이콘」 · 항목마다 첫 문장\n\n- 아이콘은 [Phosphor](https://phosphoricons.com)(MIT) 한 벌만 쓴다.\n- 마크업은 `<i class=\"cherrie-icon\" data-icon=\"trash\"></i>`다.\n- 굵기는 `regular`가 기본이다. 선택·켜짐 상태(선택된 내비 항목 등)는 `data-weight=\"fill\"`(글자·정렬 아이콘은 채우면 속이 찬 네모가 되므로 제외), 16px 이하에서 가늘어 보이면 `bold`.\n- 색은 글자색을 따르고(`fill: currentColor`), 상태 아이콘만 상태의 진한 색을 쓴다.\n- 크기는 `icon-sm`(16px)·`icon-md`(20px)·`icon-lg`(24px) 셋이다. 바깥으로 나가는 링크는 아이콘 대신 끝에 ↗를 붙인다.\n- React에서는 `cherrie/react`의 `icon(\"<이름>\")`으로 그린다.\n- 체크박스의 체크 선, 단계 표시의 체크, 스피너, 표의 정렬 표시는 아이콘이 아니라 컴포넌트가 그리는 표식이다.\n- 글자 없는 아이콘 단추(`cherrie-btn--icon`)에는 `aria-label`을 달고 툴팁으로 이름을 보인다.\n- 로고와 마스코트는 뼈대에 없다. 제품이 자기 파일로 넣는다.\n\n## 하지 말 것\n\n원천: `USING.md` 「하지 말 것」\n\n- 원본 저장소의 파일을 다른 프로젝트 요청 때문에 고치지 않는다. 원본에 넣을 만한 개선이면 그 사실을 사용자에게 알리고 원본에서 따로 작업한다.\n- 받아 온 Cherrie 파일(`cherrie.css`·`cherrie.js`)을 손으로 고치지 않는다. CLI가 기록으로 다시 만들 때 사라진다.\n- 클래스 이름을 바꾸거나 다른 디자인 시스템(shadcn 기본 테마, Material 등)의 생김새와 섞지 않는다.\n- 문서의 마크업에 있는 접근성 속성을 빼고 옮기지 않는다.\n- `data-open`·`data-selected` 같은 상태 `data-*`를 손으로 달지 않는다. 처음 상태는 `open`·`aria-selected=\"true\"` 같은 ARIA·브라우저 속성으로 적는다.\n- 짝 문서에 없는 `cherrie-` 클래스나 React prop을 지어내지 않는다.\n\n## 원본과 브라우저 하한\n\n원천: `USING.md` 첫 절 앞 목록\n\n- 원본: https://github.com/yjun1806/armatura (공개, MIT). npm 패키지 이름은 `cherrie`다.\n- 둘러보기: 문서 사이트 https://yjun1806.github.io/armatura/examples/sample-site/system/ (컴포넌트·템플릿을 눌러 볼 수 있다)\n- 브라우저 기준선: 각 브라우저의 최신 판, Safari 26 이다. CSS가 `popover`·`@starting-style`·anchor positioning 을 쓰고, JS는 ES2022 문법이다. 제품이 더 낮은 브라우저를 지원해야 하면 그 제품에서 따로 바꾼다.\n\n## 검사\n\n원본의 간격 정적 검사를 이 프로젝트 폴더에 돌린다. 판정은 아래 일곱이고, 다른 폴더를 볼 때는 모두 경고다. `--strict`를 붙이면 경고가 하나라도 있을 때 종료 코드 1이다. 읽는 파일과 꼴, 밀도를 찾는 법은 원본 `USING.md` 「내 코드가 규칙을 지키나」에 있다.\n\n```bash\npython3 <Cherrie 원본>/scripts/check_spacing.py --root <화면 코드 폴더> --verbose\n```\n\n- **밀도 속성** — 사이트의 `<html>`에 `data-density`가 없거나 값이 `compact`·`regular`·`spacious` 밖이다\n- **원시 간격** — `gap`·`padding`·`margin`에 px 숫자가 있다. 0, ±1px(선 겹침), 44·48·56px(누를 영역)는 뺀다\n- **역할 건너뛰기** — `gap`·`padding`·`margin`이 `--cherrie-space-16` 이상을 직접 읽는다. 줄에 `/* spacing: 이유 */`가 있으면 뺀다\n- **숫자 변형** — 마크업이 `cherrie-stack--16` 이상, `cherrie-grid--gap-16` 이상을 쓴다. `cherrie-cluster`의 숫자 변형은 뺀다 — 글자 단추·글자 링크 줄은 밀도와 관계없이 16이라 `cherrie-cluster--16`을 쓴다\n- **역할 토큰 덮기** — CSS·`style` 속성·`setProperty`가 밀도 역할(`<Cherrie 원본>/tokens.json`의 `density.roles`)과 `measure`·`content-max`를 다시 선언한다\n- **작은 변형** — `compact` 사이트의 마크업에 `cherrie-btn--sm`·`cherrie-table--compact`·`cherrie-card--compact`가 있다\n- **옛 쪽 여백** — 쪽 틀(`cherrie-page`) 이전의 이름 `--cherrie-page-bottom`을 선언한다. 쪽 틀로 옮긴 뒤 지울 선언이다\n",
    "lines": 266,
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
  "headless": {
   "title": "헤드리스 층",
   "intro": [
    {
     "t": "p",
     "text": "Cherrie 헤드리스는 부품의 행동과 접근성만 맡고 모양은 정하지 않는다. 열고 닫기, 키보드, 초점, `role`·`aria-*` 속성을 헤드리스 층이 적고, 클래스는 읽지도 쓰지도 않는다. 모양은 Cherrie 디자인 CSS를 입히거나 Tailwind 유틸리티로 직접 정한다."
    },
    {
     "t": "p",
     "text": "헤드리스 층은 두 부분이다. 코어는 부품마다 상태와 부위별 속성을 계산하고, 프레임워크를 모른다. 연결 층은 코어가 계산한 속성을 요소에 옮겨 적는다. 0.2.0은 바닐라 연결 층과 React 연결 층을 낸다."
    },
    {
     "t": "table",
     "head": [
      "쓰는 곳",
      "불러오는 것",
      "요소를 누가 그리나"
     ],
     "rows": [
      [
       "HTML 마크업(프레임워크 없음)",
       "`cherrie/js` 또는 CLI가 만든 `cherrie.js`, 묶음 주소",
       "작성자가 마크업으로 쓴다. 연결 층이 `data-cherrie`를 찾아 붙는다"
      ],
      [
       "React, Cherrie 디자인 그대로",
       "`cherrie/react`의 부품(`Dialog`, `Menu` …)",
       "부품이 `cherrie-` 클래스를 단 요소를 그린다"
      ],
      [
       "React, 모양은 직접",
       "`cherrie/headless`의 명세와 `cherrie/react`의 `createComponent`",
       "부위 컴포넌트가 클래스 없는 요소를 그린다"
      ]
     ]
    }
   ],
   "sections": [
    {
     "title": "바닐라 마크업에 붙이기",
     "id": "h-1",
     "blocks": [
      {
       "t": "p",
       "text": "행동이 있는 부품은 뿌리 요소에 `data-cherrie=\"<이름>\"`을 단다. 스크립트가 문서에서 이 속성을 찾아 붙고, 나중에 들어오거나 빠지는 요소도 지켜본다."
      },
      {
       "t": "code",
       "lang": "html",
       "text": "<button type=\"button\" data-cherrie-open=\"dlg\">프로젝트 삭제</button>\n\n<dialog id=\"dlg\" data-cherrie=\"dialog\" aria-labelledby=\"dlg-title\">\n  <h2 id=\"dlg-title\">프로젝트를 삭제할까요?</h2>\n  <button type=\"button\" data-cherrie-close data-cherrie-part=\"cancel\">취소</button>\n  <button type=\"button\">프로젝트 삭제</button>\n</dialog>"
      },
      {
       "t": "p",
       "text": "헤드리스 층이 요소를 찾는 속성은 넷이다."
      },
      {
       "t": "table",
       "head": [
        "속성",
        "뜻"
       ],
       "rows": [
        [
         "`data-cherrie=\"<이름>\"`",
         "이 요소가 그 부품의 뿌리다"
        ],
        [
         "`data-cherrie-open=\"<id>\"`",
         "그 id의 부품을 여는 단추다"
        ],
        [
         "`data-cherrie-close`",
         "자신이 든 부품을 닫는 단추다"
        ],
        [
         "`data-cherrie-part=\"<부위>\"`",
         "`role`이나 태그로 가를 수 없는 부위의 이름이다"
        ]
       ]
      },
      {
       "t": "p",
       "text": "부위는 `role`, 네이티브 요소, `data-cherrie-part` 차례로 찾는다. 그래서 위 예시처럼 `cherrie-` 클래스가 하나도 없어도 열리고 닫히며, 초점이 취소 단추로 간다. 부품마다 쓰는 부위 이름은 그 부품 문서의 「마크업」에 있다."
      }
     ]
    },
    {
     "title": "상태 속성",
     "id": "h-2",
     "blocks": [
      {
       "t": "p",
       "text": "헤드리스 코어는 상태를 두 가지 꼴로 함께 적고, 둘을 늘 한 번에 바꾼다. 하나는 ARIA·브라우저 상태(`aria-expanded=\"true\"`, `open`, `checked`)이고, 다른 하나는 같은 뜻의 값 없는 `data-*`(`data-expanded`, `data-open`, `data-checked`)다."
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "Cherrie 디자인 CSS는 ARIA·브라우저 상태를 읽는다. 스크립트가 붙기 전에도 화면이 맞게 칠해진다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "Tailwind로 꾸미는 사람은 `data-*`를 읽는다(`data-open:` 또는 별칭 `cherrie-open:`)."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "작성자가 처음 상태를 적을 때는 ARIA·브라우저 속성으로만 적는다(`aria-selected=\"true\"`, `open`, `checked`). `data-*` 상태는 헤드리스 코어만 붙인다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "참·거짓은 값 없는 속성(`data-open`)이다. 값이 셋 이상이면 값 있는 속성(`data-side=\"top\"`)이다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "ARIA에 대응이 없는 상태(`data-closing`, `data-highlighted`, `data-side`)는 `data-*` 하나뿐이고, 디자인 CSS와 Tailwind가 함께 읽는다."
          }
         ]
        }
       ]
      },
      {
       "t": "table",
       "head": [
        "상태",
        "ARIA·브라우저 상태",
        "헤드리스가 함께 내는 것",
        "이 속성을 내는 부품"
       ],
       "rows": [
        [
         "열림",
         "`[open]` · `:popover-open`",
         "`data-open`",
         "Accordion, Combobox, ContextMenu, CopyButton, DataTable, DateInput, DateRangeInput, Dialog, Drawer, HoverCard, Menu, MultiSelect, Popover, Select, TableOfContents, TagInput, TimeInput, Tooltip"
        ],
        [
         "펼침(여는 단추)",
         "`aria-expanded=\"true\"`",
         "`data-expanded`",
         "Combobox, ContextMenu, DataTable, DateInput, DateRangeInput, Dialog, Drawer, HoverCard, Menu, MobileNav, MultiSelect, OverflowList, Popover, Select, Sidebar, TagInput, TimeInput, TreeList"
        ],
        [
         "닫는 중",
         "없음",
         "`data-closing`",
         "Banner, ChatPanel, ContextMenu, Dialog, Drawer, Toast, Upload"
        ],
        [
         "고름",
         "`aria-selected=\"true\"`",
         "`data-selected`",
         "Calendar, Combobox, CommandPalette, DataTable, List, MultiSelect, Select, Tabs, TagInput, TimeInput, ToggleGroup, Toolbar, TreeList"
        ],
        [
         "체크",
         "`aria-checked`",
         "`data-checked` · `data-indeterminate`",
         "`data-checked`: Menu, ToggleButton, ToggleGroup, TreeList. `data-indeterminate`: TreeList."
        ],
        [
         "눌림",
         "`aria-pressed=\"true\"`",
         "`data-pressed`",
         "Calendar, Chart, DataTable, DateRangeInput, FilterBar, Timer, ToggleButton, ToggleGroup"
        ],
        [
         "지금 위치",
         "`aria-current=\"page\"` 등",
         "`data-current`",
         "Calendar, MobileNav, Pagination, Sidebar, Stepper, TableOfContents"
        ],
        [
         "강조(키보드)",
         "없음",
         "`data-highlighted`",
         "Combobox, CommandPalette, List, Menu, MultiSelect, Select, TagInput, TimeInput, ToggleGroup, Toolbar, TreeList"
        ],
        [
         "꺼짐",
         "`:disabled` · `aria-disabled=\"true\"`",
         "`data-disabled`",
         "Calendar, Combobox, CommandPalette, DateRangeInput, DateTimeInput, List, Menu, MultiSelect, NumberInput, OtpInput, Select, Tabs, TagInput, TimeInput, ToggleButton, ToggleGroup, Toolbar, TreeList"
        ],
        [
         "틀림",
         "`aria-invalid=\"true\"`",
         "`data-invalid`",
         "Combobox, DateInput, DateRangeInput, DateTimeInput, FieldValidate, MultiSelect, NumberInput, OtpInput, Select, TagInput, TimeInput"
        ],
        [
         "바쁨",
         "`aria-busy=\"true\"`",
         "`data-busy`",
         "Combobox, InlineConfirm"
        ],
        [
         "놓인 쪽",
         "없음",
         "`data-side=\"top·bottom·left·right\"` · `data-align=\"start·center·end\"`",
         "`data-side`: ContextMenu, Tooltip. `data-align`: Tooltip."
        ],
        [
         "진행 단계",
         "없음",
         "`data-status=\"<값>\"`",
         "Composer, InlineConfirm, Stepper, Timer, Upload"
        ]
       ]
      },
      {
       "t": "p",
       "text": "넷째 칸은 헤드리스 코어가 그 `data-*`를 실제로 적는 부품이다. Checkbox·Radio·Button처럼 스크립트가 없는 부품에는 `data-*` 상태가 없으니 `:checked`·`:disabled`·`aria-*`로 읽는다."
      },
      {
       "t": "p",
       "text": "0.1의 상태 속성 이름은 0.2에서 이 표의 이름으로 바뀌었다. 옮기는 법은 [쓰는 법](getting-started.html)의 「0.1에서 옮기기」에 있다."
      }
     ]
    },
    {
     "title": "사건과 명령형 API",
     "id": "h-3",
     "blocks": [
      {
       "t": "p",
       "text": "부품은 `cherrie-<이름>:<사건>` 꼴의 사건을 뿌리 요소에서 올린다. 사건은 위로 전파되므로 문서에서 한 번에 들을 수 있다. 부품마다 내는 사건과 `detail`의 꼴은 그 부품 문서의 「행동」에 있다."
      },
      {
       "t": "code",
       "lang": "js",
       "text": "document.addEventListener(\"cherrie-dialog:close\", (event) => {\n  console.log(event.target.id);\n});"
      },
      {
       "t": "p",
       "text": "바닐라 묶음은 전역 `Cherrie`로 명령형 API를 낸다."
      },
      {
       "t": "code",
       "lang": "js",
       "text": "Cherrie.dialog.open(\"dlg\");\nCherrie.dialog.close(\"dlg\");"
      }
     ]
    },
    {
     "title": "React에서 쓰기",
     "id": "h-4",
     "blocks": [
      {
       "t": "p",
       "text": "`cherrie/react`의 부품은 공급자 하나와 부위 컴포넌트로 되어 있다. 공급자(`<Dialog>`)는 DOM을 그리지 않고 상태를 쥔다. 부위 컴포넌트(`<Dialog.Content>`)가 요소를 그린다. 여는 단추와 닫는 단추처럼 모양을 작성자가 고르는 부위는 클래스가 없으므로 `className`으로 Button 클래스를 준다."
      },
      {
       "t": "code",
       "lang": "jsx",
       "text": "import { Dialog } from \"cherrie/react\";\n\nexport function DeleteProject() {\n  return (\n    <Dialog alert>\n      <Dialog.Trigger className=\"cherrie-btn cherrie-btn--danger\">프로젝트 삭제</Dialog.Trigger>\n      <Dialog.Overlay>\n        <Dialog.Content>\n          <Dialog.Header>\n            <Dialog.Title>프로젝트를 삭제할까요?</Dialog.Title>\n            <Dialog.CloseIcon />\n          </Dialog.Header>\n          <Dialog.Body>삭제하면 되돌릴 수 없습니다.</Dialog.Body>\n          <Dialog.Footer>\n            <Dialog.Cancel className=\"cherrie-btn cherrie-btn--secondary\">취소</Dialog.Cancel>\n            <Dialog.Close className=\"cherrie-btn cherrie-btn--danger\">프로젝트 삭제</Dialog.Close>\n          </Dialog.Footer>\n        </Dialog.Content>\n      </Dialog.Overlay>\n    </Dialog>\n  );\n}"
      },
      {
       "t": "h",
       "level": 3,
       "text": "제어 값",
       "id": "h-4-1"
      },
      {
       "t": "p",
       "text": "제어 값은 `<이름>` · `default<이름>` · `on<이름>Change` 세 prop이다. Dialog는 `open` · `defaultOpen` · `onOpenChange`, Tabs는 `value` · `defaultValue` · `onValueChange`다."
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "`<이름>` prop을 주면 제어 모드다. 사용자가 조작하면 부품은 `on<이름>Change`로 요청만 한다. 부모가 prop을 바꾸기 전에는 열리거나 닫히지 않는다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "`<이름>` prop이 없으면 비제어 모드다. 부품이 값을 스스로 바꾸고 `on<이름>Change`로 알린다. 처음 값은 `default<이름>`으로 준다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "부모가 바꾼 값은 `on<이름>Change`로 되돌아오지 않는다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "부모가 범위 밖 값을 주면(없는 탭 id, `total`보다 큰 `page`) 부품이 바로잡은 값을 `on<이름>Change`로 한 번 요청한다."
          }
         ]
        }
       ]
      },
      {
       "t": "code",
       "lang": "jsx",
       "text": "const [open, setOpen] = React.useState(false);\n\n<Dialog open={open} onOpenChange={setOpen}>…</Dialog>"
      },
      {
       "t": "h",
       "level": 3,
       "text": "사건과 명령형 API",
       "id": "h-4-2"
      },
      {
       "t": "p",
       "text": "`cherrie-<이름>:<사건>` 사건은 공급자의 `on<사건>` prop으로 받는다(`onSelect`, `onQuery`). 처리 함수는 `(detail, event)`를 받는다. 명령형 API는 `apiRef`로 받거나 공급자 안에서 `useApi()`로 읽는다."
      },
      {
       "t": "p",
       "text": "TypeScript에서는 사건 이름, detail, 메서드의 인자가 부품마다 정해져 있다. 줄 안에 쓴 처리 함수의 `detail`은 타입을 적지 않아도 추론되고, 없는 사건(`onOpenChagne`)·없는 prop·틀린 인자는 타입 오류다. `createComponent`에 직접 만든 명세를 넘기면 타입을 적지 않은 만큼 어떤 이름이든 받는다."
      },
      {
       "t": "code",
       "lang": "jsx",
       "text": "import { Dialog, type ApiOf } from \"cherrie/react\";\n\nconst api = React.useRef<ApiOf<typeof Dialog> | null>(null);\n\n<Dialog apiRef={api} onClose={() => save()}>…</Dialog>\n<button onClick={() => api.current?.open()}>열기</button>\n\n<DataTable onView={(detail) => load(detail.page, detail.size)}>…</DataTable>"
      },
      {
       "t": "h",
       "level": 3,
       "text": "작성자 속성",
       "id": "h-4-3"
      },
      {
       "t": "p",
       "text": "부위 컴포넌트에 준 속성은 요소에 그대로 간다. 규칙은 셋이다."
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "코어가 읽는 속성(메뉴 항목의 `role` · `aria-checked` · `aria-disabled`)을 작성자가 주면 작성자 값이 원천이다. 체크 항목은 앱 상태로 `aria-checked`를 쥐고 `onSelect`에서 바꾼다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "그 밖의 속성이 겹치면 코어가 적은 값이 이긴다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "같은 이름의 처리기는 작성자 것이 먼저 불린다. 작성자 처리기가 `preventDefault()`를 부르면 코어 처리기는 불리지 않는다."
          }
         ]
        }
       ]
      },
      {
       "t": "p",
       "text": "부위 id는 공급자가 짓는다. 작성자 id가 필요한 부위는 공급자 `ids`로 준다(`<Menu ids={{ content: \"m1\" }}>`)."
      },
      {
       "t": "h",
       "level": 3,
       "text": "서버 그리기와 React 루트 여럿",
       "id": "h-4-4"
      },
      {
       "t": "p",
       "text": "서버에서 그린 첫 화면은 제어 값과 `default<이름>`을 반영한다. `defaultValue` 탭, 열린 접이 항목, 지금 단계가 첫 화면부터 맞다."
      },
      {
       "t": "p",
       "text": "한 쪽에 React 루트를 여럿 띄우면 `useId`가 루트마다 같은 값을 내 id가 겹친다. 루트마다 `<CherrieRoot idPrefix=\"<이름>\">`으로 감싼다. 서버 그리기는 `renderToString`의 `identifierPrefix`에도 같은 값을 준다."
      },
      {
       "t": "h",
       "level": 3,
       "text": "서버 구성요소에서 쓰기",
       "id": "h-4-5"
      },
      {
       "t": "p",
       "text": "`cherrie/react`의 부품은 클라이언트 구성요소다. 부품 모듈마다 첫 줄에 `\"use client\"`가 있어서, 서버 구성요소(React Server Components)를 쓰는 프레임워크에서 가져와도 빌드가 깨지지 않는다."
      },
      {
       "t": "p",
       "text": "부품을 조립하는 파일에는 `\"use client\"`를 적는다. 서버 구성요소 파일에서는 `<Dialog.Trigger>`처럼 점으로 부위를 꺼낼 수 없다. React가 서버에서 클라이언트 모듈의 속성을 읽지 못하게 막기 때문이다. `icon()`과 `addIcons()`도 클라이언트 파일에서 부른다."
      },
      {
       "t": "code",
       "lang": "jsx",
       "text": "\"use client\";\nimport { Dialog } from \"cherrie/react\";\n\nexport function DeleteProject() {\n  return (\n    <Dialog alert>\n      <Dialog.Trigger className=\"cherrie-btn cherrie-btn--danger\">프로젝트 삭제</Dialog.Trigger>\n      …\n    </Dialog>\n  );\n}"
      },
      {
       "t": "p",
       "text": "서버 구성요소는 이 파일의 `DeleteProject`를 가져다 쓴다."
      }
     ]
    },
    {
     "title": "헤드리스만 쓰고 모양은 직접 정하기",
     "id": "h-5",
     "blocks": [
      {
       "t": "p",
       "text": "`createComponent`에 코어 명세를 주면 클래스가 없는 부품이 나온다. 부위 컴포넌트의 이름은 코어 부위 이름 그대로다(`Dialog.Opener`, `Dialog.Root`, `Dialog.Panel`). `cherrie/react`의 디자인 입힌 부품과 이름이 다르다(`Dialog.Trigger`, `Dialog.Overlay`, `Dialog.Content`)."
      },
      {
       "t": "code",
       "lang": "jsx",
       "text": "import { dialog } from \"cherrie/headless\";\nimport { createComponent } from \"cherrie/react\";\n\nconst Dialog = createComponent(dialog);\n\n<Dialog>\n  <Dialog.Opener className=\"rounded-md bg-danger px-space-12 text-text-on-danger\">프로젝트 삭제</Dialog.Opener>\n  <Dialog.Root className=\"m-auto bg-transparent backdrop:bg-overlay cherrie-open:grid\">\n    <Dialog.Panel className=\"grid gap-space-16 rounded-xl bg-surface-raised p-space-24 shadow-lg\">\n      <Dialog.Title className=\"text-title\">프로젝트를 삭제할까요?</Dialog.Title>\n      <Dialog.Body className=\"text-text-2\">삭제하면 되돌릴 수 없습니다.</Dialog.Body>\n      <Dialog.Footer className=\"flex justify-end gap-space-8\">\n        <Dialog.Closer data-autofocus>취소</Dialog.Closer>\n        <Dialog.Closer>프로젝트 삭제</Dialog.Closer>\n      </Dialog.Footer>\n    </Dialog.Panel>\n  </Dialog.Root>\n</Dialog>"
      },
      {
       "t": "p",
       "text": "디자인 입힌 부품에서 같은 헤드리스 부품을 꺼내려면 `Dialog.Headless`를 쓴다. 토큰 유틸리티(`bg-surface-raised`)와 별칭 변형(`cherrie-open:`)은 [Tailwind와 함께 쓰기](tailwind.html)에 있다."
      },
      {
       "t": "p",
       "text": "프레임워크 없이 헤드리스만 붙이려면 `cherrie/headless`의 `start`에 명세 목록을 준다."
      },
      {
       "t": "code",
       "lang": "js",
       "text": "import { specs, start } from \"cherrie/headless\";\n\nconst cherrie = start(specs);\ncherrie.get(\"dlg\")?.open?.();"
      },
      {
       "t": "p",
       "text": "`start`는 문서의 `[data-cherrie]`를 찾아 붙이고, 이후 들어오고 빠지는 요소를 지켜본다. 뿌리가 문서에서 빠지면 그 부품이 적었던 속성을 처음 값으로 되돌린다."
      }
     ]
    },
    {
     "title": "지금 없는 것",
     "id": "h-6",
     "blocks": [
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "Vue 연결 층은 시범 단계다. 0.2.0은 `cherrie/vue` 경로를 내지 않는다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "`Chart`와 `Mermaid`는 `cherrie/react`에 없다. 두 부품은 바닐라 스크립트가 그림을 그린다."
          }
         ]
        }
       ]
      }
     ]
    }
   ],
   "source": "docs/headless.md"
  },
  "tailwind": {
   "title": "Tailwind와 함께 쓰기",
   "intro": [
    {
     "t": "p",
     "text": "`cherrie/tailwind.css` 한 파일을 Tailwind v4 CSS에 불러오면 Cherrie 토큰이 `bg-surface`·`p-space-16`·`rounded-md` 같은 유틸리티가 되고, 상태 별칭 변형 `cherrie-open:`이 생긴다. Tailwind v4만 대상으로 한다. Cherrie 디자인 CSS는 Tailwind로 짜지 않은 일반 CSS이고, 층 순서로 Tailwind와 함께 선다."
    },
    {
     "t": "p",
     "text": "쓰는 길은 둘이다. Cherrie 부품을 그대로 쓰고 유틸리티를 곁들이면 유틸리티가 이긴다. 헤드리스 부품만 쓰고 모양 전부를 유틸리티로 정해도 된다([헤드리스 층](headless.html))."
    }
   ],
   "sections": [
    {
     "title": "시작 CSS",
     "id": "tw-1",
     "blocks": [
      {
       "t": "p",
       "text": "층 순서 선언 `@layer theme, base, cherrie, components, utilities;`를 CSS 맨 앞, 모든 `@import`보다 앞에 둔다. 이 선언이 `cherrie` 층을 `utilities` 앞에 세운다. 층 순서는 처음 나온 선언이 정한다. 한 줄 꼴(`@import \"tailwindcss\"`)에서 이 선언이 import 뒤에 있거나 없으면 Cherrie 층이 `utilities` 뒤로 가서 Cherrie 부품이 유틸리티를 이긴다."
      },
      {
       "t": "p",
       "text": "일반 한 줄 꼴을 쓰는 제품은 이렇게 쓴다."
      },
      {
       "t": "code",
       "lang": "css",
       "text": "@layer theme, base, cherrie, components, utilities;   /* 반드시 import 앞 */\n\n@import \"tailwindcss\";\n@import \"cherrie/css\";            /* 토큰 + 부품 CSS. 부품 CSS는 @layer cherrie 안에 있다 */\n@import \"cherrie/tailwind.css\";   /* @theme inline + 별칭 변형 */"
      },
      {
       "t": "p",
       "text": "층을 하나씩 나눠 쓰는 꼴은 이렇다."
      },
      {
       "t": "code",
       "lang": "css",
       "text": "@layer theme, base, cherrie, components, utilities;\n\n@import \"tailwindcss/theme.css\" layer(theme);\n@import \"tailwindcss/preflight.css\" layer(base);\n@import \"cherrie/css\";\n@import \"cherrie/tailwind.css\";\n@import \"tailwindcss/utilities.css\" layer(utilities) source(none);\n@source \"./src\";                  /* 클래스를 찾을 폴더는 제품이 정한다 */"
      },
      {
       "t": "p",
       "text": "`source(none)`은 Tailwind가 작업 폴더 전체를 훑지 않게 한다. `npx cherrie init --tailwind`가 넣는 `cherrie/start.css`는 이 가운데 `@import` 다섯 줄만 담는다. 층 순서 선언 줄과 `source(none)`·`@source`는 없으므로, 층 순서는 `@import` 순서가 정하고 Tailwind는 작업 폴더에서 클래스를 찾는다. Tailwind 없이 쓰면 `cherrie/tailwind.css`는 필요 없고, `@layer cherrie, product;`로 시작한다."
      },
      {
       "t": "p",
       "text": "CLI로 고른 부품만 받은 제품은 `@import \"cherrie/css\";` 대신 `@import \"./cherrie.css\";`를 쓴다. `cherrie/tailwind.css`는 npm 패키지에만 있다."
      }
     ]
    },
    {
     "title": "이름공간 대응",
     "id": "tw-2",
     "blocks": [
      {
       "t": "p",
       "text": "`--cherrie-<토큰>`을 Tailwind 테마 변수에 `var()`로 잇는다. 값을 복사하지 않는다. 묶음 이름 접두(`radius-`, `shadow-` 따위)는 Tailwind 이름공간 이름과 같을 때만 뗀다. `space-8`은 `--spacing-8`이 아니라 `--spacing-space-8`이다. `--spacing-8`은 Tailwind의 숫자 `p-8`(32px)을 덮어 버린다."
      },
      {
       "t": "table",
       "head": [
        "묶음",
        "Tailwind 변수",
        "유틸리티 예",
        "비고"
       ],
       "rows": [
        [
         "color",
         "`--color-<이름>`",
         "`bg-surface` · `text-text-2` · `border-border-strong` · `bg-surface/50`",
         "날것 단계 `neutral-*`·`brand-*`는 뺀다"
        ],
        [
         "spacing",
         "`--spacing-space-<n>`",
         "`p-space-16` · `gap-space-8`",
         ""
        ],
        [
         "밀도 역할(space·size·sum)",
         "`--spacing-<역할>`",
         "`gap-gap-block` · `p-pad-box-block` · `h-control-h` · `max-w-read-max`",
         "역할 이름이 유틸리티 이름과 겹쳐 `gap-gap-…`꼴이 된다"
        ],
        [
         "size",
         "`--spacing-<이름>`",
         "`h-control-md` · `w-side-width` · `max-w-measure`",
         "`max-w`도 `--spacing-*`를 읽는다"
        ],
        [
         "distance",
         "`--spacing-distance-<이름>`",
         "`translate-y-distance-small`",
         ""
        ],
        [
         "radius",
         "`--radius-<이름>`",
         "`rounded-md` · `rounded-full`",
         "`radius-` 뗌"
        ],
        [
         "shadow",
         "`--shadow-<이름>`",
         "`shadow-md` · `shadow-photo-ring`",
         "`shadow-` 뗌. 값이 `var()`라서 `shadow-md/50` 같은 불투명도 수식자와 `shadow-red-500` 같은 색 바꾸기는 효과가 없다"
        ],
        [
         "font",
         "`--font-<sans·display·mono>`",
         "`font-sans` · `font-mono`",
         ""
        ],
        [
         "글자 스타일",
         "`--text-<이름>` + `--line-height`·`--font-weight`·`--letter-spacing`",
         "`text-body` · `text-heading-1` · `text-caption`",
         "크기·줄 높이·굵기·자간을 한 번에. 글꼴(family)과 `font-variant-numeric`은 싣지 않는다"
        ],
        [
         "밀도 역할(type)",
         "`--text-<역할>`",
         "`text-copy-body` · `text-heading-page`",
         "크기·줄 높이·자간"
        ],
        [
         "duration",
         "`--transition-duration-<이름>`",
         "`duration-fast`",
         "`duration-` 뗌"
        ],
        [
         "easing",
         "`--ease-<이름>`",
         "`ease-smooth-out` · `ease-out`",
         "`ease-` 뗌"
        ],
        [
         "scale",
         "`--scale-<이름>`",
         "`scale-small`",
         "`scale-` 뗌"
        ],
        [
         "blur",
         "`--blur-<이름>`",
         "`blur-small` · `backdrop-blur-large`",
         "`blur-` 뗌"
        ],
        [
         "zIndex",
         "`--z-index-<이름>`",
         "`z-modal` · `z-tooltip`",
         "`z-` 뗌"
        ]
       ]
      },
      {
       "t": "h",
       "level": 3,
       "text": "왜 `@theme inline`인가",
       "id": "tw-2-1"
      },
      {
       "t": "p",
       "text": "`@theme`(inline 없이)는 `--color-surface: var(--cherrie-surface)`를 `:root`에 내고 유틸리티는 `var(--color-surface)`를 읽는다. 이 값은 `:root`에서 한 번 정해지므로 안쪽 상자에 건 `data-theme=\"dark\"`·`data-density=\"compact\"`가 유틸리티에 닿지 않는다. `@theme inline`은 유틸리티가 `var(--cherrie-surface)`를 직접 쓰게 해서 쓰는 요소에서 값이 정해진다. 실제 빌드로 둘을 견줬다. inline이면 어두운 섬의 `bg-surface`가 어두운 값이고 촘촘 섬의 `p-pad-box-block`이 16px(여유 섬은 24px)이다. inline이 아니면 어두운 섬도 밝은 값이고 두 밀도 섬 모두 20px이다."
      },
      {
       "t": "p",
       "text": "`@theme inline`을 쓰면 `--color-surface` 같은 Tailwind 변수는 CSS에 나오지 않는다. 제품 CSS에서 `var(--color-surface)`를 읽으면 `:root`의 값으로 굳어 테마 섬이 깨지므로 `var(--cherrie-surface)`를 쓴다."
      },
      {
       "t": "h",
       "level": 3,
       "text": "이름이 겹치는 것",
       "id": "tw-2-2"
      },
      {
       "t": "p",
       "text": "Tailwind 기본 테마와 같은 이름 13개는 Cherrie 값이 덮는다. 같은 이름이면 같은 자리를 맡으므로 이름을 바꾸지 않는다. 기본 테마의 나머지 이름(`rounded-2xl`, `shadow-xl`, `ease-in` 등)은 그대로 남는다."
      },
      {
       "t": "table",
       "head": [
        "묶음",
        "덮는 이름",
        "Tailwind 기본 → Cherrie"
       ],
       "rows": [
        [
         "radius",
         "xs · sm · md · lg · xl",
         "2 · 4 · 6 · 8 · 12px → 4 · 6 · 8 · 10 · 14px"
        ],
        [
         "shadow",
         "xs · sm · md · lg",
         "검은 반투명 그림자 → 테마마다 다른 Cherrie 그림자"
        ],
        [
         "font",
         "sans · mono",
         "시스템 글꼴 → Pretendard · IBM Plex Mono 묶음"
        ],
        [
         "ease",
         "in-out · out",
         "베지어 → `ease-in-out` · `ease-out` 키워드"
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
           "text": "화면 분기점(`sm:`·`md:`·`lg:`·`xl:`)은 덮지 않는다. Tailwind 기본(640·768·1024·1280px)을 따른다. Cherrie CSS 안의 분기점(639.98px 등)과 값이 같다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "컨테이너 쿼리의 경계(표 쌓기 639.98px, 앱 틀 767·1023px 등)는 상자 폭 기준이라 부품마다 따로 정한다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "Tailwind 의 분기점은 rem(`40rem` 등)이고 Cherrie 의 화면 분기점은 px 라서, 브라우저 기본 글자 크기가 16px 가 아니면 둘이 어긋난다. Cherrie CSS 는 em·rem 으로 폭 조건을 쓰지 않는다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "`neutral-*`은 날것 회색이고 Tailwind 팔레트와 이름이 겹쳐 내지 않는다. 의미 토큰(`surface`, `text-3` …)을 쓴다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "접두를 붙이는 안(`rounded-cherrie-md`)은 택하지 않았다. 변수 이름 `--cherrie-*`가 이미 Cherrie 쪽 접두이고, Tailwind 쪽 이름은 「토큰 이름에서 묶음 접두를 뗀 것」이라는 한 규칙으로 읽히는 것이 낫다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "이 파일을 불러오는 것이 덮어쓰기에 동의하는 일이다. 덮어쓰기가 싫으면 이 파일을 불러오지 않고 `var(--cherrie-radius-md)`를 임의 값으로 쓴다(`rounded-[var(--cherrie-radius-md)]`)."
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "title": "상태 별칭 변형",
     "id": "tw-3",
     "blocks": [
      {
       "t": "p",
       "text": "헤드리스 코어가 ARIA·브라우저 상태와 같은 뜻으로 함께 내는 값 없는 `data-*`를 읽는다([헤드리스 층](headless.html) 「상태 속성」). 별칭은 열아홉 개다."
      },
      {
       "t": "table",
       "head": [
        "별칭",
        "선택자",
        "별칭",
        "선택자"
       ],
       "rows": [
        [
         "`cherrie-open:`",
         "`&[data-open]`",
         "`cherrie-invalid:`",
         "`&[data-invalid]`"
        ],
        [
         "`cherrie-closing:`",
         "`&[data-closing]`",
         "`cherrie-busy:`",
         "`&[data-busy]`"
        ],
        [
         "`cherrie-expanded:`",
         "`&[data-expanded]`",
         "`cherrie-side-top:`",
         "`&[data-side=\"top\"]`"
        ],
        [
         "`cherrie-selected:`",
         "`&[data-selected]`",
         "`cherrie-side-bottom:`",
         "`&[data-side=\"bottom\"]`"
        ],
        [
         "`cherrie-checked:`",
         "`&[data-checked]`",
         "`cherrie-side-left:`",
         "`&[data-side=\"left\"]`"
        ],
        [
         "`cherrie-indeterminate:`",
         "`&[data-indeterminate]`",
         "`cherrie-side-right:`",
         "`&[data-side=\"right\"]`"
        ],
        [
         "`cherrie-pressed:`",
         "`&[data-pressed]`",
         "`cherrie-align-start:`",
         "`&[data-align=\"start\"]`"
        ],
        [
         "`cherrie-current:`",
         "`&[data-current]`",
         "`cherrie-align-center:`",
         "`&[data-align=\"center\"]`"
        ],
        [
         "`cherrie-highlighted:`",
         "`&[data-highlighted]`",
         "`cherrie-align-end:`",
         "`&[data-align=\"end\"]`"
        ],
        [
         "`cherrie-disabled:`",
         "`&[data-disabled]`",
         "",
         ""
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
           "text": "이 변형이 읽는 `data-*`는 헤드리스 코어가 붙은 요소에만 생긴다. 스크립트가 없는 부품(Button, Card 같은 표현 부품)과 스크립트가 붙기 전의 마크업에는 없다. 그런 자리는 `aria-selected:`·`disabled:` 같은 Tailwind 내장 변형으로 읽는다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "값 없는 상태는 속성 존재로, `side`·`align`은 값으로 가른다. `data-status`는 값이 부품마다 달라 별칭을 만들지 않는다. `data-[status=error]:`로 쓴다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "Tailwind 내장 `data-open:`도 같은 일을 한다. 별칭의 값은 이름이 `cherrie-`로 모여 찾기 쉽고, 속성 이름이 바뀌어도 이 파일 한 곳만 고치면 된다는 점이다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "변형은 `group-cherrie-open:` · `peer-cherrie-selected:` · `not-cherrie-open:` · `has-cherrie-open:`과 겹쳐 쓸 수 있다. 열아홉 별칭 × 다섯 꼴(단독 · group · peer · not · has)을 켜짐·꺼짐 모두 실제 빌드로 확인했다. `@custom-variant`는 `&`를 쓰는 중첩 꼴이면 Tailwind v4가 `group-`·`peer-` 같은 복합 변형 앞에 그대로 붙여 준다. 별도 `@variant` 정의가 필요 없다."
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "title": "층 순서의 결과",
     "id": "tw-4",
     "blocks": [
      {
       "t": "p",
       "text": "`@layer theme, base, cherrie, components, utilities;`로 빌드해 확인했다."
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "**유틸리티가 이긴다.** Cherrie 부품에 유틸리티를 곁들이면 `hover`·`:disabled`·`:focus`에서도 유틸리티가 이긴다. 선택자 무게는 상관없다. `cherrie` 층이 `utilities` 층보다 앞이기 때문이다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "**애니메이션이 도는 동안은 진다.** CSS 애니메이션은 층 안의 평범한 선언보다 우선한다. `cherrie-dialog-in`이 도는 250ms 동안 `opacity-50`·`scale-small`은 적용되지 않고, 끝나면 적용된다. 끝없이 도는 애니메이션(`cherrie-skeleton`의 `cherrie-pulse`)은 끝나지 않으므로 그 속성의 유틸리티가 계속 진다. 동안에도 이기려면 뒤에 `!`를 붙인다(`opacity-50!`). `!important`는 애니메이션을 이긴다."
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "title": "Tailwind preflight와 Cherrie 부품",
     "id": "tw-5",
     "blocks": [
      {
       "t": "p",
       "text": "preflight는 `base` 층에 있고 `cherrie` 층이 그 뒤라서, Cherrie가 스스로 정한 속성은 그대로다. 부품 미리보기 스무 쪽을 preflight 있을 때와 없을 때로 1200px 밝은 테마와 390px 어두운 테마에서 찍어 견줬다. 마흔 장 가운데 서른한 장은 그림이 같다. 여덟 장은 아래 셋이 원인이고, 한 장(Menu 어두움 390px, 17화소)은 같은 CSS를 다시 찍어도 나오는 흔들림이다."
      },
      {
       "t": "table",
       "head": [
        "달라진 곳",
        "원인 규칙",
        "해결안(제안)"
       ],
       "rows": [
        [
         "Tabs 패널의 글줄 높이 (패널 본문이 5px 커지고 아래 요소가 밀린다)",
         "`html { line-height: 1.5 }` 부품이 `line-height`를 안 정하면 `normal`이 1.5로 바뀐다",
         "`.cherrie-root`에 `line-height: normal`을 두거나, 글을 담는 부품마다 `line-height`를 정한다. 같은 원인의 계산값 차이가 부품 열두 종류 이상에 있으나 그림은 안 바뀐다"
        ],
        [
         "Select·Markdown 쪽의 캡션 위 간격",
         "`* { margin: 0 }` 미리보기 자체의 `<p class=\"pv-cap\">`가 브라우저 기본 위쪽 여백 12px을 믿었다",
         "부품이 아니라 미리보기 틀의 문제. 미리보기가 간격을 스스로 정한다"
        ],
        [
         "Table 셀과 캡션 안의 맨 `<code>` (글꼴이 Plex로, 크기가 주변 글자와 같게 바뀌어 쪽이 31px 짧아진다)",
         "`code, kbd, samp, pre { font-family: mono; font-size: 1em }` 브라우저 기본은 13px이다",
         "부품 CSS가 `code`의 크기와 글꼴을 직접 정한다(예: `.cherrie-root code`). 안 정한 채 두면 부품 안의 맨 `<code>`가 Tailwind 쪽 값을 따른다"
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
           "text": "위 셋 밖의 계산값 차이도 있다. 그림이 안 바뀌어 위 표에 넣지 않았다: 맨 `<input>`의 글꼴·색 물려받기(`button, input … { font: inherit; color: inherit }`), `svg`의 `display: block · vertical-align: middle`, `<hr>`의 `color: inherit`, `<option>`의 안쪽 여백. 부품 밖의 맨 요소에는 영향이 있을 수 있다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "`border: 0 solid`로 모든 요소의 테두리 스타일이 `none`에서 `solid`가 된다. Cherrie는 `border: 1px solid …` 꼴이라 그림이 같았다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "규칙별로 하나씩 빼고 다시 찍어 원인을 가렸다."
          }
         ]
        }
       ]
      }
     ]
    }
   ],
   "source": "docs/tailwind.md"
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
           "text": "받지 못했을 때는 마지막으로 받은 목록을 그대로 두고 머리 옆에 「새로 받지 못했습니다」만 보인다. `Badge`(`cherrie-badge--warning`)나 `Text`의 `--danger` 한 줄이다. 화면을 오류 상태로 바꾸지 않는다. 앞서 받은 값이 아직 유효하기 때문이다. 처음부터 받지 못했다면 `EmptyState`의 오류 변형(`cherrie-empty--danger`)에 「다시 시도」 단추를 준다."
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
           "text": "`DataTable`을 쓰면 `Cherrie.datatable.setRows`가 같은 일을 한다. 선택이 `data-key`로 남고 포커스가 같은 컨트롤에 남는다."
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
       "text": "async function toggle(el, id) {          // change 이벤트에서 부른다. el.checked 는 이미 바뀐 값이다\n  const next = el.checked;               // 사용자가 원한 값\n  try {\n    await api.setEnabled(id, next);\n  } catch (e) {\n    el.checked = !next;                  // 이전 값으로 되돌린다\n    Cherrie.toast.show({ tone: \"danger\", title: \"설정을 바꾸지 못했습니다\", text: \"연결을 확인한 뒤 다시 시도해 주세요.\" });\n  }\n}\n\nfunction archive(item) {\n  removeRow(item.id);                     // 먼저 화면에서 치운다\n  Cherrie.toast.show({\n    tone: \"success\", title: \"보관했습니다\", duration: 6000,\n    action: { label: \"되돌리기\", onClick: () => { restoreRow(item); api.unarchive(item.id); } }\n  });\n  api.archive(item.id).catch(() => {\n    restoreRow(item);\n    Cherrie.toast.show({ tone: \"danger\", title: \"보관하지 못했습니다\", text: \"목록을 원래대로 되돌렸습니다.\" });\n  });\n}"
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
         "자리 모양을 아는 곳은 `Skeleton`, 단추 안은 `cherrie-spinner`",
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
         "`EmptyState`(`cherrie-empty--danger`) 또는 `Alert`: 무엇이·왜·어떻게 + 「다시 시도」",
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
       "text": "const t = Cherrie.toast.show({ tone: \"info\", title: \"내보내는 중입니다\", text: \"끝나면 알려 드립니다.\", duration: 0 });\nconst result = await exportAll(onProgress);\nt.close();\nCherrie.toast.show({ tone: \"success\", title: \"내보냈습니다\", action: { label: \"열기\", onClick: () => open(result) } });"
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
         "`AppShell` 상세 칸(`cherrie-app-shell__detail`, 넓게는 `cherrie-app-shell--wide-detail` 480px). 막이 없다",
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
           "text": "행을 누르면 `Cherrie.appShell.openDetail(id, 행)`이다. 고른 행은 `aria-selected=\"true\"`, 상세 머리로 포커스가 가고 Esc·닫기로 그 행에 돌아온다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "목록이 `DataTable`이면 연 행 표시는 `aria-selected`가 아니라 `aria-current=\"true\"`다. `DataTable`은 렌더할 때마다 `aria-selected`를 선택 체크 상태로 덮어쓰기 때문이다. 화면 코드가 상세를 열 때 `Cherrie.datatable.setCurrent(표, 키)`를, 닫을 때 `setCurrent(표, null)`을 부른다. 표시가 있는 동안 ↑↓가 옆 행으로 옮기며 `cherrie-datatable:open`을 다시 낸다. 그래서 1024px 이상에서는 상세 칸을 연 채로 키보드만으로 행을 차례로 훑는다."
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
           "text": "**상세: 같은 종류는 같은 절 순서.** 값이 없는 절도 빼지 않고 제목 아래 「— 없음」(`cherrie-section__none`)으로 남긴다. 두 항목을 번갈아 열었을 때 같은 자리에 같은 절이 있어야 빈 곳이 보인다."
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
           "text": "행 안의 선택지는 `cherrie-tag--filter`(`aria-pressed`)다. 누르는 것은 **아직 저장되지 않은 값**을 바꿀 뿐이다."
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
           "text": "칩 안의 건수(`cherrie-tag__n`)는 **다른 줄에서 고른 조건 안에서** 센 값이다. 상태를 「닫힌 것」으로 바꾸면 아래 「태그」 줄의 건수가 그 안에서 다시 세어진다. 0인 칩은 꺼지지 않고 0을 보인다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "목록에 따로 봐야 할 것(분류되지 않은 항목, 확인 대기)이 있으면 목록 위에 **주의 띠**(`cherrie-attention`)를 둔다: 「분류 대기 7」, 한 문장 안내, 그것만 보는 칩 하나. 칩을 누르면 글자가 「분류 대기만 보는 중」으로 바뀌고 다시 누르면 풀린다."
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
       "text": "화면마다 상태 낱말이 달라도(완료·반영됨·성공) 뜻이 같으면 같은 색이다. 낱말을 아래 다섯 칸 중 하나에 놓고, 제품은 이 표를 하나만 갖는다. 색의 뜻은 `docs/foundations/color.md`의 「상태 색 — 색 하나에 뜻 하나」다."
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
         "`cherrie-badge--warning`",
         "확인 필요·답변 대기·검토 요청·결제 실패 재시도",
         "이 화면을 보는 사람이 움직여야 풀린다"
        ],
        [
         "바깥을 기다린다",
         "`cherrie-badge`(중립) 또는 `cherrie-badge--subtle`에 상태 수식어",
         "배송 중(택배사)·고객 답 대기·외부 승인 대기",
         "우리가 할 일은 없고 기다리기만 한다. 주황으로 칠하지 않는다"
        ],
        [
         "진행 중",
         "`cherrie-badge--info`",
         "처리 중·만드는 중·올리는 중",
         "시스템이나 담당자가 지금 하고 있다"
        ],
        [
         "끝났다",
         "`cherrie-badge--success`",
         "완료·반영됨·배송 완료·승인",
         "더 할 일이 없다"
        ],
        [
         "막혔다",
         "`cherrie-badge--danger`",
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
           "text": "시작 전·꺼짐·보관은 중립(`cherrie-badge`)이다. 이번 범위 밖은 `cherrie-badge--later`(빗금 점)다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "상태 배지가 한 화면에 많아 색이 시끄러우면 `cherrie-badge--subtle`(회색 바탕, 점만 상태색)로 바꾼다. 색의 뜻은 점이 그대로 갖는다."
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
           "text": "**상단 막대 제목과 h1은 같은 말을 쓰지 않는다.** 상단 막대(`cherrie-app-shell__title`)에는 상위 맥락(가게 이름, 작업 공간 이름)을 두거나 비운다. h1은 이 화면이 무엇인지(「주문」) 또는 답 숫자(「오늘 출고할 주문 9건」)를 담는다. 두 곳에 「주문」을 적으면 390px에서 같은 낱말이 81px 간격으로 두 번 나온다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "**제목 위 여백은 앱 틀이 정한다.** `AppShell` 본문 위 여백은 넓은 화면 32px, 767px 이하 24px다. 쪽 머리와 첫 덩어리 사이는 32px(좁은 폭 24px)다. 띠·알림이 나중에 들어올 빈 자리표시 칸은 `hidden`을 달아 접어 둔다. 빈 칸이 세로 쌓기(`cherrie-stack`)의 첫 자식이면 간격 하나가 더 붙어 제목이 화면마다 다른 높이에서 시작한다."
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
           "text": "**한 줄 안의 컨트롤은 높이와 글자가 같다.** 입력 칸·선택 상자·단추·분할 선택·칩이 모두 `control-sm`(32px) 높이에 `body-sm`(13px) 글자다. 손가락 화면과 640px 미만에서는 모두 44px로 함께 커진다. 예외는 640px 미만의 검색 칸 하나다. 검색 칸 글자만 `body`(16px)다. 16px보다 작은 입력 칸에 초점이 가면 휴대폰이 화면을 확대하기 때문이다. 이 차이를 다른 컨트롤에 맞춰 줄이지 않는다. 높이가 다른 컨트롤(슬라이더, 두 줄짜리 입력)은 줄에 끼우지 않고 단추 뒤 팝오버나 시트로 뺀다."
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
           "text": "**가로로 넘치는 줄은 끝을 흐린다.** 분할 선택·칩 줄이 넘치면 더 있는 쪽 끝 24px를 흐리고, 지금 고른 항목을 보이는 자리로 스크롤한다. 640px 미만에서 쪽 안 분할 선택은 화면 끝까지 밀린다. 글자가 잘린 채(「끝난 주문 1,13」) 끝나 보이지 않게 한다."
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
         "아래 탭 막대(`cherrie-mobile-nav--fixed`)에 목적지 3~5개. 그 밖은 위쪽 메뉴 단추의 전체 화면 메뉴로 보낸다"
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
           "text": "**가로 스크롤이 맞는 표도 있다.** 열끼리 견줘야 하는 표(월별 금액, 비교표)는 쌓지 않고 바깥 요소에 `data-narrow-layout=\"scroll\"`을 달아 가로 스크롤을 남긴다. 마크업 표 `Table`은 기본이 가로 스크롤이고, 쌓으려면 `cherrie-table-wrap--stack`·`cherrie-table--stack`을 단다."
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
           "text": "**탭 막대는 다섯 개까지다.** 여섯째 목적지부터는 메뉴로 보낸다. 장바구니처럼 개수가 있는 목적지는 아이콘에 개수 배지(`cherrie-badge--count`)를 단다."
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
           "text": "**ActionBar를 `cherrie-mobile-nav--fixed` 탭 막대와 함께 쓰면** ActionBar가 탭 막대 위(56px + 선 1px)에 선다. 바닥 자리는 하나뿐이므로 한 화면에 ActionBar는 하나다. 이 조합은 긴 폼처럼 예외일 때만 쓴다(「쪽 머리」)."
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
       "text": "사이트 최상위 요소의 `data-density`(`compact` 촘촘·`regular` 보통·`spacious` 여유)가 화면 전체의 간격·행 높이·조작 높이·글자를 정한다. 표의 변형이 아니라 사이트 밀도로 고른다(이유는 `docs/decisions.md` 「사이트 밀도를 둔다」)."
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
         "그 표에만 `cherrie-table--compact`",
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
           "text": "`TemplateListDetail` 견본은 `compact` 사이트다. 표에 `cherrie-table--compact`를 따로 달지 않는다. `compact` 사이트에서 `cherrie-btn--sm`·`cherrie-table--compact`를 적으면 `scripts/check_spacing.py`가 경고한다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "샘플 사이트의 주문 관리(`commerce`)·업무(`workspace`)는 `compact` 사이트다. 쪽마다 `<html data-density=\"compact\">`를 달고, 표에 `cherrie-table--compact`를 따로 달지 않는다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "열이 7개 이상인 업무 목록 쪽은 `.cherrie-page[data-width=\"full\"]`로 그 쪽만 본문 폭 제한(1200)을 푼다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "촘촘한 화면에서도 손가락 화면과 640px 미만에서는 조작 요소와 행이 44px이다. 행 높이를 줄이려고 글자 크기를 낮추지 않는다."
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
       "href": "../commerce/index.html",
       "label": "commerce/"
      },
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
     "text": "화면에 쓰는 표준 문구다. 새 문구를 짓기 전에 여기서 찾고, 없으면 같은 틀로 만들어 여기에 더한다. 말투와 단추 규칙의 원칙은 `docs/principles.md`의 「내용 원칙」이다."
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
         "`Skeleton` 틀. 화면 낭독기용 「불러오는 중」(`cherrie-sr-only`)"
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
           "text": "**좁은 폭 검색 칸은 짧은 자리표시를 따로 둔다.** 넓은 화면의 「주문 번호·이름·상품으로 찾기」는 390px 검색 칸(약 200px)에서 잘린다. 640px 미만에서는 「주문 찾기」처럼 「<대상> 찾기」 두 낱말로 바꾼다. 검색 대상은 칸의 `aria-label`이나 도움말에 남긴다. 부품은 자리표시를 바꾸지 않는다. 샘플 주문 목록(`examples/sample-site/commerce/orders.html`)은 짧은 문구를 `data-placeholder-narrow`에 두고 화면 코드가 폭에 따라 바꾼다."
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
           "text": "차트 상태 글자는 두세 낱말이다. `Chart`가 값 라벨 뒤에 「 · 예산 넘음」으로 붙이고 tone 글자색을 입힌다. 막대 색으로 상태를 알리지 않는다(`docs/foundations/color.md`의 「색 — 두 층」)."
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
           "text": "**사용법 안내 문장을 빼거나 한 줄로 줄인다.** 「여러 건을 골라 한 번에 출고할 수 있습니다」처럼 조작을 알려 주는 설명은 넓은 화면에만 두거나, 640px 미만에서 한 줄로 줄인다. 조작은 단추 글자가 알린다."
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
           "text": "**겹치는 설명 줄은 화면 낭독용으로만 남긴다.** 시연 그림·차트 옆에 같은 내용을 글로 한 번 더 적은 줄은 390px에서 `cherrie-sr-only`로 돌린다."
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
       "text": "모두 `Cherrie.format`에서 만든다. 손으로 조립하지 않는다."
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
           "text": "한 묶음(`cherrie-stat-group`) 안에서는 정밀도를 하나로 맞춘다. 한 타일이 「1.2만」이면 옆 타일도 줄여 쓰고, 한 타일이 「12,480」이면 옆 타일도 정확한 값이다. 묶음에 `data-format=\"exact\"`(기본) 또는 `\"compact\"`를 단다. 소수 자릿수도 묶음 안에서 같게 둔다."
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
  "foundations": {
   "flow": {
    "color": {
     "file": "docs/foundations/color.md",
     "readme": [
      "색 — 두 층",
      "상태 색 — 색 하나에 뜻 하나"
     ],
     "lead": [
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
           "text": "화면의 대부분은 회색이다. 바탕·면·선·글자가 모두 `neutral-*`에서 오고, 색은 상태와 브랜드 표시에만 남긴다."
          }
         ]
        }
       ]
      }
     ],
     "slots": {
      "s-surface": {
       "before": [],
       "after": [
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
          }
         ]
        }
       ]
      },
      "s-text": {
       "before": [],
       "after": [
        {
         "t": "ul",
         "items": [
          {
           "blocks": [
            {
             "t": "p",
             "text": "글자는 세 단계다. 제목·본문 `text`, 보조 `text-2`, 메타·자리표시 `text-3`. 표 칸·목록 행처럼 읽어야 하는 값은 `text`이고, `text-2`는 설명 문장에만 쓴다. 옅은 글자가 많아지면 화면 전체가 흐려 보인다. 세 단계 모두 `bg`·`surface`·`surface-sunken` 위에서 4.5:1 이상이다. 꺼진 요소만 `text-disabled`를 쓴다."
            }
           ]
          }
         ]
        }
       ]
      },
      "s-accent": {
       "before": [],
       "after": [
        {
         "t": "ul",
         "items": [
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
             "text": "선택 표시(켜진 체크박스·라디오·스위치, 고른 선택 카드)는 `check-fill` 바탕에 `check-mark` 모양이다. 두 테마 모두 잉크(밝은 테마 검정, 어두운 테마 흰색)이고 프리셋이 바꾸지 않는다. 그래서 `consumer` 프리셋에서 주 단추가 체리가 되어도 선택 표시는 잉크로 남는다. `check_contrast.py`가 모든 테마·프리셋에서 `check-mark`/`check-fill`과 `check-fill`/`bg` 3:1을 재고, 프리셋이 이 둘을 바꾸면 실패한다."
            }
           ]
          }
         ]
        }
       ]
      },
      "s-key": {
       "before": [],
       "after": [
        {
         "t": "ul",
         "items": [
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
                 "text": "진행 막대(`cherrie-progress`), 선택된 탭·상단 메뉴의 밑줄, 사이드바·하단 메뉴에서 지금 있는 곳의 아이콘"
                }
               ]
              },
              {
               "blocks": [
                {
                 "t": "p",
                 "text": "개수 배지(`cherrie-badge--count`), 새 소식 점(`cherrie-status-dot--key`)"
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
                 "text": "상세 화면에 하나뿐인 결정적 동작의 키 단추(`cherrie-btn--key`) — 「결제하기」「가입하기」 정도. 목록·설정·폼의 주 단추는 검정이다."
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
          }
         ]
        }
       ]
      },
      "s-border": {
       "before": [],
       "after": [
        {
         "t": "ul",
         "items": [
          {
           "blocks": [
            {
             "t": "p",
             "text": "**선은 두 단계다.** 묶기만 하는 상자(표·카드·목록)는 바깥 틀에 `border`, 그 안의 행 사이에 한 단계 옅은 `border-subtle`을 쓴다. 회색 사이드(`bg-side`)와 떠 있는 면(`surface-raised`: 팝오버·메뉴·대화상자·서랍·시트) 위에서는 `border-subtle`이 바탕에 묻히므로 안쪽 선도 `border`다. 언제나 들어가는 바탕 CSS(`00-base.css`)가 그 안에서 `--cherrie-border-subtle`을 `--cherrie-border`로 덮어 둔다. 그래서 `--pick`으로 `AppShell` 없이 만든 묶음에도 이 덮기가 들어간다."
            }
           ]
          }
         ]
        }
       ]
      },
      "s-control": {
       "before": [],
       "after": [
        {
         "t": "ul",
         "items": [
          {
           "blocks": [
            {
             "t": "p",
             "text": "**누르거나 입력하는 요소의 테두리는 옅은 `control-border` 하나다.** 입력 칸·선택 상자·보조 단추·거르기 칩·토글·「+N」이 같은 선을 쓴다. 한 줄에 입력 칸과 단추가 나란히 있을 때 테두리 색이 갈리지 않는다. 마우스를 올리면 한 단계 진한 `border-hover`(밝은 테마 74%), 포커스는 포커스 윤곽이다. 분할 선택(`SegmentedControl`) 틀은 선 없이 옅은 바탕(`surface-sunken`)으로만 묶고, 옆 띠·사이드바·움푹한 면 위에서는 한 단계 진한 `surface-pressed`를 쓴다(`cherrie-segmented--on-sunken`)."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**조작 요소 테두리를 3:1 로 진하게 두지 않는다.** `control-border`는 `border-strong`과 같은 옅은 회색(밝은 테마 86%, 어두운 테마 46%)이다. 사용자 결정에 따른 예외다 — 이유는 `docs/decisions.md` 「조작 요소 테두리를 3:1 로 두지 않는다」. 그래서 입력 칸의 평소 경계는 3:1 이 되지 않는다. 칸이 어디 있는지는 이름표·칸 안 글자·칸 바탕(`surface`)이 함께 알린다. **평소 경계는 WCAG 1.4.11 을 채우지 않는다. 사용자 결정에 따른 예외다.** hover 선은 손가락 화면·키보드 사용자에게 생기지 않으므로 이 예외를 메우지 못한다. 그래서 hover 선도 3:1 로 진하게 두지 않는다(74%, 흰 바탕과 2.31:1). 포커스 때 테두리(`accent`)·윤곽(`focus-ring`)은 3:1 이상이다. 체크박스·라디오·스위치·슬라이더 손잡이·선택 카드 표식·RowList 표식처럼 테두리가 곧 모양인 표식은 `check-border`로 3:1 을 지킨다."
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
          }
         ]
        }
       ]
      },
      "s-data": {
       "before": [],
       "after": [
        {
         "t": "ul",
         "items": [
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
      "s-status": {
       "before": [],
       "after": [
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
     },
     "titles": {},
     "moved": {
      "c-rule-0": "s-surface",
      "c-rule-1": "s-status"
     },
     "dropped": 0
    },
    "type": {
     "file": "docs/foundations/type.md",
     "readme": [
      "글자"
     ],
     "lead": [
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "스타일은 아래 표에서 고른다. 새 크기는 밀도 역할 표(`tokens.json`의 `density.roles`)에 그 크기가 들어갈 자리가 있을 때만 더한다. `title-lg`·`body-xl`이 그렇게 더한 것이다. 크기·줄 높이는 px이다. 「좁은 폭」은 640px 미만 화면이다. 「…만」이라고 적은 칸은 토큰 값은 그대로이고 그 클래스만 바뀐다."
          }
         ]
        }
       ]
      }
     ],
     "slots": {
      "s-family": {
       "before": [
        {
         "t": "ul",
         "items": [
          {
           "blocks": [
            {
             "t": "p",
             "text": "세 역할이다. 제목·큰 숫자는 `font-display`(`display-lg`, `display`, `heading-*`), 본문은 `font-sans`(Pretendard), 코드는 `font-mono`(IBM Plex Mono, `code`)다. 자릿수를 맞추는 숫자(`numeric`)는 고정폭 글꼴이 아니라 본문 글꼴에 `tabular-nums`를 켠 것이다. `cherrie-type-numeric` 클래스는 `tabular-nums`까지 입히지만, `font: var(--cherrie-type-numeric)` 축약은 `font-variant-numeric`을 담지 못한다. 그래서 부품·제품 CSS에서 축약을 쓰면 `font-variant-numeric: tabular-nums`를 따로 단다. 표지 글자(`overline`)는 한글이므로 본문 글꼴로 쓴다. 고정폭 글꼴에는 한글이 없어 한글 문장에 쓰면 낱말 사이가 벌어진다. 그래서 `mono` 스택은 한글이 나오면 Pretendard → Apple SD Gothic Neo → Malgun Gothic 순으로 받는다. 그래도 빈칸은 고정폭 글꼴의 넓은 빈칸이라 낱말 사이가 벌어져 보인다. 한글 문장(폼 값 결과 줄, 이벤트 기록, 안내)은 `mono`로 쓰지 않고 본문 글꼴에 `tabular-nums`를 켠다. 코드 속 주석의 한글만 `mono`다."
            }
           ]
          }
         ]
        }
       ],
       "after": []
      },
      "s-type-0": {
       "before": [],
       "after": [
        {
         "t": "ul",
         "items": [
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
             "text": "**요약 숫자는 제목보다 한 단계 가볍다.** `stat`은 600이고 상한 28px이다. 화면 제목 `display` 36px의 78%라, 요약 타일 숫자가 화면 제목과 겨루지 않는다. 상품 상세의 대표 가격도 이름보다 작게 둔다. 샘플 상점은 가격 22/28 600(좁은 폭 20), 이름 `heading-1` 26(640px 미만 24)이다."
            }
           ]
          }
         ]
        }
       ]
      },
      "s-narrow": {
       "before": [
        {
         "t": "ul",
         "items": [
          {
           "blocks": [
            {
             "t": "p",
             "text": "**좁은 화면(640px 미만)에서는 본문 두 단계와 절 제목(`section-title`)이 커지고, 큰 제목 넷의 값이 바뀐다.** `body`가 14/22에서 16/24로, `body-sm`이 13/20에서 14/20으로, `section-title`이 15/24에서 17/24로 바뀐다. `display`는 31/38, `heading-1`은 24/32, `heading-2`는 18/26 600(자간 -0.01em), `heading-3`은 17/24다(2026-12-07에 `heading.css`의 클래스 규칙에서 토큰으로 올렸다. 경계도 500px에서 599px 하나로 합쳤다). 390px 휴대폰에서 본문은 16px, 표 칸 글자는 14px이다. `:root` 변수는 컨테이너 쿼리로 바꿀 수 없어 화면 폭 `@media (max-width: 639.98px)`로 나눈다. 그래서 넓은 화면 안의 좁은 상자에서는 커지지 않는다. 변수를 읽는 부품은 따로 고치지 않아도 따라온다. 이 일곱 밖의 스타일(`label`·`caption`·`stat` 등)은 미디어 쿼리로 바뀌지 않는다."
            }
           ]
          }
         ]
        }
       ],
       "after": [
        {
         "t": "ul",
         "items": [
          {
           "blocks": [
            {
             "t": "p",
             "text": "**좁은 폭에서 절 제목은 본문보다 크다.** 640px 미만에서 본문이 16px로 커지므로 `section-title`·`cherrie-heading--3`·카드 제목은 17/24, 절·서랍 안 소제목은 16/24 600이다. 컨트롤이 빌려 쓰는 `title` 토큰은 바꾸지 않는다. 입력 칸 글자와 단추 글자가 17px로 커지지 않게 하려는 것이다."
            }
           ]
          }
         ]
        }
       ]
      },
      "s-css": {
       "before": [],
       "after": [
        {
         "t": "ul",
         "items": [
          {
           "blocks": [
            {
             "t": "p",
             "text": "제품 CSS 는 글자 크기·줄 높이를 숫자로 쓰지 않고 변수로 쓴다. 스타일마다 `--cherrie-type-<이름>-size`·`-line`·`-weight`, 자간이 있는 것(`display-lg`·`display`·`heading-1`~`3`·`stat`)은 `-tracking`, 그리고 한 줄로 쓰는 `--cherrie-type-<이름>`(`<굵기> <크기>/<줄 높이> <글꼴>`)이 있다. 이름은 위 19개 스타일과 같다. `font: var(--cherrie-type-body-sm)` 또는 `font-size: var(--cherrie-type-body-sm-size); line-height: var(--cherrie-type-body-sm-line)`. `font` 축약은 자간을 건드리지 않으니 자간이 있으면 `letter-spacing: var(--cherrie-type-heading-2-tracking)`을 따로 쓴다. 크기와 줄 높이를 서로 다른 스타일에서 섞지 않는다(`-size`는 `body`, `-line`은 `body-sm` 같은 조합 금지). 값은 테마에 따라 바뀌지 않고 `:root`에 있다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "마크업에서 스타일을 통째로 입히는 클래스는 `cherrie-type-display`, `cherrie-type-heading-1`, `cherrie-type-body`, `cherrie-type-label`, `cherrie-type-code` …처럼 `cherrie-type-` 접두가 붙고 `@layer cherrie` 안에 있다. 값은 위 변수를 읽는다. 제품의 `.title`·`.label`·`.code` 같은 이름과 부딪치지 않는다. 접두 없는 옛 이름(`.title`, `.body` …)은 없앴다. 옛 이름을 쓰던 제품은 마크업을 `cherrie-type-*`로 바꾸거나, 바꾸는 동안 제품 CSS에 `.title { font: var(--cherrie-type-title); }`처럼 필요한 줄만 둔다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "`hidden` 속성은 부품이 `display`를 정해 둔 곳(`cherrie-alert`·`cherrie-card`·`cherrie-btn`·`cherrie-stack` …)에서도 늘 감춘다(`00-base`의 전역 규칙, 층 안 `!important`). 보이려면 `hidden`을 뗀다. 브라우저 찾기에 열리는 `hidden=\"until-found\"`는 뺀다."
            }
           ]
          }
         ]
        }
       ]
      },
      "s-wrap": {
       "before": [
        {
         "t": "ul",
         "items": [
          {
           "blocks": [
            {
             "t": "p",
             "text": "읽는 글의 폭은 본문 칸이 정한다. 글 묶음(`cherrie-prose`·`cherrie-text--prose`·쪽 머리 설명)은 자기 최대 폭을 두지 않고 놓인 칸 끝까지 간다. 한 줄을 짧게 둘 쪽은 칸 자체를 `measure`(680px, 옛 이름 `prose-max`)로 좁힌다(읽는 쪽 `read`의 본문 칸, 가운데 한 열 `data-width=\"narrow\"`, 폭 선 `data-max=\"text\"`). 680px 칸은 16px 글자로 한 줄 약 42자, 줄 번호가 붙은 코드 상자에 약 80자가 들어간다. 줄을 맞추는 숫자는 `tabular-nums`."
            }
           ]
          }
         ]
        }
       ],
       "after": [
        {
         "t": "ul",
         "items": [
          {
           "blocks": [
            {
             "t": "p",
             "text": "한글 본문에는 `word-break: keep-all`(`cherrie-root`가 건다), 제목에는 `text-wrap: balance`. 그 밖의 글에는 `cherrie-root`가 `text-wrap-style: pretty`를 물려, 문단 마지막 줄에 한 어절(「주세요.」)만 남지 않는다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**줄바꿈 단위.** 한 덩어리로 읽는 값은 줄 사이에서 갈라지지 않는다. 인라인 코드(`cherrie-prose`의 `code`, `cherrie-code`)는 줄 안 상자라 붙임표(「radius- / md」)에서 꺾이지 않고 통째로 다음 줄로 넘어간다. 줄 폭보다 긴 코드만 안에서 꺾인다. 표 칸 안의 코드·날짜는 아예 꺾지 않는다. 날짜·시각은 `<time>`으로 감싼다(`cherrie-root` 안의 `time`은 한 줄이다). 표의 숫자 칸(`cherrie-table__num`, 「12 / 24」)도 한 줄이다. 주문 번호처럼 붙임표가 든 값은 `cherrie-table__nowrap`. 가운뎃점으로 잇는 메타 줄은 글자 「 · 」로 잇지 않고 항목마다 span 으로 감싸 `cherrie-text--meta`를 단다. 점이 줄 끝에 매달리지 않고, 「담당 / 선이안」처럼 항목이 갈리지 않는다. 문장 속에 이름을 늘어놓을 때(「클래스·속성: `cherrie-btn`, `cherrie-btn--primary`」)는 쉼표로 잇는다. 링크 안 인라인 코드는 링크 밑줄을 그대로 받는다(줄 안 상자라 `text-decoration: inherit`로 잇는다). 칩 바로 뒤에 붙은 쉼표·조사는 칩과 한 덩어리다(`bundle.js`가 `cherrie-code-glue`로 감싼다). 오류 번호는 문장 끝 괄호 「(503).」 대신 「(오류 503).」로 쓰고 「오류」와 숫자 사이는 줄바꿈 없는 빈칸(U+00A0)이다. 화면 검사의 「낱말 안 줄바꿈」·「감긴 마지막 줄」·「줄 끝 가운뎃점」·「빈 들여쓰기 줄」·「링크 밑줄 빠짐」 경고가 이 규칙을 본다."
            }
           ]
          }
         ]
        }
       ]
      }
     },
     "titles": {
      "s-narrow": "좁은 화면의 글자",
      "s-wrap": "줄 길이와 줄바꿈",
      "s-css": "CSS 변수와 클래스"
     },
     "moved": {
      "t-rule-0": "s-family"
     },
     "dropped": 0
    },
    "space": {
     "file": "docs/foundations/space.md",
     "readme": [
      "간격 — 그릇이 정한다",
      "밀도 — 사이트 성격에 맞춘다"
     ],
     "lead": [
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
        }
       ]
      }
     ],
     "slots": {
      "s-nest": {
       "before": [
        {
         "t": "ul",
         "items": [
          {
           "blocks": [
            {
             "t": "p",
             "text": "**묶음 안은 가깝게, 묶음 사이는 멀게.** 절 안 덩어리 사이(`gap-block`)와 쪽 안 덩어리 사이(`gap-section`)는 모든 밀도와 모든 폭에서 1:2다. 두 값이 비슷하면 모든 것이 고르게 떠서 답답해 보인다. 그래서 절 제목 아래(`gap-block`)는 절 위(`gap-section`)보다 좁다."
            }
           ]
          }
         ]
        }
       ],
       "after": [
        {
         "t": "ul",
         "items": [
          {
           "blocks": [
            {
             "t": "p",
             "text": "한 그릇 안의 형제 사이는 한 값이다. 요소마다 margin을 주지 않고 부모의 `gap`으로 준다. 쪽의 위·아래·좌우 여백과 큰 덩어리 사이는 쪽 틀(`cherrie-page`)이 준다(`Page`)."
            }
           ]
          }
         ]
        }
       ]
      },
      "s-scale": {
       "before": [
        {
         "t": "ul",
         "items": [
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
       ],
       "after": []
      },
      "s-pick": {
       "before": [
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
          }
         ]
        }
       ],
       "after": []
      },
      "s-roles": {
       "before": [],
       "after": [
        {
         "t": "ul",
         "items": [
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
             "text": "제품 CSS가 역할 토큰 값을 다시 선언하지 않는다. 맞는 단계가 없으면 이 저장소의 `tokens.json`을 고친다. 샘플 사이트에서 다시 선언하면 `scripts/check_spacing.py`가 실패한다."
            }
           ]
          }
         ]
        }
       ]
      },
      "s-mix": {
       "before": [
        {
         "t": "ul",
         "items": [
          {
           "blocks": [
            {
             "t": "p",
             "text": "사이트 하나에 밀도 하나다. 다른 밀도는 네 경우에만 둔다. `spacious` 쪽 안의 폼·표·가격 견줌표는 `regular` 섬, 제품 화면을 보여 주는 판은 그 제품의 밀도, `regular` 쪽의 긴 데이터 표 하나는 `cherrie-table--compact`, 사용자가 행 높이를 고르는 표는 고른 변형이다. 섬은 테두리나 바탕이 있는 상자에 단다."
            }
           ]
          }
         ]
        }
       ],
       "after": []
      },
      "s-rows": {
       "before": [],
       "after": [
        {
         "t": "ul",
         "items": [
          {
           "blocks": [
            {
             "t": "p",
             "text": "`compact` 사이트에서는 `cherrie-btn--sm`·`cherrie-table--compact`를 적지 않는다. 행 안의 단추에도 크기 변형을 적지 않는다. 행이 조작 요소 크기를 정한다."
            }
           ]
          }
         ]
        }
       ]
      },
      "s-narrow": {
       "before": [
        {
         "t": "ul",
         "items": [
          {
           "blocks": [
            {
             "t": "p",
             "text": "768px 미만에서는 쪽 좌우 16, 카드 안쪽 16으로 모인다. 손가락 화면과 640px 미만에서는 글자 조작 요소와 행이 44px 이상이 된다. 44px 규칙은 밀도보다 먼저다."
            }
           ]
          }
         ]
        }
       ],
       "after": []
      }
     },
     "titles": {},
     "moved": {
      "sp-rule-0": "s-nest",
      "sp-rule-1": "s-pick",
      "check-build": "check-static",
      "check-page": "check-static"
     },
     "dropped": 2
    },
    "radius": {
     "file": "docs/foundations/radius.md",
     "readme": [
      "모양 — 모양 하나에 뜻 하나"
     ],
     "lead": [
      {
       "t": "p",
       "text": "모서리·높이·테두리가 그 요소가 **누르는 것인지 읽는 것인지**를 말한다. 크기만으로 가르지 않는다."
      }
     ],
     "slots": {
      "s-shape": {
       "before": [],
       "after": [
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
             "text": "**「+N」은 옆 항목의 모양을 따른다.** `cherrie-overflow__more`는 태그 줄이면 태그(22px·`radius-xs`), 거르기 칩 줄이면 칩(`control-sm`·`radius-md`·13px·`surface` 바탕), 아바타 줄이면 아바타 크기의 원이다. 테두리는 어느 줄에서나 `control-border`다. 표식 줄 안의 다른 조작 요소(답 안의 근거 칩)도 단추 크기를 쓰지 않고 그 줄의 표식 높이·모서리를 따른다. 한 줄에 크기가 다른 상자가 섞이지 않게 한다."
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
          }
         ]
        }
       ]
      },
      "s-height": {
       "before": [],
       "after": [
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
             "text": "**손가락 화면과 640px 미만 화면에서 작은 컨트롤도 44px다.** 작은 단추(`cherrie-btn--sm`)·작은 입력 칸·작은 선택 상자·분할 선택, 그리고 `FilterBar`·DataTable 도구 줄·일괄 동작 줄·바닥 줄·`Pagination` 안의 컨트롤이 44px로 선다. 한 화면의 글자가 든 단추가 36·44 두 높이로 갈리지 않게 하려는 것이다. 아이콘 단추(`cherrie-btn--icon`)와 `cherrie-btn--xs`는 보이는 크기를 두고 누름 범위만 44×44px로 넓힌다."
            }
           ]
          }
         ]
        }
       ]
      }
     },
     "titles": {
      "s-shape": "역할별 모양",
      "s-height": "한 줄의 높이"
     },
     "moved": {
      "r-rule-0": "s-shape"
     },
     "dropped": 0
    },
    "shadow": {
     "file": "docs/foundations/shadow.md",
     "readme": [
      "면과 그림자",
      "사진"
     ],
     "lead": [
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
        }
       ]
      }
     ],
     "slots": {
      "s-panels": {
       "before": [
        {
         "t": "ul",
         "items": [
          {
           "blocks": [
            {
             "t": "p",
             "text": "그림자는 떠 있는 것에만 쓰고, 떠 있는 단계는 하나다: 메뉴·툴팁·토스트 `shadow-md`, 대화상자·서랍 `shadow-lg`. 겹 그림자와 어두운 테마의 1px 고리는 토큰이 정한다. 밝은 테마 `shadow-lg`는 두 겹이고, 어두운 테마 `shadow-md`·`shadow-lg`는 그림자에 고리를 더한다. 눌리는 카드의 hover만 `shadow-sm`을 더한다. 예외는 회색 `bg-side` 위에서 지금 항목을 띄우는 `shadow-sm` 하나다. 이 그림자를 흰 바탕 위의 평소 면(카드·표·목록)에 쓰지 않는다."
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
          }
         ]
        }
       ],
       "after": []
      },
      "s-photo": {
       "before": [],
       "after": [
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
             "text": "상품 사진은 실제 상품과 맞는 것만 쓴다. 이름은 「가죽 지갑」인데 사진이 다른 물건이면 손님은 사진을 믿고, 화면 전체를 믿지 않게 된다. 맞는 사진이 없으면 중립 자리표시를 쓴다. 자리표시는 `cherrie-aspect`(1:1) 상자에 `surface-sunken` 바탕과 회색 아이콘 하나다."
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
          }
         ]
        }
       ]
      }
     },
     "titles": {
      "s-photo": "사진"
     },
     "moved": {
      "sh-rule-0": "s-panels",
      "sh-rule-1": "s-photo"
     },
     "dropped": 2
    },
    "motion": {
     "file": "docs/foundations/motion.md",
     "readme": [
      "움직임"
     ],
     "lead": [
      {
       "t": "p",
       "text": "움직임은 [transitions.dev](https://transitions.dev/)의 모션 토큰과 방식을 이름·값 그대로 따른다. 새 길이·곡선을 만들지 않고 아래 토큰에서 고른다."
      }
     ],
     "slots": {
      "s-easing": {
       "before": [
        {
         "t": "ul",
         "items": [
          {
           "blocks": [
            {
             "t": "p",
             "text": "**곡선:** 기본은 `ease-smooth-out`이다. 제자리에서 바뀌는 것은 `ease-in-out`, 툴팁은 `ease-out`, 되풀이는 `ease-linear`, 한 번 튀어나오는 것은 `ease-bounce`다."
            }
           ]
          }
         ]
        }
       ],
       "after": []
      },
      "s-pairs": {
       "before": [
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
          }
         ]
        }
       ],
       "after": [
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
        }
       ]
      },
      "s-how": {
       "before": [],
       "after": [
        {
         "t": "ul",
         "items": [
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
             "text": "움직이는 것은 상태가 바뀐 것뿐이다. 데이터를 읽는 그림(차트·흐름도·표)은 움직이지 않는다. `prefers-reduced-motion: reduce`에서는 옮김·커짐·흐림을 끄고 투명도·색 변화만 남긴다. `cherrie-root`가 `distance-*`를 0, `scale-*`를 1, `blur-*`를 0으로 덮고 전환 길이를 `duration-quick` 하나로 맞춘다. 이 토큰을 읽는 부품은 따로 고치지 않아도 따라온다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "나가는 움직임은 `data-closing`으로 건다. 스크립트는 `Cherrie.motion.leave(el, done)`으로 그 움직임이 끝난 뒤 요소를 치운다."
            }
           ]
          }
         ]
        }
       ]
      }
     },
     "titles": {
      "s-pairs": "부품별 열림과 닫힘",
      "s-how": "움직임을 거는 법"
     },
     "moved": {
      "m-rule-0": "s-pairs"
     },
     "dropped": 2
    },
    "icons": {
     "file": "docs/foundations/icons.md",
     "readme": [
      "아이콘"
     ],
     "lead": [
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
        }
       ]
      }
     ],
     "slots": {
      "s-use": {
       "before": [],
       "after": [
        {
         "t": "ul",
         "items": [
          {
           "blocks": [
            {
             "t": "p",
             "text": "마크업은 `<i class=\"cherrie-icon\" data-icon=\"trash\"></i>`다. `bundle.js`가 실제 svg로 바꾼다. 스크립트에서는 `Cherrie.icon('trash')`."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "React에서는 `cherrie/react`의 `icon(\"<이름>\")`으로 그린다. 부품이 쓰는 아이콘은 묶음에 들어 있고, 그 밖의 아이콘은 `addIcons`로 그림을 등록한 뒤 쓴다. Vue처럼 Cherrie 묶음이 없는 스택에서는 공식 패키지(`@phosphor-icons/vue`)를 쓴다. 이름이 같아서 마크업을 옮겨도 아이콘이 바뀌지 않는다."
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
             "text": "글자 없는 아이콘 단추(`cherrie-btn--icon`)에는 `aria-label`을 달고 툴팁으로 이름을 보인다. 장식 아이콘은 `aria-hidden=\"true\"`다."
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
      },
      "s-grid": {
       "before": [
        {
         "t": "ul",
         "items": [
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
          }
         ]
        }
       ],
       "after": []
      },
      "s-size": {
       "before": [
        {
         "t": "ul",
         "items": [
          {
           "blocks": [
            {
             "t": "p",
             "text": "크기는 `icon-sm`(16px)·`icon-md`(20px)·`icon-lg`(24px) 셋이다. 바깥으로 나가는 링크는 아이콘 대신 끝에 ↗를 붙인다."
            }
           ]
          }
         ]
        }
       ],
       "after": []
      }
     },
     "titles": {
      "s-use": "마크업과 쓰는 법"
     },
     "moved": {
      "i-rule-0": "s-use"
     },
     "dropped": 0
    },
    "layout": {
     "file": "docs/foundations/layout.md",
     "readme": [
      "배치",
      "정렬 — 선을 잇는다",
      "덜 그리기 — 업무용 대시보드"
     ],
     "lead": [
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "**한 사이트의 시작선은 하나다.** 상단 막대 상표와 모든 쪽의 제목이 같은 x에서 시작한다. `TopNav`·`Container`·`AppShell`·`cherrie-page`가 같은 식(`max(page-gutter, (100% − content-max) ÷ 2)`)으로 좌우 여백을 준다. 1440px `TopNav` 사이트에서는 x=120이다."
          }
         ]
        }
       ]
      }
     ],
     "slots": {
      "s-frames": {
       "before": [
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
          }
         ]
        }
       ],
       "after": [
        {
         "t": "ul",
         "items": [
          {
           "blocks": [
            {
             "t": "p",
             "text": "본문 영역은 `content-max`(1200px)에서 멈춘다. `AppShell`이 기본으로 그렇게 둔다. 480px 미만에서 대화상자는 아래에서 올라오는 시트(`cherrie-overlay--sheet`)가 된다."
            }
           ]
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
             "text": "**가로선:** 사이드바 이름 줄·상단 막대·서랍 머리·떠 있는 창의 머리는 같은 높이(56px)에 아래 선을 둔다. 화면을 가로지르는 선이 하나로 이어진다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**최대 폭:** 본문은 `content-max`에서 멈추고 가운데에 놓인다. 넓은 화면에서 표의 열 사이가 벌어지지 않는다. 열이 7개 이상인 업무 목록 쪽은 `.cherrie-page[data-width=\"full\"]`로 그 쪽만 폭 제한을 푼다."
            }
           ]
          }
         ]
        }
       ]
      },
      "s-grid": {
       "before": [],
       "after": [
        {
         "t": "ul",
         "items": [
          {
           "blocks": [
            {
             "t": "p",
             "text": "폭 기준은 `bp-sm`(640px)·`bp-md`(768px)·`bp-lg`(1024px)·`bp-xl`(1280px)이다. Tailwind v4 기본값과 같다. 기본 스타일은 데스크톱 업무 화면을 먼저 짜고, 고객용 제품은 휴대폰부터 짠다."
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
      "s-gutter": {
       "before": [],
       "after": [
        {
         "t": "ul",
         "items": [
          {
           "blocks": [
            {
             "t": "p",
             "text": "**640px 미만에서 목록·표·요약 묶음은 화면 끝까지 붙는다.** 표 감싸개(`cherrie-table-wrap`)·카드 목록(`cherrie-list--card`)·한 면 요약 묶음(`cherrie-stat-group--joined`)이 좌우 테두리·모서리를 버리고 쪽 여백(`--cherrie-page-gutter`)만큼 밖으로 나간다. 위·아래 선만 `border-subtle`로 남고 바탕은 페이지 바탕 `bg`다. 행 안쪽 여백이 쪽 여백(16)과 같아져, 행 글자가 쪽 제목과 같은 선(x=16)에서 시작한다. 넓은 화면에서는 지금처럼 상자다."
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
                 "text": "테두리 알림(`cherrie-alert--outline`)은 상자 대신 옅은 상태색 띠로 끝까지 붙는다. 띠 색이 알림이라는 뜻을 남기고, 본문 글자가 쪽 제목과 같은 선에서 시작한다."
                }
               ]
              },
              {
               "blocks": [
                {
                 "t": "p",
                 "text": "목록 위 쪽 안 분할 선택(`cherrie-segmented`)이 넘치면 화면 끝까지 밀리고 오른쪽 끝 24px를 흐린다. 표·목록과 같은 예외를 따라, 앱 틀 상세 안이나 `data-bleed=\"off\"` 안에서는 밀리지 않는다."
                }
               ]
              },
              {
               "blocks": [
                {
                 "t": "p",
                 "text": "쪽 여백(`--cherrie-page-gutter`)은 사이트 밀도가 정한다. `AppShell` 본문·`Container`·쪽 틀(`cherrie-page`)이 이 값을 읽는다. TopNav 아래 본문은 `<main class=\"cherrie-page\">`로 감싼다. 제품 CSS에서 `--cherrie-page-gutter`를 다시 선언하지 않는다."
                }
               ]
              }
             ]
            }
           ]
          }
         ]
        }
       ]
      },
      "s-lines": {
       "before": [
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
          }
         ]
        }
       ],
       "after": [
        {
         "t": "ul",
         "items": [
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
             "text": "**보이는 시작으로 맞춘다.** 시작선에 서는 것은 상자 가장자리가 아니라 보이는 첫 모양이다. 바탕 없는 단추(아이콘 도구 단추, 테두리 없는 토글)가 줄 맨 앞에 오면 `cherrie-flush-start`로 아이콘의 왼쪽 끝을 시작선에 세운다. 바탕·테두리 있는 단추는 테두리가 곧 시작이다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**끝선은 하나다.** 한 칸 안의 읽는 글·쪽 머리 설명·목록·표·격자·도구 줄·폼은 모두 칸 끝에서 멈춘다. 글이 `measure`에서 따로 끊기고 표·미리보기만 칸 끝까지 가면 한 쪽의 오른쪽 끝선이 들쭉날쭉하다(문서 사이트 1440px: 본문 칸 848 안에서 문단만 680에서 끊겨 168px 빔). 한 줄 길이는 글 묶음이 아니라 칸의 폭으로 정한다. 폭 선의 `data-span=\"text\"`는 랜딩 첫 화면의 제목 묶음처럼 그 덩어리만 좁게 세우는 예외 쪽에만 쓴다. 한 열 폼처럼 좁은 내용만 있는 쪽은 칸을 억지로 채우지 않고 쪽 전체를 가운데 한 열(`.cherrie-page[data-width=\"narrow\"]`, 폭 `measure`)로 두어 좌우 여백을 같게 한다. 상자 안에서 한쪽만 비는 배치는 어느 경우에도 두지 않는다. 표에서 남는 폭을 가질 열은 하나다: 숫자·날짜·상태(배지 하나)·꺾지 않는 칸은 내용 폭(`width: 1%`)이고, 글 열이 둘 이상이면 하나의 열 머리에 `cherrie-table__primary`를 단다. 본문 폭보다 넓은 쪽(`data-width=\"full\"`)에서는 남는 폭을 열마다 나눈다."
            }
           ]
          }
         ]
        }
       ]
      },
      "s-read": {
       "before": [],
       "after": [
        {
         "t": "ul",
         "items": [
          {
           "blocks": [
            {
             "t": "p",
             "text": "**옆 칸은 본문에 붙인다.** 목차·요약 칸은 본문 오른쪽 끝에서 `gap-aside`만큼 떨어진 자리에 둔다(`.cherrie-page[data-frame=\"read\"]`). 묶음은 시작선에 붙이고, 읽는 사이트는 `data-width=\"read\"`로 사이트 폭을 묶음 폭까지 줄인다."
            }
           ]
          }
         ]
        }
       ]
      },
      "s-align": {
       "before": [],
       "after": [
        {
         "t": "ul",
         "items": [
          {
           "blocks": [
            {
             "t": "p",
             "text": "**끝 맞추기:** 나란한 카드는 높이를 맞추고, 큰 숫자·링크 줄·발은 바닥에 붙인다(`cherrie-card__end`, `cherrie-card__foot`). 내용 길이가 달라도 숫자들이 한 수평선에 놓인다."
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
      "s-less": {
       "before": [
        {
         "t": "p",
         "text": "회색 화면이 깔끔하게 읽히는 것은 토큰보다 **화면에 그리는 요소의 개수**에서 온다. 정보가 많은 업무용 화면(상황판·관리 콘솔)은 아래를 기본으로 한다."
        }
       ],
       "after": [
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
             "text": "묶음은 간격(`gap-block`·`gap-section`, `compact` 12/24 · `regular` 16/32)과 절 제목으로 나눈다. 구분선은 화면 머리·사이드바처럼 영역이 바뀌는 곳에만 긋는다."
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
     },
     "titles": {
      "s-align": "줄 맞추기",
      "s-less": "업무 화면에서 덜 그리기"
     },
     "moved": {
      "l-rule-0": "s-frames",
      "l-rule-1": "s-lines",
      "l-rule-2": "s-less"
     },
     "dropped": 2
    },
    "accessibility": {
     "file": "docs/foundations/accessibility.md",
     "readme": [
      "접근성",
      "상태 표시(조작 요소)"
     ],
     "lead": [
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
        }
       ]
      }
     ],
     "slots": {
      "s-contrast": {
       "before": [
        {
         "t": "ul",
         "items": [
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
             "text": "입력 칸·선택 상자·보조 단추의 평소 테두리(`control-border`)는 3:1 이 되지 않는다. 사용자 결정에 따른 예외다(`docs/decisions.md` 「조작 요소 테두리를 3:1 로 두지 않는다」). 평소 경계는 WCAG 1.4.11 미충족이다. hover 선은 손가락·키보드 사용자에게 생기지 않으므로 이 예외를 대신 채우지 못한다. 포커스 윤곽(`focus-ring`)은 모든 바탕 위, 포커스 때 테두리(`accent`)는 칸이 놓이는 바탕 위 3:1 이상이다. `check_contrast.py`가 이 쌍을 검사한다. 값을 바꾸거나 테마를 더하면 같은 검사를 다시 돌린다."
            }
           ]
          }
         ]
        }
       ],
       "after": []
      },
      "s-focus": {
       "before": [
        {
         "t": "ul",
         "items": [
          {
           "blocks": [
            {
             "t": "p",
             "text": "키보드 포커스는 모든 요소가 같다: `focus-ring` 2px 실선, 오프셋 2px. `:focus-visible`에만 그리고, 지우지 않는다. 예외는 스크립트가 옮긴 포커스다. 오류 요약·결과 알림·절 제목처럼 `tabindex=\"-1\"`로 포커스만 받는 자리(Tab으로 닿지 않는 곳)에는 링을 그리지 않는다. 낭독기에 읽을 자리를 알리는 포커스라 링이 뜻을 더하지 않고, 빨강·초록 알림 테두리 밖에 파란 테가 한 겹 더 생긴다."
            }
           ]
          }
         ]
        }
       ],
       "after": [
        {
         "t": "ul",
         "items": [
          {
           "blocks": [
            {
             "t": "p",
             "text": "고대비 모드(`forced-colors: active`)를 지원한다. 선택·켜짐 상태는 시스템 색 `SelectedItem` 윤곽으로, 포커스는 `Highlight`로 보인다. 바탕색에만 기댄 상태 표시가 사라지지 않게 한다."
            }
           ]
          }
         ]
        }
       ]
      },
      "s-markup": {
       "before": [
        {
         "t": "ul",
         "items": [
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
             "text": "모든 입력 칸에는 보이는 `label`이 있다. 도움말과 오류는 `aria-describedby`로 칸에 잇는다. 화면 낭독기에만 읽힐 글자는 `cherrie-sr-only`로 단다."
            }
           ]
          }
         ]
        }
       ],
       "after": [
        {
         "t": "ul",
         "items": [
          {
           "blocks": [
            {
             "t": "p",
             "text": "손가락 화면(`pointer: coarse`)과 640px 미만 화면에서 기본 단추·입력 칸과 작은 컨트롤(`--sm` 단추·입력 칸·선택 상자, 분할 선택, 도구 줄·쪽 넘김 안 컨트롤)은 44px이다. 아이콘 단추와 `xs` 단추는 보이는 크기를 두고 누름 범위만 44×44px로 넓힌다. 남은 한계: 태그 지우기 단추(16px)와 슬라이더 손잡이(18px)는 이웃 요소와 겹쳐 누름 범위를 넓히지 않았다(각 부품 README)."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "**정보를 `title` 말풍선에만 두지 않는다.** 마우스를 올려야 보이는 OS 기본 말풍선은 휴대폰에서 볼 길이 없다. 필요한 정보는 화면에 보이는 글자로 쓰고, 필요 없으면 지운다. 줄인 글자는 줄이지 않거나 줄을 바꿔 전체를 보이고, 줄여야 하면 전체를 펼친 행·상세처럼 보이는 자리에 둔다. 상대 시각은 하루 안은 「3시간 전」, 그보다 오래면 날짜(「12월 3일」)다(`Timestamp`). 부품 스크립트도 `title`을 달지 않는다. 예외는 셋이다. `iframe`의 `title`은 접근성 이름이라 둔다(`Example`). `<abbr title>`은 줄임말의 정식 풀이라 둔다. SVG `<title>`은 낭독기가 읽는 그림 이름이라 둔다(`Diagram`)."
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
      "s-reduce": {
       "before": [
        {
         "t": "ul",
         "items": [
          {
           "blocks": [
            {
             "t": "p",
             "text": "움직임 줄이기(`prefers-reduced-motion: reduce`)에서는 투명도·색 변화만 남는다(「움직임」)."
            }
           ]
          }
         ]
        }
       ],
       "after": []
      },
      "s-states": {
       "before": [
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
          }
         ]
        }
       ],
       "after": [
        {
         "t": "ul",
         "items": [
          {
           "blocks": [
            {
             "t": "p",
             "text": "**상태 면은 놓인 면과 1.1:1 이상이다(두 테마 모두).** 고른 알약·눌린 토글·지금 항목·꺼진 칸·옆 띠처럼 면으로 상태를 보이는 자리는 바탕 대비가 1.1:1 이상이거나 1px 고리(`border`)를 둔다. 어두운 테마에서 `surface`와 `surface-sunken`은 1.07:1 이라 이 둘만으로 고름·꺼짐을 가를 수 없다."
            }
           ]
          }
         ]
        }
       ]
      },
      "s-feedback": {
       "before": [],
       "after": [
        {
         "t": "ul",
         "items": [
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
             "text": "**누름은 작게 줄어든다.** 단추(`cherrie-btn`)·토글 단추·분할 선택 칸·필터 칩은 `:active`에서 `scale: var(--cherrie-scale-medium)`(0.97)이다. 꺼진 단추와 `aria-busy=\"true\"` 단추는 줄지 않는다."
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
             "text": "오류는 `aria-invalid=\"true\"`로 걸고, 테두리 `danger`와 그 아래 `danger-text` 문장이 같이 간다."
            }
           ]
          },
          {
           "blocks": [
            {
             "t": "p",
             "text": "불러오는 중은 자리 모양을 아는 곳이면 `Skeleton`, 단추 안이면 `cherrie-spinner`다. 진행률을 모르면 숫자를 지어내지 않는다."
            }
           ]
          }
         ]
        }
       ]
      }
     },
     "titles": {
      "s-feedback": "조작 요소의 상태 표시",
      "s-markup": "마크업과 누름 범위"
     },
     "moved": {
      "a-rule-0": "s-markup",
      "a-rule-1": "s-feedback"
     },
     "dropped": 0
    }
   },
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
       "ActionBar",
       "AppShell",
       "BottomSheet",
       "Calendar",
       "Chart",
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
       "DateInput",
       "DateRangeInput",
       "DateTimeInput",
       "Dialog",
       "DoDont",
       "Drawer",
       "Example",
       "FilterBar",
       "FormLayout",
       "Grid",
       "Icon",
       "InlineConfirm",
       "Markdown",
       "Mermaid",
       "MetadataList",
       "MultiSelect",
       "NumberInput",
       "OtpInput",
       "Page",
       "Select",
       "Stack",
       "Stat",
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
       "TemplateGallery",
       "TemplateInbox",
       "TemplateListDetail",
       "TemplateSettings",
       "TemplateTable",
       "Text",
       "TimeInput",
       "Timestamp",
       "ToggleGroup",
       "Toolbar"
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
       "BottomSheet",
       "Calendar",
       "Chart",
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
       "DateInput",
       "DateRangeInput",
       "DateTimeInput",
       "Dialog",
       "DoDont",
       "Drawer",
       "Example",
       "FilterBar",
       "FormLayout",
       "Frame",
       "Grid",
       "Icon",
       "InlineConfirm",
       "Markdown",
       "Mermaid",
       "MetadataList",
       "MultiSelect",
       "NumberInput",
       "OtpInput",
       "Page",
       "Select",
       "Stack",
       "Stat",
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
       "TemplateGallery",
       "TemplateInbox",
       "TemplateListDetail",
       "TemplateSettings",
       "TemplateTable",
       "Text",
       "TimeInput",
       "Timestamp",
       "ToggleGroup",
       "Toolbar"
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
       "ActionBar",
       "AppShell",
       "BottomSheet",
       "ButtonGroup",
       "Calendar",
       "Chart",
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
       "DateInput",
       "DateRangeInput",
       "DateTimeInput",
       "Dialog",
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
       "Stat",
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
       "TemplateGallery",
       "TemplateInbox",
       "TemplateListDetail",
       "TemplatePricing",
       "TemplateSettings",
       "TemplateTable",
       "Text",
       "TimeInput",
       "Timestamp",
       "ToggleGroup",
       "Toolbar",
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
       "ActionBar",
       "AppShell",
       "BottomSheet",
       "Calendar",
       "Chart",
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
       "DateInput",
       "DateRangeInput",
       "DateTimeInput",
       "Dialog",
       "DoDont",
       "Drawer",
       "Example",
       "FilterBar",
       "FormLayout",
       "Grid",
       "Icon",
       "InlineConfirm",
       "List",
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
       "Stat",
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
       "TemplateGallery",
       "TemplateInbox",
       "TemplateListDetail",
       "TemplatePricing",
       "TemplateSettings",
       "TemplateTable",
       "Text",
       "TimeInput",
       "Timestamp",
       "ToggleGroup",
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
       "ActionBar",
       "AppShell",
       "BottomSheet",
       "Calendar",
       "Chart",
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
       "DateInput",
       "DateRangeInput",
       "DateTimeInput",
       "Dialog",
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
       "Stat",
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
       "TemplateGallery",
       "TemplateInbox",
       "TemplateListDetail",
       "TemplateProfile",
       "TemplateSettings",
       "TemplateTable",
       "Text",
       "TimeInput",
       "Timestamp",
       "ToggleGroup",
       "Toolbar"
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
       "ActionBar",
       "AppShell",
       "BottomSheet",
       "Calendar",
       "Chart",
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
       "DateInput",
       "DateRangeInput",
       "DateTimeInput",
       "Dialog",
       "DoDont",
       "Drawer",
       "Example",
       "FilterBar",
       "FormLayout",
       "Grid",
       "Icon",
       "InlineConfirm",
       "Markdown",
       "Mermaid",
       "MetadataList",
       "MultiSelect",
       "NumberInput",
       "OtpInput",
       "Page",
       "Popover",
       "Select",
       "Stack",
       "Stat",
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
       "TemplateGallery",
       "TemplateInbox",
       "TemplateListDetail",
       "TemplateSettings",
       "TemplateTable",
       "Text",
       "TimeInput",
       "Timestamp",
       "ToggleGroup",
       "Toolbar"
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
      "name": "github-logo",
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
       "ActionBar",
       "AppShell",
       "BottomSheet",
       "Button",
       "Calendar",
       "Chart",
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
       "DateInput",
       "DateRangeInput",
       "DateTimeInput",
       "Dialog",
       "DoDont",
       "Drawer",
       "EmptyState",
       "Example",
       "FilterBar",
       "FormLayout",
       "Grid",
       "Icon",
       "InlineConfirm",
       "Markdown",
       "Mermaid",
       "MetadataList",
       "MultiSelect",
       "NumberInput",
       "OtpInput",
       "Page",
       "Select",
       "Stack",
       "Stat",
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
       "TemplateGallery",
       "TemplateInbox",
       "TemplateListDetail",
       "TemplateSettings",
       "TemplateTable",
       "Text",
       "TimeInput",
       "Timestamp",
       "ToggleGroup",
       "Toolbar",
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
       "BottomSheet",
       "Button",
       "Calendar",
       "Chart",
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
       "DateInput",
       "DateRangeInput",
       "DateTimeInput",
       "Dialog",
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
       "Stat",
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
       "TemplateGallery",
       "TemplateInbox",
       "TemplateListDetail",
       "TemplateSettings",
       "TemplateTable",
       "Text",
       "TimeInput",
       "Timestamp",
       "ToggleGroup",
       "Toolbar"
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
       "ActionBar",
       "Alert",
       "AppShell",
       "BottomSheet",
       "Calendar",
       "Chart",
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
       "DateInput",
       "DateRangeInput",
       "DateTimeInput",
       "Dialog",
       "DoDont",
       "Drawer",
       "EmptyState",
       "Example",
       "FilterBar",
       "FormLayout",
       "Grid",
       "Icon",
       "InlineConfirm",
       "Markdown",
       "Mermaid",
       "MetadataList",
       "MultiSelect",
       "NumberInput",
       "OtpInput",
       "Page",
       "Select",
       "Stack",
       "Stat",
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
       "TemplateGallery",
       "TemplateInbox",
       "TemplateListDetail",
       "TemplateSettings",
       "TemplateTable",
       "Text",
       "TextField",
       "TimeInput",
       "Timestamp",
       "Toast",
       "ToggleGroup",
       "Toolbar"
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
       "ActionBar",
       "AppShell",
       "Banner",
       "BottomSheet",
       "Calendar",
       "Chart",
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
       "DateInput",
       "DateRangeInput",
       "DateTimeInput",
       "Dialog",
       "DoDont",
       "Drawer",
       "Example",
       "FileUpload",
       "FilterBar",
       "FormLayout",
       "Grid",
       "Icon",
       "InlineConfirm",
       "Markdown",
       "Mermaid",
       "MetadataList",
       "MobileNav",
       "MultiSelect",
       "NumberInput",
       "OtpInput",
       "Page",
       "Select",
       "Stack",
       "Stat",
       "TableOfContents",
       "Tag",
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
       "TemplateGallery",
       "TemplateInbox",
       "TemplateListDetail",
       "TemplatePricing",
       "TemplateProfile",
       "TemplateSettings",
       "TemplateTable",
       "Text",
       "TimeInput",
       "Timestamp",
       "Toast",
       "ToggleGroup",
       "Toolbar",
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
   "focusCss": "/* 포커스 — 모든 조작 요소가 같은 윤곽선을 쓴다 */\n.cherrie-focusable:focus-visible,\n.cherrie-btn:focus-visible,\n.cherrie-input:focus-visible,\n.cherrie-select:focus-visible,\n.cherrie-check input:focus-visible + .cherrie-check__box,\n.cherrie-radio input:focus-visible + .cherrie-radio__dot,\n.cherrie-switch input:focus-visible + .cherrie-switch__track,\n.cherrie-tabs__tab:focus-visible,\n.cherrie-card--interactive:focus-visible,\n.cherrie-table__row--interactive:focus-visible,\n.cherrie-tag__remove:focus-visible,\n.cherrie-dialog__close:focus-visible,\n.cherrie-toast__close:focus-visible {\n  outline: 2px solid var(--cherrie-focus-ring);\n  outline-offset: 2px;\n}",
   "reducedMotionCss": "/* 움직임 줄이기 — 미끄러짐·확대·흐림은 없애고 투명도·색 전환만 짧게 남긴다.\n   움직임 토큰(거리·배율·흐림)을 .cherrie-root 에서 덮어, 토큰으로 움직이는 부품은 따로 손대지 않아도 제자리에서 나타나고 사라진다.\n   토큰은 :root 에 층 밖으로 선언되어 있어 :root 에서는 덮지 못한다. 그래서 cherrie-root 를 단 요소(보통 body)에서 덮는다 */\n@media (prefers-reduced-motion: reduce) {\n  .cherrie-root {\n    --cherrie-distance-micro: 0px; --cherrie-distance-small: 0px; --cherrie-distance-base: 0px; --cherrie-distance-medium: 0px; --cherrie-distance-large: 0px;\n    --cherrie-scale-large: 1; --cherrie-scale-medium: 1; --cherrie-scale-small: 1; --cherrie-scale-tiny: 1;\n    --cherrie-blur-small: 0px; --cherrie-blur-medium: 0px; --cherrie-blur-large: 0px;\n  }\n  /* 전환은 duration-quick(150ms) 하나로 맞춘다. 움직임이 빠진 뒤라 남는 것은 투명도·색 변화다 */\n  .cherrie-root *, .cherrie-root *::before, .cherrie-root *::after { transition-duration: var(--cherrie-duration-quick) !important; transition-delay: 0s !important; }\n  /* 키프레임 움직임은 바로 끝낸다. 불러오는 중 표시(cherrie-spinner)는 멈추면 「멈춘 화면」으로 읽혀 계속 돈다 */\n  .cherrie-root :not(.cherrie-spinner), .cherrie-root ::before, .cherrie-root ::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; }\n  .cherrie-skeleton::after { display: none; }\n  /* 토큰을 쓰지 않고 자리를 옮기는 전환: 미끄러지지 않고 바로 옮긴다 */\n  .cherrie-switch__track::after { transition-property: background-color; }\n  .cherrie-segmented[data-ready] > .cherrie-segmented__thumb { transition: none; }\n  .cherrie-slider__input:active::-webkit-slider-thumb { transform: none; }\n  .cherrie-slider__input:active::-moz-range-thumb { transform: none; }\n  /* 눌림 줄어듦도 없앤다. 토큰이 1이 되어 이미 줄지 않지만, 제품 CSS 가 배율을 숫자로 덮어도 줄지 않게 !important 로 둔다 */\n  .cherrie-btn:active, .cherrie-toggle-button:active, .cherrie-segmented__item:active, .cherrie-tag--filter:active { scale: 1 !important; }\n}",
   "layout": {
    "Container": {
     "summary": "본문 폭을 제한하고 가운데에 놓는 상자다. 좌우 여백은 「쪽 여백(`--cherrie-page-gutter`)」과 「본문 최대 폭(`content-max`, 1200px)을 넘는 만큼의 절반」 중 큰 값이다. 그래서 안쪽 폭은 넓은 화면에서 1200px이고, 좁은 화면에서는 쪽 여백만 남는다.",
     "markup": [
      {
       "t": "code",
       "lang": "html",
       "text": "<main class=\"cherrie-container\">…</main>\n<article class=\"cherrie-container cherrie-container--prose\">…</article>\n<div class=\"cherrie-container cherrie-container--fluid\">…</div>"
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
           "text": "`cherrie-container--prose`: 본문 최대 폭이 `measure`(680px)다. 좌우 여백은 같은 식으로 더한다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "`cherrie-container--fluid`: 폭 제한이 없고 좌우 여백만 준다."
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
           "text": "`cherrie-container--prose`는 본문 최대 폭을 읽는 폭(`measure`)으로, `cherrie-container--fluid`는 100%로 바꾼다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "이 여백을 `--cherrie-page-gutter`로 내려 준다. 640px 미만에서 안의 표·카드 목록·한 면 요약 묶음·테두리 알림은 이 값만큼 음수 여백을 써서 화면 끝까지 붙는다(각 부품 README의 「좁은 폭」)."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "앱 틀 본문(`cherrie-app-shell__main`) 안에 둔 `cherrie-container`는 좌우 여백이 0이고 본문의 `--cherrie-page-gutter`를 그대로 물려받는다. 본문이 이미 쪽 여백을 준다. 안쪽 상자가 여백을 한 번 더 얹으면 글은 32에서 시작하는데 끝까지 붙는 목록은 16까지만 나가 화면 끝에도 글 시작선에도 닿지 않는다. `cherrie-container--prose`는 이때 글 폭 `measure`에서 멈춘다."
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
       "text": "<div class=\"cherrie-grid cherrie-grid--3 cherrie-grid--gap-24\">…</div>\n\n<div class=\"cherrie-grid cherrie-grid--12\">\n  <div class=\"cherrie-grid__span-8\">…</div>\n  <div class=\"cherrie-grid__span-4\">…</div>\n</div>\n\n<div class=\"cherrie-grid cherrie-grid--auto\" style=\"--_min: 200px\">…</div>\n\n<div class=\"cherrie-grid cherrie-grid--12 cherrie-grid--gap-section cherrie-grid--top cherrie-grid--align-heads\">\n  <section class=\"cherrie-grid__span-7 cherrie-section\"><div class=\"cherrie-section__header\">…</div><div class=\"cherrie-table-wrap\">…</div></section>\n  <section class=\"cherrie-grid__span-5 cherrie-section\"><div class=\"cherrie-section__header\">…</div><ul class=\"cherrie-list cherrie-list--card\">…</ul></section>\n</div>"
      },
      {
       "t": "ul",
       "items": [
        {
         "blocks": [
          {
           "t": "p",
           "text": "고정 열: `cherrie-grid--2|3|4|6|12`. 768px 미만에서는 전부 한 열이다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "자동 열: `cherrie-grid--auto`. 칸의 최소 너비는 `--_min`(기본 240px)이고, 남는 폭은 칸이 나눠 가진다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "칸 걸치기: `cherrie-grid__span-2|3|4|5|6|7|8|9|10|12`, 한 줄을 다 쓰는 `cherrie-grid__full`. 12칸을 나누는 짝(2+10, 3+9, 4+8, 5+7, 6+6)이 모두 있다. 한 열로 접히면 풀린다. 없는 이름(예: `span-11`)은 오류 없이 한 칸짜리가 되니 이 목록에서만 고른다."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "간격: 없으면 절 안 덩어리 사이(`gap-block`, `regular` 16 · `compact` 12 · `spacious` 24)다. 큰 열 사이는 `cherrie-grid--gap-section`(`regular` 32)이다. 숫자 변형 `cherrie-grid--gap-8|12|16|24|32`는 밀도가 바뀌어도 그대로다. 맞춤은 `cherrie-grid--top`."
          }
         ]
        },
        {
         "blocks": [
          {
           "t": "p",
           "text": "나란한 절의 본문 윗선: `cherrie-grid--align-heads`. 같은 줄에 놓인 절(`cherrie-section`, 자식은 머리와 본문 둘)이 머리 행과 본문 행을 함께 쓴다(subgrid). 한쪽 머리에만 단추나 두 줄 설명이 있어도 두 절의 목록·표 상자가 같은 높이에서 시작한다. 본문 상자는 제 내용 높이에서 끝난다(본문 행 높이는 긴 쪽이 정하지만 짧은 쪽 상자가 그만큼 늘어나지 않는다). 절을 칸 걸치기 클래스와 함께 격자 바로 아래에 둔다(감싸는 `div`를 두지 않는다). 768px 미만에서 한 열로 접히면 걸리지 않는다."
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
      "text": "`data-frame`은 본문 배치만 뜻한다. 값은 셋이고, 없으면 `content`다. 선택자는 언제나 `.cherrie-page[data-frame=\"…\"]`처럼 클래스와 함께 쓴다(`DateRangeInput`의 `data-layout`과 섞이지 않게 이름도 다르다)."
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
        "화면 폭 띠(`cherrie-band`)를 쌓는다. 쪽 틀은 여백과 간격을 두지 않는다",
        "랜딩"
       ]
      ]
     },
     {
      "t": "p",
      "text": "겉 틀은 `data-frame`이 아니라 어떤 부품을 쓰느냐로 정한다. `AppShell`(사이드 240 + 위 막대 56), `TopNav --full` + `cherrie-page-shell`(왼쪽 탐색 240), `TopNav` 셋이다. 그래서 「앱 틀 안의 읽는 쪽」도 적을 수 있다."
     },
     {
      "t": "ul",
      "items": [
       {
        "blocks": [
         {
          "t": "p",
          "text": "**여백.** `cherrie-page`는 위 `page-pad-top`, 아래 `page-pad-bottom`, 좌우 `max(page-gutter, (100% − content-max) ÷ 2)`를 준다. 좌우 식은 `Container`·`TopNav` 안쪽·`AppShell` 본문과 같다. 1440px `TopNav` 사이트에서 상표와 쪽 제목이 x=120에서 만난다."
         }
        ]
       },
       {
        "blocks": [
         {
          "t": "p",
          "text": "**앱 틀 안.** `.cherrie-app-shell__main > .cherrie-page`는 여백이 0이다. 앱 틀 본문이 같은 식으로 여백을 이미 준다. 쪽 틀은 배치(`gap-section`, `read` 격자)만 준다."
         }
        ]
       },
       {
        "blocks": [
         {
          "t": "p",
          "text": "**큰 덩어리 사이.** 쪽 머리 ↔ 첫 덩어리, 절 ↔ 절은 `gap-section`이다. 쪽 머리는 아래 여백을 갖지 않는다. `cherrie-page__body`도 자식 사이를 `gap-section`으로 둔다."
         }
        ]
       },
       {
        "blocks": [
         {
          "t": "p",
          "text": "**폭.** `.cherrie-page[data-width=\"full\"]`은 그 쪽만 본문 폭을 `content-max` + 옆 칸 둘(1200 + 240 × 2 = 1680)까지 넓힌다. 열이 7개 이상인 업무 목록 쪽에 단다. 상한이 없으면 2560 화면에서 표가 2,300px로 늘고 남는 폭을 갖는 열 하나에 1,500px이 빈다. 상한보다 넓은 화면에서는 좌우 여백이 같게 가운데에 선다. 겉 틀의 막대도 함께 넓어진다. 앱 틀 안에서는 본문과 상단 막대의 좌우 여백이 모두 `page-gutter` 하나가 되고, `TopNav` 사이트에서는 쪽 틀과 같은 부모 아래의 `TopNav` 안쪽 여백이 `page-gutter`가 된다. 그래서 1920px에서도 막대 제목·상표와 쪽 제목이 같은 x에서 시작한다. 사이트 전체가 읽는 사이트면 `<html data-width=\"read\">`를 단다(`content-max`가 `read-max`가 된다)."
         }
        ]
       },
       {
        "blocks": [
         {
          "t": "p",
          "text": "**채우는 읽는 쪽.** `.cherrie-page[data-frame=\"read\"][data-width=\"fill\"]`은 본문 칸이 `measure`에서 멈추지 않고 남는 폭을 받는다. 옆 칸이 있으면 쪽 안쪽 폭 상한이 `content-max` + `gap-aside` + 옆 칸(1200 + 48 + 240 = 1488)이라, 넓은 화면에서 본문 칸 자체가 `content-max`(1200)까지 넓어지고 목차는 그 오른쪽에 선다. 2560px 문서 사이트에서 본문 656~1856, 목차 1904~2144다(전에는 본문이 912에서 멈췄다). 목차는 쪽 안쪽 폭 오른쪽 끝에 붙어 넓은 화면에서도 좌우 여백이 같다. 앱 틀 안에서는 앱 틀 본문 폭(`--_content`)을 같은 상한으로 넓히고, TopNav 사이트에서는 같은 부모 아래 막대(`cherrie-top-nav__inner`)도 같은 상한을 써서 상표와 쪽 제목이 한 세로선에서 시작한다(1920px에서 둘 다 216). 표·코드·견본이 많은 문서 사이트(system)에 단다. 문단(`cherrie-text--prose`·쪽 머리 설명·`cherrie-prose`)도 본문 칸 끝까지 간다(아래 「글 폭」). 2560px에서 본문 칸 1200은 16px 한글 한 줄 약 85~90자다. 읽기에 긴 편이지만 칸을 줄이면 미리보기·표도 함께 줄어 2026-12-08 이전(본문 912)으로 돌아가므로 두었다."
         }
        ]
       },
       {
        "blocks": [
         {
          "t": "p",
          "text": "**옆 칸 자리 잡아 두기.** `.cherrie-page[data-aside=\"reserve\"]`는 옆 칸(목차)이 있든 없든 채우는 읽는 쪽의 옆 칸이 있을 때와 같은 여백(상한 1488)과 칸 나눔(본문 `1fr` + `gap-aside` + 옆 칸 240)을 쓴다. 옆 칸이 없으면 그 칸은 빈다. `data-frame`이 `content`든 `read`든 단다. 쪽마다 목차 유무가 달라도 본문 시작선과 폭이 같아야 하는 문서 사이트(system)의 모든 문서 쪽에 단다. 왼쪽 탐색이 있는 1440px 화면에서 본문 칸은 목차 쪽·목록 쪽 모두 272~1120(848), 2560px에서 656~1856(1200)이다. 쪽 안쪽 968px 미만에서는 빈 칸을 두지 않고 한 열이 된다(채우는 읽는 쪽과 같은 경계). 목록 쪽 격자가 1440px에서 288px 좁아지는 손해가 있다(템플릿 카드가 한 줄에 세 장 → 두 장). 쪽 안쪽 폭이 968을 막 넘는 화면(왼쪽 탐색이 있으면 1208~1295px)에서는 빈 칸이 생기면서 본문 칸이 더 좁은 1200px 화면보다 좁다(1280px 688, 1200px 896). 목차 쪽도 전부터 같으며 쪽끼리 폭은 같다. 앱 틀 안과 `TopNav` 사이트의 막대 정렬은 채우는 읽는 쪽과 같은 짝 규칙을 따른다. `data-width=\"full\"`·`narrow`와 함께 달지 않는다."
         }
        ]
       },
       {
        "blocks": [
         {
          "t": "p",
          "text": "**밀도.** 쪽 여백(`page-pad-*`·`page-gutter`)은 `<html>`과 `.cherrie-page`의 `data-density`만 따른다. 쪽 안의 상자에 단 `data-density`(섬)는 쪽 여백을 바꾸지 않는다."
         }
        ]
       },
       {
        "blocks": [
         {
          "t": "p",
          "text": "**폼 폭.** `FormLayout`은 쪽 틀 안이든 밖이든 놓인 칸의 폭을 그대로 쓴다. 글 끝선(`measure`)에서 왼쪽에 붙어 멈추면 넓은 화면에서 폼 오른쪽만 빈다(아래 「한쪽 빈 상자」). 칸 하나하나의 폭은 필드가 정한다(`cherrie-field--short` 120 · `cherrie-field--medium` 240). 폼을 좁게 두려면 읽는 쪽(`read`)의 옆 칸에 도움말·요약을 두거나, 쪽 전체를 가운데 한 열(`data-width=\"narrow\"`)로 둔다."
         }
        ]
       },
       {
        "blocks": [
         {
          "t": "p",
          "text": "**가운데 한 열.** `.cherrie-page[data-width=\"narrow\"]`는 쪽 머리와 본문을 글 폭(`measure` 680) 한 열에 담고 쪽 안쪽 폭 가운데에 둔다. 한 열 폼·가입 흐름처럼 좁은 내용만 있는 쪽에 단다(커뮤니티 글쓰기, 랜딩 가입, `TemplateForm`). 칸을 억지로 채우지 않고 좌우 여백을 같게 해 1200·1440·2560px에서 균형이 같다. 쪽 제목은 상단 막대 상표와 다른 x에서 시작한다. 옆 칸이 있는 읽는 쪽에는 달지 않는다. 쪽 폭이 `measure`보다 좁으면 한 열이 쪽 폭을 다 쓴다."
         }
        ]
       },
       {
        "blocks": [
         {
          "t": "p",
          "text": "**가로 flex 안.** 쪽 틀은 `inline-size` 컨테이너라 안 내용으로 폭을 정하지 못한다. 그래서 `flex: 1 1 auto`로 남는 폭을 받는다. 제품이 짠 가로 flex 줄(사이드바 + 쪽)에 `cherrie-page`를 놓아도 0 폭이 되지 않는다. 세로 flex 줄 안에서는 쪽 틀이 남는 높이를 받는다."
         }
        ]
       },
       {
        "blocks": [
         {
          "t": "p",
          "text": "**바닥글.** 쪽 틀(`cherrie-page`·`cherrie-page-shell`)을 `body`에 바로 둔 사이트는 `body`가 화면 높이(`min-height: 100dvh`)의 세로 flex 줄이 된다(`page.css`의 `body.cherrie-root:has(> .cherrie-page, > .cherrie-page-shell)`). 쪽 틀이 남는 높이를 받아, 빈 상태·오류처럼 내용이 짧은 쪽에서도 바닥글이 화면 아래에 붙는다. 제품 CSS가 `body`를 다시 세로 flex로 짤 필요가 없다."
         }
        ]
       },
       {
        "blocks": [
         {
          "t": "p",
          "text": "**상태 화면.** 빈 상태·오류 화면도 쪽 머리(쪽 제목·설명·주 동작)는 정상 화면과 같게 두고, 목록·본문 자리에만 `EmptyState`를 넣는다(`patterns.md` 「빈·불러오는 중·오류 세 상태 고르기」). 쪽 제목을 「아직 글이 없습니다」 같은 상태 문장으로 바꾸거나 쪽 머리를 지우지 않는다."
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
      "text": "`AppShell` 두 칸은 `cherrie-page-shell`의 문서 사이트(system)와 같은 자리로, `data-width=\"fill\"`을 단 읽는 쪽이다. `fill`이 없으면 1440px `AppShell`에서 본문 272~952(680), 옆 칸 1000~1240이고 옆 칸 오른쪽 168px이 빈다. 쪽 안쪽 폭이 읽는 묶음(본문 680 + `gap-aside` 48 + 옆 칸 240 = 968)보다 넓은 곳(`AppShell`, `cherrie-page-shell`)에서는 `fill`을 단다. `TopNav` 사이트는 `<html data-width=\"read\">`로 쪽 안쪽 폭을 묶음 폭에 맞춘다."
     },
     {
      "t": "p",
      "text": "옆 칸이 없는 읽는 쪽은 빈 옆 칸 자리를 남기지 않는다. 본문 칸이 쪽 안쪽 폭을 다 받고, 문단·카드·폼·단계 표시가 모두 쪽 끝선까지 간다."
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
          "text": "채우는 읽는 쪽(`fill`)은 경계가 968px(본문 `measure` 680 + 48 + 240)이다. 본문 칸에 미리보기·표·예시 틀이 놓이므로 본문 칸이 글 폭보다 좁아지기 전에 목차를 접는다. 1200px 화면의 `AppShell`·`cherrie-page-shell`은 안쪽 896이라 목차가 접히고 본문이 896이다. 전에는 목차가 옆에 남고 본문이 608이어서, 화면 견본이 600px 미만 규칙으로 쌓여 보였다."
         }
        ]
       },
       {
        "blocks": [
         {
          "t": "p",
          "text": "본문 요소는 옆 칸에 들어가지 않는다. 예시 틀 「넓게」(`cherrie-example[data-width=\"full\"]`)를 고르면 그동안 옆 칸을 좁은 폭처럼 접어 쪽 머리 아래 한 줄로 올린다. 칸 나눔은 그대로라 본문 칸 폭이 바뀌지 않고, 고른 예시만 비워진 옆 칸 자리까지 편다(`Example`). 본문 칸을 넓히면 자동 열 격자의 열 수가 늘어 다른 예시가 좁아진다. 쪽 틀은 옆 칸이 옆에 설 때(쪽 안쪽 896px 이상, `fill`은 968px 이상) 본문 자식에 `--_full-extra`(gap-aside + 옆 칸)와 `--_full-ok: 1`을 준다. 전에는 넓은 예시가 목차 칸까지 펴졌고, 붙어 따라오는 목차가 스크롤하면 그 위에 겹쳤다."
         }
        ]
       },
       {
        "blocks": [
         {
          "t": "p",
          "text": "896px(`fill`은 968px)보다 좁으면 옆 칸이 쪽 머리 바로 아래, 본문 위로 온다. 옆 칸 안의 `TableOfContents`는 접힌 한 줄이 된다. 목차가 아닌 옆 칸(글쓴이 소개·태그·관련 글)은 `cherrie-page__aside--end`를 달아 본문 뒤로 보낸다. 다 읽은 뒤 이어 갈 곳이라 본문 앞에 두면 글이 화면 아래로 밀린다. 접힘은 `cherrie-page` 컨테이너 쿼리(와 「넓게」 예시)가 정하고, 목차 스크립트는 쪽 틀이나 옆 칸의 폭이 바뀔 때 그 결과(옆 칸의 `--_folded`)를 읽는다."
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
          "text": "본문은 `cherrie-page__body` 하나에 담는다. 절을 쪽 틀에 바로 넣으면 첫 절이 본문 줄이 되어, 목차가 길 때 첫 절과 둘째 절 사이가 벌어진다. 앱 틀 안에서는 목차가 본문 위 여백(`page-pad-top`) 높이에 멈추고, 목차의 스크롤 상자는 앱 틀 본문이다."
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
          "text": "끝선은 하나다. 글·표·코드 상자·그림이 모두 본문 오른쪽 끝에서 멈춘다. 옆 칸으로 튀어나오는 덩어리는 없다. `fill` 쪽도 같다(아래 「글 폭」)."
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
          "text": "`cherrie-band`는 화면 폭 전체를 쓰는 가로 구역이다. 안쪽 위아래 여백은 `band-pad`(`compact` 48 · `regular` 64 · `spacious` 96, 768px 미만 32·48·64)다. 좌우는 쪽 틀과 같은 식이라 띠 안의 내용이 `content-max` 안에 놓인다."
         }
        ]
       },
       {
        "blocks": [
         {
          "t": "p",
          "text": "띠 제목 묶음은 `cherrie-page-header`를 쓴다. 제목이 `heading-page`(`spacious` 36)라 띠 소개 문단(`copy-lead`, `spacious` 17)과 2배 넘게 차이 난다. 띠 제목 묶음 ↔ 띠 내용은 `gap-section`이다."
         }
        ]
       },
       {
        "blocks": [
         {
          "t": "p",
          "text": "**바탕이 같은 띠가 이어지면 둘째 띠의 위 여백을 접는다.** 내용 사이가 `band-pad` 한 번이다. 바탕이 바뀌는 띠(`cherrie-band--subtle`, 바탕 `bg-subtle`)에서만 위아래 여백을 모두 둔다."
         }
        ]
       },
       {
        "blocks": [
         {
          "t": "p",
          "text": "바탕이 바뀌는 띠(`cherrie-band--subtle`)는 위아래 선(`border`)을 긋는다. 밝음에서 `bg`와 `bg-subtle`의 차이가 옅어서다. 이어진 회색 띠 사이에는 선을 한 번만 긋는다."
         }
        ]
       },
       {
        "blocks": [
         {
          "t": "p",
          "text": "`cherrie-band--plain-narrow`를 `cherrie-band--subtle`에 함께 달면 640px 미만에서 띠 바탕이 `bg`, 선이 `border-subtle`이 된다. 띠 안의 움푹한 판(`surface-sunken`)이 좁은 폭에서 화면 끝까지 붙는 띠에 단다. 달지 않으면 회색 띠 위에 회색 판이 두 겹으로 겹친다."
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
     "name": "Cherrie 디자인 시스템",
     "field": "디자인 시스템",
     "density": "regular",
     "pages": [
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
       "aside": true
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
       "aside": true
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
       "aside": true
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
       "aside": true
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
       "aside": true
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
       "aside": true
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
       "aside": true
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
       "aside": true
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
       "aside": true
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
       "aside": true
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
       "aside": true
      },
      {
       "file": "headless.html",
       "title": "헤드리스 층",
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
       "title": "개요",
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
       "file": "patterns.html",
       "title": "패턴",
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
       "aside": true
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
       "file": "tailwind.html",
       "title": "Tailwind",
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
    },
    {
     "folder": "cloud",
     "name": "띄움",
     "field": "개발자용 클라우드 서비스 소개",
     "density": "spacious",
     "pages": [
      {
       "file": "index.html",
       "title": "띄움",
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
       "file": "pricing.html",
       "title": "요금제",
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
       "file": "service.html",
       "title": "배포",
       "density": "spacious",
       "width": "",
       "frame": "bands",
       "full": false,
       "fill": false,
       "narrow": false,
       "shell": "TopNav",
       "aside": false
      }
     ]
    }
   ],
   "checks": {
    "spacing": [
     {
      "name": "밀도 속성",
      "text": "사이트의 `<html>`에 `data-density`가 없거나 값이 `compact`·`regular`·`spacious` 밖이다"
     },
     {
      "name": "원시 간격",
      "text": "`gap`·`padding`·`margin`에 px 숫자가 있다. 0, ±1px(선 겹침), 44·48·56px(누를 영역)는 뺀다"
     },
     {
      "name": "역할 건너뛰기",
      "text": "`gap`·`padding`·`margin`이 `--cherrie-space-16` 이상을 직접 읽는다. 줄에 `/* spacing: 이유 */`가 있으면 뺀다"
     },
     {
      "name": "숫자 변형",
      "text": "마크업이 `cherrie-stack--16` 이상, `cherrie-grid--gap-16` 이상을 쓴다. `cherrie-cluster`의 숫자 변형은 뺀다 — 글자 단추·글자 링크 줄은 밀도와 관계없이 16이라 `cherrie-cluster--16`을 쓴다"
     },
     {
      "name": "역할 토큰 덮기",
      "text": "CSS·`style` 속성·`setProperty`가 밀도 역할(`tokens.json`의 `density.roles`)과 `measure`·`content-max`를 다시 선언한다"
     },
     {
      "name": "작은 변형",
      "text": "`compact` 사이트의 마크업에 `cherrie-btn--sm`·`cherrie-table--compact`·`cherrie-card--compact`가 있다"
     },
     {
      "name": "옛 쪽 여백",
      "text": "쪽 틀(`cherrie-page`) 이전의 이름 `--cherrie-page-bottom`을 선언한다. 쪽 틀로 옮긴 뒤 지울 선언이다"
     }
    ]
   },
   "examples": {
    "Table/밀도 세 단계": {
     "component": "Table",
     "name": "밀도 세 단계",
     "title": "밀도 세 단계",
     "note": "한 줄 행은 글자·행 안 단추·배지·아바타·선택 칸·작은 아이콘 단추(cherrie-btn--sm)가 든 행 모두 row-h(33 · 45 · 55px)다. 보조 줄이 있는 행은 pad-row-block 여백으로 49 · 61 · 71px다. 줄이 감기는 설명 칸도 pad-row-block 여백을 지켜 글자가 행 선에 닿지 않는다. 첫 칸·끝 칸 여백은 pad-box-inline 이다",
     "source": "<div class=\"cherrie-stack cherrie-stack--32\">\n  <section data-density=\"compact\" aria-label=\"표 compact\" class=\"cherrie-stack cherrie-stack--8\">\n    <div class=\"cherrie-table-wrap\">\n      <table class=\"cherrie-table\">\n        <caption class=\"cherrie-sr-only\">팀원 (compact)</caption>\n        <thead>\n          <tr>\n            <th scope=\"col\" class=\"cherrie-table__primary\">이름</th>\n            <th scope=\"col\">역할</th>\n            <th scope=\"col\">상태</th>\n            <th scope=\"col\" class=\"cherrie-table__num\">프로젝트</th>\n            <th scope=\"col\" class=\"cherrie-table__actions\"><span class=\"cherrie-sr-only\">동작</span></th>\n          </tr>\n        </thead>\n        <tbody>\n          <tr>\n            <td class=\"cherrie-table__primary\">김하늘</td>\n            <td class=\"cherrie-table__nowrap\">편집자</td>\n            <td><span class=\"cherrie-badge cherrie-badge--success\"><span class=\"cherrie-badge__dot\"></span>활성</span></td>\n            <td class=\"cherrie-table__num\">12</td>\n            <td class=\"cherrie-table__actions\"></td>\n          </tr>\n          <tr>\n            <td class=\"cherrie-table__primary\">박서준</td>\n            <td class=\"cherrie-table__nowrap\">편집자</td>\n            <td><span class=\"cherrie-badge\"><span class=\"cherrie-badge__dot\"></span>초대 만료</span></td>\n            <td class=\"cherrie-table__num\">3</td>\n            <td class=\"cherrie-table__actions\">\n              <button type=\"button\" class=\"cherrie-btn cherrie-btn--secondary\">초대 다시 보내기</button>\n            </td>\n          </tr>\n          <tr>\n            <td class=\"cherrie-table__primary\">이도윤</td>\n            <td class=\"cherrie-table__nowrap\">관리자</td>\n            <td><span class=\"cherrie-badge cherrie-badge--warning\"><span class=\"cherrie-badge__dot\"></span>초대 대기</span></td>\n            <td class=\"cherrie-table__num\">7</td>\n            <td class=\"cherrie-table__actions\"></td>\n          </tr>\n          <tr>\n            <td><span class=\"cherrie-table__primary\">정민호</span><span class=\"cherrie-table__sub\">minho.jung@example.com</span></td>\n            <td class=\"cherrie-table__nowrap\">보기 전용</td>\n            <td><span class=\"cherrie-badge cherrie-badge--success\"><span class=\"cherrie-badge__dot\"></span>활성</span></td>\n            <td class=\"cherrie-table__num\">0</td>\n            <td class=\"cherrie-table__actions\"></td>\n          </tr>\n          <tr>\n            <td class=\"cherrie-table__primary\">최유진</td>\n            <td class=\"cherrie-table__nowrap\">편집자</td>\n            <td><span class=\"cherrie-badge cherrie-badge--success\"><span class=\"cherrie-badge__dot\"></span>활성</span></td>\n            <td class=\"cherrie-table__num\">5</td>\n            <td class=\"cherrie-table__actions\"></td>\n          </tr>\n        </tbody>\n      </table>\n    </div>\n    <div class=\"cherrie-table-wrap\">\n      <table class=\"cherrie-table\">\n        <caption class=\"cherrie-sr-only\">선택 칸과 행 동작 (compact)</caption>\n        <thead>\n          <tr>\n            <th scope=\"col\" class=\"cherrie-table__select\"><span class=\"cherrie-sr-only\">선택</span></th>\n            <th scope=\"col\"><span class=\"cherrie-sr-only\">사진</span></th>\n            <th scope=\"col\" class=\"cherrie-table__primary\">이름</th>\n            <th scope=\"col\">역할</th>\n            <th scope=\"col\" class=\"cherrie-table__actions\"><span class=\"cherrie-sr-only\">동작</span></th>\n          </tr>\n        </thead>\n        <tbody>\n          <tr>\n            <td class=\"cherrie-table__select\">\n              <label class=\"cherrie-check\">\n                <input type=\"checkbox\" aria-label=\"김하늘 선택 (compact)\">\n                <span class=\"cherrie-check__box\">\n                  <svg class=\"cherrie-check__tick\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polyline points=\"20 6 9 17 4 12\"/></svg>\n                  <svg class=\"cherrie-check__dash\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><line x1=\"5\" y1=\"12\" x2=\"19\" y2=\"12\"/></svg>\n                </span>\n              </label>\n            </td>\n            <td><span class=\"cherrie-avatar cherrie-avatar--sm\" aria-hidden=\"true\">김</span></td>\n            <td class=\"cherrie-table__primary\">김하늘</td>\n            <td class=\"cherrie-table__nowrap\">편집자</td>\n            <td class=\"cherrie-table__actions\">\n              <button type=\"button\" class=\"cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm\" aria-label=\"김하늘 더보기 (compact)\"><i class=\"cherrie-icon\" data-icon=\"dots-three-vertical\"></i></button>\n            </td>\n          </tr>\n          <tr>\n            <td class=\"cherrie-table__select\">\n              <label class=\"cherrie-check\">\n                <input type=\"checkbox\" aria-label=\"박서준 선택 (compact)\">\n                <span class=\"cherrie-check__box\">\n                  <svg class=\"cherrie-check__tick\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polyline points=\"20 6 9 17 4 12\"/></svg>\n                  <svg class=\"cherrie-check__dash\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><line x1=\"5\" y1=\"12\" x2=\"19\" y2=\"12\"/></svg>\n                </span>\n              </label>\n            </td>\n            <td><span class=\"cherrie-avatar cherrie-avatar--sm\" aria-hidden=\"true\">박</span></td>\n            <td class=\"cherrie-table__primary\">박서준</td>\n            <td class=\"cherrie-table__nowrap\">편집자</td>\n            <td class=\"cherrie-table__actions\">\n              <button type=\"button\" class=\"cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm\" aria-label=\"박서준 더보기 (compact)\"><i class=\"cherrie-icon\" data-icon=\"dots-three-vertical\"></i></button>\n            </td>\n          </tr>\n        </tbody>\n      </table>\n    </div>\n    <div class=\"cherrie-table-wrap cherrie-table-wrap--stack\">\n      <table class=\"cherrie-table cherrie-table--stack\">\n        <caption class=\"cherrie-sr-only\">표 변형 (compact)</caption>\n        <thead>\n          <tr>\n            <th scope=\"col\">변형</th>\n            <th scope=\"col\">하는 일</th>\n          </tr>\n        </thead>\n        <tbody>\n          <tr>\n            <td class=\"cherrie-table__nowrap\" data-narrow=\"title\"><code>cherrie-table--single</code></td>\n            <td data-narrow=\"block\" data-label=\"하는 일\">보조 줄(<code>cherrie-table__sub</code>)을 화면에서만 숨겨 모든 행을 한 줄 행 높이로 둔다. 화면 낭독기는 보조 줄을 그대로 읽고, 640px 미만에서 쌓인 표는 보조 줄을 숨기지 않는다.</td>\n          </tr>\n          <tr>\n            <td class=\"cherrie-table__nowrap\" data-narrow=\"title\"><code>cherrie-table--compact</code></td>\n            <td data-narrow=\"block\" data-label=\"하는 일\">이 표 하나만 행 높이를 33px로 바꾼다. 손가락 화면과 640px 미만에서는 행 안 조작 요소(44px)가 들어가는 45px 행이다.</td>\n          </tr>\n        </tbody>\n      </table>\n    </div>\n  </section>\n  <section data-density=\"regular\" aria-label=\"표 regular\" class=\"cherrie-stack cherrie-stack--8\">\n    <div class=\"cherrie-table-wrap\">\n      <table class=\"cherrie-table\">\n        <caption class=\"cherrie-sr-only\">팀원 (regular)</caption>\n        <thead>\n          <tr>\n            <th scope=\"col\" class=\"cherrie-table__primary\">이름</th>\n            <th scope=\"col\">역할</th>\n            <th scope=\"col\">상태</th>\n            <th scope=\"col\" class=\"cherrie-table__num\">프로젝트</th>\n            <th scope=\"col\" class=\"cherrie-table__actions\"><span class=\"cherrie-sr-only\">동작</span></th>\n          </tr>\n        </thead>\n        <tbody>\n          <tr>\n            <td class=\"cherrie-table__primary\">김하늘</td>\n            <td class=\"cherrie-table__nowrap\">편집자</td>\n            <td><span class=\"cherrie-badge cherrie-badge--success\"><span class=\"cherrie-badge__dot\"></span>활성</span></td>\n            <td class=\"cherrie-table__num\">12</td>\n            <td class=\"cherrie-table__actions\"></td>\n          </tr>\n          <tr>\n            <td class=\"cherrie-table__primary\">박서준</td>\n            <td class=\"cherrie-table__nowrap\">편집자</td>\n            <td><span class=\"cherrie-badge\"><span class=\"cherrie-badge__dot\"></span>초대 만료</span></td>\n            <td class=\"cherrie-table__num\">3</td>\n            <td class=\"cherrie-table__actions\">\n              <button type=\"button\" class=\"cherrie-btn cherrie-btn--secondary\">초대 다시 보내기</button>\n            </td>\n          </tr>\n          <tr>\n            <td class=\"cherrie-table__primary\">이도윤</td>\n            <td class=\"cherrie-table__nowrap\">관리자</td>\n            <td><span class=\"cherrie-badge cherrie-badge--warning\"><span class=\"cherrie-badge__dot\"></span>초대 대기</span></td>\n            <td class=\"cherrie-table__num\">7</td>\n            <td class=\"cherrie-table__actions\"></td>\n          </tr>\n          <tr>\n            <td><span class=\"cherrie-table__primary\">정민호</span><span class=\"cherrie-table__sub\">minho.jung@example.com</span></td>\n            <td class=\"cherrie-table__nowrap\">보기 전용</td>\n            <td><span class=\"cherrie-badge cherrie-badge--success\"><span class=\"cherrie-badge__dot\"></span>활성</span></td>\n            <td class=\"cherrie-table__num\">0</td>\n            <td class=\"cherrie-table__actions\"></td>\n          </tr>\n          <tr>\n            <td class=\"cherrie-table__primary\">최유진</td>\n            <td class=\"cherrie-table__nowrap\">편집자</td>\n            <td><span class=\"cherrie-badge cherrie-badge--success\"><span class=\"cherrie-badge__dot\"></span>활성</span></td>\n            <td class=\"cherrie-table__num\">5</td>\n            <td class=\"cherrie-table__actions\"></td>\n          </tr>\n        </tbody>\n      </table>\n    </div>\n    <div class=\"cherrie-table-wrap\">\n      <table class=\"cherrie-table\">\n        <caption class=\"cherrie-sr-only\">선택 칸과 행 동작 (regular)</caption>\n        <thead>\n          <tr>\n            <th scope=\"col\" class=\"cherrie-table__select\"><span class=\"cherrie-sr-only\">선택</span></th>\n            <th scope=\"col\"><span class=\"cherrie-sr-only\">사진</span></th>\n            <th scope=\"col\" class=\"cherrie-table__primary\">이름</th>\n            <th scope=\"col\">역할</th>\n            <th scope=\"col\" class=\"cherrie-table__actions\"><span class=\"cherrie-sr-only\">동작</span></th>\n          </tr>\n        </thead>\n        <tbody>\n          <tr>\n            <td class=\"cherrie-table__select\">\n              <label class=\"cherrie-check\">\n                <input type=\"checkbox\" aria-label=\"김하늘 선택 (regular)\">\n                <span class=\"cherrie-check__box\">\n                  <svg class=\"cherrie-check__tick\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polyline points=\"20 6 9 17 4 12\"/></svg>\n                  <svg class=\"cherrie-check__dash\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><line x1=\"5\" y1=\"12\" x2=\"19\" y2=\"12\"/></svg>\n                </span>\n              </label>\n            </td>\n            <td><span class=\"cherrie-avatar cherrie-avatar--sm\" aria-hidden=\"true\">김</span></td>\n            <td class=\"cherrie-table__primary\">김하늘</td>\n            <td class=\"cherrie-table__nowrap\">편집자</td>\n            <td class=\"cherrie-table__actions\">\n              <button type=\"button\" class=\"cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm\" aria-label=\"김하늘 더보기 (regular)\"><i class=\"cherrie-icon\" data-icon=\"dots-three-vertical\"></i></button>\n            </td>\n          </tr>\n          <tr>\n            <td class=\"cherrie-table__select\">\n              <label class=\"cherrie-check\">\n                <input type=\"checkbox\" aria-label=\"박서준 선택 (regular)\">\n                <span class=\"cherrie-check__box\">\n                  <svg class=\"cherrie-check__tick\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polyline points=\"20 6 9 17 4 12\"/></svg>\n                  <svg class=\"cherrie-check__dash\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><line x1=\"5\" y1=\"12\" x2=\"19\" y2=\"12\"/></svg>\n                </span>\n              </label>\n            </td>\n            <td><span class=\"cherrie-avatar cherrie-avatar--sm\" aria-hidden=\"true\">박</span></td>\n            <td class=\"cherrie-table__primary\">박서준</td>\n            <td class=\"cherrie-table__nowrap\">편집자</td>\n            <td class=\"cherrie-table__actions\">\n              <button type=\"button\" class=\"cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm\" aria-label=\"박서준 더보기 (regular)\"><i class=\"cherrie-icon\" data-icon=\"dots-three-vertical\"></i></button>\n            </td>\n          </tr>\n        </tbody>\n      </table>\n    </div>\n    <div class=\"cherrie-table-wrap cherrie-table-wrap--stack\">\n      <table class=\"cherrie-table cherrie-table--stack\">\n        <caption class=\"cherrie-sr-only\">표 변형 (regular)</caption>\n        <thead>\n          <tr>\n            <th scope=\"col\">변형</th>\n            <th scope=\"col\">하는 일</th>\n          </tr>\n        </thead>\n        <tbody>\n          <tr>\n            <td class=\"cherrie-table__nowrap\" data-narrow=\"title\"><code>cherrie-table--single</code></td>\n            <td data-narrow=\"block\" data-label=\"하는 일\">보조 줄(<code>cherrie-table__sub</code>)을 화면에서만 숨겨 모든 행을 한 줄 행 높이로 둔다. 화면 낭독기는 보조 줄을 그대로 읽고, 640px 미만에서 쌓인 표는 보조 줄을 숨기지 않는다.</td>\n          </tr>\n          <tr>\n            <td class=\"cherrie-table__nowrap\" data-narrow=\"title\"><code>cherrie-table--compact</code></td>\n            <td data-narrow=\"block\" data-label=\"하는 일\">이 표 하나만 행 높이를 33px로 바꾼다. 손가락 화면과 640px 미만에서는 행 안 조작 요소(44px)가 들어가는 45px 행이다.</td>\n          </tr>\n        </tbody>\n      </table>\n    </div>\n  </section>\n  <section data-density=\"spacious\" aria-label=\"표 spacious\" class=\"cherrie-stack cherrie-stack--8\">\n    <div class=\"cherrie-table-wrap\">\n      <table class=\"cherrie-table\">\n        <caption class=\"cherrie-sr-only\">팀원 (spacious)</caption>\n        <thead>\n          <tr>\n            <th scope=\"col\" class=\"cherrie-table__primary\">이름</th>\n            <th scope=\"col\">역할</th>\n            <th scope=\"col\">상태</th>\n            <th scope=\"col\" class=\"cherrie-table__num\">프로젝트</th>\n            <th scope=\"col\" class=\"cherrie-table__actions\"><span class=\"cherrie-sr-only\">동작</span></th>\n          </tr>\n        </thead>\n        <tbody>\n          <tr>\n            <td class=\"cherrie-table__primary\">김하늘</td>\n            <td class=\"cherrie-table__nowrap\">편집자</td>\n            <td><span class=\"cherrie-badge cherrie-badge--success\"><span class=\"cherrie-badge__dot\"></span>활성</span></td>\n            <td class=\"cherrie-table__num\">12</td>\n            <td class=\"cherrie-table__actions\"></td>\n          </tr>\n          <tr>\n            <td class=\"cherrie-table__primary\">박서준</td>\n            <td class=\"cherrie-table__nowrap\">편집자</td>\n            <td><span class=\"cherrie-badge\"><span class=\"cherrie-badge__dot\"></span>초대 만료</span></td>\n            <td class=\"cherrie-table__num\">3</td>\n            <td class=\"cherrie-table__actions\">\n              <button type=\"button\" class=\"cherrie-btn cherrie-btn--secondary\">초대 다시 보내기</button>\n            </td>\n          </tr>\n          <tr>\n            <td class=\"cherrie-table__primary\">이도윤</td>\n            <td class=\"cherrie-table__nowrap\">관리자</td>\n            <td><span class=\"cherrie-badge cherrie-badge--warning\"><span class=\"cherrie-badge__dot\"></span>초대 대기</span></td>\n            <td class=\"cherrie-table__num\">7</td>\n            <td class=\"cherrie-table__actions\"></td>\n          </tr>\n          <tr>\n            <td><span class=\"cherrie-table__primary\">정민호</span><span class=\"cherrie-table__sub\">minho.jung@example.com</span></td>\n            <td class=\"cherrie-table__nowrap\">보기 전용</td>\n            <td><span class=\"cherrie-badge cherrie-badge--success\"><span class=\"cherrie-badge__dot\"></span>활성</span></td>\n            <td class=\"cherrie-table__num\">0</td>\n            <td class=\"cherrie-table__actions\"></td>\n          </tr>\n          <tr>\n            <td class=\"cherrie-table__primary\">최유진</td>\n            <td class=\"cherrie-table__nowrap\">편집자</td>\n            <td><span class=\"cherrie-badge cherrie-badge--success\"><span class=\"cherrie-badge__dot\"></span>활성</span></td>\n            <td class=\"cherrie-table__num\">5</td>\n            <td class=\"cherrie-table__actions\"></td>\n          </tr>\n        </tbody>\n      </table>\n    </div>\n    <div class=\"cherrie-table-wrap\">\n      <table class=\"cherrie-table\">\n        <caption class=\"cherrie-sr-only\">선택 칸과 행 동작 (spacious)</caption>\n        <thead>\n          <tr>\n            <th scope=\"col\" class=\"cherrie-table__select\"><span class=\"cherrie-sr-only\">선택</span></th>\n            <th scope=\"col\"><span class=\"cherrie-sr-only\">사진</span></th>\n            <th scope=\"col\" class=\"cherrie-table__primary\">이름</th>\n            <th scope=\"col\">역할</th>\n            <th scope=\"col\" class=\"cherrie-table__actions\"><span class=\"cherrie-sr-only\">동작</span></th>\n          </tr>\n        </thead>\n        <tbody>\n          <tr>\n            <td class=\"cherrie-table__select\">\n              <label class=\"cherrie-check\">\n                <input type=\"checkbox\" aria-label=\"김하늘 선택 (spacious)\">\n                <span class=\"cherrie-check__box\">\n                  <svg class=\"cherrie-check__tick\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polyline points=\"20 6 9 17 4 12\"/></svg>\n                  <svg class=\"cherrie-check__dash\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><line x1=\"5\" y1=\"12\" x2=\"19\" y2=\"12\"/></svg>\n                </span>\n              </label>\n            </td>\n            <td><span class=\"cherrie-avatar cherrie-avatar--sm\" aria-hidden=\"true\">김</span></td>\n            <td class=\"cherrie-table__primary\">김하늘</td>\n            <td class=\"cherrie-table__nowrap\">편집자</td>\n            <td class=\"cherrie-table__actions\">\n              <button type=\"button\" class=\"cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm\" aria-label=\"김하늘 더보기 (spacious)\"><i class=\"cherrie-icon\" data-icon=\"dots-three-vertical\"></i></button>\n            </td>\n          </tr>\n          <tr>\n            <td class=\"cherrie-table__select\">\n              <label class=\"cherrie-check\">\n                <input type=\"checkbox\" aria-label=\"박서준 선택 (spacious)\">\n                <span class=\"cherrie-check__box\">\n                  <svg class=\"cherrie-check__tick\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polyline points=\"20 6 9 17 4 12\"/></svg>\n                  <svg class=\"cherrie-check__dash\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><line x1=\"5\" y1=\"12\" x2=\"19\" y2=\"12\"/></svg>\n                </span>\n              </label>\n            </td>\n            <td><span class=\"cherrie-avatar cherrie-avatar--sm\" aria-hidden=\"true\">박</span></td>\n            <td class=\"cherrie-table__primary\">박서준</td>\n            <td class=\"cherrie-table__nowrap\">편집자</td>\n            <td class=\"cherrie-table__actions\">\n              <button type=\"button\" class=\"cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm\" aria-label=\"박서준 더보기 (spacious)\"><i class=\"cherrie-icon\" data-icon=\"dots-three-vertical\"></i></button>\n            </td>\n          </tr>\n        </tbody>\n      </table>\n    </div>\n    <div class=\"cherrie-table-wrap cherrie-table-wrap--stack\">\n      <table class=\"cherrie-table cherrie-table--stack\">\n        <caption class=\"cherrie-sr-only\">표 변형 (spacious)</caption>\n        <thead>\n          <tr>\n            <th scope=\"col\">변형</th>\n            <th scope=\"col\">하는 일</th>\n          </tr>\n        </thead>\n        <tbody>\n          <tr>\n            <td class=\"cherrie-table__nowrap\" data-narrow=\"title\"><code>cherrie-table--single</code></td>\n            <td data-narrow=\"block\" data-label=\"하는 일\">보조 줄(<code>cherrie-table__sub</code>)을 화면에서만 숨겨 모든 행을 한 줄 행 높이로 둔다. 화면 낭독기는 보조 줄을 그대로 읽고, 640px 미만에서 쌓인 표는 보조 줄을 숨기지 않는다.</td>\n          </tr>\n          <tr>\n            <td class=\"cherrie-table__nowrap\" data-narrow=\"title\"><code>cherrie-table--compact</code></td>\n            <td data-narrow=\"block\" data-label=\"하는 일\">이 표 하나만 행 높이를 33px로 바꾼다. 손가락 화면과 640px 미만에서는 행 안 조작 요소(44px)가 들어가는 45px 행이다.</td>\n          </tr>\n        </tbody>\n      </table>\n    </div>\n  </section>\n</div>",
     "shape": {
      "classes": [
       "cherrie-table-wrap",
       "cherrie-table",
       "cherrie-table-wrap--stack",
       "cherrie-table--stack"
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
     "note": "표 행이 밀도를 따른다(33 · 45 · 55px). 도구 막대의 찾기 칸·거르기 칩·행 높이 탭·단추는 크기 변형 없이도 세 밀도 모두 32px이고, 손가락 화면·640px 미만에서 44px다. 도구 막대 밖의 분할 선택(cherrie-segmented)은 control-h(32 · 40 · 40)를 따른다. 「한 줄 · 기본 · 넉넉」 탭은 그 탭이 든 표 하나만 바꾼다",
     "source": "<div class=\"cherrie-stack cherrie-stack--32\">\n  <section data-density=\"compact\" aria-label=\"데이터 표 compact\" class=\"cherrie-stack cherrie-stack--8\">\n    <div class=\"cherrie-segmented\" data-cherrie=\"segmented\" style=\"justify-self:start\" role=\"radiogroup\" aria-label=\"상태로 보기 (compact)\">\n      <span class=\"cherrie-segmented__thumb\" aria-hidden=\"true\"></span>\n      <label class=\"cherrie-segmented__item\">\n        <input class=\"cherrie-segmented__input\" type=\"radio\" name=\"dt-status-compact\" value=\"모두\" checked>\n        <span>모두</span>\n      </label>\n      <label class=\"cherrie-segmented__item\">\n        <input class=\"cherrie-segmented__input\" type=\"radio\" name=\"dt-status-compact\" value=\"활성\">\n        <span>활성</span>\n      </label>\n      <label class=\"cherrie-segmented__item\">\n        <input class=\"cherrie-segmented__input\" type=\"radio\" name=\"dt-status-compact\" value=\"초대 대기\">\n        <span>초대 대기</span>\n      </label>\n    </div>\n    <div class=\"cherrie-datatable\" data-cherrie=\"datatable\">\n      <div class=\"cherrie-datatable__head\">\n        <div class=\"cherrie-datatable__toolbar\">\n          <div class=\"cherrie-input-wrap cherrie-datatable__search\">\n            <i class=\"cherrie-icon\" data-icon=\"magnifying-glass\"></i>\n            <input class=\"cherrie-input\" type=\"search\" data-dt=\"search\" placeholder=\"이름·이메일로 찾기\" aria-label=\"팀원 검색 (compact)\">\n          </div>\n          <div class=\"cherrie-datatable__filters\" role=\"group\" aria-label=\"역할로 거르기 (compact)\">\n            <button type=\"button\" class=\"cherrie-tag cherrie-tag--filter\" aria-pressed=\"false\" data-dt-filter data-col=\"role\" data-value=\"관리자\">관리자</button>\n            <button type=\"button\" class=\"cherrie-tag cherrie-tag--filter\" aria-pressed=\"false\" data-dt-filter data-col=\"role\" data-value=\"편집자\">편집자</button>\n          </div>\n          <div class=\"cherrie-datatable__tools\">\n            <div class=\"cherrie-tabs cherrie-tabs--segmented\" data-variant=\"segmented\" data-cherrie=\"tabs\">\n              <div class=\"cherrie-tabs__list\" role=\"tablist\" aria-label=\"행 높이 (compact)\">\n                <button type=\"button\" class=\"cherrie-tabs__tab\" role=\"tab\" aria-selected=\"false\" tabindex=\"-1\" data-rows=\"single\">한 줄</button>\n                <button type=\"button\" class=\"cherrie-tabs__tab\" role=\"tab\" aria-selected=\"true\" data-rows=\"default\">기본</button>\n                <button type=\"button\" class=\"cherrie-tabs__tab\" role=\"tab\" aria-selected=\"false\" tabindex=\"-1\" data-rows=\"comfortable\">넉넉</button>\n              </div>\n            </div>\n            <button type=\"button\" class=\"cherrie-btn cherrie-btn--primary\">팀원 초대</button>\n          </div>\n        </div>\n      </div>\n      <div class=\"cherrie-table-wrap\">\n        <table class=\"cherrie-table\">\n          <caption class=\"cherrie-sr-only\">팀원 목록 (compact)</caption>\n          <thead>\n            <tr>\n              <th scope=\"col\" class=\"cherrie-table__primary\" data-narrow=\"title\">이름</th>\n              <th scope=\"col\" data-narrow=\"meta\">역할</th>\n              <th scope=\"col\" data-narrow=\"meta\">상태</th>\n              <th scope=\"col\" class=\"cherrie-table__num\" data-col=\"projects\" data-narrow=\"meta\">프로젝트</th>\n              <th scope=\"col\" class=\"cherrie-table__actions\" data-narrow=\"end\"><span class=\"cherrie-sr-only\">동작</span></th>\n            </tr>\n          </thead>\n          <tbody>\n            <tr data-key=\"member-1\">\n              <td class=\"cherrie-table__primary\">김하늘</td>\n              <td class=\"cherrie-table__nowrap\" data-col=\"role\" data-value=\"편집자\">편집자</td>\n              <td><span class=\"cherrie-badge cherrie-badge--success\"><span class=\"cherrie-badge__dot\"></span>활성</span></td>\n              <td class=\"cherrie-table__num\">12</td>\n              <td class=\"cherrie-table__actions\"></td>\n            </tr>\n            <tr data-key=\"member-2\">\n              <td class=\"cherrie-table__primary\">박서준</td>\n              <td class=\"cherrie-table__nowrap\" data-col=\"role\" data-value=\"편집자\">편집자</td>\n              <td><span class=\"cherrie-badge\"><span class=\"cherrie-badge__dot\"></span>초대 만료</span></td>\n              <td class=\"cherrie-table__num\">3</td>\n              <td class=\"cherrie-table__actions\">\n                <button type=\"button\" class=\"cherrie-btn cherrie-btn--secondary\">초대 다시 보내기</button>\n              </td>\n            </tr>\n            <tr data-key=\"member-3\">\n              <td class=\"cherrie-table__primary\">이도윤</td>\n              <td class=\"cherrie-table__nowrap\" data-col=\"role\" data-value=\"관리자\">관리자</td>\n              <td><span class=\"cherrie-badge cherrie-badge--warning\"><span class=\"cherrie-badge__dot\"></span>초대 대기</span></td>\n              <td class=\"cherrie-table__num\">7</td>\n              <td class=\"cherrie-table__actions\"></td>\n            </tr>\n            <tr data-key=\"member-4\">\n              <td><span class=\"cherrie-table__primary\">정민호</span><span class=\"cherrie-table__sub\">minho.jung@example.com</span></td>\n              <td class=\"cherrie-table__nowrap\" data-col=\"role\" data-value=\"보기 전용\">보기 전용</td>\n              <td><span class=\"cherrie-badge cherrie-badge--success\"><span class=\"cherrie-badge__dot\"></span>활성</span></td>\n              <td class=\"cherrie-table__num\">0</td>\n              <td class=\"cherrie-table__actions\"></td>\n            </tr>\n            <tr data-key=\"member-5\">\n              <td class=\"cherrie-table__primary\">최유진</td>\n              <td class=\"cherrie-table__nowrap\" data-col=\"role\" data-value=\"편집자\">편집자</td>\n              <td><span class=\"cherrie-badge cherrie-badge--success\"><span class=\"cherrie-badge__dot\"></span>활성</span></td>\n              <td class=\"cherrie-table__num\">5</td>\n              <td class=\"cherrie-table__actions\"></td>\n            </tr>\n          </tbody>\n        </table>\n      </div>\n    </div>\n  </section>\n  <section data-density=\"regular\" aria-label=\"데이터 표 regular\" class=\"cherrie-stack cherrie-stack--8\">\n    <div class=\"cherrie-segmented\" data-cherrie=\"segmented\" style=\"justify-self:start\" role=\"radiogroup\" aria-label=\"상태로 보기 (regular)\">\n      <span class=\"cherrie-segmented__thumb\" aria-hidden=\"true\"></span>\n      <label class=\"cherrie-segmented__item\">\n        <input class=\"cherrie-segmented__input\" type=\"radio\" name=\"dt-status-regular\" value=\"모두\" checked>\n        <span>모두</span>\n      </label>\n      <label class=\"cherrie-segmented__item\">\n        <input class=\"cherrie-segmented__input\" type=\"radio\" name=\"dt-status-regular\" value=\"활성\">\n        <span>활성</span>\n      </label>\n      <label class=\"cherrie-segmented__item\">\n        <input class=\"cherrie-segmented__input\" type=\"radio\" name=\"dt-status-regular\" value=\"초대 대기\">\n        <span>초대 대기</span>\n      </label>\n    </div>\n    <div class=\"cherrie-datatable\" data-cherrie=\"datatable\">\n      <div class=\"cherrie-datatable__head\">\n        <div class=\"cherrie-datatable__toolbar\">\n          <div class=\"cherrie-input-wrap cherrie-datatable__search\">\n            <i class=\"cherrie-icon\" data-icon=\"magnifying-glass\"></i>\n            <input class=\"cherrie-input\" type=\"search\" data-dt=\"search\" placeholder=\"이름·이메일로 찾기\" aria-label=\"팀원 검색 (regular)\">\n          </div>\n          <div class=\"cherrie-datatable__filters\" role=\"group\" aria-label=\"역할로 거르기 (regular)\">\n            <button type=\"button\" class=\"cherrie-tag cherrie-tag--filter\" aria-pressed=\"false\" data-dt-filter data-col=\"role\" data-value=\"관리자\">관리자</button>\n            <button type=\"button\" class=\"cherrie-tag cherrie-tag--filter\" aria-pressed=\"false\" data-dt-filter data-col=\"role\" data-value=\"편집자\">편집자</button>\n          </div>\n          <div class=\"cherrie-datatable__tools\">\n            <div class=\"cherrie-tabs cherrie-tabs--segmented\" data-variant=\"segmented\" data-cherrie=\"tabs\">\n              <div class=\"cherrie-tabs__list\" role=\"tablist\" aria-label=\"행 높이 (regular)\">\n                <button type=\"button\" class=\"cherrie-tabs__tab\" role=\"tab\" aria-selected=\"false\" tabindex=\"-1\" data-rows=\"single\">한 줄</button>\n                <button type=\"button\" class=\"cherrie-tabs__tab\" role=\"tab\" aria-selected=\"true\" data-rows=\"default\">기본</button>\n                <button type=\"button\" class=\"cherrie-tabs__tab\" role=\"tab\" aria-selected=\"false\" tabindex=\"-1\" data-rows=\"comfortable\">넉넉</button>\n              </div>\n            </div>\n            <button type=\"button\" class=\"cherrie-btn cherrie-btn--primary\">팀원 초대</button>\n          </div>\n        </div>\n      </div>\n      <div class=\"cherrie-table-wrap\">\n        <table class=\"cherrie-table\">\n          <caption class=\"cherrie-sr-only\">팀원 목록 (regular)</caption>\n          <thead>\n            <tr>\n              <th scope=\"col\" class=\"cherrie-table__primary\" data-narrow=\"title\">이름</th>\n              <th scope=\"col\" data-narrow=\"meta\">역할</th>\n              <th scope=\"col\" data-narrow=\"meta\">상태</th>\n              <th scope=\"col\" class=\"cherrie-table__num\" data-col=\"projects\" data-narrow=\"meta\">프로젝트</th>\n              <th scope=\"col\" class=\"cherrie-table__actions\" data-narrow=\"end\"><span class=\"cherrie-sr-only\">동작</span></th>\n            </tr>\n          </thead>\n          <tbody>\n            <tr data-key=\"member-6\">\n              <td class=\"cherrie-table__primary\">김하늘</td>\n              <td class=\"cherrie-table__nowrap\" data-col=\"role\" data-value=\"편집자\">편집자</td>\n              <td><span class=\"cherrie-badge cherrie-badge--success\"><span class=\"cherrie-badge__dot\"></span>활성</span></td>\n              <td class=\"cherrie-table__num\">12</td>\n              <td class=\"cherrie-table__actions\"></td>\n            </tr>\n            <tr data-key=\"member-7\">\n              <td class=\"cherrie-table__primary\">박서준</td>\n              <td class=\"cherrie-table__nowrap\" data-col=\"role\" data-value=\"편집자\">편집자</td>\n              <td><span class=\"cherrie-badge\"><span class=\"cherrie-badge__dot\"></span>초대 만료</span></td>\n              <td class=\"cherrie-table__num\">3</td>\n              <td class=\"cherrie-table__actions\">\n                <button type=\"button\" class=\"cherrie-btn cherrie-btn--secondary\">초대 다시 보내기</button>\n              </td>\n            </tr>\n            <tr data-key=\"member-8\">\n              <td class=\"cherrie-table__primary\">이도윤</td>\n              <td class=\"cherrie-table__nowrap\" data-col=\"role\" data-value=\"관리자\">관리자</td>\n              <td><span class=\"cherrie-badge cherrie-badge--warning\"><span class=\"cherrie-badge__dot\"></span>초대 대기</span></td>\n              <td class=\"cherrie-table__num\">7</td>\n              <td class=\"cherrie-table__actions\"></td>\n            </tr>\n            <tr data-key=\"member-9\">\n              <td><span class=\"cherrie-table__primary\">정민호</span><span class=\"cherrie-table__sub\">minho.jung@example.com</span></td>\n              <td class=\"cherrie-table__nowrap\" data-col=\"role\" data-value=\"보기 전용\">보기 전용</td>\n              <td><span class=\"cherrie-badge cherrie-badge--success\"><span class=\"cherrie-badge__dot\"></span>활성</span></td>\n              <td class=\"cherrie-table__num\">0</td>\n              <td class=\"cherrie-table__actions\"></td>\n            </tr>\n            <tr data-key=\"member-10\">\n              <td class=\"cherrie-table__primary\">최유진</td>\n              <td class=\"cherrie-table__nowrap\" data-col=\"role\" data-value=\"편집자\">편집자</td>\n              <td><span class=\"cherrie-badge cherrie-badge--success\"><span class=\"cherrie-badge__dot\"></span>활성</span></td>\n              <td class=\"cherrie-table__num\">5</td>\n              <td class=\"cherrie-table__actions\"></td>\n            </tr>\n          </tbody>\n        </table>\n      </div>\n    </div>\n  </section>\n  <section data-density=\"spacious\" aria-label=\"데이터 표 spacious\" class=\"cherrie-stack cherrie-stack--8\">\n    <div class=\"cherrie-segmented\" data-cherrie=\"segmented\" style=\"justify-self:start\" role=\"radiogroup\" aria-label=\"상태로 보기 (spacious)\">\n      <span class=\"cherrie-segmented__thumb\" aria-hidden=\"true\"></span>\n      <label class=\"cherrie-segmented__item\">\n        <input class=\"cherrie-segmented__input\" type=\"radio\" name=\"dt-status-spacious\" value=\"모두\" checked>\n        <span>모두</span>\n      </label>\n      <label class=\"cherrie-segmented__item\">\n        <input class=\"cherrie-segmented__input\" type=\"radio\" name=\"dt-status-spacious\" value=\"활성\">\n        <span>활성</span>\n      </label>\n      <label class=\"cherrie-segmented__item\">\n        <input class=\"cherrie-segmented__input\" type=\"radio\" name=\"dt-status-spacious\" value=\"초대 대기\">\n        <span>초대 대기</span>\n      </label>\n    </div>\n    <div class=\"cherrie-datatable\" data-cherrie=\"datatable\">\n      <div class=\"cherrie-datatable__head\">\n        <div class=\"cherrie-datatable__toolbar\">\n          <div class=\"cherrie-input-wrap cherrie-datatable__search\">\n            <i class=\"cherrie-icon\" data-icon=\"magnifying-glass\"></i>\n            <input class=\"cherrie-input\" type=\"search\" data-dt=\"search\" placeholder=\"이름·이메일로 찾기\" aria-label=\"팀원 검색 (spacious)\">\n          </div>\n          <div class=\"cherrie-datatable__filters\" role=\"group\" aria-label=\"역할로 거르기 (spacious)\">\n            <button type=\"button\" class=\"cherrie-tag cherrie-tag--filter\" aria-pressed=\"false\" data-dt-filter data-col=\"role\" data-value=\"관리자\">관리자</button>\n            <button type=\"button\" class=\"cherrie-tag cherrie-tag--filter\" aria-pressed=\"false\" data-dt-filter data-col=\"role\" data-value=\"편집자\">편집자</button>\n          </div>\n          <div class=\"cherrie-datatable__tools\">\n            <div class=\"cherrie-tabs cherrie-tabs--segmented\" data-variant=\"segmented\" data-cherrie=\"tabs\">\n              <div class=\"cherrie-tabs__list\" role=\"tablist\" aria-label=\"행 높이 (spacious)\">\n                <button type=\"button\" class=\"cherrie-tabs__tab\" role=\"tab\" aria-selected=\"false\" tabindex=\"-1\" data-rows=\"single\">한 줄</button>\n                <button type=\"button\" class=\"cherrie-tabs__tab\" role=\"tab\" aria-selected=\"true\" data-rows=\"default\">기본</button>\n                <button type=\"button\" class=\"cherrie-tabs__tab\" role=\"tab\" aria-selected=\"false\" tabindex=\"-1\" data-rows=\"comfortable\">넉넉</button>\n              </div>\n            </div>\n            <button type=\"button\" class=\"cherrie-btn cherrie-btn--primary\">팀원 초대</button>\n          </div>\n        </div>\n      </div>\n      <div class=\"cherrie-table-wrap\">\n        <table class=\"cherrie-table\">\n          <caption class=\"cherrie-sr-only\">팀원 목록 (spacious)</caption>\n          <thead>\n            <tr>\n              <th scope=\"col\" class=\"cherrie-table__primary\" data-narrow=\"title\">이름</th>\n              <th scope=\"col\" data-narrow=\"meta\">역할</th>\n              <th scope=\"col\" data-narrow=\"meta\">상태</th>\n              <th scope=\"col\" class=\"cherrie-table__num\" data-col=\"projects\" data-narrow=\"meta\">프로젝트</th>\n              <th scope=\"col\" class=\"cherrie-table__actions\" data-narrow=\"end\"><span class=\"cherrie-sr-only\">동작</span></th>\n            </tr>\n          </thead>\n          <tbody>\n            <tr data-key=\"member-11\">\n              <td class=\"cherrie-table__primary\">김하늘</td>\n              <td class=\"cherrie-table__nowrap\" data-col=\"role\" data-value=\"편집자\">편집자</td>\n              <td><span class=\"cherrie-badge cherrie-badge--success\"><span class=\"cherrie-badge__dot\"></span>활성</span></td>\n              <td class=\"cherrie-table__num\">12</td>\n              <td class=\"cherrie-table__actions\"></td>\n            </tr>\n            <tr data-key=\"member-12\">\n              <td class=\"cherrie-table__primary\">박서준</td>\n              <td class=\"cherrie-table__nowrap\" data-col=\"role\" data-value=\"편집자\">편집자</td>\n              <td><span class=\"cherrie-badge\"><span class=\"cherrie-badge__dot\"></span>초대 만료</span></td>\n              <td class=\"cherrie-table__num\">3</td>\n              <td class=\"cherrie-table__actions\">\n                <button type=\"button\" class=\"cherrie-btn cherrie-btn--secondary\">초대 다시 보내기</button>\n              </td>\n            </tr>\n            <tr data-key=\"member-13\">\n              <td class=\"cherrie-table__primary\">이도윤</td>\n              <td class=\"cherrie-table__nowrap\" data-col=\"role\" data-value=\"관리자\">관리자</td>\n              <td><span class=\"cherrie-badge cherrie-badge--warning\"><span class=\"cherrie-badge__dot\"></span>초대 대기</span></td>\n              <td class=\"cherrie-table__num\">7</td>\n              <td class=\"cherrie-table__actions\"></td>\n            </tr>\n            <tr data-key=\"member-14\">\n              <td><span class=\"cherrie-table__primary\">정민호</span><span class=\"cherrie-table__sub\">minho.jung@example.com</span></td>\n              <td class=\"cherrie-table__nowrap\" data-col=\"role\" data-value=\"보기 전용\">보기 전용</td>\n              <td><span class=\"cherrie-badge cherrie-badge--success\"><span class=\"cherrie-badge__dot\"></span>활성</span></td>\n              <td class=\"cherrie-table__num\">0</td>\n              <td class=\"cherrie-table__actions\"></td>\n            </tr>\n            <tr data-key=\"member-15\">\n              <td class=\"cherrie-table__primary\">최유진</td>\n              <td class=\"cherrie-table__nowrap\" data-col=\"role\" data-value=\"편집자\">편집자</td>\n              <td><span class=\"cherrie-badge cherrie-badge--success\"><span class=\"cherrie-badge__dot\"></span>활성</span></td>\n              <td class=\"cherrie-table__num\">5</td>\n              <td class=\"cherrie-table__actions\"></td>\n            </tr>\n          </tbody>\n        </table>\n      </div>\n    </div>\n  </section>\n</div>",
     "shape": {
      "classes": [
       "cherrie-datatable"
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
       "data-cherrie=segmented",
       "data-cherrie=datatable",
       "data-cherrie=tabs"
      ]
     }
    },
    "Card/밀도 세 단계": {
     "component": "Card",
     "name": "밀도 세 단계",
     "title": "밀도 세 단계",
     "note": "안쪽 여백(pad-box)·머리와 본문 사이(gap-group)·제목(heading-card)·본문(copy-card)·단추 높이(control-h)가 함께 바뀐다",
     "source": "<div class=\"cherrie-stack cherrie-stack--32\">\n  <section data-density=\"compact\" aria-label=\"카드 compact\">\n    <article class=\"cherrie-card\">\n      <div class=\"cherrie-card__head\">\n        <div>\n          <h3 class=\"cherrie-card__title\">3분기 보고서</h3>\n          <div class=\"cherrie-card__meta\">김하늘 · 3분 전 수정</div>\n        </div>\n        <span class=\"cherrie-badge cherrie-badge--success\"><span class=\"cherrie-badge__dot\"></span>게시됨</span>\n      </div>\n      <div class=\"cherrie-card__body\">매출과 방문자 수를 분기 기준으로 정리했습니다.</div>\n      <div class=\"cherrie-card__foot\">\n        <button type=\"button\" class=\"cherrie-btn cherrie-btn--text\">삭제</button>\n        <button type=\"button\" class=\"cherrie-btn cherrie-btn--primary\">저장</button>\n      </div>\n    </article>\n  </section>\n  <section data-density=\"regular\" aria-label=\"카드 regular\">\n    <article class=\"cherrie-card\">\n      <div class=\"cherrie-card__head\">\n        <div>\n          <h3 class=\"cherrie-card__title\">3분기 보고서</h3>\n          <div class=\"cherrie-card__meta\">김하늘 · 3분 전 수정</div>\n        </div>\n        <span class=\"cherrie-badge cherrie-badge--success\"><span class=\"cherrie-badge__dot\"></span>게시됨</span>\n      </div>\n      <div class=\"cherrie-card__body\">매출과 방문자 수를 분기 기준으로 정리했습니다.</div>\n      <div class=\"cherrie-card__foot\">\n        <button type=\"button\" class=\"cherrie-btn cherrie-btn--text\">삭제</button>\n        <button type=\"button\" class=\"cherrie-btn cherrie-btn--primary\">저장</button>\n      </div>\n    </article>\n  </section>\n  <section data-density=\"spacious\" aria-label=\"카드 spacious\">\n    <article class=\"cherrie-card\">\n      <div class=\"cherrie-card__head\">\n        <div>\n          <h3 class=\"cherrie-card__title\">3분기 보고서</h3>\n          <div class=\"cherrie-card__meta\">김하늘 · 3분 전 수정</div>\n        </div>\n        <span class=\"cherrie-badge cherrie-badge--success\"><span class=\"cherrie-badge__dot\"></span>게시됨</span>\n      </div>\n      <div class=\"cherrie-card__body\">매출과 방문자 수를 분기 기준으로 정리했습니다.</div>\n      <div class=\"cherrie-card__foot\">\n        <button type=\"button\" class=\"cherrie-btn cherrie-btn--text\">삭제</button>\n        <button type=\"button\" class=\"cherrie-btn cherrie-btn--primary\">저장</button>\n      </div>\n    </article>\n  </section>\n</div>",
     "shape": {
      "classes": [
       "cherrie-card"
      ],
      "attrs": []
     }
    },
    "Section/밀도 세 단계": {
     "component": "Section",
     "name": "밀도 세 단계",
     "title": "밀도 세 단계",
     "note": "절 제목(heading-section 15 · 17 · 20)이 카드 제목(heading-card 14 · 15 · 17)보다 크고, 머리와 본문 사이(gap-block)와 구분선 절의 선 아래 여백(gap-section)이 함께 바뀐다",
     "source": "<div class=\"cherrie-stack cherrie-stack--32\">\n  <section data-density=\"compact\" aria-label=\"절 compact\">\n    <div class=\"cherrie-stack cherrie-stack--section\">\n      <section class=\"cherrie-section\" aria-labelledby=\"dn-compact\">\n        <div class=\"cherrie-section__header\">\n          <div class=\"cherrie-section__heading\">\n            <div class=\"cherrie-section__titleline\">\n              <h2 class=\"cherrie-section__title\" id=\"dn-compact\">열린 항목</h2>\n              <span class=\"cherrie-section__count\">3</span>\n            </div>\n            <p class=\"cherrie-section__desc\">아직 끝나지 않은 일을 마감이 가까운 순서로 보여 줍니다.</p>\n          </div>\n          <div class=\"cherrie-section__actions\">\n            <button type=\"button\" class=\"cherrie-btn cherrie-btn--secondary cherrie-btn--sm\">항목 추가</button>\n          </div>\n        </div>\n        <article class=\"cherrie-card\">\n          <div class=\"cherrie-card__head\">\n            <h3 class=\"cherrie-card__title\">디자인 검토</h3>\n          </div>\n          <div class=\"cherrie-card__body\">10-17</div>\n        </article>\n      </section>\n      <section class=\"cherrie-section cherrie-section--divided\" aria-labelledby=\"dn2-compact\">\n        <div class=\"cherrie-section__header\">\n          <div class=\"cherrie-section__heading\">\n            <div class=\"cherrie-section__titleline\">\n              <h2 class=\"cherrie-section__title\" id=\"dn2-compact\">완료한 항목</h2>\n              <span class=\"cherrie-section__count\">12</span>\n            </div>\n          </div>\n        </div>\n        <article class=\"cherrie-card\">\n          <div class=\"cherrie-card__head\">\n            <h3 class=\"cherrie-card__title\">요구사항 정리</h3>\n          </div>\n          <div class=\"cherrie-card__body\">10-12</div>\n        </article>\n      </section>\n    </div>\n  </section>\n  <section data-density=\"regular\" aria-label=\"절 regular\">\n    <div class=\"cherrie-stack cherrie-stack--section\">\n      <section class=\"cherrie-section\" aria-labelledby=\"dn-regular\">\n        <div class=\"cherrie-section__header\">\n          <div class=\"cherrie-section__heading\">\n            <div class=\"cherrie-section__titleline\">\n              <h2 class=\"cherrie-section__title\" id=\"dn-regular\">열린 항목</h2>\n              <span class=\"cherrie-section__count\">3</span>\n            </div>\n            <p class=\"cherrie-section__desc\">아직 끝나지 않은 일을 마감이 가까운 순서로 보여 줍니다.</p>\n          </div>\n          <div class=\"cherrie-section__actions\">\n            <button type=\"button\" class=\"cherrie-btn cherrie-btn--secondary cherrie-btn--sm\">항목 추가</button>\n          </div>\n        </div>\n        <article class=\"cherrie-card\">\n          <div class=\"cherrie-card__head\">\n            <h3 class=\"cherrie-card__title\">디자인 검토</h3>\n          </div>\n          <div class=\"cherrie-card__body\">10-17</div>\n        </article>\n      </section>\n      <section class=\"cherrie-section cherrie-section--divided\" aria-labelledby=\"dn2-regular\">\n        <div class=\"cherrie-section__header\">\n          <div class=\"cherrie-section__heading\">\n            <div class=\"cherrie-section__titleline\">\n              <h2 class=\"cherrie-section__title\" id=\"dn2-regular\">완료한 항목</h2>\n              <span class=\"cherrie-section__count\">12</span>\n            </div>\n          </div>\n        </div>\n        <article class=\"cherrie-card\">\n          <div class=\"cherrie-card__head\">\n            <h3 class=\"cherrie-card__title\">요구사항 정리</h3>\n          </div>\n          <div class=\"cherrie-card__body\">10-12</div>\n        </article>\n      </section>\n    </div>\n  </section>\n  <section data-density=\"spacious\" aria-label=\"절 spacious\">\n    <div class=\"cherrie-stack cherrie-stack--section\">\n      <section class=\"cherrie-section\" aria-labelledby=\"dn-spacious\">\n        <div class=\"cherrie-section__header\">\n          <div class=\"cherrie-section__heading\">\n            <div class=\"cherrie-section__titleline\">\n              <h2 class=\"cherrie-section__title\" id=\"dn-spacious\">열린 항목</h2>\n              <span class=\"cherrie-section__count\">3</span>\n            </div>\n            <p class=\"cherrie-section__desc\">아직 끝나지 않은 일을 마감이 가까운 순서로 보여 줍니다.</p>\n          </div>\n          <div class=\"cherrie-section__actions\">\n            <button type=\"button\" class=\"cherrie-btn cherrie-btn--secondary cherrie-btn--sm\">항목 추가</button>\n          </div>\n        </div>\n        <article class=\"cherrie-card\">\n          <div class=\"cherrie-card__head\">\n            <h3 class=\"cherrie-card__title\">디자인 검토</h3>\n          </div>\n          <div class=\"cherrie-card__body\">10-17</div>\n        </article>\n      </section>\n      <section class=\"cherrie-section cherrie-section--divided\" aria-labelledby=\"dn2-spacious\">\n        <div class=\"cherrie-section__header\">\n          <div class=\"cherrie-section__heading\">\n            <div class=\"cherrie-section__titleline\">\n              <h2 class=\"cherrie-section__title\" id=\"dn2-spacious\">완료한 항목</h2>\n              <span class=\"cherrie-section__count\">12</span>\n            </div>\n          </div>\n        </div>\n        <article class=\"cherrie-card\">\n          <div class=\"cherrie-card__head\">\n            <h3 class=\"cherrie-card__title\">요구사항 정리</h3>\n          </div>\n          <div class=\"cherrie-card__body\">10-12</div>\n        </article>\n      </section>\n    </div>\n  </section>\n</div>",
     "shape": {
      "classes": [
       "cherrie-section",
       "cherrie-section--divided"
      ],
      "attrs": []
     }
    },
    "FormLayout/밀도 세 단계": {
     "component": "FormLayout",
     "name": "밀도 세 단계",
     "title": "밀도 세 단계",
     "note": "묶음 사이(gap-section)·칸 사이(gap-block)·이름표와 칸 사이(gap-tight)·입력 칸 높이(control-h)가 함께 바뀐다",
     "source": "<div class=\"cherrie-stack cherrie-stack--32\">\n  <section data-density=\"compact\" aria-label=\"폼 compact\">\n    <form class=\"cherrie-form-layout\" aria-label=\"프로필 편집 (compact)\" onsubmit=\"return false\">\n      <fieldset class=\"cherrie-form-layout__group\">\n        <legend class=\"cherrie-form-layout__legend\">기본 정보</legend>\n        <p class=\"cherrie-form-layout__desc\">이름과 이메일은 다른 멤버에게 보입니다.</p>\n        <div class=\"cherrie-field\">\n          <label class=\"cherrie-field__label\" for=\"dn-name-compact\">이름</label>\n          <input class=\"cherrie-input\" id=\"dn-name-compact\" type=\"text\" autocomplete=\"off\">\n        </div>\n        <div class=\"cherrie-field\">\n          <label class=\"cherrie-field__label\" for=\"dn-mail-compact\">이메일</label>\n          <input class=\"cherrie-input\" id=\"dn-mail-compact\" type=\"email\" autocomplete=\"off\" placeholder=\"name@example.com\" aria-describedby=\"dn-mail-h-compact\">\n          <div class=\"cherrie-field__help\" id=\"dn-mail-h-compact\">로그인과 알림에 쓰입니다.</div>\n        </div>\n      </fieldset>\n      <fieldset class=\"cherrie-form-layout__group\">\n        <legend class=\"cherrie-form-layout__legend\">권한</legend>\n        <p class=\"cherrie-form-layout__desc\">이 멤버가 할 수 있는 일을 정합니다.</p>\n        <div class=\"cherrie-field\">\n          <label class=\"cherrie-field__label\" for=\"dn-role-compact\">역할</label>\n          <div class=\"cherrie-select-wrap\">\n            <select class=\"cherrie-select\" id=\"dn-role-compact\">\n              <option>편집자</option>\n              <option>관리자</option>\n              <option>보기 전용</option>\n            </select>\n            <i class=\"cherrie-icon\" data-icon=\"caret-down\"></i>\n          </div>\n        </div>\n      </fieldset>\n      <div class=\"cherrie-form-layout__actions\">\n        <button type=\"reset\" class=\"cherrie-btn cherrie-btn--text\">취소</button>\n        <button type=\"submit\" class=\"cherrie-btn cherrie-btn--primary\">저장</button>\n      </div>\n    </form>\n  </section>\n  <section data-density=\"regular\" aria-label=\"폼 regular\">\n    <form class=\"cherrie-form-layout\" aria-label=\"프로필 편집 (regular)\" onsubmit=\"return false\">\n      <fieldset class=\"cherrie-form-layout__group\">\n        <legend class=\"cherrie-form-layout__legend\">기본 정보</legend>\n        <p class=\"cherrie-form-layout__desc\">이름과 이메일은 다른 멤버에게 보입니다.</p>\n        <div class=\"cherrie-field\">\n          <label class=\"cherrie-field__label\" for=\"dn-name-regular\">이름</label>\n          <input class=\"cherrie-input\" id=\"dn-name-regular\" type=\"text\" autocomplete=\"off\">\n        </div>\n        <div class=\"cherrie-field\">\n          <label class=\"cherrie-field__label\" for=\"dn-mail-regular\">이메일</label>\n          <input class=\"cherrie-input\" id=\"dn-mail-regular\" type=\"email\" autocomplete=\"off\" placeholder=\"name@example.com\" aria-describedby=\"dn-mail-h-regular\">\n          <div class=\"cherrie-field__help\" id=\"dn-mail-h-regular\">로그인과 알림에 쓰입니다.</div>\n        </div>\n      </fieldset>\n      <fieldset class=\"cherrie-form-layout__group\">\n        <legend class=\"cherrie-form-layout__legend\">권한</legend>\n        <p class=\"cherrie-form-layout__desc\">이 멤버가 할 수 있는 일을 정합니다.</p>\n        <div class=\"cherrie-field\">\n          <label class=\"cherrie-field__label\" for=\"dn-role-regular\">역할</label>\n          <div class=\"cherrie-select-wrap\">\n            <select class=\"cherrie-select\" id=\"dn-role-regular\">\n              <option>편집자</option>\n              <option>관리자</option>\n              <option>보기 전용</option>\n            </select>\n            <i class=\"cherrie-icon\" data-icon=\"caret-down\"></i>\n          </div>\n        </div>\n      </fieldset>\n      <div class=\"cherrie-form-layout__actions\">\n        <button type=\"reset\" class=\"cherrie-btn cherrie-btn--text\">취소</button>\n        <button type=\"submit\" class=\"cherrie-btn cherrie-btn--primary\">저장</button>\n      </div>\n    </form>\n  </section>\n  <section data-density=\"spacious\" aria-label=\"폼 spacious\">\n    <form class=\"cherrie-form-layout\" aria-label=\"프로필 편집 (spacious)\" onsubmit=\"return false\">\n      <fieldset class=\"cherrie-form-layout__group\">\n        <legend class=\"cherrie-form-layout__legend\">기본 정보</legend>\n        <p class=\"cherrie-form-layout__desc\">이름과 이메일은 다른 멤버에게 보입니다.</p>\n        <div class=\"cherrie-field\">\n          <label class=\"cherrie-field__label\" for=\"dn-name-spacious\">이름</label>\n          <input class=\"cherrie-input\" id=\"dn-name-spacious\" type=\"text\" autocomplete=\"off\">\n        </div>\n        <div class=\"cherrie-field\">\n          <label class=\"cherrie-field__label\" for=\"dn-mail-spacious\">이메일</label>\n          <input class=\"cherrie-input\" id=\"dn-mail-spacious\" type=\"email\" autocomplete=\"off\" placeholder=\"name@example.com\" aria-describedby=\"dn-mail-h-spacious\">\n          <div class=\"cherrie-field__help\" id=\"dn-mail-h-spacious\">로그인과 알림에 쓰입니다.</div>\n        </div>\n      </fieldset>\n      <fieldset class=\"cherrie-form-layout__group\">\n        <legend class=\"cherrie-form-layout__legend\">권한</legend>\n        <p class=\"cherrie-form-layout__desc\">이 멤버가 할 수 있는 일을 정합니다.</p>\n        <div class=\"cherrie-field\">\n          <label class=\"cherrie-field__label\" for=\"dn-role-spacious\">역할</label>\n          <div class=\"cherrie-select-wrap\">\n            <select class=\"cherrie-select\" id=\"dn-role-spacious\">\n              <option>편집자</option>\n              <option>관리자</option>\n              <option>보기 전용</option>\n            </select>\n            <i class=\"cherrie-icon\" data-icon=\"caret-down\"></i>\n          </div>\n        </div>\n      </fieldset>\n      <div class=\"cherrie-form-layout__actions\">\n        <button type=\"reset\" class=\"cherrie-btn cherrie-btn--text\">취소</button>\n        <button type=\"submit\" class=\"cherrie-btn cherrie-btn--primary\">저장</button>\n      </div>\n    </form>\n  </section>\n</div>",
     "shape": {
      "classes": [
       "cherrie-form-layout"
      ],
      "attrs": []
     }
    },
    "Page/쪽 머리 자리 넷과 밀도": {
     "component": "Page",
     "name": "쪽 머리 자리 넷과 밀도",
     "title": "쪽 머리 자리 넷과 밀도",
     "note": "경로 · 제목 줄(배지 · 동작) · 설명 · 메타 줄. 520px 미만에서 동작이 설명 아래로 내려간다",
     "source": "<div class=\"cherrie-page\" data-density=\"compact\">\n  <header class=\"cherrie-page-header\">\n    <nav class=\"cherrie-breadcrumb\" aria-label=\"경로 (compact)\">\n      <ol class=\"cherrie-breadcrumb__list\">\n        <li class=\"cherrie-breadcrumb__item\"><a class=\"cherrie-breadcrumb__link\" href=\"#\">주문</a><span class=\"cherrie-breadcrumb__sep\" aria-hidden=\"true\"><i class=\"cherrie-icon\" data-icon=\"caret-right\"></i></span></li>\n        <li class=\"cherrie-breadcrumb__item\"><span class=\"cherrie-breadcrumb__current\" aria-current=\"page\">목록</span></li>\n      </ol>\n    </nav>\n    <div class=\"cherrie-page-header__row\">\n      <h2 class=\"cherrie-page-header__title\">compact — 쪽 제목 20</h2>\n      <span class=\"cherrie-badge cherrie-badge--info\">미리보기</span>\n      <div class=\"cherrie-page-header__actions\">\n        <button type=\"button\" class=\"cherrie-btn cherrie-btn--secondary\">내보내기</button>\n        <button type=\"button\" class=\"cherrie-btn cherrie-btn--primary\"><i class=\"cherrie-icon\" data-icon=\"plus\"></i>새로 만들기</button>\n      </div>\n    </div>\n    <p class=\"cherrie-page-header__desc\">쪽 위 여백 24, 동작 단추 32, 쪽 머리 아래 24.</p>\n  </header>\n</div>\n<div class=\"cherrie-page\">\n  <header class=\"cherrie-page-header\">\n    <p class=\"cherrie-page-header__label\">기초</p>\n    <div class=\"cherrie-page-header__row\">\n      <h2 class=\"cherrie-page-header__title\">regular — 쪽 제목 26</h2>\n      <div class=\"cherrie-page-header__actions\">\n        <button type=\"button\" class=\"cherrie-btn cherrie-btn--secondary\">내보내기</button>\n        <button type=\"button\" class=\"cherrie-btn cherrie-btn--primary\"><i class=\"cherrie-icon\" data-icon=\"plus\"></i>새로 만들기</button>\n      </div>\n    </div>\n    <p class=\"cherrie-page-header__desc\">쪽 위 여백 32, 동작 단추 40, 쪽 머리 아래 32.</p>\n  </header>\n</div>\n<div class=\"cherrie-page\" data-density=\"spacious\">\n  <header class=\"cherrie-page-header\">\n    <p class=\"cherrie-page-header__label\">글</p>\n    <div class=\"cherrie-page-header__row\">\n      <h2 class=\"cherrie-page-header__title\">spacious — 쪽 제목 36</h2>\n    </div>\n    <p class=\"cherrie-page-header__desc\">쪽 위 여백 48, 설명 17/28. 동작은 설명 아래 줄에 둔다.</p>\n    <div class=\"cherrie-page-header__actions\">\n      <button type=\"button\" class=\"cherrie-btn cherrie-btn--primary\">구독하기</button>\n    </div>\n    <div class=\"cherrie-page-header__meta\"><span>디자인 시스템 문서</span><span aria-hidden=\"true\">·</span><time datetime=\"2026-12-07\">2026년 12월 7일</time></div>\n  </header>\n</div>",
     "shape": {
      "classes": [
       "cherrie-page",
       "cherrie-page-header"
      ],
      "attrs": []
     }
    },
    "Page/앱 틀 안의 읽는 쪽": {
     "component": "Page",
     "name": "앱 틀 안의 읽는 쪽",
     "title": "앱 틀 안의 읽는 쪽",
     "note": "AppShell + cherrie-page[data-frame=\"read\"][data-width=\"fill\"]. 쪽 안쪽 폭이 896px 이상이면 목차가 본문 폭 오른쪽 끝에 붙고, 본문 칸이 남는 폭을 받는다(오른쪽만 비지 않게)",
     "source": "<div class=\"cherrie-app-shell\" data-cherrie=\"app-shell\">\n  <a class=\"cherrie-app-shell__skip\" href=\"#pf-read-main\">본문으로 건너뛰기</a>\n  <div class=\"cherrie-app-shell__grid\">\n    <div class=\"cherrie-app-shell__side\">\n      <nav class=\"cherrie-sidebar\" data-cherrie=\"sidebar\" aria-label=\"문서 탐색\">\n        <p class=\"cherrie-sidebar__brand\">Armatura</p>\n        <div class=\"cherrie-sidebar__group\">\n          <p class=\"cherrie-sidebar__group-title\">기초</p>\n          <ul class=\"cherrie-sidebar__list\">\n            <li><a class=\"cherrie-sidebar__item\" href=\"#\"><span class=\"cherrie-sidebar__label\">색</span></a></li>\n            <li><a class=\"cherrie-sidebar__item\" href=\"#\"><span class=\"cherrie-sidebar__label\">글자</span></a></li>\n            <li><a class=\"cherrie-sidebar__item\" href=\"#\" aria-current=\"page\"><span class=\"cherrie-sidebar__label\">간격과 밀도</span></a></li>\n            <li><a class=\"cherrie-sidebar__item\" href=\"#\"><span class=\"cherrie-sidebar__label\">레이아웃</span></a></li>\n          </ul>\n        </div>\n      </nav>\n    </div>\n    <header class=\"cherrie-app-shell__top\">\n      <button type=\"button\" class=\"cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-app-shell__menu\" data-cherrie-open=\"pf-read-nav\" aria-label=\"메뉴 열기\" aria-haspopup=\"dialog\"><i class=\"cherrie-icon\" data-icon=\"list\"></i></button>\n      <div class=\"cherrie-app-shell__spacer\"></div>\n      <div class=\"cherrie-app-shell__actions\"><a class=\"cherrie-btn cherrie-btn--text\" href=\"#\">변경 기록</a></div>\n    </header>\n    <main class=\"cherrie-app-shell__main\" id=\"pf-read-main\" tabindex=\"-1\">\n      <div class=\"cherrie-page\" data-frame=\"read\" data-width=\"fill\">\n        <header class=\"cherrie-page-header\">\n          <nav class=\"cherrie-breadcrumb\" aria-label=\"경로\">\n            <ol class=\"cherrie-breadcrumb__list\">\n              <li class=\"cherrie-breadcrumb__item\"><a class=\"cherrie-breadcrumb__link\" href=\"#\">기초</a><span class=\"cherrie-breadcrumb__sep\" aria-hidden=\"true\"><i class=\"cherrie-icon\" data-icon=\"caret-right\"></i></span></li>\n              <li class=\"cherrie-breadcrumb__item\"><span class=\"cherrie-breadcrumb__current\" aria-current=\"page\">간격과 밀도</span></li>\n            </ol>\n          </nav>\n          <div class=\"cherrie-page-header__row\">\n            <h1 class=\"cherrie-page-header__title\">간격과 밀도</h1>\n          </div>\n          <p class=\"cherrie-page-header__desc\">간격은 숫자가 아니라 요소가 어느 그릇 안에 있느냐로 고른다. 사이트 최상위 요소에 data-density 하나를 달면 간격·여백·글자·조작 높이가 함께 바뀐다.</p>\n        </header>\n        <div class=\"cherrie-page__body\">\n          <section class=\"cherrie-section\" aria-labelledby=\"pf-s1\">\n            <div class=\"cherrie-section__header\">\n              <h2 class=\"cherrie-section__title\" id=\"pf-s1\">그릇이 간격을 정한다</h2>\n            </div>\n            <div class=\"cherrie-prose\">\n              <p>역할은 요소가 어느 그릇 안에 있느냐로 정해진다. 줄 안은 <code>gap-item</code>, 상자 안은 <code>gap-group</code>, 절 안은 <code>gap-block</code>, 쪽 안은 <code>gap-section</code>이다.</p>\n              <p>절 안 덩어리 사이와 쪽 안 덩어리 사이는 모든 밀도와 모든 폭에서 1:2다. 두 값이 비슷하면 모든 것이 고르게 떠서 답답해 보인다.</p>\n            </div>\n          </section>\n          <section class=\"cherrie-section\" aria-labelledby=\"pf-s2\">\n            <div class=\"cherrie-section__header\">\n              <h2 class=\"cherrie-section__title\" id=\"pf-s2\">밀도 셋</h2>\n            </div>\n            <div class=\"cherrie-table-wrap\">\n              <table class=\"cherrie-table\">\n                <caption class=\"cherrie-sr-only\">밀도별 값</caption>\n                <thead>\n                  <tr>\n                    <th scope=\"col\">값</th>\n                    <th scope=\"col\" class=\"cherrie-table__num\">compact</th>\n                    <th scope=\"col\" class=\"cherrie-table__num\">regular</th>\n                    <th scope=\"col\" class=\"cherrie-table__num\">spacious</th>\n                  </tr>\n                </thead>\n                <tbody>\n                  <tr>\n                    <td class=\"cherrie-table__primary\">절 안 / 쪽 안 간격</td>\n                    <td class=\"cherrie-table__num\">12 / 24</td>\n                    <td class=\"cherrie-table__num\">16 / 32</td>\n                    <td class=\"cherrie-table__num\">24 / 48</td>\n                  </tr>\n                  <tr>\n                    <td class=\"cherrie-table__primary\">표 행 높이</td>\n                    <td class=\"cherrie-table__num\">33</td>\n                    <td class=\"cherrie-table__num\">45</td>\n                    <td class=\"cherrie-table__num\">55</td>\n                  </tr>\n                  <tr>\n                    <td class=\"cherrie-table__primary\">본문 ↔ 옆 칸</td>\n                    <td class=\"cherrie-table__num\">32</td>\n                    <td class=\"cherrie-table__num\">48</td>\n                    <td class=\"cherrie-table__num\">64</td>\n                  </tr>\n                </tbody>\n              </table>\n            </div>\n          </section>\n          <section class=\"cherrie-section\" aria-labelledby=\"pf-s3\">\n            <div class=\"cherrie-section__header\">\n              <h2 class=\"cherrie-section__title\" id=\"pf-s3\">읽는 쪽 틀</h2>\n            </div>\n            <div class=\"cherrie-prose\">\n              <p>본문과 옆 칸을 한 묶음으로 만들어 시작선에 붙인다. 본문은 680px에서 멈추고, 옆 칸은 본문 오른쪽 끝에서 <code>gap-aside</code>만큼 떨어진다.</p>\n              <p>쪽 안쪽 폭이 896px보다 좁으면 옆 칸이 본문 위의 접힌 목차가 된다.</p>\n            </div>\n          </section>\n        </div>\n        <aside class=\"cherrie-page__aside\">\n          <nav class=\"cherrie-toc cherrie-toc--sticky\" data-cherrie=\"toc\" aria-label=\"이 쪽 목차\">\n            <p class=\"cherrie-toc__title\">이 쪽 목차</p>\n            <ol class=\"cherrie-toc__list\">\n              <li><a class=\"cherrie-toc__link\" href=\"#pf-s1\">그릇이 간격을 정한다</a></li>\n              <li><a class=\"cherrie-toc__link\" href=\"#pf-s2\">밀도 셋</a></li>\n              <li><a class=\"cherrie-toc__link\" href=\"#pf-s3\">읽는 쪽 틀</a></li>\n            </ol>\n          </nav>\n        </aside>\n      </div>\n    </main>\n  </div>\n  <dialog class=\"cherrie-overlay cherrie-overlay--drawer cherrie-app-shell__drawer\" id=\"pf-read-nav\" data-cherrie=\"drawer\" aria-label=\"문서 탐색\">\n    <section class=\"cherrie-drawer cherrie-drawer--left\">\n      <div class=\"cherrie-drawer__head\">\n        <h2 class=\"cherrie-drawer__title\">Armatura</h2>\n        <button type=\"button\" class=\"cherrie-drawer__close\" data-cherrie-close aria-label=\"메뉴 닫기\"><i class=\"cherrie-icon\" data-icon=\"x\"></i></button>\n      </div>\n      <div class=\"cherrie-drawer__body\">\n        <nav class=\"cherrie-sidebar\" data-cherrie=\"sidebar\" aria-label=\"문서 탐색\">\n          <div class=\"cherrie-sidebar__group\">\n            <p class=\"cherrie-sidebar__group-title\">기초</p>\n            <ul class=\"cherrie-sidebar__list\">\n              <li><a class=\"cherrie-sidebar__item\" href=\"#\"><span class=\"cherrie-sidebar__label\">색</span></a></li>\n              <li><a class=\"cherrie-sidebar__item\" href=\"#\"><span class=\"cherrie-sidebar__label\">글자</span></a></li>\n              <li><a class=\"cherrie-sidebar__item\" href=\"#\" aria-current=\"page\"><span class=\"cherrie-sidebar__label\">간격과 밀도</span></a></li>\n              <li><a class=\"cherrie-sidebar__item\" href=\"#\"><span class=\"cherrie-sidebar__label\">레이아웃</span></a></li>\n            </ul>\n          </div>\n        </nav>\n      </div>\n    </section>\n  </dialog>\n</div>",
     "shape": {
      "classes": [
       "cherrie-page",
       "cherrie-page-header"
      ],
      "attrs": [
       "data-frame=\"read\"",
       "data-width=\"fill\"",
       "data-cherrie=app-shell",
       "data-cherrie=sidebar",
       "data-cherrie=toc",
       "data-cherrie=drawer"
      ]
     }
    },
    "Page/상단 막대 사이트의 한 열 쪽": {
     "component": "Page",
     "name": "상단 막대 사이트의 한 열 쪽",
     "title": "상단 막대 사이트의 한 열 쪽",
     "note": "TopNav + cherrie-page(data-frame 없음 = content). 상표와 쪽 제목이 같은 세로선에서 시작한다",
     "source": "<header class=\"cherrie-top-nav\" data-cherrie=\"top-nav\">\n  <div class=\"cherrie-top-nav__inner\">\n    <button type=\"button\" class=\"cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-top-nav__toggle\" data-cherrie-open=\"pf-content-menu\" aria-label=\"메뉴 열기\" aria-haspopup=\"dialog\" aria-expanded=\"false\"><i class=\"cherrie-icon\" data-icon=\"list\"></i></button>\n    <a class=\"cherrie-top-nav__brand\" href=\"#\">Armatura</a>\n    <nav class=\"cherrie-top-nav__links\" aria-label=\"주요 메뉴\">\n      <a class=\"cherrie-top-nav__link\" href=\"#\">시작하기</a>\n      <a class=\"cherrie-top-nav__link\" href=\"#\" aria-current=\"page\">컴포넌트</a>\n      <a class=\"cherrie-top-nav__link\" href=\"#\">변경 기록</a>\n    </nav>\n  </div>\n</header>\n<main class=\"cherrie-page\">\n  <header class=\"cherrie-page-header\">\n    <div class=\"cherrie-page-header__row\">\n      <h1 class=\"cherrie-page-header__title\">배치 부품</h1>\n      <span class=\"cherrie-badge\">4</span>\n      <div class=\"cherrie-page-header__actions\">\n        <a class=\"cherrie-btn cherrie-btn--text\" href=\"#\">README 열기</a>\n        <button type=\"button\" class=\"cherrie-btn cherrie-btn--secondary\">묶음 내려받기</button>\n      </div>\n    </div>\n    <p class=\"cherrie-page-header__desc\">화면을 조립하는 틀이다. 간격은 부모의 gap 으로 주고, 요소마다 margin 을 주지 않는다.</p>\n  </header>\n  <div class=\"cherrie-grid cherrie-grid--auto\" style=\"--_min: 240px\">\n    <article class=\"cherrie-card\">\n      <h2 class=\"cherrie-card__title\">Stack</h2>\n      <div class=\"cherrie-card__body\">자식을 세로로 쌓고 간격을 부모의 gap 으로 준다.</div>\n    </article>\n    <article class=\"cherrie-card\">\n      <h2 class=\"cherrie-card__title\">Cluster</h2>\n      <div class=\"cherrie-card__body\">자식을 가로로 놓다가 폭이 모자라면 다음 줄로 내린다.</div>\n    </article>\n    <article class=\"cherrie-card\">\n      <h2 class=\"cherrie-card__title\">Grid</h2>\n      <div class=\"cherrie-card__body\">열 격자다. 열 사이는 절 안 간격이다.</div>\n    </article>\n    <article class=\"cherrie-card\">\n      <h2 class=\"cherrie-card__title\">Page</h2>\n      <div class=\"cherrie-card__body\">쪽의 여백과 큰 덩어리 사이 간격을 준다.</div>\n    </article>\n  </div>\n</main>\n<dialog class=\"cherrie-mobile-menu\" id=\"pf-content-menu\" data-cherrie=\"mobile-menu\" aria-label=\"메뉴\">\n  <div class=\"cherrie-mobile-menu__panel\">\n    <div class=\"cherrie-mobile-menu__head\">\n      <p class=\"cherrie-mobile-menu__title\">Armatura</p>\n      <button type=\"button\" class=\"cherrie-btn cherrie-btn--ghost cherrie-btn--icon\" data-cherrie-close aria-label=\"메뉴 닫기\"><i class=\"cherrie-icon\" data-icon=\"x\"></i></button>\n    </div>\n    <nav class=\"cherrie-mobile-menu__body\" aria-label=\"전체 메뉴\">\n      <ul class=\"cherrie-mobile-menu__list\">\n        <li><a class=\"cherrie-mobile-menu__link\" href=\"#\">시작하기<i class=\"cherrie-icon\" data-icon=\"caret-right\"></i></a></li>\n        <li><a class=\"cherrie-mobile-menu__link\" href=\"#\" aria-current=\"page\">컴포넌트<i class=\"cherrie-icon\" data-icon=\"caret-right\"></i></a></li>\n        <li><a class=\"cherrie-mobile-menu__link\" href=\"#\">변경 기록<i class=\"cherrie-icon\" data-icon=\"caret-right\"></i></a></li>\n      </ul>\n    </nav>\n  </div>\n</dialog>",
     "shape": {
      "classes": [
       "cherrie-page",
       "cherrie-page-header"
      ],
      "attrs": [
       "data-cherrie=top-nav",
       "data-cherrie=mobile-menu"
      ]
     }
    },
    "Page/왼쪽 탐색이 있는 문서 사이트": {
     "component": "Page",
     "name": "왼쪽 탐색이 있는 문서 사이트",
     "title": "왼쪽 탐색이 있는 문서 사이트",
     "note": "TopNav --full + cherrie-page-shell + 읽는 쪽. 탐색 항목 글자가 상표와 같은 x에서 시작한다",
     "source": "<header class=\"cherrie-top-nav cherrie-top-nav--full\" data-cherrie=\"top-nav\">\n  <div class=\"cherrie-top-nav__inner\">\n    <button type=\"button\" class=\"cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-top-nav__toggle\" data-cherrie-open=\"pf-shell-menu\" aria-label=\"메뉴 열기\" aria-haspopup=\"dialog\" aria-expanded=\"false\"><i class=\"cherrie-icon\" data-icon=\"list\"></i></button>\n    <a class=\"cherrie-top-nav__brand\" href=\"#\">Armatura</a>\n    <nav class=\"cherrie-top-nav__links\" aria-label=\"주요 메뉴\">\n      <a class=\"cherrie-top-nav__link\" href=\"#\" aria-current=\"page\">문서</a>\n      <a class=\"cherrie-top-nav__link\" href=\"#\">변경 기록</a>\n    </nav>\n  </div>\n</header>\n<div class=\"cherrie-page-shell\">\n  <nav class=\"cherrie-page-shell__nav\" aria-label=\"문서 탐색\">\n    <div class=\"cherrie-sidebar\" data-cherrie=\"sidebar\">\n      <div class=\"cherrie-sidebar__group\">\n        <p class=\"cherrie-sidebar__group-title\">시작</p>\n        <ul class=\"cherrie-sidebar__list\">\n          <li><a class=\"cherrie-sidebar__item\" href=\"#\"><span class=\"cherrie-sidebar__label\">시작하기</span></a></li>\n          <li><a class=\"cherrie-sidebar__item\" href=\"#\" aria-current=\"page\"><span class=\"cherrie-sidebar__label\">쪽 틀 고르기</span></a></li>\n          <li><a class=\"cherrie-sidebar__item\" href=\"#\"><span class=\"cherrie-sidebar__label\">밀도 고르기</span></a></li>\n        </ul>\n      </div>\n    </div>\n  </nav>\n  <main class=\"cherrie-page\" data-frame=\"read\">\n    <header class=\"cherrie-page-header\">\n      <p class=\"cherrie-page-header__label\">시작</p>\n      <div class=\"cherrie-page-header__row\">\n        <h1 class=\"cherrie-page-header__title\">쪽 틀 고르기</h1>\n      </div>\n      <p class=\"cherrie-page-header__desc\">겉 틀은 AppShell · TopNav · cherrie-page-shell 중 무엇을 쓰느냐로 정하고, 본문 배치는 data-frame 으로 고른다.</p>\n    </header>\n    <div class=\"cherrie-page__body\">\n      <section class=\"cherrie-section\" aria-labelledby=\"pf-t1\">\n        <div class=\"cherrie-section__header\">\n          <h2 class=\"cherrie-section__title\" id=\"pf-t1\">본문 배치 셋</h2>\n        </div>\n        <div class=\"cherrie-prose\">\n          <p><code>content</code>는 한 열이고 표·격자가 쪽 끝선까지 간다. <code>read</code>는 글 본문 680px와 옆 칸 240px다. <code>bands</code>는 화면 폭 띠를 쌓는다.</p>\n        </div>\n      </section>\n    </div>\n  </main>\n</div>\n<dialog class=\"cherrie-overlay cherrie-overlay--drawer\" id=\"pf-shell-menu\" data-cherrie=\"drawer\" aria-label=\"문서 탐색\">\n  <section class=\"cherrie-drawer cherrie-drawer--left\">\n    <div class=\"cherrie-drawer__head\">\n      <h2 class=\"cherrie-drawer__title\">Armatura</h2>\n      <button type=\"button\" class=\"cherrie-drawer__close\" data-cherrie-close aria-label=\"메뉴 닫기\"><i class=\"cherrie-icon\" data-icon=\"x\"></i></button>\n    </div>\n    <div class=\"cherrie-drawer__body\">\n      <nav class=\"cherrie-sidebar\" data-cherrie=\"sidebar\" aria-label=\"문서 탐색\">\n        <div class=\"cherrie-sidebar__group\">\n          <p class=\"cherrie-sidebar__group-title\">시작</p>\n          <ul class=\"cherrie-sidebar__list\">\n            <li><a class=\"cherrie-sidebar__item\" href=\"#\"><span class=\"cherrie-sidebar__label\">시작하기</span></a></li>\n            <li><a class=\"cherrie-sidebar__item\" href=\"#\" aria-current=\"page\"><span class=\"cherrie-sidebar__label\">쪽 틀 고르기</span></a></li>\n            <li><a class=\"cherrie-sidebar__item\" href=\"#\"><span class=\"cherrie-sidebar__label\">밀도 고르기</span></a></li>\n          </ul>\n        </div>\n      </nav>\n    </div>\n  </section>\n</dialog>",
     "shape": {
      "classes": [
       "cherrie-page-shell",
       "cherrie-page",
       "cherrie-page-header"
      ],
      "attrs": [
       "data-frame=\"read\"",
       "data-cherrie=top-nav",
       "data-cherrie=sidebar",
       "data-cherrie=drawer"
      ]
     }
    },
    "Page/띠 쪽": {
     "component": "Page",
     "name": "띠 쪽",
     "title": "띠 쪽",
     "note": "cherrie-page[data-frame=\"bands\"] + cherrie-band. 바탕이 같은 띠가 이어지면 둘째 띠의 위 여백을 접는다",
     "source": "<main class=\"cherrie-page\" data-frame=\"bands\">\n  <section class=\"cherrie-band\" aria-labelledby=\"pf-b1\">\n    <header class=\"cherrie-page-header\">\n      <div class=\"cherrie-page-header__row\">\n        <h2 class=\"cherrie-page-header__title\" id=\"pf-b1\">사이트 성격에 맞춘 밀도</h2>\n      </div>\n      <p class=\"cherrie-page-header__desc\">행을 훑고 고치는 업무 화면은 compact, 문서와 소비자 앱은 regular, 읽는 글과 랜딩은 spacious 다.</p>\n      <div class=\"cherrie-page-header__actions\"><a class=\"cherrie-btn cherrie-btn--primary\" href=\"#\">밀도 고르기</a></div>\n    </header>\n  </section>\n  <section class=\"cherrie-band\" aria-labelledby=\"pf-b2\">\n    <header class=\"cherrie-page-header\">\n      <div class=\"cherrie-page-header__row\">\n        <h2 class=\"cherrie-page-header__title\" id=\"pf-b2\">본문 폭은 밀도와 무관하다</h2>\n      </div>\n      <p class=\"cherrie-page-header__desc\">본문 폭(content-max 1200)과 읽는 폭(measure 680)은 세 밀도에서 같다.</p>\n    </header>\n  </section>\n  <section class=\"cherrie-band cherrie-band--subtle\" aria-labelledby=\"pf-b3\">\n    <header class=\"cherrie-page-header\">\n      <div class=\"cherrie-page-header__row\">\n        <h2 class=\"cherrie-page-header__title\" id=\"pf-b3\">44px 규칙은 밀도보다 먼저다</h2>\n      </div>\n      <p class=\"cherrie-page-header__desc\">손가락 화면과 640px 미만에서는 글자 조작 요소와 행이 44px 이상이 된다.</p>\n    </header>\n  </section>\n</main>",
     "shape": {
      "classes": [
       "cherrie-page",
       "cherrie-band",
       "cherrie-page-header",
       "cherrie-band--subtle"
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
