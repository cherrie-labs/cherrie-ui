/* build.py 가 만든 파일. 손으로 고치지 않는다 — 디자인 시스템을 바꾸면
   python3 examples/sample-site/system/build.py 를 다시 실행한다. */
window.SystemData = {
 "source": "tokens.json, components/*/README.md, components/*/preview.html 1행, examples/sample-site/<사이트>/",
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
   "usage": "원시 회색. 화면 코드에서 직접 쓰지 않고 의미 토큰이 가리킨다. 밝은 테마의 `surface-sunken`·`surface-hover`.",
   "themed": false,
   "values": {
    "light": {
     "raw": "oklch(97.2% 0.003 260)",
     "resolved": "oklch(97.2% 0.003 260)"
    },
    "dark": {
     "raw": "oklch(97.2% 0.003 260)",
     "resolved": "oklch(97.2% 0.003 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "neutral-200",
   "group": "palette-neutral",
   "usage": "원시 회색. 화면 코드에서 직접 쓰지 않고 의미 토큰이 가리킨다. 밝은 테마의 `border`·`surface-pressed`.",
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
   "usage": "앱 틀 사이드 영역 바탕. 본문 `bg`와 선 없이 면으로 가른다. 밝은 테마는 흰 본문보다 어둡고(1.10:1), 어두운 테마는 본문보다 살짝 밝다(1.04:1). 그 위 글자는 `text`·`text-2`·`text-3`, 고른 항목은 `surface`에 `shadow-xs`.",
   "themed": true,
   "values": {
    "light": {
     "raw": "oklch(96.6% 0.004 260)",
     "resolved": "oklch(96.6% 0.004 260)"
    },
    "dark": {
     "raw": "oklch(18.5% 0.011 260)",
     "resolved": "oklch(18.5% 0.011 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "bg-side-hover",
   "group": "surface",
   "usage": "`bg-side` 위 메뉴 항목에 포인터가 올라갔을 때의 바탕. `surface-hover`는 회색 사이드 위에서 거의 안 보여 따로 둔다. `bg-side`와 1.10:1 로 갈리고, `text-2`가 밝은 테마 8.97, 어두운 테마 11.04로 4.5:1 을 넘는다.",
   "themed": true,
   "values": {
    "light": {
     "raw": "oklch(93.5% 0.005 260)",
     "resolved": "oklch(93.5% 0.005 260)"
    },
    "dark": {
     "raw": "oklch(23% 0.012 260)",
     "resolved": "oklch(23% 0.012 260)"
    }
   },
   "contrast": []
  },
  {
   "name": "surface",
   "group": "surface",
   "usage": "카드·표·입력 칸·패널의 바탕. 그 위 글자는 `text`·`text-2`·`text-3`·`accent-text`.",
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
   "usage": "움푹한 면(코드 블록·읽기 전용 칸·스켈레톤·꺼진 스위치 바탕). 그 위 글자는 `text`·`text-2`.",
   "themed": true,
   "values": {
    "light": {
     "raw": "{neutral-100}",
     "resolved": "oklch(97.2% 0.003 260)"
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
   "themed": true,
   "values": {
    "light": {
     "raw": "{neutral-100}",
     "resolved": "oklch(97.2% 0.003 260)"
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
   "usage": "조작 요소의 빈 바탕: 슬라이더·진행 막대의 비어 있는 트랙, 꺼진 스위치 바탕, 스켈레톤 블록. `bg`·`surface` 위에서 1.5:1 안팎으로 보인다(어두운 테마에서 `surface-sunken`은 바탕과 거의 같아 쓰지 않는다).",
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
     "light": 3.23,
     "dark": 4.04
    },
    {
     "on": "bg-side",
     "need": 3,
     "light": 3.17,
     "dark": 4.35
    }
   ]
  },
  {
   "name": "control-selected",
   "group": "control",
   "usage": "세그먼트 컨트롤처럼 같은 틀 안에서 고른 칸의 바탕. 어두운 테마에서는 `surface`보다 두 단계 밝게 두어 틀(`surface-sunken`)과 구분된다.",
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
   "name": "text",
   "group": "text",
   "usage": "제목·본문 글자. `bg`·`bg-subtle`·`surface`·`surface-raised`·`surface-sunken`·`accent-soft` 위에서 읽는다.",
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
     "dark": 17.9
    },
    {
     "on": "bg-side-hover",
     "need": 4.5,
     "light": 14.3,
     "dark": 16.22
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
     "light": 15.97,
     "dark": 16.63
    },
    {
     "on": "surface-hover",
     "need": 4.5,
     "light": 15.97,
     "dark": 11.73
    },
    {
     "on": "accent-soft",
     "need": 4.5,
     "light": 15.97,
     "dark": 13.56
    }
   ]
  },
  {
   "name": "text-2",
   "group": "text",
   "usage": "보조 본문·설명 글자. 표 칸 글자는 `text`다. `bg`·`surface`·`surface-sunken` 위에서 4.5:1 이상.",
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
     "dark": 12.18
    },
    {
     "on": "bg-side-hover",
     "need": 4.5,
     "light": 8.97,
     "dark": 11.04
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
     "light": 10.02,
     "dark": 11.31
    },
    {
     "on": "surface-hover",
     "need": 4.5,
     "light": 10.02,
     "dark": 7.98
    },
    {
     "on": "surface-sunken",
     "need": 4.5,
     "light": 10.02,
     "dark": 11.31
    }
   ]
  },
  {
   "name": "text-3",
   "group": "text",
   "usage": "메타 정보·자리표시 글자·표 머리. `bg`·`surface` 위에서 4.5:1 이상(`surface-sunken` 위에서도).",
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
     "dark": 7.52
    },
    {
     "on": "bg-side-hover",
     "need": 4.5,
     "light": 4.75,
     "dark": 6.81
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
     "light": 5.3,
     "dark": 6.98
    },
    {
     "on": "surface-hover",
     "need": 4.5,
     "light": 5.3,
     "dark": 4.93
    }
   ]
  },
  {
   "name": "text-disabled",
   "group": "text",
   "usage": "꺼진 조작 요소의 글자. 대비 기준에서 빠지는 유일한 글자색이다(WCAG 1.4.3 예외).",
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
     "dark": 17.9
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
     "light": 15.97,
     "dark": 16.63
    }
   ]
  },
  {
   "name": "accent-hover",
   "group": "accent",
   "usage": "`accent` 바탕에 포인터가 올라갔을 때.",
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
   "themed": true,
   "values": {
    "light": {
     "raw": "{neutral-100}",
     "resolved": "oklch(97.2% 0.003 260)"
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
     "light": 15.97,
     "dark": 13.56
    },
    {
     "on": "accent-soft",
     "need": 4.5,
     "light": 15.97,
     "dark": 13.56
    }
   ]
  },
  {
   "name": "check-fill",
   "group": "accent",
   "usage": "선택 표시의 바탕: 켜진 체크박스·라디오·스위치, 슬라이더 채움, 고른 선택 카드·썸네일 테두리. `accent`와 값이 같지만 프리셋이 바꾸지 않는다 — `consumer` 프리셋에서 주 단추가 체리가 되어도 선택 표시는 잉크로 남는다. `bg` 위 3:1 이상.",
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
     "dark": 17.9
    },
    {
     "on": "bg-side-hover",
     "need": 3,
     "light": 14.3,
     "dark": 16.22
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
     "light": 15.97,
     "dark": 16.63
    },
    {
     "on": "surface-hover",
     "need": 3,
     "light": 15.97,
     "dark": 11.73
    }
   ]
  },
  {
   "name": "key",
   "group": "key",
   "usage": "브랜드 키 컬러(체리 캔디). 시선이 가야 할 강조 포인트에 쓴다: 진행 막대·선택된 탭 밑줄·지금 있는 곳의 아이콘·개수 배지·차트에서 지금(강조) 계열·새 소식 점. 넓은 면·제목·본문 글자·주 단추에는 쓰지 않는다. `bg`·`surface`·`surface-sunken`·`accent-soft` 위 3:1 이상.",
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
     "light": 3.44,
     "dark": 4.64
    },
    {
     "on": "accent-soft",
     "need": 3,
     "light": 3.44,
     "dark": 3.78
    }
   ]
  },
  {
   "name": "key-solid",
   "group": "key",
   "usage": "키 단추(`ui-btn--key`)의 바탕. 상세 화면에 하나뿐인 결정적 동작(결제하기·가입하기)에만 쓴다. 목록·설정·폼 등 일반 화면의 주 단추는 `accent`(검정)다. 그 위 글자는 `text-on-key`.",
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
   "themed": true,
   "values": {
    "light": {
     "raw": "{surface-sunken}",
     "resolved": "oklch(97.2% 0.003 260)"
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
     "light": 15.97,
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
     "light": 5.53,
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
     "light": 6.55,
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
     "light": 6.01,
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
     "light": 5.82,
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
     "light": 6.38,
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
     "light": 6.06,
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
      "usage": "랜딩 첫 제목. 한 화면에 하나만. 599px 이하 화면에서는 `display` 크기로 내린다."
     },
     {
      "name": "display",
      "fontSize": "36px",
      "lineHeight": "44px",
      "fontWeight": 700,
      "letterSpacing": "-0.03em",
      "sample": "1,284건 · 98.2%",
      "usage": "답 숫자를 담은 화면 제목(「오늘 출고할 주문 9건」)·첫 화면의 큰 숫자. 숫자에는 tabular-nums 를 켠다."
     },
     {
      "name": "heading-1",
      "fontSize": "26px",
      "lineHeight": "32px",
      "fontWeight": 700,
      "letterSpacing": "-0.02em",
      "sample": "결제 수단 관리",
      "usage": "화면 제목 h1. 500px 이하 화면의 `ui-heading--1`은 24px / 32px."
     },
     {
      "name": "heading-2",
      "fontSize": "20px",
      "lineHeight": "28px",
      "fontWeight": 700,
      "letterSpacing": "-0.02em",
      "sample": "최근 주문 12건",
      "usage": "대화상자·서랍 제목, 큰 절 제목."
     },
     {
      "name": "heading-3",
      "fontSize": "16px",
      "lineHeight": "24px",
      "fontWeight": 600,
      "letterSpacing": "-0.01em",
      "sample": "배송지 · Seoul",
      "usage": "카드 제목·상단 바 제목."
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
  "note": "4px 바탕 눈금. 화면 요소 사이는 `space-8`~`space-16`, 절 사이는 `space-32` 이상.",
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
    "usage": "카드·입력 칸의 기본 안쪽 여백, 모바일 화면 가장자리."
   },
   {
    "name": "space-20",
    "value": "20px",
    "usage": "단추 가로 안쪽 여백(lg)·묶음 사이."
   },
   {
    "name": "space-24",
    "value": "24px",
    "usage": "큰 카드·대화상자 안쪽 여백, 데스크톱 화면 가장자리."
   },
   {
    "name": "space-32",
    "value": "32px",
    "usage": "절과 절 사이."
   },
   {
    "name": "space-40",
    "value": "40px",
    "usage": "큰 묶음 사이."
   },
   {
    "name": "space-48",
    "value": "48px",
    "usage": "빈 상태 상자의 세로 여백."
   },
   {
    "name": "space-64",
    "value": "64px",
    "usage": "랜딩·첫 화면의 큰 띠 사이."
   },
   {
    "name": "page-gutter",
    "value": "var(--space-16)",
    "usage": "화면 가장자리와 본문 사이 여백. 600px 미만에서 표·목록·통계 묶음이 화면 끝까지 붙을 때 행 안쪽 여백을 이 값으로 맞춰 행 글자가 쪽 제목과 같은 선에 선다. 기본값은 `space-16`이고 `:root`에서 내려 준다."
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
    "name": "prose-max",
    "value": "640px",
    "usage": "읽는 글의 최대 폭."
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
  "tokens": [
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
 "componentGroups": [
  {
   "id": "Foundations",
   "label": "기본 요소",
   "count": 2
  },
  {
   "id": "Layout",
   "label": "배치",
   "count": 15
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
   "summary": "글자 스타일 전부를 한글·라틴·숫자로 함께 보는 견본이다. 디자인 시스템 페이지의 Typography 보기는 영어 문장만 보여 주므로 한글 확인은 이 카드로 한다.",
   "readme": true,
   "previewHeight": 2690,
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
   "summary": "사이드바·상단 막대·본문·오른쪽 상세 패널로 이루어진 앱 바깥 틀이다. 스크롤은 본문만 한다.",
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
    }
   ]
  },
  {
   "name": "Container",
   "group": "Layout",
   "summary": "본문 폭을 제한하고 가운데에 놓는 상자다. 좌우 여백은 휴대폰에서 16px, 768px 이상에서 24px다.",
   "readme": true,
   "previewHeight": 520,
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
   "name": "Tabs",
   "group": "Layout",
   "summary": "같은 자리의 내용을 바꾸는 탭. 밑줄 탭과 분할 단추 두 모양이 있다.",
   "readme": true,
   "previewHeight": 340,
   "thumb": true,
   "usedIn": [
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
   "usedIn": []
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
   "summary": "동작을 일으키는 단추. 주·키·보조·고스트·위험 다섯 변형과 세 크기, 아이콘 단추, 불러오는 중 상태가 있다.",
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
   "usedIn": [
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
   "summary": "시각을 「3분 전」처럼 읽기 쉬운 글자로 보이고 알아서 새로 고치는 `time` 요소.",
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
   "summary": "부품 예시를 보이는 틀이다. 위 막대에서 테마(밝음·어두움)와 폭(넓게·390)을 바꾸고, 예시의 코드를 펼치거나 복사한다.",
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
      "숫자는 손으로 적지 않고 화면 코드가 데이터에서 센다. 천 단위 쉼표(`1,284`), 단위는 붙여 쓴다(`10MB`, `3분 전`). 자리가 좁은 큰 수는 `Armatura.format.compact`로 줄인다 — 한국어 화면은 `1.2만`·`3.5억`, 영어 화면은 `1.2K`·`2.5M`. 표처럼 정확한 값을 견줘야 하는 자리에서는 줄이지 않는다.",
      "날짜·시각은 한 제품 안에서 한 꼴로 통일하고, 한 함수에서 만든다. 기본 스타일의 꼴은 `10-15 16:46`(월-일 시:분), 연도가 필요한 기록에서만 `2026-10-15 16:46`이다.",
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
      "exists": false
     },
     {
      "key": "principles",
      "href": "principles.html",
      "label": "원칙",
      "exists": true
     }
    ],
    "components": false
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
      "exists": false
     },
     {
      "key": "foundations-type",
      "href": "foundations-type.html",
      "label": "글자",
      "exists": false
     },
     {
      "key": "foundations-space",
      "href": "foundations-space.html",
      "label": "간격",
      "exists": false
     },
     {
      "key": "foundations-radius",
      "href": "foundations-radius.html",
      "label": "모서리",
      "exists": false
     },
     {
      "key": "foundations-shadow",
      "href": "foundations-shadow.html",
      "label": "그림자",
      "exists": false
     },
     {
      "key": "foundations-motion",
      "href": "foundations-motion.html",
      "label": "움직임",
      "exists": false
     },
     {
      "key": "foundations-icons",
      "href": "foundations-icons.html",
      "label": "아이콘",
      "exists": false
     },
     {
      "key": "foundations-layout",
      "href": "foundations-layout.html",
      "label": "레이아웃",
      "exists": false
     },
     {
      "key": "foundations-accessibility",
      "href": "foundations-accessibility.html",
      "label": "접근성",
      "exists": false
     }
    ],
    "components": false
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
    "components": true
   },
   {
    "id": "guides",
    "label": "",
    "items": [
     {
      "key": "patterns",
      "href": "patterns.html",
      "label": "패턴",
      "exists": false
     },
     {
      "key": "content",
      "href": "content.html",
      "label": "문구",
      "exists": false
     },
     {
      "key": "changelog",
      "href": "changelog.html",
      "label": "변경 기록",
      "exists": false
     },
     {
      "key": "contributing",
      "href": "contributing.html",
      "label": "기여",
      "exists": false
     }
    ],
    "components": false
   }
  ]
 },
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
    "name": "Grid",
    "group": "배치",
    "hint": "열 격자다."
   },
   {
    "name": "Link",
    "group": "배치",
    "hint": "글 안에서 다른 곳으로 이어 주는 링크."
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
    "hint": "시각을 「3분 전」처럼 읽기 쉬운 글자로 보이고 알아서 새로 고치는 time 요소."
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
  "tokens": [
   {
    "name": "neutral-0",
    "kind": "색",
    "hint": "원시 회색.",
    "href": "tokens.html#token-neutral-0"
   },
   {
    "name": "neutral-50",
    "kind": "색",
    "hint": "원시 회색.",
    "href": "tokens.html#token-neutral-50"
   },
   {
    "name": "neutral-100",
    "kind": "색",
    "hint": "원시 회색.",
    "href": "tokens.html#token-neutral-100"
   },
   {
    "name": "neutral-200",
    "kind": "색",
    "hint": "원시 회색.",
    "href": "tokens.html#token-neutral-200"
   },
   {
    "name": "neutral-300",
    "kind": "색",
    "hint": "원시 회색.",
    "href": "tokens.html#token-neutral-300"
   },
   {
    "name": "neutral-400",
    "kind": "색",
    "hint": "원시 회색.",
    "href": "tokens.html#token-neutral-400"
   },
   {
    "name": "neutral-500",
    "kind": "색",
    "hint": "원시 회색.",
    "href": "tokens.html#token-neutral-500"
   },
   {
    "name": "neutral-600",
    "kind": "색",
    "hint": "원시 회색.",
    "href": "tokens.html#token-neutral-600"
   },
   {
    "name": "neutral-700",
    "kind": "색",
    "hint": "원시 회색.",
    "href": "tokens.html#token-neutral-700"
   },
   {
    "name": "neutral-750",
    "kind": "색",
    "hint": "밝은 테마의 보조 글자(text-2)와 어두운 테마의 border.",
    "href": "tokens.html#token-neutral-750"
   },
   {
    "name": "neutral-800",
    "kind": "색",
    "hint": "원시 회색.",
    "href": "tokens.html#token-neutral-800"
   },
   {
    "name": "neutral-850",
    "kind": "색",
    "hint": "원시 회색.",
    "href": "tokens.html#token-neutral-850"
   },
   {
    "name": "neutral-900",
    "kind": "색",
    "hint": "원시 회색.",
    "href": "tokens.html#token-neutral-900"
   },
   {
    "name": "neutral-950",
    "kind": "색",
    "hint": "원시 회색.",
    "href": "tokens.html#token-neutral-950"
   },
   {
    "name": "brand-50",
    "kind": "색",
    "hint": "원시 브랜드 색(기본 스타일: 체리 캔디).",
    "href": "tokens.html#token-brand-50"
   },
   {
    "name": "brand-100",
    "kind": "색",
    "hint": "원시 브랜드 색(기본 스타일: 체리 캔디).",
    "href": "tokens.html#token-brand-100"
   },
   {
    "name": "brand-200",
    "kind": "색",
    "hint": "원시 브랜드 색(기본 스타일: 체리 캔디).",
    "href": "tokens.html#token-brand-200"
   },
   {
    "name": "brand-300",
    "kind": "색",
    "hint": "원시 브랜드 색(기본 스타일: 체리 캔디).",
    "href": "tokens.html#token-brand-300"
   },
   {
    "name": "brand-400",
    "kind": "색",
    "hint": "원시 브랜드 색(기본 스타일: 체리 캔디).",
    "href": "tokens.html#token-brand-400"
   },
   {
    "name": "brand-500",
    "kind": "색",
    "hint": "원시 브랜드 색(기본 스타일: 체리 캔디).",
    "href": "tokens.html#token-brand-500"
   },
   {
    "name": "brand-600",
    "kind": "색",
    "hint": "원시 브랜드 색(기본 스타일: 체리 캔디).",
    "href": "tokens.html#token-brand-600"
   },
   {
    "name": "brand-700",
    "kind": "색",
    "hint": "원시 브랜드 색(기본 스타일: 체리 캔디).",
    "href": "tokens.html#token-brand-700"
   },
   {
    "name": "brand-800",
    "kind": "색",
    "hint": "원시 브랜드 색(기본 스타일: 체리 캔디).",
    "href": "tokens.html#token-brand-800"
   },
   {
    "name": "brand-900",
    "kind": "색",
    "hint": "원시 브랜드 색(기본 스타일: 체리 캔디).",
    "href": "tokens.html#token-brand-900"
   },
   {
    "name": "bg",
    "kind": "색",
    "hint": "페이지 바탕.",
    "href": "tokens.html#token-bg"
   },
   {
    "name": "bg-subtle",
    "kind": "색",
    "hint": "페이지의 두 번째 바탕(사이드바·설정 화면 바깥).",
    "href": "tokens.html#token-bg-subtle"
   },
   {
    "name": "bg-side",
    "kind": "색",
    "hint": "앱 틀 사이드 영역 바탕.",
    "href": "tokens.html#token-bg-side"
   },
   {
    "name": "bg-side-hover",
    "kind": "색",
    "hint": "bg-side 위 메뉴 항목에 포인터가 올라갔을 때의 바탕.",
    "href": "tokens.html#token-bg-side-hover"
   },
   {
    "name": "surface",
    "kind": "색",
    "hint": "카드·표·입력 칸·패널의 바탕.",
    "href": "tokens.html#token-surface"
   },
   {
    "name": "surface-raised",
    "kind": "색",
    "hint": "떠 있는 면(대화상자·메뉴·토스트)의 바탕.",
    "href": "tokens.html#token-surface-raised"
   },
   {
    "name": "surface-sunken",
    "kind": "색",
    "hint": "움푹한 면(코드 블록·읽기 전용 칸·스켈레톤·꺼진 스위치 바탕).",
    "href": "tokens.html#token-surface-sunken"
   },
   {
    "name": "surface-hover",
    "kind": "색",
    "hint": "누를 수 있는 행·고스트 단추에 포인터가 올라갔을 때의 바탕.",
    "href": "tokens.html#token-surface-hover"
   },
   {
    "name": "surface-pressed",
    "kind": "색",
    "hint": "누를 수 있는 행·고스트 단추를 누르고 있는 동안의 바탕.",
    "href": "tokens.html#token-surface-pressed"
   },
   {
    "name": "border",
    "kind": "색",
    "hint": "카드·입력 묶음 틀·표 바깥 틀·표 머리 아래 선처럼 묶음의 경계인 1px 선.",
    "href": "tokens.html#token-border"
   },
   {
    "name": "border-subtle",
    "kind": "색",
    "hint": "묶음 안의 옅은 선: 표 행 사이·목록 구분선·차트 격자선·요약 칸 사이.",
    "href": "tokens.html#token-border-subtle"
   },
   {
    "name": "border-strong",
    "kind": "색",
    "hint": "border보다 한 단계 진한 구분선.",
    "href": "tokens.html#token-border-strong"
   },
   {
    "name": "border-hover",
    "kind": "색",
    "hint": "조작 요소에 포인터가 올라갔을 때의 테두리.",
    "href": "tokens.html#token-border-hover"
   },
   {
    "name": "control-track",
    "kind": "색",
    "hint": "조작 요소의 빈 바탕: 슬라이더·진행 막대의 비어 있는 트랙, 꺼진 스위치 바탕, 스켈레톤 블록.",
    "href": "tokens.html#token-control-track"
   },
   {
    "name": "control-knob",
    "kind": "색",
    "hint": "스위치·슬라이더 손잡이.",
    "href": "tokens.html#token-control-knob"
   },
   {
    "name": "control-border",
    "kind": "색",
    "hint": "누르거나 입력하는 요소의 테두리: 입력 칸·선택 상자·OTP 칸·숫자 입력 칸·보조 단추·칩·토글·「+N」 더보기·파일 올리기 점선.",
    "href": "tokens.html#token-control-border"
   },
   {
    "name": "check-border",
    "kind": "색",
    "hint": "체크박스·라디오·스위치 트랙·슬라이더 손잡이처럼 테두리가 곧 모양인 표식의 꺼진 윤곽.",
    "href": "tokens.html#token-check-border"
   },
   {
    "name": "control-selected",
    "kind": "색",
    "hint": "세그먼트 컨트롤처럼 같은 틀 안에서 고른 칸의 바탕.",
    "href": "tokens.html#token-control-selected"
   },
   {
    "name": "text",
    "kind": "색",
    "hint": "제목·본문 글자.",
    "href": "tokens.html#token-text"
   },
   {
    "name": "text-2",
    "kind": "색",
    "hint": "보조 본문·설명 글자.",
    "href": "tokens.html#token-text-2"
   },
   {
    "name": "text-3",
    "kind": "색",
    "hint": "메타 정보·자리표시 글자·표 머리.",
    "href": "tokens.html#token-text-3"
   },
   {
    "name": "text-disabled",
    "kind": "색",
    "hint": "꺼진 조작 요소의 글자.",
    "href": "tokens.html#token-text-disabled"
   },
   {
    "name": "text-on-accent",
    "kind": "색",
    "hint": "accent 바탕(주 단추) 위의 글자와 아이콘.",
    "href": "tokens.html#token-text-on-accent"
   },
   {
    "name": "accent",
    "kind": "색",
    "hint": "주 동작 색(기본 스타일: 검정).",
    "href": "tokens.html#token-accent"
   },
   {
    "name": "accent-hover",
    "kind": "색",
    "hint": "accent 바탕에 포인터가 올라갔을 때.",
    "href": "tokens.html#token-accent-hover"
   },
   {
    "name": "accent-pressed",
    "kind": "색",
    "hint": "accent 바탕을 누르고 있는 동안.",
    "href": "tokens.html#token-accent-pressed"
   },
   {
    "name": "accent-soft",
    "kind": "색",
    "hint": "선택된 행·선택된 메뉴 항목·내 말풍선의 옅은 바탕(회색).",
    "href": "tokens.html#token-accent-soft"
   },
   {
    "name": "accent-soft-hover",
    "kind": "색",
    "hint": "accent-soft 바탕에 포인터가 올라갔을 때.",
    "href": "tokens.html#token-accent-soft-hover"
   },
   {
    "name": "accent-text",
    "kind": "색",
    "hint": "링크·선택된 탭 글자·강조 숫자.",
    "href": "tokens.html#token-accent-text"
   },
   {
    "name": "check-fill",
    "kind": "색",
    "hint": "선택 표시의 바탕: 켜진 체크박스·라디오·스위치, 슬라이더 채움, 고른 선택 카드·썸네일 테두리.",
    "href": "tokens.html#token-check-fill"
   },
   {
    "name": "check-mark",
    "kind": "색",
    "hint": "check-fill 위의 체크 모양과 라디오 점.",
    "href": "tokens.html#token-check-mark"
   },
   {
    "name": "focus-ring",
    "kind": "색",
    "hint": "키보드 포커스 윤곽선 2px, 오프셋 2px.",
    "href": "tokens.html#token-focus-ring"
   },
   {
    "name": "key",
    "kind": "색",
    "hint": "브랜드 키 컬러(체리 캔디).",
    "href": "tokens.html#token-key"
   },
   {
    "name": "key-solid",
    "kind": "색",
    "hint": "키 단추(ui-btn--key)의 바탕.",
    "href": "tokens.html#token-key-solid"
   },
   {
    "name": "key-solid-hover",
    "kind": "색",
    "hint": "key-solid 바탕에 포인터가 올라갔을 때.",
    "href": "tokens.html#token-key-solid-hover"
   },
   {
    "name": "key-solid-pressed",
    "kind": "색",
    "hint": "key-solid 바탕을 누르고 있는 동안.",
    "href": "tokens.html#token-key-solid-pressed"
   },
   {
    "name": "text-on-key",
    "kind": "색",
    "hint": "key-solid 바탕 위의 글자와 아이콘.",
    "href": "tokens.html#token-text-on-key"
   },
   {
    "name": "key-text",
    "kind": "색",
    "hint": "키 컬러 글자.",
    "href": "tokens.html#token-key-text"
   },
   {
    "name": "focus-ring-danger",
    "kind": "색",
    "hint": "오류 문맥(aria-invalid=\"true\" 칸, 그 칸을 바로 담은 틀, 오류 알림 상자) 안의 포커스 윤곽선.",
    "href": "tokens.html#token-focus-ring-danger"
   },
   {
    "name": "success",
    "kind": "색",
    "hint": "상태 success(성공·완료·정상)의 진한 색.",
    "href": "tokens.html#token-success"
   },
   {
    "name": "success-soft",
    "kind": "색",
    "hint": "상태 success의 옅은 바탕(배지·알림 상자).",
    "href": "tokens.html#token-success-soft"
   },
   {
    "name": "success-text",
    "kind": "색",
    "hint": "상태 success의 글자.",
    "href": "tokens.html#token-success-text"
   },
   {
    "name": "warning",
    "kind": "색",
    "hint": "상태 warning(주의·기다림·검토 필요)의 진한 색.",
    "href": "tokens.html#token-warning"
   },
   {
    "name": "warning-soft",
    "kind": "색",
    "hint": "상태 warning의 옅은 바탕(배지·알림 상자).",
    "href": "tokens.html#token-warning-soft"
   },
   {
    "name": "warning-text",
    "kind": "색",
    "hint": "상태 warning의 글자.",
    "href": "tokens.html#token-warning-text"
   },
   {
    "name": "danger",
    "kind": "색",
    "hint": "상태 danger(막힘·실패·되돌릴 수 없는 동작)의 진한 색.",
    "href": "tokens.html#token-danger"
   },
   {
    "name": "danger-hover",
    "kind": "색",
    "hint": "위험 단추(danger 바탕)에 포인터가 올라갔을 때.",
    "href": "tokens.html#token-danger-hover"
   },
   {
    "name": "danger-pressed",
    "kind": "색",
    "hint": "위험 단추를 누르고 있는 동안.",
    "href": "tokens.html#token-danger-pressed"
   },
   {
    "name": "text-on-danger",
    "kind": "색",
    "hint": "danger·danger-hover·danger-pressed 바탕(위험 단추) 위의 글자와 아이콘.",
    "href": "tokens.html#token-text-on-danger"
   },
   {
    "name": "danger-soft",
    "kind": "색",
    "hint": "상태 danger의 옅은 바탕(배지·알림 상자).",
    "href": "tokens.html#token-danger-soft"
   },
   {
    "name": "danger-text",
    "kind": "색",
    "hint": "상태 danger의 글자.",
    "href": "tokens.html#token-danger-text"
   },
   {
    "name": "info",
    "kind": "색",
    "hint": "상태 info(진행 중·안내·새 소식)의 진한 색.",
    "href": "tokens.html#token-info"
   },
   {
    "name": "success-fill",
    "kind": "색",
    "hint": "상태 success(끝났다)를 넓게 칠하는 채움 색.",
    "href": "tokens.html#token-success-fill"
   },
   {
    "name": "info-fill",
    "kind": "색",
    "hint": "상태 info(진행 중이다)를 넓게 칠하는 채움 색.",
    "href": "tokens.html#token-info-fill"
   },
   {
    "name": "warning-fill",
    "kind": "색",
    "hint": "상태 warning(답·확인을 기다린다)를 넓게 칠하는 채움 색.",
    "href": "tokens.html#token-warning-fill"
   },
   {
    "name": "danger-fill",
    "kind": "색",
    "hint": "상태 danger(막혔다)를 넓게 칠하는 채움 색.",
    "href": "tokens.html#token-danger-fill"
   },
   {
    "name": "info-soft",
    "kind": "색",
    "hint": "상태 info의 옅은 바탕(배지·알림 상자).",
    "href": "tokens.html#token-info-soft"
   },
   {
    "name": "info-text",
    "kind": "색",
    "hint": "상태 info의 글자.",
    "href": "tokens.html#token-info-text"
   },
   {
    "name": "overlay",
    "kind": "색",
    "hint": "대화상자·서랍 뒤를 덮는 막.",
    "href": "tokens.html#token-overlay"
   },
   {
    "name": "tooltip-bg",
    "kind": "색",
    "hint": "툴팁 바탕.",
    "href": "tokens.html#token-tooltip-bg"
   },
   {
    "name": "tooltip-text",
    "kind": "색",
    "hint": "tooltip-bg 위의 글자.",
    "href": "tokens.html#token-tooltip-text"
   },
   {
    "name": "data-1",
    "kind": "색",
    "hint": "차트 계열 1번(파랑).",
    "href": "tokens.html#token-data-1"
   },
   {
    "name": "data-2",
    "kind": "색",
    "hint": "차트 계열 2번(주황).",
    "href": "tokens.html#token-data-2"
   },
   {
    "name": "data-3",
    "kind": "색",
    "hint": "차트 계열 3번(청록).",
    "href": "tokens.html#token-data-3"
   },
   {
    "name": "data-4",
    "kind": "색",
    "hint": "차트 계열 4번(노랑).",
    "href": "tokens.html#token-data-4"
   },
   {
    "name": "data-5",
    "kind": "색",
    "hint": "차트 계열 5번(자홍).",
    "href": "tokens.html#token-data-5"
   },
   {
    "name": "data-6",
    "kind": "색",
    "hint": "차트 계열 6번(초록).",
    "href": "tokens.html#token-data-6"
   },
   {
    "name": "data-7",
    "kind": "색",
    "hint": "차트 계열 7번(보라).",
    "href": "tokens.html#token-data-7"
   },
   {
    "name": "data-8",
    "kind": "색",
    "hint": "차트 계열 8번(빨강).",
    "href": "tokens.html#token-data-8"
   },
   {
    "name": "data-other",
    "kind": "색",
    "hint": "차트의 「기타」 묶음.",
    "href": "tokens.html#token-data-other"
   },
   {
    "name": "data-seq-1",
    "kind": "색",
    "hint": "순서형(크기) 색 1단계 — 한 색상(파랑) 안에서 옅은 것→진한 것.",
    "href": "tokens.html#token-data-seq-1"
   },
   {
    "name": "data-seq-2",
    "kind": "색",
    "hint": "순서형(크기) 색 2단계 — 한 색상(파랑) 안에서 옅은 것→진한 것.",
    "href": "tokens.html#token-data-seq-2"
   },
   {
    "name": "data-seq-3",
    "kind": "색",
    "hint": "순서형(크기) 색 3단계 — 한 색상(파랑) 안에서 옅은 것→진한 것.",
    "href": "tokens.html#token-data-seq-3"
   },
   {
    "name": "data-seq-4",
    "kind": "색",
    "hint": "순서형(크기) 색 4단계 — 한 색상(파랑) 안에서 옅은 것→진한 것.",
    "href": "tokens.html#token-data-seq-4"
   },
   {
    "name": "data-seq-5",
    "kind": "색",
    "hint": "순서형(크기) 색 5단계 — 한 색상(파랑) 안에서 옅은 것→진한 것.",
    "href": "tokens.html#token-data-seq-5"
   },
   {
    "name": "data-div-neg",
    "kind": "색",
    "hint": "발산형(양·음) 차트의 음의 극(주황).",
    "href": "tokens.html#token-data-div-neg"
   },
   {
    "name": "data-div-mid",
    "kind": "색",
    "hint": "발산형 차트의 가운데(0) 회색.",
    "href": "tokens.html#token-data-div-mid"
   },
   {
    "name": "data-div-pos",
    "kind": "색",
    "hint": "발산형 차트의 양의 극(파랑).",
    "href": "tokens.html#token-data-div-pos"
   },
   {
    "name": "code-bg",
    "kind": "색",
    "hint": "코드 블록 바탕.",
    "href": "tokens.html#token-code-bg"
   },
   {
    "name": "code-text",
    "kind": "색",
    "hint": "코드의 기본 글자(변수·괄호).",
    "href": "tokens.html#token-code-text"
   },
   {
    "name": "code-comment",
    "kind": "색",
    "hint": "주석.",
    "href": "tokens.html#token-code-comment"
   },
   {
    "name": "code-keyword",
    "kind": "색",
    "hint": "예약어(if·return·const).",
    "href": "tokens.html#token-code-keyword"
   },
   {
    "name": "code-string",
    "kind": "색",
    "hint": "문자열.",
    "href": "tokens.html#token-code-string"
   },
   {
    "name": "code-number",
    "kind": "색",
    "hint": "숫자·상수·불리언.",
    "href": "tokens.html#token-code-number"
   },
   {
    "name": "code-function",
    "kind": "색",
    "hint": "함수·메서드 이름.",
    "href": "tokens.html#token-code-function"
   },
   {
    "name": "code-type",
    "kind": "색",
    "hint": "타입·클래스·태그 이름.",
    "href": "tokens.html#token-code-type"
   },
   {
    "name": "code-line-highlight",
    "kind": "색",
    "hint": "강조한 줄의 바탕.",
    "href": "tokens.html#token-code-line-highlight"
   },
   {
    "name": "code-added-bg",
    "kind": "색",
    "hint": "diff 에서 더한 줄 바탕.",
    "href": "tokens.html#token-code-added-bg"
   },
   {
    "name": "code-removed-bg",
    "kind": "색",
    "hint": "diff 에서 지운 줄 바탕.",
    "href": "tokens.html#token-code-removed-bg"
   },
   {
    "name": "font-sans",
    "kind": "글꼴",
    "hint": "",
    "href": "tokens.html#token-font-sans"
   },
   {
    "name": "font-display",
    "kind": "글꼴",
    "hint": "",
    "href": "tokens.html#token-font-display"
   },
   {
    "name": "font-mono",
    "kind": "글꼴",
    "hint": "",
    "href": "tokens.html#token-font-mono"
   },
   {
    "name": "type-display-lg",
    "kind": "글자 스타일",
    "hint": "랜딩 첫 제목.",
    "href": "tokens.html#token-type-display-lg"
   },
   {
    "name": "type-display",
    "kind": "글자 스타일",
    "hint": "답 숫자를 담은 화면 제목(「오늘 출고할 주문 9건」)·첫 화면의 큰 숫자.",
    "href": "tokens.html#token-type-display"
   },
   {
    "name": "type-heading-1",
    "kind": "글자 스타일",
    "hint": "화면 제목 h1.",
    "href": "tokens.html#token-type-heading-1"
   },
   {
    "name": "type-heading-2",
    "kind": "글자 스타일",
    "hint": "대화상자·서랍 제목, 큰 절 제목.",
    "href": "tokens.html#token-type-heading-2"
   },
   {
    "name": "type-heading-3",
    "kind": "글자 스타일",
    "hint": "카드 제목·상단 바 제목.",
    "href": "tokens.html#token-type-heading-3"
   },
   {
    "name": "type-stat",
    "kind": "글자 스타일",
    "hint": "요약 타일 숫자.",
    "href": "tokens.html#token-type-stat"
   },
   {
    "name": "type-title",
    "kind": "글자 스타일",
    "hint": "입력 칸 글자·체크와 스위치 라벨·큰 단추·목록 상자 항목.",
    "href": "tokens.html#token-type-title"
   },
   {
    "name": "type-section-title",
    "kind": "글자 스타일",
    "hint": "절 제목·차트 제목·알림 상자 제목.",
    "href": "tokens.html#token-type-section-title"
   },
   {
    "name": "type-body-lg",
    "kind": "글자 스타일",
    "hint": "읽는 글(도움말·약관·글 본문).",
    "href": "tokens.html#token-type-body-lg"
   },
   {
    "name": "type-body",
    "kind": "글자 스타일",
    "hint": "기본 본문·입력 칸 글자.",
    "href": "tokens.html#token-type-body"
   },
   {
    "name": "type-body-sm",
    "kind": "글자 스타일",
    "hint": "표 셀·도움말·보조 설명.",
    "href": "tokens.html#token-type-body-sm"
   },
   {
    "name": "type-label",
    "kind": "글자 스타일",
    "hint": "입력 칸 이름·단추 글자·탭 글자.",
    "href": "tokens.html#token-type-label"
   },
   {
    "name": "type-label-sm",
    "kind": "글자 스타일",
    "hint": "배지·태그·작은 단추 글자.",
    "href": "tokens.html#token-type-label-sm"
   },
   {
    "name": "type-caption",
    "kind": "글자 스타일",
    "hint": "시각·메타 정보·각주.",
    "href": "tokens.html#token-type-caption"
   },
   {
    "name": "type-overline",
    "kind": "글자 스타일",
    "hint": "요약 타일 라벨·절 머리 위 작은 글자·메뉴 묶음 이름.",
    "href": "tokens.html#token-type-overline"
   },
   {
    "name": "type-numeric",
    "kind": "글자 스타일",
    "hint": "표 안 비율·건수·금액처럼 자릿수를 맞추는 숫자.",
    "href": "tokens.html#token-type-numeric"
   },
   {
    "name": "type-code",
    "kind": "글자 스타일",
    "hint": "인라인 코드·식별자·키 값.",
    "href": "tokens.html#token-type-code"
   },
   {
    "name": "space-0",
    "kind": "간격",
    "hint": "붙여 쌓는 자리(버튼 묶음의 이음매).",
    "href": "tokens.html#token-space-0"
   },
   {
    "name": "space-2",
    "kind": "간격",
    "hint": "아이콘과 배지 숫자 사이처럼 가장 좁은 틈.",
    "href": "tokens.html#token-space-2"
   },
   {
    "name": "space-4",
    "kind": "간격",
    "hint": "아이콘과 글자 사이·배지 안쪽 세로.",
    "href": "tokens.html#token-space-4"
   },
   {
    "name": "space-6",
    "kind": "간격",
    "hint": "칩·배지 안 점과 글자 사이.",
    "href": "tokens.html#token-space-6"
   },
   {
    "name": "space-8",
    "kind": "간격",
    "hint": "단추 사이·칩 사이·작은 카드 안 요소 사이.",
    "href": "tokens.html#token-space-8"
   },
   {
    "name": "space-10",
    "kind": "간격",
    "hint": "목록 행 안 열 사이.",
    "href": "tokens.html#token-space-10"
   },
   {
    "name": "space-12",
    "kind": "간격",
    "hint": "단추 가로 안쪽 여백(sm)·목록 행 세로 여백.",
    "href": "tokens.html#token-space-12"
   },
   {
    "name": "space-16",
    "kind": "간격",
    "hint": "카드·입력 칸의 기본 안쪽 여백, 모바일 화면 가장자리.",
    "href": "tokens.html#token-space-16"
   },
   {
    "name": "space-20",
    "kind": "간격",
    "hint": "단추 가로 안쪽 여백(lg)·묶음 사이.",
    "href": "tokens.html#token-space-20"
   },
   {
    "name": "space-24",
    "kind": "간격",
    "hint": "큰 카드·대화상자 안쪽 여백, 데스크톱 화면 가장자리.",
    "href": "tokens.html#token-space-24"
   },
   {
    "name": "space-32",
    "kind": "간격",
    "hint": "절과 절 사이.",
    "href": "tokens.html#token-space-32"
   },
   {
    "name": "space-40",
    "kind": "간격",
    "hint": "큰 묶음 사이.",
    "href": "tokens.html#token-space-40"
   },
   {
    "name": "space-48",
    "kind": "간격",
    "hint": "빈 상태 상자의 세로 여백.",
    "href": "tokens.html#token-space-48"
   },
   {
    "name": "space-64",
    "kind": "간격",
    "hint": "랜딩·첫 화면의 큰 띠 사이.",
    "href": "tokens.html#token-space-64"
   },
   {
    "name": "page-gutter",
    "kind": "간격",
    "hint": "화면 가장자리와 본문 사이 여백.",
    "href": "tokens.html#token-page-gutter"
   },
   {
    "name": "radius-none",
    "kind": "모서리",
    "hint": "표 안 셀·화면 끝에 붙는 띠.",
    "href": "tokens.html#token-radius-none"
   },
   {
    "name": "radius-xs",
    "kind": "모서리",
    "hint": "체크박스·인라인 코드·키보드 키·툴팁.",
    "href": "tokens.html#token-radius-xs"
   },
   {
    "name": "radius-sm",
    "kind": "모서리",
    "hint": "배지·태그·작은 단추.",
    "href": "tokens.html#token-radius-sm"
   },
   {
    "name": "radius-md",
    "kind": "모서리",
    "hint": "단추·입력 칸·선택 상자·목록 행·메뉴 항목.",
    "href": "tokens.html#token-radius-md"
   },
   {
    "name": "radius-lg",
    "kind": "모서리",
    "hint": "카드·표 바깥틀·알림 상자·토스트.",
    "href": "tokens.html#token-radius-lg"
   },
   {
    "name": "radius-xl",
    "kind": "모서리",
    "hint": "대화상자·떠 있는 패널·바텀시트 윗모서리.",
    "href": "tokens.html#token-radius-xl"
   },
   {
    "name": "radius-full",
    "kind": "모서리",
    "hint": "스위치·아바타·알약 필터·개수 배지.",
    "href": "tokens.html#token-radius-full"
   },
   {
    "name": "shadow-xs",
    "kind": "그림자",
    "hint": "바탕 바로 위 한 단계.",
    "href": "tokens.html#token-shadow-xs"
   },
   {
    "name": "shadow-sm",
    "kind": "그림자",
    "hint": "눌리는 카드가 hover일 때 더한다.",
    "href": "tokens.html#token-shadow-sm"
   },
   {
    "name": "shadow-md",
    "kind": "그림자",
    "hint": "메뉴·선택 목록·툴팁·토스트처럼 화면 위에 잠깐 뜨는 것.",
    "href": "tokens.html#token-shadow-md"
   },
   {
    "name": "shadow-lg",
    "kind": "그림자",
    "hint": "대화상자·서랍처럼 막 위에 뜨는 것.",
    "href": "tokens.html#token-shadow-lg"
   },
   {
    "name": "photo-ring",
    "kind": "그림자",
    "hint": "사진 안쪽 1px 고리.",
    "href": "tokens.html#token-photo-ring"
   },
   {
    "name": "control-xs",
    "kind": "크기",
    "hint": "가장 작은 단추·필터 칩 높이.",
    "href": "tokens.html#token-control-xs"
   },
   {
    "name": "control-sm",
    "kind": "크기",
    "hint": "작은 단추·입력 칸 높이(표 안, 도구 막대).",
    "href": "tokens.html#token-control-sm"
   },
   {
    "name": "control-md",
    "kind": "크기",
    "hint": "기본 단추·입력 칸·선택 상자 높이.",
    "href": "tokens.html#token-control-md"
   },
   {
    "name": "control-lg",
    "kind": "크기",
    "hint": "큰 단추 높이(모바일 주 동작).",
    "href": "tokens.html#token-control-lg"
   },
   {
    "name": "bar",
    "kind": "크기",
    "hint": "머리 막대 높이.",
    "href": "tokens.html#token-bar"
   },
   {
    "name": "icon-sm",
    "kind": "크기",
    "hint": "단추·입력 칸 안 아이콘.",
    "href": "tokens.html#token-icon-sm"
   },
   {
    "name": "icon-md",
    "kind": "크기",
    "hint": "기본 아이콘·알림 상자 아이콘.",
    "href": "tokens.html#token-icon-md"
   },
   {
    "name": "icon-lg",
    "kind": "크기",
    "hint": "헤더·내비게이션 아이콘.",
    "href": "tokens.html#token-icon-lg"
   },
   {
    "name": "content-max",
    "kind": "크기",
    "hint": "본문 영역 최대 폭.",
    "href": "tokens.html#token-content-max"
   },
   {
    "name": "prose-max",
    "kind": "크기",
    "hint": "읽는 글의 최대 폭.",
    "href": "tokens.html#token-prose-max"
   },
   {
    "name": "duration-stagger",
    "kind": "움직임 길이",
    "hint": "목록·글자를 하나씩 들일 때 항목마다 더하는 간격.",
    "href": "tokens.html#token-duration-stagger"
   },
   {
    "name": "duration-micro",
    "kind": "움직임 길이",
    "hint": "툴팁 나타나기 전 지연, 흔들림 한 토막, 큰 목록의 간격.",
    "href": "tokens.html#token-duration-micro"
   },
   {
    "name": "duration-quick",
    "kind": "움직임 길이",
    "hint": "대화상자·메뉴 닫힘, 글자 바꿈, 툴팁 나타남, 색 전환, 체크박스 채움.",
    "href": "tokens.html#token-duration-quick"
   },
   {
    "name": "duration-fast",
    "kind": "움직임 길이",
    "hint": "아이콘 바꿈, 메뉴·대화상자 열림, 탭 표시줄 미끄러짐, 화면 전환, 토스트 닫힘.",
    "href": "tokens.html#token-duration-fast"
   },
   {
    "name": "duration-medium",
    "kind": "움직임 길이",
    "hint": "패널·토스트 닫힘과 토스트 열림, 체크 표시 그리기, 스위치.",
    "href": "tokens.html#token-duration-medium"
   },
   {
    "name": "duration-slow",
    "kind": "움직임 길이",
    "hint": "패널 열림, 스켈레톤 뒤 내용 드러남, 입력 지우기.",
    "href": "tokens.html#token-duration-slow"
   },
   {
    "name": "duration-very-slow",
    "kind": "움직임 길이",
    "hint": "강조 순간: 배지 나타남, 글자 드러남, 성공 체크, 큰 숫자 등장.",
    "href": "tokens.html#token-duration-very-slow"
   },
   {
    "name": "ease-smooth-out",
    "kind": "움직임 곡선",
    "hint": "기본 곡선.",
    "href": "tokens.html#token-ease-smooth-out"
   },
   {
    "name": "ease-in-out",
    "kind": "움직임 곡선",
    "hint": "제자리에서 바뀌는 것: 아이콘 바꿈, 글자 바꿈·드러남, 스켈레톤 뒤 드러남.",
    "href": "tokens.html#token-ease-in-out"
   },
   {
    "name": "ease-out",
    "kind": "움직임 곡선",
    "hint": "툴팁 열고 닫기.",
    "href": "tokens.html#token-ease-out"
   },
   {
    "name": "ease-linear",
    "kind": "움직임 곡선",
    "hint": "되풀이되는 것: 반짝임, 스켈레톤 맥박, 스피너.",
    "href": "tokens.html#token-ease-linear"
   },
   {
    "name": "ease-bounce",
    "kind": "움직임 곡선",
    "hint": "튀어나오는 것 한 번: 개수 배지 나타남, 스위치 손잡이.",
    "href": "tokens.html#token-ease-bounce"
   },
   {
    "name": "distance-micro",
    "kind": "움직임 거리",
    "hint": "글자 바꿈 때 위아래 이동.",
    "href": "tokens.html#token-distance-micro"
   },
   {
    "name": "distance-small",
    "kind": "움직임 거리",
    "hint": "입력 오류 흔들림의 작은 토막.",
    "href": "tokens.html#token-distance-small"
   },
   {
    "name": "distance-base",
    "kind": "움직임 거리",
    "hint": "화면 전환, 배지 나타남, 큰 숫자 등장, 흔들림의 큰 토막.",
    "href": "tokens.html#token-distance-base"
   },
   {
    "name": "distance-medium",
    "kind": "움직임 거리",
    "hint": "글자 드러남.",
    "href": "tokens.html#token-distance-medium"
   },
   {
    "name": "distance-large",
    "kind": "움직임 거리",
    "hint": "성공 체크 배지 나타남.",
    "href": "tokens.html#token-distance-large"
   },
   {
    "name": "scale-large",
    "kind": "크기 비율",
    "hint": "대화상자 열고 닫기.",
    "href": "tokens.html#token-scale-large"
   },
   {
    "name": "scale-medium",
    "kind": "크기 비율",
    "hint": "메뉴 열기, 토스트 열고 닫기.",
    "href": "tokens.html#token-scale-medium"
   },
   {
    "name": "scale-small",
    "kind": "크기 비율",
    "hint": "툴팁 열기.",
    "href": "tokens.html#token-scale-small"
   },
   {
    "name": "scale-tiny",
    "kind": "크기 비율",
    "hint": "메뉴 닫기.",
    "href": "tokens.html#token-scale-tiny"
   },
   {
    "name": "blur-small",
    "kind": "흐림",
    "hint": "패널·토스트 드러남, 아이콘·글자 바꿈, 스켈레톤 뒤 드러남, 숫자 등장.",
    "href": "tokens.html#token-blur-small"
   },
   {
    "name": "blur-medium",
    "kind": "흐림",
    "hint": "화면 전환, 글자 드러남.",
    "href": "tokens.html#token-blur-medium"
   },
   {
    "name": "blur-large",
    "kind": "흐림",
    "hint": "성공 체크 열림.",
    "href": "tokens.html#token-blur-large"
   },
   {
    "name": "z-sticky",
    "kind": "겹침 순서",
    "hint": "붙어 있는 머리 줄·표 머리.",
    "href": "tokens.html#token-z-sticky"
   },
   {
    "name": "z-dropdown",
    "kind": "겹침 순서",
    "hint": "메뉴·선택 목록.",
    "href": "tokens.html#token-z-dropdown"
   },
   {
    "name": "z-overlay",
    "kind": "겹침 순서",
    "hint": "대화상자·서랍 뒤의 막.",
    "href": "tokens.html#token-z-overlay"
   },
   {
    "name": "z-modal",
    "kind": "겹침 순서",
    "hint": "대화상자·서랍.",
    "href": "tokens.html#token-z-modal"
   },
   {
    "name": "z-toast",
    "kind": "겹침 순서",
    "hint": "토스트.",
    "href": "tokens.html#token-z-toast"
   },
   {
    "name": "z-tooltip",
    "kind": "겹침 순서",
    "hint": "툴팁.",
    "href": "tokens.html#token-z-tooltip"
   },
   {
    "name": "bp-sm",
    "kind": "폭 기준",
    "hint": "이보다 좁으면 휴대폰.",
    "href": "tokens.html#token-bp-sm"
   },
   {
    "name": "bp-md",
    "kind": "폭 기준",
    "hint": "태블릿 세로.",
    "href": "tokens.html#token-bp-md"
   },
   {
    "name": "bp-lg",
    "kind": "폭 기준",
    "hint": "데스크톱.",
    "href": "tokens.html#token-bp-lg"
   },
   {
    "name": "bp-xl",
    "kind": "폭 기준",
    "hint": "넓은 화면.",
    "href": "tokens.html#token-bp-xl"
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
    "name": "ui-blockquote--pull",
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
    "name": "ui-cluster--nowrap",
    "component": "Cluster"
   },
   {
    "name": "ui-cluster--start",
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
    "name": "ui-stack--center",
    "component": "Stack"
   },
   {
    "name": "ui-stack--end",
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
    "name": "ui-table__expand",
    "component": "Table"
   },
   {
    "name": "ui-table__group-name",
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
 }
};
