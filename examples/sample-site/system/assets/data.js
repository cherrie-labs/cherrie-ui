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
   "readmeSource": "Phosphor 아이콘 한 벌. 이름으로 고르고, 글자색을 따라 칠해지며, 세 굵기와 세 크기가 있다.\n\n## 언제 쓰나\n\n- 단추·메뉴·알림·빈 상태처럼 글자 옆에서 뜻을 거드는 작은 그림이 필요할 때 쓴다.\n- 아이콘만으로 뜻이 갈릴 때는 글자를 같이 둔다. 글자 없는 단추는 아이콘 대신 단추에 이름을 준다.\n- 바깥 링크 표시는 아이콘이 아니라 「↗」 글자를 쓴다.\n\n## 마크업\n\n```html\n<i class=\"ui-icon\" data-icon=\"trash\"></i>\n<i class=\"ui-icon ui-icon--lg\" data-icon=\"bell\" data-weight=\"fill\"></i>\n<i class=\"ui-icon\" data-icon=\"warning-circle\" aria-label=\"오류\"></i>\n```\n\n`bundle.js`가 `<i>`를 `viewBox 0 0 256 256`, `fill=\"currentColor\"`인 svg로 바꾼다. 원래 클래스는 svg에 그대로 남는다. 스크립트에서는 이렇게 만든다.\n\n```js\nconst svg = Armatura.icon(\"trash\", { weight: \"bold\", label: \"삭제\", className: \"ui-icon--sm\" });\n```\n\nHTML 문자열에 `<i>`를 넣어도 된다. 문서에 들어온 뒤 자동으로 바뀐다.\n\n## 굵기\n\n- 기본은 `regular`다.\n- 선택됨·켜짐을 아이콘으로 보일 때는 `data-weight=\"fill\"`이다(현재 내비 항목 등).\n- 16px 이하에서 선이 가늘어 보이면 `data-weight=\"bold\"`로 올린다.\n\n## 크기\n\n`ui-icon`은 `icon-md`(20px)다. `ui-icon--sm`은 16px, `ui-icon--lg`는 24px이다. 단추·알림·메뉴 같은 컴포넌트는 안쪽 svg 크기를 스스로 정하니 따로 쓰지 않는다. 색은 `color`를 따르고, 흐린 색은 `ui-icon--muted`다.\n\n## 접근성\n\n- 장식이면 아무것도 쓰지 않는다. `aria-hidden=\"true\"`가 자동으로 붙는다.\n- 아이콘 자체가 뜻을 전하면 `aria-label`을 주면 `role=\"img\"`가 된다.\n- 글자 없는 단추의 이름은 아이콘이 아니라 단추의 `aria-label`로 준다.\n\n## 새 아이콘 들이기\n\n저장소에는 쓰는 아이콘만 `vendor/phosphor/`에 둔다. 이름은 phosphoricons.com 기준이다.\n\n```sh\npython3 scripts/build_icons.py add --from <@phosphor-icons/core 의 assets 폴더> trash caret-down\npython3 scripts/build_bundle.py\n```\n\n`data-icon`에 쓴 이름이 vendor에 없으면 `build_bundle.py`가 빠진 이름을 알리며 실패한다.\n\n## 다른 스택에서 쓰기\n\n- React는 `@phosphor-icons/react`, Vue는 `@phosphor-icons/vue`를 쓴다.\n- 프레임워크가 없으면 이 `bundle.js`나 `@phosphor-icons/web`을 쓴다.\n- 버전은 이 저장소와 같은 2.x 계열로 맞춘다. 그래야 이름과 모양이 같다.\n\n## 하지 말 것\n\n- 다른 아이콘 세트를 섞지 않는다. 선 굵기와 모서리가 어긋난다.\n- 아이콘을 손으로 그리지 않는다. 없으면 Phosphor에서 들인다.\n- 이모지를 아이콘 대신 쓰지 않는다.\n",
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
   "readmeSource": "글자 스타일 전부를 한글·라틴·숫자로 함께 보는 견본이다. 디자인 시스템 페이지의 Typography 보기는 영어 문장만 보여 주므로 한글 확인은 이 카드로 한다.\n\n`scripts/build_type_specimen.py`가 `tokens.json`의 `type`에서 만든다. 스타일을 바꾸면 빌드가 다시 만든다 — 손으로 고치지 않는다.\n\n## 볼 것\n\n- 한글과 라틴·숫자가 같은 줄 높이 안에서 높이와 굵기가 어긋나지 않는지.\n- 제목 계열(`display`, `heading-*`)의 음수 자간이 한글을 너무 좁히지 않는지.\n- 고정폭 글꼴은 `code`만 쓴다. IBM Plex Mono에는 한글이 없어 한글이 대체 글꼴로 넘어갈 때 크기가 튀지 않는지 본다.\n- `numeric`은 본문 글꼴에 `tabular-nums`를 켠 스타일이다. 표 숫자의 자릿수가 줄마다 맞는지 본다. `overline`도 본문 글꼴이다.\n\n## 좁은 폭\n\n견본 카드는 넓은 화면 값을 보여 준다. 좁은 화면에서는 다음 크기가 바뀐다.\n\n- `section-title`: 15px / 24px → 17px / 24px. `tokens.css`가 `(max-width: 599.98px)`에서 `--type-section-title-size`·`--type-section-title-line`을 바꾼다.\n- `body`: 14px / 22px → 16px / 24px. `tokens.css`가 `(max-width: 599.98px)`에서 `--type-body-size`·`--type-body-line`을 바꾼다.\n- `body-sm`: 13px / 20px → 14px / 20px. `tokens.css`가 `(max-width: 599.98px)`에서 `--type-body-sm-size`·`--type-body-sm-line`을 바꾼다.\n- `ui-heading--display-lg`: 599px 이하에서 `display` 크기(36 / 44)로 내린다. 56px로는 휴대폰 한 줄에 네댓 글자만 들어간다.\n- `ui-heading--display`: 500px 이하에서 `display`와 `heading-1`의 가운데 크기(31 / 38)로 내린다.\n- `ui-heading--1`: 500px 이하에서 22 / 28로 내린다.\n",
   "previewHeight": 2690,
   "thumb": true,
   "usedIn": null
  },
  {
   "name": "Accordion",
   "group": "Layout",
   "summary": "머리 단추를 눌러 내용을 접고 펴는 절이다.",
   "readme": true,
   "readmeSource": "머리 단추를 눌러 내용을 접고 펴는 절이다.\n\n## 언제 쓰나\n\n- 자주 보지 않는 보조 정보를 줄여 두고 필요한 사람만 펴게 할 때 쓴다: 자주 묻는 질문, 고급 설정.\n- 같은 자리에서 내용을 바꾸는 것은 `Tabs`다.\n\n## 마크업\n\n```html\n<div class=\"ui-accordion\">\n  <details class=\"ui-accordion__item\" name=\"faq\" open>\n    <summary class=\"ui-accordion__trigger\">\n      <span class=\"ui-accordion__title\">요금은 언제 청구되나요?</span>\n      <svg class=\"ui-accordion__icon\" …/>\n    </summary>\n    <div class=\"ui-accordion__inner\"><div class=\"ui-accordion__content\">…</div></div>\n  </details>\n</div>\n```\n\n- 절 하나가 `<details>`, 머리가 `<summary>`다. 갈매기 아이콘은 `ui-accordion__icon`. 펼쳐 둘 절에는 `open`을 단다.\n- 하나만 열리게 하려면 같은 묶음의 `<details>`에 같은 `name`을 준다. `name`이 없으면 여럿이 열린다.\n- `<summary>`는 단추 역할이라 안의 제목 태그가 낭독기에서 제목으로 읽히지 않을 수 있다. 머리는 `__title` 글자로 쓴다.\n- 머리 글자와 펼친 내용은 절 제목·표 같은 바깥 요소와 같은 왼쪽 선에서 시작한다. 누름 면(초점 테두리 자리)만 좌우로 4px 바깥에 나온다. hover 때 바탕을 칠하지 않는다. 구분선 사이에 둥근 면이 떠 보이기 때문이다. 대신 제목에 밑줄이 생기고 아이콘이 글자색으로 진해진다.\n- 이 밑줄·아이콘 색은 `(hover: hover)` 기기에서만 hover로 켜진다. 손가락 화면에서는 누르는 동안(`:active`)만 같은 밑줄·아이콘 색이 보이고, 손을 떼면 사라진다.\n\n## 행동\n\n- 스크립트가 필요 없다. 누르기·Enter·Space로 열고 닫기, 같은 `name` 끼리 하나만 열기는 브라우저가 한다.\n- 닫힌 내용은 브라우저가 감춰 Tab과 낭독기가 지나치지 않는다. 페이지 찾기(⌘F)로 닫힌 절의 글자를 찾으면 그 절이 열린다.\n- 상태는 `open` 속성이고 CSS가 `[open]`을 읽는다. 바뀔 때 `<details>`에서 `toggle` 이벤트가 난다.\n- 명령형: `Armatura.accordion.toggle(details 또는 그 안 요소, 강제값)`. `details.open = true`로 직접 바꿔도 된다.\n\n## 움직임\n\n- 높이는 내용 칸(`::details-content`)의 `grid-template-rows: 0fr → 1fr`로 `duration-fast`, `ease-smooth-out`. 높이를 직접 움직이지 않는다.\n- 갈매기는 같은 길이로 180도 돈다. 내용은 투명도로 나타난다.\n\n## 소비자가 주는 것\n\n- 절 제목, 내용, 처음에 펼칠 절(`open`), 하나만 열 묶음의 `name`.\n\n## 해야 할 것\n\n- 머리 글자는 내용을 짐작할 수 있는 질문이나 이름으로 쓴다.\n- 머리 단추 한 줄 전체를 눌리게 한다.\n\n## 하지 말 것\n\n- 기본 스타일은 내용을 접어 숨기지 않는 것이 원칙이다(README 「배치」). 아코디언은 자주 안 보는 보조 정보(FAQ·고급 설정)에만 쓴다.\n- 꼭 읽어야 하는 안내나 오류를 접어 두지 않는다.\n- 절 안에 아코디언을 또 넣지 않는다.\n",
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
   "readmeSource": "사이드바·상단 막대·본문·오른쪽 상세 패널로 이루어진 앱 바깥 틀이다. 스크롤은 본문만 한다.\n\n## 언제 쓰나\n\n- 로그인한 뒤의 업무 화면 전체 틀에 쓴다. 공개 페이지는 `TopNav`를 쓴다.\n- 폭에 따라 사이드바가 고정 → 아이콘만 → 서랍으로 바뀐다. 기준은 화면이 아니라 `ui-app-shell` 상자의 폭이다.\n\n## 마크업\n\n```html\n<div class=\"ui-app-shell ui-app-shell--rail\" data-ui=\"app-shell\">\n  <a class=\"ui-app-shell__skip\" href=\"#main\">본문으로 건너뛰기</a>\n  <div class=\"ui-app-shell__grid\">\n    <div class=\"ui-app-shell__side\"><nav class=\"ui-sidebar\" data-ui=\"sidebar\" data-select aria-label=\"주 메뉴\">…</nav></div>\n    <header class=\"ui-app-shell__top\">\n      <button class=\"ui-btn ui-btn--ghost ui-btn--icon ui-app-shell__menu\" data-ui-open=\"drawer\" aria-label=\"메뉴 열기\">…</button>\n      <h1 class=\"ui-app-shell__title\">홈</h1><div class=\"ui-app-shell__spacer\"></div>\n      <div class=\"ui-app-shell__actions\">…</div>\n    </header>\n    <main class=\"ui-app-shell__main\" id=\"main\" tabindex=\"-1\">…</main>\n    <aside class=\"ui-app-shell__detail\" id=\"detail\" aria-label=\"상세\" hidden>…</aside>\n  </div>\n  <dialog class=\"ui-overlay ui-overlay--drawer ui-app-shell__drawer\" id=\"drawer\" data-ui=\"drawer\" aria-label=\"주 메뉴\">\n    <section class=\"ui-drawer ui-drawer--left\">…<nav class=\"ui-sidebar\" data-ui=\"sidebar\" data-select>…</nav></section>\n  </dialog>\n</div>\n```\n\n- 1024px 이상: 사이드바 240px 고정. 상세 패널은 오른쪽 320px 열이다.\n- 768px 이상 1024px 미만: 기본은 같은 사이드바. `ui-app-shell--rail`이면 64px 아이콘 막대가 되고, 글자는 화면 낭독기용으로만 남는다. 상세 패널은 본문 위에 뜬다.\n- 768px 미만: 사이드바가 숨고 `__menu` 단추가 `Drawer`를 연다. `__menu`는 위 내비게이션의 메뉴 단추(`ui-top-nav__toggle`)와 같은 40px(`control-md`)다. 상단 막대의 다른 단추는 32px(`control-sm`) 그대로다.\n- 서랍 안 사이드바(`ui-app-shell__drawer`)는 휴대폰 메뉴(`MobileNav`의 전체 화면 메뉴)와 한 모양이다. 좌우 여백 16px이 시작선이고 눌리는 행(`ui-sidebar__list`, `ui-tree`)은 8px 밖으로 나가 글자가 그 선에 선다. 항목 글자 15px/24px·높이 `control-lg`, 현재 쪽은 `accent-soft` 바탕 + `accent-text`, 표면은 서랍의 `surface-raised`다.\n- 높이는 부모가 준다. 앱에서는 `height: 100dvh`인 부모 안에 둔다.\n\n## 사이드와 본문의 바탕\n\n- 사이드 영역(`__side`)은 회색 `bg-side`, 본문(`__main`)은 흰 `bg`다. 두 영역 사이에는 선이 없다. 바탕 차이가 경계다.\n- 사이드 안 현재 항목(`aria-current=\"page\"`)은 흰 면(`surface`)에 `shadow-xs`와 1px `border` 고리를 둔다. 아이콘은 `key`, 개수는 `text-2`다. 아이콘 막대(`--rail`, 768px 이상 1024px 미만)의 현재 항목도 같은 흰 면이다.\n- 사이드 안 hover는 `bg-side-hover`, 눌림은 `surface-pressed`다. `surface-hover`는 회색 사이드 위에서 거의 보이지 않아 쓰지 않는다. hover는 마우스가 있는 화면(`@media (hover: hover)`)에서만 칠한다.\n- 어두운 테마에서는 본문 `bg`(16%)보다 사이드 `bg-side`(18.5%)가 조금 밝고, 현재 항목 `surface`(24.5%)가 그보다 밝다.\n\n## 좁은 폭\n\n기준은 화면이 아니라 `ui-app-shell` 상자의 폭이다(`@container ui-app-shell`).\n\n- 1024px 이상: 사이드 240px 고정. 상세(`__detail`)는 본문 오른쪽 320px 열로 열리고 본문이 그만큼 좁아진다. 목록 화면은 행을 누르면 `Armatura.appShell.openDetail(\"detail\", 누른 행)`을 부르고, 상세 안의 닫기 단추에 `data-ui-close`를 단다. 본문의 `[data-collapse]` 열은 상세가 열린 동안 접힌다.\n- 768px 이상 1024px 미만: 상세는 본문 위에 그림자(`shadow-lg`)를 두고 뜬다. 본문 폭은 그대로다.\n- 767px 이하(390px 휴대폰 포함): 사이드가 숨고 상단 막대의 `__menu` 단추가 서랍을 연다. 상단 막대·본문 좌우 여백은 16px, 본문 위 여백은 24px(넓은 화면 32px), 아래 여백은 32px이다. `__menu`의 아이콘은 누를 영역만큼 왼쪽으로 나가 16px 선에 닿는다. 검색 칸은 돋보기 단추(`__search-icon`)로 바뀐다. 상세는 화면 폭 전체(`min(320px, 100%)`)를 덮는다.\n- 서랍 안 현재 항목은 흰 면이 아니라 `accent-soft` 바탕 + `accent-text`다. 서랍의 면이 `surface-raised`(흰색)라 흰 면 강조가 보이지 않기 때문이다. 휴대폰 메뉴(`MobileNav`의 전체 화면 메뉴)와 같은 표시다.\n- 본문 바닥에 주 동작 단추를 붙이려면 `__main`의 마지막 자식으로 `ActionBar`(`ui-action-bar`)를 둔다. 767px 이하에서 본문 스크롤 바닥에 붙고, 본문 여백만큼 음수 여백을 써서 좌우 가장자리까지 닿는다.\n\n## 행동\n\n- 사이드바 두 벌(데스크톱·서랍)의 선택 항목을 맞춘다. 서랍에서 고르면 서랍이 닫힌다.\n- 단추 `data-ui-toggle=\"상세 id\"`가 상세 패널을 열고 닫고 `aria-expanded`를 맞춘다. 패널 안 `[data-ui-close]`도 닫는다. `Armatura.appShell.toggleDetail(id)`.\n- 서랍은 `Drawer`의 규약 그대로다(Esc, 포커스 가두기와 복귀).\n\n## 움직임\n\n서랍은 `Drawer`와 같다. 열림 `duration-slow`, 닫힘 `duration-medium`, `blur-small`. 건너뛰기 링크는 `duration-quick`으로 나타난다.\n\n## 소비자가 주는 것\n\n- 사이드바 항목, 상단 막대 내용, 본문, 상세 내용. 사이드바 항목은 서랍에 같은 순서로 한 벌 더 둔다.\n\n## 해야 할 것\n\n- landmark를 지킨다: `nav`·`header`·`main`·`aside`. 건너뛰기 링크가 `main`을 가리키게 한다.\n- 본문은 `content-max`(1200px)에서 멈추고 가운데에 놓인다. 좌우 여백은 「최소 32px」과 「최대 폭을 넘는 만큼의 절반」 중 큰 값이고, 상단 막대도 같은 식이라 상단 막대의 제목과 본문의 제목이 한 세로선에서 시작한다. 끝까지 쓰려면 `.ui-app-shell { --_content: 100%; }`.\n- 상세 칸은 **목록을 떠나지 않는 상세**다(`patterns.md`). 막이 없고 본문은 계속 눌린다. `Armatura.appShell.openDetail(id, opener)`로 열면 옆에서 미끄러져 들어오고 머리(`ui-app-shell__detail-head`, 56px: `__detail-title`·닫기)로 포커스가 간다. Esc·닫기(`data-ui-close`)는 opener 로 포커스를 돌려준다. `closeDetail(id)`·`toggleDetail(id)`도 있다.\n- 상세가 열리면 본문 안의 `[data-collapse]` 요소(표의 덜 중요한 열)가 접힌다. 접히는 값은 상세가 갖는다.\n- 행 하나를 읽는 넓은 상세는 `ui-app-shell--wide-detail`(480px)이다. 기본은 320px.\n- 사이드바 이름 줄(`ui-sidebar__brand`)은 상단 막대와 같은 높이(56px)에 같은 아래 선을 둔다. 두 선이 한 줄로 이어진다.\n\n## 하지 말 것\n\n- 본문 말고 `body`가 스크롤하게 하지 않는다.\n- 서랍 안 사이드바에 데스크톱과 다른 항목을 두지 않는다.\n\n## 상단 막대 높이\n\n상단 막대 안의 단추는 CSS가 `control-sm`(32px)로 맞춘다. 검색 칸은 `ui-input--sm`을 쓴다. 한 줄에 놓인 조작 요소의 높이를 하나로 맞추기 위해서다.\n\n## 쪽 여백 전달(`--page-gutter`)\n\n- `__main`은 자기 좌우 최소 여백을 `--page-gutter`로 내려 준다. 넓은 화면은 `--_gutter`(32px), 767px 이하는 16px다.\n- 안의 부품은 이 값을 읽는다. 600px 미만에서 표(`ui-table-wrap`)·카드 목록(`ui-list--card`)·한 면 요약 묶음(`ui-stat-group--joined`)·테두리 알림(`ui-alert--outline`)은 이 값만큼 음수 여백을 써서 화면 끝까지 붙고, 행 글자는 쪽 제목과 같은 선(16px)에서 시작한다. 바닥 `ActionBar`도 이 값으로 가장자리까지 닿는다.\n- 본문 안에 좌우 여백이 다른 상자를 새로 만들면 그 상자에서 `--page-gutter`를 다시 정한다.\n\n## 머리 막대\n\n- 제목(`__title`)은 `heading-3` 크기에 `text`·600이다. 같은 가게·화면 이름이 앱 틀 안팎에서 같은 무게로 보인다.\n- 동작 묶음 안의 글자 링크(`ui-btn--ghost`, 아이콘 단추 제외)는 `text-2`다. 제목보다 흐리게 둔다.\n- 막대 바탕은 본문과 같은 `bg`다. 어두운 테마에서도 막대만 밝은 띠가 되지 않고, 구역은 아래 1px `border`로만 나뉜다.\n\n## 선 두 단계\n\n- 묶음 안의 선(표 행 사이, 목록 구분선, 요약 칸 사이, 카드 발 위 선)은 `border-subtle`, 바깥 틀과 열 머리 아래는 `border`다.\n- `border-subtle`은 흰 바탕 기준의 옅은 선이라 회색 사이드와 떠 있는 면 위에서는 거의 사라진다. 그래서 `__side`·`ui-popover`·`ui-menu`·`ui-dialog`·`ui-drawer`·`ui-bottom-sheet__panel`·`ui-mobile-menu__panel` 안에서는 `--border-subtle`을 `--border`로 덮는다. 이 규칙은 언제나 들어가는 `00-base.css` 한 곳에 있다. 그래서 `--pick`으로 AppShell 없이 만든 묶음에서도 대화상자·시트 안 선이 `border`다.\n",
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
   "readmeSource": "이미지나 동영상이 들어갈 자리를 일정한 비율로 유지하는 상자다. 정사각·4:3·16:9·21:9 비율과 비어 있는 자리 표시를 제공한다.\n\n## 언제 쓰나\n\n카드의 썸네일, 영상 미리보기, 아직 고르지 않은 이미지 자리에 쓴다. 컨텐츠가 들어오기 전에도 필요한 높이를 확보해 주변 내용이 밀리는 일을 줄인다. 글이 길어지는 본문 상자에는 쓰지 않는다.\n\n## 마크업\n\n```html\n<div class=\"ui-aspect ui-aspect--16-9\">\n  <img src=\"/product.jpg\" alt=\"푸른 표지의 주간 기록 노트\">\n</div>\n\n<div class=\"ui-aspect ui-aspect--4-3\" role=\"img\" aria-label=\"이미지 자리\">\n  <span class=\"ui-aspect__placeholder\">\n    <i class=\"ui-icon\" data-icon=\"image\"></i>\n    <span>이미지를 추가해 주세요</span>\n  </span>\n</div>\n\n<div class=\"ui-aspect ui-aspect--21-9\">\n  <video src=\"/intro.mp4\" controls aria-label=\"상품 소개 영상\"></video>\n</div>\n```\n\n기본은 16:9다. 변형은 `ui-aspect--1-1`·`--4-3`·`--16-9`·`--21-9`다. 제품에 다른 비율이 필요하면 내부 변수 `--_ratio`를 설정한다. 상자의 가로 폭은 부모를 채우고 높이는 CSS `aspect-ratio`가 정한다.\n\n이미지와 동영상은 상자를 채우고 `object-fit: cover`로 가장자리가 잘린다. 빈 자리에는 `surface-sunken` 바탕과 Image 아이콘을 쓴다. 실제 이미지 URL은 소비자가 제공한다. preview는 외부 이미지를 불러오지 않고 네 비율의 자리 표시를 비교한다.\n- 안에 `img`·`video`·`picture`를 바로 두면 칸을 꽉 채운다(`picture > img`는 `object-fit: cover`).\n- 칸 안쪽에 1px 사진 고리(`photo-ring`)를 그린다(`::after`, `z-index: 1`, 모서리는 칸을 따른다). 흰 바탕 사진이 페이지 바탕에 녹아 사라지지 않는다. 사진 위에 배지·단추를 얹으면 `z-index: 2`로 두어 고리 위에 오게 한다.\n\n## 움직임\n\n컴포넌트에는 애니메이션과 JavaScript가 없다. 미리보기의 비율 단추는 해당 변형만 교체한다. 비율 변경 시 높이 전환은 넣지 않는다. 동영상 재생·정지는 브라우저의 기본 컨트롤이 맡는다.\n\n## 소비자가 주는 것\n\n미디어 주소, 비율, 이미지 대체 문구를 준다. 동영상에는 이름과 필요하면 자막·포스터를 준다. 업로드나 파일 고르기 동작은 별도 실제 단추 또는 FileUpload로 연결한다. 자리 표시 자체는 단추가 아니다.\n\n## 해야 할 것\n\n사진의 핵심 부분이 잘리지 않는지 확인하고 필요하면 제품 CSS로 `object-position`을 준다. 내용상 중요하지 않은 장식 이미지는 빈 alt를 준다. 크롭이 허용되지 않는 문서나 상품 전체 사진에는 소비자 스타일로 `object-fit: contain`을 택한다.\n\n## 하지 말 것\n\n대체 문구를 파일 이름이나 「이미지」로만 적지 않는다. 이미지가 없는데 alt만 둔 깨진 img를 남기지 않는다. 비율을 유지하려고 높이를 JavaScript로 계산하지 않는다. 자동 재생 영상으로 사용자의 읽기를 방해하지 않는다.\n",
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
   "readmeSource": "내용을 묶는 면. 기본 카드, 눌리는 카드, 움푹한 카드가 있다.\n\n## 언제 쓰나\n\n- 서로 관련된 제목·메타·본문·동작을 한 덩어리로 보이고 싶을 때 쓴다.\n- 눌러서 다른 화면으로 가는 목록 항목은 `ui-card--interactive`를 단 `a`다.\n- 배경과 구분이 약한 보조 설명은 `ui-card--sunken`이다.\n- 카드 안에 카드를 겹치지 않는다.\n\n## 마크업\n\n```html\n<article class=\"ui-card\">\n  <div class=\"ui-card__head\">\n    <div>\n      <h3 class=\"ui-card__title\">3분기 보고서</h3>\n      <div class=\"ui-card__meta\">김하늘 · 3분 전 수정</div>\n    </div>\n    <span class=\"ui-badge ui-badge--success\"><span class=\"ui-badge__dot\"></span>게시됨</span>\n  </div>\n  <div class=\"ui-card__body\">…</div>\n  <div class=\"ui-card__foot\">\n    <button type=\"button\" class=\"ui-btn ui-btn--primary\">저장</button>\n  </div>\n</article>\n\n<a class=\"ui-card ui-card--interactive\" href=\"/teams/1\" aria-current=\"true\">…</a>\n```\n\n- 부분: `ui-card__head` · `ui-card__title` · `ui-card__meta` · `ui-card__body` · `ui-card__foot` · `ui-card__end`.\n- 바깥 테두리는 `border`, 발(`__foot`) 위 선은 한 단계 옅은 `border-subtle`이다(선 두 단계).\n- 600px 미만에서 제목은 17/24다(절 제목과 같은 크기). 촘촘한 카드·상품 카드는 각자 크기를 지킨다.\n- 카드 안의 표·카드 목록·한 면 요약 묶음은 600px 미만에서도 화면 끝까지 붙지 않고 상자 그대로다.\n- 카드는 세로로 흐른다. 같은 줄의 카드가 높이를 맞추면 발(`__foot`)과 끝 줄(`__end`, 큰 숫자·링크 줄처럼 바닥에 둘 것)이 **바닥에 붙어** 줄마다 수평선이 맞는다.\n- 카드에서 이동하는 길은 하나다. 카드 전체가 눌리거나(`ui-card--interactive`), 눌리지 않는 카드의 머리 오른쪽 끝에 더 보기 링크(`ui-link--more`)를 둔다. 둘을 함께 두지 않는다.\n- `ui-card--compact`: 대시보드처럼 작은 카드가 여럿 놓이는 자리. 여백 위아래 16·좌우 20, 제목 15px, 본문 13px/20px. 기본 카드는 문서처럼 넉넉한 자리에 쓴다.\n- 선택된 눌리는 카드는 `aria-current=\"true\"`(또는 `aria-selected=\"true\"`)로 건다.\n- 평소 면은 그림자 없이 `border`로 가른다. 눌리는 카드만 hover에서 테두리가 `border-strong`으로 바뀌고 `shadow-sm`이 붙는다. hover는 마우스가 있는 기기에서만 걸린다(`(hover: hover)`). 누르는 순간에는 99%로 살짝 줄고 그림자가 빠진다.\n\n### 상품 카드\n\n```html\n<a class=\"ui-card ui-card--product ui-card--interactive\" href=\"/goods/12\">\n  <div class=\"ui-aspect ui-aspect--1-1\"><img src=\"/goods/12.jpg\" alt=\"린넨 셔츠 아이보리\"></div>\n  <h3 class=\"ui-card__title\">린넨 셔츠</h3>\n  <p class=\"ui-card__body\">통기성 좋은 여름 린넨, 아이보리</p>\n  <span class=\"ui-card__price\">39,000원</span>\n</a>\n```\n\n- `ui-card--product`는 테두리·여백·바탕이 없다. 사진은 폭 전체의 1:1 정사각이고 모서리는 `radius-lg`다. `img`를 바로 두거나 `AspectRatio`로 감싼다.\n- 이름은 `title` 한 줄, 설명은 `body-sm` 한 줄이며 넘치면 말줄임표다. 가격(`ui-card__price`)은 `title`에 `tabular-nums`다.\n- 눌리는 상품 카드는 hover에서 사진만 살짝 어두워진다.\n- 열 수는 카드가 아니라 감싸는 격자가 정한다. 권하는 열 수는 1200px 이상 4열, 768px 이상 3열, 그 아래 2열이다. 390px 2열(간격 16px, 화면 여백 16px)에서 사진은 약 170px 정사각이다.\n\n## 소비자가 주는 것\n\n- 제목 글자와 알맞은 제목 단계(`h2`~`h4`).\n- 눌리는 카드는 `a`와 `href`. 카드 전체가 하나의 링크다.\n- 선택 상태의 `aria-current`.\n- 발에 둘 동작. 주 단추는 오른쪽 끝에 하나다.\n\n## 해야 할 것\n\n- 카드 하나에 동작 하나를 기본으로 한다.\n- 선택된 카드는 테두리와 옅은 바탕이 함께 바뀐다. 접근성 이름(`aria-current`)도 단다.\n- 묶음 간격은 부모의 `gap`이 준다.\n- 눌리는 카드의 포커스 링을 그대로 둔다.\n\n## 하지 말 것\n\n- 눌리는 카드 안에 단추나 링크를 또 넣지 않는다. 중첩 조작 요소는 키보드와 낭독기에서 깨진다.\n- 평소 카드에 그림자를 주지 않는다.\n- `div`에 클릭만 달아 눌리는 카드를 만들지 않는다.\n- 제목 없이 내용만 담은 카드를 만들지 않는다. 낭독기에서 무엇인지 알 수 없다.\n",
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
   "readmeSource": "자식을 가로로 놓다가 폭이 모자라면 다음 줄로 내리는 배치 틀이다.\n\n## 언제 쓰나\n\n- 태그 줄, 단추 줄, 메타 정보 줄처럼 개수가 정해지지 않은 가로 묶음에 쓴다.\n- 제목 한쪽·동작 한쪽처럼 양끝으로 갈라야 할 때 `--between`을 쓴다.\n- 칸 너비를 맞춰야 하면 `Grid`를 쓴다.\n\n## 마크업\n\n```html\n<div class=\"ui-cluster ui-cluster--8\">\n  <span class=\"ui-tag\">디자인</span>\n  <span class=\"ui-tag\">개발</span>\n</div>\n\n<div class=\"ui-cluster ui-cluster--12 ui-cluster--between\">\n  <h2>최근 작업</h2>\n  <div class=\"ui-cluster ui-cluster--8\">…단추…</div>\n</div>\n```\n\n- 간격: `ui-cluster--2|4|8|12|16|24|32`. 없으면 `space-8`이다.\n- 가로 정렬: `--start` · `--center` · `--end` · `--between`.\n- 세로 정렬: 기본은 가운데, `--top` · `--bottom` · `--baseline`.\n- `--nowrap`은 줄바꿈을 끈다. 넘치는 것을 자식이 스스로 줄일 때만 쓴다.\n- 자식이 하나뿐이어도 쓸 수 있다. 개수가 변해도 간격 규칙이 같다.\n- 안쪽 자식에 `margin-left: auto`를 주어 밀지 않는다. 양끝 정렬은 `--between`이다.\n- 자식은 `min-width: 0`이다. 긴 낱말 하나(제목 등)가 한 줄을 부모 폭 밖으로 밀지 않고 꺾인다.\n\n## 움직임\n\n없다.\n\n## 소비자가 주는 것\n\n- 자식과 간격 변형.\n\n## 해야 할 것\n\n- 줄이 바뀌어도 의미가 같게 자식을 서로 독립된 덩어리로 둔다.\n- 양끝 정렬 줄은 좁아져 줄이 바뀔 때 두 덩어리가 위아래로 쌓여도 읽히는지 본다.\n\n## 하지 말 것\n\n- 줄 사이 간격과 칸 사이 간격을 따로 주려고 margin을 쓰지 않는다. 둘 다 `gap` 하나다.\n- 열이 맞아야 하는 표 모양에 쓰지 않는다.\n",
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
   "readmeSource": "본문 폭을 제한하고 가운데에 놓는 상자다. 좌우 여백은 휴대폰에서 16px, 768px 이상에서 24px다.\n\n## 언제 쓰나\n\n- 페이지 본문이 넓은 화면에서 끝없이 늘어나지 않게 할 때 쓴다.\n- 긴 글(설명·약관·글 본문)은 읽는 글 변형으로 한 줄 길이를 640px 안에 둔다.\n\n## 마크업\n\n```html\n<main class=\"ui-container\">…</main>\n<article class=\"ui-container ui-container--prose\">…</article>\n<div class=\"ui-container ui-container--fluid\">…</div>\n```\n\n- 기본: `content-max`(1200px)에서 멈춘다.\n- `ui-container--prose`: `prose-max`(640px) 본문에 좌우 여백을 더한 폭이다.\n- `ui-container--fluid`: 폭 제한이 없고 좌우 여백만 준다.\n- 여백이 바뀌는 기준은 화면 폭 768px이다. 그보다 좁으면 16px(`space-16`), 같거나 넓으면 24px(`space-24`)다.\n- 이 여백을 `--page-gutter`로 내려 준다. 600px 미만에서 안의 표·카드 목록·한 면 요약 묶음·테두리 알림은 이 값만큼 음수 여백을 써서 화면 끝까지 붙는다(각 부품 README의 「좁은 폭」).\n- 앱 틀 본문(`ui-app-shell__main`) 안에 둔 `ui-container`는 좌우 여백이 0이고 본문의 `--page-gutter`를 그대로 물려받는다. 본문이 이미 쪽 여백(767px 이하 16, 넓은 화면 32)을 준다. 안쪽 상자가 여백을 한 번 더 얹고 `--page-gutter`를 16으로 다시 정하면, 글은 32에서 시작하는데 끝까지 붙는 목록은 16까지만 나가 화면 끝에도 글 시작선에도 닿지 않는다. `ui-container--prose`는 이때 글 폭 640px에서 멈춘다.\n- 읽는 글 상자 안의 이미지나 표는 글 폭보다 넓게 두지 않는다. 넓게 보여야 하면 그 부분만 기본 상자로 뺀다.\n\n## 움직임\n\n없다.\n\n## 소비자가 주는 것\n\n- 안에 넣을 내용. 상자 안의 세로 간격은 `Stack`이 준다.\n\n## 해야 할 것\n\n- 가장 바깥 한 겹으로만 쓴다. 안쪽에 또 겹치지 않는다. 앱 틀 본문 안은 예외로, 폭만 제한하고 여백은 본문 것을 쓴다.\n- 배경을 화면 끝까지 깔아야 하면 바깥 요소가 배경을 갖고 그 안에 `ui-container`를 둔다.\n\n## 하지 말 것\n\n- 좌우 여백을 따로 주려고 padding을 더 얹지 않는다. 여백을 바꿔야 하면 `--page-gutter`를 바꾼다. 그래야 끝까지 붙는 부품이 같은 값을 쓴다.\n- 카드 안 같은 작은 상자에 쓰지 않는다.\n",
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
   "readmeSource": "영역과 항목을 가르는 선이다. 가로, 세로, 글자가 든 선이 있다.\n\n## 언제 쓰나\n\n- 문단·절 사이를 가볍게 가르거나, 한 줄 안의 항목(작성자·날짜)을 가를 때 쓴다.\n- 「또는」처럼 두 갈래 동작 사이에는 글자가 든 선을 쓴다.\n- 누르지 않는 묶음은 카드로 감싸기보다 이 선과 절 제목으로 나누는 것이 기본이다.\n\n## 마크업\n\n```html\n<hr class=\"ui-divider\">\n<hr class=\"ui-divider ui-divider--strong\">\n\n<span class=\"ui-divider ui-divider--vertical\" role=\"separator\" aria-orientation=\"vertical\"></span>\n\n<div class=\"ui-divider ui-divider--label\" role=\"separator\">\n  <span class=\"ui-divider__label\">또는</span>\n</div>\n```\n\n- 기본은 `border` 색, `--strong`은 `border-strong` 색이다.\n- 세로 선은 자식을 가로로 늘어놓은 줄 안에서 줄 높이만큼 늘어난다.\n- 글자가 든 선은 양쪽 선 사이에 `ui-divider__label`이 놓인다.\n- 글자가 든 선의 글자는 `text-3` 색이고 선 두 줄은 같은 길이로 늘어난다.\n- 가로 선은 부모 폭을 다 채운다. 일부 폭만 쓰려면 부모가 폭을 제한한다.\n\n## 움직임\n\n없다.\n\n## 소비자가 주는 것\n\n- 글자가 든 선의 글자(짧은 낱말).\n\n## 해야 할 것\n\n- 의미 있는 구분이면 `role=\"separator\"`를 단다. 장식이면 `hr` 대신 `role=\"presentation\"`이나 `aria-hidden=\"true\"`를 쓴다.\n- 선 위아래 간격은 부모의 `gap`(`Stack`)이 준다.\n\n## 하지 말 것\n\n- 선을 색 띠나 두꺼운 줄로 꾸미지 않는다.\n- 모든 항목 사이에 선을 긋지 않는다. 간격으로 충분하면 선을 쓰지 않는다.\n",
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
   "readmeSource": "폼 칸을 쌓고 묶고 나란히 놓고, 아래 제출 줄과 오류 요약까지 한 틀로 다루는 배치 틀이다.\n\n## 언제 쓰나\n\n- `ui-field`·`ui-input`·`ui-select`·`ui-check` 같은 칸을 여럿 담는 폼에 쓴다.\n- 칸 하나만 있는 검색 상자 같은 곳에는 쓰지 않는다.\n\n## 마크업\n\n```html\n<form class=\"ui-form-layout\" data-ui=\"form-layout\" novalidate>\n  <div class=\"ui-alert ui-alert--danger ui-form-layout__summary\" role=\"alert\" tabindex=\"-1\" hidden>\n    <i class=\"ui-icon\" data-icon=\"warning-circle\"></i>\n    <div class=\"ui-alert__body\">\n      <div class=\"ui-alert__title\">입력을 확인해 주세요</div>\n      <ul class=\"ui-form-layout__errors\"></ul>\n    </div>\n  </div>\n  <fieldset class=\"ui-form-layout__group\">\n    <legend class=\"ui-form-layout__legend\">기본 정보</legend>\n    <p class=\"ui-form-layout__desc\">다른 멤버에게 보입니다.</p>\n    <div class=\"ui-field\">…</div>\n    <div class=\"ui-form-layout__row\"><div class=\"ui-field\">…</div><div class=\"ui-field\">…</div></div>\n  </fieldset>\n  <div class=\"ui-form-layout__actions\">\n    <button type=\"reset\" class=\"ui-btn ui-btn--ghost\">취소</button>\n    <button type=\"submit\" class=\"ui-btn ui-btn--primary\">저장</button>\n  </div>\n</form>\n```\n\n- 기본은 세로 쌓기다. `ui-form-layout--horizontal`은 라벨을 왼쪽 두 열로 놓고, 폼 상자가 600px 미만이면 세로로 접힌다. 라벨 폭은 `--_label`(200px)이다.\n- `__row`는 두 칸 나란히(`__row--3`은 세 칸), 폼 상자가 480px 미만이면 한 칸씩이다.\n- `__group`은 fieldset 묶음이다. 제목 `__legend`, 설명 `__desc`.\n- `__actions`는 오른쪽 정렬이고 480px 미만에서는 단추가 폭을 나눠 가진다.\n\n## 행동\n\n- `data-ui=\"form-layout\"`이 오류 요약의 링크(`<a href=\"#칸id\">`)를 누르면 그 칸으로 스크롤하고 포커스를 둔다.\n- `Armatura.formLayout.showSummary(form, [{ id, message }])`가 요약을 채우고 보이고 포커스를 요약으로 옮긴다. `hideSummary(form)`으로 숨긴다. `focusField(id)`도 있다.\n\n## 움직임\n\n없다. 요약이 나타나는 것은 상태 바뀜이라 움직이지 않는다.\n\n## 소비자가 주는 것\n\n- 칸, 검증 규칙, 오류 문구. 칸마다 `aria-invalid`와 `ui-field__error`는 소비자가 건다.\n\n## 해야 할 것\n\n- 오류 요약은 제출 뒤 한 번에 모아 보이고, 각 칸 아래에도 같은 문구를 남긴다.\n- 요약의 문구는 무엇이 잘못됐고 어떻게 고치는지 한 문장이다.\n\n## 하지 말 것\n\n- 칸 사이 간격을 칸마다 margin으로 주지 않는다.\n- 제출 줄에 「확인」「예」 같은 단추 글자를 쓰지 않는다.\n\n## 따라오는 제출 줄\n\n화면보다 긴 폼은 `ui-form-layout__actions--sticky`를 더해 제출 줄이 화면 아래에 붙어 따라오게 한다. 바탕은 `bg`로 칠해 아래 내용이 비치지 않는다.\n",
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
   "readmeSource": "열 격자다. 고정 열, 자동 열, 칸 걸치기를 갖고 768px 미만에서는 한 열이 된다.\n\n## 언제 쓰나\n\n- 카드·요약 타일·폼 칸을 같은 너비의 열로 놓을 때 쓴다.\n- 칸 개수에 맞춰 열 수가 알아서 정해지게 하려면 자동 열(`ui-grid--auto`)을 쓴다.\n- 한 줄로 흐르고 줄이 바뀌기만 하면 되는 것은 `Cluster`다.\n\n## 마크업\n\n```html\n<div class=\"ui-grid ui-grid--3 ui-grid--gap-24\">…</div>\n\n<div class=\"ui-grid ui-grid--12\">\n  <div class=\"ui-grid__span-8\">…</div>\n  <div class=\"ui-grid__span-4\">…</div>\n</div>\n\n<div class=\"ui-grid ui-grid--auto\" style=\"--_min: 200px\">…</div>\n```\n\n- 고정 열: `ui-grid--2|3|4|6|12`. 768px 미만에서는 전부 한 열이다.\n- 자동 열: `ui-grid--auto`. 칸의 최소 너비는 `--_min`(기본 240px)이고, 남는 폭은 칸이 나눠 가진다.\n- 칸 걸치기: `ui-grid__span-2|3|4|5|6|7|8|9|10|12`, 한 줄을 다 쓰는 `ui-grid__full`. 12칸을 나누는 짝(2+10, 3+9, 4+8, 5+7, 6+6)이 모두 있다. 한 열로 접히면 풀린다. 없는 이름(예: `span-11`)은 오류 없이 한 칸짜리가 되니 이 목록에서만 고른다.\n- 간격: `ui-grid--gap-8|12|16|24|32`. 없으면 `space-16`이다. 맞춤은 `ui-grid--top`.\n\n## 움직임\n\n없다.\n\n## 소비자가 주는 것\n\n- 칸이 될 자식. 칸 걸치기는 12열 위에서 합이 12가 되게 쓴다.\n\n## 해야 할 것\n\n- 자식 안의 긴 글이 칸을 밀어내지 않는다(자식에 `min-width: 0`이 걸려 있다).\n- 열 수보다 칸 너비가 중요하면 자동 열을 쓴다.\n\n## 하지 말 것\n\n- 자식에 너비를 직접 주어 열을 흉내 내지 않는다.\n- 폭이 아니라 컨테이너 크기에 맞춰야 하는 틀(AppShell 안 등)에 고정 열을 믿고 쓰지 않는다. 접힘은 화면 폭 기준이다.\n",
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
   "readmeSource": "글 안에서 다른 곳으로 이어 주는 링크. 색은 `accent-text`이고 밑줄은 올리거나 포커스할 때만 나온다.\n\n## 언제 쓰나\n\n- 문장 속에서 다른 화면이나 문서로 안내할 때 쓴다.\n- 동작을 일으키는 것(저장·삭제)은 링크가 아니라 `Button`이다.\n- 눈에 띄는 이동 단추가 필요하면 `a`에 `ui-btn` 클래스를 입힌다.\n\n## 마크업\n\n```html\n<a class=\"ui-link\" href=\"/changelog\">업데이트 기록</a>\n\n<a class=\"ui-link ui-link--external\" href=\"https://example.com\"\n   target=\"_blank\" rel=\"noopener\">이용 안내<span class=\"ui-link__ext\"\n   aria-hidden=\"true\">↗</span><span class=\"ui-sr-only\"> (새 탭에서 열림)</span></a>\n\n<a class=\"ui-link ui-link--subtle\" href=\"/settings\">알림 설정 바꾸기</a>\n```\n\n- 바깥 링크(`ui-link--external`)는 끝에 ↗를 붙인다. 화살표는 장식이라 `aria-hidden`, 낭독용 「새 탭에서 열림」은 `ui-sr-only`다. `target=\"_blank\"`에는 `rel=\"noopener\"`를 함께 단다.\n- 약한 링크(`ui-link--subtle`)는 `text-2` 글자다. hover에서 `text`가 된다.\n- **더 보기 링크(`ui-link--more`)**: 절·카드 머리의 오른쪽 끝에서 「이 묶음 전체로 간다」를 말한다. 13px·`text-2`·밑줄 없음(올리면 밑줄)으로 제목보다 조용하다. 머리 줄 안에서 `margin-left: auto`로 오른쪽 끝에 붙고 제목과 기준선을 맞춘다.\n  - 끝 표식은 하나다. 앱 안의 다른 화면으로 가면 `›`, 새 탭으로 바깥에 나가면(`ui-link--external`을 함께) `↗`다. 크기·자리가 같아 표식만 보고 「여기서 이동」과 「새 창」을 가른다.\n  - 글자는 「전체 보기」「변화 전체」처럼 갈 곳을 말한다. 표식을 글자(→)로 다시 쓰지 않는다.\n\n```html\n<div class=\"ui-section__header\">\n  <h3 class=\"ui-section__title\">지금 급한 P0 <span class=\"ui-section__count\">17</span></h3>\n  <a class=\"ui-link ui-link--more\" href=\"/priorities\">전체 보기</a>\n</div>\n<a class=\"ui-link ui-link--more ui-link--external\" href=\"https://github.com/…/pulls\" target=\"_blank\" rel=\"noopener\">GitHub에서 보기<span class=\"ui-sr-only\"> (새 탭에서 열림)</span></a>\n```\n- 방문한 링크도 색이 그대로다.\n- 글자 크기는 정하지 않고 둘레 글자를 따른다. 문장 밖에 혼자 둘 자리(`ui-section__actions`, `ui-heading-row__actions`)는 자리가 14px를 준다. 다른 자리에 혼자 둘 때는 감싸는 요소에 글자 크기를 주거나 `ui-btn ui-btn--ghost ui-btn--sm`을 쓴다.\n- `<button class=\"ui-link\">`에도 쓴다. 브라우저 기본 단추 테두리·바탕·안쪽 여백이 지워지고 글 속 링크와 같은 모양이 된다.\n\n## 움직임\n\n- 글자색 전환은 `duration-quick`, `ease-smooth-out`이다. 밑줄은 즉시 나온다.\n\n## 소비자가 주는 것\n\n- 링크 글자와 `href`. 글자는 어디로 가는지 알 수 있게 쓴다.\n\n## 해야 할 것\n\n- 링크 글자만 읽어도 도착지가 보이게 쓴다(「업데이트 기록」).\n- 밑줄 없이 `accent-text`만으로 구분되는 자리라도 본문 속에서는 주변 글자와 색이 달라야 한다.\n- 새 탭으로 열리면 반드시 알린다.\n\n## 하지 말 것\n\n- 「여기」「클릭」처럼 도착지를 알 수 없는 글자를 링크로 걸지 않는다.\n- 링크를 `div`나 `span`에 클릭 처리로 만들지 않는다.\n- 링크 색을 `accent`로 쓰지 않는다. 글자는 `accent-text`다.\n",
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
   "readmeSource": "제한된 높이나 너비 안에서 내용을 스크롤하는 영역이다. 얇은 스크롤바와 가장자리 선으로 아직 남은 내용이 있는지 표시한다.\n\n## 언제 쓰나\n\n상세 패널의 기록, 긴 항목 목록, 가로로 이어지는 단계처럼 한 구역의 크기를 제한해야 할 때 쓴다. 페이지 전체의 일반적인 읽기 흐름은 브라우저 스크롤을 그대로 쓴다.\n\n## 마크업\n\n```html\n<div class=\"ui-scroll-area\" data-ui=\"scroll-area\"\n     tabindex=\"0\" aria-label=\"주문 처리 기록\"\n     style=\"--_max: calc(var(--control-lg) * 5)\">\n  <ul class=\"ui-list\"><li>주문을 접수했습니다</li></ul>\n</div>\n\n<div class=\"ui-scroll-area ui-scroll-area--horizontal\"\n     data-ui=\"scroll-area\" tabindex=\"0\" aria-label=\"주문 단계\">\n  <div style=\"display:flex; width:max-content; gap:var(--space-16)\">\n    <span>주문 접수</span><span>결제 확인</span><span>상품 준비</span>\n  </div>\n</div>\n```\n\n높이 한계는 `--_max`이며 기본값은 `control-lg`의 다섯 배다. `--horizontal`은 가로 스크롤이다. 안쪽 내용이 실제 영역보다 넓게 되도록 소비자가 배치한다. 스크롤바는 `scrollbar-width: thin`과 WebKit 선택자로 꾸미고 `border-strong`을 사용한다.\n\n## 행동\n\n가장자리 선은 CSS의 scroll-driven animation(`animation-timeline: scroll(self)`)이 그린다. 스크롤 위치에 따라 위(가로형은 시작)는 맨 위가 아닐 때, 아래(가로형은 끝)는 맨 끝이 아닐 때 선이 보인다. 내용이 전부 들어가면 선이 없다. 스크롤 이벤트를 지켜보지 않으므로 메인 스레드 일이 없다.\n\n`animation-timeline`을 모르는 브라우저에서는 스크립트가 대신 스크롤·크기 변화·내용 변경을 지켜 `data-at-top`·`data-at-bottom`(false면 선)을 단다. 이때는 `Armatura.scrollArea.refresh(rootOrId)`로 다시 잴 수 있다. `tabindex`를 빼면 스크립트가 0을 붙인다. 이름은 소비자가 제공한다. 방향키·Page Up·Page Down·Home·End는 브라우저의 기본 스크롤 동작을 따른다.\n\n## 움직임\n\n스크롤 위치를 강제로 보간하거나 그림자를 움직이지 않는다. 남은 내용을 가리는 그라데이션 대신 테두리가 즉시 바뀐다. 미리보기의 처음·마지막 이동 단추도 즉시 스크롤한다.\n\n## 소비자가 주는 것\n\n내용, 한계 높이, 가로형 내부 배치, 영역을 설명하는 `aria-label`을 준다. 기록 추가 뒤 포커스를 어디에 둘지, 새 항목으로 자동 이동할지도 소비자가 정한다.\n\n## 해야 할 것\n\n키보드로 영역에 진입하고 빠져나올 수 있게 둔다. 내부 링크와 단추의 기본 Tab 순서를 지킨다. 좁은 화면에서 중첩 스크롤이 필요한지 확인한다. 빈 영역이나 짧은 내용에서도 양쪽 표시가 없는지 점검한다.\n\n## 하지 말 것\n\n키보드 이벤트를 가로채 기본 스크롤을 막지 않는다. 스크롤바를 완전히 숨기지 않는다. 테두리만으로 영역의 이름을 대신하지 않는다. 필요 없이 고정 높이를 주거나 긴 본문을 작은 창에 가두지 않는다.\n",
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
   "readmeSource": "화면 안의 절 머리. 제목과 건수, 보조 문장, 오른쪽 동작 단추를 한 줄에 묶는다.\n\n## 언제 쓰나\n\n- 한 화면을 여러 묶음으로 나눌 때 각 묶음 위에 쓴다.\n- 누르지 않는 묶음은 카드로 감싸지 않고 절 제목과 구분선으로 나눈다. 카드(`Card`)는 눌리는 것에 먼저 쓴다.\n- 대화상자·서랍 안의 소제목에도 쓴다.\n\n## 마크업\n\n```html\n<section class=\"ui-section\" aria-labelledby=\"s-open\">\n  <div class=\"ui-section__header\">\n    <div class=\"ui-section__heading\">\n      <p class=\"ui-section__eyebrow\">이번 주</p>\n      <div class=\"ui-section__titleline\">\n        <h2 class=\"ui-section__title\" id=\"s-open\">열린 항목</h2>\n        <span class=\"ui-section__count\">3</span>\n      </div>\n      <p class=\"ui-section__desc\">아직 끝나지 않은 일을 보여 줍니다.</p>\n    </div>\n    <div class=\"ui-section__actions\">\n      <button type=\"button\" class=\"ui-btn ui-btn--secondary ui-btn--sm\">항목 추가</button>\n    </div>\n  </div>\n  …내용…\n</section>\n```\n\n- 제목은 `section-title` 스타일(15/24·600, 600px 미만 17/24)의 `h2`다. 건수는 `numeric`처럼 고정폭 숫자(`ui-section__count`), 보조 문장은 `text-3`다.\n- 표지 글자(`ui-section__eyebrow`)는 `overline` 스타일이고 선택이다.\n- `ui-section--divided`를 더하면 위에 `border` 구분선과 `space-24` 여백이 생긴다. 절 사이 간격은 부모의 `gap`(`space-32` 이상)으로 준다.\n- 절은 부모 폭(`minmax(0, 1fr)`)에 맞춘다. 긴 보조 문장이 있어도 좁은 화면에서 부모 밖으로 넘치지 않는다.\n- 절 안의 `ui-heading--3`은 14px로 내려가(`ui-heading--4`와 같다) 절 제목(15px)보다 커지지 않는다.\n- 개수(`ui-section__count`)는 본문 글꼴 + `tabular-nums`다. 코드 글꼴을 쓰지 않아 한글 제목 옆에서 모양이 튀지 않는다(2026-12-06).\n\n## 움직임\n\n- 없다.\n\n## 값이 없는 절\n\n- 같은 종류의 상세(할 일 상세, 결정 상세)는 절 순서가 늘 같다. 값이 없는 절도 빼지 않고 제목 아래 `<p class=\"ui-section__none\">— 없음</p>`을 둔다(`patterns.md` 「목록은 줄이고 상세는 고정한다」).\n\n## 소비자가 주는 것\n\n- 제목, 필요하면 건수·보조 문장·표지 글자·동작 단추.\n- 절 사이 간격을 주는 부모 레이아웃.\n- 건수 숫자. 손으로 적지 않고 데이터에서 센다.\n\n## 해야 할 것\n\n- `section`에 `aria-labelledby`로 제목을 잇는다.\n- 한 절에 동작 단추는 많아야 둘이다. 주 동작은 `secondary`, 덜 중요한 것은 `ghost`다.\n- 화면 제목(`h1`) 아래에서 제목 단계를 건너뛰지 않는다.\n\n## 하지 말 것\n\n- 누르지 않는 묶음을 카드로 감싸지 않는다.\n- 제목 옆에 상태 색 배지를 건수 대신 쓰지 않는다.\n- 보조 문장을 두 줄 넘게 쓰지 않는다.\n",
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
   "readmeSource": "자식을 세로로 쌓고 간격을 부모의 `gap`으로 주는 배치 틀이다.\n\n## 언제 쓰나\n\n- 제목·문단·단추처럼 세로로 늘어놓는 묶음 사이 간격을 줄 때 쓴다.\n- 자식에 margin을 주지 않는다. 간격은 `ui-stack` 하나가 정한다.\n- 가로로 늘어놓고 넘치면 줄을 바꿔야 하면 `Cluster`, 열 격자는 `Grid`를 쓴다.\n\n## 마크업\n\n```html\n<div class=\"ui-stack ui-stack--16\">\n  <h2>알림 설정</h2>\n  <p>받을 알림을 고릅니다.</p>\n  <div class=\"ui-stack ui-stack--4 ui-stack--start\">…</div>\n</div>\n```\n\n- 간격: `ui-stack--2|4|8|12|16|24|32`(각각 `space-*`). 없으면 `space-8`이다.\n- 정렬(가로 방향): `ui-stack--start` · `--center` · `--end` · `--stretch`. 기본은 자식이 폭을 가득 채운다.\n- 내부 변수 `--_gap`을 바꾸면 토큰에 없는 간격도 줄 수 있지만, 토큰 안에서 고르는 것이 기본이다.\n- 자식이 `hr`이나 `Divider`이면 선 위아래 간격도 같은 `gap`이 준다.\n- 정렬을 `start`·`center`·`end`로 주면 자식이 내용 폭만큼만 차지한다. 폭을 채워야 하는 자식(입력 칸)이 있으면 정렬을 주지 않는다.\n\n## 움직임\n\n없다.\n\n## 소비자가 주는 것\n\n- 쌓을 자식과 간격 변형 하나.\n\n## 해야 할 것\n\n- 간격이 의미를 가르게 한다. 같은 묶음 안은 작게(`4`~`8`), 묶음 사이는 크게(`16`~`32`) 준다.\n- 안쪽 묶음도 `ui-stack`으로 겹쳐 쓴다.\n- 자식이 줄어들어야 하면 자식에 `min-width: 0`이 걸려 있다(자동).\n\n## 하지 말 것\n\n- 자식에 `margin-top`을 주어 간격을 만들지 않는다.\n- 가로 배치에 쓰지 않는다. `flex-direction`을 바꾸는 대신 `Cluster`를 쓴다.\n\n## 좁은 폭과 넘침\n\n- 자식은 줄어들지 않는다(`flex-shrink: 0`). 높이가 묶인 칸(스크롤 본문 등)에서 넘치면 자식이 눌리지 않고 부모가 스크롤한다. 이 규칙은 세기가 0(`:where`)이라 자식 부품이 스스로 정한 `flex` 값이 늘 이긴다.\n",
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
   "readmeSource": "행과 열로 읽는 데이터 표의 마크업 층. 행 높이, 고정 열, 선택·동작·펼침 열, 정렬 머리, 불러오는 중과 빈 상태까지 클래스로 입힌다. 표는 읽기용이다 — 찾기·고르기·쪽 나눔이 필요하면 `DataTable`을 쓴다.\n\n## 언제 쓰나\n\n- 같은 속성을 가진 항목 여럿을 비교하며 읽을 때 쓴다(주문 목록, 팀원 목록).\n- 행이 20개를 넘거나 찾기·고르기·일괄 처리가 필요하면 `DataTable`이 맞다. 이 문서의 클래스는 `DataTable` 안에서도 그대로 쓰인다.\n- 항목마다 읽을 것이 많고 속성이 적으면 `Card` 목록이 낫다.\n\n## 마크업\n\n```html\n<div class=\"ui-table-wrap ui-table-wrap--scroll\" style=\"--_max:480px\">\n  <table class=\"ui-table ui-table--compact ui-table--fixed\">\n    <caption>팀원</caption>\n    <thead><tr>\n      <th scope=\"col\" class=\"ui-table__select\">…ui-check…</th>\n      <th scope=\"col\" class=\"ui-table__sticky\" aria-sort=\"ascending\">\n        <button type=\"button\" class=\"ui-table__sort\">이름 <svg>\n          <polyline class=\"ui-table__sort-up\" …/><polyline class=\"ui-table__sort-down\" …/></svg></button>\n      </th>\n      <th scope=\"col\" class=\"ui-table__num\">프로젝트</th>\n      <th scope=\"col\" class=\"ui-table__actions\"><span class=\"ui-sr-only\">동작</span></th>\n    </tr></thead>\n    <tbody>\n      <tr aria-selected=\"true\">\n        <td class=\"ui-table__select\">…</td>\n        <td class=\"ui-table__sticky\"><span class=\"ui-table__primary\">김하늘</span>\n          <span class=\"ui-table__sub\">haneul.kim@example.com</span></td>\n        <td class=\"ui-table__num\">12</td>\n        <td class=\"ui-table__actions\"><button class=\"ui-btn ui-btn--ghost ui-btn--icon ui-btn--sm\" aria-label=\"…\">…</button></td>\n      </tr>\n    </tbody>\n  </table>\n</div>\n```\n\n| 클래스 | 뜻 |\n| --- | --- |\n| `ui-table--compact` · `--comfortable` | 셀 세로 `space-6` · `space-16`(기본 `space-12`) |\n| `ui-table--fixed` | 고정 배치. 열 너비는 `col`로 준다 |\n| `ui-table-wrap--scroll` | 세로 스크롤. 높이는 `--_max`(기본 480px), 머리는 위에 붙는다 |\n| `ui-table__sticky` | 첫 열 고정. 오른쪽 구분선은 같은 칸의 안쪽 그림자(`inset -1px 0 var(--border)`)라 아래 선과 끊기지 않는다 |\n| `ui-table__select` | 선택 열(폭 40px, `ui-check`를 가운데). 선택된 행은 `aria-selected=\"true\"` |\n| `ui-table__actions` | 행 동작 열. 포인터에서는 행에 올리거나 포커스가 들어올 때만 진하고, 터치에서는 늘 보인다 |\n| `ui-table__truncate` | 안쪽 요소를 한 줄로 줄인다. 폭은 `--_w`(기본 240px). `title`로 전체를 보인다 |\n| `ui-table__sub` | 칸 안의 두 번째 줄(`text-3`) |\n| `[data-collapse]`(th·td) | 상세 칸이 열려 본문이 좁아지면 접히는 열. 같은 열의 머리와 칸에 모두 단다 |\n| `ui-table__group` · `ui-table__group-name` | 묶음 머리 행(`tr`). 아래 행들을 묶는 이름 줄로, 바탕이 `surface-sunken` 한 단계이고 이름은 굵다. 보조 줄은 `ui-table__sub`, 묶음 합계는 오른쪽 `ui-table__num` 칸이다 |\n| `ui-table__expand` · `tr.ui-table__detail` | 펼침 단추(`aria-expanded`)와 `colspan` 상세 행 |\n| `ui-table__sort` | 정렬 머리 단추. 모양이 `aria-sort`를 따른다(위아래 → 위 → 아래) |\n| `tbody[aria-busy=\"true\"]` · `tr.ui-table__loading` | 스켈레톤 행 |\n| `tr.ui-table__empty` | 빈 행. 안에 `ui-empty ui-empty--compact` |\n| `ui-table__primary` · `ui-table__num` · `ui-table__row--interactive` | 첫 열 주된 글자 · 숫자 열 · 눌리는 행. 눌리는 행은 포인터를 올리면(`hover: hover` 화면만) `surface-hover`, 누르는 동안 `surface-pressed`다 |\n| `ui-table--stack` + `ui-table-wrap--stack` | 감싸개가 600px 미만이면 행을 2~3줄 목록 모양으로 쌓는다. 칸 자리는 `data-narrow`(아래 「좁은 폭」) |\n\n- 머리 칸은 둘로 갈린다. `thead`·`scope=\"col\"`은 옅은 바탕에 위에 붙는 열 머리이고, `tbody`의 `<th scope=\"row\">`는 칸처럼 읽히는 행 머리(본문 글자색, 12px 아닌 13px, 붙지 않음)다.\n- 열 머리는 낱말 단위로 줄을 바꾼다. 긴 머리가 열을 넓히지 않는다. 숫자 열 머리(`ui-table__num`)와 동작 열만 한 줄이다.\n\n## 움직임\n\n- 데이터를 읽는 표는 움직이지 않는다. 정렬·필터로 행이 바뀌어도 애니메이션이 없다.\n- 움직이는 것은 펼침 갈매기의 회전(`duration-fast`)뿐이다.\n\n## 소비자가 주는 것\n\n- `caption`이나 `aria-label`, 모든 머리 칸의 `scope=\"col\"`.\n- 정렬 머리의 `aria-sort`와 정렬 처리, 선택 상태, 행 클릭·Enter 처리. 이 모두를 대신 해 주는 것이 `DataTable`이다.\n- 숫자는 천 단위 쉼표를 찍고 단위는 머리에 둔다.\n\n## 해야 할 것\n\n- 숫자 열은 오른쪽으로 맞춘다. 상태는 낱말이 든 `Badge`로 보인다.\n- 아이콘 단추에는 `aria-label`을 단다.\n- 불러오는 중에는 `aria-busy`와 스켈레톤을, 비면 첫 동작이 있는 빈 행을 둔다.\n\n## 하지 말 것\n\n- 화면 배치를 잡으려고 표를 쓰지 않는다.\n- 행 전체를 누르게 하면서 안에 단추를 겹쳐 두지 않는다.\n- 상태를 점이나 색 하나로만 말하지 않는다.\n- 행 높이 변형이나 `--_max`를 인라인 값으로 새로 만들지 않는다. 정해진 변형 중에서 고른다.\n\n## 선 두 단계\n\n- 바깥 틀과 열 머리 아래 선은 `border`, 행 사이(행 머리 칸·`td`·쌓인 행)는 한 단계 옅은 `border-subtle`이다. 고정 첫 열의 세로선(안쪽 그림자)은 `border` 그대로다.\n- 열 묶음 머리(`th[scope=\"colgroup\"]`)는 13px·600 글자에 `bg-subtle` 바탕이다. 여러 칸을 덮는(`colspan`) 칸에는 첫 열 고정의 세로선을 긋지 않는다.\n- 정렬 화살표(`ui-table__sort`)는 정렬된 열(`aria-sort`)에만 늘 보인다. 나머지 열은 머리에 포인터를 올리거나 키보드 초점이 왔을 때만 보인다.\n\n## 좁은 폭과 넘침\n\n- 숫자 칸(`ui-table__num`)은 본문 글꼴에 `tabular-nums`다. 같은 화면의 다른 금액과 숫자 모양이 같다.\n- `ui-table-wrap`이 가로로 넘치면 더 있는 쪽 끝에 안쪽 그림자가 생긴다. 넘침은 스크립트(`bundle.js` 코어)가 재어 `data-overflow-start`·`data-overflow-end`를 단다. 첫 열이 고정된 표는 시작 쪽 그림자 대신 고정 칸의 구분선이 그 몫을 한다.\n- 감싸개는 표와 그림자를 한 칸에 겹치는 격자(`minmax(min-content, 1fr)`)다. 표 말고 다른 요소를 감싸개에 직접 넣지 않는다.\n- 상세 행 안에 하위 표(`td > .ui-table`)를 두면 칸 여백 없이 부모 열 격자에 붙는다. DataTable이 부모 열 폭을 복사해 숫자 열을 위아래로 맞춘다.\n\n## 좁은 폭\n\n화면 폭 600px 미만에서 감싸개(`ui-table-wrap`)는 바깥 상자를 버리고 화면 끝까지 붙는다. 쪽 여백(`--page-gutter`)만큼 음수 여백을 쓰고, 좌우 테두리·모서리를 없애고 위·아래 선만 `border-subtle`로 남긴다. 첫 칸·끝 칸(쌓인 표는 행 좌우)의 안쪽 여백이 `--page-gutter`와 같아져 행 글자가 쪽 제목과 같은 선(16px)에서 시작한다. 첫 칸이 선택 칸(`ui-table__select`)이면 칸이 그만큼 넓어져 체크 상자 왼쪽이 같은 선에 온다. 칸 바탕은 페이지 바탕(`bg`)이라 어두운 테마에서도 표만 다른 띠가 되지 않는다. 카드(`ui-card`)·대화상자·서랍·바닥 시트·팝오버·앱 틀 상세 안, 그리고 `data-bleed=\"off\"`를 단 요소 안에서는 상자 그대로다.\n\n쌓인 표의 행 사이 선은 글자 시작선(16px)에서 오른쪽 끝까지 긋는다. 선은 행의 배경 그림이라 고른 행·눌린 행의 바탕이 바뀌어도 남는다.\n\n수식어가 없는 `ui-table`은 390px에서도 표 모양을 지키고 가로로 스크롤한다. 행을 목록 모양으로 쌓으려면 표에 `ui-table--stack`, 감싸개에 `ui-table-wrap--stack`을 단다. 감싸개가 컨테이너(`ui-table-stack`)이고, 감싸개 폭이 600px보다 좁을 때만 쌓는다. `DataTable`은 이 수식어를 스스로 단다.\n\n```html\n<div class=\"ui-table-wrap ui-table-wrap--stack\">\n  <table class=\"ui-table ui-table--stack\">\n    <thead>…</thead>\n    <tbody><tr>\n      <td data-narrow=\"title\"><span class=\"ui-table__primary\">A-20418</span><span class=\"ui-table__sub\">무선 이어폰 외 1건</span></td>\n      <td data-narrow=\"meta\">김하늘</td>\n      <td data-narrow=\"end\"><span class=\"ui-badge ui-badge--info\">…배송 중</span></td>\n      <td class=\"ui-table__num\" data-narrow=\"end\">128,000원</td>\n    </tr></tbody>\n  </table>\n</div>\n```\n\n| `data-narrow` | 600px 미만에서 |\n| --- | --- |\n| `title` | 1행 왼쪽. 남은 폭을 다 쓰고, `ui-table__sub`가 그 아래 둘째 줄이 된다 |\n| `end` | 1행 오른쪽, 한 줄. 금액·상태·동작 단추 |\n| `meta` | 2행. 칸끼리 「 · 」로 이어진 한 줄이고 `type-body-sm`·`text-2`다 |\n| `hide` | 숨김 |\n| (없음) | `td`는 `meta`, `tbody`의 행 머리 `th`는 `title`로 본다 |\n\n- 열 머리(`thead`)는 화면에서만 숨고 화면 낭독기에는 남는다. 칸 여백·선·바탕은 없어지고 행이 바탕과 아래 선을 맡는다. 행 여백은 `space-12` `space-16`, 최소 높이는 44px다.\n- 선택 칸(`ui-table__select`)과 `[data-collapse]` 칸은 숨는다. 표에 `data-narrow-select`를 달면 선택 칸이 1행 맨 앞에 나온다.\n- 고정 열(`ui-table__sticky`)과 가로 넘침 그림자는 이 폭에서 꺼진다. 상세 행·묶음 머리 행·빈 행은 한 칸이 줄을 다 쓴다.\n- 390px 캡처에서 볼 것: 표가 가로로 밀리지 않는가, 1행 오른쪽 값이 줄을 바꾸지 않는가, 2행 첫 값 앞에 「·」가 없는가.\n",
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
   "readmeSource": "같은 자리의 내용을 바꾸는 탭. 밑줄 탭과 분할 단추 두 모양이 있다.\n\n## 언제 쓰나\n\n- 한 화면 안에서 같은 층위의 보기 몇 개를 오갈 때 쓴다(개요·작업·멤버).\n- 분할 단추(`ui-tabs--segmented`)는 짧은 글자의 선택지를 한 줄로 고를 때 쓴다(일·주·월).\n- 화면 이동은 탭이 아니라 내비게이션과 링크다.\n- 탭이 일곱 개를 넘으면 구조를 다시 본다.\n\n## 마크업\n\n```html\n<div class=\"ui-tabs\" data-ui=\"tabs\">\n  <div class=\"ui-tabs__list\" role=\"tablist\" aria-label=\"프로젝트 보기\">\n    <button type=\"button\" class=\"ui-tabs__tab\" role=\"tab\"\n            id=\"t1\" aria-selected=\"true\" aria-controls=\"p1\">개요</button>\n    <button type=\"button\" class=\"ui-tabs__tab\" role=\"tab\"\n            id=\"t2\" aria-selected=\"false\" aria-controls=\"p2\" tabindex=\"-1\">\n      작업 <span class=\"ui-badge ui-badge--count\">12</span>\n    </button>\n  </div>\n  <div class=\"ui-tabs__panel\" role=\"tabpanel\" id=\"p1\" aria-labelledby=\"t1\">…</div>\n  <div class=\"ui-tabs__panel\" role=\"tabpanel\" id=\"p2\" aria-labelledby=\"t2\" hidden>…</div>\n</div>\n```\n\n- 분할 단추는 바깥 요소에 `ui-tabs--segmented`를 더한다.\n- 개수는 탭 안의 `ui-badge ui-badge--count`다. 탭 안에서는 체리 원이 아니라 중립 회색 원(`surface-sunken` 바탕, `text-2` 글자)이고, 고른 탭의 개수 글자만 `text`다. 체리는 한 화면 세 자리까지라 탭 개수가 그 자리를 다 쓰지 않게 한다.\n- 표시줄(`ui-tabs__indicator`)은 스크립트가 목록 맨 앞에 만든다. 표시줄이 생기면 탭의 `::after` 밑줄은 숨는다.\n\n## 행동\n\n- `data-ui=\"tabs\"`를 단 요소에 붙는다. 탭을 누르면 `aria-selected`, `tabindex`(선택된 것만 0), 패널의 `hidden`을 스크립트가 갱신한다. 분할 단추처럼 패널 하나를 나눠 쓰면 패널의 `aria-labelledby`만 바뀐다.\n- 좌우 화살표는 꺼지지 않은 다음·이전 탭으로 옮기며 바로 선택한다(끝에서 돌아온다). Home·End는 처음·끝이다.\n- 선택이 바뀌면 `ui-tabs:change` 이벤트가 오른다(옛 이름도 함께 오르지만 다음 큰 판에서 빠진다)(`detail.tab`).\n- 목록이나 탭의 크기가 바뀌면(`ResizeObserver`, 글꼴 로딩 포함) 표시줄 자리를 다시 잡는다.\n\n## 움직임\n\n- 표시줄이 선택 탭으로 미끄러진다: `duration-fast`, `ease-smooth-out`. 자리는 `--_x`(위치)·`--_w`(폭 배율)로 받고 `translate`·`scale`로 움직인다.\n- 분할 단추는 흰 알약이 같은 시간·곡선으로 미끄러진다. 알약은 모서리가 일그러지지 않게 `scale` 대신 `width`를 쓴다.\n- 처음 자리는 움직임 없이 잡는다.\n\n## 소비자가 주는 것\n\n- 탭 글자. 짧은 명사로 쓴다.\n- `role=\"tablist\"`에 `aria-label`, 탭마다 `role=\"tab\"`·`id`·`aria-selected`·`aria-controls`, 패널마다 `role=\"tabpanel\"`·`aria-labelledby`.\n- 못 쓰는 탭은 `disabled`다.\n\n## 해야 할 것\n\n- 선택된 탭은 글자색(`accent-text`)과 굵기와 밑줄이 함께 바뀐다. 색만으로 알리지 않는다.\n- 탭이 많아 넘치면 목록이 가로로 스크롤된다. 글자를 줄이지 않는다.\n- 개수 배지는 숫자만 넣는다.\n\n## 하지 말 것\n\n- 서로 다른 층위의 화면을 탭으로 묶지 않는다.\n- 탭 안에 탭을 두지 않는다.\n- 선택 표시를 클래스로 따로 만들지 않는다. `aria-selected`가 스타일을 켠다.\n- 꺼진 탭을 `opacity`로 흐리지 않는다.\n\n## 좁은 폭과 넘침\n\n- hover 때 글자가 진해지는 것은 `(hover: hover)` 기기에서만이다. 손가락 화면에서는 누르는 동안만 눌림 바탕(`surface-pressed`)이 보이고, 손을 떼면 남지 않는다.\n- 탭이 넘치면 마지막 탭 뒤에 16px 여백이 생기고, 더 있는 쪽 끝이 24px 흐려진다. 넘침은 스크립트(`bundle.js` 코어)가 재어 `data-overflow-start`·`data-overflow-end`를 단다.\n",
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
   "readmeSource": "현재 위치까지의 경로를 앞에서부터 보여 주고, 앞 항목으로 돌아가는 링크가 된다.\n\n## 언제 쓰나\n\n- 화면이 두 단계 이상 깊고, 사용자가 위 단계로 돌아갈 일이 있을 때 쓴다.\n- 한 단계뿐인 화면에는 쓰지 않는다. 화면 제목만 둔다.\n- 같은 층위 화면을 오가는 일은 `Tabs`나 `SidebarNav`가 맡는다.\n\n## 마크업\n\n```html\n<nav class=\"ui-breadcrumb\" aria-label=\"경로\">\n  <ol class=\"ui-breadcrumb__list\">\n    <li class=\"ui-breadcrumb__item\">\n      <a class=\"ui-breadcrumb__link\" href=\"/projects\">프로젝트</a>\n      <span class=\"ui-breadcrumb__sep\" aria-hidden=\"true\"><i class=\"ui-icon\" data-icon=\"caret-right\"></i></span>\n    </li>\n    <li class=\"ui-breadcrumb__item\">\n      <span class=\"ui-breadcrumb__current\" aria-current=\"page\">작업 목록</span>\n    </li>\n  </ol>\n</nav>\n```\n\n- 길 때는 가운데 항목을 `ui-breadcrumb__more` 단추(`aria-label`에 숨은 개수)로 줄인다. 누르면 숨은 항목을 펼친다. 미리보기의 스크립트가 한 예다.\n\n## 움직임\n\n- 링크 색과 단추 바탕은 `duration-quick`, `ease-smooth-out`으로 바뀐다. 그 밖의 움직임은 없다.\n\n## 소비자가 주는 것\n\n- 항목 글자와 주소. 마지막 항목은 링크가 아니라 글자다.\n- 구분 갈매기 아이콘(선 아이콘 한 벌에서 고른 것).\n- 줄임 단추가 펼칠 항목 목록.\n\n## 해야 할 것\n\n- `nav`에 `aria-label=\"경로\"`를 달고, 항목은 `ol`로 묶는다.\n- 마지막 항목에 `aria-current=\"page\"`를 단다. 색(`text`)과 굵기가 앞 항목(`text-2`)과 다르다.\n- 구분 갈매기는 장식이라 `aria-hidden=\"true\"`다.\n- 항목 이름은 화면 제목과 같은 말을 쓴다.\n\n## 하지 말 것\n\n- 마지막 항목을 링크로 만들지 않는다.\n- 구분 기호를 글자(`>`·`/`)로 적어 화면 낭독기가 읽게 하지 않는다.\n- 경로에 없는 화면(최근 본 것)을 섞지 않는다.\n\n## 좁은 폭과 넘침\n\n- 경로는 한 줄이다. 줄을 바꾸면 꺾쇠만 첫 줄 끝에 남으므로, 대신 마지막 항목(현재 화면)이 말줄임표로 줄어든다. 앞 항목 링크는 16em에서 말줄임한다.\n",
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
   "readmeSource": "휴대폰 아래 탭 막대와, 위쪽 막대의 메뉴 단추로 여는 전체 화면 메뉴다.\n\n## 언제 쓰나\n\n- 주요 화면이 넷~다섯일 때 아래 탭 막대(`ui-mobile-nav`)를 쓴다. 여섯이 넘으면 전체 화면 메뉴로 보낸다.\n- `TopNav`나 상단 막대의 메뉴 단추가 열 패널은 전체 화면 메뉴(`ui-mobile-menu`)다.\n\n## 마크업\n\n```html\n<nav class=\"ui-mobile-nav ui-mobile-nav--fixed\" data-ui=\"mobile-nav\" data-select aria-label=\"하단 메뉴\">\n  <a class=\"ui-mobile-nav__item\" href=\"/\" aria-current=\"page\">\n    <span class=\"ui-mobile-nav__icon\"><i class=\"ui-icon\" data-icon=\"house\"></i></span>\n    <span class=\"ui-mobile-nav__label\">홈</span>\n  </a>\n  …\n</nav>\n\n<dialog class=\"ui-mobile-menu\" id=\"menu\" data-ui=\"mobile-menu\" aria-label=\"메뉴\">\n  <div class=\"ui-mobile-menu__panel\">\n    <div class=\"ui-mobile-menu__head\"><p class=\"ui-mobile-menu__title\">메뉴</p><button data-ui-close aria-label=\"메뉴 닫기\">…</button></div>\n    <nav class=\"ui-mobile-menu__body\">\n      <ul class=\"ui-mobile-menu__list\"><li><a class=\"ui-mobile-menu__link\" href=\"/\">홈</a></li></ul>\n    </nav>\n    <div class=\"ui-mobile-menu__foot\">…</div>\n  </div>\n</dialog>\n```\n\n- 탭 항목의 아이콘은 선 아이콘 한 벌이다. 선택(`aria-current=\"page\"`)이면 같은 아이콘의 색만 `key`(체리)가 되고 글자는 `accent-text` 600이다. 고른 탭만 채운 아이콘으로 바꾸지 않는다 — 채운 아이콘이 더 넓고 무거워 고른 탭만 다른 모양이 된다. 예전 마크업처럼 아이콘을 두 벌 넣으면 두 번째(채운) 아이콘은 그리지 않는다.\n- 막대 아래는 `env(safe-area-inset-bottom)`만큼 비운다. `--fixed`는 화면 아래에 붙인다.\n- 전체 화면 메뉴는 앱 틀(`AppShell`)의 사이드바 서랍과 한 모양이다. 표면은 두 테마 모두 `surface-raised`, 링크 글자는 15px/24px(높이 `control-lg`), 현재 쪽(`aria-current=\"page\"`)은 `accent-soft` 바탕 + `accent-text` 600이다.\n- 쪽이 많아 묶음과 접히는 하위 목록이 필요하면 본문 안에 `nav.ui-sidebar`(`data-ui=\"sidebar\"`)를 그대로 둔다. 바탕·선·240px 폭이 빠지고, 항목은 15/24 글자에 높이 `control-lg`, 하위 링크는 `control-md`(손가락 화면 44px)가 된다. 앱 틀 서랍 안 사이드바와 같은 모양이다.\n- 본문(`__body`)의 좌우 여백 16px이 시작선 하나다. 묶음 제목과 입력 칸은 이 선에서 시작하고, 눌리는 행(`__list`, 본문 바로 안의 `ui-tree`·`ui-sidebar__list`)은 안쪽 여백 8px만큼 음수 여백으로 밖으로 나가 글자가 같은 16px 선에 선다.\n- 바닥(`__foot`)은 위 선, 16px 여백, 단추가 폭을 나눠 가지는 구성이다. 앱 틀 서랍에 바닥을 둘 때도 `ui-drawer__foot`(480px 이하에서 같은 구성)을 쓴다.\n\n## 좁은 폭\n\n- 이 부품은 휴대폰 폭(390px 기준)용이다. 넓은 화면에서 탭 막대를 숨기는 일은 제품이 한다. 보통 768px 이상에서 `TopNav`나 `AppShell` 사이드로 바꾼다.\n- 탭은 폭을 똑같이 나눈다. 다섯 개면 390px에서 한 탭이 78px이고, 길면 글자가 말줄임(…)이 된다.\n- 탭을 누르는 동안 바탕이 `surface-pressed`가 되고 아이콘이 `scale-medium`(0.97배)로 줄었다 돌아온다. 탭 막대에는 hover 바탕이 없다. 전체 화면 메뉴 링크의 hover는 마우스가 있는 화면(`@media (hover: hover)`)에서만 칠한다.\n- `--fixed` 탭 막대와 `ActionBar`가 한 화면에 있으면 `ActionBar`가 탭 막대 위(56px + 1px 선 + 안전 영역)에 선다.\n\n## 행동\n\n- 탭 막대: `data-select`가 있으면 누른 탭이 선택되고 `ui-mobile-nav:select`(`detail.item`)가 뜬다.\n- 전체 화면 메뉴: 여는 단추 `data-ui-open=\"id\"`, 닫는 단추 `data-ui-close`. 링크를 누르거나 Esc를 누르면 닫힌다. 메뉴는 `<dialog>`이고 `showModal()`로 열려, 뒤 문서는 브라우저가 비활성으로 두고 닫히면 포커스가 단추로 돌아온다. 이름은 `<dialog>`의 `aria-label`이다. `Armatura.mobileNav.open(id)` · `close(id)`.\n\n## 움직임\n\n전체 화면 메뉴는 옆에서 들어온다. 열림 `duration-slow`, 닫힘 `duration-medium`, `blur-small`, `ease-smooth-out`. 탭 아이콘 색 바뀜은 `duration-quick`.\n\n## 소비자가 주는 것\n\n- 탭 항목(아이콘·글자), 메뉴 링크, 하단 동작 단추.\n\n## 해야 할 것\n\n- 탭 글자는 짧게(두~네 글자) 쓴다. 아이콘만 두지 않는다.\n- 본문 아래가 탭 막대에 가리지 않게 `--fixed`를 쓸 때는 본문에 막대 높이만큼 여백을 둔다.\n\n## 하지 말 것\n\n- 탭이 여섯 개를 넘지 않게 한다.\n- 선택 표시를 색만으로 하지 않는다(글자가 600으로 굵어지고 `aria-current`가 같이 간다).\n",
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
   "readmeSource": "긴 목록을 쪽으로 나눠 넘기는 단추 묶음. 쪽 번호형과, 건수 글자와 이전·다음만 두는 작은 형이 있다.\n\n## 언제 쓰나\n\n- 표나 목록이 한 화면에 다 들어가지 않고, 사용자가 몇 번째 쪽인지 알아야 할 때 쓴다.\n- 쪽 번호형은 데스크톱 표에, 작은 형(`ui-pagination--compact`)은 좁은 패널과 휴대폰에 쓴다.\n- 끝없이 이어 읽는 목록에는 쓰지 않는다. 「더 보기」 단추를 쓴다.\n\n## 마크업\n\n```html\n<nav class=\"ui-pagination\" data-ui=\"pagination\"\n     data-total=\"12\" data-page=\"5\" aria-label=\"쪽 넘김\"></nav>\n\n<nav class=\"ui-pagination ui-pagination--compact\" data-ui=\"pagination\"\n     data-count=\"1284\" data-size=\"20\" aria-label=\"쪽 넘김\"></nav>\n```\n\n- `data-total`은 전체 쪽 수, `data-page`는 현재 쪽(1부터)이다. 스크립트가 안쪽 단추를 그린다.\n- `data-count`(전체 건수)와 `data-size`(한 쪽 건수)를 주면 작은 형이 된다. 「1–20 / 1,284건」 글자는 스크립트가 센다.\n- 이전·다음은 `ui-btn--secondary ui-btn--sm`이다. 첫 쪽의 「이전」, 끝 쪽의 「다음」은 `disabled`다.\n- 현재 쪽은 `aria-current=\"page\"`, `accent-soft` 바탕에 `accent-text` 글자다. 숫자는 `tabular-nums`다.\n\n## 행동\n\n- 단추를 누르면 쪽이 바뀌고 `ui-pagination:change` 이벤트가 오른다. `event.detail.page`에 새 쪽이 들어 있다.\n- `Armatura.pagination.set(el, page)`로 코드에서 쪽을 바꾼다(이벤트도 오른다). `get(el)`은 현재 쪽을 돌려준다.\n- 거르기·검색으로 전체 쪽 수가 바뀌면 `Armatura.pagination.set(el, { total, page })`를 부른다. 건수 형은 `{ count, size, page }`다. 주지 않은 값은 그대로 두고, 현재 쪽이 새 전체보다 크면 마지막 쪽으로 당긴다. 쪽이 달라지면 `ui-pagination:change`가 오르고, `silent: true`를 함께 주면 오르지 않는다. 건수 형에서는 `total`을 무시하고 `count`·`size`로 센다.\n- `data-total`·`data-page`·`data-count`·`data-size` 속성을 바꿔도 따라간다(`MutationObserver`). 이 경로는 이벤트를 올리지 않으며, 쪽이 당겨지면 `data-page`가 고쳐 쓰인다.\n- 쪽이 많으면 처음·끝·현재 앞뒤 하나만 두고 나머지는 「…」로 줄인다.\n- 키보드: Tab으로 단추를 옮기고 Enter·Space로 누른다. 다시 그린 뒤 포커스는 누른 단추 자리에 남는다.\n\n## 움직임\n\n- 바탕과 글자색 전환은 `duration-quick`, `ease-smooth-out`이다. 쪽 내용이 바뀌는 움직임은 소비자가 정한다.\n\n## 소비자가 주는 것\n\n- 전체 쪽 수(또는 건수와 쪽 크기)와 현재 쪽. 거르기로 바뀌면 `set(el, { total, page })`로 다시 준다.\n- `ui-pagination:change`를 받아 해당 쪽의 데이터를 불러와 그리는 코드.\n- `aria-label`.\n\n## 해야 할 것\n\n- 쪽을 바꾸면 표나 목록 영역의 스크롤을 위로 올리고, 바뀐 사실을 `aria-live` 영역에 알린다.\n- 건수는 천 단위 쉼표로 쓴다(`1,284건`).\n- 전체가 한 쪽이면 묶음 자체를 숨긴다.\n\n## 하지 말 것\n\n- 쪽 번호를 열 개 넘게 펼치지 않는다.\n- 현재 쪽을 색만으로 알리지 않는다. `aria-current`와 굵기가 함께 간다.\n- 끝 쪽에서 「다음」을 흐리게(`opacity`) 만들지 않고 `disabled`로 둔다.\n\n## 좁은 폭과 넘침\n\n- 쪽 넘김은 한 줄이다(줄바꿈 없음). 자기 폭이 420px보다 좁으면 쪽 번호 목록을 숨기고 「3 / 60」 위치(`ui-pagination__summary ui-pagination__position`, 화면 낭독은 「60쪽 중 3쪽」)와 이전·다음만 보인다. 폭은 쪽 넘김 자신을 재므로(`container-type: inline-size`) 블록 폭을 받는 자리에 둔다. 내용 폭으로 줄어드는 줄 안에 넣을 때는 바깥 줄을 컨테이너로 삼는다(DataTable 바닥 줄이 그 예).\n- 600px 미만 화면에서는 건수 글자(`--compact`의 「1–20 / 140건」)와 쪽 번호 목록을 빼고 「이전 · 1 / 7 · 다음」만 가운데 둔다. 쪽이 하나뿐인 `--compact`는 넘길 곳이 없으니 거꾸로 이전·다음을 빼고 건수 글자만 둔다(스크립트가 `data-single`을 단다). 이전·다음과 쪽 번호 단추는 손가락 화면과 600px 미만 화면에서 44px다.\n- 전체 쪽이 1이면 스크립트가 `hidden`을 단다. 건수 요약이 있는 `--compact`(`data-count`)는 요약을 보이려고 남긴다.\n- 꺼진 이전·다음은 켜진 단추와 같은 테두리 모양에 흐린 글자(`text-disabled`)다. 회색 채움으로 바뀌지 않는다.\n",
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
   "readmeSource": "이 화면의 절마다 몇 건이 있는지 보이고, 누르면 그 절로 가는 목차 타일 줄이다.\n\n## 언제 쓰나\n\n- 한 화면이 종류별 절(`Section`) 여럿으로 나뉘고, 절마다 건수가 있을 때 맨 위에 둔다: 점검 화면, 받은 일 정리, 검토 대기 목록.\n- 어느 절에 볼 것이 몰려 있는지 먼저 보여 주고, 눌러서 바로 그 절로 내려가게 한다.\n- **`Stat`과의 차이.** `Stat`은 대시보드의 집계 숫자다(방문자 1,284명, 변화량, 추이선). 이 컴포넌트는 같은 화면 아래에 있는 절의 목차이고, 숫자는 그 절의 건수다. 숫자를 누르면 다른 화면으로 가지 않고 이 화면 안에서 움직인다.\n- 절을 거르거나 바꾸는 것은 `Tabs`·`SegmentedControl`이다. 이 타일은 아래 절을 모두 둔 채 그 자리로 가기만 한다.\n\n## 마크업\n\n```html\n<nav class=\"ui-section-summary\" aria-label=\"이 화면 요약\">\n  <ul class=\"ui-section-summary__list\">\n    <li><a class=\"ui-section-summary__item ui-section-summary__item--danger\" href=\"#conflict\">\n      <span class=\"ui-section-summary__count\">3</span>\n      <span class=\"ui-section-summary__label\">문서끼리 충돌·확인 요청</span>\n    </a></li>\n    <li><a class=\"ui-section-summary__item ui-section-summary__item--danger ui-section-summary__item--empty\" href=\"#diverge\">\n      <span class=\"ui-section-summary__count\">0</span>\n      <span class=\"ui-section-summary__label\">결정과 다른 기획서</span>\n    </a></li>\n  </ul>\n</nav>\n\n<section class=\"ui-section\" id=\"conflict\" aria-labelledby=\"conflict-t\">\n  <div class=\"ui-section__header\">…<h2 class=\"ui-section__title\" id=\"conflict-t\">문서끼리 충돌·확인 요청</h2><span class=\"ui-section__count\">3</span>…</div>\n  …\n</section>\n```\n\n- 타일은 링크다. `href`는 아래 `ui-section`의 `id`를 가리킨다. 타일의 글자와 절 제목, 타일의 숫자와 절의 `ui-section__count`는 같게 둔다.\n- 상태: `--danger`·`--warning`·`--info`·`--success`. 라벨 앞 점 하나만 그 색이 된다. 상태가 없는 절은 변형 없이 두면 회색 점이다. 뜻은 README의 상태 색 표를 따른다(먼저 고칠 것 `danger`, 결정이 필요한 것 `warning`, 기다리는 것 `info`).\n- 0건: `--empty`를 더한다. 숫자가 흐려지고 점이 속 빈 점이 된다. 타일은 빼지 않는다. 절이 늘 같은 자리에 있어야 비교된다.\n- 타일은 자동 열 격자로 놓이고(최소 148px, 휴대폰에서 두 열), 폭이 좁으면 줄을 바꾼다. 라벨이 두 줄이 되면 점은 첫 줄에 붙는다.\n\n## 행동\n\n- 스크립트가 없다. 누르면 브라우저가 그 절로 스크롤하고 주소에 `#id`가 붙는다. 뒤로 가기로 돌아온다.\n- 움직임 줄이기가 아니면 문서(또는 `AppShell` 본문)가 미끄러지듯 스크롤한다(`scroll-behavior: smooth`).\n- `id`가 있는 `ui-section`은 도착할 때 위에 `space-24`를 남긴다(`scroll-margin-top`). 위에 붙어 있는 막대가 더 높으면 제품이 스크롤 상자에 `scroll-padding-top`을 준다.\n- 지금 보고 있는 절을 표시하려면 제품이 그 타일에 `aria-current=\"true\"`를 단다(테두리가 `accent`).\n\n## 움직임\n\n- 테두리 색 전환만 `duration-quick`이다. 스크롤은 브라우저의 부드러운 스크롤이다.\n\n## 소비자가 주는 것\n\n- 절마다 타일 하나: 건수, 절 이름과 같은 라벨, 상태, 0건 표시.\n- `nav`의 이름(`aria-label`). 링크 글자가 「3 문서끼리 충돌·확인 요청」으로 읽히므로 따로 설명을 달지 않는다.\n\n## 해야 할 것\n\n- 타일 순서를 아래 절 순서와 같게 둔다.\n- 상태 색은 절의 종류마다 하나로 고정한다. 건수에 따라 색을 바꾸지 않는다(0건은 `--empty`로만 누른다).\n\n## 하지 말 것\n\n- 타일에 왼쪽 색 막대나 칠한 바탕을 쓰지 않는다. 상태는 점 하나로 말한다.\n- 변화량·추이선을 넣지 않는다. 그것은 `Stat`이다.\n- 다른 화면으로 가는 링크로 쓰지 않는다. 그럴 때는 `Stat --interactive`나 `Card --interactive`다.\n",
   "previewHeight": 560,
   "thumb": true,
   "usedIn": []
  },
  {
   "name": "SidebarNav",
   "group": "Navigation",
   "summary": "앱 왼쪽에 고정되는 내비게이션. 서비스 이름, 묶음 머리, 항목, 접히는 하위 목록으로 이루어진다.",
   "readme": true,
   "readmeSource": "앱 왼쪽에 고정되는 내비게이션. 서비스 이름, 묶음 머리, 항목, 접히는 하위 목록으로 이루어진다.\n\n## 언제 쓰나\n\n- 화면이 여러 영역으로 나뉘고 사용자가 영역 사이를 자주 오갈 때 쓴다(`bp-lg` 이상의 업무 화면).\n- 768px(`bp-md`) 이하에서는 사이드바를 숨기고 `Dialog`의 서랍 모양으로 연다. 상단 바의 메뉴 단추가 서랍을 여는 규칙이다. 미리보기는 넓은 모양만 보여 준다.\n- 같은 화면 안의 보기 전환은 `Tabs`다. 현재 위치를 알리는 용도는 `Breadcrumb`이다.\n\n## 마크업\n\n```html\n<nav class=\"ui-sidebar\" data-ui=\"sidebar\" data-select aria-label=\"주 메뉴\">\n  <p class=\"ui-sidebar__brand\">서비스 이름</p>\n  <div class=\"ui-sidebar__group\">\n    <p class=\"ui-sidebar__group-title\">작업 공간</p>\n    <ul class=\"ui-sidebar__list\">\n      <li><a class=\"ui-sidebar__item\" href=\"/\" aria-current=\"page\">\n        <i class=\"ui-icon\" data-icon=\"house\" data-weight=\"fill\"></i><span class=\"ui-sidebar__label\">홈</span>\n        <span class=\"ui-badge ui-badge--count\">5</span></a></li>\n      <li>\n        <button type=\"button\" class=\"ui-sidebar__item\" aria-expanded=\"false\" aria-controls=\"sb-sub\">\n          <i class=\"ui-icon\" data-icon=\"folder\"></i><span class=\"ui-sidebar__label\">프로젝트</span>\n          <span class=\"ui-sidebar__chevron\" aria-hidden=\"true\"><i class=\"ui-icon\" data-icon=\"caret-right\"></i></span></button>\n        <ul class=\"ui-sidebar__sub\" id=\"sb-sub\" hidden>\n          <li><a class=\"ui-sidebar__sublink\" href=\"/p/1\">웹사이트 개편</a></li>\n        </ul>\n      </li>\n    </ul>\n  </div>\n</nav>\n```\n\n- 바탕은 `bg-subtle`, 오른쪽에 `border`. 폭은 240px이다.\n- 선택된 항목은 `aria-current=\"page\"`다. `accent-soft` 바탕에 `accent-text` 글자, hover는 `surface-hover`다.\n- 숫자는 `ui-badge--count`(알림처럼 눈에 띄어야 할 때)나 `ui-sidebar__count`(고정폭 숫자, 조용한 건수)로 쓴다. 막힘·실패처럼 봐야 할 건수만 `ui-sidebar__count--danger`(`danger-text`)로 칠한다.\n- 서비스 이름 자리는 글자만 둔다. 로고는 제품이 넣는다. 넣을 때는 `ui-sidebar__brand` 안의 글자 앞에 `<img class=\"ui-sidebar__logo\" alt=\"\">`(28px)를 둔다.\n- 라벨(`ui-sidebar__label`)과 하위 링크(`ui-sidebar__sublink`)는 길면 말줄임(…)이다. 옆 개수(`ui-sidebar__count`·`ui-badge--count`)는 줄지 않는다. 하위 링크에 글자만 두면 블록으로, 라벨·개수를 함께 두면 가로 배치로 그려진다.\n\n## 좁은 폭\n\n- 사이드바는 폭 240px 고정 부품이다. 768px 미만에서는 제품이 사이드바를 숨기고 서랍(`Drawer`) 안에 한 벌 더 둔다. 앱 틀(`AppShell`)을 쓰면 앱 틀이 이 전환을 맡는다.\n- 앱 틀 밖에서 단독으로 쓰면 바탕은 `bg-subtle`, 오른쪽 선 1px, 현재 항목은 `accent-soft` 바탕 + `accent-text`다.\n- 앱 틀 사이드(`ui-app-shell__side`) 안에서는 바탕이 `bg-side`가 되고 오른쪽 선이 사라진다. 현재 항목은 흰 면(`surface`) + `shadow-xs` + 1px `border` 고리다. 서랍 안에서는 단독일 때와 같은 `accent-soft` 표시다(서랍 면이 흰색이라 흰 면이 보이지 않는다).\n- hover 바탕은 마우스가 있는 화면(`@media (hover: hover)`)에서만 칠한다. 손가락 화면에서는 누르는 동안의 `surface-pressed`만 보이고, 뗀 뒤 바탕이 남지 않는다.\n\n## 행동\n\n- `data-ui=\"sidebar\"`는 하위 목록 펼침을 맡는다. `aria-expanded`가 있는 단추를 누르면 `aria-controls`가 가리키는 목록의 `hidden`이 바뀐다.\n- 바깥 요소에 `data-select`를 달면 항목을 누를 때 `aria-current=\"page\"`가 옮겨 가고 `a`의 이동은 막힌다(시연용). 실제 제품은 이 속성을 빼고 라우터가 `aria-current`를 건다. 선택이 바뀌면 `ui-sidebar:select` 이벤트가 오른다.\n- `Armatura.sidebar.toggle(button, open?)`, `Armatura.sidebar.select(item)`.\n- 키보드: Tab으로 항목을 옮기고 Enter·Space로 누른다.\n- 개수(`ui-sidebar__count`)는 본문 글꼴 + `tabular-nums`다(2026-12-06).\n\n## 움직임\n\n- 바탕과 글자색 전환은 `duration-quick`, `ease-smooth-out`이다. 하위 목록의 갈매기는 `duration-fast`로 90도 돈다. 목록 높이는 움직이지 않는다.\n\n## 소비자가 주는 것\n\n- 서비스 이름, 묶음 머리 글자, 항목 이름·아이콘·주소.\n- 현재 주소에 맞춰 `aria-current=\"page\"`를 거는 코드.\n- 768px 이하에서 서랍으로 여는 배선.\n\n## 해야 할 것\n\n- `nav`에 `aria-label`을 단다. 항목은 목록(`ul`)으로 묶는다.\n- 묶음 머리는 짧은 명사다. 한 사이드바에 묶음은 많아야 넷이다.\n- 아이콘은 선 아이콘 한 벌에서 고른다. 현재 항목은 색과 굵기가 함께 바뀐다.\n\n## 하지 말 것\n\n- 하위 목록을 두 단계 넘게 겹치지 않는다.\n- 항목마다 개수 배지를 달지 않는다. 눈에 띄어야 하는 것만 배지다.\n- 선택 표시를 클래스로 따로 만들지 않는다.\n",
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
   "readmeSource": "여러 단계로 된 흐름(가입·결제)에서 지금 어디인지 보여 주는 진행 표시.\n\n## 언제 쓰나\n\n- 순서가 정해진 두세 단계 이상의 흐름에서 쓴다(가입, 결제, 설정 마법사).\n- 단계가 둘뿐이거나 순서가 없으면 쓰지 않는다. 진행률만 알리려면 숫자나 문장(「2 / 4단계」)으로 충분하다.\n- 같은 자리의 보기 전환은 `Tabs`다.\n\n## 마크업\n\n```html\n<ol class=\"ui-stepper\" data-ui=\"stepper\">\n  <li class=\"ui-stepper__step\" data-state=\"done\">\n    <span class=\"ui-stepper__marker\">\n      <span class=\"ui-stepper__num\" aria-hidden=\"true\">1</span>\n      <svg class=\"ui-stepper__check\" viewBox=\"0 0 24 24\" aria-hidden=\"true\">\n        <path d=\"M20 6 9 17l-5-5\" pathLength=\"1\"/></svg>\n    </span>\n    <span class=\"ui-stepper__body\">\n      <span class=\"ui-stepper__title\">계정 만들기\n        <span class=\"ui-sr-only ui-stepper__status\"> (완료)</span></span>\n      <span class=\"ui-stepper__desc\">이메일과 비밀번호</span>\n    </span>\n  </li>\n  <li class=\"ui-stepper__step\" aria-current=\"step\">…</li>\n  <li class=\"ui-stepper__step\">…</li>\n</ol>\n```\n\n- 가로가 기본이고, `ui-stepper--vertical`을 더하면 세로다.\n- 끝난 단계는 `data-state=\"done\"`: `accent` 채움 원에 체크, 뒤따르는 선도 `accent`다. 현재 단계는 `aria-current=\"step\"`: `accent` 테두리와 `accent-text` 번호. 앞으로의 단계는 `border-strong` 테두리와 `text-3` 번호다.\n- 각 단계 이름 곁의 `ui-stepper__status`는 화면 낭독기에만 읽히는 상태 글자다. 스크립트가 함께 갱신한다. 문구는 기본이 「완료」「진행 중」「예정」이고, 루트에 `data-label-done`·`data-label-current`·`data-label-upcoming`을 달면 그 문구로 바꾼다(예: `data-label-upcoming=\"대기\"`). 마크업의 처음 글자와 `set`이 쓰는 글자를 같은 속성에서 읽는다.\n\n## 행동\n\n- `Armatura.stepper.set(el, index)`: `index`(0부터) 앞 단계를 끝남, 그 단계를 현재, 뒤를 예정으로 바꾼다. 단계 수와 같은 값을 주면 모두 끝난다. 바뀌면 `ui-stepper:change` 이벤트가 오른다. `get(el)`은 현재 번호를 돌려준다.\n- 처음 상태는 마크업의 `aria-current=\"step\"` 위치(없으면 `data-current`)에서 읽는다.\n- 단계 원은 누르는 요소가 아니다. 이동 단추는 소비자가 만든다.\n\n## 움직임\n\n- 체크 표시는 선이 그려진다: `stroke-dashoffset` 1에서 0으로, `duration-medium`(350ms), `ease-smooth-out`. 번호는 `duration-quick`으로 사라진다.\n- 원 색과 이어지는 선의 색은 `duration-quick`·`duration-medium`으로 바뀐다.\n\n## 소비자가 주는 것\n\n- 단계 이름과 보조 문장.\n- 단계를 옮기는 단추와 `set` 호출. 단계 안의 내용 화면.\n\n## 해야 할 것\n\n- 단계 이름은 짧은 명사나 동사구다.\n- 현재 단계의 입력 화면 제목도 같은 말을 쓴다.\n- 상태는 색뿐 아니라 체크·번호·굵기로도 구분된다. 이 구조를 유지한다.\n\n## 하지 말 것\n\n- 단계가 일곱을 넘으면 가로로 늘어놓지 않는다. 세로나 절 나누기를 쓴다.\n- 끝난 단계의 원을 눌러 이동하는 동작을 이 요소에 직접 달지 않는다.\n- 이어지는 선의 색을 상태 색(`success`)으로 바꾸지 않는다.\n\n## 좁은 폭과 넘침\n\n- 가로형에서 이웃 단계의 설명이 몇 줄이든 원·연결선 줄은 위에 붙어 한 줄로 맞는다(`align-content: start`).\n- 가로형의 마지막 단계는 연결선이 없으니 내용 폭만 쓴다. 앞 단계들이 남은 폭을 나눠 단계 막대가 오른쪽 끝까지 찬다.\n",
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
   "readmeSource": "쪽 안의 절로 건너가는 목차다. 넓은 폭에서는 본문 옆에 붙어 따라오며 지금 읽는 절을 표시하고, 좁은 폭에서는 본문 위의 접힌 단추 한 줄이 된다.\n\n## 언제 쓰나\n\n- 한 쪽이 화면 서너 개보다 길고 `h2` 절이 셋 이상일 때 쓴다. 문서·설정 안내·긴 상세 쪽이 여기에 든다.\n- 쪽 사이를 오가는 탐색은 `SidebarNav`다. 이 목차는 한 쪽 안에서만 움직인다.\n- 절마다 건수를 보이며 그 절로 가는 타일 줄은 `SectionSummary`다. 목차는 글자 목록이다.\n- 같은 자리의 내용을 바꾸는 일은 `Tabs`다. 목차는 스크롤 자리만 옮긴다.\n\n## 마크업\n\n```html\n<nav class=\"ui-toc ui-toc--sticky\" data-ui=\"toc\" data-fold=\"1200\" aria-label=\"이 쪽 목차\">\n  <p class=\"ui-toc__title\">이 쪽 목차</p>\n  <ol class=\"ui-toc__list\">\n    <li><a class=\"ui-toc__link\" href=\"#s-color\">색</a>\n      <ol class=\"ui-toc__list\">\n        <li><a class=\"ui-toc__link\" href=\"#s-color-text\">글자</a></li>\n      </ol>\n    </li>\n    <li><a class=\"ui-toc__link\" href=\"#s-type\">글자</a></li>\n  </ol>\n</nav>\n```\n\n```js\n// 본문 제목(h2[id]·h3[id])으로 목록을 만든다. 만든 항목 수를 돌려준다\nArmatura.toc.fromHeadings(toc, document.getElementById(\"view\"));\n```\n\n- 목록은 왼쪽 1px `border-subtle` 선 위에 선다. 링크는 `body-sm`(14/20) `text-2`이고, 하위 절은 24px 들여 쓴다. 두 단계(`h2`·`h3`)까지만 쓴다.\n- 지금 읽는 절의 링크는 `aria-current=\"location\"`이다. 글자가 `text` 600으로 오르고 왼쪽 선 위에 2px `key` 막대가 선다.\n- `ui-toc--sticky`는 머리 막대(`--bar`) 아래 24px에 붙어 따라온다. 목록이 화면보다 길면 목차 안에서 스크롤하고, 지금 링크가 보이도록 목차만 움직인다. 붙는 높이는 `--_top`으로 바꾼다.\n- 제목(`ui-toc__title`)은 `overline` `text-3`이다. 제목이 없으면 `nav`의 `aria-label`이 이름이다.\n- 제목에 `data-toc-label`을 달면 `fromHeadings`가 그 글자를 목차 이름으로 쓴다. 긴 제목을 목차에서만 줄일 때 쓴다.\n\n## 좁은 폭\n\n- `data-fold=\"1200\"`이면 화면 폭이 1200px보다 좁을 때 접힌다(`data-folded`). `ui-toc--fold`는 폭과 상관없이 늘 접힌다.\n- 접힌 목차는 테두리 상자 안의 단추 한 줄이다. 단추에는 목차 이름, 「·」 뒤에 지금 읽는 절 이름(말줄임), 갈매기가 놓인다. 누르면 목록이 단추 아래로 펼쳐지고 갈매기가 180도 돈다.\n- 펼친 목록에서 링크를 누르면 목록이 닫힌다. Esc도 닫고 포커스를 단추로 돌려준다.\n- 접힌 목록의 지금 링크는 선 막대 대신 `accent-soft` 바탕 + `accent-text`다.\n- 손가락 화면(`pointer: coarse`)에서 접힌 목록의 링크와 단추는 한 줄 44px다.\n\n## 행동\n\n- `data-ui=\"toc\"`가 링크의 `#id`가 가리키는 요소를 찾아, 스크롤할 때마다 기준선을 지난 마지막 절을 지금 절로 고른다. 기준선은 `data-offset`(px), 없으면 문서의 `scroll-padding-top` + 8px다. `TopNav`가 있는 문서는 `scroll-padding-top`이 `--bar`라 따로 줄 것이 없다.\n- 쪽 끝까지 내려오면 화면 안에 들어온 마지막 절을 고른다. 마지막 절이 짧아도 목차의 마지막 항목이 켜진다.\n- 창이 아니라 상자 안에서 스크롤하면 `data-scroll-target=\"상자 id\"`를 단다.\n- 지금 절이 바뀌면 `ui-toc:change`(`detail.id`, `detail.link`)가 오른다.\n- 명령형: `Armatura.toc.build(el, [{ id, label, level }])` · `.fromHeadings(el, root, selector)` · `.refresh(el)`(본문이 바뀐 뒤 다시 찾기) · `.open(el)` · `.close(el)`.\n- 키보드: Tab으로 링크를 옮기고 Enter로 그 절로 간다. 접힌 목차는 단추를 Enter·Space로 펼친다.\n\n## 움직임\n\n- 링크 글자색 전환은 `duration-quick`, `ease-smooth-out`이다. 접힌 단추의 갈매기는 `duration-fast`로 돈다. 목록 높이와 지금 막대 자리는 움직이지 않는다.\n\n## 소비자가 주는 것\n\n- 절 제목의 `id`와 목차에 보일 이름. 또는 `fromHeadings`로 만들 제목들.\n- 쪽 배치 안의 자리. 넓은 폭에서 본문 오른쪽 칸, 좁은 폭에서 본문 위에 두는 일은 제품의 배치가 한다.\n\n## 해야 할 것\n\n- 목차 이름은 절 제목 그대로 쓴다. 다른 말로 바꾸면 눌러서 간 자리에서 같은 글자를 찾지 못한다.\n- 절이 둘 이하인 쪽에는 목차를 두지 않는다. `fromHeadings`가 돌려준 수가 2 이하이면 목차를 숨긴다.\n\n## 하지 말 것\n\n- 세 단계 넘게 겹치지 않는다. `h4`는 목차에 넣지 않는다.\n- 쪽 사이 링크를 섞지 않는다. 목차의 링크는 모두 같은 쪽의 `#id`다.\n- 지금 절 표시를 클래스로 따로 만들지 않는다. `aria-current`가 모양과 읽기를 함께 맡는다.\n",
   "previewHeight": 620,
   "thumb": true,
   "usedIn": []
  },
  {
   "name": "TopNav",
   "group": "Navigation",
   "summary": "서비스 이름·주요 링크·동작을 가로로 놓은 위쪽 내비게이션 막대다. 스크롤하면 그림자가 생긴다.",
   "readme": true,
   "readmeSource": "서비스 이름·주요 링크·동작을 가로로 놓은 위쪽 내비게이션 막대다. 스크롤하면 그림자가 생긴다.\n\n## 언제 쓰나\n\n- 공개 사이트나 사이드바 없는 앱의 맨 위에 쓴다. 사이드바가 있는 업무 앱은 `AppShell`이다.\n- 막대 폭이 768px 미만이면 링크가 접히고 메뉴 단추(`ui-top-nav__toggle`)가 `MobileNav`의 전체 화면 메뉴를 연다.\n\n## 마크업\n\n```html\n<header class=\"ui-top-nav\" data-ui=\"top-nav\">\n  <div class=\"ui-top-nav__inner\">\n    <button class=\"ui-btn ui-btn--ghost ui-btn--icon ui-top-nav__toggle\" data-ui-open=\"menu\" aria-label=\"메뉴 열기\">…</button>\n    <a class=\"ui-top-nav__brand\" href=\"/\">서비스 이름</a>\n    <nav class=\"ui-top-nav__links\" aria-label=\"주요 메뉴\">\n      <a class=\"ui-top-nav__link\" href=\"/\" aria-current=\"page\">홈</a>\n      <div class=\"ui-menu-anchor\">\n        <button class=\"ui-top-nav__link\" data-ui=\"menu\" aria-controls=\"m1\">제품 <i class=\"ui-icon\" data-icon=\"caret-down\"></i></button>\n        <div class=\"ui-menu\" id=\"m1\" popover>…</div>\n      </div>\n    </nav>\n    <div class=\"ui-top-nav__actions\">…아이콘 단추·알림·아바타 메뉴…</div>\n  </div>\n</header>\n```\n\n- 서비스 이름은 글자만 쓴다. 로고는 제품이 넣는다.\n- 현재 페이지 링크는 `aria-current=\"page\"`다. 글자가 `text` 600으로 올라가고, `accent` 밑줄(2px)이 항목의 안쪽 여백까지 포함한 폭으로 붙는다. 「글」처럼 한 글자 메뉴도 밑줄이 38px(글자 + 좌우 12px) 이상이라 점처럼 짧아지지 않는다.\n- 메뉴 단추(`__toggle`)는 앱 틀의 메뉴 단추와 같은 40px(`control-md`)다.\n- 드롭다운은 `Menu`를 그대로 쓴다. 오른쪽 끝 메뉴는 `ui-menu--end`.\n- `ui-top-nav--full`은 `content-max` 제한을 푼다.\n- `ui-top-nav`가 있는 문서는 `html`에 `scroll-padding-top: var(--bar)`가 걸려, 주소의 `#앵커`로 이동한 제목이 위에 붙은 막대 밑에 가리지 않는다.\n\n## 좁은 폭\n\n- 기준은 `ui-top-nav` 상자의 폭이다(`@container ui-top-nav`). 767px 이하(390px 휴대폰 포함)에서 링크 줄이 숨고, 메뉴 단추(`__toggle`, 40px)가 이름 앞에 나온다. 좌우 여백은 24px에서 16px로 줄고 항목 사이 간격은 12px이 된다. 이 여백은 `--page-gutter` 변수다.\n- 767px 이하에서 양 끝 단추는 누를 영역만큼 바깥으로 나간다. 메뉴 단추와 `__actions`의 마지막 아이콘 단추는 (아이콘 16px − 단추 폭) ÷ 2, 마지막 글자 단추는 안쪽 여백(`--_px`)만큼이다. 바탕이 없는 ghost 단추에만 적용한다. 주 단추처럼 바탕이 있는 단추는 여백선 안에 그대로 둔다. 그래서 아이콘·글자 모양이 쪽 여백선(16px)에 닿고 막대가 한쪽으로 기울어 보이지 않는다. 아이콘만 보이는 링크(장바구니 등)는 `ui-btn--icon`을 단다. 글자 단추로 두면 안쪽 여백만큼만 나가 아이콘이 여백선 안쪽에 머문다. 개수 배지는 단추 폭을 늘리지 않게 절대 위치로 겹친다.\n- 막대 바탕은 페이지와 같은 `bg`다. 어두운 테마에서도 막대만 밝은 띠가 되지 않고, 구역은 아래 1px `border`로만 나뉜다.\n- 메뉴 단추는 `MobileNav`의 전체 화면 메뉴를 연다. 현재 쪽 표시는 그 메뉴 안에서 `accent-soft` 바탕 + `accent-text`로 바뀐다.\n- 링크의 hover 바탕은 마우스가 있는 화면(`@media (hover: hover)`)에서만 칠한다. 손가락 화면에서는 누르는 동안의 `surface-pressed`만 보인다.\n\n## 행동\n\n- `data-ui=\"top-nav\"`가 스크롤 상자(`data-scroll-target=\"id\"`, 없으면 가장 가까운 스크롤 상자, 없으면 창)를 보고 `data-scrolled`를 건다. 그림자는 이 속성에 따라 `duration-fast`로 나타난다.\n\n## 움직임\n\n그림자의 투명도만 움직인다(`duration-fast`, `ease-smooth-out`). 링크 hover는 `duration-quick`.\n\n## 소비자가 주는 것\n\n- 링크, 동작 단추, 접힌 뒤에 열릴 `ui-mobile-menu`.\n\n## 해야 할 것\n\n- 메뉴 항목이 링크이면 `a`에 `role=\"menuitem\"`을 단다.\n- 전체 화면 메뉴는 막대 바깥(형제)에 둔다. 막대 안에 두면 막대 크기에 갇힌다.\n\n## 하지 말 것\n\n- 링크를 여섯 개 넘게 늘어놓지 않는다. 넘치면 드롭다운으로 묶는다.\n- 현재 페이지 표시를 색만으로 하지 않는다.\n",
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
   "readmeSource": "화면의 주 동작 단추 1~2개를 담는 줄이다. 768px 이상에서는 오른쪽 정렬한 단추 줄이고, 768px 미만에서는 화면 바닥에 붙는다.\n\n## 언제 쓰나\n\n- 상품 상세의 「장바구니」·「바로 구매」, 편집 화면의 「취소」·「저장」처럼 그 화면에서 끝내야 할 동작이 1~2개일 때 쓴다.\n- 동작이 셋 이상이면 주 동작 하나만 이 줄에 두고 나머지는 `Menu`로 보낸다.\n- 대화 상자 안의 단추 줄은 `Dialog`의 바닥(`ui-dialog__foot`)이다. 이 부품을 쓰지 않는다.\n\n## 마크업\n\n```html\n<div class=\"ui-action-bar\" data-sticky-bottom>\n  <button type=\"button\" class=\"ui-btn ui-btn--secondary\">장바구니</button>\n  <button type=\"button\" class=\"ui-btn ui-btn--primary\">바로 구매</button>\n</div>\n```\n\n- 주 동작(`ui-btn--primary`)을 오른쪽 끝, 즉 마지막에 둔다.\n- `data-sticky-bottom`을 달면 알림(`Toast`)이 이 줄 위로 뜬다. 줄 높이는 위 선 1px을 빼면 72px(`control-lg` + 위아래 12px)이고, 알림이 비키는 기본 높이(72px)와 같다.\n- 스크립트는 없다.\n\n## 좁은 폭\n\n- 768px 이상: 제자리(`static`)에 놓인다. 단추는 보통 높이(`control-md`)이고 오른쪽 끝에 모인다. 앱 틀 본문(`ui-app-shell__main`)의 마지막 자식이면 위 내용과 24px 띄운다.\n- 767px 이하(390px 휴대폰 포함): `position: sticky; bottom: 0`으로 스크롤 상자 바닥에 붙는다. 바탕은 `surface`, 위 선은 1px `border`, 여백은 위아래 12px·좌우 `--page-gutter`(16px)다. 단추는 폭을 똑같이 나눠 가지고 높이는 `control-lg`(48px), 글자는 `title` 크기다.\n- 아이폰의 홈 막대 영역은 `env(safe-area-inset-bottom)`만큼 아래 여백을 더 둔다. 이 값을 쓰려면 페이지의 `<meta name=\"viewport\">`에 `viewport-fit=cover`가 있어야 한다.\n- 좁은 폭 판단은 두 가지다. 페이지에 바로 놓이면 화면 폭(`@media (max-width: 767.98px)`)을 본다. 앱 틀 본문 안이면 앱 틀 상자 폭(`@container ui-app-shell (max-width: 767px)`)도 본다. 그래서 넓은 화면 안의 좁은 앱 틀에서도 같은 모양이 된다.\n- 앱 틀 안에서는 본문(`__main`)이 스크롤 상자라 본문 바닥에 붙는다. 본문의 바로 아래 자식이면 본문 여백(좌우 `--page-gutter`·아래 32px)만큼 음수 여백을 써서 가장자리까지 닿는다.\n- 앱 틀 밖에서 `main`의 마지막 자식이면 `main`의 아래 여백만큼 음수 여백을 써서, 끝까지 내렸을 때도 막대가 바닥(다음 구역의 윗선)에 붙는다. `main`은 자기 아래 여백을 `--page-bottom`으로 알려 준다(예: `.app-main { --page-bottom: var(--space-64); padding-bottom: var(--page-bottom); }`). 값을 주지 않으면 0이다.\n- 같은 자리에서 막대는 위로 1px 겹친다. 바로 위가 아랫선 있는 목록·아코디언이면 막대 윗선과 한 줄로 겹쳐 두 줄로 보이지 않는다.\n- `MobileNav`의 `--fixed` 탭 막대가 같은 화면에 있으면 탭 막대 위에 선다. 바닥에서 `bar`(56px) + 1px 선 + 안전 영역만큼 띄우고, 안전 영역 여백은 탭 막대가 비우므로 이 줄에서는 빼서 아래 여백이 12px이 된다.\n\n## 행동\n\n- 없다. 단추의 동작은 제품이 붙인다. 단추에 `aria-busy=\"true\"`를 달면 처리 중에 다시 눌리지 않는다(`Button`의 규칙).\n\n## 소비자가 주는 것\n\n- 단추 1~2개와 그 동작.\n- sticky는 부모 상자 안에서만 붙는다. 화면 전체에서 바닥에 붙어 있게 하려면 이 줄을 본문(스크롤 상자)의 바로 아래 자식, 또는 본문 끝까지 이어지는 상자의 마지막 자식으로 둔다.\n\n## 해야 할 것\n\n- 단추 글자는 동작 그대로 짧게 쓴다(「저장」, 「바로 구매」).\n- 휴대폰에서 줄이 마지막 내용을 가리지 않는지 본다. sticky는 문서 흐름 안에 자리를 차지하므로 따로 아래 여백을 줄 필요는 없다.\n\n## 하지 말 것\n\n- 단추를 셋 넘게 두지 않는다. 390px에서 셋이면 한 단추가 100px 안팎이라 글자가 잘린다.\n- 이 줄을 `position: fixed`로 덮어쓰지 않는다. fixed로 바꾸면 본문 끝이 줄 뒤에 가려 별도 여백을 계산해야 한다.\n",
   "previewHeight": 720,
   "thumb": false,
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
   "readmeSource": "동작을 일으키는 단추. 주·키·보조·고스트·위험 다섯 변형과 세 크기, 아이콘 단추, 불러오는 중 상태가 있다.\n\n## 언제 쓰나\n\n- 저장·삭제·초대처럼 지금 무언가 일어나게 할 때 쓴다.\n- 다른 화면이나 주소로 가는 일은 `a` 링크로 만든다. 단추 모양이 필요하면 같은 클래스를 입혀도 되지만 태그는 `a`로 둔다.\n- 한 화면의 가장 중요한 동작은 `ui-btn--primary`(검정) 하나다. 나머지는 `ui-btn--secondary`, 덜 중요한 것은 `ui-btn--ghost`다.\n- 상세 화면에 하나뿐인 결정적 동작(「결제하기」「가입하기」)은 `ui-btn--key`(체리)다. 키 단추가 있는 화면에는 `ui-btn--primary`를 함께 두지 않는다. 목록·설정처럼 단추가 되풀이되는 화면에는 쓰지 않는다.\n- 되돌릴 수 없는 동작은 `ui-btn--danger`다.\n\n## 마크업\n\n```html\n<button type=\"button\" class=\"ui-btn ui-btn--primary\">저장</button>\n\n<button type=\"button\" class=\"ui-btn ui-btn--key ui-btn--lg ui-btn--block\">12,900원 결제하기</button>\n\n<button type=\"button\" class=\"ui-btn ui-btn--primary\" aria-busy=\"true\">\n  <span class=\"ui-spinner\" aria-hidden=\"true\"></span>\n  <span class=\"ui-btn__label\">저장 중</span>\n</button>\n\n<button type=\"button\" class=\"ui-btn ui-btn--secondary ui-btn--icon\" aria-label=\"검색\">\n  <i class=\"ui-icon\" data-icon=\"magnifying-glass\"></i>\n</button>\n```\n\n- 변형: `ui-btn--primary` · `ui-btn--key` · `ui-btn--secondary` · `ui-btn--ghost` · `ui-btn--danger`.\n- 크기: `ui-btn--xs`(`control-xs`, 모서리 6·12px) · `ui-btn--sm`(`control-sm`) · 기본(`control-md`) · `ui-btn--lg`(`control-lg`). 카드·절 머리처럼 좁은 자리의 보조 동작은 `ui-btn--xs`다. 한 줄에 놓이는 조작 요소는 같은 크기를 쓴다(도구 막대는 `--sm`). 손가락으로 누르는 화면의 주 동작은 `ui-btn--lg`다.\n- `ui-btn--icon`은 글자 없는 정사각 단추, `ui-btn--block`은 한 줄을 다 채우는 단추다.\n- 단추 여럿은 `ui-btn-group`으로 묶는다. 간격은 `gap`이 준다.\n\n## 소비자가 주는 것\n\n- 단추 글자. 일어나는 일을 동사로 쓴다(「저장」「초대 보내기」).\n- `type`. 폼 안에서는 `submit`·`button`을 분명히 적는다.\n- 꺼짐은 `disabled`. 불러오는 중은 `aria-busy=\"true\"`와 `ui-spinner`다. 불러오는 중인 단추는 다시 눌리지 않는다(CSS 가 포인터를, 코어 스크립트가 키보드·스크립트 클릭을 막는다). 작업이 끝나면 `aria-busy`를 지우는 일은 소비자 몫이다.\n- 아이콘 단추의 이름은 `aria-label`로 준다.\n\n## 해야 할 것\n\n- 주 단추는 화면에 하나만 둔다. 키 단추는 그보다 드물게, 앱 전체에서 손꼽을 만큼만 쓴다.\n- 확인 단추는 동작 이름을 반복한다. 삭제 대화상자의 단추는 「계정 삭제」다.\n- 단추 안 아이콘은 `aria-hidden=\"true\"`로 숨기고 글자가 이름을 맡게 한다.\n- 꺼진 이유가 궁금할 만한 곳에는 옆에 도움말이나 툴팁을 둔다.\n- 포커스 링을 그대로 둔다.\n\n## 하지 말 것\n\n- 「확인」「예」처럼 무슨 일인지 알 수 없는 글자를 쓰지 않는다.\n- 꺼짐을 `opacity`로 흐리게 만들지 않는다. `disabled`가 `surface-sunken`·`text-disabled`와 옅은 `border` 테두리를 입힌다. 테두리가 남아 있어 회색 배지와 헷갈리지 않는다.\n- 위험 단추를 주 단추처럼 화면 곳곳에 쓰지 않는다. 색은 한 번 눌러 보라는 경고다.\n- 키 단추를 목록의 행마다 두거나 한 화면에 둘 이상 두지 않는다. 체리가 흔해지면 포인트가 사라진다.\n- `div`나 `span`에 클릭을 달아 단추를 흉내 내지 않는다.\n- 글자 없는 단추에 `aria-label`을 빼먹지 않는다.\n\n## 좁은 폭·손가락 화면\n\n- 보조 단추(`ui-btn--secondary`)의 테두리는 옅은 회색 `control-border`이고, 마우스를 올리면 한 단계 진한 `border-hover`가 된다. 누르거나 입력하는 요소(입력 칸·선택 상자·칩·토글·+N)는 모두 이 선 하나를 쓴다. 표·카드·목록처럼 묶기만 하는 상자는 `border`·`border-subtle`이다.\n- 아이콘 단추 안 마지막에 건수 배지(`ui-badge--count`)를 넣으면 아이콘 오른쪽 위 모서리에 겹쳐 붙는다(`Badge` 참고).\n\n- 손가락 화면(`pointer: coarse`)과 600px 미만 화면에서 글자가 있는 기본 단추와 `ui-btn--sm`은 모두 44px다. 마우스를 쓰는 좁은 화면에서도 같다. 작은 단추만 44px로 올라가 옆의 40px 기본 단추보다 커지던 것을 없앴다. 390px 화면의 주 동작은 `ui-btn--lg ui-btn--block`으로 한 줄을 채운다.\n- `ui-btn--icon`과 `ui-btn--xs`는 손가락 화면과 600px 미만 화면에서 보이는 크기는 그대로 두고, 투명한 `::after`로 누름 범위만 44×44px로 넓힌다. 새로고침·알림 같은 아이콘 단추가 여기에 든다. 이 단추를 서로 44px 보다 가깝게 붙이면 누름 범위가 겹치므로 `gap`을 `space-8` 이상 둔다.\n- 누르는 동안 단추가 97%(`scale-medium`)로 줄어든다. 꺼진 단추와 불러오는 중인 단추는 줄지 않는다. 움직임 줄이기 설정에서는 줄지 않고 색만 바뀐다.\n- hover 바탕은 마우스가 있는 화면에만 생긴다. 손가락으로 누른 뒤 hover 색이 남지 않는다. 누르는 동안의 색(`--pressed`)은 모든 변형이 hover 보다 한 단계 진하다.\n- `aria-busy=\"true\"`인 단추는 다시 눌리지 않는다. CSS 가 포인터를 막고, 코어 스크립트(00-core.js)가 키보드 Enter·Space 와 스크립트 클릭을 문서 캡처 단계에서 끊는다.\n- 고대비 모드(`forced-colors: active`)에서는 포커스 윤곽을 `Highlight`로, 눌린 토글(`aria-pressed=\"true\"`)을 `SelectedItem` 윤곽으로, 꺼진 단추를 `GrayText`로 그린다.\n",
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
   "readmeSource": "이음매를 붙인 단추 묶음. 같은 종류의 동작 둘셋이나 분할 단추(주 동작 + 갈매기 Menu)에 쓴다.\n\n## 언제 쓰나\n\n- 한 덩어리로 읽히는 선택지: 이전·오늘·다음, 내보내기 형식.\n- 분할 단추: 「저장」을 누르면 바로 저장하고, 옆 갈매기를 누르면 다른 저장 방법이 열린다.\n- **`ui-btn-group`(띄운 묶음)과의 차이.** `ui-btn-group`은 서로 다른 동작을 `gap`으로 띄워 놓는다(취소·저장). `ui-button-group`은 같은 부류를 붙인다. 뜻이 다른 주 동작과 보조 동작은 띄운다.\n- 하나가 켜져 남는 묶음이면 `ToggleGroup`·`SegmentedControl`이다.\n\n## 마크업\n\n```html\n<div class=\"ui-button-group\" role=\"group\" aria-label=\"쪽 이동\">\n  <button type=\"button\" class=\"ui-btn ui-btn--secondary\">이전</button>\n  <button type=\"button\" class=\"ui-btn ui-btn--secondary\">다음</button>\n</div>\n\n<div class=\"ui-button-group\" role=\"group\" aria-label=\"저장\">\n  <button type=\"button\" class=\"ui-btn ui-btn--primary\">저장</button>\n  <div class=\"ui-menu-anchor\">\n    <button type=\"button\" class=\"ui-btn ui-btn--primary ui-btn--icon\" data-ui=\"menu\"\n            aria-controls=\"save-menu\" aria-label=\"다른 저장 방법\"><i class=\"ui-icon\" data-icon=\"caret-down\"></i></button>\n    <div class=\"ui-menu ui-menu--end\" id=\"save-menu\" popover>…</div>\n  </div>\n</div>\n```\n\n- 이음매는 모서리를 없애고 테두리를 1px 겹친다. 바깥 모서리만 `radius-md`다.\n- 세로로 붙이려면 `ui-button-group--vertical`.\n- `ui-btn--secondary`·`ui-btn--primary`와 쓴다. 테두리 없는 `ui-btn--ghost`는 붙일 이음매가 없어 맞지 않는다.\n\n## 행동\n\n- 스크립트는 없다. 분할 단추의 갈매기는 `Menu`의 행동(`data-ui=\"menu\"`)을 그대로 쓴다.\n- hover·포커스된 단추는 이웃 위로 올라와 테두리와 포커스 링이 가려지지 않는다.\n\n## 움직임\n\n- 색 전환만 `duration-quick`이다. 메뉴는 `Menu`의 움직임을 따른다.\n\n## 소비자가 주는 것\n\n- 묶음의 이름(`role=\"group\"` + `aria-label`).\n- 단추마다 글자나 `aria-label`. 갈매기 단추의 이름은 「다른 저장 방법」처럼 무엇이 열리는지 말한다.\n\n## 해야 할 것\n\n- 분할 단추의 왼쪽은 가장 흔한 동작 하나만 맡는다.\n- 한 묶음에는 같은 변형만 쓴다.\n\n## 하지 말 것\n\n- 서로 반대되는 동작(취소·삭제)을 붙이지 않는다. 실수로 눌린다.\n- 한 묶음에 넷 넘게 붙이지 않는다.\n\n## 좁은 폭·손가락 화면\n\n- 손가락 화면(`pointer: coarse`)에서 붙은 단추는 44px(`control-md`), `--sm`은 36px 이다. 390px 화면에서 묶음이 넘치면 가로 묶음 대신 `ui-button-group--vertical`이나 메뉴로 접는다.\n- 붙은 단추도 낱개 단추처럼 누르는 동안 97%로 줄어들고, `aria-busy=\"true\"`인 단추는 다시 눌리지 않는다(Button 참고).\n- hover 때 단추를 앞으로 올리는 규칙은 마우스가 있는 화면에만 걸린다.\n- 고대비 모드(`forced-colors: active`)에서는 포커스 윤곽을 시스템 강조색(`Highlight`)으로 그린다.\n",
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
   "readmeSource": "이름·값 옆에 붙는 작은 복사 단추다. 누르면 글자를 클립보드에 넣고, 아이콘이 체크로 바뀌며 단추 위에 「복사했습니다」가 잠깐 뜬다.\n\n## 언제 쓰나\n\n- 토큰 이름, 클래스 이름, 명령 한 줄처럼 그대로 가져다 붙일 짧은 글자 옆에 쓴다.\n- 여러 줄 코드는 `CodeBlock`의 머리줄 복사 단추를 쓴다. 이 단추는 한 줄 글자용이다.\n- 링크 주소를 나누는 「링크 복사」처럼 화면의 주 동작이면 글자가 있는 `Button`을 쓴다.\n\n## 마크업\n\n```html\n<span class=\"ui-copy-text\">\n  <code class=\"ui-code\">--border-subtle</code>\n  <button type=\"button\" class=\"ui-btn ui-btn--ghost ui-btn--icon ui-btn--xs ui-copy\"\n          data-ui=\"copy\" data-copy=\"--border-subtle\" aria-label=\"--border-subtle 복사\"></button>\n</span>\n```\n\n- 단추 모양은 `Button`이다. 이름 옆에서는 `ui-btn--xs`(24px, 아이콘 14px), 머리줄·도구 막대에서는 `ui-btn--sm`(32px)을 쓴다. 손가락 화면에서 누름 범위는 `Button` 규칙대로 44px로 넓어진다.\n- 아이콘(`copy`·`check`)은 스크립트가 넣는다. 단추 안을 비워 둔다.\n- `ui-copy-text`는 이름과 단추를 한 덩어리로 묶는다. 줄이 바뀌어도 단추만 다음 줄로 떨어지지 않는다. 이름과 단추 사이는 2px다.\n- 복사할 글자는 `data-copy`다. 없으면 `data-copy-target=\"id\"`가 가리키는 요소의 글자, 그것도 없으면 단추 바로 앞 형제의 글자다.\n- 단추 이름(`aria-label`)이 없으면 스크립트가 「<글자> 복사」로 단다(40자 넘으면 「복사」).\n- 말풍선 글자는 바꾸지 않는다. 성공은 `copy.md` 「성공 토스트」의 「복사했습니다」, 실패는 「오류 문장」 복사 줄의 「선택했습니다」다.\n\n## 행동\n\n- 누르면 `navigator.clipboard`로 글자를 넣는다. 성공하면 1.5초 동안 `data-copied`가 붙어 아이콘이 `success-text` 체크로 바뀌고, 단추 위에 말풍선이 뜬다. 화면 낭독기에는 「복사했습니다.」가 읽힌다.\n- 권한이 막히거나 1초 안에 답이 없으면 대상 글자를 선택해 두고, 말풍선 「선택했습니다」와 낭독 「복사하지 못했습니다. 선택된 글자를 직접 복사해 주세요.」를 3초 보인다(`copy.md` 「오류 문장」의 복사 줄). `CodeBlock` 복사 실패와 같은 문구다.\n- 말풍선은 최상위 층(`popover`)에 떠서 표 상자·스크롤 영역에 잘리지 않는다. 단추 위에 붙고, 위에 자리가 없으면 아래로 뒤집힌다.\n- 끝나면 `ui-copy:done`(`detail.text`, `detail.ok`)이 오른다.\n- 명령형: `Armatura.copy.write(글자)`(Promise) · `Armatura.copy.text(단추)`(복사할 글자).\n- 키보드: Tab으로 단추에 가서 Enter·Space로 복사한다.\n\n## 움직임\n\n- 아이콘 교체: `duration-quick`, `scale-large`에서 1로, 투명도, `ease-smooth-out`. `CodeBlock` 복사 단추와 같다.\n- 말풍선: 열림 `duration-quick`, `scale-small`에서 1로. 닫힘도 같은 길이다. 움직임 줄이기에서는 바로 나타나고 사라진다.\n\n## 소비자가 주는 것\n\n- 복사할 글자와 단추 이름.\n- 클립보드를 쓸 수 있는 환경. `file://`나 권한이 없는 iframe에서는 실패 쪽(글자 선택)으로 간다.\n\n## 해야 할 것\n\n- 복사되는 글자와 보이는 글자를 같게 둔다. 보이는 이름이 `border-subtle`이면 `--border-subtle`처럼 쓰는 꼴(변수 이름)을 복사해도 되지만, 그 규칙을 쪽 안에서 하나로 맞춘다.\n- 이름 하나에 단추 하나다. 표에서는 이름 칸에만 둔다.\n\n## 하지 말 것\n\n- 복사 뒤에 토스트를 띄우지 않는다. 단추 옆 말풍선이 알린다(`copy.md`의 「복사」).\n- 글자 없는 단추를 이름(`aria-label`) 없이 두지 않는다.\n- 긴 문단을 이 단추로 복사하게 하지 않는다. 여러 줄은 `CodeBlock`이다.\n",
   "previewHeight": 420,
   "thumb": true,
   "usedIn": []
  },
  {
   "name": "SegmentedControl",
   "group": "Actions",
   "summary": "값 하나를 고르는 알약 선택 칸. 고른 칸으로 흰 알약이 미끄러진다.",
   "readme": true,
   "readmeSource": "값 하나를 고르는 알약 선택 칸. 고른 칸으로 흰 알약이 미끄러진다.\n\n## 언제 쓰나\n\n- 두세 개 안에서 값을 고를 때: 월간·연간, 목록·바둑판, 공개 범위. `radiogroup`이다.\n- 같은 자리에서 보는 내용을 바꾸는 일은 `Tabs`의 분할 단추(`ui-tabs--segmented`)다. 탭은 아래의 패널을 바꾸고, SegmentedControl은 **값**을 바꾼다. 폼이나 필터 줄에 놓이면 이쪽이다.\n- 선택지가 넷을 넘거나 글자가 길면 `Select`나 `Radio`로 간다.\n- 켜고 끄는 선택지 둘이면 `Switch`나 `ToggleButton`이 맞다.\n\n## 마크업\n\n```html\n<div class=\"ui-segmented\" data-ui=\"segmented\" role=\"radiogroup\" aria-label=\"청구 주기\">\n  <span class=\"ui-segmented__thumb\" aria-hidden=\"true\"></span>\n  <label class=\"ui-segmented__item\">\n    <input class=\"ui-segmented__input\" type=\"radio\" name=\"cycle\" value=\"month\" checked><span>월간</span>\n  </label>\n  <label class=\"ui-segmented__item\">\n    <input class=\"ui-segmented__input\" type=\"radio\" name=\"cycle\" value=\"year\"><span>연간</span>\n  </label>\n</div>\n```\n\n- 아이콘만: 라벨에 `ui-segmented__item--icon`, 이름은 `input`의 `aria-label`. 아이콘과 글자를 같이 넣어도 된다.\n- 크기: 기본(`control-md`) · `ui-segmented--sm`(`control-sm`). 높이는 틀 바깥 높이다. 한 줄을 채우려면 `ui-segmented--block`.\n- 바깥 틀은 선이 없다. 옅은 바탕(`surface-sunken`)과 `radius-md` 모서리로만 묶고, 고른 칸은 그 위에 그림자(`shadow-sm`)를 단 알약으로 뜬다. 진한 틀 선이 다른 면과 따로 논다는 사용자 의견으로 선을 뺐다(2026-12-06).\n- 틀 바탕이 놓인 바탕과 같으면 틀이 사라진다. 앱 틀 옆 띠(`bg-side`)·`ui-sidebar`·`ui-card--sunken`·표 펼친 행 안에서는 틀이 한 단계 진한 `surface-pressed`가 된다. 그 밖의 옅은 바탕(`bg-subtle`·`surface-sunken`) 위에 둘 때는 `ui-segmented--on-sunken`을 단다. `check_contrast.py`가 틀과 바탕이 같아지는 조합을 막는다.\n- 고른 칸은 `text` 글자에 600, 안 고른 칸은 `text-2`다. 굵기가 바뀌어 칸 폭이 늘면 스크립트가 알약을 다시 잰다.\n- 쪽 안 거르기(세로 쌓기 `ui-stack` 바로 안)는 내용 폭이다. 줄 폭으로 늘어나지 않는다.\n- 알약 바탕은 `control-selected`다. 밝은 테마에서는 흰색, 어두운 테마에서는 틀(`surface-sunken`)보다 밝은 `neutral-700`이라 어느 테마에서나 고른 칸이 틀과 갈린다.\n\n## 행동\n\n- 실제 `radio` 입력이라 방향키 이동·Tab 한 번 정지·폼 제출이 브라우저 그대로다.\n- 바뀌면 `ui-segmented:change`(`detail.value`)가 오른다. 일반 `change`도 그대로 오른다.\n- 명령형: `Armatura.segmented.value(el)` · `.set(el, 값)`.\n\n## 움직임\n\n- 알약이 고른 칸으로 미끄러진다: `duration-fast`, `ease-smooth-out`(transitions.dev의 탭 이동). 처음 자리는 움직임 없이 잡는다.\n\n## 소비자가 주는 것\n\n- 그룹 이름(`aria-label`)과 `name`·`value`.\n- 시작 선택(`checked`). 늘 하나는 골라져 있어야 한다.\n- 선택이 바뀌었을 때 화면이 할 일.\n\n## 해야 할 것\n\n- 칸 글자는 한두 낱말로 짧게 쓴다.\n- 아이콘만 쓸 때는 `aria-label`을 단다.\n\n## 하지 말 것\n\n- 칸마다 내용 패널을 달지 않는다. 그건 `Tabs`다.\n- 아무것도 고르지 않은 상태를 만들지 않는다.\n- 알약을 `width`로 움직이는 코드를 더하지 않는다.\n\n## 좁은 폭과 넘침\n\n- 칸은 글자 폭 + 같은 좌우 여백이다. 같은 폭이 필요하면 `--block`(칸 폭이 같고 전체 폭)을 쓴다.\n- 칸이 넘치면 마지막 칸 뒤에 여백이 생기고, 더 있는 쪽 끝이 24px 흐려진다(`data-overflow-start`·`data-overflow-end`, 코어 스크립트가 잰다). 고른 칸은 스크립트가 보이는 자리로 스크롤한다.\n- 600px 미만에서 쪽 안 거르기(`ui-stack` 바로 안)가 넘치거나, 바로 다음 형제가 목록·표(`ui-datatable`·`ui-table-wrap`·`ui-list`·`ui-row-list`)이면 화면 끝까지 밀린 띠가 된다. 목록 바로 위라면 칸이 넘치지 않아도 띠다. 조건은 바로 다음 형제일 때만이다 — 합계 글처럼 다른 요소가 사이에 있으면 상자로 남으므로, 그런 글은 분할 선택 위에 둔다.\n- 띠는 쪽 여백(`--page-gutter`)만큼 음수 여백을 쓴다. 안쪽 시작 여백은 쪽 여백에서 칸 좌우 여백(`--_pad-x`, 기본 12px, `--sm` 8px)을 뺀 값이라, 칸 상자가 아니라 첫 칸 글자가 쪽 제목과 같은 선(16)에서 시작한다. 끝 여백은 흐림만큼(24px) 둔다. 띠가 된 줄은 좌우 테두리·모서리·위아래 선이 없다.\n- 칸 좌우 여백을 줄이려면 칸에 `padding-inline`을 주지 말고 분할 선택 요소에 `--_pad-x`를 둔다(예: `#groups { --_pad-x: 6px }`). 칸 padding을 직접 바꾸면 띠 시작 여백 계산과 어긋나 첫 칸 글자가 쪽 여백선에서 벗어난다.\n- 카드·대화상자·서랍·시트·팝오버·앱 틀 상세 안, 그리고 자신이나 조상에 `data-bleed=\"off\"`를 단 줄은 밀리지 않는다. 제목 줄·도구 줄에 놓인 작은 분할 선택(차트/표, 목록/보드)은 세로 쌓기 바로 안이 아니라 상자 그대로다.\n- 알약 자리(`--_x`·`--_w`)는 고른 칸의 실제 자리와 소수점 폭이다. 틀과 칸을 `ResizeObserver`로 보고, 칸이 다시 그려지거나 새로 들어오면 `MutationObserver`가 새 칸을 관찰에 넣고 다시 잰다. Pretendard가 늦게 들어오거나 「전체 1,192」처럼 건수 글자가 바뀌어도 알약이 고른 칸에 맞는다.\n\n## 좁은 폭·손가락 화면\n\n- 손가락 화면(`pointer: coarse`)과 600px 미만 화면에서 틀 높이는 기본·`--sm`·도구 줄 안 모두 44px다. 넓은 화면에서는 기본 40px, `--sm`과 도구 줄 안은 32px다.\n- 누르는 칸은 97%(`scale-medium`)로 줄어든다. 움직임 줄이기 설정에서는 줄지 않고, 흰 알약도 미끄러지지 않고 바로 옮겨 간다.\n- 칸 글자의 hover 색은 마우스가 있는 화면에만 생긴다.\n- 고대비 모드(`forced-colors: active`)에서 고른 칸은 `SelectedItem` 윤곽, 포커스는 `Highlight` 윤곽이다.\n",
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
   "readmeSource": "켜고 끄는 단추. 굵게·즐겨찾기처럼 눌러 두면 그 상태가 남는 동작에 쓴다.\n\n## 언제 쓰나\n\n- 눌러 두면 켜진 채로 남는 동작: 굵게, 알림 받기, 즐겨찾기, 초안만 보기.\n- 누를 때마다 무슨 일이 한 번 일어나는 동작은 `Button`이다. 켜짐이 화면에 남지 않는다.\n- 설정을 켜고 끄고 저장은 따로 하는 폼이면 `Switch`가 맞다. ToggleButton은 도구 막대나 필터처럼 바로 보이는 자리에 둔다.\n- 여럿을 묶어 하나만 켜야 하면 `ToggleGroup`, 값을 고르는 칸이면 `SegmentedControl`이다.\n\n## 마크업\n\n```html\n<button type=\"button\" class=\"ui-toggle-button\" aria-pressed=\"false\">\n  <i class=\"ui-icon\" data-icon=\"star\"></i>즐겨찾기\n</button>\n\n<button type=\"button\" class=\"ui-toggle-button ui-toggle-button--icon\" aria-pressed=\"false\" aria-label=\"굵게\">\n  <i class=\"ui-icon\" data-icon=\"text-b\"></i>\n</button>\n```\n\n- 변형: 기본(투명) · `ui-toggle-button--outline`(`control-border` 테두리). 크기: 기본(`control-md`) · `ui-toggle-button--sm`(`control-sm`). 글자 없는 정사각은 `ui-toggle-button--icon`.\n- 켜짐은 `accent-soft` 바탕에 `accent-text` 글자다.\n\n## 행동\n\n- `aria-pressed`가 있는 `ui-toggle-button`은 자동으로 붙는다. 누르면 `aria-pressed`가 뒤집히고, 바뀐 값은 `ui-toggle:change` 이벤트(`detail.pressed`)로 알린다.\n- 켜지면 단추 안 아이콘이 `fill` 굵기로 바뀌고, 꺼지면 `regular`로 돌아온다. 스크립트가 `Armatura.icon`으로 다시 그린다.\n- 명령형: `Armatura.toggleButton.set(el, true)` · `.toggle(el)` · `.isOn(el)`.\n- 키보드는 단추 그대로다. Tab으로 오고 Space·Enter로 켜고 끈다.\n\n## 움직임\n\n- 바탕·테두리·글자 색 전환은 `duration-quick`, `ease-smooth-out`이다. 아이콘은 굵기만 바뀌고 움직이지 않는다.\n\n## 소비자가 주는 것\n\n- 시작 상태: `aria-pressed=\"true|false\"`. 이 속성이 없으면 스크립트가 붙지 않는다.\n- 글자 없는 단추의 이름(`aria-label`). 이름은 켜짐과 상관없이 같게 둔다(「굵게」). 「굵게 켜기」로 바꾸지 않는다.\n- 켜졌을 때 실제로 일어날 일(서식 적용, 필터 적용). `ui-toggle:change`를 받아 처리한다.\n\n## 해야 할 것\n\n- 켜짐과 꺼짐이 아이콘 굵기와 바탕으로 함께 달라 보이게 둔다. 색만으로 알리지 않는다.\n- 도구 막대에서는 `ui-toggle-button--sm`과 아이콘 단추를 쓴다.\n\n## 하지 말 것\n\n- 글자를 켜짐에 따라 바꾸지 않는다(「켜기」↔「끄기」). `aria-pressed`가 이미 뜻을 말한다.\n- 한 번 누르고 끝나는 동작에 쓰지 않는다.\n- 꺼짐을 `opacity`로 만들지 않는다. `disabled`가 `surface-sunken`과 `text-disabled`를 입힌다.\n\n## 좁은 폭·손가락 화면\n\n- 손가락 화면(`pointer: coarse`)에서 기본은 44px(`control-md`), `--sm`은 36px 이다. 도구 줄(`FilterBar`·DataTable 도구 줄) 안에서는 손가락 화면과 600px 미만 화면에서 44px다.\n- `--outline` 테두리는 `control-border`다. 입력 칸·보조 단추·칩·+N과 같은 선이다.\n- 누르는 동안 97%(`scale-medium`)로 줄어든다. 꺼진 토글은 줄지 않고, 움직임 줄이기 설정에서도 줄지 않는다.\n- hover 바탕은 마우스가 있는 화면에만 생긴다.\n- 고대비 모드(`forced-colors: active`)에서 눌린 토글(`aria-pressed`·`aria-checked`)은 `SelectedItem` 윤곽, 꺼진 토글은 `GrayText`다.\n",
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
   "readmeSource": "토글 단추를 묶어 여러 개를 켜거나 하나만 켜게 하는 묶음. 체크 성격과 라디오 성격 두 모드가 있다.\n\n## 언제 쓰나\n\n- 여럿을 동시에 켤 수 있는 보기 옵션: 보이는 열, 필터 조건. `data-mode=\"multiple\"`이다.\n- 서로 배타적인 선택: 글자 정렬, 보기 방식. `data-mode=\"single\"`이고 `radiogroup`이 된다.\n- 선택지가 글자 몇 개이고 값을 고르는 칸이면 `SegmentedControl`이 더 어울린다. ToggleGroup은 아이콘 단추나 도구 막대 안 묶음에 맞다.\n- 서식 도구 막대처럼 다른 단추와 한 줄에 놓이면 `Toolbar` 안에 넣는다.\n\n## 마크업\n\n```html\n<div class=\"ui-toggle-group\" data-ui=\"toggle-group\" data-mode=\"single\" aria-label=\"글자 정렬\">\n  <button type=\"button\" class=\"ui-toggle-button ui-toggle-button--icon\" data-value=\"left\" aria-checked=\"true\" aria-label=\"왼쪽 정렬\">\n    <i class=\"ui-icon\" data-icon=\"text-align-left\"></i>\n  </button>\n  <button type=\"button\" class=\"ui-toggle-button ui-toggle-button--icon\" data-value=\"center\" aria-checked=\"false\" aria-label=\"가운데 정렬\">…</button>\n</div>\n```\n\n- `multiple`이면 단추는 `aria-pressed`, `single`이면 `aria-checked`를 쓴다. 역할(`group`·`radiogroup`, `radio`)은 스크립트가 단다.\n- `ui-toggle-group--outline`은 묶음 전체를 `control-border` 테두리 상자로 감싼다. 누르는 요소의 테두리는 모두 이 선 하나라(입력 칸·보조 단추·칩·+N) 한 줄에 놓여도 선 색이 섞이지 않는다.\n\n## 행동\n\n- 바뀔 때마다 `ui-toggle-group:change`가 오른다. `detail.value`는 `multiple`이면 켜진 `data-value`의 배열, `single`이면 하나의 값이다.\n- 명령형: `Armatura.toggleGroup.value(el)` · `.set(el, 값)`.\n- 키보드는 roving tabindex다. 묶음에서 Tab 정지점은 하나이고, 방향키·Home·End로 옮긴다. `single`은 옮기면서 바로 고르고, `multiple`은 옮기기만 하고 Space·Enter로 켠다.\n- `single`은 켜진 것을 다시 눌러도 꺼지지 않는다. 하나는 늘 켜져 있다.\n- `Toolbar` 안에서는 이동을 도구 막대가 맡는다.\n\n## 움직임\n\n- 켜짐 색 전환은 `duration-quick`, `ease-smooth-out`이다. 켜진 단추의 아이콘은 `fill` 굵기가 된다.\n\n## 소비자가 주는 것\n\n- 묶음의 이름(`aria-label`)과 단추마다 `data-value`.\n- 시작 상태. `single`은 하나를 켜 둔다.\n- 값이 바뀌었을 때 할 일.\n\n## 해야 할 것\n\n- 단추 사이 간격은 `gap`이 준다. 묶음 안에 margin을 따로 주지 않는다.\n- 아이콘 단추에는 모두 `aria-label`을 단다.\n\n## 하지 말 것\n\n- 서로 영향을 주는 선택지를 `multiple`로 만들지 않는다.\n- 단추가 여섯을 넘으면 `Select`나 `Menu`로 바꾼다.\n\n## 좁은 폭·손가락 화면\n\n- 손가락 화면(`pointer: coarse`)에서 안의 토글은 44px(`control-md`)이다. 390px 화면에서 넘치면 줄바꿈된다(`flex-wrap`).\n- 토글마다 누르는 동안 97%로 줄어든다(ToggleButton 참고).\n- 고대비 모드(`forced-colors: active`)에서 고른 토글은 `SelectedItem` 윤곽이다.\n",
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
   "readmeSource": "편집기 같은 화면의 도구 막대. 화살표 키로 옮기고, 넘치면 뒤쪽 묶음이 「더보기」 메뉴로 접힌다.\n\n## 언제 쓰나\n\n- 서식·정렬·삽입처럼 단추가 여럿 모인 줄: 글 편집기, 표 위의 도구 줄.\n- 단추 둘셋이면 `ui-btn-group`이면 된다. 도구 막대는 Tab 정지점을 하나로 줄여 주는 값어치가 있을 때 쓴다.\n- 화면 전체의 이동은 `SidebarNav`·`Tabs`가 맡는다.\n\n## 마크업\n\n```html\n<div class=\"ui-toolbar\" data-ui=\"toolbar\" role=\"toolbar\" aria-label=\"글 서식\">\n  <div class=\"ui-toolbar__items\">\n    <div class=\"ui-toolbar__group\">\n      <button type=\"button\" class=\"ui-toggle-button ui-toggle-button--sm ui-toggle-button--icon\" aria-pressed=\"false\" aria-label=\"굵게\">…</button>\n    </div>\n    <hr class=\"ui-toolbar__sep\" role=\"separator\" aria-orientation=\"vertical\">\n    <div class=\"ui-toolbar__group\">\n      <button type=\"button\" class=\"ui-btn ui-btn--ghost ui-btn--sm ui-btn--icon\" aria-label=\"링크\">…</button>\n    </div>\n  </div>\n</div>\n```\n\n- 묶음 사이는 세로선(`ui-toolbar__sep`, 1px `border`)이다. 묶음 안에 `ToggleButton`·`ToggleGroup`·`ui-btn--ghost` 단추를 넣는다.\n- 세로 막대는 `aria-orientation=\"vertical\"`을 단다.\n\n## 행동\n\n- roving tabindex: 막대 전체에서 Tab 정지점은 하나다. 좌우 화살표(세로면 위아래)·Home·End로 옮기고 끝에서 처음으로 돈다.\n- 넘침: `ResizeObserver`가 폭을 재서, 모자라면 뒤쪽 묶음부터 숨기고 막대 끝에 「더보기」 `Menu`를 띄운다. 접힌 단추는 `aria-label`·`title`·`data-label` 순으로 이름을 읽어 메뉴 항목이 된다. 켜짐이 있는 단추는 체크 표시가 붙은 항목이다.\n- 첫 묶음은 접히지 않는다.\n- 단추를 더하거나 뺀 뒤에는 `Armatura.toolbar.update(el)`로 다시 잰다.\n\n## 움직임\n\n- 막대 자체는 움직이지 않는다. 더보기 메뉴는 `Menu`의 움직임(`duration-fast`, `scale-medium`)을 따른다.\n\n## 소비자가 주는 것\n\n- 막대 이름(`aria-label`)과 단추마다 이름.\n- 묶음을 나누는 방식. 자주 쓰는 묶음을 앞에 둔다. 뒤쪽이 먼저 접힌다.\n- 각 단추가 하는 일.\n\n## 해야 할 것\n\n- 글자 없는 단추에는 `aria-label`을 달고 `Tooltip`으로 이름을 보인다.\n- 켜지는 단추는 `aria-pressed`, 하나만 고르는 묶음은 `ToggleGroup`의 `single`로 쓴다.\n\n## 하지 말 것\n\n- 막대 안에 입력 칸을 넣지 않는다. 방향키가 입력과 겹친다.\n- 막대 안에서 단추마다 `tabindex`를 직접 건드리지 않는다. 막대가 맡는다.\n- 접힘을 피하려고 단추의 이름(`aria-label`)을 지우지 않는다. 접힌 항목의 이름으로 쓰인다.\n",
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
   "readmeSource": "달 단위로 날짜를 보여 주고 하나 또는 기간을 고르게 하는 달력이다.\n\n## 언제 쓰나\n\n- 날짜 칸의 팝오버, 일정 고르기처럼 달력 모양이 곧 화면인 곳에 쓴다.\n- 날짜를 글자로 받아도 되면 `DateInput`이 먼저다.\n\n## 마크업\n\n```html\n<div data-ui=\"calendar\" data-value=\"2026-10-17\"\n     data-min=\"2026-10-08\" data-week-start=\"1\" data-disable-weekends></div>\n<div data-ui=\"calendar\" data-mode=\"range\" data-months=\"2\"\n     data-start=\"2026-10-12\" data-end=\"2026-10-20\"></div>\n```\n\n- 「오늘」 표시는 기기 시계가 아니라 기준 시각을 따른다. 전역은 `Armatura.config({ now })` 또는 `<html data-ui-now=\"2026-12-04T14:00:00+09:00\">`, 이 달력(과 그 안의 `DateInput`·`DateRangeInput`)만이면 `data-today=\"2026-12-05\"`다. 설정이 없으면 실제 시계다.\n- 처음 보이는 달은 값(`data-value`·`data-start`) → `data-month=\"2026-12\"` → 오늘이 있는 달 순이다. 고를 수 있는 날이 하나도 없으면(모든 날이 `data-min`·`data-max`·`isDisabled`로 꺼짐) 마지막 달이 아니라 이 달을 연다.\n- 속성: `data-mode`(`single`·`range`), `data-months`(1·2), `data-min`·`data-max`(`YYYY-MM-DD`), `data-week-start`(0 일요일, 1 월요일), `data-name`·`data-name-start`·`data-name-end`(숨은 입력).\n- 안은 스크립트가 그린다. 표는 `role=\"grid\"`, 날은 단추다.\n- **달력은 최대 폭에서 멈춘다(2026-12-06).** 날짜 칸 하나는 `--_cell + space-16`(56 × 40px)을 넘지 않아 선택 표시가 정사각형에 가깝다. 달력 전체는 7 × 56px + 좌우 안쪽 여백 `space-4` = 400px(두 달은 두 배 + `space-24`)에서 멈추고 놓인 칸의 왼쪽에 붙는다. 넓은 칸이나 격자의 `auto` 열에 넣어도 늘어나 옆 칸을 누르지 않고, 넘김 단추는 이 폭의 양 끝이라 제목과 가깝다. 좌우 `space-4` 여백 덕분에 토요일·일요일을 골라도 선택 바탕이 테두리에 붙지 않는다. 400px보다 좁은 칸에서는 열이 같이 줄어든다.\n- 일정 보기처럼 놓인 칸을 다 채우려면 `ui-calendar--fill`을 단다. 이때만 날짜 칸이 칸 폭을 따라 가로로 늘어난다.\n- 날짜 글자는 세 상태로 갈린다: 이번 달 고를 수 있음 `text`, 다른 달이지만 고를 수 있음 `text-3`, 고를 수 없음 `text-disabled` + 옅은 가로줄. 다른 달 표시(`td[data-outside]`)는 처음 그릴 때뿐 아니라 값·옵션이 바뀌어 다시 칠할 때도 표의 달(`table[data-pane-month]`)과 견줘 다시 붙인다.\n- 옛 고정 크기(7 × 40px = 280px)는 `ui-calendar--fixed`와 팝오버(`DateInput`·`DateRangeInput`) 안의 달력이 지킨다. 칸이 넓어도 작게 두고 싶으면 `ui-calendar--fixed`를 단다.\n\n## 행동\n\n- 날을 누르면 `ui-calendar:change`가 올라온다(옛 이름도 함께 오르지만 다음 큰 판에서 빠진다)(`detail.value`, 기간은 `start`·`end`·`complete`).\n- 기간은 시작을 고르고 마우스를 옮기면 범위가 미리 보인다. 끝이 시작보다 앞이면 자리를 바꾼다.\n- 키보드: 화살표 하루·일주, PageUp·PageDown 달, Shift와 함께 연, Home·End 주의 처음·끝, Enter 선택, Esc 연·월 보기에서 나오기.\n- 머리의 「2026년 10월」을 누르면 월 고르기, 다시 누르면 연 고르기가 열린다.\n- 날마다 표시: `Armatura.calendar.mark(el, { \"2026-12-05\": 3, \"2026-12-09\": true }, { label: \"일정 {n}건\" })` 또는 `data-marks='{\"2026-12-05\":3}'`·`data-mark-label=\"일정 {n}건\"`. 값은 개수(점 1~3개로 보인다)·`true`(점 1개)·`{ count, label }`이다. 날 단추의 낭독 이름 뒤에 「, 일정 3건」이 붙는다(`label`을 안 주면 「3건」, `true`는 「표시 있음」). 부르면 이전 표시는 모두 바뀌고, 빈 객체면 지운다.\n- 명령형: `Armatura.calendar.mount(el, opts)`가 `setValue`·`setRange`·`setOptions({ isDisabled(date) })`를 가진 제어기를 준다.\n\n## 움직임\n\n- 달을 넘기면 페이지 슬라이드다. `duration-fast`, `distance-base`만큼 좌우에서 들어오고 이전 쪽은 반대로 나간다. `blur-medium`, `ease-smooth-out`.\n\n## 소비자가 주는 것\n\n- 값과 범위(`data-min`·`data-max`), 고를 수 없는 날을 가르는 `isDisabled` 콜백.\n\n## 해야 할 것\n\n- 날짜는 `YYYY-MM-DD` 문자열로 주고받는다. 표시 꼴은 제품에서 한 가지로 통일한다(`2026-10-17`, 연도가 필요 없는 기록은 `10-17`).\n- 고를 수 없는 날에는 이유를 근처 글로 알린다.\n\n## 하지 말 것\n\n- `Date`를 UTC 자정으로 만들어 넘기지 않는다. 달력의 날은 시간대 없는 날짜이고, 하루가 밀린다.\n- 달력만 보여 주고 키보드 입력 칸을 빼지 않는다.\n",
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
   "readmeSource": "여럿을 켜고 끄는 상자. 켜짐·꺼짐·일부 선택이 있고 묶음(`fieldset`)으로도 쓴다.\n\n## 언제 쓰나\n\n- 서로 독립적인 항목을 각각 켜고 끌 때 쓴다(알림 받을 곳).\n- 약관 동의처럼 하나를 켜는 일도 여기서 맡는다.\n- 하나만 고르는 목록은 `Radio`, 누르자마자 적용되는 켜기·끄기는 `Switch`다.\n- 상위 상자 하나가 아래 항목들의 일부만 켜졌음을 보일 때 일부 선택을 쓴다.\n\n## 마크업\n\n```html\n<label class=\"ui-check\">\n  <input type=\"checkbox\" checked>\n  <span class=\"ui-check__box\">\n    <svg class=\"ui-check__tick\" viewBox=\"0 0 24 24\" aria-hidden=\"true\">…체크…</svg>\n    <svg class=\"ui-check__dash\" viewBox=\"0 0 24 24\" aria-hidden=\"true\">…가로선…</svg>\n  </span>\n  <span>이메일</span>\n</label>\n\n<fieldset class=\"ui-choice-group\">\n  <legend>알림 받을 곳</legend>\n  …\n</fieldset>\n```\n\n- 일부 선택은 속성이 없다. 스크립트로 `input.indeterminate = true`를 준다.\n- 설명이 붙으면 글자를 `ui-check__text`로 감싸고 그 안에 본문과 `ui-check__desc`를 둔다.\n- 묶음은 `fieldset.ui-choice-group` + `legend`다.\n\n## 행동\n\n- 스크립트는 없다. 누르면 브라우저가 `checked`를 바꾸고 CSS가 모양을 따라간다.\n- 상위·하위 연동이 필요하면 하위 상태를 세어 상위의 `checked`·`indeterminate`를 제품이 정한다(미리보기 참고).\n- 고른 상자는 잉크 짝이다: 바탕 `check-fill`, 체크 선 `check-mark`. `accent`를 쓰지 않으므로 consumer 프리셋(`data-preset=\"consumer\"`)에서도 체리가 아니라 검정(어두운 테마는 흰 상자에 검은 체크)이다. hover는 `check-fill`을 바탕과 86%로 섞는다.\n- 빈 상자·빈 원은 속이 비어 있고(`transparent`) 윤곽은 `check-border`(바탕 대비 3:1)다. 어두운 테마에서도 꺼진 것으로 읽히지 않는다(2026-12-06).\n- 체크박스 한 개 바로 뒤의 오류(`.ui-check + .ui-field__error`)는 묶음 간격을 되돌려 상자 바로 아래(`space-4`)에 붙고, 글 시작선(상자 18px + `space-8`)에 맞춘다. 되돌리는 간격은 `ui-form-layout` 24px, `ui-form-layout__group`·`ui-stack--16` 16px, `ui-choice-group` 8px이다.\n\n## 움직임\n\n- 상자 채움: 바탕·테두리색이 `duration-quick`.\n- 체크 선 그리기: `stroke-dasharray`·`stroke-dashoffset`으로 `duration-medium`, `ease-smooth-out`. 가로선(일부 선택)도 같다.\n- 해제: 선이 `duration-quick`에 걷힌다.\n\n## 소비자가 주는 것\n\n- 항목 글자. label 안에 둔다.\n- 켜짐 `checked`, 꺼짐 `disabled`, 오류 `aria-invalid=\"true\"`.\n- 일부 선택 상태에서는 `indeterminate`를 직접 켜고 끈다.\n- 묶음의 이름(`legend`).\n\n## 해야 할 것\n\n- 항목 글자 어디를 눌러도 켜지게 `label`로 감싼다.\n- 관련 항목이 둘 이상이면 `fieldset`과 `legend`로 묶는다.\n- 꺼져서 바꿀 수 없는 항목은 이유를 설명 글로 적는다(「보안 알림 (끌 수 없음)」).\n- 켜짐·꺼짐은 상자 안 표시(체크·가로선)도 함께 달라진다. 색만으로 말하지 않는다.\n\n## 하지 말 것\n\n- label 없이 상자만 두지 않는다.\n- 하나만 고르는 목록에 쓰지 않는다.\n- 꺼짐을 `opacity`로 흐리지 않는다.\n- 상자 크기(18px)를 늘려 맞추지 않는다. 누를 면은 label 전체가 넓혀 준다.\n\n## 좁은 폭·손가락 화면\n\n- 상자는 18px 이지만 누름 범위는 `label` 전체다. 390px 화면에서도 글자까지 한 줄로 누를 수 있게 라벨을 상자와 함께 `ui-check`로 감싼다.\n- 상자 테두리는 `check-border`(바탕과 3:1 이상)다. hover 때 진해지는 테두리는 마우스가 있는 화면에만 생긴다.\n- 고대비 모드(`forced-colors: active`)에서 상자 테두리는 `CanvasText`, 켜진 상자는 `Highlight` 면에 `HighlightText` 표시, 꺼진 상자는 `GrayText`다. 바탕색이 사라져도 켜짐을 읽을 수 있다.\n",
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
   "readmeSource": "검색되는 선택 상자. 입력 칸에 글자를 치면 목록이 걸러지고, 하나를 골라 폼 값으로 담는다.\n\n## 언제 쓰나\n\n- 고를 것이 열 개를 넘어 `Select`로는 찾기 어려울 때 쓴다(나라·도시·담당자).\n- 서버에서 검색해야 하는 긴 목록도 같은 칸으로 쓴다(`data-async`).\n- 열 개 이하라 찾을 필요가 없으면 `Select`를 쓴다(휴대폰에서는 바닥 시트로 열린다). 여러 개를 고르면 `MultiSelect`, 자유 입력이면 `TagInput`이다.\n\n## 마크업\n\n```html\n<div class=\"ui-field\">\n  <label class=\"ui-field__label\" for=\"country\">나라</label>\n  <div class=\"ui-combobox\" data-ui=\"combobox\" data-name=\"country\">\n    <div class=\"ui-combobox__control\">\n      <input class=\"ui-combobox__input\" id=\"country\" type=\"text\" placeholder=\"나라 이름을 검색합니다\">\n    </div>\n    <select class=\"ui-combobox__source\" hidden>\n      <option value=\"kr\" selected>대한민국</option>\n      <optgroup label=\"유럽\"><option value=\"fr\" data-meta=\"프랑스어\">프랑스</option></optgroup>\n    </select>\n  </div>\n</div>\n```\n\n- 옵션 원천은 `option`·`optgroup`이다. `data-icon`은 아이콘 이름, `data-meta`는 오른쪽 보조 글자, `disabled`는 꺼진 항목이다. 스크립트에서는 옵션 배열(`{ value, label, icon, meta, group, disabled }`)을 줘도 된다.\n- 지우기·열기 단추와 숨은 `input`(폼 값)은 스크립트가 만든다. `data-name`(또는 칸의 `name`)이 폼 이름이 된다.\n\n## 행동\n\n- `data-async`: 거르지 않고 `ui-combobox:query`(`detail.q`)를 보낸다. 받은 쪽이 결과를 구해 `Armatura.combobox.setOptions(el, options)`를 부르면 목록이 바뀐다. 그동안 목록에 스피너 행이 뜬다. 입력 뒤 150ms(`data-debounce`)를 기다린다.\n- `data-creatable`: 일치하는 항목이 없으면 「“검색어” 새로 만들기」 행이 붙는다. `ui-combobox:create`(취소 가능)를 거쳐 새 항목이 선택된다.\n- 선택하면 `ui-combobox:select`(`detail.value·label·option·created`)가 나가고, 숨은 칸에서 `change`가 난다.\n- 명령형: `setOptions`·`setLoading`·`setValue(el, value, label)`·`getValue`·`open`·`close`·`clear`.\n- 키보드: ↓·↑ 열고 옮김, Enter 고름, Esc 닫음(한 번 더 누르면 친 글자를 되돌림), Home·End는 목록이 열려 활성 항목이 있을 때 처음·끝으로(그 밖에는 글자 칸 커서). 활성 항목은 `aria-activedescendant`로 알린다. 포커스는 늘 입력 칸에 있다.\n- 칸을 비우면 선택이 풀린다. 칸을 떠날 때 목록에서 고르지 않은 글자는 마지막 선택으로 되돌아간다.\n- 검색은 포함 검색이다. 한글 초성 검색은 하지 않는다.\n- **꺼짐과 읽기 전용은 뜻이 다르다(2026-12-06).** `disabled`는 「지금은 고를 수 없음」(다른 설정에 묶였을 때, 예: 거래를 나누면 분류는 나눈 줄에서 정한다)이다. 값은 `text-3`으로 읽히고 자리 표시는 `text-disabled`로 더 옅으며, ▾는 흐리게 남는다. 이유는 도움말에 쓴다. `readonly`는 「값이 정해져 바꿀 수 없음」(권한·확정된 기록)이다. 글자는 `text-2`이고 ▾ 대신 자물쇠가 보인다: 컨트롤 안에 `<i class=\"ui-icon ui-combobox__lock\" data-icon=\"lock-simple\" aria-hidden=\"true\"></i>`를 두면 읽기 전용일 때만 나타난다.\n\n## 움직임\n\n목록은 `Menu`와 같다. 열림 `duration-fast`·`scale-medium`→1, 닫힘 `duration-quick`·1→`scale-tiny`, 곡선 `ease-smooth-out`. 열기 화살표는 `duration-quick`으로 돈다.\n\n## 소비자가 주는 것\n\n- 이름표(`label`)와 `id`. 도움말·오류는 `aria-describedby`로 잇는다.\n- 옵션 목록, 비동기면 `query` 처리와 `setOptions` 호출. 늦게 온 옛 답은 소비자가 `q`를 비교해 버린다.\n- 오류는 입력 칸에 `aria-invalid=\"true\"`, 꺼짐은 `disabled`, 읽기 전용은 `readonly`.\n- 「결과 없음」 문구가 다르면 `data-empty`, 로딩 문구는 `data-loading-text`.\n\n## 해야 할 것\n\n- 목록에 없는 값을 받으려면 `data-creatable`을 켜고 새 항목의 저장은 소비자가 맡는다.\n- 항목 이름은 고르는 사람이 아는 말로 쓴다. 보조 글자는 짧게 둔다.\n\n## 하지 말 것\n\n- 열 개 이하의 고정 목록에 쓰지 않는다. `Select`가 더 빠르다.\n- 입력 칸 대신 `div`로 흉내 내지 않는다. 낭독기가 `combobox`로 읽을 수 있어야 한다.\n- 비동기에서 로딩 중에 옛 목록을 계속 보이지 않는다. 스피너 행으로 바꾼다.\n\n## 좁은 폭·손가락 화면\n\n- 손가락 화면(`pointer: coarse`)에서 기본 칸은 44px(`control-md`), `--sm` 칸은 36px(`control-sm`)이다. 입력 글자는 16px 이상이라 iOS 가 포커스 때 화면을 확대하지 않는다(00-base.css).\n- 테두리는 `control-border`다. 옅은 회색이라 바탕과 3:1 이 되지 않는다. 칸 경계는 칸 바탕(`surface`)과 이름표가 함께 알린다(README 「색」 절). 마우스를 올렸을 때 진해지는 테두리(`border-hover`)는 마우스가 있는 화면에만 생긴다.\n- 390px 화면에서 목록은 칸 아래로 펼쳐지고, 자리가 모자라면 위로 뒤집힌다. 고른 항목은 고대비 모드에서 `SelectedItem` 윤곽이다.\n- 고대비 모드(`forced-colors: active`)에서는 포커스 윤곽을 시스템 강조색(`Highlight`)으로 그린다.\n",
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
   "readmeSource": "메시지를 쓰고 보내는 칸이다. 글이 길어지면 여덟 줄까지 늘어나고, Enter로 보내고 Shift+Enter로 줄을 바꾼다.\n\n## 언제 쓰나\n\n- 대화(`Chat`)의 입력 자리, 댓글·질문 입력처럼 한 번 쓰고 바로 보내는 글.\n- 저장하고 고치는 긴 글은 폼의 `textarea.ui-input`이다.\n\n## 마크업\n\n```html\n<form class=\"ui-composer\" data-ui=\"composer\">\n  <textarea class=\"ui-composer__input\" rows=\"1\" placeholder=\"무엇이든 물어보세요\" aria-label=\"메시지\"></textarea>\n  <div class=\"ui-composer__bar\">\n    <div class=\"ui-composer__tools\">\n      <button type=\"button\" class=\"ui-btn ui-btn--ghost ui-btn--sm ui-btn--icon\" aria-label=\"파일 붙이기\"><i class=\"ui-icon\" data-icon=\"paperclip\"></i></button>\n    </div>\n    <span class=\"ui-composer__hint\">Enter 보내기 · Shift+Enter 줄바꿈</span>\n    <button type=\"submit\" class=\"ui-btn ui-btn--primary ui-btn--sm ui-btn--icon ui-composer__send\" aria-label=\"보내기\"><i class=\"ui-icon\" data-icon=\"arrow-up\"></i></button>\n    <button type=\"button\" class=\"ui-btn ui-btn--secondary ui-btn--sm ui-composer__stop\">멈추기</button>\n  </div>\n</form>\n```\n\n- 바깥 모양은 입력 칸과 같다: 모서리 `radius-md`, 테두리 `control-border`, 포커스에서 `accent`.\n- 도구(`__tools`)는 왼쪽, 안내(`__hint`)와 보내기는 오른쪽이다. 도구가 없으면 `__tools`를 비워 둔다.\n\n## 행동\n\n- 글이 비었거나 칸이 꺼졌으면 보내기 단추가 꺼진다.\n- Enter는 보내고 Shift+Enter는 줄을 바꾼다. **한글을 조합하는 중의 Enter는 보내지 않는다**(`isComposing`). 조합을 확정하는 Enter다.\n- 보내면 `ui-composer:send`(`detail.text`)가 난다. 소비자가 `preventDefault()`하면 쓴 글을 지우지 않는다. 막지 않으면 칸을 비운다.\n- `Armatura.composer.setStreaming(el, true)`: 답이 흘러나오는 동안 보내기 대신 「멈추기」를 보인다. 누르면 `ui-composer:stop`이 난다.\n- `Armatura.composer.setValue(el, text)`: 예시 질문 같은 글을 칸에 넣고 포커스한다.\n- 칸을 끄려면 바깥에 `aria-disabled=\"true\"`를 단다.\n\n## 소비자가 주는 것\n\n- 보내기 처리와 실패 처리(`Chat`의 `setStatus`).\n- 이름(`aria-label`). 자리표시 글은 이름을 대신하지 않는다.\n\n## 하지 말 것\n\n- Enter를 줄바꿈으로, Ctrl+Enter를 보내기로 바꾸지 않는다. 한 제품 안에서 보내는 키는 하나다.\n- 보내는 동안 칸을 꺼서 다음 글을 못 쓰게 하지 않는다. 막는 것은 보내기 단추뿐이다.\n",
   "previewHeight": 420,
   "thumb": true,
   "usedIn": null
  },
  {
   "name": "DateInput",
   "group": "Forms",
   "summary": "날짜를 직접 쓰거나 달력에서 고르는 한 칸짜리 입력이다.",
   "readme": true,
   "readmeSource": "날짜를 직접 쓰거나 달력에서 고르는 한 칸짜리 입력이다.\n\n## 언제 쓰나\n\n- 예약일, 마감일처럼 날짜 하나를 받을 때 쓴다.\n- 기간이면 `DateRangeInput`, 시각까지면 `DateTimeInput`이다.\n\n## 마크업\n\n```html\n<div class=\"ui-field ui-date-input\" data-ui=\"date-input\" data-name=\"visit_date\"\n     data-min=\"2026-10-17\" data-quick=\"today,tomorrow\">\n  <label class=\"ui-field__label\" for=\"visit\">예약일</label>\n  <input class=\"ui-input\" id=\"visit\" placeholder=\"YYYY-MM-DD\" required>\n  <div class=\"ui-field__help\">오늘부터 예약할 수 있습니다.</div>\n</div>\n```\n\n- 속성: `data-value`, `data-min`, `data-max`, `data-format`(`iso`·`long`), `data-quick`(`today`·`tomorrow`·`yesterday`), `data-week-start`, `data-disable-weekends`, `data-today`(「오늘」·빠른 고르기의 기준일을 고정. 기본은 `Armatura.config({ now })`·`<html data-ui-now>`, 그것도 없으면 기기 시계).\n- 범위를 벗어난 날짜의 오류 문장은 칸의 `setCustomValidity`에도 걸린다. `data-ui=\"field-validate\"` 폼은 이 오류를 알아보고 제출을 막는다. 문장은 필드 묶음의 맨 끝(도움말 아래)에 붙는다.\n- 꺼짐·읽기 전용은 `input`의 `disabled`·`readonly`다.\n- 폼에는 숨은 입력이 `data-name`으로 `YYYY-MM-DD`를 보낸다. 보이는 칸에는 `name`이 붙지 않는다.\n\n## 행동\n\n- `2026-10-17`, `2026. 10. 17.`, `2026/10/17`, `20261017`, `2026년 10월 17일`을 읽는다. 칸을 벗어나거나 Enter를 누르면 확정하고 고른 표시 꼴로 고쳐 쓴다.\n- 잘못이면 값을 비우고 오류 문장을 칸 아래에 보인다. 범위 밖이면 고를 수 있는 범위를 말한다.\n- 달력 단추, 아래 화살표로 팝오버가 열린다. 날을 고르면 닫히고 포커스가 칸으로 돌아온다. Esc·바깥 누르기로도 닫힌다.\n- `ui-date-input:change`(`detail.value`, 옛 이름 `date-input:change`도 함께 오르지만 다음 큰 판에서 빠진다)가 올라오고 숨은 입력은 `change`를 낸다.\n- 명령형: `Armatura.dateInput.get(el)`의 `setValue`·`setOptions`·`open`·`validate`.\n- 지우기(×)는 칸에 글자가 있으면 보인다. 잘못 친 날짜로 오류가 난 동안(값은 비었지만 글자가 남은 때)에도 보여 한 번에 비울 수 있다(2026-12-06).\n- 오류 문장이 보이는 동안 같은 필드의 도움말(`ui-field__help`)은 숨는다. 오류 문장이 범위를 다시 말하기 때문이다. 남겨야 하는 도움말에는 `data-keep-on-error`를 단다.\n\n## 움직임\n\n- 팝오버는 `Popover`와 같다: `duration-fast`, `scale-medium`→1. 오류는 `distance-small`·`distance-base` 흔들림.\n\n## 소비자가 주는 것\n\n- 보이는 label, 도움말, 범위 값. 쉬는 날 같은 규칙은 `setOptions({ isDisabled })`로 준다.\n\n## 해야 할 것\n\n- 표시 꼴은 제품에서 한 가지만 쓴다. 기본은 `2026-10-17`이고, 요일이 필요하면 `long`(`2026년 10월 17일 (토)`)이다.\n- 날짜에 시간대를 붙이지 않는다. 서버가 필요한 시간대로 해석한다.\n\n## 하지 말 것\n\n- 서버 검증을 이 칸의 검증으로 갈음하지 않는다.\n- 입력 칸을 읽기 전용으로 막고 달력만 쓰게 하지 않는다.\n\n## 좁은 폭·손가락 화면\n\n- 손가락 화면(`pointer: coarse`)에서 기본 칸은 44px(`control-md`), `--sm` 칸은 36px(`control-sm`)이다. 입력 글자는 16px 이상이라 iOS 가 포커스 때 화면을 확대하지 않는다(00-base.css). 달력·지우기 단추(`ui-btn--icon ui-btn--sm`)는 36px 로 보이고 누름 범위는 44px 다.\n- 테두리는 `control-border`다. 옅은 회색이라 바탕과 3:1 이 되지 않는다. 칸 경계는 칸 바탕(`surface`)과 이름표가 함께 알린다(README 「색」 절). 마우스를 올렸을 때 진해지는 테두리(`border-hover`)는 마우스가 있는 화면에만 생긴다.\n- 390px 화면에서 달력은 칸 아래로 펼쳐지고, 자리가 모자라면 위로 뒤집힌다(00-base.css 의 떠 있는 층 규칙).\n- 고대비 모드(`forced-colors: active`)에서는 포커스 윤곽을 시스템 강조색(`Highlight`)으로 그린다.\n",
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
   "readmeSource": "시작일과 종료일을 한 칸에서 받는 기간 입력이다.\n\n## 언제 쓰나\n\n- 조회 기간 필터, 이용 기간처럼 두 날짜가 한 쌍일 때 쓴다.\n- 날짜 하나면 `DateInput`이다.\n\n## 마크업\n\n```html\n<div class=\"ui-field ui-date-range-input\" data-ui=\"date-range-input\"\n     data-name-start=\"from\" data-name-end=\"to\" data-max=\"2026-10-17\">\n  <span class=\"ui-field__label\">조회 기간</span>\n  <div class=\"ui-field__help\">오늘까지의 기록만 볼 수 있습니다.</div>\n</div>\n```\n\n- 두 입력과 팝오버는 스크립트가 만든다. 속성: `data-start`·`data-end`, `data-min`·`data-max`, `data-format`, `data-presets`(비우면 목록 없음), `data-week-start`, `data-today`(기준일을 고정, 기본은 기준 시각 설정이나 실제 시계).\n- 꺼짐·읽기 전용은 호스트의 `data-disabled`·`data-readonly`다.\n- 숨은 입력 둘이 `YYYY-MM-DD`를 보낸다. 한쪽만 입력하면 다른 쪽은 빈 값이다.\n\n## 행동\n\n- 두 칸 모두 `DateInput`과 같은 꼴로 읽는다. 끝이 시작보다 앞이면 자리를 바꾸고 화면 낭독기에 알린다.\n- 팝오버: 폭이 `bp-lg` 이상이면 두 달을 나란히, 좁으면 한 달과 빠른 범위 줄이다. 빠른 범위 기본은 과거 쪽 다섯 개(`today`·`last7`·`last30`·`thisMonth`·`lastMonth`)다. `data-presets`에 이름을 쉼표로 적어 고른다. 미래 쪽은 `tomorrow`(내일)·`next7`(다음 7일, 오늘 포함)·`next30`·`thisWeek`(이번 주)·`nextWeek`(다음 주)·`weekend`(이번 주말, 일요일이면 그날만)·`nextMonth`(다음 달)이고, 주는 `data-week-start`를 따른다(예: `data-presets=\"today,next7,weekend,nextMonth\"`). 어느 쪽이든 `data-max`·`data-min` 밖은 잘라서 쓴다.\n- 시작을 누르면 마우스를 옮기는 동안 범위와 일수가 미리 보인다. 끝을 누르면 닫힌다. 중간에 닫으면 원래 값으로 돌아간다.\n- `ui-date-range-input:change`(`detail.start`·`end`, 옛 이름 `date-range-input:change`도 함께 오르지만 다음 큰 판에서 빠진다). 명령형은 `Armatura.dateRangeInput.get(el)`의 `setValue(start, end)`·`getValue`·`open`.\n- 두 날짜는 다른 입력 칸처럼 왼쪽 안쪽 여백(`space-12`)에서 시작하고 내용 폭만 차지한다(`field-sizing: content`, 모르는 브라우저는 `10ch`). 「~」는 첫 날짜 바로 뒤에 오고, 남는 폭은 지우기·달력 단추 앞 빈칸으로 간다. 비었을 때 「시작일 ~ 종료일」도 같은 선에서 시작한다(2026-12-06).\n- 오류 문장이 보이는 동안 도움말은 숨는다(`DateInput`과 같다, `data-keep-on-error`로 남긴다).\n\n## 움직임\n\n- 팝오버 열림 `duration-fast`, `scale-medium`→1. 달 넘김은 `Calendar`의 페이지 슬라이드.\n\n## 소비자가 주는 것\n\n- label, 도움말, 가능한 범위. 서버에는 두 값을 따로 받는다.\n\n## 해야 할 것\n\n- 종료일은 그날을 포함한다. 서버에서 「종료일 다음 날 0시 미만」으로 바꿀 때는 그렇게 적는다.\n- 표시 꼴은 제품에서 한 가지로 통일한다(`2026-10-01 ~ 2026-10-17`).\n\n## 하지 말 것\n\n- 빠른 범위 이름을 날짜 계산 규칙 없이 바꾸지 않는다. 「지난 7일」은 오늘 포함 7일이다.\n- 한쪽만 있는 기간을 완성된 값으로 서버에 보내지 않는다.\n\n## 좁은 폭·손가락 화면\n\n- 손가락 화면(`pointer: coarse`)에서 기본 칸은 44px(`control-md`), `--sm` 칸은 36px(`control-sm`)이다. 입력 글자는 16px 이상이라 iOS 가 포커스 때 화면을 확대하지 않는다(00-base.css).\n- 테두리는 `control-border`다. 옅은 회색이라 바탕과 3:1 이 되지 않는다. 칸 경계는 칸 바탕(`surface`)과 이름표가 함께 알린다(README 「색」 절). 마우스를 올렸을 때 진해지는 테두리(`border-hover`)는 마우스가 있는 화면에만 생긴다.\n- 스크립트가 화면 폭을 재서 팝오버의 `data-layout`을 정한다. 390px 화면에서는 `narrow`라 미리 정한 기간(`presets`) 단추가 달력 위에서 줄바꿈되고, 넓은 화면에서만 왼쪽 세로 줄(`wide`)로 놓인다.\n- 고대비 모드(`forced-colors: active`)에서는 포커스 윤곽을 시스템 강조색(`Highlight`)으로 그린다.\n",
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
   "readmeSource": "날짜 칸과 시각 칸을 한 줄로 묶고, 어느 시간대인지 아래에 보이는 입력이다.\n\n## 언제 쓰나\n\n- 회의 시작, 예약 시각처럼 시점을 하나로 받을 때 쓴다.\n- 날짜나 시각 중 하나만 필요하면 `DateInput`·`TimeInput`이다.\n\n## 마크업\n\n```html\n<div class=\"ui-field ui-datetime-input\" data-ui=\"datetime-input\" data-name=\"starts_at\"\n     data-time-step=\"30\" data-quick=\"today,tomorrow\" data-required>\n  <span class=\"ui-field__label\">회의 시작</span>\n</div>\n```\n\n- 날짜 칸·시각 칸·시간대 줄은 스크립트가 만든다. 속성: `data-value`(`YYYY-MM-DDTHH:MM`), `data-min`·`data-max`(날짜 또는 날짜+시각), `data-time-step`, `data-time-min`·`data-time-max`, `data-hour12`, `data-format`, `data-timezone`(IANA 이름, 표시용).\n- 꺼짐·읽기 전용은 호스트의 `data-disabled`·`data-readonly`다.\n\n## 행동\n\n- 날짜와 시각이 모두 있어야 값이 생긴다. 하나만 있으면 숨은 입력은 빈 값이고, 필수일 때는 칸을 벗어나면 빈 쪽을 알린다.\n- 숨은 입력이 `data-name`으로 `2026-10-17T14:30`을 보낸다. `ui-datetime-input:change`(`detail.value`)가 올라온다(옛 이름도 함께 오르지만 다음 큰 판에서 빠진다).\n- 시간대 줄은 `Intl`로 읽은 이 기기의 시간대다(「시간대: 한국 표준시(KST)」).\n- 명령형: `Armatura.datetimeInput.get(el)`의 `setValue`·`getValue`·`setOptions`.\n- 날짜 칸과 시각 칸 모두 글자가 있으면 지우기(×)가 보인다(시각 칸의 ×는 `ui-datetime-input__clear`, 2026-12-06).\n- 오류 테두리는 문제가 있는 칸에만 걸린다. 범위 밖이면 날짜가 경계일과 같을 때 시각 칸, 다르면 날짜 칸이고, 필수인데 한쪽만 찼으면 빈 칸이다. 오류 문장은 묶음 아래 하나다.\n- 시간대(「시간대: 한국 표준시(KST)」)는 기본이 칸 아래 도움말 줄이다. 호스트 안(대개 라벨 안)에 `<span data-tz-slot></span>`을 두면 그 자리에 보조 글자(`ui-datetime-input__tz-inline`, `text-3`)로 들어간다.\n\n## 움직임\n\n- 두 팝오버는 각 칸과 같다. 오류는 `distance-small`·`distance-base` 흔들림.\n\n## 소비자가 주는 것\n\n- label, 도움말, 범위 값, 서버가 해석할 시간대.\n\n## 해야 할 것\n\n- 값에는 시간대 표시가 없다. 서버에서 사용자 시간대를 붙여 UTC로 저장하고, 화면에는 저장한 시간대로 다시 보인다.\n- 시간대가 사용자 기기와 다를 수 있는 일정(해외 회의)은 시간대를 따로 고르게 한다.\n\n## 하지 말 것\n\n- 값에 `Z`나 오프셋을 직접 붙이지 않는다. 기기 시간대가 어긋나면 한 시간 단위로 밀린다.\n- 시간대 줄을 지우고 「한국 시간」이라 가정하지 않는다.\n\n## 좁은 폭·손가락 화면\n\n- 손가락 화면(`pointer: coarse`)에서 기본 칸은 44px(`control-md`), `--sm` 칸은 36px(`control-sm`)이다. 입력 글자는 16px 이상이라 iOS 가 포커스 때 화면을 확대하지 않는다(00-base.css).\n- 테두리는 `control-border`다. 옅은 회색이라 바탕과 3:1 이 되지 않는다. 칸 경계는 칸 바탕(`surface`)과 이름표가 함께 알린다(README 「색」 절). 마우스를 올렸을 때 진해지는 테두리(`border-hover`)는 마우스가 있는 화면에만 생긴다.\n- 390px 화면에서도 날짜 칸과 시각 칸이 3:2 로 한 줄에 놓인다. 칸 끝 단추 두 개가 각 칸의 오른쪽 80px 쯤을 차지하므로, 더 좁은 자리에서는 두 칸을 세로로 쌓는다.\n- 고대비 모드(`forced-colors: active`)에서는 포커스 윤곽을 시스템 강조색(`Highlight`)으로 그린다.\n",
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
   "readmeSource": "파일 올리기 칸. 끌어다 놓거나 골라 올릴 파일을 받고, 올린 파일의 목록·진행·오류를 행으로 보인다.\n\n## 언제 쓰나\n\n- 첨부·가져오기처럼 사용자가 컴퓨터의 파일을 넘길 때 쓴다.\n- 파일 하나를 단추로만 받을 때는 `Button`과 숨긴 `input type=\"file\"`로 충분하다.\n\n## 마크업\n\n```html\n<div class=\"ui-upload\" data-ui=\"upload\" data-max-size=\"10485760\">\n  <label class=\"ui-upload__drop\">\n    <input class=\"ui-upload__input\" type=\"file\" multiple>\n    <i class=\"ui-icon ui-upload__icon\" data-icon=\"upload-simple\"></i>\n    <span class=\"ui-upload__title\">파일을 끌어다 놓거나 고르세요</span>\n    <span class=\"ui-upload__hint\">PNG, JPG, PDF · 파일당 최대 10MB</span>\n  </label>\n  <ul class=\"ui-upload__list\" aria-live=\"polite\"></ul>\n</div>\n```\n\n- 올린 행은 `ui-upload__item`: 이름(`__name`)·크기(`__size`)·지우기 단추·진행 막대(`ui-progress ui-progress--sm`). 오류 행은 `data-state=\"error\"`와 `ui-upload__error` 문장이다.\n- 끌고 있는 동안 `__drop`에 `data-dragging`이 붙는다.\n- 올린 파일이 없어 목록이 비어 있으면 목록 자리(간격 12px)도 없어진다.\n\n## 행동\n\n- `data-ui=\"upload\"`와 `data-max-size`(바이트). 끌어놓기·고르기가 행을 더하고, 크기를 넘으면 오류 행이 된다.\n- 실제 올리기는 소비자 몫이다. 행을 더한 뒤 `ui-upload:files` 이벤트로 `detail.files`(File 목록)·`rows`·`rejected`를 넘긴다. 지우면 `ui-upload:remove`가 간다.\n- 명령형: `Armatura.upload.progress(row, 0~1)`, `Armatura.upload.fail(row, 문장)`.\n- 키보드: 숨긴 input이 포커스를 받고 Enter·Space로 파일 창이 열린다.\n- **필수와 오류(2026-12-06).** 파일 칸에 `required`를 달거나 `.ui-upload`에 `data-required`를 달면, 올린 파일(오류 행 제외)이 없을 때 칸에 `setCustomValidity`를 건다(문장은 `data-error-missing`, 기본 「파일을 하나 이상 올려 주세요.」). 파일 칸은 고를 때마다 값을 비우므로 브라우저의 `required`는 떼고 이 검사로 바꾼다. `data-ui=\"field-validate\"` 폼이 제출 때 칸에 `aria-invalid`와 `ui-field__error` 문장을 잇고, 파일이 들어오면 스크립트가 떼어 낸다.\n- 칸에 `aria-invalid=\"true\"`가 붙으면 점선과 아이콘이 `danger`, 포커스 링이 `focus-ring-danger`가 된다. 서버 오류도 칸에 `aria-invalid`를 달아 같은 모양을 쓴다.\n- 점선 기본 색은 입력 칸과 같은 옅은 `control-border`다. 빈 목록은 감춰져 상자 아래 빈 띠가 생기지 않는다.\n\n## 움직임\n\n- 새 행은 `duration-fast`, `ease-smooth-out`으로 `distance-micro` 아래에서 `blur-small`과 함께 들어온다. 지울 때는 `duration-quick`으로 반대로 나간다.\n\n## 소비자가 주는 것\n\n- `accept`·`multiple`, 조건 글자, 최대 크기.\n- `ui-upload:files`에서 실제 올리기와 진행률 갱신, 실패 문장.\n\n## 해야 할 것\n\n- 조건(형식·크기)을 칸 안에 미리 적는다.\n- 오류는 무엇이 잘못됐고 어떻게 고치는지 쓴다.\n\n## 하지 말 것\n\n- 진행률을 모르는데 막대를 지어내지 않는다.\n- input을 `display: none`으로 숨기지 않는다. 키보드 포커스가 사라진다.\n",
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
   "readmeSource": "여러 개를 골라 칸 안 태그로 보이는 선택 상자. `Combobox`와 같은 목록 상자를 쓴다.\n\n## 언제 쓰나\n\n- 담당 팀·기술 스택처럼 후보가 많고 여러 개를 고를 때 쓴다.\n- 하나만 고르면 `Combobox`, 후보 밖의 말을 받으면 `TagInput`이다.\n- 후보가 대여섯 개뿐이면 `Checkbox` 묶음이 더 낫다.\n\n## 마크업\n\n```html\n<div class=\"ui-field\">\n  <label class=\"ui-field__label\" for=\"skills\">기술 스택</label>\n  <div class=\"ui-multi-select\" data-ui=\"multi-select\" data-name=\"skills\" data-max-visible=\"3\">\n    <div class=\"ui-multi-select__control\">\n      <div class=\"ui-multi-select__tags\">\n        <input class=\"ui-multi-select__input\" id=\"skills\" type=\"text\" placeholder=\"기술을 검색합니다\">\n      </div>\n    </div>\n    <select class=\"ui-multi-select__source\" hidden multiple>\n      <option value=\"ts\" selected>TypeScript</option>\n      <option value=\"py\">Python</option>\n    </select>\n  </div>\n</div>\n```\n\n- 옵션 원천과 옵션 속성(`data-icon`·`data-meta`·`optgroup`)은 `Combobox`와 같다.\n- 고른 것마다 `data-name`으로 이름 붙은 숨은 `input`이 하나씩 생긴다.\n\n## 행동\n\n- 목록은 열어 둔 채 계속 고른다. 고르면 입력 칸이 비고, 고른 옵션에는 체크가 붙는다(`aria-selected`, `aria-multiselectable`).\n- 칸을 벗어나면 앞 `data-max-visible`개(기본 3)만 보이고 나머지는 「+3」으로 줄어든다. 포커스가 들어오면 모두 펼쳐진다.\n- Backspace는 입력 칸이 비었을 때 마지막 태그를 지운다. 태그의 ✕와 「모두 지우기」 단추로도 지운다.\n- `data-max`: 상한에 닿으면 안 고른 항목이 꺼진다.\n- `ui-multi-select:change`(`detail.values·options`)가 선택이 바뀔 때마다 나간다.\n- 명령형: `Armatura.multiSelect.setOptions·setValue(el, 값 배열)·getValue·open·close·clear`.\n- 키보드와 포커스는 `Combobox`와 같다. 고르고 나서도 활성 항목은 그 자리에 남는다.\n\n## 움직임\n\n목록은 `Menu`와 같다(열림 `duration-fast`·`scale-medium`, 닫힘 `duration-quick`·`scale-tiny`).\n\n## 소비자가 주는 것\n\n- 이름표와 `id`, 옵션 목록, 폼 이름(`data-name`).\n- 오류는 입력 칸에 `aria-invalid=\"true\"`와 `ui-field__error` 문장. 꺼짐은 `disabled`, 읽기 전용은 `readonly`.\n\n## 해야 할 것\n\n- 태그 글자는 짧게 둔다. 길면 줄임표로 잘린다.\n- 상한이 있으면 도움말에 숫자를 적는다.\n\n## 하지 말 것\n\n- 선택 수가 한두 개로 정해져 있으면 쓰지 않는다.\n- 태그 안에 다른 동작 단추를 넣지 않는다. 태그에는 지우기 단추뿐이다.\n- 「+3」을 눌러서 펼치는 동작으로 만들지 않는다. 포커스가 들어오면 이미 펼쳐진다.\n\n## 좁은 폭·손가락 화면\n\n- 손가락 화면(`pointer: coarse`)에서 기본 칸은 44px(`control-md`), `--sm` 칸은 36px(`control-sm`)이다. 입력 글자는 16px 이상이라 iOS 가 포커스 때 화면을 확대하지 않는다(00-base.css).\n- 거르기 줄(`FilterBar`) 안에서는 칸 틀이 `control-sm` 높이와 13px(`body-sm`) 글자를 지킨다. 칸에서 나가 있을 때는 앞 몇 개만 보이고 나머지가 「+N」으로 줄어 한 줄이다.\n- 테두리는 `control-border`다. 보조 단추·칩·토글·+N과 같은 선이다. 옅은 회색이라 바탕과 3:1 이 되지 않는다. 칸 경계는 칸 바탕(`surface`)과 이름표가 함께 알린다(README 「색」 절). 마우스를 올렸을 때 진해지는 테두리(`border-hover`)는 마우스가 있는 화면에만 생긴다.\n- 칸에서 나가면 앞 몇 개만 보이고 나머지는 「+3」으로 줄어든다. 390px 화면에서도 칸이 한 줄 높이를 지킨다.\n- 고대비 모드(`forced-colors: active`)에서는 포커스 윤곽을 시스템 강조색(`Highlight`)으로 그린다.\n",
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
   "readmeSource": "숫자 입력 칸과 빼기·더하기 단추. 범위·간격·단위를 갖고 천 단위 쉼표로 보인다.\n\n## 언제 쓰나\n\n- 수량·금액·비율처럼 정확한 숫자를 넣을 때 쓴다.\n- 대략의 값을 끌어서 정하면 `Slider`다.\n- 계좌·전화번호처럼 계산하지 않는 숫자열은 `TextField`다.\n\n## 마크업\n\n```html\n<div class=\"ui-field\">\n  <label class=\"ui-field__label\" for=\"price\">결제 금액</label>\n  <div class=\"ui-number-input\" data-ui=\"number-input\" data-min=\"1000\" data-max=\"1000000\" data-step=\"1000\" data-unit=\"원\" data-name=\"price\">\n    <input class=\"ui-number-input__input\" id=\"price\" type=\"text\" value=\"25000\">\n  </div>\n  <div class=\"ui-field__help\">1,000원 단위로 바뀝니다.</div>\n</div>\n```\n\n- 빼기·더하기 단추와 단위 글자, 폼 값을 담는 숨은 `input`은 스크립트가 만든다. 보이는 칸은 쉼표가 붙어서 폼 이름은 숨은 칸이 갖는다.\n- 속성: `data-min`·`data-max`·`data-step`(기본 1)·`data-page-step`(기본 step×10)·`data-unit`·`data-decimals`·`data-format=\"plain\"`(쉼표 끔). 크기는 `ui-number-input--sm`·`--lg`.\n- 칸은 `role=\"spinbutton\"`, `inputmode=\"decimal\"`이다.\n- **폭은 내용 폭이다(2026-12-06).** 단추 둘 + 숫자 칸(`--_chars`, 기본 `8ch` = 「000,000」) + 단위 글자다. 넓은 칸에서도 늘지 않아 − 단추와 숫자 사이가 비지 않고, 좁은 칸(표 칸)에서도 이 폭 밑으로 줄지 않아 「650,000 원」이 잘리지 않는다(최소 폭도 같은 식이다). 기본 크기·단위 「원」이면 약 190px, `--sm`이면 약 164px이다.\n- 자릿수가 다르면 `--_chars`를 바꾼다: 수량(최대 99)은 `style=\"--_chars: 3ch\"`, 억 단위 금액은 `--_chars: 11ch`. 스크립트가 `data-max`의 자릿수(쉼표 포함)로 `--_chars`를 정해 줄 수 있다 — `el.style.setProperty(\"--_chars\", `${Armatura.format.number(max).length}ch`)`. 지금 `number-input.js`는 이 계산을 하지 않으므로 제품이나 다음 판에서 넣는다.\n- 놓인 칸을 다 채워야 하면 `ui-number-input--block`을 단다. 이때만 가운데 숫자 칸이 늘어난다.\n- 입력 칸 `ui-input--lg`(48px, `control-lg`)도 있어 `ui-btn--lg`와 높이가 맞는다.\n\n## 행동\n\n- ↑·↓는 한 간격, Shift+↑·↓는 열 간격, PageUp·PageDown은 `data-page-step`, Home·End는 최소·최대다. 단추는 누르고 있으면 반복한다.\n- 입력 중에는 원값(`25000`), 칸을 떠나면 쉼표(`25,000`)로 보인다. 숫자와 소수점·빼기만 받는다.\n- 오류 문장은 필드 묶음 `ui-field`의 맨 끝(도움말 아래)에 붙는다. 범위 밖 값에는 칸의 `setCustomValidity`도 걸려, `data-ui=\"field-validate\"` 폼이 제출을 막는다.\n- 단추와 키는 범위 안으로 맞춘다. 직접 친 범위 밖 값은 남겨 두고 오류를 보인다(「1,000원 이상 1,000,000원 이하로 입력해 주세요」, 문구는 `data-range-error`).\n- 칸이 비어 있을 때 처음 누르면 범위에 든 0이 들어간다.\n- `ui-number-input:change`(`detail.value·valid`). 명령형: `Armatura.numberInput.getValue·setValue·refresh`.\n\n## 움직임\n\n단추 바탕은 `duration-quick`으로 바뀐다. 따로 움직이는 것은 없다.\n\n## 소비자가 주는 것\n\n- 이름표와 `id`, 범위·간격·단위, 폼 이름.\n- 꺼짐·읽기 전용은 칸의 `disabled`·`readonly`(바꾼 뒤에는 `refresh`). 서버 검증 오류는 `aria-invalid`와 오류 문장으로 건다.\n\n## 해야 할 것\n\n- 단위는 `data-unit`으로 붙이고 라벨에 반복하지 않는다.\n- 범위는 도움말에도 적는다.\n\n## 하지 말 것\n\n- 단위를 입력 글자 안에 섞어 쓰지 않는다. 값은 숫자뿐이다.\n- 자릿수가 긴 식별 번호에 쓰지 않는다.\n- `type=\"number\"`로 바꾸지 않는다. 쉼표 표시와 한글 입력기 처리가 깨진다.\n\n## 좁은 폭·손가락 화면\n\n- 손가락 화면(`pointer: coarse`)에서 기본 칸은 44px(`control-md`), `--sm` 칸은 36px(`control-sm`)이다. 입력 글자는 16px 이상이라 iOS 가 포커스 때 화면을 확대하지 않는다(00-base.css). 빼기·더하기 단추 폭은 칸 높이를 따라 손가락 화면에서 42px 이 된다.\n- 테두리는 `control-border`다. 옅은 회색이라 바탕과 3:1 이 되지 않는다. 칸 경계는 칸 바탕(`surface`)과 이름표가 함께 알린다(README 「색」 절). 마우스를 올렸을 때 진해지는 테두리(`border-hover`)는 마우스가 있는 화면에만 생긴다.\n- 빼기·더하기 단추의 hover 바탕은 마우스가 있는 화면에만 생긴다.\n- 고대비 모드(`forced-colors: active`)에서는 포커스 윤곽을 시스템 강조색(`Highlight`)으로 그린다.\n",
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
   "readmeSource": "인증번호 칸. 4·6자리를 한 칸씩 받고, 다 채우면 알린다.\n\n## 언제 쓰나\n\n- 문자·이메일로 받은 일회용 번호를 받을 때 쓴다.\n- 길이가 정해지지 않은 코드나 영문이 섞인 코드는 `TextField`다.\n\n## 마크업\n\n```html\n<div class=\"ui-field\">\n  <span class=\"ui-field__label\" id=\"code-l\">인증번호 6자리</span>\n  <div class=\"ui-otp-input\" data-ui=\"otp-input\" data-length=\"6\" data-name=\"code\" data-timer=\"180\" role=\"group\" aria-labelledby=\"code-l\">\n    <div class=\"ui-otp-input__resend\">\n      <span>남은 시간 <span class=\"ui-type-numeric\" data-otp-timer>03:00</span></span>\n      <button type=\"button\" class=\"ui-btn ui-btn--ghost ui-btn--sm\" data-otp-resend disabled>다시 보내기</button>\n    </div>\n  </div>\n</div>\n```\n\n- 칸은 스크립트가 만든다. 첫 칸이 `autocomplete=\"one-time-code\"`라 문자 자동 채움을 받는다. 칸 이름은 「인증번호 6자리 중 3번째」로 붙는다.\n- 다시 보내기 줄은 없어도 된다. `data-timer`(초)가 있으면 시작하고, 0이 되면 단추가 켜진다.\n- 속성: `data-length`(4·6)·`data-name`(폼 값)·`data-value`(처음 값)·`data-invalid=\"문장\"`(처음부터 오류)·`data-disabled`·`data-readonly`.\n\n## 행동\n\n- 숫자만 받는다. 한 자리를 치면 다음 칸으로 옮긴다. 붙여넣거나 자동 채움이 한꺼번에 들어오면 칸마다 나눠 담는다.\n- Backspace는 값이 있는 칸을 비우고, 빈 칸이면 앞 칸으로 가서 지운다. ←·→·Home·End로 옮긴다.\n- 다 채우면 `ui-otp:complete`(`detail.value`)가 나간다. 바뀔 때마다 `ui-otp:change`.\n- 틀리면 `Armatura.otpInput.setError(el, 문장)`: 칸이 `danger` 테두리가 되고 좌우로 흔들리며(`ui-shake`) 오류 문장이 뜬다. 다시 치면 오류가 걷힌다.\n- 다시 보내기: `ui-otp:resend`를 받아 소비자가 발송하고 `startTimer(el, 초)`를 부른다. 만료 때 `ui-otp:expire`.\n- 명령형: `getValue·setError·clearError·reset·focus·startTimer·refresh`.\n- 칸에 포커스가 오면 값을 고르지만 선택 강조는 그리지 않는다(`::selection` 투명). 오류 칸의 포커스 링은 `focus-ring-danger`라 오류 테두리와 같은 색이고, 테두리 위에 겹쳐 그려 칸이 두 겹 선으로 보이지 않는다(2026-12-06).\n\n## 움직임\n\n오류 흔들림은 `distance-base`·`distance-small`, `duration-micro` 토막으로 `ui-shake`를 다시 쓴다. 그 밖의 움직임은 없다.\n\n## 소비자가 주는 것\n\n- 라벨 글자와 `aria-labelledby`, 자릿수, 폼 이름.\n- 번호 확인과 발송, 오류 문장(남은 시도 횟수 같은 것), 타이머 시간.\n\n## 해야 할 것\n\n- 오류 문장은 무엇이 틀렸고 어떻게 하면 되는지 쓴다.\n- 만료 뒤에는 다시 보내기만 켜 둔다.\n\n## 하지 말 것\n\n- 칸을 영문·기호 입력에 쓰지 않는다.\n- 붙여넣기를 막지 않는다. 비밀번호 관리자와 문자 자동 채움이 쓴다.\n- 틀렸을 때 말없이 칸만 비우지 않는다. 이유를 문장으로 쓴다.\n\n## 좁은 폭·손가락 화면\n\n- 480px 이하(390px 포함)에서 칸 폭은 `control-md`, 높이는 `control-lg`, 칸 사이는 `space-4`로 줄어든다. 여섯 칸이 손가락 화면(44px)에서도 288px 안에 들어간다.\n- 칸 테두리는 입력 칸과 같은 옅은 `control-border`다. hover 때 진해지는 테두리는 마우스가 있는 화면에만 생긴다.\n- 고대비 모드(`forced-colors: active`)에서는 포커스 윤곽을 시스템 강조색(`Highlight`)으로 그린다.\n",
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
   "readmeSource": "여럿 중 하나를 고르는 동그라미 묶음. 같은 `name`으로 묶인 것 중 하나만 켜진다.\n\n## 언제 쓰나\n\n- 선택지가 둘에서 넷쯤이고 한 가지만 고르며, 선택지를 한눈에 비교해야 할 때 쓴다.\n- 선택지가 많으면 `Select`를 쓴다.\n- 독립된 여러 항목을 켜는 일은 `Checkbox`다.\n\n## 마크업\n\n```html\n<fieldset class=\"ui-choice-group\">\n  <legend>결제 주기</legend>\n  <label class=\"ui-radio\">\n    <input type=\"radio\" name=\"cycle\" checked>\n    <span class=\"ui-radio__dot\"></span>\n    <span>월간</span>\n  </label>\n  <label class=\"ui-radio\">\n    <input type=\"radio\" name=\"cycle\">\n    <span class=\"ui-radio__dot\"></span>\n    <span>연간</span>\n  </label>\n</fieldset>\n```\n\n- 설명이 붙으면 글자를 `ui-check__text`로 감싸고 `ui-check__desc`를 둔다.\n- 간격은 `ui-choice-group`의 `gap`이 준다.\n\n## 소비자가 주는 것\n\n- 묶음의 이름(`legend`)과 항목 글자.\n- 같은 묶음 항목에 같은 `name`, 항목마다 다른 `value`.\n- 처음 고른 항목의 `checked`. 항상 하나는 켜 둔다.\n- 못 고르는 항목은 `disabled`다.\n\n## 해야 할 것\n\n- 묶음마다 `fieldset`과 `legend`를 둔다.\n- 기본값이 있으면 미리 켜 둔다. 켜진 것을 끄는 방법은 없기 때문이다.\n- 꺼진 항목에는 왜 못 고르는지 글자로 적는다(「분기 (준비 중)」).\n\n## 하지 말 것\n\n- 항목 하나만 두지 않는다. 하나를 켜고 끄려면 `Checkbox`나 `Switch`다.\n- 고르면 바로 화면이 바뀌는 용도로 쓰지 않는다.\n- 꺼짐을 `opacity`로 흐리지 않는다.\n- 선택된 항목을 색 하나로만 알리지 않는다. 안쪽 점이 함께 나타난다.\n\n## 좁은 폭·손가락 화면\n\n- 점은 18px 이지만 누름 범위는 `label` 전체다. 390px 화면에서 선택지는 세로로 쌓는다(`ui-choice-group`).\n- 고른 원은 잉크 짝이다: 바탕 `check-fill`, 가운데 점 `check-mark`. consumer 프리셋에서도 체리가 아니다. hover는 `check-fill` 86% 섞음이다.\n- 테두리는 `check-border`(바탕과 3:1 이상)다. hover 때 진해지는 테두리는 마우스가 있는 화면에만 생긴다.\n- 고대비 모드(`forced-colors: active`)에서 테두리는 `CanvasText`, 고른 점은 `Highlight` 면에 `HighlightText` 가운데 점이다.\n",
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
   "readmeSource": "정해진 목록에서 하나를 고르는 칸. 기본 `select`를 쓰고, 스크립트가 그 위에 Armatura 목록 팝업(Menu와 같은 면)을 얹는다. 휴대폰에서는 같은 목록을 바닥 시트로 연다.\n\n## 언제 쓰나\n\n- 선택지가 대략 다섯 개 이상이고 한 가지만 고를 때 쓴다.\n- 선택지가 둘에서 넷이고 한눈에 비교해야 하면 `Radio`가 낫다.\n- 고를 것이 열 개를 넘어 찾아야 하면 `Combobox`, 여럿을 고르면 `MultiSelect`다.\n- 동작 목록(「더보기」·「복제」·「지우기」)은 `Menu`다. Select 는 폼 값을 고른다.\n\n## 마크업\n\n```html\n<div class=\"ui-field\">\n  <label class=\"ui-field__label\" for=\"role\">역할</label>\n  <div class=\"ui-select-wrap\">\n    <select class=\"ui-select\" id=\"role\">\n      <option>관리자</option>\n      <option selected>편집자</option>\n    </select>\n    <i class=\"ui-icon\" data-icon=\"caret-down\"></i>\n  </div>\n</div>\n```\n\n- `data-ui`를 달지 않는다. 스크립트(`select.js`)가 `select.ui-select`마다 한 번 붙는다. 스크립트가 나중에 그린 마크업 안의 칸에도 붙는다.\n- 화살표 아이콘은 `ui-select-wrap` 안에서 `select` 뒤에 둔다. 감싸개가 없으면 스크립트가 블록 감싸개(`div.ui-select-wrap`)와 화살표를 만든다. 그래서 글 줄 안에 둔 `select`도 제 줄을 차지한다.\n- 이름·도움말·오류는 `TextField`와 같은 `ui-field` 틀이다.\n- 작은 칸은 `ui-select--sm`, 큰 칸은 `ui-select--lg`다. 트리거가 같은 클래스를 받는다.\n- 묶음은 `optgroup`, 꺼진 항목은 `option disabled`, 목록에서 뺄 항목은 `option hidden`이다.\n- 여럿 고르기(`multiple`)와 펼친 목록(`size` 2 이상)에는 붙지 않는다. 그 칸은 기본 `select`로 남는다.\n\n## 스크립트가 만드는 것\n\n| 요소 | 하는 일 |\n| --- | --- |\n| 트리거 `button.ui-select.ui-select__trigger` | `role=\"combobox\"`, `aria-haspopup=\"listbox\"`, `aria-expanded`, `aria-controls`. 이름은 원본의 `label`(없으면 원본의 `aria-label`)을 잇는다. `disabled`·`aria-invalid`·`aria-describedby`·`required`(→`aria-required`)를 원본에서 따라 쓴다 |\n| 목록 `div.ui-menu.ui-select__list[role=\"listbox\"]` | 최상위 층(popover)에 뜨고 트리거 아래에 붙는다. 아래에 자리가 없으면 위로 뒤집힌다. 폭은 트리거보다 좁지 않다 |\n| 항목 `div.ui-menu__item.ui-select__option[role=\"option\"]` | Menu 항목과 같은 높이·글자·모서리. 고른 항목은 `aria-selected=\"true\"`와 왼쪽 체크 표시, 꺼진 항목은 `aria-disabled=\"true\"` |\n| 휴대폰 시트 `dialog.ui-bottom-sheet.ui-select__sheet` | 600px 미만 손가락 화면(`pointer: coarse`)에서만 만든다. 제목은 칸 이름표, 본문은 같은 항목 목록(`ui-select__sheet-list`, 항목 48px). 시트 높이는 항목 수에 맞추고(`data-fit`), 화면 절반보다 길면 절반에서 멈춘다. 바닥 시트·시트 모양 대화상자(`ui-overlay--sheet`)·서랍·휴대폰 메뉴 안의 칸은 시트를 겹쳐 쌓지 않고 팝업으로 연다. 시트 `id`에는 번호가 붙어, 같은 `id`의 칸을 다시 그려도 겹치지 않는다. 원본 `select`가 문서에서 빠지면 시트와 감시도 함께 정리된다 |\n\n원본 `select`는 값·폼 제출·`required` 검사·`disabled`·`change` 이벤트의 원천으로 남는다. 트리거 아래에 투명하게 겹쳐 있고, 탭 순서와 낭독에서는 빠진다(`tabindex=\"-1\"`, `aria-hidden=\"true\"`). 이름표를 누르거나 폼 검사가 원본에 포커스를 주면 스크립트가 트리거로 넘긴다. 스크립트가 없으면 원본이 그대로 OS 목록을 연다.\n\n## 행동\n\n- 트리거를 누르면 목록이 열리고, 다시 누르거나 바깥을 누르면 닫힌다. 항목을 누르면 고르고 닫힌다. 포커스는 트리거에 남는다.\n- 닫힌 트리거에서 ↓·↑·Enter·Space를 누르면 열린다. 열면 고른 항목이 활성이다. Home·End는 열면서 첫·끝 항목으로 간다.\n- 열린 목록에서 ↑↓는 한 칸, PageUp·PageDown은 열 칸, Home·End는 처음·끝으로 간다. Enter·Space로 고르고 닫는다. Esc는 고르지 않고 닫는다(대화상자 안이면 대화상자는 닫히지 않는다). Tab은 목록을 닫고 다음 칸으로 간다.\n- 글자를 치면 그 글자로 시작하는 항목으로 간다. 이어 치면 이어진 글자로 찾고, 같은 글자를 거듭 치면 그 글자로 시작하는 다음 항목으로 간다. 한글은 첫소리로도 맞춘다(「ㅂ」→「보통」). 닫힌 트리거에서 치면 열면서 찾는다.\n- 활성 항목은 포커스가 아니라 `aria-activedescendant`로 가리킨다. 시트에서는 목록 자신이 포커스를 받는다.\n- 고르면 스크립트가 원본의 값을 바꾸고, 원본에서 `input`, `change`가 차례로 올라온다. 같은 항목을 다시 고르면 이벤트가 나지 않는다.\n- 원본을 스크립트로 바꿔도 트리거가 따라온다: `select.value = …`, `selectedIndex`, `option` 더하기·지우기, `option`의 `selected`·`label`·`hidden`·`disabled` 속성, 원본의 `disabled`·`aria-invalid` 속성, 폼 `reset`. 속성이 아니라 속성값(`option.selected = true`)을 바꾸고 `change`를 올리지 않았다면 `Armatura.select.sync(select)`를 부른다.\n- 원본의 `aria-invalid`는 한 박자 늦게(다음 마이크로태스크) 트리거에 옮겨진다. 같은 묶음에 틀린 칸이 남았는지 셀 때는 원본 칸만 센다(`[aria-invalid=\"true\"]:not(.ui-select__trigger)`). `field-validate`가 그렇게 센다.\n- 열린 트리거는 테두리 색을 바꾸지 않는다. 열린 것은 목록과 `aria-expanded`가 알린다. 틀린 칸은 열어도 빨간 테두리가 남는다.\n- 꺼진 항목은 바탕 없이 옅은 글자(`text-disabled`)로만 보인다. 키보드·마우스가 가리키는 항목만 `surface-hover` 바탕이다. 손가락으로 연 시트는 가리키는 항목도 칠하지 않는다.\n- 값이 빈 첫 항목(「선택해 주세요」)이 골라져 있으면 트리거 글자가 자리 글자처럼 옅다(`text-3`).\n- 명령형: `Armatura.select.open(select, { focus, sheet })`, `close(select)`, `sync(select)`. `focus: false`면 포커스를 옮기지 않고, `sheet: false`면 휴대폰에서도 팝업으로 연다.\n\n## 소비자가 주는 것\n\n- 보이는 label과 `for`·`id` 연결. 이름표를 보일 자리가 없는 칸(표 도구 줄의 정렬 등)은 원본에 `aria-label`을 단다.\n- `option` 목록. 아직 고르지 않았다면 첫 `option`에 값이 빈 「선택해 주세요」를 둔다.\n- 오류는 원본에 `aria-invalid=\"true\"`, 도움말·오류의 `id`는 원본의 `aria-describedby`로 잇는다. 트리거가 따라 쓴다.\n- 꺼짐은 원본의 `disabled`다.\n- 값이 바뀐 뒤 할 일은 원본의 `change`로 받는다. 원본의 `click`·`focus`·`mousedown`은 더 오지 않는다.\n\n## 해야 할 것\n\n- 선택지 글자는 사용자가 아는 이름으로 쓴다.\n- 필수인데 고르지 않았다면 오류 문장으로 고르라고 말한다(「공개 범위를 골라 주세요.」).\n- 꺼진 이유를 도움말로 적는다.\n\n## 하지 말 것\n\n- label 없이 쓰지 않는다.\n- 동작을 일으키는 용도로 쓰지 않는다. 고르자마자 화면이 바뀌면 사용자가 놀란다. 그런 일은 `Button`·`Menu`·`Tabs`가 맡는다.\n- 트리거(`ui-select__trigger`)를 마크업에 직접 쓰지 않는다. 스크립트가 만든다.\n- 꺼진 칸을 `opacity`로 흐리지 않는다.\n\n## 움직임\n\n목록은 Menu와 같다. 열림은 `duration-fast`·`scale-medium`에서, 닫힘은 `duration-quick`·`scale-tiny`로 간다. 휴대폰 시트는 BottomSheet 움직임을 따른다.\n\n## 좁은 폭·손가락 화면\n\n- 600px 미만 손가락 화면에서는 목록을 바닥 시트(BottomSheet)로 연다. 절반 높이로 열리고 끌어 올리면 전체가 된다. 항목은 48px(`control-lg`)이고 본문 글자 크기다. 고르면 시트가 닫히고 포커스가 트리거로 돌아온다. 이미 바닥 시트 안에 있는 칸(FilterBar 「필터」 시트 등)은 시트를 겹쳐 쌓지 않고 팝업으로 연다.\n- 손가락 화면(`pointer: coarse`)에서 기본 칸은 44px(`control-md`)이다. `--sm` 칸은 손가락 화면과 600px 미만 화면에서 44px다(넓은 화면 32px). 거르기 줄·DataTable 도구 줄 안의 칸도 같다. 칸 글자는 16px 이상이라 iOS 가 포커스 때 화면을 확대하지 않는다(00-base.css).\n- 테두리는 `control-border`다. 보조 단추·칩·토글·+N과 같은 옅은 회색이라 바탕과 3:1 이 되지 않는다. 칸 경계는 칸 바탕(`surface`)과 이름표가 함께 알린다(README 「색」 절). 마우스를 올리면 `border-hover`(3:1 이상)로 진해지고, 목록이 열린 동안에도 같은 선이다.\n- 고대비 모드(`forced-colors: active`)에서는 포커스 윤곽을 시스템 강조색(`Highlight`)으로, 고른 항목을 `SelectedItem` 윤곽으로 그린다.\n",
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
   "readmeSource": "카드 전체를 눌러 고르는 선택지. 요금제·배송 방법처럼 설명이 붙는 선택에 쓴다.\n\n## 언제 쓰나\n\n- 선택지마다 제목·가격·설명이 있어 `Radio` 한 줄로는 모자랄 때.\n- 하나만 고르면 라디오 카드, 여럿이면 체크 카드(`ui-selectable-card--check`)다.\n- 누르면 다른 곳으로 가는 카드는 `Card`의 눌리는 카드다. 이쪽은 값을 고르는 폼 요소다.\n- 선택지가 글자 한두 개면 `Radio`·`SegmentedControl`로 충분하다.\n\n## 마크업\n\n```html\n<fieldset class=\"ui-selectable-card-group\">\n  <legend>요금제</legend>\n  <label class=\"ui-selectable-card\">\n    <input class=\"ui-selectable-card__input\" type=\"radio\" name=\"plan\" value=\"team\" checked>\n    <span class=\"ui-selectable-card__body\">\n      <span class=\"ui-selectable-card__head\">팀 <span class=\"ui-badge ui-badge--accent\">추천</span></span>\n      <span class=\"ui-selectable-card__price\">9,000원<small> / 월</small></span>\n      <span class=\"ui-selectable-card__desc\">여럿이 함께 일하는 팀을 위한 요금제입니다.</span>\n    </span>\n    <span class=\"ui-selectable-card__mark\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"20 6 9 17 4 12\"/></svg></span>\n  </label>\n</fieldset>\n```\n\n- 실제 `input`이 카드 안에 있고 카드가 `label`이라 어디를 눌러도 고른다. 이름·값·`checked`·`disabled`는 `input`이 가진다.\n- 고른 카드는 `check-fill` 테두리(1px 선 + 1px 그림자), `surface` 바탕 그대로, 오른쪽 위 표시는 `check-fill` 바탕에 `check-mark` 체크다. consumer 프리셋에서도 체리가 아니라 잉크다. 체크 선은 `Checkbox`처럼 그려지는 인라인 svg다.\n- 가격(`__price`)은 제목과 같은 `title` 크기에 `tabular-nums`다. 카드 안에서 가격이 이름보다 먼저 읽히지 않게 한다. 단위·주기는 `small`로 붙인다.\n- 마우스가 있는 기기에서만 올렸을 때 테두리가 진해진다(`(hover: hover)`). 손가락 화면에서는 누른 뒤 hover 모양이 남지 않는다.\n- 추천은 제목 옆 `Badge`다. 꺼진 카드는 `disabled`다.\n- 묶음(`ui-selectable-card-group`)은 폭 200px 이상으로 칸을 나눠 채운다.\n\n## 행동\n\n- 스크립트는 없다. 방향키 이동(라디오)과 Space(체크)는 브라우저가 한다.\n- 값은 폼 제출이나 `change` 이벤트로 읽는다.\n\n## 움직임\n\n- 바탕·테두리 전환은 `duration-quick`이다. 체크 선은 고를 때 `duration-medium`으로 그려지고, 풀 때 `duration-quick`으로 지워진다.\n\n## 소비자가 주는 것\n\n- `fieldset`·`legend`로 묶음의 이름.\n- 카드 내용(제목·가격·설명)과 추천 여부.\n- 선택이 바뀌었을 때 화면이 할 일(합계 갱신 등).\n\n## 해야 할 것\n\n- 꺼진 카드는 왜 꺼졌는지 설명 한 줄을 카드 안에 쓴다.\n- 카드 높이는 내용에 맞추되 한 줄의 카드는 같은 구조로 쓴다.\n\n## 하지 말 것\n\n- 카드 안에 링크나 단추를 넣지 않는다. 라벨 안에서 누름이 겹친다.\n- 선택 표시를 색으로만 알리지 않는다. 체크와 테두리가 함께 간다.\n\n## 좁은 폭\n\n- 묶음은 칸 폭 200px 이상으로 자동 열이라 390px에서는 한 줄에 하나다. 가격이 `title` 크기라 「9,000원 / 월」이 한 줄에 들어간다.\n",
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
   "readmeSource": "범위 입력. 네이티브 `input type=\"range\"`를 꾸민 것으로, 끌어서 숫자 값을 고른다.\n\n## 언제 쓰나\n\n- 볼륨·가격 범위처럼 연속된 값에서 대략 맞는 위치를 고를 때 쓴다.\n- 정확한 숫자가 필요하면 `TextField`를 쓴다.\n\n## 마크업\n\n```html\n<div class=\"ui-slider\" data-ui=\"slider\" data-unit=\"원\" data-format=\"comma\">\n  <div class=\"ui-slider__head\">\n    <label class=\"ui-slider__label\" for=\"price\">최대 가격</label>\n    <output class=\"ui-slider__value\" for=\"price\">20,000원</output>\n  </div>\n  <input class=\"ui-slider__input\" id=\"price\" type=\"range\" min=\"1000\" max=\"50000\" step=\"1000\" value=\"20000\">\n  <div class=\"ui-slider__scale\"><span>1,000원</span><span>50,000원</span></div>\n</div>\n```\n\n## 행동\n\n- `data-ui=\"slider\"`는 `.ui-slider`에 단다. 끄는 동안 채운 부분(`--_p`, 0~1)과 `output` 글자를 갱신한다.\n- `data-unit`은 값 뒤에 붙일 단위, `data-format=\"comma\"`는 천 단위 쉼표다.\n- 명령형: `Armatura.slider.set(el, value)`.\n- 키보드는 네이티브 그대로다. 화살표 키·Home·End·PageUp·PageDown이 먹는다.\n- 채운 트랙은 `check-fill`(선택 표시와 같은 잉크), 빈 트랙은 `control-track`, 손잡이는 `control-knob`(흰색) + `check-border` 윤곽이다. 현재값(`ui-slider__value`)은 아래 최소·최대와 같은 본문 글꼴 + `tabular-nums`다(2026-12-06).\n\n## 움직임\n\n- 누르는 동안 손잡이가 `scale(1.1)`로 커지고 테두리가 `check-fill`이 된다. `duration-quick`, `ease-smooth-out`.\n\n## 소비자가 주는 것\n\n- `min`·`max`·`step`·`value`와 보이는 `label`(`for`로 잇는다).\n- 단위와 형식, 최소·최대 눈금 글자.\n- 꺼짐은 `disabled`.\n\n## 해야 할 것\n\n- 현재 값을 `output`으로 늘 보인다.\n- 눈금 글자는 최소·최대를 같은 단위로 쓴다.\n- 포커스 링(손잡이 바깥 2px)을 그대로 둔다.\n\n## 하지 말 것\n\n- 값 하나를 정확히 입력해야 하는 곳에 슬라이더만 두지 않는다.\n- 트랙이나 손잡이를 `div`로 새로 그리지 않는다. 키보드와 낭독기 지원이 사라진다.\n\n## 좁은 폭·손가락 화면\n\n- 손잡이는 18px, 입력 높이도 18px 이라 손가락으로 잡기에는 작다. 390px 화면에서는 값 칸(NumberInput)을 함께 두어 정확한 값을 넣을 수 있게 한다.\n- 손잡이 테두리는 `check-border`(바탕과 3:1 이상)다. 움직임 줄이기 설정에서는 누를 때 손잡이가 커지지 않는다.\n- 고대비 모드(`forced-colors: active`)에서는 포커스 윤곽을 시스템 강조색(`Highlight`)으로 그린다.\n",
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
   "readmeSource": "바로 적용되는 켜기·끄기. 누르는 즉시 결과가 반영되는 설정에 쓴다.\n\n## 언제 쓰나\n\n- 알림 받기, 다크 모드처럼 누르면 곧바로 적용되는 설정에 쓴다.\n- 저장 단추를 눌러야 반영되는 폼 항목은 `Checkbox`를 쓴다.\n- 여러 선택지 중 고르기는 `Radio`다.\n\n## 마크업\n\n```html\n<label class=\"ui-switch\">\n  <input type=\"checkbox\" role=\"switch\" checked>\n  <span class=\"ui-switch__track\"></span>\n  <span>새 댓글 알림 받기</span>\n</label>\n```\n\n- 상태는 `checked` 속성이 정한다. 클래스를 바꾸지 않는다.\n- 꺼진 상태는 `disabled`다. 손잡이와 선이 `border-strong` 쪽으로 바뀐다.\n\n## 행동\n\n- 스크립트는 없다. 체크박스 입력이 상태를 갖고 CSS가 모양을 따라간다.\n- 꺼진 바탕은 `control-track`, 윤곽은 `check-border`(바탕 대비 3:1)다. 켜진 트랙은 `check-fill`, 켜진 손잡이는 `check-mark`다(잉크 짝). consumer 프리셋에서도 체리가 되지 않는다. 마우스를 올리면 켜진 트랙이 `check-fill` 86% 섞음이 된다.\n\n## 움직임\n\n- 손잡이 이동: `duration-medium`, `ease-bounce`.\n- 바탕·테두리·손잡이 색: `duration-quick`, `ease-smooth-out`.\n\n## 소비자가 주는 것\n\n- 설정 이름 글자. 켜면 무슨 일이 일어나는지 알 수 있게 쓴다.\n- `checked` 상태와 바꿀 때의 처리. 서버 저장이 실패하면 상태를 되돌리고 오류를 알린다.\n- 못 바꾸는 이유가 있으면 옆에 도움말로 적는다.\n\n## 해야 할 것\n\n- 글자 어디를 눌러도 바뀌게 `label`로 감싼다.\n- `role=\"switch\"`를 단다. 화면 낭독기가 켜짐·꺼짐으로 읽는다.\n- 글자는 상태가 아니라 설정 이름이다(「알림 받기」). 켜짐·꺼짐은 트랙과 손잡이 위치가 말한다.\n- 즉시 적용됨을 사용자가 알 수 있게 필요하면 `Toast`로 결과를 알린다.\n\n## 하지 말 것\n\n- 저장해야 반영되는 항목에 쓰지 않는다. 사용자는 이미 바뀐 줄 안다.\n- 글자를 「켜기」「끄기」로 뒤집지 않는다. 지금 상태인지 누르면 될 상태인지 헷갈린다.\n- 꺼짐을 `opacity`로 흐리지 않는다.\n- 트랙 색만으로 상태를 말하지 않는다. 손잡이 위치가 함께 다르다.\n\n## 좁은 폭·손가락 화면\n\n- 트랙은 40×24px 이지만 누름 범위는 `label` 전체다. 390px 화면의 설정 목록에서는 줄 전체를 라벨로 감싼다.\n- 트랙 테두리는 `check-border`(바탕과 3:1 이상)다. 움직임 줄이기 설정에서는 손잡이가 미끄러지지 않고 바로 옮겨 간다.\n- 고대비 모드(`forced-colors: active`)에서 트랙 테두리는 `CanvasText`, 켜진 트랙은 `Highlight` 면이다. 손잡이는 꺼짐에서 `CanvasText`, 켜짐에서 `HighlightText`다.\n",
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
   "readmeSource": "자유 입력 태그(Tokenizer). Enter·쉼표로 태그를 만들고, 형식이 틀린 태그는 붉게 표시한다.\n\n## 언제 쓰나\n\n- 초대할 이메일, 키워드처럼 후보 밖의 말을 여러 개 받을 때 쓴다.\n- 정해진 후보에서만 고르면 `MultiSelect`다.\n- 제안 목록을 붙일 수 있다. 제안은 참고일 뿐이고 직접 친 말도 태그가 된다.\n\n## 마크업\n\n```html\n<div class=\"ui-field\">\n  <label class=\"ui-field__label\" for=\"invitees\">초대할 사람</label>\n  <div class=\"ui-tag-input\" data-ui=\"tag-input\" data-name=\"invitees\" data-max=\"5\" data-validate=\"email\">\n    <div class=\"ui-tag-input__control\">\n      <input class=\"ui-tag-input__input\" id=\"invitees\" type=\"text\" placeholder=\"이메일을 입력하고 Enter\">\n    </div>\n    <select class=\"ui-tag-input__source\" hidden><option>제안 하나</option></select>\n  </div>\n</div>\n```\n\n- 제안 목록(`ui-tag-input__source`)은 없어도 된다. 있으면 `Combobox`와 같은 목록 상자가 뜬다.\n- 시작 태그는 `data-initial=\"a,b\"`. 유효한 태그마다 `data-name`의 숨은 `input`이 생기고, 틀린 태그는 폼에 담기지 않는다.\n\n## 행동\n\n- Enter·쉼표로 만든다. 한글 조합 중에는 만들지 않는다. 칸을 떠날 때 남은 글자도 태그가 된다.\n- 쉼표·줄바꿈·세미콜론이 든 글을 붙이면 나뉘어 한꺼번에 태그가 된다.\n- 중복과 `data-max` 초과는 막고 칸을 흔든다. 이유는 오류 줄에 쓰고, 다음 입력에서 사라진다.\n- 검증: `data-validate=\"email\"` 또는 `data-pattern=\"정규식\"`, 문구는 `data-invalid-text`. 코드에서는 `Armatura.tagInput.setValidator(el, text => 오류문장 또는 \"\")`. 실패한 태그는 `danger` 테두리로 남고 오류 줄에 이유가 나온다.\n- `ui-tag-input:change`(`detail.values`·`invalid`). 명령형: `getValue·setValue·add·clear·setSuggestions`.\n- Backspace는 입력 칸이 비었을 때 마지막 태그를 지운다. 제안 목록의 키보드는 `Combobox`와 같다.\n\n## 움직임\n\n흔들림은 `ui-shake`(`distance-base`→`distance-small`, `duration-micro` 토막)다. 제안 목록은 `Menu`와 같다.\n\n## 소비자가 주는 것\n\n- 이름표와 `id`, 폼 이름, 상한, 검증 규칙과 오류 문장.\n- 형식이 틀린 태그가 있을 때 저장을 막을지는 소비자가 정한다(`detail.invalid`).\n\n## 해야 할 것\n\n- 오류 문장에 무엇이 틀렸고 어떻게 고치는지 쓴다(「name@example.com 처럼 입력해 주세요」).\n- 상한이 있으면 도움말에 적는다.\n\n## 하지 말 것\n\n- 틀린 태그를 말없이 지우지 않는다. 사람이 보고 고치게 남긴다.\n- 정해진 후보만 받는 곳에 쓰지 않는다. `MultiSelect`를 쓴다.\n- 쉼표가 들어가는 값(주소 등)을 받는 칸에 쓰지 않는다.\n\n## 좁은 폭·손가락 화면\n\n- 손가락 화면(`pointer: coarse`)에서 기본 칸은 44px(`control-md`), `--sm` 칸은 36px(`control-sm`)이다. 입력 글자는 16px 이상이라 iOS 가 포커스 때 화면을 확대하지 않는다(00-base.css).\n- 테두리는 `control-border`다. 옅은 회색이라 바탕과 3:1 이 되지 않는다. 칸 경계는 칸 바탕(`surface`)과 이름표가 함께 알린다(README 「색」 절). 마우스를 올렸을 때 진해지는 테두리(`border-hover`)는 마우스가 있는 화면에만 생긴다.\n- 태그가 많으면 칸이 여러 줄로 늘어난다. 390px 화면에서도 입력 자리는 96px 이상 남는다.\n- 고대비 모드(`forced-colors: active`)에서는 포커스 윤곽을 시스템 강조색(`Highlight`)으로 그린다.\n",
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
   "readmeSource": "한 줄·여러 줄 글자 입력 칸. 이름(label)·도움말·오류·글자 수가 한 틀(`ui-field`)로 묶인다.\n\n## 언제 쓰나\n\n- 이름·이메일·메모처럼 사용자가 직접 글자를 적을 때 쓴다.\n- 정해진 목록에서 고르면 `Select`, 켜고 끄기면 `Switch`나 `Checkbox`를 쓴다.\n- 여러 줄은 `textarea`에 같은 `ui-input`을 단다.\n\n## 마크업\n\n```html\n<div class=\"ui-field\">\n  <label class=\"ui-field__label\" for=\"email\">이메일</label>\n  <input class=\"ui-input\" id=\"email\" type=\"email\"\n         aria-invalid=\"true\" aria-describedby=\"email-err\">\n  <div class=\"ui-field__error\" id=\"email-err\">\n    <i class=\"ui-icon\" data-icon=\"warning-circle\"></i>\n    <span>올바른 이메일 주소를 입력해 주세요.</span>\n  </div>\n</div>\n```\n\n- 도움말은 `ui-field__help`, 오류는 `ui-field__error`(아이콘 + 문장), 글자 수는 `ui-field__count`다.\n- 선택 항목은 label 안에 `<span class=\"ui-field__opt\">(선택)</span>`을 둔다.\n- 아이콘이 붙은 칸은 `ui-input-wrap` 안에 아이콘 SVG를 먼저, `ui-input`을 뒤에 둔다.\n- 작은 칸은 `ui-input--sm`, 읽기 전용은 `readonly` 속성이다.\n\n## 행동\n\n- 폼에 `data-ui=\"field-validate\"`를 달면 제출 때 `required` 칸을 검사한다. 브라우저 기본 말풍선은 끈다(`novalidate`).\n- 비었거나 형식이 틀린 칸에는 `aria-invalid=\"true\"`, 오류 문장(`ui-field__error`, 없으면 필드 묶음 `ui-field`의 맨 끝, 곧 도움말 아래에 만들고 `aria-describedby`로 잇는다. 묶음이 없으면 칸(체크박스는 `ui-check` 라벨) 바로 뒤), 흔들림이 걸리고 첫 칸으로 포커스가 간다. 문장을 바꾸려면 칸에 `data-error`를 단다. 빈 칸과 틀린 꼴에 다른 문장을 주려면 `data-error-missing`(비었을 때)과 `data-error-invalid`(꼴이 틀렸을 때)를 단다. 둘이 없으면 `data-error`를 쓴다. 필수가 아닌 칸도 값이 있으면 꼴(`type`, `pattern`, `min`, `max`, 길이)을 검사한다.\n- 고쳐 쓰면 오류가 걷힌다. 모두 통과하면 제출을 막지 않는다.\n- 검사는 `document`의 capture 단계에서 `submit`을 먼저 듣는다. 제품이 폼을 `innerHTML`로 넣고 `submit` 듣개를 먼저 달아도 검사가 앞선다. 틀린 칸이 있으면 `preventDefault`와 `stopImmediatePropagation`으로 멈추므로 **제품의 `submit` 처리기는 검사를 통과한 경우에만 불린다.** `formnovalidate` 단추로 낸 제출은 검사하지 않는다.\n- 폼에 결과 이벤트가 올라온다. 틀리면 `ui-field-validate:invalid`(`detail.fields`는 틀린 칸 배열), 맞으면 `ui-field-validate:valid`다. `valid`는 제품의 처리기보다 먼저 올라온다.\n- 다른 부품(`DateInput`의 범위 오류, `NumberInput`의 `data-min` 미만 등)이 칸에 `setCustomValidity`로 건 오류도 틀림으로 본다. 그 부품이 보인 문장을 그대로 쓰고, 제출은 막힌다. 제품이 직접 만든 칸의 서버 검증 오류도 `input.setCustomValidity(\"문장\")`으로 걸면 같은 길로 보인다. 풀 때는 `setCustomValidity(\"\")`다.\n- 다른 곳에서 흔들기만 하려면 `Armatura.motion.replay(el, \"ui-shake\")`.\n- 도움말과 오류 문장은 `text-wrap: pretty`라 마지막 줄에 낱말 하나만 넘어가지 않는다(2026-12-06).\n- 오류가 보이는 동안 같은 말을 되풀이할 도움말에는 `data-hide-on-error`를 단다. `.ui-field` 바로 아래 오류(`ui-field__error`)가 보이면 숨는다.\n- 오류 칸(`aria-invalid=\"true\"`)과 그 칸을 바로 담은 틀에서는 포커스 링이 `focus-ring-danger`(오류 색)다. 빨간 테두리 밖에 파란 링이 겹치지 않는다. 링은 테두리 위에 겹쳐 그린다(`outline-offset: -1px`). 틈을 두면 빨간 선이 두 겹으로 보이기 때문이다. 숫자 입력·태그 입력 틀도 같다.\n\n## 움직임\n\n- 오류 흔들림(`ui-shake`): 좌우 `distance-base`, `distance-small` 순으로 오가며 토막마다 `duration-micro`, `ease-smooth-out`. 총 400ms.\n- 테두리색 전환: `duration-quick`.\n\n## 소비자가 주는 것\n\n- 보이는 label 글자와 `for`·`id` 연결.\n- 도움말·오류·글자 수의 `id`를 `aria-describedby`로 칸에 잇는다.\n- 오류일 때 `aria-invalid=\"true\"`와 `ui-field__error` 문장. 문장은 무엇이 잘못됐고 어떻게 고치는지 쓴다.\n- 입력 종류에 맞는 `type`·`autocomplete`·`inputmode`.\n- 꺼짐은 `disabled`다.\n\n## 해야 할 것\n\n- 모든 칸에 보이는 label을 둔다.\n- 오류는 테두리(`danger`)와 문장을 함께 보인다. 문장에는 아이콘이 붙는다.\n- 글자 수 제한이 있으면 `maxlength`와 `ui-field__count`를 함께 쓴다.\n- 칸을 꺼야 하는 이유가 있으면 도움말로 적는다.\n\n## 하지 말 것\n\n- 자리표시 글자(`placeholder`)로 label을 대신하지 않는다. 자리표시는 입력 예시만 맡는다.\n- 오류를 빨간 테두리만으로 알리지 않는다.\n- 꺼진 칸을 `opacity`로 흐리지 않는다.\n- 칸마다 `margin`으로 간격을 주지 않는다. 부모의 `gap`을 쓴다.\n\n## 칸 끝 단추\n\n비밀번호 보이기·지우기처럼 칸 안 오른쪽에 붙는 작은 단추는 `ui-input-wrap` 안에 `ui-btn ui-btn--ghost ui-btn--icon ui-btn--sm ui-input-wrap__end`로 둔다. 칸의 오른쪽 안쪽 여백은 자동으로 늘어난다. 단추에는 `aria-label`을, 보이기 토글에는 `aria-pressed`를 단다.\n\n## 좁은 폭·손가락 화면\n\n- 손가락 화면(`pointer: coarse`)에서 기본 칸은 44px(`control-md`), `--sm` 칸은 36px(`control-sm`)이다. 입력 글자는 16px 이상이라 iOS 가 포커스 때 화면을 확대하지 않는다(00-base.css).\n- 테두리는 `control-border`다. 옅은 회색이라 바탕과 3:1 이 되지 않는다. 칸 경계는 칸 바탕(`surface`)과 이름표가 함께 알린다(README 「색」 절). 마우스를 올렸을 때 진해지는 테두리(`border-hover`)는 마우스가 있는 화면에만 생긴다.\n- 칸 끝 단추(`ui-btn--icon ui-btn--sm`)는 손가락 화면에서 누름 범위가 44px 로 넓어진다. 보이는 크기와 칸의 오른쪽 여백은 그대로다.\n- 고대비 모드(`forced-colors: active`)에서는 포커스 윤곽을 시스템 강조색(`Highlight`)으로 그린다.\n",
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
   "readmeSource": "시각을 직접 쓰거나 간격 목록에서 고르는 입력이다.\n\n## 언제 쓰나\n\n- 회의 시각, 영업 시작 시각처럼 하루 안의 시각 하나를 받을 때 쓴다.\n- 날짜와 함께면 `DateTimeInput`이다.\n\n## 마크업\n\n```html\n<div class=\"ui-field ui-time-input\" data-ui=\"time-input\" data-name=\"meeting_time\"\n     data-step=\"30\" data-min=\"09:00\" data-max=\"18:00\">\n  <label class=\"ui-field__label\" for=\"t\">회의 시각</label>\n  <input class=\"ui-input\" id=\"t\" placeholder=\"14:30\">\n</div>\n```\n\n- 속성: `data-value`(`HH:MM`), `data-step`(분, 기본 30), `data-min`, `data-max`, `data-hour12`.\n- 꺼짐·읽기 전용은 `input`의 `disabled`·`readonly`다.\n- 숨은 입력이 `HH:MM`(24시간)을 보낸다. 12시간 표시여도 같다.\n\n## 행동\n\n- `14:30`, `1430`, `14`, `오후 2:30`, `오후 2시 30분`, `2:30 PM`을 읽는다. 목록에 없는 `14:37`도 받는다.\n- 칸을 누르거나 위·아래 화살표로 목록이 열린다. 위·아래로 옮기고 Enter로 고르고 Esc로 닫는다. 포커스는 계속 입력 칸에 있다(`combobox`·`listbox`).\n- 범위 밖이면 「09:00부터 18:00까지 고를 수 있습니다」처럼 말한다.\n- `ui-time-input:change`(`detail.value`)(옛 이름도 함께 오르지만 다음 큰 판에서 빠진다). 명령형은 `Armatura.timeInput.get(el)`.\n\n## 움직임\n\n- 목록 열림 `duration-fast`, `scale-medium`→1, `ease-smooth-out`.\n\n## 소비자가 주는 것\n\n- label, 간격, 가능한 시각 범위.\n\n## 해야 할 것\n\n- 표시 꼴은 제품에서 한 가지만 쓴다. 업무 도구는 24시간(`14:30`), 고객 화면은 12시간(`오후 2:30`)이 기본이다.\n- 24시를 `24:00`으로 쓰지 않는다. 하루의 끝은 `23:59`다.\n\n## 하지 말 것\n\n- 시각에 시간대를 붙이지 않는다. 날짜가 없어 서머타임·자정 넘김을 판단할 수 없다.\n- 목록 간격이 곧 입력 제한인 것처럼 안내하지 않는다.\n\n## 좁은 폭·손가락 화면\n\n- 손가락 화면(`pointer: coarse`)에서 기본 칸은 44px(`control-md`), `--sm` 칸은 36px(`control-sm`)이다. 입력 글자는 16px 이상이라 iOS 가 포커스 때 화면을 확대하지 않는다(00-base.css).\n- 테두리는 `control-border`다. 옅은 회색이라 바탕과 3:1 이 되지 않는다. 칸 경계는 칸 바탕(`surface`)과 이름표가 함께 알린다(README 「색」 절). 마우스를 올렸을 때 진해지는 테두리(`border-hover`)는 마우스가 있는 화면에만 생긴다.\n- 시각 목록 항목의 hover 바탕은 마우스가 있는 화면에만 생긴다. 고른 항목은 고대비 모드에서 `SelectedItem` 윤곽으로 보인다.\n- 고대비 모드(`forced-colors: active`)에서는 포커스 윤곽을 시스템 강조색(`Highlight`)으로 그린다.\n",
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
   "readmeSource": "화면 안에 계속 남아 상태를 알리는 알림 상자다.\n\n## 언제 쓰나\n\n- 페이지나 영역에 대한 안내·경고·오류를 사용자가 읽을 때까지 남겨 두어야 할 때 쓴다.\n- 점검 예정, 저장 공간 부족, 폼 전체의 실패처럼 한참 뒤에도 유효한 내용에 쓴다.\n- 방금 한 동작의 결과를 잠깐 알리는 것은 `Toast`다. Alert는 화면 흐름 안에 자리를 차지하고 사라지지 않는다.\n\n## 마크업\n\n```html\n<div class=\"ui-alert ui-alert--danger\" role=\"alert\">\n  <i class=\"ui-icon\" data-icon=\"warning-circle\"></i>\n  <div class=\"ui-alert__body\">\n    <div class=\"ui-alert__title\">파일을 올리지 못했습니다</div>\n    <div class=\"ui-alert__text\">10MB 이하인지 확인한 뒤 다시 올려 주세요.</div>\n    <div class=\"ui-alert__actions\"><button class=\"ui-btn ui-btn--secondary ui-btn--sm\">다시 올리기</button></div>\n  </div>\n</div>\n```\n\n- 변형: 기본(info), `ui-alert--success`·`--warning`·`--danger`.\n- 테두리 변형 `ui-alert--outline`은 상태 수식어와 함께 쓴다(`ui-alert ui-alert--warning ui-alert--outline`). 바탕은 `surface`, 테두리는 1px `border`, 제목은 `text`이고 아이콘만 상태색이다. 카드·표처럼 흰 면이 많은 화면에서 옅은 색 면이 튀어 보일 때 쓴다. 기본은 상태별 옅은 바탕이다.\n- 부분: `__body`, `__title`, `__text`, `__actions`. 아이콘은 첫 자식 `svg`다(`icon-md`).\n- 상태 색은 아이콘과 제목에 쓰고, 본문은 `text` 색이다.\n- 본문 안 목록(`ui-alert__body`의 `ul`·`ol`, 예: 폼 오류 요약)은 점이 제목 글자 시작선에 오고 글은 그 뒤에 온다. `ui-alert--danger` 안의 포커스 링은 `focus-ring-danger`다(2026-12-06).\n\n## 소비자가 주는 것\n\n- 상태에 맞는 아이콘: success 체크 원, warning 삼각 느낌표, danger 원 느낌표, info 원 i.\n- 제목 한 줄과 본문 한두 문장. 오류는 무엇이 잘못됐고 어떻게 고치는지를 쓴다.\n- `role`: 오류는 `role=\"alert\"`, 나머지는 `role=\"status\"`.\n- 동작이 필요하면 `ui-alert__actions`에 작은 단추를 둔다.\n\n## 해야 할 것\n\n- 알림이 가리키는 영역 바로 위에 둔다.\n- 한 화면에 같은 시점의 Alert를 둘 이하로 둔다.\n\n## 하지 말 것\n\n- 색만으로 상태를 말하지 않는다. 아이콘과 제목이 같이 간다.\n- 동작 결과를 알리려고 Alert를 띄우지 않는다. `Toast`를 쓴다.\n- 닫기 단추를 임의로 붙이지 않는다. 사라져도 되는 내용이면 Alert가 아니다.\n\n## 좁은 폭\n\n- 격자가 아이콘 · 본문 · 끝 칸 세 줄이고, 단추 묶음(`__actions`)은 본문(`__body`) 안 마지막 줄이라 390px에서도 제목·설명 아래에 온다. 단추가 한 줄에 다 들어가지 않으면 다음 줄로 넘어간다.\n- 왼쪽 색 막대는 어느 폭에서도 쓰지 않는다(저장소 README의 상태 표시 규칙).\n- 제목(`__title`)은 `section-title` 스타일(15/24·600, 600px 미만 17/24)이다.\n- `__actions`의 첫 단추가 글자 단추(`ui-btn--ghost`)면 안쪽 여백만큼 왼쪽으로 나가, 단추 글자가 본문 시작선에 선다.\n- 테두리 변형(`--outline`)은 600px 미만에서 아이콘을 제목 옆에 두고, 본문 글·목록·단추를 아이콘 칸 아래까지 넓힌다. 화면 여백·상자 여백·아이콘 칸이 겹쳐 본문이 65px에서 시작하던 것이 16px 근처로 온다. 아이콘이 없으면 제목도 본문과 같은 선에서 시작한다. 아이콘은 `svg`든 아직 바뀌기 전의 `<i class=\"ui-icon\">`든 첫 칸에 놓인다.\n- 같은 폭에서 테두리 변형은 테두리·모서리를 빼고 옅은 상태색 띠(`--_soft`)로 화면 끝까지 붙는다(`--page-gutter`만큼 음수 여백, 안쪽 여백은 `--page-gutter`). 띠 색이 알림이라는 뜻을 남긴다. 카드(`ui-card`)·대화상자·서랍·바닥 시트·팝오버·앱 틀 상세 안, 그리고 알림 자신이나 조상에 `data-bleed=\"off\"`를 달면 상자 그대로다.\n",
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
   "readmeSource": "상태를 색·점·낱말로 보이는 작은 칩과, 읽지 않은 개수를 보이는 개수 배지다.\n\n## 언제 쓰나\n\n- 항목의 현재 상태를 한눈에 알릴 때 쓴다: 완료·실패·검토 필요.\n- 아이콘이나 메뉴 옆에 읽지 않은 개수를 붙일 때 `ui-badge--count`를 쓴다.\n- 분류(종류·출처·부서)에는 쓰지 않는다. 그것은 `Tag`다. Badge는 시간이 지나며 바뀌는 상태를, Tag는 바뀌지 않는 분류를 말한다.\n\n## 마크업\n\n```html\n<span class=\"ui-badge ui-badge--success\"><span class=\"ui-badge__dot\"></span>완료</span>\n<span class=\"ui-badge ui-badge--count\" aria-label=\"읽지 않은 알림 3개\">3</span>\n```\n\n- 변형: 없음(중립), `ui-badge--success`·`--warning`·`--danger`·`--info`·`--accent`, 개수용 `--count`.\n- 배지는 **읽기만 하는 표식**이다: 높이 22px, 모서리 `radius-xs`(4), 테두리 없이 옅은 바탕, 글자 500. 단추(모서리 8·테두리·28px 이상)보다 진해 보이지 않게 둔다. 개수 배지만 알약이다.\n- 모양 변형: `ui-badge--ring`은 「한 단계 남은 진행」(만드는 중·확인 대기)이다. 바탕 없이 테두리, 점은 속 빈 링이며 상태 변형과 함께 쓴다(`ui-badge--info ui-badge--ring`). `ui-badge--later`는 「이번 범위 밖」이다. 중립 바탕에 빗금 점이다. 새 상태 색을 만들지 않고 모양으로 가른다.\n- 옅은 변형 `ui-badge--subtle`은 상태 배지가 한 화면에 많을 때 쓴다. 바탕은 `surface-sunken`, 글자는 `text-2`이고 점만 상태색이다(`ui-badge--warning ui-badge--subtle`은 회색 바탕에 주황 점). 펼친 행(`ui-table__detail`)처럼 바탕이 이미 `surface-sunken`이면 바탕이 `surface`로 바뀐다. 기본 상태 배지는 상태별 옅은 바탕 그대로이고, `--subtle`은 수식어로만 붙인다.\n- 부분: `ui-badge__dot`은 상태의 진한 색을 따라가는 점이다. 아이콘을 넣으려면 `svg` 하나를 같은 자리에 둔다.\n- 색 뜻은 시스템 README의 상태 표를 따른다. `accent`는 새 기능처럼 강조할 때만 쓴다.\n\n## 행동\n\n- 스크립트는 없다. 숫자가 바뀔 때 튀어나오게 하려면 개수 배지에 `Armatura.motion.replay(el, \"is-popping\")`을 부른다. 처음 그릴 때부터 튀게 하려면 `data-pop` 속성을 단다.\n\n## 움직임\n\n- 개수 배지 등장(`data-pop`·`is-popping`): `duration-very-slow`, `ease-bounce`, 크기 0에서 1, 투명도.\n\n## 소비자가 주는 것\n\n- 상태를 말하는 짧은 낱말. 색만으로 상태를 말하지 않는다.\n- 개수 배지에는 `aria-label`로 \"읽지 않은 알림 3개\"처럼 무엇의 개수인지 적는다.\n- 99를 넘는 개수를 줄여 보일지는 제품이 정한다. 줄이면 `aria-label`에 실제 값을 둔다.\n\n## 해야 할 것\n\n- 낱말은 두세 글자로 짧게 쓴다.\n- 한 항목에 상태 배지를 하나만 둔다.\n- 같은 뜻에는 늘 같은 색을 쓴다.\n\n## 하지 말 것\n\n- 분류를 상태 색으로 칠하지 않는다.\n- 배지를 눌러 동작하게 만들지 않는다. 눌러야 하면 `Button`이나 필터 칩을 쓴다.\n- 색만 다르고 글자가 같은 배지를 나란히 두지 않는다.\n\n## 아이콘 단추 위 건수\n\n```html\n<button type=\"button\" class=\"ui-btn ui-btn--ghost ui-btn--icon\" aria-label=\"알림, 읽지 않은 알림 5개\">\n  <i class=\"ui-icon\" data-icon=\"bell\"></i><span class=\"ui-badge ui-badge--count\" aria-hidden=\"true\">5</span>\n</button>\n```\n\n- 아이콘 단추(`ui-btn--icon`) 안 마지막에 `ui-badge--count`를 넣으면 아이콘 오른쪽 위 모서리에 겹쳐 붙는다. 18px 원에 11px 600 숫자, 바탕색 2px 고리다. 배지는 누름을 가로채지 않고, 단추의 누를 자리는 손가락 화면·600px 미만에서 44×44px다.\n- 건수는 단추 이름(`aria-label`)에 넣고 배지는 `aria-hidden`이다.\n\n## 어두운 테마\n\n- 중립 배지(수식어 없음·`--subtle`)는 어두운 테마에서 `surface-raised` 바탕이다. `surface-sunken`은 페이지 바탕(`bg`)과 거의 같아 끝까지 붙은 목록 행 위에서 배지 모양이 사라진다. 고른 행·지금 행(`aria-selected=\"true\"`·`aria-current`) 안에서는 행 바탕(`accent-soft`)이 `surface-raised`와 같은 단계라, 한 단계 더 밝은 `control-selected` 바탕이다.\n\n## 좁은 폭과 넘침\n\n- 배지는 flex 항목이어도 줄어들지 않는다(`flex: none`). 칸이 배지보다 좁을 때만 글자가 말줄임표로 끝난다. 말줄임표가 붙도록 스크립트가 맨 글자를 `ui-badge__text`로 감싼다(마크업에 직접 써도 된다). 글자가 요소 사이에 흩어져 있으면 감싸지 않는다.\n- 390px에서도 높이(22px)와 글자(`caption`)는 그대로다. `--subtle`도 같다.\n",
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
   "readmeSource": "페이지 맨 위에 붙는 띠. 점검 안내, 체험판 남은 기간, 오프라인 같은 화면 전체에 걸린 소식을 알린다.\n\n## 언제 쓰나\n\n- 지금 화면 어디에서나 알아야 하는 소식: 점검 예정, 체험판 종료, 오프라인.\n- **`Alert`와의 차이.** Alert는 화면 안의 한 부분(폼·카드) 옆에 놓이는 상자이고, Banner는 화면 맨 위에 가로로 꽉 차는 띠다. 한 폼의 오류는 Alert, 서비스 전체의 상황은 Banner다.\n- 동작의 결과를 잠깐 알리는 것은 `Toast`다.\n\n## 마크업\n\n```html\n<div class=\"ui-banner ui-banner--warning\" data-ui=\"banner\" role=\"alert\">\n  <i class=\"ui-icon ui-banner__icon\" data-icon=\"warning\"></i>\n  <p class=\"ui-banner__text\">\n    <span class=\"ui-banner__title\">10월 20일 02:00~04:00 점검이 있습니다.</span>\n    이 시간에는 저장이 되지 않습니다. <a class=\"ui-banner__link\" href=\"#\">자세히 보기</a>\n  </p>\n  <div class=\"ui-banner__actions\"><button type=\"button\" class=\"ui-btn ui-btn--secondary ui-btn--sm\">알림 받기</button></div>\n  <button type=\"button\" class=\"ui-banner__close\" data-ui-close aria-label=\"닫기\"><i class=\"ui-icon\" data-icon=\"x\"></i></button>\n</div>\n```\n\n- 상태: 기본(`info`) · `--success` · `--warning` · `--danger` · `--brand`(`accent` 바탕, `text-on-accent` 글자).\n- 여러 개는 `ui-banner-stack` 안에 쌓는다.\n- 동작 단추는 `ui-btn--secondary ui-btn--sm`이 두 바탕 모두에 맞는다. 휴대폰(480px 이하)에서는 문장이 줄바꿈되고 단추는 문장 아래로 내려온다.\n\n## 행동\n\n- 닫기 단추(`data-ui-close`)를 누르면 `ui-banner:dismiss` 이벤트(`detail.banner`)가 오르고, 막히지 않으면 닫힘 움직임 뒤 `hidden`이 된다. 이벤트를 `preventDefault()`하면 닫히지 않는다.\n- **닫았다는 기억은 저장하지 않는다.** `localStorage`도 쓰지 않는다. 다시 안 보이게 할지는 제품이 이벤트를 받아 정한다.\n- 명령형: `Armatura.banner.dismiss(el)` · `Armatura.banner.show(el)`.\n\n## 움직임\n\n- 들어올 때 `duration-slow`, `ease-smooth-out`으로 위에서 `distance-base`만큼 내려오며 `blur-small`이 풀린다(transitions.dev의 배너 쌓임). 닫을 때는 반대로 `duration-quick`이다.\n\n## 소비자가 주는 것\n\n- 문장과 링크, 동작 단추.\n- `role`: `info`·`success`·`brand`는 `status`, 급한 `warning`·`danger`는 `alert`.\n- 닫음을 기억할지와 그 방법.\n\n## 해야 할 것\n\n- 문장은 무슨 일이고 무엇을 하면 되는지 한두 문장으로 쓴다.\n- 아이콘과 글이 늘 함께 가게 한다. 색만으로 알리지 않는다.\n- 쌓을 때는 급한 것(`danger`)을 위에 둔다.\n\n## 하지 말 것\n\n- 화면 한 부분에 관한 알림에 쓰지 않는다. 그건 `Alert`다.\n- 닫을 수 없는 띠를 길게 두지 않는다. 계속 알려야 하면 닫기를 뺀 채 문장을 짧게 한다.\n- 세 개 넘게 쌓지 않는다.\n",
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
   "readmeSource": "내용이 비었거나 불러오지 못했을 때 이유와 첫 동작을 보이는 상자다.\n\n## 언제 쓰나\n\n- 목록·검색 결과·화면이 비어 있을 때, 무엇이 비었는지와 다음에 할 일을 알린다.\n- 불러오기에 실패해 내용을 보일 수 없을 때 `ui-empty--danger`로 알린다.\n- 불러오는 중에는 쓰지 않는다. 그때는 `Skeleton`이다. Skeleton은 곧 채워질 자리를 보이고, EmptyState는 채워질 것이 없다고 말한다.\n\n## 마크업\n\n```html\n<section class=\"ui-empty\">\n  <div class=\"ui-empty__mark\"><i class=\"ui-icon\" data-icon=\"tray\"></i></div>\n  <h3 class=\"ui-empty__title\">아직 프로젝트가 없습니다</h3>\n  <p class=\"ui-empty__text\">프로젝트를 만들면 작업과 파일을 한곳에 모아 볼 수 있습니다.</p>\n  <div class=\"ui-empty__actions\"><button class=\"ui-btn ui-btn--primary\">새 프로젝트</button></div>\n</section>\n```\n\n- 변형: 기본, `ui-empty--danger`(마크가 `danger` 색), `ui-empty--compact`(카드나 패널 안에 들어가는 가로 배치).\n- 부분: `__mark`, `__title`, `__text`, `__actions`.\n- `ui-empty--compact`의 동작 줄(`ui-empty__actions`)은 표 안이 아니어도 아이콘 오른쪽(두 번째 열)에서 왼쪽 정렬로 시작한다.\n- 그림 자리: 제품의 캐릭터·일러스트를 아이콘 대신 넣으려면 `ui-empty__mark--art` 안에 `<img alt=\"\">`를 둔다(48px, compact는 24px). 원 바탕이 빠진다. 그림은 장식이라 뜻은 제목이 말한다. 상태마다 그림을 하나씩 정해 겹치지 않게 쓴다(예: 비었음·오류·불러오는 중).\n- 자리 모양을 모르는 곳의 불러오는 중에만 `ui-empty__mark--wiggle`을 더해 그림이 제자리에서 흔들리게 한다. 자리 모양을 알면 `Skeleton`이다. 움직임 줄이기에서는 멈춘다.\n\n## 소비자가 주는 것\n\n- 제목: 무엇이 비었는지. 본문: 왜 비었고 어떻게 채우는지 한두 문장.\n- 아이콘 하나(`icon-lg`, compact는 `icon-sm`). 장식이면 `aria-hidden=\"true\"`.\n- 동작 단추: 비었음은 주 단추 하나, 오류는 「다시 시도」 보조 단추. 동작 이름은 동사로 쓴다.\n- 오류 상태에는 `role=\"alert\"`를 달아 낭독기가 읽게 한다.\n\n## 해야 할 것\n\n- 첫 동작이 있으면 반드시 단추로 준다.\n- 검색 결과가 없을 때는 검색어를 바꿔 보라고 알린다.\n\n## 하지 말 것\n\n- 「데이터가 없습니다」처럼 이유도 다음 동작도 없는 문구로 끝내지 않는다.\n- 오류를 비었음과 같은 모양으로 그리지 않는다. 오류는 `--danger`와 다시 시도 동작을 쓴다.\n- 일러스트나 이모지로 마크를 대신하지 않는다.\n- 제목을 낫표(「」)로 시작하거나 낫표 뒤에 조사를 붙여 끝내지 않는다. 반각 낫표(`halt`)가 없는 글꼴과 브라우저에서는 `text-spacing-trim`이 듣지 않고, 가운데 정렬 제목이 반 칸 밀리거나 「」 뒤에 빈 칸이 생긴다. 사용자가 입력한 검색어는 제목 대신 본문에 넣는다.\n\n## 좁은 폭과 넘침\n\n- 설명 폭은 글자 단위다. 가운데 정렬형은 최대 36em에 두 줄 길이가 비슷하게(`text-wrap: balance`), 왼쪽 정렬 작은 형(`--compact`)은 읽기 폭(`prose-max`)까지 넓게(`text-wrap: pretty`) 잡는다. 짧은 낱말 하나만 다음 줄로 넘어가지 않는다.\n",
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
   "readmeSource": "되돌릴 수 없지만 가벼운 동작을 그 자리에서 한 번 더 묻는 확인이다. 단추가 있던 자리가 결과를 말하는 상자로 바뀌고, 모달을 띄우지 않는다.\n\n## 언제 쓰나\n\n확인 방식은 되돌릴 수 있는지와 무게로 셋이다(`patterns.md` 「확인 세 칸」).\n\n| 동작 | 방식 |\n| --- | --- |\n| 되돌릴 수 있다(보관·휴지통) | 확인 없이 하고 `Toast`에 「되돌리기」 |\n| 되돌릴 수 없지만 가볍다(연결 해제·게시·초대 취소) | **이 컴포넌트** — 그 자리에서 결과 한 문장과 확인 |\n| 되돌릴 수 없고 무겁다(계정·데이터 삭제) | `Dialog` + 대상 이름 다시 입력 |\n\n## 마크업\n\n```html\n<div class=\"ui-inline-confirm\" data-ui=\"inline-confirm\">\n  <button type=\"button\" class=\"ui-btn ui-btn--secondary ui-btn--sm\" data-confirm-start>연결 해제</button>\n  <div class=\"ui-inline-confirm__box\" role=\"group\" aria-label=\"연결 해제 확인\" hidden>\n    <p class=\"ui-inline-confirm__text\">연결을 해제하면 <b>새 대화는 더 이상 정리되지 않습니다.</b> 이미 정리된 결과는 남습니다.</p>\n    <div class=\"ui-inline-confirm__actions\">\n      <button type=\"button\" class=\"ui-btn ui-btn--danger ui-btn--sm\" data-confirm-ok data-busy-label=\"해제하는 중…\">연결 해제</button>\n      <button type=\"button\" class=\"ui-btn ui-btn--ghost ui-btn--sm\" data-confirm-cancel>취소</button>\n    </div>\n  </div>\n</div>\n```\n\n- 시작 단추(`data-confirm-start`)는 상자가 열리면 숨는다. 상자(`__box`)는 `surface-sunken` 바탕에 결과 문장(`__text`)과 단추 둘이다.\n- 확인 단추는 동작 이름을 반복한다(「연결 해제」). 진행 중 글자는 `data-busy-label`이다.\n\n## 행동\n\n- 상태는 `idle → confirm → busy`다. 열면 처음 포커스는 **취소**다. Esc는 취소와 같다.\n- 확인을 누르면 두 단추가 잠기고(두 번 제출 방지) `ui-inline-confirm:confirm`이 난다. 서버에 묻는 일이면 이벤트에서 `preventDefault()` 하고, 끝나면 `detail.done()`, 실패하면 `detail.fail(\"문장\")`을 부른다.\n- 실패하면 상자를 닫지 않는다. 문장 아래에 오류(`__error`, `role=\"alert\"`)를 보이고 다시 누를 수 있다.\n- 성공하면 시작 단추 자리로 돌아가 포커스를 준다. 결과는 화면이 그 자리의 내용을 바꿔 보이고, 필요하면 `Toast`로 알린다.\n- `Armatura.inlineConfirm.open(el)`·`close(el)`.\n\n## 소비자가 주는 것\n\n- 결과 한 문장: 무엇이 멈추고 무엇이 남는지. 「정말 하시겠습니까?」로 끝내지 않는다.\n- 실패 문장: 무엇이 안 됐고 어떻게 하면 되는지.\n\n## 하지 말 것\n\n- 무거운 삭제(계정·데이터 파기)를 이 상자로 묻지 않는다. 그것은 `Dialog`다.\n- 확인 상자 안에 입력 칸을 넣지 않는다. 입력이 필요하면 폼이나 `Dialog`다.\n- 같은 화면에서 확인 상자를 둘 이상 동시에 열어 두지 않는다.\n",
   "previewHeight": 420,
   "thumb": true,
   "usedIn": []
  },
  {
   "name": "Progress",
   "group": "Feedback",
   "summary": "진행 막대. 올리기·처리처럼 끝이 있는 일이 얼마나 왔는지 보이고, 값을 모르면 흐르는 띠로 바뀐다.",
   "readme": true,
   "readmeSource": "진행 막대. 올리기·처리처럼 끝이 있는 일이 얼마나 왔는지 보이고, 값을 모르면 흐르는 띠로 바뀐다.\n\n## 언제 쓰나\n\n- 파일 올리기, 가져오기, 여러 단계로 된 가입처럼 끝이 있는 일의 진행을 보일 때 쓴다.\n- 값을 모르면 숫자를 지어내지 말고 불확정 변형(`ui-progress--indeterminate`)을 쓴다.\n- 자리 모양을 아는 곳의 불러오기는 `Skeleton`, 단추 안은 `ui-spinner`가 맡는다.\n\n## 마크업\n\n```html\n<div class=\"ui-progress-field\">\n  <div class=\"ui-progress-field__head\">\n    <span class=\"ui-progress-field__label\" id=\"p-l\">보고서.pdf 올리는 중</span>\n    <span class=\"ui-progress-field__value\">60%</span>\n  </div>\n  <div class=\"ui-progress\" role=\"progressbar\" aria-labelledby=\"p-l\"\n       aria-valuemin=\"0\" aria-valuemax=\"100\" aria-valuenow=\"60\" style=\"--_v:.6\">\n    <div class=\"ui-progress__bar\"></div>\n  </div>\n</div>\n\n<ol class=\"ui-progress-steps\" aria-label=\"가입 단계\">\n  <li class=\"ui-progress-steps__step\" data-state=\"done\">…</li>\n  <li class=\"ui-progress-steps__step\" data-state=\"current\" aria-current=\"step\">…</li>\n</ol>\n```\n\n- 크기: 기본 8px, `ui-progress--sm` 4px. 상태가 둘 이상으로 갈리면(완료·진행·막힘) `StatusBar`를 쓴다. 상태: `--success` · `--warning` · `--danger`.\n- 채움 값은 `--_v`(0~1)다. 소비자가 `aria-valuenow`와 함께 바꾼다.\n- 단계 막대는 칸마다 `data-state=\"done\"`(꽉 참)·`\"current\"`(반)·없음(빔)이다.\n- 진행 막대 옆 값(`ui-progress-field__value`)은 본문 글꼴에 `tabular-nums`다. 「329,400원」처럼 단위(한글)가 붙어도 자간이 벌어지지 않는다.\n- 기준 눈금: 막대 위 한 지점(예산에서 「오늘까지 써도 되는 만큼」)을 세로 선으로 표시한다. 막대와 눈금을 `ui-progress-track`으로 함께 감싸고, 눈금(`ui-progress__mark`)에 `--_at`(0~100)을 준다. 라벨(`ui-progress__mark-label`)은 눈금 위에 `caption`·`text-2`로 놓인다.\n\n```html\n<div class=\"ui-progress-track\">\n  <div class=\"ui-progress ui-progress--warning\" role=\"progressbar\" aria-label=\"이번 달 식비\" aria-valuenow=\"72\" aria-valuemin=\"0\" aria-valuemax=\"100\" style=\"--_v:.72\">\n    <div class=\"ui-progress__bar\"></div>\n  </div>\n  <span class=\"ui-progress__mark\" style=\"--_at:60\"><span class=\"ui-progress__mark-label\">오늘</span></span>\n</div>\n```\n\n  눈금은 막대보다 위아래로 2px 길고 `text` 색이다. 막대가 눈금을 넘어 주황이면 「오늘 기준보다 많이 썼다」는 이유가 눈에 보인다. 눈금은 장식이라 낭독기에 읽히지 않으므로, 같은 뜻을 `ui-progress-field__value` 글자로도 쓴다.\n- 트랙(빈 부분)은 `control-track`이다. 어두운 테마에서도 바탕과 구분된다(2026-12-06).\n\n## 움직임\n\n- 값이 바뀌면 `transform: scaleX`가 `duration-slow`·`ease-smooth-out`으로 따라간다. `width`를 움직이지 않는다.\n- 불확정 띠는 `ease-linear`로 되풀이해 흐른다.\n- 단계 막대도 같은 길이·곡선으로 칸이 찬다.\n\n## 소비자가 주는 것\n\n- `--_v`와 `aria-valuenow`, 이름(`aria-labelledby` 또는 `aria-label`).\n- 이름·퍼센트 글자. 퍼센트는 `numeric` 꼴로 센 값을 쓴다.\n- 상태 변형. 실패는 `--danger`와 함께 글자로도 말한다.\n\n## 해야 할 것\n\n- 막대에 `role=\"progressbar\"`와 이름을 단다.\n- 퍼센트는 데이터에서 센 값을 쓴다.\n- 끝났으면 `--success`로 바꾸고 글자도 「올렸습니다」처럼 바꾼다.\n\n## 하지 말 것\n\n- 값을 모르는데 가짜 퍼센트를 보이지 않는다.\n- 색만으로 실패를 알리지 않는다.\n- 채움을 `width`로 움직이지 않는다.\n\n## 좁은 폭\n\n- 막대는 폭을 다 쓰고 높이는 그대로다. 눈금 라벨은 자기 폭의 `--_at`%만큼 왼쪽으로 당겨진다. 그래서 눈금이 0이면 라벨이 막대 왼쪽 끝에, 100이면 오른쪽 끝에 맞고, 390px에서도 막대 밖으로 넘치지 않는다. 라벨이 눈금 정가운데에 오는 것은 `--_at`이 50일 때뿐이다.\n",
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
   "readmeSource": "불러오는 동안 자리 모양을 보이는 회색 틀이다.\n\n## 언제 쓰나\n\n- 곧 채워질 내용의 모양(카드·목록·이미지)을 이미 알 때, 그 자리에 틀을 먼저 깐다.\n- 단추 안에서 기다릴 때는 `ui-spinner`다. 모양을 모르는 긴 대기도 마찬가지다.\n- 비어서 채울 것이 없을 때는 쓰지 않는다. 그것은 `EmptyState`다.\n\n## 마크업\n\n```html\n<div class=\"ui-card\" aria-busy=\"true\">\n  <span class=\"ui-sr-only\">불러오는 중</span>\n  <div aria-hidden=\"true\">\n    <span class=\"ui-skeleton ui-skeleton--circle\" style=\"width:40px;height:40px\"></span>\n    <span class=\"ui-skeleton ui-skeleton--title\"></span>\n    <span class=\"ui-skeleton ui-skeleton--text\"></span>\n  </div>\n</div>\n```\n\n- 변형: `ui-skeleton--text`(글 줄), `--title`(제목 줄), `--circle`(원형, 크기는 소비자가 준다), `--block`(이미지·차트 덩어리).\n- 틀은 반짝이는 띠 대신 투명도가 맥박처럼 오르내린다. 움직임 줄이기에서는 멈춘다.\n- 내용이 오면 틀을 치우고 내용 덮개에 `ui-reveal`을 단다.\n\n## 행동\n\n- 스크립트는 없다. 내용이 오면 소비자가 틀을 내용으로 바꾸고 `aria-busy`를 지운다(미리보기는 「다시 불러오기」로 1.5초 뒤 바꾼다).\n- 블록 색은 `control-track`이다. 어두운 테마에서 `surface-sunken`은 바탕과 거의 같아 쓰지 않는다(2026-12-06).\n\n## 움직임\n\n- 맥박: 투명도 1에서 0.5, 1000ms, `ease-linear`, 무한 왕복.\n- 내용 드러남(`ui-reveal`): 투명도 0·`blur-small`에서 선명하게, `duration-slow`, `ease-in-out`.\n\n## 소비자가 주는 것\n\n- 실제 내용과 같은 크기·줄 수의 틀. 내용이 채워질 때 화면이 밀리지 않게 한다.\n- 컨테이너에 `aria-busy=\"true\"`, 그리고 낭독용 숨김 글자 「불러오는 중」. 틀 자체는 `aria-hidden=\"true\"`로 가린다.\n- 숨김 글자는 `ui-sr-only` 클래스로 단다. 원 모양 틀(`ui-skeleton--circle`)은 기본 `control-md` 크기이고, 다른 크기는 소비자가 width·height로 준다.\n- 내용이 오면 `aria-busy`를 지운다.\n\n## 해야 할 것\n\n- 줄 길이를 조금씩 달리해 글처럼 보이게 한다.\n- 로딩이 매우 짧을 수 있으면 약 200ms 뒤에 보인다.\n\n## 하지 말 것\n\n- 진행률 숫자를 지어내지 않는다.\n- 실패했을 때 틀을 계속 두지 않는다. 오류를 알린다.\n- 한 화면에 Skeleton과 스피너를 섞지 않는다.\n",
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
   "readmeSource": "독립 스피너. 단추 밖에서 불러오는 중임을 알리며, 크기 넷과 강조색이 있다.\n\n## 언제 쓰나\n\n- 얼마나 걸릴지 모르는 짧은 불러오기에 쓴다. 단추 안에서는 기본 크기를 그대로 쓴다.\n- 자리 모양을 아는 곳은 `Skeleton`이 낫다. 진행률을 알면 `Progress`를 쓴다.\n\n## 마크업\n\n```html\n<span class=\"ui-loading\" role=\"status\">\n  <span class=\"ui-spinner ui-spinner--md ui-spinner--accent\" aria-hidden=\"true\"></span>\n  불러오는 중\n</span>\n\n<span role=\"status\">\n  <span class=\"ui-spinner ui-spinner--lg\" aria-hidden=\"true\"></span>\n  <span class=\"ui-sr-only\">불러오는 중</span>\n</span>\n```\n\n- 기본 `ui-spinner`(16px, 선 2px)는 `Button`과 같은 클래스다. 크기 변형만 더한다: `--md` 20px · `--lg` 24px(선 2.5px) · `--xl` 32px.\n- 색은 글자색(`currentColor`)을 따른다. `--accent`는 강조색이다.\n- `ui-loading`은 스피너와 「불러오는 중」 글자를 가로로 놓는다(`text-2`).\n\n## 움직임\n\n- 회전 720ms, `ease-linear` 되풀이. 움직임 줄이기에서는 공통 규칙이 멈춘다.\n\n## 소비자가 주는 것\n\n- 글자 `불러오는 중`(보이게, 또는 `ui-sr-only`로). 영역에는 `role=\"status\"`.\n- 끝나면 스피너를 치운다. 치우는 일은 소비자 몫이다.\n\n## 해야 할 것\n\n- 글자 없이 스피너만 둘 때는 `ui-sr-only` 글자를 함께 둔다.\n- 스피너 아이콘에는 `aria-hidden=\"true\"`를 단다.\n\n## 하지 말 것\n\n- 오래 걸리는 일에 스피너만 두지 않는다. 진행률을 알면 `Progress`를 쓴다.\n- 한 화면에 스피너를 여러 개 흩뿌리지 않는다.\n",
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
   "readmeSource": "독립된 상태 점. 상태 색 다섯 가지와 브랜드 점 하나, 크기 셋, 진행 중을 알리는 맥박 변형이 있다.\n\n## 언제 쓰나\n\n- 목록 행이나 이름 옆의 작은 상태 표시: 온라인, 연결 끊김, 점검 중.\n- 칩 모양이 필요하면 점 대신 `Badge`다. 점은 글자 없이 홀로 쓰기엔 작다.\n- 살아 있음(실시간 연결, 녹화 중)처럼 지금 진행 중인 것에만 맥박(`--live`)을 쓴다.\n\n## 마크업\n\n```html\n<span class=\"ui-status\">\n  <span class=\"ui-status-dot ui-status-dot--success\" aria-hidden=\"true\"></span>정상 운영 중\n</span>\n\n<span class=\"ui-status-dot ui-status-dot--success ui-status-dot--live\" role=\"img\" aria-label=\"온라인\"></span>\n```\n\n- 상태: `ui-status-dot--success|warning|danger|info|neutral`. 뜻은 README의 상태 색 표를 따른다.\n- 브랜드 점: `ui-status-dot--key`(체리). 상태가 아니라 「새 소식·안 읽음」 표시다. 키 컬러가 나오는 몇 안 되는 자리이므로 한 화면에 몇 개만 둔다.\n- 크기: `--sm` 6px · 기본 8px · `--lg` 10px.\n- 속 빈 점 `--hollow`는 색 말고 모양으로 구분해야 할 상태(예: 이번 범위 밖)에 쓴다.\n- `ui-status`는 점과 글자를 한 줄로 묶는다. `ui-status--sm`은 작은 글자용이다.\n\n## 움직임\n\n- `--live`: 점이 투명도 1↔0.5로 맥박 치고, 바깥으로 링이 퍼진다. 둘 다 1000ms `ease-linear`로 되풀이한다(transitions.dev의 맥박).\n- 움직임 줄이기 설정에서는 멈추고 점만 남는다.\n\n## 소비자가 주는 것\n\n- 점 옆 글자. 글자를 못 두면 점에 `role=\"img\"`와 `aria-label`을 단다.\n- 낱말을 상태에 놓는 대응표(진행 중 → `info`, 완료 → `success`).\n\n## 해야 할 것\n\n- **색만으로 말하지 않는다.** 점은 장식이고 뜻은 늘 옆 글자가 말한다. 글자를 함께 두는 곳에서는 점에 `aria-hidden=\"true\"`를 단다.\n- 맥박은 화면에 몇 개만 둔다.\n\n## 하지 말 것\n\n- 상태가 아닌 분류(부서·종류)에 점 색을 쓰지 않는다. 상태로 읽힌다.\n- 끝난 것·꺼진 것에 맥박을 두지 않는다.\n- 새 색을 만들지 않는다. 더 나눠야 하면 `--hollow` 같은 모양을 더한다.\n",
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
   "readmeSource": "상태가 아닌 분류를 보이는 태그와, 목록을 거르는 필터 칩이다.\n\n## 언제 쓰나\n\n- 항목의 분류·종류·출처를 붙일 때 쓴다: 디자인, 개발팀, 문서.\n- 사용자가 직접 붙이거나 뗄 수 있는 라벨에는 지울 수 있는 태그를 쓴다.\n- 목록을 거르는 선택지에는 `ui-tag--filter`를 쓴다.\n- 상태(완료·실패)는 `Badge`다. Tag는 상태 색을 쓰지 않고 중립 회색 바탕만 쓴다.\n\n## 마크업\n\n```html\n<span class=\"ui-tag\">디자인</span>\n\n<span class=\"ui-tag\">고객 지원\n  <button type=\"button\" class=\"ui-tag__remove\" aria-label=\"고객 지원 태그 지우기\"><svg …/></button>\n</span>\n\n<div class=\"ui-tag-group\" role=\"group\" aria-labelledby=\"filter-label\">\n  <button type=\"button\" class=\"ui-tag ui-tag--filter\" aria-pressed=\"true\">전체</button>\n  <button type=\"button\" class=\"ui-tag ui-tag--filter\" aria-pressed=\"false\">완료</button>\n</div>\n```\n\n- `ui-tag-group`은 여러 태그를 `space-8` 간격으로 감싼다.\n- 태그는 **읽기만 하는 표식**이다: 높이 22px, 모서리 `radius-xs`(4), 테두리 없이 `surface-sunken` 바탕. 배지와 같은 표식 모양이고, 상태 점이 없는 것이 배지와의 차이다.\n- 필터 칩은 **누르는 조작 요소**다: 단추·검색 칸과 같은 모서리 `radius-md`(8)와 높이 `control-sm`(32px), `control-border` 테두리(입력 칸·보조 단추와 같은 선). 도구 막대에서 검색 칸·정렬과 한 줄로 맞는다. 선택되면 `accent-soft` 바탕에 `accent` 테두리다.\n- 칩 안의 건수는 `<span class=\"ui-tag__n\">`(모노)다. 화면 코드가 데이터에서 센 값이다.\n\n## 소비자가 주는 것\n\n- 분류 이름. 짧은 명사로 쓴다.\n- 필터 칩의 선택 상태는 `aria-pressed=\"true|false\"`로 건다. 클래스로 걸지 않는다.\n- 지우기 단추의 `aria-label`에 어떤 태그를 지우는지 적는다. 지운 뒤 포커스는 이웃 태그나 묶음으로 옮긴다.\n- 필터 묶음에는 이름을 가리키는 `aria-labelledby`를 단다.\n\n## 해야 할 것\n\n- 같은 묶음 안에서는 같은 종류의 태그만 둔다.\n- 필터 칩이 뜻하는 범위(하나만 고르는지 여럿 고르는지)를 주변 글로 알린다.\n\n## 하지 말 것\n\n- 태그에 상태 색을 입히지 않는다.\n- 일반 태그를 눌러 동작하게 만들지 않는다. 누르는 것은 필터 칩이나 `Button`이다.\n- 긴 문장을 태그에 넣지 않는다.\n\n## 좁은 폭·손가락 화면\n\n- 필터 칩(`ui-tag--filter`)은 `control-sm` 높이라 손가락 화면(`pointer: coarse`)에서 36px 이다. 거르기 줄(`FilterBar`) 안과, 좁은 폭에서 칩을 옮겨 담는 「필터」 시트 안에서는 손가락 화면과 600px 미만 화면에서 44px다. 줄 끝 +N 단추(`OverflowList`)는 칩 줄에서 칩과 같은 높이·모서리·글자다. 누르는 동안 97%(`scale-medium`)로 줄어들고, 움직임 줄이기 설정에서는 줄지 않는다.\n- hover 바탕은 마우스가 있는 화면에만 생긴다. 고른 칩(`aria-pressed=\"true\"`)은 고대비 모드에서 `SelectedItem` 윤곽으로 보인다.\n- 칩 안 개수(`ui-tag__n`)는 본문 글꼴에 고정 폭 숫자(`tabular-nums`)다.\n- 지우기 단추(`ui-tag__remove`)는 16px 이라 손가락으로 누르기 어렵다. 손가락 화면에서 지우는 일이 잦으면 태그를 누르면 지우기 확인이 뜨게 한다.\n",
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
   "readmeSource": "방금 한 동작의 결과를 잠깐 알리고 사라지는 쪽지다.\n\n## 언제 쓰나\n\n- 저장·전송·삭제 같은 동작이 끝났다고 알릴 때 쓴다.\n- 되돌리기 같은 짧은 후속 동작을 줄 때 쓴다.\n- 화면에 남아야 하는 내용은 `Alert`다. Toast는 잠깐 보이고 사라지므로, 놓쳐도 되는 내용만 담는다.\n\n## 마크업\n\n```html\n<div class=\"ui-toast-region\">\n  <div class=\"ui-toast ui-toast--danger\" role=\"alert\">\n    <i class=\"ui-icon\" data-icon=\"warning-circle\"></i>\n    <div class=\"ui-toast__body\">\n      <div class=\"ui-toast__title\">메시지를 보내지 못했습니다</div>\n      <div class=\"ui-toast__text\">연결을 확인한 뒤 다시 시도해 주세요.</div>\n      <button type=\"button\" class=\"ui-toast__action\">되돌리기</button>\n    </div>\n    <button type=\"button\" class=\"ui-toast__close\" aria-label=\"닫기\"><i class=\"ui-icon\" data-icon=\"x\"></i></button>\n  </div>\n</div>\n```\n\n- `ui-toast-region`은 화면 오른쪽 아래(휴대폰에서는 아래 가운데 폭)에 고정되어 토스트를 쌓는다. 앱에 하나만 둔다.\n- 변형: 기본, `ui-toast--success`·`--warning`·`--danger`·`--info`. 색은 아이콘에만 쓴다.\n- 부분: `__body`, `__title`, `__text`, `__action`, `__close`.\n- 서랍(`ui-overlay--drawer`)이나 시트(`ui-bottom-sheet`, 휴대폰의 `ui-overlay--sheet`)가 열려 있으면 토스트 영역이 80px 올라가 아래 단추 줄을 가리지 않는다(CSS `:has` 규칙이라 스크립트가 필요 없다).\n- 페이지 아래에 고정된 동작 막대(구매 단추 줄, 저장 막대)에는 `data-sticky-bottom`을 단다. 그 요소가 문서에 있고 `hidden`이 아니면 토스트 영역이 `--sticky-bottom-h`(기본 72px = `control-lg` + 위아래 12px)만큼 올라간다. 막대 높이가 다르면 `:root { --sticky-bottom-h: 88px; }`처럼 제품이 준다. 넓은 화면에서 막대를 CSS로만 감추면 규칙이 그대로 걸리니, 막대가 없는 화면에서는 `hidden`을 달거나 같은 미디어 조건에서 `--sticky-bottom-h: 0px`을 준다.\n- 화면 끝에서 띄우는 기본 거리는 `--toast-offset-bottom`(넓은 화면 24px, 480px 이하 16px + 홈 막대 안전 영역)이다. 바꾸려면 `.ui-toast-region`에 이 변수를 준다.\n- 본문 칸은 닫기 단추 앞까지 다 쓴다(`minmax(0, 1fr)`). 표시 아이콘이 없는 토스트도 본문이 넓은 칸에 놓인다.\n\n## 행동\n\n- `Armatura.toast.show({ tone, title, text, action: { label, onClick }, duration })`가 토스트를 쌓는다. `tone`은 `success`·`warning`·`danger`·`info`(기본 `info`)다.\n- `.ui-toast-region`이 없으면 `body` 끝에 만든다. 안에 낭독 영역이 둘 생긴다: 오류는 `role=\"alert\"`, 나머지는 `role=\"status\"`. 모달(`<dialog>`)이 열린 동안에는 바깥이 비활성이라 영역을 맨 위 모달 안으로 옮겨 토스트를 누를 수 있게 하고, 그 모달이 닫히면 되돌린다.\n- 오류가 아니면 5초(`duration`, 밀리초) 뒤에 닫힌다. 오류는 자동으로 닫히지 않는다. `duration: 0`이면 안 닫힌다. 마우스를 올리거나 포커스가 안에 있는 동안 시간이 멈춘다.\n- 닫기 단추와 동작 단추를 누르면 닫힌다. 반환값 `{ el, close }`로 직접 닫을 수 있다.\n- 선언형: `<button data-ui-toast='{\"tone\":\"success\",\"title\":\"저장했습니다\"}'>` 같은 단추도 된다.\n\n## 움직임\n\n- 열림: `duration-medium`, 16px(`space-16`) 아래·`scale-medium`·`blur-small`에서 제자리로, `ease-smooth-out`.\n- 닫힘: `duration-fast`, 같은 모양으로 되돌아가며 사라진다(`data-state=\"closing\"`).\n\n## 소비자가 주는 것\n\n- 제목 한 줄. 본문과 동작 단추는 필요할 때만 쓴다.\n- 낭독 영역(`role`)과 자동 닫힘은 스크립트가 맡는다. 직접 마크업을 쓸 때만 오류에 `role=\"alert\"`, 나머지에 `role=\"status\"`를 단다.\n- 여러 개가 쌓일 때는 최근 것을 아래에 둔다.\n\n## 해야 할 것\n\n- 닫기 단추를 늘 둔다.\n- 되돌리기를 줄 때는 실제로 되돌려지는 경우에만 준다.\n\n## 하지 말 것\n\n- 읽어야만 하는 안내나 경고를 Toast에 넣지 않는다.\n- 같은 결과를 토스트 여러 개로 반복하지 않는다.\n- 토스트 안에 입력 칸이나 긴 글을 넣지 않는다.\n",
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
   "readmeSource": "휴대폰 아래에서 올라오는 시트이며, 손잡이로 높이 단계를 바꾸고 끌어 내려 닫는다.\n\n## 언제 쓰나\n\n- 휴대폰에서 공유·선택·필터처럼 짧은 작업을 화면 위에 올릴 때 쓴다.\n- `Drawer`의 아래 변형과의 차이: Drawer는 고정 높이의 패널이다. BottomSheet는 손잡이를 끌어 절반(`half`)과 거의 전체(`full`) 사이를 오가고, 끌어 내려 닫을 수 있다. 끌기가 필요 없으면 Drawer가 가볍다.\n- 한 번 확인하는 질문은 `Dialog`다.\n\n## 마크업\n\n```html\n<button class=\"ui-btn ui-btn--primary\" data-ui-open=\"sheet\">공유하기</button>\n<dialog class=\"ui-bottom-sheet\" id=\"sheet\" data-ui=\"bottom-sheet\" data-snap=\"half\" aria-labelledby=\"sheet-t\">\n  <section class=\"ui-bottom-sheet__panel\">\n    <button class=\"ui-bottom-sheet__grabber\"></button>\n    <div class=\"ui-bottom-sheet__head\"><h2 class=\"ui-bottom-sheet__title\" id=\"sheet-t\">공유하기</h2>\n      <button class=\"ui-bottom-sheet__close\" aria-label=\"닫기\" data-ui-close><i class=\"ui-icon\" data-icon=\"x\"></i></button></div>\n    <div class=\"ui-bottom-sheet__body\">…</div>\n  </section>\n</dialog>\n```\n\n- `ui-bottom-sheet--adaptive`를 달면 폭 768px(`bp-md`) 이상에서 가운데 Dialog처럼 보이고 끌기와 손잡이가 사라진다.\n- 동작 단추는 본문 안에 둔다. 절반 높이에서는 시트 아래쪽이 화면 밖에 걸쳐 있다.\n\n## 행동\n\n- 단계는 `data-snap=\"half|full\"`. 손잡이를 누르거나 ↑↓를 누르면 바뀌고 `ui-bottom-sheet:snap`이 올라온다.\n- 손잡이·머리를 끌 수 있다(pointer 이벤트). 끌기 중에는 transition이 꺼진다. 놓을 때 자리와 속도(200ms 뒤 예상 자리)로 전체·절반·닫힘 중 가까운 곳을 고른다. 전체에서는 한 번 내려서 곧바로 닫히지 않는다.\n- 본문이 맨 위(`scrollTop` 0)일 때만 본문에서 시작한 끌기가 시트를 움직인다. 아래로 끌면 시트가 내려가고, 절반일 때 위로 끌면 전체가 된다. 스크롤이 내려가 있으면 본문이 스크롤된다.\n- 막을 누르거나 Esc로 닫는다(`data-dismissible=\"false\"`면 닫히지 않는다). 시트는 `<dialog>`이고 `showModal()`로 열려 뒤 문서는 브라우저가 비활성으로 두며, 닫으면 연 요소로 포커스가 돌아온다. 이름(`aria-labelledby`)은 `<dialog>`에 단다. 본문에 조작 요소가 없어 패널(`__panel`) 자체가 포커스를 받을 때는 윤곽을 그리지 않는다. 아래 여백은 `env(safe-area-inset-bottom)`을 더한다.\n- 명령형: `Armatura.bottomSheet.open(el)`, `close(el)`, `snap(el, \"full\")`.\n\n## 움직임\n\n열림은 `duration-slow`, 아래에서 올라오며 `blur-small`, `ease-smooth-out`. 닫힘은 `duration-medium`. 단계 전환은 `duration-medium`이다. `--adaptive`의 데스크톱 모양은 Dialog와 같다(열림 `duration-fast`·`scale-large`, 닫힘 `duration-quick`).\n\n## 소비자가 주는 것\n\n제목과 본문, 시작 단계.\n\n## 해야 할 것\n\n- 끌기를 못 하는 사용자를 위해 닫기 단추를 둔다.\n- 긴 목록은 본문에서 스크롤되게 둔다.\n\n## 하지 말 것\n\n- 시트 위에 시트를 쌓지 않는다.\n- 본문 안 가로 스크롤 영역을 `data-no-drag` 없이 두지 않는다. 시트 끌기와 겹친다.\n\n## 좁은 폭과 넘침\n\n- 합계·주 동작처럼 늘 보여야 하는 것은 패널의 마지막 자식 `ui-bottom-sheet__foot`에 둔다. 본문(`__body`)만 스크롤하고 바닥은 고정된다. 바닥은 위 구분선, 안쪽 여백 16px, 화면 아래 안전 영역 여백을 갖고, 안의 단추는 높이 `control-lg`(48px)다. 시트가 화면 밖에 걸친 만큼(`--_y`)은 바닥이 아래 여백으로 맡아 단추가 화면 안에 보인다.\n\n  ```html\n  <section class=\"ui-bottom-sheet__panel\" aria-labelledby=\"t\">\n    <button class=\"ui-bottom-sheet__grabber\" aria-label=\"시트 높이 바꾸기\"></button>\n    <div class=\"ui-bottom-sheet__head\">…</div>\n    <div class=\"ui-bottom-sheet__body ui-stack ui-stack--24\">옵션·수량…</div>\n    <div class=\"ui-bottom-sheet__foot\">\n      <div class=\"ui-cluster\">합계 <strong>32,000원</strong></div>\n      <button class=\"ui-btn ui-btn--primary ui-btn--block\">장바구니에 담기</button>\n    </div>\n  </section>\n  ```\n- 본문에 `ui-stack`을 같이 붙여도 자식이 눌리지 않는다(Stack 의 자식은 줄어들지 않는다). 넘치면 본문이 스크롤한다.\n",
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
   "readmeSource": "화면 오른쪽 아래에 떠 있는 대화창과 여는 단추다. 어느 화면에서든 같은 자리에서 열고, 열려 있어도 화면은 그대로 쓸 수 있다.\n\n## 언제 쓰나\n\n- 화면의 자료에 대해 말로 묻는 도우미, 상담·문의 창처럼 하던 일을 떠나지 않고 대화해야 할 때.\n- 대화가 일의 중심인 화면(메신저)은 이 창이 아니라 본문에 `Chat`과 `Composer`를 둔다.\n\n## 마크업\n\n```html\n<button type=\"button\" class=\"ui-chat-launcher\" data-ui=\"chat-launcher\" aria-controls=\"ask\" aria-expanded=\"false\">\n  <img src=\"bot.svg\" alt=\"\">물어보기\n</button>\n\n<section class=\"ui-chat-panel\" id=\"ask\" data-ui=\"chat-panel\" role=\"dialog\" aria-modal=\"false\" aria-labelledby=\"ask-title\" hidden>\n  <header class=\"ui-chat-panel__head\">\n    <img src=\"bot.svg\" alt=\"\">\n    <h2 class=\"ui-chat-panel__title\" id=\"ask-title\">HQ Board에 묻기<span class=\"ui-chat-panel__sub\">모인 자료로만 답합니다</span></h2>\n    <button type=\"button\" class=\"ui-btn ui-btn--ghost ui-btn--sm ui-btn--icon\" data-ui-close aria-label=\"닫기\"><i class=\"ui-icon\" data-icon=\"x\"></i></button>\n  </header>\n  <div class=\"ui-chat\" data-ui=\"chat\" role=\"log\" aria-live=\"polite\" aria-label=\"대화\">\n    <div class=\"ui-chat__intro\">\n      <p>막힌 곳, 할 일, 기획서에 대해 물어보세요.</p>\n      <div class=\"ui-chat__suggest\">\n        <button type=\"button\" class=\"ui-btn ui-btn--secondary ui-btn--sm\" data-chat-suggest>기획 결정을 기다리는 것은?</button>\n      </div>\n    </div>\n  </div>\n  <div class=\"ui-chat-panel__foot\"><form class=\"ui-composer\" data-ui=\"composer\">…</form></div>\n</section>\n```\n\n- 여는 단추(`ui-chat-launcher`)는 알약 모양이다. 떠 있는 단추는 동그란 것으로 보고, 화면의 다른 단추(사각 8)와 구별한다. 창이 열리면 단추는 숨는다.\n- 창은 머리(`__head`, 높이는 상단 막대와 같은 56px) · 대화(`ui-chat`) · 발(`__foot`, `Composer`)이다.\n- 첫 화면은 `ui-chat__intro`: 할 수 있는 일 한 문장과, 눌러서 바로 보내는 예시(`data-chat-suggest`)다.\n\n## 행동\n\n- 여는 단추가 창을 열고 닫는다(`aria-controls`·`aria-expanded`). `Armatura.chatPanel.open(id)`·`close(id)`·`toggle(id)`도 있다.\n- 모달이 아니다. 포커스를 가두지 않고 막도 없다. 창 안에 포커스가 있을 때 Esc가 창을 닫고, 닫으면 여는 단추로 포커스가 돌아간다.\n- 열면 입력 칸에 포커스가 가고 대화의 바닥으로 내려간다.\n- 500px 이하에서는 화면 전체를 덮는다.\n\n## 움직임\n\n- 열 때 오른쪽 아래를 기준으로 `distance-medium` 아래·`scale-medium`·`blur-small`에서 `duration-fast`로 떠오른다. 닫을 때는 `duration-quick`이다.\n\n## 소비자가 주는 것\n\n- 창 이름과, 무엇을 근거로 답하는지 한 문장(`__sub`). 근거 범위를 넘는 약속을 쓰지 않는다.\n- 여는 단추의 얼굴(제품의 마크·캐릭터)과 낱말. 아이콘만 두면 무엇인지 알기 어렵다.\n\n## 하지 말 것\n\n- 한 화면에 떠 있는 창을 둘 이상 두지 않는다.\n- 창이 열린다고 화면을 막지 않는다. 막아야 하는 일이면 `Dialog`다.\n- 오른쪽 상세 서랍과 겹치게 두지 않는다. 서랍이 열려 있으면 소비자가 창을 서랍 왼쪽으로 옮긴다(`right` 값).\n",
   "previewHeight": 720,
   "thumb": true,
   "usedIn": null
  },
  {
   "name": "CommandPalette",
   "group": "Overlays",
   "summary": "⌘K(Ctrl+K)로 여는 검색 대화상자이며, 페이지 이동과 동작 실행을 키보드만으로 끝내게 한다.",
   "readme": true,
   "readmeSource": "⌘K(Ctrl+K)로 여는 검색 대화상자이며, 페이지 이동과 동작 실행을 키보드만으로 끝내게 한다.\n\n## 언제 쓰나\n\n- 화면이 많거나 동작이 메뉴 깊은 곳에 있는 앱에서 어디서나 빠르게 이동하고 실행하게 할 때 쓴다.\n- 한 목록에서 값을 고르는 칸은 `Combobox`다. 페이지 안 검색 결과를 보이는 일은 이 컴포넌트가 아니다.\n- 단축키가 없는 앱에서는 검색 단추를 달아 `data-ui-open`으로 연다. 단축키는 보조 수단이다.\n\n## 마크업\n\n```html\n<dialog class=\"ui-command-palette\" id=\"cp\" data-ui=\"command-palette\" aria-label=\"명령 팔레트\">\n  <div class=\"ui-command-palette__panel\">\n    <div class=\"ui-command-palette__search\">\n      <i class=\"ui-icon\" data-icon=\"magnifying-glass\"></i>\n      <span class=\"ui-command-palette__crumb\" hidden></span>\n      <input class=\"ui-command-palette__input\" placeholder=\"명령이나 페이지 검색\" aria-label=\"명령이나 페이지 검색\">\n    </div>\n    <div class=\"ui-command-palette__list\"></div>\n    <div class=\"ui-command-palette__empty\" hidden></div>\n    <div class=\"ui-command-palette__foot\">…↑↓ 이동 · ↵ 실행 · esc 닫기</div>\n  </div>\n</dialog>\n```\n\n```js\nArmatura.commandPalette.setItems(\"cp\", [\n  { id: \"page-home\", group: \"페이지\", name: \"홈\", hint: \"대시보드\", icon: \"house\", kbd: \"G H\" },\n  { id: \"theme\", group: \"동작\", name: \"테마 바꾸기\", icon: \"palette\", children: [{ id: \"dark\", name: \"어두운 테마\" }] }\n]);\ndocument.getElementById(\"cp\").addEventListener(\"ui-command:run\", e => run(e.detail.id));\n```\n\n### 빈 상태\n\n검색 결과가 없으면 `__empty`에 제목과 한 문장을 채운다. 기본은 「「검색어」와 맞는 결과가 없습니다」 + 「검색어를 바꿔 보세요.」(`copy.md` 빈 상태 틀, 받침에 따라 과·와)다.\n\n- 루트의 `data-empty-title`·`data-empty-text`로 문구를 바꾼다. `{q}`는 검색어 자리다(예: `data-empty-title=\"{q} 문서가 없습니다\"`). `data-empty-text=\"\"`면 설명을 뺀다.\n- `__empty` 안에 `<div class=\"ui-command-palette__empty-actions\">`를 두고 단추를 넣으면 제목·설명 아래에 보인다(`ui-empty__actions`와 같은 가운데 줄). 단추 동작은 소비자가 건다. 자리를 두지 않으면 단추는 없다.\n- 화면 낭독기에는 제목과 설명이 읽힌다.\n\n```html\n<div class=\"ui-command-palette__empty\" hidden>\n  <div class=\"ui-command-palette__empty-actions\">\n    <button type=\"button\" class=\"ui-btn ui-btn--secondary ui-btn--sm\" id=\"cp-clear\">검색어 지우기</button>\n  </div>\n</div>\n```\n- 빈 상태에 `ui-empty`가 붙어도 팔레트 안에서는 위아래 여백이 32px다(`ui-empty` 기본 48px 아님).\n\n## 행동\n\n- 여는 법은 `data-ui-open=\"cp\"` 단추, `Armatura.commandPalette.open(el)`, 그리고 문서 전체에서 듣는 ⌘K·Ctrl+K다. 단축키를 끄려면 `data-shortcut=\"off\"`를 단다.\n- 항목은 `id`, `name`, `group`(묶음 머리), `hint`(보조), `icon`, `kbd`(문자열 또는 배열), `keywords`, `children`을 가진다. 검색은 이름·보조·`keywords`에서 일치를 찾고 일치한 부분을 굵게 보인다.\n- 키보드: ↑↓로 옮기고(끝에서 돈다) Enter로 실행한다. `children`이 있는 항목은 Enter로 하위 목록에 들어가고, 입력이 비었을 때 Backspace로 돌아온다. Esc는 닫는다.\n- 실행하면 `ui-command:run`(`detail.id`, `detail.item`)이 올라오고 팔레트가 닫힌다. 닫히면 연 요소로 포커스가 돌아간다. 팔레트는 `<dialog>`이고 `showModal()`로 열려 뒤 문서는 브라우저가 비활성으로 둔다. 이름은 `<dialog>`의 `aria-label`이다.\n- ARIA는 combobox(입력)와 listbox(목록)이다. 포커스는 입력에 머물고 `aria-activedescendant`가 선택 항목을 가리킨다. 결과 개수는 보이지 않는 `role=\"status\"`로 읽힌다.\n\n## 움직임\n\nDialog와 같다. 열림은 `duration-fast`, `scale-large`에서 1로, `ease-smooth-out`. 닫힘은 `duration-quick`. 막은 투명도만 바뀐다.\n\n## 소비자가 주는 것\n\n`setItems`로 항목, `ui-command:run`을 듣는 처리기. 최근 항목의 순서는 소비자가 정한다.\n\n## 해야 할 것\n\n- 항목 이름은 동사로 시작하는 짧은 말로 쓴다.\n- 자주 쓰는 동작에는 `kbd`로 단축키를 알린다.\n\n## 하지 말 것\n\n- 단축키만 여는 길로 두지 않는다. 단추도 함께 둔다.\n- 폼 입력이나 긴 설명을 항목에 넣지 않는다.\n- 하위 목록을 두 단계보다 깊게 만들지 않는다.\n",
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
   "readmeSource": "우클릭·메뉴 키·길게 누르기로 포인터 자리에 여는 메뉴이며, 모양과 항목은 `Menu`를 그대로 쓴다.\n\n## 언제 쓰나\n\n- 파일·행·카드처럼 개별 대상에 할 수 있는 동작을 보조로 알릴 때 쓴다.\n- 이 메뉴에만 있는 동작을 두지 않는다. 같은 동작을 단추나 `Menu`로도 할 수 있어야 한다.\n- 단추 아래에 여는 목록은 `Menu`다.\n\n## 마크업\n\n```html\n<ul data-ui=\"context-menu\" data-context-menu=\"cm\">\n  <li tabindex=\"0\" data-context-target=\"보고서.pdf\">보고서.pdf</li>\n</ul>\n\n<div class=\"ui-menu ui-context-menu\" id=\"cm\" role=\"menu\" aria-label=\"파일 동작\" popover=\"manual\">\n  <button class=\"ui-menu__item\" role=\"menuitem\" data-value=\"rename\"><span class=\"ui-menu__text\">이름 바꾸기</span><kbd class=\"ui-kbd\">F2</kbd></button>\n  <div class=\"ui-context-menu__sub\">\n    <button class=\"ui-menu__item\" role=\"menuitem\" aria-haspopup=\"menu\" aria-controls=\"cm-sub\"><span class=\"ui-menu__text\">내보내기</span></button>\n    <div class=\"ui-menu ui-context-menu__submenu\" id=\"cm-sub\" role=\"menu\" hidden>…</div>\n  </div>\n  <hr class=\"ui-menu__sep\" role=\"separator\">\n  <button class=\"ui-menu__item ui-menu__item--danger\" role=\"menuitem\">삭제</button>\n</div>\n```\n\n- 영역에 `data-ui=\"context-menu\"`와 `data-context-menu`(메뉴 id)를 단다. 영역 안 어디서든 열린다.\n- 메뉴는 `position: fixed`라서 변형(transform)이 걸린 부모 밖, 되도록 `body` 바로 아래에 둔다.\n\n## 행동\n\n- 우클릭, 포커스된 요소에서 메뉴 키·Shift+F10, 터치 길게 누르기(500ms, 10px 넘게 움직이면 취소)로 연다. 키보드로 열면 첫 항목에 포커스가 간다.\n- 화면 밖으로 나가면 뒤집힌다(오른쪽 끝이면 왼쪽으로, 아래쪽 끝이면 위로). 하위 메뉴는 오른쪽으로 열리고 자리가 없으면 왼쪽으로 열린다.\n- ↑↓·Home·End로 옮기고, →·Enter로 하위 메뉴에 들어가고 ←로 나온다. Esc는 하위 메뉴만, 한 번 더 누르면 메뉴를 닫고 연 요소로 포커스를 돌린다. 바깥을 누르거나 스크롤·창 크기 변경이 있으면 닫힌다.\n- 항목을 고르면 영역에서 `ui-context-menu:select`가 올라온다. `detail`은 `item`, `value`, `checked`, 그리고 어느 요소에서 열었는지 알리는 `target`(가장 가까운 `[data-context-target]`)이다.\n- 명령형: `Armatura.contextMenu.open(영역, x, y, 대상)`, `close(영역)`.\n\n## 움직임\n\nMenu와 같다. 열림은 `duration-fast`, `scale-medium`에서 1로, 포인터 쪽 모서리가 기준이다. 닫힘은 `duration-quick`, 1에서 `scale-tiny`.\n\n## 소비자가 주는 것\n\n영역, 메뉴 마크업, `ui-context-menu:select` 처리기.\n\n## 해야 할 것\n\n- 영역 안 대상은 키보드로 닿게(`tabindex=\"0\"`) 한다.\n- 위험한 동작은 `ui-menu__item--danger`로 맨 아래에 구분선 뒤에 둔다.\n\n## 하지 말 것\n\n- 브라우저 기본 메뉴가 필요한 곳(입력 칸, 링크 복사)을 영역에 넣지 않는다.\n- 하위 메뉴를 두 단계보다 깊게 만들지 않는다.\n",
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
   "readmeSource": "화면을 막고 그 위에 뜨는 대화상자이며, 휴대폰에서는 아래에서 올라오는 시트가 된다.\n\n## 언제 쓰나\n\n- 계속하기 전에 사용자의 결정이 꼭 필요할 때 쓴다: 삭제 확인, 짧은 입력.\n- 되돌릴 수 없는 동작은 확인 대화상자로 한 번 막는다.\n- 그냥 알리는 것은 `Alert`나 `Toast`다. 설명만 필요하면 `Tooltip`이다.\n\n## 마크업\n\n```html\n<button type=\"button\" class=\"ui-btn\" data-ui-open=\"dlg\">프로젝트 삭제</button>\n\n<dialog class=\"ui-overlay\" id=\"dlg\" data-ui=\"dialog\" aria-labelledby=\"dlg-title\" aria-describedby=\"dlg-desc\">\n  <div class=\"ui-dialog\">\n    <div class=\"ui-dialog__head\">\n      <h2 class=\"ui-dialog__title\" id=\"dlg-title\">프로젝트를 삭제할까요?</h2>\n      <button type=\"button\" class=\"ui-dialog__close\" aria-label=\"닫기\" data-ui-close><svg …/></button>\n    </div>\n    <div class=\"ui-dialog__body\" id=\"dlg-desc\">삭제하면 되돌릴 수 없습니다.</div>\n    <div class=\"ui-dialog__foot\">\n      <button class=\"ui-btn ui-btn--secondary\" data-ui-close data-autofocus>취소</button>\n      <button class=\"ui-btn ui-btn--danger\">프로젝트 삭제</button>\n    </div>\n  </div>\n</dialog>\n```\n\n- 변형: `ui-dialog--lg`(폭 720px). 480px 이하에서 시트로 만들려면 오버레이에 `ui-overlay--sheet`를 더한다. 이때 단추는 폭을 나눠 가진다.\n- 부분: `__head`, `__title`, `__close`, `__body`, `__foot`.\n- `form`으로 감싸도 머리·몸·발의 간격이 같다(`.ui-dialog > form`은 `display: contents`). 폼 대화상자는 `<dialog class=\"ui-overlay\" …><div class=\"ui-dialog\"><form method=\"dialog\"><div class=\"ui-dialog__head\">…</div><div class=\"ui-dialog__body\">…</div><div class=\"ui-dialog__foot\">…</div></form></div></dialog>`다. 역할은 `<dialog>`가 갖으므로 `role=\"dialog\"`를 따로 달지 않는다.\n- 제목은 줄이 모자라면 긴 낱말도 꺾어 가로로 넘치지 않는다.\n\n## 행동\n\n- 오버레이는 `<dialog>`이고 `showModal()`로 열린다. 최상위 층(top layer)에 뜨므로 부모의 `overflow`·`z-index`에 잘리거나 가려지지 않는다. 이름(`aria-labelledby`·`aria-describedby`)은 `<dialog>`에 단다.\n- 여는 단추에 `data-ui-open=\"<dialog id>\"`를 단다. 여는 단추에는 스크립트가 `aria-haspopup=\"dialog\"`를 단다.\n- 닫는 단추에 `data-ui-close`를 단다. 막(대화상자 바깥)을 누르거나 Esc를 눌러도 닫힌다. 겹쳐 열려 있으면 맨 위 것만 닫힌다.\n- 열면 첫 포커스를 아래 순서로 정한다. 머리의 닫기 단추(`__close`)는 첫 포커스 후보에서 늘 빠진다. 브라우저는 첫 조작 요소(대개 닫기 단추)로 보내므로 스크립트가 열고 나서 다시 옮긴다.\n  1. `data-autofocus`·`autofocus`가 달린 요소.\n  2. 위험 확인(`role=\"alertdialog\"`이거나 안에 `ui-btn--danger`가 있음)이면 바닥(`__foot`)의 안전한 단추. 위험·주 단추가 아닌 단추(대개 `ui-btn--secondary`의 「취소」「돌아가기」)다. Enter를 잘못 눌러도 되돌릴 수 없는 동작이 일어나지 않는다.\n  3. 본문(`__body`)의 첫 조작 요소(입력 칸 등).\n  4. 바닥의 첫 조작 요소, 그다음 대화상자 자체.\n- 뒤 문서는 브라우저가 비활성(inert)으로 만들어 Tab·클릭·낭독기가 닿지 않는다. 닫으면 연 요소로 포커스가 돌아온다.\n- 열린 동안 문서 스크롤이 멈춘다(CSS `html:has(dialog:modal)`).\n- 명령형: `Armatura.dialog.open(id)`, `Armatura.dialog.close(id)`. 열고 닫힐 때 `ui-dialog:open`·`ui-dialog:close` 이벤트가 오른다(옛 이름 `ui-dialog-open`·`ui-dialog-close`도 함께 오르지만 다음 큰 판에서 빠진다).\n\n## 움직임\n\n- 열림: `duration-fast`, `scale-large`에서 1로, 투명도, `ease-smooth-out`. 막(`ui-overlay`)도 같이 나타난다.\n- 닫힘: `duration-quick`, 1에서 `scale-large`로. `<dialog>`에 `data-state=\"closing\"`이 걸려 막과 대화상자가 함께 사라진 뒤 `close()`된다.\n\n## 소비자가 주는 것\n\n- 제목, 본문, 단추 글자. 위험한 동작의 확인 단추는 동작 이름을 반복하고 `ui-btn--danger`를 쓴다.\n- 위험 동작은 확인 단추에 `ui-btn--danger`를 쓰면 처음 포커스가 저절로 취소 단추로 간다. 취소 단추에 `data-autofocus`를 달아도 같다.\n- 입력 중인 내용이 있으면 막 클릭으로 닫히지 않게 제품이 막는다.\n\n## 해야 할 것\n\n- 단추는 오른쪽 정렬, 주 동작을 맨 오른쪽에 둔다.\n- 제목은 질문이나 동작 이름으로 쓴다.\n\n## 하지 말 것\n\n- 대화상자 위에 대화상자를 겹치지 않는다.\n- 「확인」「예」 같은 단추 글자를 쓰지 않는다.\n- 긴 폼이나 여러 단계 흐름을 담지 않는다. 그럴 때는 화면 하나를 쓴다.\n",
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
   "readmeSource": "화면 오른쪽(기본)·왼쪽·아래에서 들어오는 패널이며, 아래 변형은 휴대폰 시트가 된다.\n\n## 언제 쓰나\n\n- 지금 화면을 두고 대상의 자세한 정보나 긴 폼을 옆에서 다룰 때 쓴다: 상세 보기, 설정.\n- 짧은 확인과 결정은 `Dialog`다. 단추 옆 작은 설정은 `Popover`다.\n\n## 마크업\n\n```html\n<button class=\"ui-btn\" data-ui-open=\"dr1\">설정 열기</button>\n\n<dialog class=\"ui-overlay ui-overlay--drawer\" id=\"dr1\" data-ui=\"drawer\" aria-labelledby=\"dr1-t\">\n  <section class=\"ui-drawer\">\n    <div class=\"ui-drawer__head\">\n      <h2 class=\"ui-drawer__title\" id=\"dr1-t\">프로젝트 설정</h2>\n      <button class=\"ui-drawer__close\" data-ui-close aria-label=\"닫기\"><svg …/></button>\n    </div>\n    <div class=\"ui-drawer__body\">…</div>\n    <div class=\"ui-drawer__foot\">…</div>\n  </section>\n</dialog>\n```\n\n- 변형: `ui-drawer--left`, `ui-drawer--bottom`. 폭은 `--_w`(기본 480px)로 바꾼다. 480px 이하에서는 전체 폭이다.\n- 부분: `__head`, `__title`, `__close`, `__body`(세로 스크롤), `__foot`.\n- 제목은 한 줄 말줄임이라 머리 높이가 늘 `--bar`(56px)다. 긴 제목의 전체 글은 `title`에 둔다. 상단 막대와 선이 어긋나지 않는다.\n- 서랍도 `form`으로 감쌀 수 있다(`.ui-drawer > form`은 `display: contents`).\n- 서랍 몸 안의 `ui-heading--3`은 14px로 내려가 서랍 제목(16px)보다 커지지 않는다.\n\n## 행동\n\n- 여는 단추 `data-ui-open=\"id\"`, 닫는 단추 `data-ui-close`. 막을 누르거나 Esc를 눌러도 닫힌다.\n- 막은 `<dialog>`이고 `showModal()`로 열린다. 이름(`aria-labelledby`·`aria-label`)은 `<dialog>`에 단다. 뒤 문서는 브라우저가 비활성으로 만들고, 닫히면 연 요소로 포커스가 돌아온다.\n- 열리면 `data-autofocus`(또는 `autofocus`)가 달린 요소로 포커스가 간다. 없으면 패널(`ui-drawer`, `tabindex=\"-1\"`) 자체가 포커스를 받고(`preventScroll`, 패널에는 윤곽을 그리지 않는다), 본문(`__body`)은 늘 맨 위(`scrollTop = 0`)에서 시작한다. 본문 아래쪽 조작부로 포커스를 보내 본문이 스크롤된 채 열리거나 그 단추에 포커스 윤곽이 남지 않게 하기 위해서다. Tab 한 번이면 머리의 닫기 단추부터 차례로 간다.\n- 열자마자 입력을 받아야 하는 서랍(편집 폼)은 첫 입력 칸에 `data-autofocus`를 단다.\n- 열린 동안 뒤 화면 스크롤이 막힌다(CSS `html:has(dialog:modal)`).\n- 서랍 위에 서랍은 최대 3단이다. 아래 단은 흐려지고 브라우저가 비활성으로 두며, 위 단이 닫히면 돌아온다.\n- 명령형: `Armatura.drawer.open(id)`, `Armatura.drawer.close(id)`.\n\n## 움직임\n\n- 열림 `duration-slow`, 패널 폭만큼 옆에서(translate 100%), `blur-small`, `ease-smooth-out`. 막은 투명도로 나타난다.\n- 닫힘 `duration-medium`.\n\n## 소비자가 주는 것\n\n- 제목, 본문, 발의 단추. 저장하지 않은 입력이 있을 때 닫을지는 제품이 정한다.\n\n## 해야 할 것\n\n- 저장은 발 오른쪽 맨 끝의 주 단추로 둔다.\n- 서랍 위에 서랍을 열 단추는 아래 서랍 안에 둔다. 상세에서 관련 항목(연결된 결정·근거)을 따라갈 때 쓴다.\n- 쌓이면 아래 단은 위에 쌓인 단 수만큼 24px씩 왼쪽으로 밀려 가장자리가 보이고 흐려진다. 막은 한 번만 깔린다.\n- 둘째 단부터 머리 왼쪽에 「← 아래 단 제목」(`ui-drawer__back`)이 저절로 생긴다. 누르거나 Esc를 누르면 맨 위 단만 닫히고, 포커스는 그 단을 연 요소로 돌아간다.\n\n## 하지 말 것\n\n- 4단 이상 쌓지 않는다.\n- 머리 높이를 바꾸지 않는다. 서랍 머리는 상단 막대와 같은 56px라 화면의 가로선이 이어진다.\n- 한 화면에서 끝나는 짧은 확인을 서랍에 담지 않는다.\n- 서랍 위에 `Dialog`를 겹치지 않는다.\n",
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
   "readmeSource": "링크나 아바타에 포인터를 올리면 뜨는 미리보기 카드이며, 안에 링크와 단추를 둘 수 있다.\n\n## 언제 쓰나\n\n- 이동하기 전에 대상을 미리 보여 줄 때 쓴다: 사람 카드, 문서 요약.\n- `Tooltip`과의 차이: Tooltip은 이름 한 줄만 알리고 포인터를 받지 않는다. HoverCard는 포인터를 받아 안의 링크·단추를 누를 수 있다.\n- 꼭 알려야 하는 정보나 동작은 넣지 않는다. 터치에서는 뜨지 않는다.\n\n## 마크업\n\n```html\n<span class=\"ui-hover-card-anchor\" data-ui=\"hover-card\">\n  <a class=\"ui-link\" href=\"/u/jiwon\">@이지원</a>\n  <span class=\"ui-hover-card\" role=\"dialog\" aria-label=\"이지원 프로필 미리보기\" popover=\"manual\">\n    <span class=\"ui-hover-card__head\"><span class=\"ui-avatar ui-avatar--xl\">이</span>\n      <span class=\"ui-hover-card__who\"><span class=\"ui-hover-card__name\">이지원</span><span class=\"ui-hover-card__meta\">프로덕트 디자이너</span></span></span>\n    <span class=\"ui-hover-card__body\">디자인 시스템을 맡고 있습니다.</span>\n    <span class=\"ui-hover-card__foot\"><a class=\"ui-btn ui-btn--secondary ui-btn--sm\" href=\"/u/jiwon\">프로필 보기</a></span>\n  </span>\n</span>\n```\n\n- 트리거는 앵커의 첫 요소, 카드는 그 바로 뒤에 둔다. 그래야 Tab이 트리거에서 카드 안으로 이어진다. 문단 안에 쓸 수 있도록 카드 부분도 `span`이다.\n- 카드에는 `aria-label`을 단다.\n\n## 행동\n\n- 포인터를 500ms 올리면 뜨고, 벗어난 뒤 200ms가 지나면 닫힌다. 그 사이에 카드로 옮기면 유지된다. `data-open-delay`, `data-close-delay`로 바꾼다.\n- 키보드 포커스가 트리거에 들어오면 바로 뜬다(마우스 클릭으로 생긴 포커스는 제외). 포커스가 앵커 밖으로 나가면 닫힌다.\n- Esc는 닫고, 포인터나 포커스가 나갔다 들어오기 전까지 다시 뜨지 않는다.\n- `(hover: none)` 기기와 터치 포인터에서는 뜨지 않고 링크가 그냥 이동한다.\n- 카드는 `popover`(manual)로 최상위 층에 뜨고 CSS anchor positioning으로 트리거에 붙는다. 아래에 자리가 없으면 위로, 옆이 잘리면 반대쪽으로 CSS가 뒤집는다. 명령형 `Armatura.hoverCard.open(앵커)`, `close(앵커)`, 이벤트 `ui-hover-card:open`.\n\n## 움직임\n\ntransitions.dev 툴팁 계열이다. `duration-quick`, `scale-small`에서 1로, `ease-out`, 닫힘도 같은 값으로 거꾸로.\n\n## 소비자가 주는 것\n\n트리거, 카드 내용, 카드의 `aria-label`.\n\n## 해야 할 것\n\n- 카드 내용은 요약이 끝이다. 자세한 것은 링크로 보낸다.\n- 터치에서도 링크가 이동할 곳을 가진다.\n\n## 하지 말 것\n\n- 카드에서만 할 수 있는 동작을 두지 않는다.\n- 카드 안에 폼이나 긴 목록을 넣지 않는다.\n",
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
   "readmeSource": "단추를 누르면 그 아래에 열리는 동작 목록이다(드롭다운 메뉴).\n\n## 언제 쓰나\n\n- 한 대상에 할 수 있는 동작이 여럿이고 단추를 여러 개 늘어놓기 부담스러울 때 쓴다: 「더보기」, 정렬 기준.\n- 주 동작은 메뉴에 숨기지 않고 단추로 따로 둔다.\n- 폼 값을 고르는 칸은 `Select`다. 설명이나 설정 상자는 `Popover`다.\n\n## 마크업\n\n```html\n<div class=\"ui-menu-anchor\">\n  <button class=\"ui-btn ui-btn--secondary ui-btn--icon\" data-ui=\"menu\" aria-controls=\"m1\" aria-label=\"더보기\">…</button>\n  <div class=\"ui-menu\" id=\"m1\" popover>\n    <button class=\"ui-menu__item\" role=\"menuitem\"><span class=\"ui-menu__text\">이름 바꾸기</span><kbd class=\"ui-kbd\">F2</kbd></button>\n    <hr class=\"ui-menu__sep\" role=\"separator\">\n    <button class=\"ui-menu__item ui-menu__item--danger\" role=\"menuitem\"><span class=\"ui-menu__text\">삭제</span></button>\n  </div>\n</div>\n```\n\n- 부분: `__item`, `__text`, `__check`, `__sep`, `__label`(묶음 머리). 변형: `ui-menu__item--danger`, `ui-menu--end`(오른쪽 정렬).\n- 다른 화면으로 가는 항목은 `<a class=\"ui-menu__item\" role=\"menuitem\" href=\"…\">`로 쓴다. 밑줄은 없다(덩어리째 눌리는 링크).\n- 꺼진 항목은 `disabled`. 체크 항목은 `role=\"menuitemcheckbox\"`·`menuitemradio`와 `aria-checked`를 쓰고 안에 `__check` 칸을 둔다.\n\n## 행동\n\n- 트리거는 `data-ui=\"menu\"`와 `aria-controls`, 메뉴는 `popover` 속성을 가진다. 스크립트가 트리거에 `popovertarget`을 달고 `aria-haspopup`·`aria-expanded`를 맞춘다. 열고 닫기와 바깥 누르기·Esc는 브라우저가 한다.\n- 키보드: 트리거에서 ↓·↑로 열고 첫·끝 항목으로 간다. 열린 뒤 ↑↓·Home·End로 옮기고, Esc는 닫고 트리거로 포커스를 돌린다. Tab은 닫는다.\n- 바깥을 누르면 닫힌다. 항목을 고르면 닫히고 트리거에서 `ui-menu:select`가 올라온다(`detail.item`, `detail.value`, `detail.checked`). 닫힐 때 포커스는 트리거로 돌아가지만, 선택 처리기가 대화상자를 여는 등 포커스를 다른 곳으로 옮겼으면 되돌리지 않는다.\n- 메뉴는 최상위 층에 떠 표·스크롤 상자에 잘리지 않고, CSS anchor positioning으로 트리거에 붙어 스크롤을 따라간다. 아래·오른쪽 자리가 모자라면 CSS가 위·끝 맞춤으로 뒤집는다. 처음부터 끝에 맞추려면 `ui-menu--end`.\n- 명령형: `Armatura.menu.open(트리거)`, `Armatura.menu.close(트리거)`.\n\n## 움직임\n\n- 열림 `duration-fast`, `scale-medium`→1, 투명도, 위쪽 기준. `ease-smooth-out`.\n- 닫힘 `duration-quick`, 1→`scale-tiny`.\n\n## 소비자가 주는 것\n\n- 항목 글자(동사), `data-value`, 단축키 표기. 선택 뒤 할 일은 `ui-menu:select`를 받아 제품이 처리한다.\n\n## 해야 할 것\n\n- 위험한 항목은 `--danger`로 따로 칠하고 구분선 아래에 둔다.\n- 아이콘 단추가 트리거면 `aria-label`을 단다.\n\n## 하지 말 것\n\n- 메뉴 안에 메뉴를 겹치지 않는다.\n- 항목 글자를 「확인」처럼 모호하게 쓰지 않는다.\n- 항목을 흐리게 만들어 꺼짐을 나타내지 않는다. `disabled`를 쓴다.\n",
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
   "readmeSource": "단추 옆에 뜨는 작은 상자이며, 필터 설정이나 짧은 설명을 담는다.\n\n## 언제 쓰나\n\n- 화면을 벗어나지 않고 짧은 설정을 고치거나 설명을 읽게 할 때 쓴다: 필터, 용어 설명.\n- 이름만 알리면 `Tooltip`, 동작 목록이면 `Menu`다. 결정을 강제하면 `Dialog`다.\n\n## 마크업\n\n```html\n<div class=\"ui-popover-anchor\">\n  <button class=\"ui-btn ui-btn--secondary\" data-ui=\"popover\" aria-controls=\"p1\">필터</button>\n  <div class=\"ui-popover\" id=\"p1\" aria-labelledby=\"p1-t\" popover>\n    <h2 class=\"ui-popover__title\" id=\"p1-t\">필터 설정</h2>\n    <div class=\"ui-popover__body\">…</div>\n    <div class=\"ui-popover__foot\">\n      <button class=\"ui-btn ui-btn--primary ui-btn--sm\" data-ui-close>적용</button>\n    </div>\n  </div>\n</div>\n```\n\n- 상자는 `popover` 속성으로 최상위 층(top layer)에 뜨고, CSS anchor positioning으로 트리거에 붙는다. 부모의 `overflow`·`z-index`에 잘리거나 가려지지 않고, 스크롤해도 트리거를 따라간다.\n- 위치: 기본은 트리거 아래·시작 끝. `--top`(위), `--end`(끝에 맞춤)로 바꾸며 함께 쓸 수 있다. 자리가 모자라면 CSS가 반대쪽으로 뒤집는다(`position-try-fallbacks`).\n- 부분: `__title`, `__body`, `__foot`.\n\n## 행동\n\n- 트리거는 `data-ui=\"popover\"`와 `aria-controls`. 스크립트가 트리거에 `popovertarget`을, 상자에 `role=\"dialog\"`를 단다. 열고 닫기는 브라우저가 한다.\n- 키보드(Enter·Space)로 열면 상자 안 첫 조작 요소로, 포인터나 `Armatura.popover.open`으로 열면 상자 자체(`tabindex=-1`, 윤곽 없음)로 포커스가 간다. 그래서 포인터로 연 목록의 첫 행에 초점 링이 서지 않고, Tab 한 번이면 첫 요소로 간다. 닫으면 트리거로 돌아온다. Esc·바깥 누르기는 브라우저(light dismiss)가, `data-ui-close`는 스크립트가 닫는다.\n- 포커스를 가두지 않는다. 뒤 화면은 그대로 쓸 수 있다.\n- 명령형: `Armatura.popover.open(트리거)`, `Armatura.popover.close(트리거)`.\n\n## 움직임\n\n- 열림 `duration-fast`, `scale-medium`→1, 투명도, 기준점은 붙은 쪽(위쪽 또는 아래쪽). `ease-smooth-out`. CSS `@starting-style`로 그린다.\n- 닫힘 `duration-quick`, 1→`scale-tiny`. `display`를 `allow-discrete`로 넘겨 닫히는 동안에도 보인다.\n\n## 소비자가 주는 것\n\n- 제목, 본문, 발의 단추 글자. 적용한 값은 제품이 읽어 화면에 반영한다.\n\n## 해야 할 것\n\n- 폭 320px 안에서 끝나는 내용만 담는다.\n- 값을 바꾸는 상자는 「적용」처럼 동작 이름을 단추에 쓴다.\n\n## 하지 말 것\n\n- 팝오버 안에 긴 폼이나 여러 단계를 넣지 않는다.\n- 팝오버 위에 팝오버를 겹치지 않는다.\n- 꼭 읽어야 하는 경고를 팝오버에만 두지 않는다. `Alert`를 쓴다.\n",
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
   "readmeSource": "아이콘이나 줄인 글자의 이름을 알려 주는 말풍선이다.\n\n## 언제 쓰나\n\n- 글자 없는 아이콘 단추의 이름을 보일 때 쓴다.\n- 줄여 쓴 글자의 전체 이름이나 단축키를 보일 때 쓴다.\n- 중요한 정보나 동작은 넣지 않는다. 터치 화면에서는 보이지 않을 수 있고, 키보드가 아닌 사용자가 놓칠 수 있다. 꼭 알려야 하면 화면에 글로 쓰거나 `Alert`를 쓴다.\n\n## 마크업\n\n```html\n<span class=\"ui-tooltip-anchor\" data-ui=\"tooltip\">\n  <button type=\"button\" class=\"ui-btn ui-btn--ghost ui-btn--icon\" aria-label=\"검색\" aria-describedby=\"tip-search\"><svg …/></button>\n  <span class=\"ui-tooltip ui-tooltip--bottom\" id=\"tip-search\" role=\"tooltip\">검색 <kbd class=\"ui-kbd\">K</kbd></span>\n</span>\n```\n\n- 기본은 앵커 위쪽에 뜬다. 아래쪽은 `ui-tooltip--bottom`.\n- 앵커에 마우스를 올리거나 포커스가 들어오면 CSS가 `duration-micro`(80ms) 기다린 뒤 보인다. 소비자가 켜야 할 때는 `data-open=\"true\"`를 단다.\n- 단축키는 `ui-kbd`로 감싼다.\n- 최대 폭은 240px이고, 한두 줄 안에서 끝낸다.\n\n## 행동\n\n- 보이고 숨기는 것은 CSS(hover·focus-within)가 한다. `data-ui=\"tooltip\"` 스크립트는 둘을 더한다: `aria-describedby` 연결, 그리고 Esc로 닫기(앵커 위에 마우스가 있거나 포커스가 있을 때, 앵커에 `data-dismissed`를 건다). 마우스가 다시 들어오거나 포커스가 다시 오면 풀린다.\n- 마우스를 올려 여는 것은 `(hover: hover)` 기기에서만이다. 손가락 화면에서는 앵커를 눌러 포커스가 앵커 안에 있는 동안(`:focus-within`) 보이고, 다른 곳을 눌러 포커스가 빠지면 닫힌다. 누른 뒤 hover로 남아 있지 않는다.\n\n## 움직임\n\n- 나타남: `duration-micro`(80ms) 기다린 뒤 `duration-quick`, `scale-small`에서 1로, 투명도, `ease-out`.\n- 사라짐: 50ms.\n\n## 소비자가 주는 것\n\n- 짧은 이름 한 줄. 문장 부호 없이 쓴다.\n- 앵커에 `data-ui=\"tooltip\"`을 달면 스크립트가 툴팁 `id`·`role=\"tooltip\"`과 단추의 `aria-describedby` 연결을 보장한다.\n- 아이콘 단추에는 `aria-label`도 단다. 툴팁이 이름을 대신하지 않는다.\n- 가장자리에서 잘리면 `ui-tooltip--bottom`으로 방향을 바꾼다.\n\n## 해야 할 것\n\n- 앵커는 키보드로 닿을 수 있는 요소로 한다.\n- 같은 화면에서 툴팁 문체를 통일한다.\n\n## 하지 말 것\n\n- 툴팁 안에 단추·링크·입력 칸을 넣지 않는다.\n- 꺼진 단추의 이유를 툴팁에만 두지 않는다. 꺼진 단추는 포커스를 못 받을 수 있다.\n- 눈에 띄게 하려고 오래 띄워 두지 않는다.\n",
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
   "readmeSource": "막대·선·스파크라인 차트. 라이브러리 없이 인라인 SVG로 그리고, 색은 `data-1`~`data-8` 토큰이라 테마가 바뀌어도 다시 그리지 않는다.\n\n## 언제 쓰나\n\n데이터가 하는 일로 형태를 먼저 고른다. 색은 그다음이다.\n\n| 읽는 사람이 하려는 일 | 형태 | 이렇게 쓴다 |\n| --- | --- | --- |\n| 지금 값 하나(와 추이) | `Stat` 타일 + 스파크라인 | 한 칸짜리 막대 차트를 만들지 않는다. 숫자가 곧 그림이다 |\n| 항목끼리 크기 비교 | 막대(항목 이름이 길면 가로) | 항목마다 다른 색을 주지 않는다. 한 계열이면 `data-1` 하나다 |\n| 시간에 따른 변화 | 선(`area: true`면 면 채움) | 계열이 둘 이상이면 범례가 항상 붙는다 |\n| 여러 계열을 구분해서 비교 | 묶음 막대, 여러 줄 선 | 4개 이하면 직접 라벨, 5~6개는 범례, 8개가 상한이다 |\n| 부분과 전체 | 누적 막대(`stacked`), 비율은 `type: \"share\"` | 항목이 많거나 이름이 길면 가로로 눕힌다 |\n| 아홉 개 넘게 의미가 있는 분류 | 표 | 색을 더 만들지 않는다. 꼬리는 「기타」로 묶는다 |\n\n- 파이·도넛, 이중 축, 3D는 만들지 않는다. 두 값의 크기가 다르면 차트 둘로 나누거나 같은 시작점(=100)으로 맞춰 한 축에 그린다.\n- 한 계열이 이야기의 중심이면 그 계열만 색을 주고 나머지는 `other`(회색)로 둔다.\n- 차트는 읽는 사람이 값을 비교하라고 있다. 값이 열 개 안팎이고 정확한 수가 중요하면 차트 옆에 표 보기를 켜 둔 채로 쓴다.\n\n## 마크업\n\n선언형이다. 요소에 `data-ui=\"chart\"`를 달고 안에 JSON을 넣는다.\n\n```html\n<div data-ui=\"chart\">\n  <script type=\"application/json\" data-chart-spec>\n    {\"type\":\"bar\",\"title\":\"월별 매출\",\"subtitle\":\"단위: 원\",\"locale\":\"ko-KR\",\n     \"x\":{\"key\":\"month\",\"type\":\"time\",\"format\":\"month\"},\n     \"series\":[{\"key\":\"sub\",\"label\":\"구독\"},{\"key\":\"ads\",\"label\":\"광고\"}],\n     \"y\":{\"format\":\"currency\"},\n     \"data\":[{\"month\":\"2026-01\",\"sub\":182000000,\"ads\":96000000}, …]}\n  </script>\n</div>\n```\n\n스크립트에서는 `Armatura.chart.render(el, spec)`다. 다시 그리려면 `Armatura.chart.update(el, { texture: true })`처럼 바꿀 것만 준다. 둘 다 `{ update, destroy }`를 돌려준다.\n\n## spec\n\n| 키 | 값 | 뜻 |\n| --- | --- | --- |\n| `type` | `\"bar\"` · `\"line\"` · `\"sparkline\"` · `\"share\"` | `share`는 `bar` + `stacked: \"percent\"` + 가로의 줄임말이다 |\n| `title` · `subtitle` | 글자 | 제목은 차트의 이름이다. 계열이 하나면 범례 대신 제목이 이름을 말한다 |\n| `data` | 객체 배열 | 한 행이 x 한 칸이다. 값이 없으면 `null`(선은 끊긴다) |\n| `x` | `{ key, type, format, label }` | `type`은 `\"time\"`(날짜 문자열 `2026-01`·`2026-01-31`·밀리초) · `\"category\"` · `\"linear\"`. `format`은 time에서 `\"month\"`(1월·Jan) · `\"ym\"` · `\"year\"` · `\"long\"`, 기본은 `10-15`. 함수도 된다 |\n| `series` | `[{ key, label, other, role }]` | 순서가 곧 색이다(1번 `data-1`). `other: true`와 아홉째부터는 `data-other`. `role: \"current\"`는 지금 계열이라 `key` 색, `role: \"comparison\"`은 비교 계열이라 `data-other`(회색)다. 계열이 하나뿐이면 `role: \"current\"`여도 `data-1`이다. 빼면 첫 행의 숫자 열로 만든다 |\n| `partialFrom` | x 값 | 이 x 값부터 끝까지를 끝나지 않은 구간(집계 중)으로 그린다. 행마다 `partial: true`를 달아도 된다 |\n| `data[].note` · `data[].tone` | 글자 · `\"danger\"` `\"warning\"` `\"success\"` `\"info\"` | 상태 글자. 막대 값 라벨 뒤에 「 · note」를 tone 글자색(`danger-text` 등) 600으로 붙이고, 툴팁 제목에도 붙인다. 막대 색은 바꾸지 않는다 — 차트의 상태는 색이 아니라 글자로 알린다. 예: `{ cat: \"의료\", amount: 380000, note: \"예산 넘음\", tone: \"danger\" }` |\n| `highlight` | x 값 | 계열이 하나인 막대 차트에서 이 x 값의 막대 하나만 `key` 색으로 칠한다(오늘·선택된 막대). 계열이 여럿이거나 누적·선 차트에서는 무시한다 |\n| `y` | `{ format, min, max, currency, unit }` | `format`은 `\"number\"` · `\"compact\"` · `\"percent\"`(값은 0.256 꼴 비율) · `\"currency\"`. 줄임은 `Armatura.format.compact`다 |\n| `stacked` | `true` · `\"percent\"` | 누적. `\"percent\"`는 한 칸을 100%로 맞춘다 |\n| `horizontal` | `true` | 가로 막대 |\n| `area` | `true` | 선 아래를 계열 색 10% 옅은 면으로 채운다(0부터 시작) |\n| `texture` | `true` | 45°·135° 빗금으로도 계열을 구분한다 |\n| `table` | `false` | 차트/표 전환을 뺀다 |\n| `hover` | `false` | 툴팁·십자선·키보드 읽기를 끈다 |\n| `locale` | `\"ko-KR\"` · `\"en-US\"` | 줄임 단위와 날짜 꼴. 기본은 `<html lang>` |\n| `height` | 숫자(px) | 축 글자 자리까지 포함한 높이. 기본 240, 스파크라인 32 |\n| `summary` | 글자 | 화면 낭독기용 요약. 없으면 제목·범위·가장 큰 값으로 만든다 |\n\n## 모양\n\n- 막대 상수: 두께는 칸의 60%이고 20px 이하, 값 쪽 끝만 2px 둥글고 기준선에 붙은 쪽은 네모다. 그렇게 잰 두께가 8px보다 가늘면(390px의 30일 막대 등) 칸의 70%·모서리 0으로 그리고 막대에 `is-thin`을 단다. 묶음 막대와 누적 조각 사이에는 2px 바탕색 틈이 있다. 막대 테두리는 그리지 않는다.\n- 선은 2px, 점은 지름 8px에 바탕색 2px 고리가 붙는다. 점은 항목이 12개 이하일 때 모든 점에, 아니면 마지막 점에만 찍는다.\n- 격자선은 판 안의 선이라 `border-subtle` 실선(점선 없음), 기준선만 `border-strong`, 눈금 글자는 `text-3`이다. 제목은 절 제목 글자(`type-section-title`, 좁은 폭 17px)다.\n- 그림 영역에 좌우 안쪽 여백이 없다. 세로축 눈금 글자(가로 막대는 범주 이름)가 왼쪽 끝, 곧 제목 시작선에서 시작하고 판은 오른쪽 끝(쪽 여백선)까지 간다.\n- 그림 폭이 400px보다 좁으면 x축 눈금을 5개 이하로 솎는다. 마지막(가장 최근) 눈금이 남게 끝에서부터 센다. 막대와 점은 모두 그린다. 양 끝 눈금 글자가 그림 밖으로 넘치면 끝에 붙여 정렬해 쪽 여백을 넘지 않는다. 눈금은 1·2·5 계열이고 축은 한 쪽뿐이다.\n- 글자(값·라벨·범례)는 글자 토큰만 쓴다. 계열 색은 범례와 툴팁 옆의 작은 표지에만 있다.\n- 막대 값은 끝에 쓰되, 한 계열이거나 누적 합계일 때 항목이 12개 이하이고 글자가 들어갈 자리가 있을 때만 쓴다. 자리가 없으면 쓰지 않고 툴팁과 표가 맡는다.\n- 가로 막대(계열 하나, 누적 아님)는 그림 폭이 480px보다 좁으면 축을 그리지 않고 행마다 이름·값을 막대 위 한 줄(이름 왼쪽, 값 오른쪽)로 올린다. 막대는 폭 전체를 쓰고 두께 12px다. 이름과 막대 사이는 4px, 막대와 다음 이름 사이는 16px다.\n- 막대 끝 값이 다음 격자선 위에 걸치면(「38만원」과 40만 선) 격자선을 그 값 상자만큼 끊어 그린다. 바탕을 칠하지 않으므로 판 색과 테마에 상관없이 맞다.\n- 차트가 놓인 바탕색은 `ui-chart`의 `--_surface`다. 값 이름표 글자 둘레선, 점 둘레 고리, 집계 중 막대 섞임색이 이 값을 쓴다. 기본은 본문 바탕 `bg`다. 카드·통계 칸(`ui-stat`)·앱 틀 상세(`ui-app-shell__detail`) 안은 `surface`, 대화상자·서랍·바닥 시트·팝오버·호버 카드 안은 `surface-raised`, `ui-card--sunken` 안은 `surface-sunken`, `ui-card--product` 안은 `bg`다. 600px 미만 이어 붙인 통계 띠(`ui-stat-group--joined`)의 칸 안은 칸 바탕(`--_cell-bg`, `bg`)을 따른다. 이 목록에 없는 면(제품이 칠한 바탕) 위에 차트를 두면 그 요소에 `.ui-chart { --_surface: 그 바탕색 }`을 둔다. 값이 바탕과 다르면 어두운 테마에서 이름표와 점마다 다른 색 테두리가 보인다.\n- 선 끝 이름이 그려지면 범례는 같은 말을 되풀이하므로 숨긴다.\n- 선 끝 이름은 계열이 2~4개일 때 쓴다. 가장 긴 이름의 폭을 재서 그만큼 오른쪽 여백을 늘리고, 그러고도 그림 폭이 60%(최소 160px) 남으면 그린다. 넓은 화면과 390px에 같은 규칙이다. 자리가 없으면 쓰지 않고 범례(계열이 둘 이상이면 늘 있다)가 대신한다.\n- 끝 점끼리 14px 안에 붙으면 이름을 위아래로 벌려 놓는다(그림 위아래 4px까지). 벌릴 자리도 없으면 전부 접고 범례와 툴팁에 맡긴다.\n\n- 끝나지 않은 구간(이번 달처럼 아직 집계 중인 칸)은 막대를 계열색 30%(`color-mix(in oklab, 계열색 30%, 면 색)`) 채움에 계열색 1.5px 테두리로, 선을 `4 3` 점선으로 그린다. 막대가 `is-thin`이면 테두리 없이 55% 채움이다. 섞는 공간은 `oklab`이라 색상각이 그대로다(`oklch`로 섞으면 파랑이 분홍으로, 체리가 보라로 돈다). 체리(`key`)는 그 막대가 `highlight`일 때만 나온다. 그 구간의 점은 속이 빈 고리다. 선은 바로 앞 확정 점부터 점선이 된다. 비교 계열(`role: \"comparison\"`)은 이미 끝난 기간의 값이라 그 구간에서도 실선이다. 툴팁과 표 보기의 x 이름 뒤에 「(집계 중)」이 붙는다. 390px에서도 모양이 같다.\n\n## 지금 계열과 비교 계열\n\n`key`(체리) 색은 차트 하나에 한 곳만 쓴다. 비교 계열이 함께 있을 때의 지금 계열 하나, 또는 막대 하나다(저장소 README의 `key` 규칙). 「이번 달 대 지난달」, 「올해 대 작년」처럼 두 계열을 겹칠 때 지금 계열에 `role: \"current\"`를, 기준 계열에 `role: \"comparison\"`을 단다.\n\n```json\n{ \"type\": \"line\", \"title\": \"일별 매출\", \"partialFrom\": \"2026-12-06\",\n  \"x\": { \"key\": \"d\", \"type\": \"time\" },\n  \"series\": [{ \"key\": \"now\", \"label\": \"이번 달\", \"role\": \"current\" },\n             { \"key\": \"prev\", \"label\": \"지난달\", \"role\": \"comparison\" }],\n  \"data\": [{ \"d\": \"2026-12-01\", \"now\": 120, \"prev\": 98 }] }\n```\n\n- `role: \"current\"`는 한 차트에 하나만 둔다. 둘 이상이면 무엇이 지금인지 다시 모호해진다.\n- 계열이 하나뿐인 막대·선·스파크라인은 `role: \"current\"`를 달아도 `data-1`로 그린다. 견줄 계열이 없으면 「지금」을 따로 드러낼 까닭이 없고, 막대 30개나 선 전체가 체리로 칠해지면 화면이 진해진다.\n- 한 계열 막대 차트에서 오늘·선택된 칸 하나를 짚으려면 `highlight`에 그 x 값을 준다. 그 막대만 `key`이고 나머지는 `data-1`이다. 아직 집계 중인 오늘이면 `partialFrom`과 함께 써서 옅은 체리 막대가 된다.\n\n```json\n{ \"type\": \"bar\", \"title\": \"하루 주문 수\", \"x\": { \"key\": \"day\", \"type\": \"time\" },\n  \"series\": [{ \"key\": \"orders\", \"label\": \"주문\" }],\n  \"partialFrom\": \"2026-12-06\", \"highlight\": \"2026-12-06\",\n  \"data\": [{ \"day\": \"2026-12-05\", \"orders\": 42 }, { \"day\": \"2026-12-06\", \"orders\": 17 }] }\n```\n\n- 기존 `other: true`도 그대로 회색이다. 「기타」로 합친 꼬리는 `other`, 비교 기준선은 `role: \"comparison\"`으로 써서 뜻을 나눈다.\n\n## 읽는 법\n\n- 선은 세로 십자선이 가까운 항목에 붙고 툴팁이 그 항목의 모든 계열을 보인다. 막대는 막대마다(누적은 한 칸마다) 툴팁이 뜨고 누른 막대가 살짝 밝아진다. 누르는 영역은 표시보다 넓다.\n- 툴팁 값은 줄여서(`12.3K`, `1.2억`) 크게, 정확한 값은 옆에 작게 쓴다. 줄여도 같으면 한 번만 쓴다.\n- 차트 영역은 Tab으로 들어가고 ←→(가로 막대는 ↑↓도) 방향키로 항목을 옮기며 Home·End·Esc가 된다. 옮길 때마다 값이 화면 낭독기로 읽힌다.\n- 머리의 「차트/표」 전환은 같은 데이터의 표(`Table`)를 보인다. 툴팁이 못 보여 주는 값은 늘 표에서 읽을 수 있다.\n- 범례 단추를 누르면 그 계열이 꺼지고 켜진다. Shift+누름은 그 계열만 남긴다. 남은 계열의 색은 바뀌지 않으며, 마지막 하나는 끌 수 없다.\n\n## 색\n\n- 계열 색은 `data-1`~`data-8` 고정 순서다. 필터로 줄여도 번호를 다시 매기지 않는다(색은 개체를 따른다). 9개째부터는 색을 만들지 않고 `data-other`를 쓴다. 꼬리는 데이터에서 미리 「기타」로 합친다.\n- 밝은 테마에서 aqua(3)·yellow(4)·magenta(5)는 흰 바탕 3:1에 못 미친다. 그래서 4개 이하는 끝 라벨, 모든 값은 표 보기·툴팁으로 읽게 둔다. 5개 이상을 한 차트에 쓰면 이 보완이 필요하다.\n- 4개 이상이면 노랑과 주황이 같은 화면에 놓인다. 선·막대처럼 이웃끼리만 닿는 형태에서만 쓴다. 점이 흩어지는 형태(산점도)에는 3계열이 한계라서 이 컴포넌트에 넣지 않았다.\n- 상태 색(`success` 등)은 차트 계열로 쓰지 않는다. 좋고 나쁨이 뜻인 계열만 상태 색이고, 그때는 아이콘과 글자를 같이 쓴다.\n\n## 접근성과 움직임\n\n- 색만으로 계열을 구분하지 않는다. 범례가 항상 있고, `texture: true`면 45°·135° 빗금이 더해진다. 인쇄나 색약 사용자를 위한 선택 옵션이며 기본은 꺼짐이다. 가로세로 빗금은 격자처럼 읽혀 쓰지 않는다. 점선은 끝나지 않은 구간에만 쓴다.\n- 차트는 `role=\"figure\"`, 영역은 `role=\"group\"`이며 요약 문장이 `aria-describedby`로 이어진다. 요약은 형태·항목 수·범위·가장 큰 값을 말한다.\n- 데이터를 읽는 그림이라 처음 그릴 때도 값이 바뀔 때도 움직이지 않는다. 막대의 밝기 변화만 `duration-quick`이다.\n- 폭이 바뀌면 `ResizeObserver`가 다시 그린다. 좁아지면 눈금을 줄이고, 라벨은 돌리지 않고 건너뛰거나 `…`로 줄인다(줄인 글자는 `title`에 전체가 있다). 390px에서도 가로로 넘치지 않는다.\n- 높이를 따로 주면 축 글자 자리까지 포함한 높이다. 안쪽에 세로 스크롤이 생기지 않는다.\n\n## 스파크라인\n\n`type: \"sparkline\"`은 축·격자·범례·제목이 없는 선 하나다. 첫 계열만 그리고 마지막 점에 점을 찍는다. `Stat` 안에서는 `ui-stat__spark` 요소에 달아 쓴다. 마우스를 올리거나 방향키로 옮기면 그 시점의 값이 위로 뜬다. `title`은 화면에 보이지 않고 낭독용 이름이 된다. 선 색은 `data-1`이다. 계열이 하나라 `role: \"current\"`를 달아도 `key`가 되지 않는다.\n\n## 소비자가 주는 것\n\n- 데이터 배열, 계열 이름(「구독」), 단위(`y.unit`·부제의 「단위: 원」), 제목. 줄임·눈금·색은 차트가 정한다.\n- 지금 값 하나는 `Stat`이 맡는다. 하나짜리 차트를 만들지 말 것.\n\n## 해야 할 것\n\n- 제목에 무엇을 얼마 동안 센 것인지 쓴다(「월별 매출」). 단위는 부제에 쓴다.\n- 계열이 많으면 데이터에서 꼬리를 「기타」(`other: true`)로 합친다.\n- 막대 차트는 0에서 시작한다. `y.min`은 선에만 먹는다.\n\n## 하지 말 것\n\n- 한 계열 막대에 값 크기대로 색을 입히지 않는다. 길이가 이미 크기를 말한다.\n- 계열 색으로 글자를 쓰지 않는다. 노랑·청록은 글자로 읽히지 않는다.\n- 값을 모든 점 위에 쓰지 않는다. 끝점·최댓값처럼 이야기가 있는 곳만 쓴다.\n- 파이·도넛·이중 축·3D를 만들지 않는다.\n",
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
   "readmeSource": "`Table`에 정렬·검색·선택·쪽 나눔·열 보이기를 얹은 데이터 표. `data-ui=\"datatable\"` 하나로 도구 막대, 일괄 동작 막대, 표, 발이 함께 움직인다.\n\n## 언제 쓰나\n\n- 행이 20개를 넘거나, 사용자가 찾고·고르고·한꺼번에 처리해야 할 때 쓴다.\n- 읽기만 하는 짧은 표는 `Table`로 충분하다.\n- **클라이언트 모드(기본)**는 행이 수천 개 안쪽일 때, **서버 모드**(`data-mode=\"server\"`)는 수천 개를 넘거나 서버가 정렬·검색을 맡을 때 쓴다.\n\n## 마크업\n\n```html\n<div class=\"ui-datatable\" data-ui=\"datatable\" data-size=\"20\">\n  <div class=\"ui-datatable__head\">\n    <div class=\"ui-datatable__toolbar\">\n      <div class=\"ui-input-wrap ui-datatable__search\">…<input class=\"ui-input ui-input--sm\" type=\"search\" data-dt=\"search\"></div>\n      <div class=\"ui-datatable__filters\"><button class=\"ui-tag ui-tag--filter\" aria-pressed=\"false\"\n        data-dt-filter data-col=\"role\" data-value=\"관리자\">관리자</button></div>\n      <div class=\"ui-datatable__tools\">열 Menu(<code>data-dt-columns</code>) · 행 높이 분할 단추 · 주 동작</div>\n    </div>\n    <div class=\"ui-datatable__bulk\">\n      <span class=\"ui-datatable__count\"><span data-dt=\"count\">0</span>개 선택됨</span>\n      <button data-action=\"export\">내보내기</button> <button data-dt=\"clear\">선택 해제</button>\n    </div>\n  </div>\n  <div class=\"ui-table-wrap ui-table-wrap--scroll\"><table class=\"ui-table\">\n    <thead>… <th data-col=\"name\" data-type=\"text\" aria-sort=\"none\">…</th></thead>\n    <tbody><tr data-key=\"u1\"><td data-col=\"name\" data-value=\"김하늘\">…</td></tr></tbody>\n  </table></div>\n  <div class=\"ui-datatable__foot\">\n    <span data-dt=\"range\"></span> <select data-dt=\"size\">…</select> <nav class=\"ui-pagination\" data-dt=\"pagination\"></nav>\n  </div>\n  <div class=\"ui-sr-only\" role=\"status\" aria-live=\"polite\" data-dt=\"live\"></div>\n</div>\n```\n\n- 행은 `tr[data-key]`, 열 칸은 `data-col`. 정렬값은 `data-value`(없으면 글자)이고, 열 머리의 `data-type`(`text`·`number`·`date`)으로 비교 방식을 정한다. 숫자·날짜는 숫자로, 글자는 `localeCompare('ko')`로 비교한다.\n- 열 보이기 메뉴 항목은 `role=\"menuitemcheckbox\"`와 `data-value=\"<열 이름>\"`이다. 행 높이는 `ui-tabs--segmented` 탭에 `data-density`(`compact`·`default`·`comfortable`)를 단다.\n- 펼침 행은 `tr.ui-table__detail[data-detail-for=\"<key>\"]`, 열 수 있는 행은 `data-href`나 `data-open`(또는 감싸개에 `data-row-open`)이다.\n\n## 행동\n\n| 이벤트(감싸개에서 올라옴) | `detail` |\n| --- | --- |\n| `ui-datatable:select` | `{ keys }` |\n| `ui-datatable:bulk` | `{ action, keys }` |\n| `ui-datatable:open` | `{ key, row, href }`(`data-href`가 있고 취소하지 않으면 이동) |\n| `ui-datatable:sort` · `search` · `page` · `filter` | 서버 모드만. `{ key, dir }` · `{ q }` · `{ page, size }` · `{ filters }` |\n\n- API: `Armatura.datatable.setRows(el, html, { total })`, `setLoading(el, on)`, `getSelection(el)`, `clearSelection(el)`, `setCurrent(el, key)`, `refresh(el)`. 클라이언트 모드에서도 `setRows`는 데이터를 통째로 바꾼다.\n- 서버 모드는 정렬·검색·쪽당 개수가 바뀌면 쪽이 1로 돌아간다고 본다. 기다리는 동안 소비자가 `setLoading(el, true)`를 부르고, 결과를 `setRows`로 넣으면 풀린다.\n- 선택은 쪽을 넘어도 `key`로 유지된다. 머리의 전체 선택은 현재 쪽 기준이고 일부면 `indeterminate`다.\n- 키보드: 정렬 머리는 Enter·Space다. 열 수 있는 행은 roving tabindex로 하나만 탭 순서에 든다(`tabindex=\"0\"`, 나머지 `-1`). 행에 초점이 있을 때 ↑↓는 이전·다음 행, Home·End는 처음·끝 행으로 옮기고, Enter는 연다. 행 안의 입력 칸·단추에서 누른 화살표는 가로채지 않는다. 다시 그린 뒤에도 포커스는 같은 컨트롤에 남는다.\n- 상세를 따라 바꾸기: 열린 행을 `Armatura.datatable.setCurrent(el, key)`로 표시하면 그 행에 `aria-current=\"true\"`가 붙는다. 표시가 있는 동안 ↑↓로 초점을 옮기면 옮겨 간 행으로 `ui-datatable:open`이 다시 난다. 상세를 닫으면 `setCurrent(el, null)`로 지운다. 모달 서랍처럼 닫힌 뒤 다시 뜨면 안 되는 상세는 서랍이 열린 동안만 표시하고 닫을 때 지운다. 표시된 행은 고른 행과 같은 옅은 바탕(`--accent-soft`)에 첫 칸 왼쪽 2px 막대(`--accent`)가 붙는다. 쌓기 모드에서는 행 왼쪽에 같은 막대가 붙는다.\n- 화면 낭독: `aria-live` 영역이 「이메일 오름차순 정렬」「37건 중 3개 선택됨」「검색 결과 4건」을 읽는다.\n\n## 움직임\n\n- 선택이 생기면 도구 막대와 일괄 동작 막대가 글자 바꿈처럼 바뀐다: `duration-quick`, `distance-micro`, `blur-small`, `ease-in-out`.\n- 행은 움직이지 않는다. 정렬·검색·쪽 넘김에 애니메이션이 없다.\n\n## 소비자가 주는 것\n\n- 행 `data-key`, 열 `data-col`, 표 이름(`caption`), 선택 체크박스의 `aria-label`.\n- 서버 모드: 총 건수와 정렬·검색·쪽 처리, 불러오는 중 표시.\n- 일괄 동작·행 동작의 실제 처리와 확인 대화상자.\n\n## 해야 할 것\n\n- 숫자·날짜 열에는 `data-value`(숫자)를 준다.\n- 빈 결과에는 검색어와 「검색 지우기」를 보인다(스크립트가 그린다).\n\n## 하지 말 것\n\n- 가상 스크롤과 열 너비 끌기는 이 시스템에 없다. 필요하면 TanStack Table 같은 라이브러리에 `ui-table` 클래스만 입혀 쓴다.\n- 행이 수천 개를 넘는데 클라이언트 모드로 쓰지 않는다.\n- 일괄 막대를 따로 띄우지 않는다. 선택하면 도구 막대 자리에서 바뀐다.\n\n## 좁은 폭\n\n표 감싸개(`ui-table-wrap`) 폭이 600px보다 좁으면 행을 2~3줄 목록 모양으로 쌓는다(기본 `data-narrow-layout=\"stack\"`). 스크립트가 표에 `ui-table--stack`, 감싸개에 `ui-table-wrap--stack`을 달고, 모양은 `Table`의 쌓기 규칙이 그린다. 390px 휴대폰에서는 1행에 이름과 상태·금액, 2행에 나머지 값이 「 · 」로 이어진다. 가로 스크롤과 고정 열은 이 폭에서 꺼진다.\n\n열마다 자리는 열 머리 `th[data-narrow]`로 고른다. 스크립트가 같은 열의 칸(`td`)에 값을 옮겨 단다. 칸에 직접 단 `data-narrow`가 머리 값보다 먼저다.\n\n| 값 | 자리 | 머리에 값이 없을 때 고르는 열 |\n| --- | --- | --- |\n| `title` | 1행 왼쪽, 남은 폭을 다 쓴다 | 첫 글자 열(`data-col`이 있고 `ui-table__num`이 아닌 열) |\n| `end` | 1행 오른쪽, 한 줄 | 숫자 열(`ui-table__num`), 동작 열, `data-col`이 없는 열(펼침) |\n| `meta` | 2행, 「 · 」로 이은 한 줄(`type-body-sm`, `text-2`) | 나머지 열 |\n| `hide` | 숨김 | — |\n\n- 열 머리는 화면에서만 숨고(`sr-only` 방식) 화면 낭독기에는 남는다. 이 폭에서 정렬 단추는 보이지 않는다.\n- 행 여백은 `space-12` `space-16`, 행 최소 높이는 44px다. `[data-collapse]` 칸은 숨는다.\n- 선택 열은 평소 숨고, 일괄 동작 중(`data-bulk=\"true\"`)이거나 바깥 요소(`ui-datatable`)에 `data-narrow-select`를 단 동안만 1행 맨 앞에 나온다. 선택 칸은 행 왼쪽의 44×44px 누를 자리이고 체크 상자(18px)는 그 가운데다. 체크 상자 왼쪽이 글자 시작선(16px)에 온다.\n- 쌓인 행 사이 선은 `border-subtle`이다(Table의 쌓기 규칙). 좁은 폭에서 고르기를 쓰는 화면은 「고르기」 단추로 `data-narrow-select`를 켠다.\n- 상태와 금액을 1행에 함께 두려면 상태 열 머리에 `data-narrow=\"end\"`를 단다. 기본값으로는 상태가 2행 meta로 간다.\n- 이전 동작(표를 가로로 밂)이 필요하면 바깥 요소(`ui-datatable`)에 `data-narrow-layout=\"scroll\"`을 단다. 스크립트가 `ui-datatable--scroll`을 달고 쌓기 수식어를 달지 않는다.\n- 도구 줄은 같은 폭에서 검색 칸이 한 줄을 다 쓰고, 도구(`__tools`)는 다음 줄 오른쪽에 붙는다. 검색 글자는 16px라 초점이 가도 휴대폰 화면이 확대되지 않는다.\n- 390px 캡처에서 볼 것: 가로 스크롤 막대가 없는가, 1행 오른쪽 값이 한 줄인가, 2행 첫 값 앞에 「·」가 붙지 않았는가, 행에 초점을 두고 ↑↓로 옮길 때 초점 링이 행 안쪽에 그려지는가.\n\n## 도구 줄\n\n- 도구 줄(`__toolbar`) 안의 입력·선택 상자·단추·분할 단추는 모두 `control-sm`(32px)이다. 손가락 화면과 600px 미만 화면에서는 도구 줄·일괄 동작 줄·바닥 줄의 컨트롤이 모두 44px다.\n- 600px 미만 화면의 바닥 줄은 건수 글자(`__range`)를 빼고 「이전 · 1 / 7 · 다음」만 가운데 둔다.\n\n## 좁은 폭과 넘침\n\n- 펼친 상세 행 안의 하위 표(`tr.ui-table__detail > td > .ui-table`)는 부모 표의 열 폭을 쓴다. 하위 표의 열을 부모의 보이는 열에 끝에서부터 하나씩 맞추고, 남은 앞쪽 부모 열은 하위 표 첫 열로 합친다. 첫 칸 글자는 부모 이름 열 시작선만큼 들여 쓴다. 부모 열 폭이 바뀌면(창 크기, 열 숨김) 다시 맞춘다.\n- `aria-sort`가 달린 머리에 정렬 단추가 없으면 스크립트가 `ui-table__sort` 단추와 위·아래 화살표를 만든다. 정렬 중인 머리는 화살표 하나가 늘 보이고 글자 굵기는 다른 머리와 같다.\n- 바닥 줄은 「건수 요약」과 「쪽당 개수 + 쪽 넘김」 두 덩어리다. 바닥 줄이 560px보다 좁으면 쪽당 개수를 숨기고, 쪽 넘김은 쪽 번호 목록 대신 「3 / 60」 위치와 이전·다음만 한 줄로 보인다.\n- 쪽이 하나뿐이면 쪽 넘김을 숨긴다(`hidden`). 건수 요약은 남는다. 600px 미만 화면에서도 이때는 건수 글자가 보인다.\n",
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
   "readmeSource": "목록·표 위의 도구 한 줄이다. 찾기·거르기·정렬과 동작을 성격별로 묶고, 묶음 사이를 간격으로 갈라 「무엇을 보고 있나」와 「무엇을 할 수 있나」가 섞이지 않게 한다.\n\n## 언제 쓰나\n\n- 표·목록·카드 묶음 위에서 검색, 필터 칩, 정렬, 내보내기 같은 동작을 한 줄에 둘 때.\n- 글 서식처럼 아이콘 단추가 이어지는 편집 도구는 `Toolbar`다.\n\n## 마크업\n\n```html\n<div class=\"ui-section__header\">\n  <h3 class=\"ui-section__title\">열린 할 일 <span class=\"ui-section__count\">83</span></h3>\n</div>\n<div class=\"ui-filter-bar\" role=\"group\" aria-label=\"할 일 도구\" data-ui=\"filter-bar\">\n  <div class=\"ui-input-wrap ui-filter-bar__search\"><i class=\"ui-icon\" data-icon=\"magnifying-glass\"></i><input class=\"ui-input ui-input--sm\" type=\"search\" aria-label=\"할 일 찾기\"></div>\n  <div class=\"ui-tag-group ui-filter-bar__group\" role=\"group\" aria-label=\"상태\" data-narrow=\"sheet\">\n    <button type=\"button\" class=\"ui-tag ui-tag--filter\" aria-pressed=\"true\" data-default>전체 <span class=\"ui-tag__n\">83</span></button>\n    <button type=\"button\" class=\"ui-tag ui-tag--filter\" aria-pressed=\"false\">막힘 <span class=\"ui-tag__n\">29</span></button>\n  </div>\n  <div class=\"ui-filter-bar__actions\">\n    <button type=\"button\" class=\"ui-btn ui-btn--secondary ui-btn--sm\"><i class=\"ui-icon\" data-icon=\"export\"></i><span class=\"ui-filter-bar__action-label\">내보내기</span></button>\n  </div>\n</div>\n```\n\n- 묶음은 셋이다: 찾기(`__search`), 거르기·정렬(`__group`, 칩끼리 4px), 동작(`__actions`). 묶음 사이는 16px다.\n- 동작 묶음은 `margin-left: auto`로 오른쪽 끝에 붙는다. 거르기 칩과 같은 줄에 있어도 맥락이 다르다는 것을 자리로 말한다.\n- 정렬처럼 이름이 필요한 묶음은 앞에 `ui-filter-bar__label`(「정렬」)을 둔다. 거르기와 정렬 사이를 더 갈라야 하면 `<hr class=\"ui-filter-bar__sep\">`(세로 1px)을 둔다.\n- 절 제목과 한 줄에 둘 때는 제목 바로 뒤에 둔다. 제목과 24px 떨어진다.\n- 한 줄 안의 컨트롤은 높이와 글자가 같다. 바가 줄 안의 `ui-input`·`ui-select`·`ui-btn`·`ui-segmented`·칩·복합 입력 칸(MultiSelect 등)을 `control-sm`(32px) 높이와 `body-sm`(13px) 글자로 맞추므로 `--sm` 수식어를 빠뜨려도 섞이지 않는다.\n- 손가락 화면(`pointer: coarse`)과 600px 미만 화면에서는 바가 `control-sm`을 44px로 올려 줄 안의 모든 컨트롤이 44px다. 「필터 N」 단추·검색 칸·정렬 칸·분할 선택·아이콘 단추가 한 높이로 선다. 「필터」 시트(`ui-filter-bar__sheet`)로 옮겨 간 칩과 입력 칸도 바 밖이지만 같은 44px다.\n- 테두리는 모두 `control-border` 하나다(입력 칸·선택 상자·보조 단추·칩·+N).\n\n## 주의 띠\n\n```html\n<div class=\"ui-attention\" role=\"status\">\n  <span class=\"ui-attention__count\">분류 대기 <b>7</b></span>\n  <p class=\"ui-attention__text\">과제가 정해지지 않은 할 일이 있다. 영역 담당이 과제를 고른다.</p>\n  <button type=\"button\" class=\"ui-tag ui-tag--filter\" aria-pressed=\"false\">분류 대기만 보기</button>\n</div>\n```\n\n- 목록 위, FilterBar 아래에 둔다. 위아래 선으로 목록과 가른다. 건수가 0이면 그리지 않는다.\n- 칩을 누르면 그것만 보이고 글자가 「분류 대기만 보는 중」으로 바뀐다.\n\n## 소비자가 주는 것\n\n- 묶음 이름(`aria-label`). 칩 안의 건수는 화면 코드가 센 값이다(`ui-tag__n`).\n- 동작은 많아야 둘이다. 더 많으면 `Menu`로 접는다.\n\n## 해야 할 것\n\n- 거르기 칩은 고르지 않은 상태가 조용하다(글자 400·`text-2`). 동작 단추(글자 500·`text`)와 나란히 있어도 선택지와 동작이 갈린다.\n- 줄이 좁아지면 줄바꿈한다. 동작 묶음은 줄이 바뀌어도 오른쪽 끝에 남는다.\n\n## 하지 말 것\n\n- 동작 단추를 거르기 칩 바로 옆에 같은 간격으로 붙이지 않는다. 칩 하나처럼 읽힌다.\n- 주 단추(검정)를 이 줄에 두지 않는다. 화면의 주 동작은 화면 머리(`ui-heading-row__actions`)에 둔다.\n\n## 칩이 많은 묶음\n\n칩이 한 줄에 들지 않을 만큼 많으면(주문 상태 14개) 묶음 안에 `OverflowList`를 넣는다. 넓은 폭에서는 검색 칸 옆 남은 폭에 드는 칩만 보이고, 나머지는 +N 단추 뒤 펼친 상자에 접힌다. 칩이 두 줄로 늘어 목록이 아래로 밀리지 않는다.\n\n```html\n<div class=\"ui-tag-group ui-filter-bar__group\" role=\"group\" aria-label=\"상태\" data-narrow=\"sheet\">\n  <div class=\"ui-overflow\" data-ui=\"overflow-list\">\n    <div class=\"ui-overflow__track\">\n      <span class=\"ui-overflow__item\"><button type=\"button\" class=\"ui-tag ui-tag--filter\" aria-pressed=\"false\">입금 대기</button></span>\n      …\n      <button type=\"button\" class=\"ui-btn ui-btn--secondary ui-btn--sm ui-overflow__more\" hidden>더 보기</button>\n    </div>\n    <div class=\"ui-popover ui-overflow__panel\" popover><div class=\"ui-overflow__panel-list\"></div></div>\n  </div>\n</div>\n```\n\n- 자주 쓰는 묶음(전체·처리 필요·진행 중처럼 칩 여럿을 한 번에 고르는 것)은 칩 줄 밖의 `SegmentedControl`이나 탭에 둔다. 접히는 것은 개별 칩뿐이어야 자주 쓰는 거르기가 +N 뒤에 숨지 않는다.\n- 바가 `OverflowList`를 담은 묶음의 기본 폭을 160px로 잡는다. 칩 전체 폭을 기본 폭으로 두면 묶음이 통째로 다음 줄로 내려간다.\n- 고른 칩이 +N 뒤에 있으면 +N이 고른 칩과 같은 모양(`accent-soft` 바탕, `accent` 테두리)이 된다. 줄만 봐도 거르기가 걸려 있다는 것을 안다.\n- 칩 처리는 묶음에 위임한다. 펼친 상자도 묶음 안에 있어 상자 안 칩의 클릭이 묶음까지 올라온다.\n- 칩을 갈아 끼우면 `Armatura.overflowList.refresh(루트)`를 부른다.\n- 600px 미만의 「필터 N」 시트 안에서는 바가 `OverflowList`를 풀어 칩을 모두 줄바꿈해 펼치고 +N을 숨긴다(CSS `display: contents`).\n\n## 좁은 폭\n\n바 자신의 폭이 600px보다 좁으면(컨테이너 쿼리 `ui-filter-bar`) 거르기 묶음을 「필터 N」 단추 뒤 BottomSheet로 접는다. 390px 휴대폰(본문 358px)에서는 첫 줄에 [검색 칸][필터 N][동작 아이콘]만 남는다. 칩 14개가 네 줄을 차지하던 목록 위 공간이 한 줄(32px)로 줄어든다.\n\n| 요소 | 600px 미만에서 |\n| --- | --- |\n| `__search` | 남은 폭을 다 쓴다(`flex: 1 1 auto`). 입력 글자는 `type-body`(16px)라 초점이 가도 휴대폰 화면이 확대되지 않는다 |\n| `__group[data-narrow=\"sheet\"]` | 숨는다. 「필터 N」 단추를 누르면 시트 본문으로 옮겨 간다 |\n| `data-narrow`가 없는 `__group` | 그대로 남아 검색 칸·「필터 N」·동작 뒤에 이어진다. 검색 칸이 있으면 검색 칸이 첫 줄을 채워 둘째 줄로 가고, 없으면 자리가 남는 한 첫 줄에 남는다(상점 상품 목록의 정렬) |\n| `__sep` | 숨는다 |\n| `__actions` | 첫 줄 끝에 남는다. 글자를 `__action-label`에 담은 단추는 아이콘만 보이는 정사각 단추가 되고, 글자는 화면 낭독용 이름으로 남는다 |\n| `__sheet-toggle` | 평소 `display: none`. 접을 묶음이 있으면 스크립트가 검색 칸 뒤에 만든다 |\n\n「필터 N」 시트는 이렇게 움직인다(`data-ui=\"filter-bar\"`, `src/js/filter-bar.js`).\n\n1. 단추를 누르면 `data-narrow=\"sheet\"` 묶음 노드를 시트 본문으로 옮기고 `Armatura.bottomSheet.open`을 부른다. 시트는 `data-sheet`에 적은 id의 `ui-bottom-sheet`다. 없으면 스크립트가 `ui-bottom-sheet--adaptive`로 만들어 `body`에 붙인다.\n2. 시트 본문에서 묶음은 세로로 쌓이고, `__label`(없으면 묶음의 `aria-label`)이 칩 위 제목 줄이 된다.\n3. 바닥의 「초기화」(`data-filter-reset`)는 칩을 눌러서 기본값으로 되돌린다. 기본 칩은 `data-default`를 단 칩이고, 선택 상자는 처음 고른 값, 체크 칸은 처음 상태, 슬라이더는 `value` 속성 값이 기본값이다. 슬라이더를 되돌리면 `input`과 `change`가 차례로 난다. `MultiSelect`는 모두 지우고 `ui-multi-select:change`가 난다.\n4. 「결과 보기」나 닫기로 시트가 닫히면 묶음을 원래 자리로 되돌린다.\n\n- N은 기본값과 다른 거르기 수다: `aria-pressed=\"true\"`이면서 `data-default`가 아닌 칩, 처음 값과 다른 `select`, 처음과 달리 체크된 체크 칸·라디오, `value` 속성과 지금 값이 다른 슬라이더(`input[type=\"range\"]`), 하나라도 고른 `MultiSelect`. 0이면 「필터」로만 적는다. 주소 질의로 거르기를 되살리는 화면은 거르지 않는 값을 속성(`value`·`checked`·`selected`)으로 그리고, 지금 값은 속성 대신 속성값(property)으로 넣는다. 그래야 N이 되살린 거르기도 센다.\n- 노드를 옮기므로 묶음 안 요소에 직접 붙인 이벤트와 상태가 남는다. 바 바깥 조상에 위임한 클릭 처리는 시트 안에서 받지 못한다. 칩 처리는 묶음이나 칩에 붙인다.\n- 바가 다시 600px 이상이 되어도 열린 시트는 닫힐 때까지 묶음을 품는다. 닫히면 제자리로 돌아간다.\n- 390px 캡처에서 볼 것: 첫 줄 높이가 44px 하나인가, 동작 단추가 정사각인가, 「필터 2」처럼 수가 맞는가, 시트를 닫은 뒤 칩이 원래 순서로 돌아왔는가.\n",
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
   "readmeSource": "제목·설명·앞 표시·뒤 동작을 한 행으로 묶는 목록이다. 알림이나 검색 결과처럼 같은 형태의 항목을 훑을 때 쓴다.\n\n## 언제 쓰나\n\n각 항목에 제목과 짧은 설명이 있고 열을 맞춰 비교할 필요가 없을 때 쓴다. 여러 열의 수치를 비교하려면 Table을 쓴다. 묶음 제목은 `ui-list__heading`으로 표시한다.\n\n## 마크업\n\n```html\n<ul class=\"ui-list ui-list--card ui-list--divided\">\n  <li><a class=\"ui-list__row\" href=\"/notice/42\">\n    <span class=\"ui-list__leading\"><i class=\"ui-icon\" data-icon=\"bell\"></i></span>\n    <span class=\"ui-list__body\">\n      <span class=\"ui-list__title\">새 댓글이 등록됐습니다</span>\n      <span class=\"ui-list__description\">발송 일정 문서 · 댓글 2개</span>\n    </span>\n    <span class=\"ui-list__meta\">3분 전</span>\n  </a></li>\n</ul>\n<div class=\"ui-list\" data-ui=\"list\" role=\"listbox\" aria-label=\"알림 분류\">\n  <div class=\"ui-list__row\" role=\"option\" aria-selected=\"true\" data-value=\"all\">전체</div>\n  <div class=\"ui-list__row\" role=\"option\" aria-selected=\"false\" data-value=\"mentions\">언급</div>\n</div>\n```\n\n`--divided`는 행 사이 선, `--card`는 바깥 테두리와 바탕이다. `__leading`에 Avatar를 넣을 수도 있다. 빈 목록은 `ui-empty ui-empty--compact`, 불러오는 중에는 `ui-skeleton`과 바깥의 `aria-busy=\"true\"`를 재사용한다.\n- 오른쪽 메타(`ui-list__meta`)는 한 덩어리다. 줄어들거나 줄을 바꾸지 않고(`flex: none`, `nowrap`, `tabular-nums`) 숫자·배지·「약 186,000원」이 통째로 보인다.\n- 목록(`ui-list`가 컨테이너) 폭이 좁으면(아래 「좁은 폭」) 오른쪽 칸이 본문 아래 줄로 내려가 본문 시작선에 맞춘다. 동작(`__actions`)이 있는 행은 420px 미만, 짧은 메타(`__meta`)만 있는 행은 360px 미만에서 내려간다. 그래서 팝오버(약 380px) 안 알림 목록은 시간이 제목 첫 줄 옆에 남고, 390px 휴대폰의 본문 폭(약 358px)에서는 내려간다. 본문은 줄어들지 않는다.\n- 설명이 있는 여러 줄 행에서는 메타와 아이콘 앞 표시가 제목 첫 줄 높이에 맞는다.\n- 본문은 긴 낱말(이메일·주소)만 넘칠 때 꺾는다(`overflow-wrap: break-word`). 다 보이지 않아도 되는 제목·설명에는 한 줄 말줄임 `ui-list__title--truncate`·`ui-list__description--truncate`를 달고 `title`로 전체를 준다.\n- 행 초점 링은 행 안쪽(`outline-offset: -2px`)에 그려 이웃 행·구분선에 가려지지 않는다.\n\n## 행동\n\n일반 목록의 링크와 단추는 기본 브라우저 동작을 따른다. `data-ui=\"list\"`와 `role=\"listbox\"`를 함께 쓰면 단일 선택을 연결한다. 위아래·Home·End는 포커스만 옮기고 Enter·Space·클릭은 선택한다. Tab으로는 현재 항목 하나만 방문한다. `data-value`는 소비자가 정한 값이다.\n\n`Armatura.list.select(rootOrId, value)`로 선택한다. `ui-list:select` 이벤트의 `detail`에는 `value`와 `option`이 있다. 처음부터 선택된 항목 또는 첫 항목이 Tab 진입점이다.\n\n## 움직임\n\n목록 자체에는 움직임이 없다. 로딩 자리의 맥박과 내용 전환은 기존 Skeleton의 규칙을 따른다. 포커스와 선택 바탕은 즉시 바뀐다.\n\n## 소비자가 주는 것\n\n제목·설명·시간·아이콘과 실제 링크 주소, 단추 동작을 준다. 선택 목록에는 보이는 제목과 연결한 `aria-labelledby` 또는 `aria-label`을 준다. 항목의 수와 로딩 상태도 소비자가 관리한다.\n\n## 해야 할 것\n\n선택된 행에는 `aria-selected=\"true\"`를 쓴다. 행 안에 별도 동작이 있으면 일반 목록의 `div.ui-list__row` 안에 링크와 단추를 형제로 배치한다. 읽음 처리 결과처럼 바뀐 내용은 상태 영역으로 알린다.\n\n## 하지 말 것\n\n링크나 단추 안에 다른 단추를 넣지 않는다. `role=\"option\"` 안에 조작 요소를 넣지 않는다. 일반 알림 목록에 선택 목적 없이 listbox 역할을 붙이지 않는다. 보조 설명이 길 때 한 줄 말줄임으로 정보를 숨기지 않는다.\n\n## 좁은 폭\n\n목록(`ui-list`)이 컨테이너다. 행 폭이 좁아지면 오른쪽 칸을 본문 아래 줄로 내린다. 390px 휴대폰의 목록 폭(약 358px)에서는 두 조건이 모두 걸린다.\n\n| 오른쪽 칸 | 내려가는 목록 폭 | 390px에서 |\n| --- | --- | --- |\n| 동작(`__actions`)이 있는 행 | 420px 미만 | 시간·동작이 본문 아래 줄에 본문 시작선을 맞춰 놓인다 |\n| 짧은 메타(`__meta`)만 있는 행 | 360px 미만 | 시간이 본문 아래 줄로 내려간다 |\n\n- 화면 폭 480px 이하에서는 행 좌우 여백이 16에서 12로, 칸 사이가 12에서 8로 준다.\n- 화면 폭 600px 미만에서 카드 목록(`ui-list--card`)은 바깥 상자를 버리고 화면 끝까지 붙는다. 쪽 여백(`--page-gutter`)만큼 음수 여백을 쓰고, 좌우 테두리·모서리·안쪽 여백을 없애고 위·아래 선만 `border-subtle`로 남긴다. 바탕은 페이지 바탕(`bg`)이다. 행 좌우 여백이 `--page-gutter`와 같아져 행 글자가 쪽 제목과 같은 선(16px)에서 시작한다. 카드(`ui-card`)·대화상자·서랍·바닥 시트·팝오버·앱 틀 상세 안, 그리고 `data-bleed=\"off\"`를 단 요소 안에서는 상자 그대로다.\n- 눌리는 행(`a`·`button`·`role=\"option\"`)은 포인터를 올리면(`hover: hover` 화면만) `surface-hover`, 누르는 동안 `surface-pressed`다.\n- 390px 캡처에서 볼 것: 본문이 한 글자씩 꺾이지 않는가, 내려간 시간·동작이 본문 시작선에 맞는가.\n\n## 선\n\n- 구분선(`ui-list--divided`)은 묶음 안의 선이라 `border-subtle`이다. 카드 목록의 바깥 테두리(`border`)보다 한 단계 옅다.\n- 구분선 카드 목록(`ui-list--card ui-list--divided`)은 안쪽 여백 0에 `overflow: hidden`이다. 행이 상자 끝까지 닿아 선이 가장자리에서 끊기지 않는다. 구분선 없는 카드 목록은 안쪽 여백 4px 그대로다.\n",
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
   "readmeSource": "주문 상세처럼 이름과 값을 짝지어 읽는 목록이다. 세로·가로·두 열 배치를 지원하고 복사 단추의 성공 상태를 표시한다.\n\n## 언제 쓰나\n\n한 건의 상세 정보를 훑거나 주문 번호·담당자·결제 상태를 설명할 때 쓴다. 여러 건의 같은 열을 비교하는 일은 Table이 맡는다. 키와 값의 관계는 `dl`·`dt`·`dd`로 유지한다.\n\n## 마크업\n\n```html\n<dl class=\"ui-metadata ui-metadata--horizontal\" data-ui=\"metadata-list\">\n  <div class=\"ui-metadata__item\">\n    <dt>주문 번호</dt>\n    <dd><span class=\"ui-metadata__value\">\n      <span>ORD-20481</span>\n      <button type=\"button\"\n        class=\"ui-btn ui-btn--ghost ui-btn--icon ui-btn--sm ui-metadata__copy\"\n        data-copy=\"ORD-20481\" aria-label=\"주문 번호 복사\">\n        <i class=\"ui-icon\" data-icon=\"copy\"></i>\n      </button>\n    </span></dd>\n  </div>\n  <div class=\"ui-metadata__item\">\n    <dt>요청 사항</dt>\n    <dd><span class=\"ui-metadata__empty\" aria-label=\"없음\">—</span></dd>\n  </div>\n</dl>\n```\n\n기본은 키 위에 값이 놓인다. `--horizontal`은 키를 왼쪽 열에 둔다. 키 열 폭은 가장 긴 키에 맞추되 목록 폭의 40%를 넘지 않는다(`fit-content(40%)`, 항목은 subgrid로 같은 열을 쓴다). 고정 폭이 필요하면 `--_key-width`를 준다. 목록이 360px보다 좁으면 키를 값 위로 쌓는다. `--columns`는 두 열 격자다. 480px 이하에서는 가로 배치와 두 열 모두 한 열로 바뀐다. 값 안에는 Badge나 Link를 그대로 넣는다.\n- 가로 배치(`ui-metadata--horizontal`)의 키와 값은 첫 글자의 기준선으로 맞는다. 값 칸의 복사 단추·배지는 위아래 음수 여백으로 줄 높이(20px)를 키우지 않아서, 단추가 있는 줄도 키와 값이 한 선에 놓이고 줄 간격이 고르다.\n\n## 행동\n\n`data-ui=\"metadata-list\"`가 복사 단추를 연결한다. `data-copy`의 문자열을 Clipboard API로 복사하고 성공한 뒤에만 Phosphor `copy`를 `check`로 바꾼다. 1.5초 뒤 원래 아이콘과 접근 가능한 이름으로 돌아온다. 결과는 자동으로 만든 상태 영역에서도 알린다.\n\n`Armatura.metadataList.copy(buttonOrId)`는 성공 여부를 Promise로 돌려준다. Enter와 Space는 실제 단추의 기본 동작을 따른다. 포커스를 이동하지 않는다. HTTPS나 localhost의 보안 환경과 클립보드 권한이 필요하다. 실패 시 직접 복사하라는 안내를 읽는다.\n\n## 움직임\n\n값 배치와 아이콘 교체에는 크기·높이 애니메이션을 넣지 않는다. 1.5초는 성공 상태를 읽는 시간이며 모션 길이가 아니다.\n\n## 소비자가 주는 것\n\n키, 화면에 보일 값, 복사할 원문, 단추 이름을 준다. 날짜와 금액의 표기, 빈 값 여부도 데이터에서 결정한다. 링크 주소와 Badge의 상태 뜻은 소비자가 정한다.\n\n## 해야 할 것\n\n빈 값은 `ui-metadata__empty`의 대시로 표시한다. 긴 주소와 식별자는 줄바꿈을 허용한다. 복사 단추의 이름에 복사할 대상을 넣고, 표시 값과 실제 복사 문자열이 같은 뜻인지 확인한다.\n\n## 하지 말 것\n\n빈 값을 0이나 임의의 기본값으로 바꾸지 않는다. 단추를 누른 시점만으로 복사 성공을 표시하지 않는다. `dt`와 `dd`를 일반 `div`로 바꿔 키와 값의 관계를 없애지 않는다. 값을 낫표(「」)로 시작하지 않는다. 기본 글꼴에는 반각 낫표(`halt`)가 없어 그 값만 반 칸 오른쪽에서 시작한다. 이름을 묶어야 하면 「무료 요금제(가볍게)」처럼 괄호를 뒤에 둔다.\n",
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
   "readmeSource": "한 줄에 들어가는 항목만 표시하고 나머지를 +N 단추로 펼치는 목록이다. 가용 너비와 항목의 실제 폭을 재서 표시 개수를 결정한다.\n\n## 언제 쓰나\n\n분류 Tag나 담당자 Avatar처럼 짧은 항목을 한 줄 안에 모을 때 쓴다. 모든 항목을 동시에 비교해야 한다면 줄바꿈하는 일반 목록이 알맞다.\n\n## 마크업\n\n```html\n<div class=\"ui-overflow\" data-ui=\"overflow-list\" id=\"topics\" data-max=\"3\">\n  <div class=\"ui-overflow__track\">\n    <span class=\"ui-overflow__item\"><span class=\"ui-tag\">기획</span></span>\n    <span class=\"ui-overflow__item\"><span class=\"ui-tag\">개발</span></span>\n    <span class=\"ui-overflow__item\"><span class=\"ui-tag\">운영</span></span>\n    <button type=\"button\" class=\"ui-btn ui-btn--secondary ui-btn--sm ui-overflow__more\" hidden>\n      더 보기\n    </button>\n  </div>\n  <div class=\"ui-popover ui-overflow__panel\" popover>\n    <div class=\"ui-overflow__panel-list\"></div>\n  </div>\n</div>\n```\n\n`data-max`는 너비가 넉넉해도 한 줄에서 표시할 최대 개수다. 생략하면 너비만 기준으로 삼는다. 0이면 전부 +N 뒤에 둔다. 각 항목을 `ui-overflow__item`으로 감싸고 펼칠 상자는 비워 둔다.\n\n## 행동\n\nResizeObserver로 너비가 바뀌면 다시 잰다. 항목과 +N 단추의 폭, 항목 사이 간격을 포함한다. 원본 항목을 줄과 패널 사이로 옮기므로 항목의 이벤트 리스너와 상태가 유지된다. 복제본은 측정에만 쓰고 바로 지운다.\n\n+N 단추는 단추 크기가 아니라 **옆 항목의 모양**을 따른다. 항목 종류는 CSS `:has`로 가른다(단추에 `ui-btn--sm` 같은 클래스를 함께 달아도 이 모양이 이긴다).\n\n| 옆 항목 | +N 모양 |\n| --- | --- |\n| 태그(`ui-tag`) | 22px 높이, 모서리 `radius-xs`(4), 12px 글자, 바탕 없음 |\n| 거르기 칩(`ui-tag--filter`) | `control-sm` 높이, 모서리 `radius-md`(8), 13px(`body-sm`) 글자, `surface` 바탕. 칩과 한 모양이다 |\n| 아바타(`ui-avatar`) | 아바타와 같은 크기의 원(32px, `--sm`이면 24px) |\n\n테두리는 어느 줄에서나 `control-border`다. 입력 칸·보조 단추·칩과 같은 선이라 「눌러서 펼치는 것」으로 읽힌다. 펼친 동안은 hover와 같은 바탕이다. 거르기 줄이 좁은 폭에서 「필터 N」 시트로 접히면 칩이 시트 안에 모두 펼쳐지고 +N은 숨는다.\n\n+N을 누르면 이름 있는 비모달 dialog가 열리고 패널로 포커스가 간다. 패널은 +N 단추의 `popover`(`popovertarget`)라 최상위 층에 떠 잘리지 않고, 단추 끝에 맞춰 붙는다(자리가 없으면 CSS가 뒤집는다). Esc는 닫고 단추로 돌아온다. 바깥 누르기나 목록 밖으로의 포커스 이동도 닫는다. Tab을 가두지 않는다. `Armatura.overflowList.open(rootOrId)`·`.close(rootOrId)`·`.refresh(rootOrId)`를 제공한다. 동적으로 항목을 추가하거나 제거한 뒤에는 refresh를 부른다.\n\n## 움직임\n\n열림은 Popover의 `duration-fast` 250ms·`scale-medium`·`ease-smooth-out`, 닫힘은 `duration-quick` 150ms·`scale-tiny`다. 닫힘은 `Armatura.motion.leave`를 사용한다. 항목 너비나 목록 높이는 애니메이션하지 않는다.\n\n## 소비자가 주는 것\n\n고정된 순서의 짧은 항목, 각 Avatar의 이름, 필요한 항목 동작과 최대 개수를 준다. 루트가 들어갈 가용 너비는 부모 레이아웃이 정한다. 팝오버를 자르는 overflow 조상을 피한다.\n\n## 해야 할 것\n\n아이콘이나 Avatar에는 접근 가능한 이름을 준다. 복잡한 폼보다 짧은 Tag·Avatar를 넣는다. 동적으로 만든 요소를 초기화한 뒤 크기를 다시 확인한다. +N이 들어갈 최소 너비는 확보한다.\n\n## 하지 말 것\n\n숨긴 개수를 하드코딩하지 않는다. 항목을 문자열로 다시 만들어 기존 이벤트와 상태를 잃지 않는다. 패널의 사본을 별도로 관리하지 않는다. 남은 항목을 보려면 마우스가 꼭 필요하도록 만들지 않는다.\n",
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
   "readmeSource": "표처럼 열이 맞는 목록이다. 행마다 앞 표식·제목·분류·끝 칸이 같은 열 폭을 나눠 써서, 제목이 두 줄이 돼도 옆 칸이 위아래로 맞는다.\n\n## 언제 쓰나\n\n- 할 일·요청·변경처럼 「제목이 주인공이고 옆에 짧은 값 몇 개」가 붙는 목록. 상태 표식(열림·끝남)이 앞에 서고, 끝 칸이 진행 정보를 말한다.\n- 열 머리·정렬·선택이 필요한 데이터 표는 `Table`·`DataTable`이다. 칸 폭이 행마다 달라도 되는 목록은 `List`다.\n\n## 마크업\n\n```html\n<div class=\"ui-row-list\" data-ui=\"row-list\" style=\"--_cols: 28px minmax(0, 1fr) max-content max-content max-content\">\n  <p class=\"ui-row-list__head\">할 일 11개 · 완료 9</p>\n  <ul class=\"ui-row-list__rows\">\n    <li class=\"ui-row-list__row\" role=\"button\" tabindex=\"0\" data-key=\"t-12\">\n      <span class=\"ui-row-list__mark\" aria-label=\"열림\"></span>\n      <span class=\"ui-row-list__title\">큐 조회 응답에 스냅샷 결합</span>\n      <span class=\"ui-row-list__cell\"><span class=\"ui-row-list__kind\" style=\"--_c: var(--data-2)\">API</span></span>\n      <span class=\"ui-row-list__cell ui-row-list__cell--end ui-row-list__cell--accent\">P0</span>\n      <span class=\"ui-row-list__cell ui-row-list__more\"></span>\n    </li>\n    <li class=\"ui-row-list__row\" role=\"button\" tabindex=\"0\" data-key=\"t-7\" data-state=\"done\">\n      <span class=\"ui-row-list__mark\" aria-label=\"완료\"></span>\n      <span class=\"ui-row-list__title\">판정·위반 없음 아지트 Command 호출</span>\n      <span class=\"ui-row-list__cell\"><span class=\"ui-row-list__kind\" style=\"--_c: var(--data-2)\">API</span></span>\n      <span class=\"ui-row-list__cell ui-row-list__cell--end\">10-13 · <a class=\"ui-link\" href=\"…\" target=\"_blank\" rel=\"noopener\">#234<span aria-hidden=\"true\">↗</span></a></span>\n      <span class=\"ui-row-list__cell ui-row-list__more\" title=\"PR #233 #230\">+2</span>\n    </li>\n  </ul>\n</div>\n```\n\n- 열은 `--_cols`로 준다(기본 `28px minmax(0, 1fr) max-content`). 행은 그 열을 subgrid로 나눠 쓴다. 행 안 칸의 개수와 순서가 열과 같아야 한다.\n- 앞 표식(`__mark`): 없음 = 열림(빈 원), `data-state=\"done\"` = 끝남(채움 원 + 체크, 제목이 한 단계 옅어진다), `data-state=\"blocked\"` = 막힘(빨간 테두리 원). 표식에 `aria-label`로 낱말을 준다.\n- 제목(`__title`)은 두 줄까지 보이고 넘치면 자른다. 전체 글자는 행의 `title`에 둔다. 아랫줄 설명은 `<small>`이다.\n- 분류(`__kind`)는 색 점과 낱말이다. 상태가 아니므로 상태 색이 아니라 차트 색(`--_c: var(--data-1)` …)을 쓰고, 한 제품 안에서 분류마다 색을 고정한다.\n- 끝 칸(`__cell--end`)은 오른쪽 정렬이고 본문 글꼴에 `tabular-nums`다(날짜·번호의 자릿수 폭이 같다). 상태에 따라 한 칸이 다른 값을 맡는다: 열린 일은 우선순위(`--accent` P0, `--strong` P1), 끝난 일은 완료일과 PR. 둘 이상이면 첫 개만 끝 칸에 두고, 나머지 수 `+n`은 **끝 칸 뒤의 따로 된 열**(`__cell __more`)에 둔다. 끝 칸 안에 붙이면 그 줄만 날짜·번호가 왼쪽으로 밀려 열이 어긋난다. `+n`이 없는 줄도 빈 칸으로 자리를 지킨다.\n- 머리(`__head`)는 표지 한 줄이다(건수는 데이터에서 센다).\n\n## 행동\n\n- `data-ui=\"row-list\"`: `role=\"button\"` 행을 누르거나 Enter·Space를 누르면 `ui-row-list:open`(`detail.key`·`detail.row`)이 난다. 상세 칸(`Armatura.appShell.openDetail`)을 열 때 쓴다.\n- 행 안의 링크·단추는 행보다 먼저 받는다. PR 번호를 눌러도 행이 열리지 않는다.\n- 다른 화면으로 가는 행은 `a.ui-row-list__row`로 쓴다. 그때는 행 안에 링크를 두지 않는다.\n- 고른 행은 `aria-selected=\"true\"`(`accent-soft` 바탕)다.\n- 눌리는 행(`role=\"button\"`·`a`)은 포인터를 올리면(`hover: hover` 화면만) `surface-hover`, 누르는 동안 `surface-pressed`다. 손가락 화면에서는 손을 뗀 뒤 hover 바탕이 남지 않는다.\n\n## 소비자가 주는 것\n\n- 행 데이터와 열 구성. **값이 있는 열만 만든다** — 모든 행에서 비는 열은 `--_cols`에서 빼고 칸도 그리지 않는다(`patterns.md` 「목록은 줄이고 상세는 고정한다」).\n- 480px 이하에서 접을 칸에는 `data-collapse`를 단다.\n\n## 하지 말 것\n\n- 행마다 칸 수를 다르게 두지 않는다. 열이 어긋난다. 값이 없는 칸은 빈 `<span>`으로 자리를 지킨다.\n- 우선순위·완료일·PR을 따로 열로 늘리지 않는다. 끝 칸 하나가 상태에 맞는 값을 맡는다.\n- 분류에 상태 색(초록·빨강)을 쓰지 않는다.\n\n## 좁은 폭\n\nRowList는 줄을 쌓지 않는다. 열이 표식·제목·끝 칸 셋 안팎이라 390px 휴대폰(목록 폭 358px)에서도 한 줄에 든다.\n\n- 화면 폭 480px 이하(`@media`)에서 열 사이가 16에서 10으로 줄고 `[data-collapse]` 칸이 숨는다. 목록 폭이 아니라 화면 폭이 기준이라, 넓은 화면의 좁은 칸 안에서는 접히지 않는다.\n- 제목은 두 줄까지 꺾이고, 넘치면 자르고 `title`로 전체를 준다. 끝 칸은 줄을 바꾸지 않는다.\n- 390px 캡처에서 볼 것: 끝 칸 날짜·번호가 위아래로 맞는가, 제목이 두 줄을 넘지 않는가, 접은 칸 자리가 비어 열이 어긋나지 않는가.\n",
   "previewHeight": 1240,
   "thumb": true,
   "usedIn": []
  },
  {
   "name": "Stat",
   "group": "Data",
   "summary": "요약 타일. 대시보드의 큰 숫자 하나와 라벨·단위·변화량·작은 추이선을 한 칸에 묶는다.",
   "readme": true,
   "readmeSource": "요약 타일. 대시보드의 큰 숫자 하나와 라벨·단위·변화량·작은 추이선을 한 칸에 묶는다.\n\n## 언제 쓰나\n\n- 방문자 수·결제 금액처럼 한눈에 읽는 핵심 수치를 보일 때 쓴다.\n- 수치가 많으면 `ui-stat-group`으로 묶는다. 자세한 비교는 `Table`이나 차트가 맡는다.\n- 같은 화면 아래 절들의 건수를 보이고 그 절로 가는 타일은 `SectionSummary`다. `Stat`은 집계 숫자다.\n\n## 마크업\n\n```html\n<div class=\"ui-stat-group\">\n  <div class=\"ui-stat\">\n    <div class=\"ui-stat__label\">방문자</div>\n    <div class=\"ui-stat__value\">\n      <span class=\"ui-stat__number\" data-ui=\"stat\" id=\"visitors\">1,284</span>\n      <span class=\"ui-stat__unit\">명</span>\n    </div>\n    <div class=\"ui-stat__delta ui-stat__delta--success\">\n      <i class=\"ui-icon\" data-icon=\"arrow-up\"></i><span>12.4%</span><span class=\"ui-stat__vs\">지난주보다</span>\n    </div>\n    <div class=\"ui-stat__spark\" data-ui=\"chart\">\n      <script type=\"application/json\" data-chart-spec>{\"type\":\"sparkline\",\"title\":\"방문자 추이\",\"x\":{\"key\":\"w\",\"type\":\"category\"},\"series\":[{\"key\":\"v\",\"label\":\"방문자\"}],\"data\":[{\"w\":\"1주 전\",\"v\":98},{\"w\":\"2주 전\",\"v\":104},{\"w\":\"이번 주\",\"v\":128}]}</script>\n    </div>\n  </div>\n</div>\n```\n\n- 라벨은 `overline`(`font-mono`), 숫자는 `stat` 스타일(600, 줄 높이 1.2, 자간 -0.02em)에 `tabular-nums`다. 제목(700)보다 한 단계 가볍다.\n- 변화량은 화살표 아이콘과 글자가 같이 간다. 좋은 쪽은 `ui-stat__delta--success`, 나쁜 쪽은 `--danger`. 위·아래 방향은 아이콘으로 정한다.\n- 스파크라인은 선택이다. `Chart`의 `sparkline`이 그린다(축 없이 선 하나, 마지막 점, 올리면 값). 선은 `data-1`이고 spec은 `Chart`의 문서를 따른다. 옛 `svg.ui-stat__spark` 직접 그리기도 그대로 동작한다.\n- `ui-stat-group`은 타일을 자동 열 격자로 놓는다.\n- 단위는 숫자에 붙여 쓴다(「24,000원」). 마크업에 공백 문자를 넣지 않고, 숫자와 단위 사이는 CSS가 2px만 띄운다.\n- 한 면 묶음 `ui-stat-group--joined`: 따로 선 카드 대신 테두리 하나 안에 칸을 1px 선으로 나눈다. 칸 사이에만 선이 생기고, 넓은 화면에서 마지막 줄이 덜 차도 빈 칸은 흰 면이다. 대시보드 첫 줄처럼 숫자가 한 덩어리로 읽혀야 할 때 쓴다.\n- 묶음 정밀도 `data-format`: 묶음에 `data-format=\"compact\"`를 달면 그 묶음의 숫자가 모두 줄인 꼴(`301.2만`, 영어 화면은 `3M`)이 된다. 처음 마크업에 쓴 「3,012,345」도 줄여 그리고, 정확한 값은 `title`에 남긴다. 기본은 `exact`(천 단위 쉼표)다. 한 묶음 안에서 「301.2만」과 「42,118」이 섞이지 않게 묶음 단위로 정한다.\n\n```html\n<div class=\"ui-stat-group ui-stat-group--joined\" data-format=\"compact\">…</div>\n```\n- 480px 이하에서 `ui-stat-group`은 한 줄에 둘씩 놓이고, 큰 숫자는 28px, 안쪽 여백은 16px다.\n\n## 행동\n\n- `data-ui=\"stat\"`은 숫자 요소에 단다. 처음 글자를 자릿수별 칸으로 쪼갠다(움직임 없이).\n- `Armatura.stat.set(el, value)`는 숫자를 묶음의 `data-format` 꼴로 다시 그리고 튀어 오르게 한다. `data-decimals`는 `exact`의 소수 자릿수, `compact`의 줄임 소수 자릿수(기본 1)다.\n\n## 움직임\n\n- transitions.dev의 Number pop-in이다. 자릿수마다 `distance-base` 아래·`blur-small`에서 올라오고, `duration-very-slow`, `cubic-bezier(0.34, 1.45, 0.64, 1)`(토큰에 없어 CSS의 `--_ease`로 둔다), 자릿수 간 70ms다.\n- 화면 낭독기에는 숫자 전체가 한 번에 읽힌다.\n\n## 눌리는 타일\n\n- 요약 숫자는 그 조건의 목록으로 가는 입구다. 다른 화면으로 가면 `a.ui-stat.ui-stat--interactive`, 같은 화면의 목록을 거르면 `button.ui-stat.ui-stat--interactive[aria-pressed]`다.\n- hover는 테두리(`border-strong`), 눌린 거르기 타일은 `accent` 2px 테두리다. 바탕은 바뀌지 않는다. 한 면 묶음 안에서는 테두리가 없으므로 hover에 바탕이 `surface-hover`가 된다.\n- hover는 마우스가 있는 기기에서만 걸린다(`(hover: hover)`). 누르는 순간 타일이 99%로 살짝 준다.\n- 거르기 타일과 필터 칩이 같은 조건을 가리키면 둘의 눌림을 함께 맞춘다.\n\n## 소비자가 주는 것\n\n- 값·단위·변화량과 그 방향·좋고 나쁨. 숫자는 화면 코드가 데이터에서 센다.\n\n## 해야 할 것\n\n- 변화량에는 비교 기준(「지난주보다」)을 적는다.\n- 데이터가 바뀔 때만 `set`을 부른다.\n\n## 하지 말 것\n\n- ▲▼ 글자로 방향을 쓰지 않는다. 화살표 아이콘을 쓴다.\n- 처음 그릴 때마다 숫자를 튀게 하지 않는다. 움직임은 바뀐 순간만이다.\n\n## 좁은 폭과 넘침\n\n- 카드가 자기 폭을 잰다(`container-type: inline-size`). 큰 숫자는 카드 폭에 맞춰 20~28px(`clamp(20px, 13cqi, 28px)`)로 줄고, 자릿수 중간에서 꺾이지 않는다. 자리가 모자라면 단위만 다음 줄로 내려간다. 그래서 카드는 격자 칸이나 블록 폭을 받는 자리에 둔다.\n- 휴대폰(480px 이하)에서는 두 열이고, 마지막 카드가 홀로 남으면 두 칸을 다 쓴다. 이때도 숫자 크기는 옆 카드와 같다(넓어진 폭만큼 커지지 않는다).\n- 화면 폭 600px 미만에서 한 면 묶음(`--joined`)은 바깥 상자를 버리고 화면 끝까지 붙는다. 쪽 여백(`--page-gutter`)만큼 음수 여백을 쓰고, 좌우 테두리·모서리를 없애고 위·아래 선만 `border-subtle`로 남긴다. 칸 바탕은 페이지 바탕(`bg`)이고, 480px 이하 칸 안쪽 여백이 16px이라 1열 숫자가 쪽 제목과 같은 선에서 시작한다. 카드(`ui-card`)·대화상자·서랍·바닥 시트·팝오버·앱 틀 상세 안, 그리고 `data-bleed=\"off\"`를 단 요소 안에서는 상자 그대로다.\n- 한 면 묶음의 칸 사이 선은 `border-subtle`, 바깥 테두리는 `border`다.\n- 한 면 묶음(`--joined`)도 390px에서 두 열이다. 1px 선은 칸 사이에만 생기고, 홀수 마지막 칸은 두 칸을 다 쓴다. 비교 문구(「지난주보다」)는 칸이 좁으면 줄을 바꾼다.\n- 보조 문구(`ui-stat__vs`)는 혼자 쓰이면 라벨·숫자와 같은 시작선이고, 변화량 뒤에 붙을 때만 4px 띄운다.\n",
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
   "readmeSource": "상태별 건수를 한 줄 막대로 잇는 누적 막대다. 칸 너비가 건수에 비례해, 전체 중 얼마가 끝났고 얼마가 막혔는지를 한눈에 보인다.\n\n## 언제 쓰나\n\n- 한 묶음(과제·문서·팀) 안의 항목이 상태별로 몇 개인지 보일 때. 화면 맨 위의 전체 진척, 표의 진행 열, 눌리는 카드 아래 한 줄.\n- 값이 하나뿐인 진행(올리기 60%)은 `Progress`다. 상태가 둘 이상으로 갈리면 이 막대다.\n- 계열을 시간에 따라 견주거나 축이 필요하면 `Chart`(`stacked`, `share`)다. 이 막대는 축·눈금·툴팁이 없는 표식이다.\n\n## 마크업\n\n```html\n<div class=\"ui-status-bar ui-status-bar--lg\" role=\"img\" aria-label=\"완료 199, 진행 59, 막힘 29, 시작 전 27\">\n  <i class=\"ui-status-bar__seg ui-status-bar__seg--success\" style=\"--_n:199\"></i>\n  <i class=\"ui-status-bar__seg ui-status-bar__seg--info\" style=\"--_n:59\"></i>\n  <i class=\"ui-status-bar__seg ui-status-bar__seg--danger\" style=\"--_n:29\"></i>\n  <i class=\"ui-status-bar__seg\" style=\"--_n:27\"></i>\n</div>\n<ul class=\"ui-status-bar__legend\">\n  <li class=\"ui-status-bar__key ui-status-bar__key--success\">완료 <span class=\"ui-status-bar__n\">199</span></li>\n  <li class=\"ui-status-bar__key ui-status-bar__key--info\">진행 <span class=\"ui-status-bar__n\">59</span></li>\n  <li class=\"ui-status-bar__key ui-status-bar__key--danger\">막힘 <span class=\"ui-status-bar__n\">29</span></li>\n  <li class=\"ui-status-bar__key\">시작 전 <span class=\"ui-status-bar__n\">27</span></li>\n</ul>\n\n<!-- 표의 진행 열: 막대 + 완료/전체 -->\n<div class=\"ui-status-bar-field\">\n  <div class=\"ui-status-bar\" role=\"img\" aria-label=\"13개 중 완료 13, 진행 2\">…</div>\n  <span class=\"ui-status-bar-field__value\">13 / 15</span>\n</div>\n```\n\n- 칸은 `ui-status-bar__seg`이고 건수는 `--_n`이다. 칸 색은 채움 색(`success-fill` 등, 진한 상태 색보다 채도가 낮다)이고 상태 변형 `--success`·`--info`·`--warning`·`--danger`, 없으면 중립(시작 전), `--later`는 빗금(이번 범위 밖)이다. 뜻은 README의 상태 색 표를 따른다.\n- 크기: 기본 6px(표·카드 안), `ui-status-bar--lg` 10px(화면 맨 위 하나).\n- 범례는 `ui-status-bar__legend` 안의 `ui-status-bar__key`(같은 상태 변형)와 건수 `ui-status-bar__n`이다.\n- 막대와 비율 숫자를 한 줄에 두려면 `ui-status-bar-field`로 감싸고 숫자는 `__value`다.\n\n## 소비자가 주는 것\n\n- 상태별 건수. 화면 코드가 데이터에서 센다. 0인 상태의 칸은 그리지 않는다(최소 너비 2px이 남기 때문이다).\n- 칸 순서: 완료 → 진행 → 대기 → 막힘 → 시작 전 → 범위 밖. 한 제품 안에서 순서를 바꾸지 않는다.\n- 막대 전체의 이름(`role=\"img\"`와 `aria-label`에 상태별 건수를 낱말로). 범례가 보이는 자리에서도 단다.\n\n## 해야 할 것\n\n- 화면 맨 위의 큰 막대에는 범례를 붙인다. 표·카드 안의 작은 막대는 옆의 `완료 / 전체` 숫자가 범례를 대신한다.\n- 칸 사이는 2px 틈으로 가른다(큰 막대는 4px). 칸 모서리는 2px다.\n\n## 하지 말 것\n\n- 한 화면에 큰 막대를 둘 이상 두지 않는다. 요약 타일·사이드바에는 막대 대신 숫자만 둔다.\n- 칸에 상태 색이 아닌 색(브랜드·차트 색)을 쓰지 않는다.\n- 막대를 움직이지 않는다. 데이터를 읽는 표식이 움직이면 값을 잘못 읽는다.\n",
   "previewHeight": 460,
   "thumb": true,
   "usedIn": []
  },
  {
   "name": "Timeline",
   "group": "Data",
   "summary": "시간순 기록. 왼쪽 세로 선 위에 상태 점·시각·제목·보조 문장·사람을 늘어놓는다.",
   "readme": true,
   "readmeSource": "시간순 기록. 왼쪽 세로 선 위에 상태 점·시각·제목·보조 문장·사람을 늘어놓는다.\n\n## 언제 쓰나\n\n- 주문·검토·승인처럼 한 건에 일어난 일을 시간 순서로 남길 때 쓴다.\n- 서로 다른 건을 비교하는 목록은 `Table`을 쓴다.\n\n## 마크업\n\n```html\n<ol class=\"ui-timeline\">\n  <li class=\"ui-timeline__item ui-timeline__item--success\">\n    <span class=\"ui-timeline__dot\"></span>\n    <div class=\"ui-timeline__body\">\n      <time class=\"ui-timeline__time\">10-15 16:46</time>\n      <p class=\"ui-timeline__title\">승인 완료</p>\n      <p class=\"ui-timeline__desc\">결제가 정상 처리되었습니다.</p>\n      <span class=\"ui-timeline__who\"><span class=\"ui-avatar ui-avatar--sm\">김</span>김서연</span>\n    </div>\n  </li>\n</ol>\n```\n\n- 점 색: `--success` · `--info` · `--warning` · `--danger`, 없으면 중립. 뜻은 상태 색 표를 따른다.\n- 진행 중인 항목은 `aria-current=\"step\"`이다. 점이 속 빈 링이 된다.\n- 시각은 한 제품 안에서 한 꼴(`10-15 16:46`)로 쓴다.\n- 사람은 `Avatar`의 `ui-avatar ui-avatar--sm`을 재사용한다.\n\n## 움직임\n\n- 새 항목이 위에 들어올 때 `data-state=\"new\"`를 단다. `duration-very-slow`, `ease-smooth-out`으로 `distance-medium` 아래에서 `blur-medium`과 함께 드러난다.\n- 한꺼번에 들어오면 `--_i`(0, 1, 2 …)를 주어 항목마다 `duration-stagger`씩 늦춘다.\n\n## 소비자가 주는 것\n\n- 항목 데이터(시각·제목·문장·사람)와 상태 변형. 시각은 한 함수에서 만든다.\n- 새 항목을 목록 맨 위에 넣는 일.\n\n## 해야 할 것\n\n- 최신이 위인지 아래인지 한 목록 안에서 통일한다.\n- 점 색만으로 뜻을 말하지 않고 제목에 낱말을 쓴다.\n\n## 하지 말 것\n\n- 선과 점을 이미지로 그리지 않는다.\n- 데이터를 읽는 표를 타임라인으로 바꾸지 않는다.\n",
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
   "readmeSource": "카운트다운과 스톱워치. 시작·멈춤·재설정, 끝났다는 이벤트, 「N초 뒤 다시」 작은 변형이 있다.\n\n## 언제 쓰나\n\n- 인증번호 유효 시간, 시험·작업 제한 시간, 경과 시간을 잴 때 쓴다.\n- 서버가 정한 마감은 서버 시각을 기준으로 남은 시간을 넘겨 준다. 이 컴포넌트는 화면 안의 시계다.\n- 진행률은 `Progress`가 맡는다.\n\n## 마크업\n\n```html\n<div class=\"ui-timer\" data-ui=\"timer\" data-mode=\"countdown\" data-duration=\"300\">\n  <output class=\"ui-timer__display\" role=\"timer\" data-timer-display></output>\n  <div class=\"ui-timer__actions\">\n    <button type=\"button\" class=\"ui-btn ui-btn--primary ui-btn--sm\" data-timer-action=\"toggle\">\n      <span data-timer-when=\"idle ended\">시작</span>\n      <span data-timer-when=\"running\" hidden>멈춤</span>\n      <span data-timer-when=\"paused\" hidden>계속</span>\n    </button>\n    <button type=\"button\" class=\"ui-btn ui-btn--secondary ui-btn--sm\" data-timer-action=\"reset\">재설정</button>\n  </div>\n</div>\n```\n\n- `data-mode`: `countdown`(기본, `data-duration` 초) · `stopwatch`. 한 시간이 넘으면 `hh:mm:ss`, 아니면 `mm:ss`이고 숫자는 `tabular-nums`다.\n- 동작 단추는 `data-timer-action`: `toggle` · `reset` · `restart`(처음부터 다시 시작, 도는 동안은 꺼진다).\n- `data-timer-when=\"idle running paused ended\"`를 단 요소는 그 상태에서만 보인다. 단추 글자·아이콘을 바꿀 때 쓴다.\n- `data-timer-autostart`, `data-warn-at`(주의로 바뀔 남은 초, 기본 60), `data-end-label`(낭독기 문구).\n- `ui-timer--sm`은 작은 크기다. 상태는 루트의 `data-state`, 색은 `data-tone`(`warning` 1분 남음, `danger` 끝)이다.\n\n### N초 뒤 다시\n\n```html\n<div class=\"ui-timer-resend\" data-ui=\"timer\" data-duration=\"30\" data-timer-autostart>\n  <button type=\"button\" class=\"ui-btn ui-btn--secondary ui-btn--sm\" data-timer-action=\"restart\" disabled>인증번호 다시 보내기</button>\n  <span class=\"ui-timer-resend__count\" data-timer-when=\"running\"><span data-timer-display data-format=\"seconds\"></span>초 뒤 다시 보낼 수 있습니다</span>\n</div>\n```\n\n## 행동\n\n- 이벤트(`bubbles`): `ui-timer:start` · `pause` · `reset` · `end`. `detail`은 `{state, elapsed, remaining}`(ms)이다. 다시 보내기 단추의 일은 소비자가 `click`에서 한다.\n- 명령형: `Armatura.timer.start|pause|reset|toggle(idOrEl)`, `Armatura.timer.state(idOrEl)`.\n- 끝나면 숨은 `role=\"status\"`가 문구를 읽어 준다. 시간 측정은 `Date.now` 기준이라 탭이 가려져도 어긋나지 않는다.\n\n## 움직임\n\n숫자는 매초 바뀌어도 움직이지 않는다. transitions.dev의 숫자 등장을 매초 걸면 화면이 시끄럽고 읽는 데 방해가 된다. 바뀌는 것은 끝 가까이의 색뿐이다.\n\n## 소비자가 주는 것\n\n- 시간(`data-duration`)과 단추 글자, 끝난 뒤 할 일(`ui-timer:end`를 듣는다).\n\n## 해야 할 것\n\n- 끝나면 색만 바꾸지 말고 문구나 단추 상태도 같이 바꾼다.\n- 인증 시간은 서버가 최종 판정하고, 화면 시계는 안내일 뿐임을 지킨다.\n\n## 하지 말 것\n\n- 매초 낭독기가 읽게 `aria-live`를 켜지 않는다.\n- 다시 보내기 제한을 화면 시계에만 맡기지 않는다. 서버도 막는다.\n",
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
   "readmeSource": "시각을 「3분 전」처럼 읽기 쉬운 글자로 보이고 알아서 새로 고치는 `time` 요소.\n\n## 언제 쓰나\n\n- 활동 목록, 댓글, 알림처럼 얼마나 오래됐는지가 중요한 시각에 쓴다.\n- 정확한 시각이 중요한 기록(감사 로그·결제 내역)은 `data-style=\"full\"`로 고정한다.\n- 시각의 꼴은 한 제품 안에서 한 곳(`Armatura.format`)에서 만든다. 기본은 `10-15 16:46`이고, 연도가 필요한 기록만 `2026-10-15 16:46`이다.\n\n## 마크업\n\n```html\n<time class=\"ui-timestamp\" data-ui=\"timestamp\" datetime=\"2026-10-17T05:30:00Z\"></time>\n<time class=\"ui-timestamp\" data-ui=\"timestamp\" data-style=\"datetime\" datetime=\"2026-10-17T05:30:00Z\"></time>\n```\n\n- `datetime`은 ISO 8601 값이다. 글자는 스크립트가 채우고, `title`에는 전체 시각(`2026-10-17 14:30`)이 들어가 마우스를 올리면 보인다.\n- `data-style`: `relative`(기본) · `short`(`10-17`) · `datetime`(`10-17 14:30`) · `full`(`2026-10-17 14:30`).\n- `relative`는 방금·3분 전·2시간 전·어제·3일 전이고, 7일을 넘으면 `10-17`이다. 미래는 「3분 후」다.\n- `ui-timestamp--body`는 본문 크기 변형이다.\n\n## 행동\n\n- 「지금」은 기기 시계다. 샘플·스크린샷처럼 기준 시각을 고정하려면 전역으로 `Armatura.config({ now: \"2026-12-04T14:00:00+09:00\" })`(Date·밀리초·ISO 글자·함수) 또는 `<html data-ui-now=\"2026-12-04T14:00:00+09:00\">`를 주고, 한 요소만이면 그 요소나 조상에 `data-now=\"…\"`를 단다. 설정이 없으면 실제 시계다. 고정한 시각은 흐르지 않는다.\n- `relative`만 60초마다 다시 센다. 화면에 보일 때만 돌고, 가려지면 멈추며, 다시 보이면 바로 한 번 센다.\n- 명령형: `Armatura.timestamp.refresh(idOrEl)`. `datetime`을 바꾼 뒤 부른다.\n- 새로 들어온 요소에도 자동으로 붙는다.\n\n## 움직임\n\n글자가 바뀔 때 새 글자가 아래에서 흐릿하게 들어온다(transitions.dev 글자 바꿈): `duration-quick`, `distance-micro`(4px), `blur-small`, `ease-in-out`. 처음 그릴 때는 움직이지 않는다.\n\n## 소비자가 주는 것\n\n- 서버가 준 ISO 시각. 시간대 변환은 `Armatura.format.setLocale`이 맡는다.\n- 쓸 꼴(`data-style`).\n\n## 해야 할 것\n\n- `time` 요소와 `datetime` 속성을 지킨다. 낭독기와 검색 엔진이 읽는다.\n- 오래된 기록은 상대 시각 대신 날짜 꼴을 고른다. 「10일 전」은 날짜를 찾기 어렵다.\n\n## 하지 말 것\n\n- 「3분 전」을 서버에서 미리 만들어 넣지 않는다. 화면이 열려 있는 동안 어긋난다.\n- 시각을 `span`에 손으로 적지 않는다.\n- 목록 수천 개에 각각 타이머를 쓰지 않는다. 가려진 것은 멈추지만, 그래도 필요한 만큼만 둔다.\n",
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
   "readmeSource": "프로젝트 폴더처럼 부모와 자식이 있는 자료를 탐색하는 트리다. 단일 선택과 부모의 일부 선택 상태를 표시하는 체크 트리를 제공한다.\n\n## 언제 쓰나\n\n파일 구조나 분류 계층을 탐색할 때 쓴다. 계층이 없는 항목은 List를 쓴다. 펼침 여부와 선택 여부는 서로 다른 상태다.\n\n## 마크업\n\n```html\n<ul class=\"ui-tree\" data-ui=\"tree-list\" role=\"tree\" aria-label=\"프로젝트 파일\">\n  <li role=\"treeitem\" id=\"source\" aria-expanded=\"true\" aria-selected=\"false\">\n    <div class=\"ui-tree__row\">\n      <i class=\"ui-icon ui-tree__caret\" data-icon=\"caret-right\"></i>\n      <i class=\"ui-icon ui-tree__folder\" data-icon=\"folder-open\" data-weight=\"fill\"></i>\n      <span class=\"ui-tree__label\">src</span>\n    </div>\n    <ul role=\"group\">\n      <li role=\"treeitem\" aria-selected=\"false\">\n        <div class=\"ui-tree__row\">\n          <i class=\"ui-icon ui-tree__file\" data-icon=\"file\"></i>\n          <span class=\"ui-tree__label\">App.tsx</span>\n        </div>\n      </li>\n    </ul>\n  </li>\n</ul>\n```\n\n이름은 한 줄 말줄임이 기본이다. 잘린 이름에는 포인터가 오거나 포커스가 올 때 스크립트가 `title`로 전체 이름을 단다. `scheduleRecurringReminderWithTimezoneAwareness` 같은 긴 코드 이름이 좁은 사이드바에서 여러 줄로 쪼개지지 않는다. 여러 줄로 보여야 하는 트리는 루트에 `ui-tree--wrap`을 더한다(낱말 단위로 꺾고, 정 모자랄 때만 낱말 안에서 꺾는다).\n\n들여쓰기 한 단계는 갈매기 칸 폭(`icon-sm`, 16px) 하나다. 갈매기는 16px이고 아이콘과 4px 떨어진다. 자식이 없는 항목은 갈매기 칸(16px + 4px)만큼만 비워 형제 폴더와 아이콘·이름의 시작선을 맞춘다. 트리 자체는 `min-width: 0`이라 격자·flex 부모를 이름 폭으로 밀어 넓히지 않는다.\n\n체크 트리는 루트에 `data-checkable`, 각 항목에 `aria-checked`를 준다. 행 안에 `ui-check`의 숨긴 input과 상자·체크·가로줄을 넣는다. input은 `tabindex=\"-1\"`, 바깥 표시는 `aria-hidden=\"true\"`로 두고 treeitem이 선택을 알린다. 자세한 마크업은 preview를 따른다.\n\n## 행동\n\n위아래·Home·End는 보이는 노드 사이를 이동한다. 오른쪽은 펼치거나 첫 자식으로, 왼쪽은 접거나 부모로 간다. Enter·Space·행 클릭은 선택한다. 갈매기 클릭은 펼침만 바꾼다. 첫 글자 입력과 연속 입력으로 이름을 찾는다. 같은 글자를 반복하면 해당 글자로 시작하는 다음 항목으로 간다.\n\n일반 트리는 `aria-selected` 하나를, 체크 트리는 `aria-checked`를 쓴다. 부모 체크는 자손에 전파되고 자식 일부만 체크하면 부모는 `mixed`, input은 `indeterminate`가 된다. `Armatura.treeList.expand(itemOrId, boolean)`과 `.select(itemOrId)`를 제공한다. `ui-tree:select`·`:check`·`:toggle` 이벤트의 detail은 `item`·`value`·`checked`다.\n\n행 hover 바탕(`surface-hover`)은 `(hover: hover)` 기기에서만 칠한다. 손가락 화면에서는 누르는 동안만 눌림 바탕(`surface-pressed`)이 보이고, 손을 떼면 남지 않는다.\n\n## 움직임\n\n갈매기만 `duration-fast` 250ms와 `ease-smooth-out`으로 90도 회전한다. 자식은 `hidden`으로 즉시 바꾸며 높이를 움직이지 않는다. 체크 선은 Checkbox의 기존 모션을 재사용한다.\n\n## 소비자가 주는 것\n\n트리 이름, 노드 이름, 계층 구조와 `data-value`, 초기 펼침·선택 상태를 준다. 실제 파일 열기나 저장은 이벤트를 받아 처리한다.\n\n## 해야 할 것\n\n폴더에만 `aria-expanded`를 준다. 자식 그룹은 부모 treeitem 안에 둔다. 일반 트리와 체크 트리를 별도로 쓰고 초기 체크 값은 끝 노드에 준다. 키보드 포커스는 현재 노드 하나만 방문한다.\n\n## 하지 말 것\n\n단일 트리에 선택과 체크의 의미를 섞지 않는다. 접힌 자식으로 포커스를 보내지 않는다. 계층 들여쓰기를 공백 문자로 흉내 내지 않는다. 체크 input을 별도 Tab 순서에 넣지 않는다.\n",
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
   "readmeSource": "다른 사람의 말을 따옴표 기호와 출처 줄로 보이는 인용. 옆줄 강조 대신 큰 따옴표 기호로 인용임을 알린다.\n\n## 언제 쓰나\n\n- 사용자 후기, 인터뷰 발췌, 문서 속 인용을 놓을 때 쓴다.\n- 안내·주의 문장은 인용이 아니다. `Alert`를 쓴다.\n- 글 본문(`ui-prose`) 안의 `blockquote`는 `Markdown`이 이 부품과 같은 모양(따옴표 기호 + 들여쓴 본문, 바탕 없음)으로 입힌다. 글 안에 이 부품을 넣어도 본문 인용 규칙이 겹쳐 걸리지 않아 기호·본문·출처가 한 덩어리로 선다.\n\n## 마크업\n\n```html\n<figure class=\"ui-blockquote\">\n  <i class=\"ui-icon ui-blockquote__mark\" data-icon=\"quotes\" data-weight=\"fill\"></i>\n  <blockquote class=\"ui-blockquote__body\"><p>처음 설정하는 데 10분이 걸리지 않았습니다.</p></blockquote>\n  <figcaption class=\"ui-blockquote__cite\">— 김하늘, 운영팀 리드</figcaption>\n</figure>\n```\n\n- 기호는 Phosphor `quotes`(`text-3`)다. 본문은 들여 써서 기호 오른쪽에 정렬된다.\n- 출처 줄은 `ui-blockquote__cite`다. 「— 이름, 직함」 꼴로 쓴다. 출처가 없으면 생략한다. 링크는 `Link`를 쓴다.\n- `ui-blockquote--pull`은 강조 인용이다. 기호가 위로 올라가고 본문이 `heading-3` 크기의 진한 글자가 된다. 글 중간에 눈길을 모으는 한 줄에만 쓴다.\n- 출처 주소가 있으면 `blockquote`에 `cite`를 단다.\n\n## 움직임\n\n없다.\n\n## 소비자가 주는 것\n\n- 인용 글, 말한 사람의 이름과 직함.\n- 실제로 한 말인지 확인하는 일. 지어낸 인용을 넣지 않는다.\n\n## 해야 할 것\n\n- 인용은 `figure`+`blockquote`+`figcaption` 구조를 지킨다.\n- 한 번에 한두 문단까지만 인용한다.\n- 강조 인용은 한 화면에 하나다.\n\n## 하지 말 것\n\n- 왼쪽 색 막대를 만들지 않는다. 이 시스템은 옆줄 강조를 쓰지 않는다.\n- 기호를 장식으로 따로 쓰지 않는다. 낭독기에서는 숨겨진다(`aria-hidden`).\n- 강조 인용 안에 긴 글을 넣지 않는다.\n",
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
   "readmeSource": "대화 목록이다. 내 말은 오른쪽 말풍선, 상대·AI의 말은 왼쪽에 말풍선 없이 글로 두고, 보내는 중·실패·입력 중·근거를 같은 틀로 보인다.\n\n## 언제 쓰나\n\n- 사람과 사람의 메시지, 사람과 AI의 질문·답처럼 시간 순서로 주고받는 글을 보일 때.\n- 글 하나에 답글이 달리는 토론은 `List`나 댓글 목록이 맞다. 이 목록은 한 줄로 흐르는 대화다.\n\n## 마크업\n\n```html\n<div class=\"ui-chat\" data-ui=\"chat\" role=\"log\" aria-live=\"polite\" aria-label=\"대화\">\n  <div class=\"ui-chat__day\">10-19 월요일</div>\n\n  <div class=\"ui-chat__msg ui-chat__msg--mine\">\n    <div class=\"ui-chat__text\">막힌 요구 중에 기획 결정이 필요한 건 몇 개야?</div>\n    <div class=\"ui-chat__foot\"><time class=\"ui-chat__time\">14:20</time></div>\n  </div>\n\n  <div class=\"ui-chat__msg\">\n    <div class=\"ui-chat__avatar\"><img src=\"bot.svg\" alt=\"\"></div>\n    <div class=\"ui-chat__head\"><span class=\"ui-chat__author\">HQ Board</span><time class=\"ui-chat__time\">14:20</time></div>\n    <div class=\"ui-chat__text\">4개입니다. 인증 알림 보내기, 서류 인증 취소 위치, …</div>\n    <div class=\"ui-chat__cites\">\n      <button type=\"button\" class=\"ui-chat__cite\" data-cite=\"req:212\"><b>요구</b><span>인증 알림 보내기</span></button>\n    </div>\n    <div class=\"ui-chat__foot\">\n      <span class=\"ui-chat__actions\"><button type=\"button\" class=\"ui-btn ui-btn--ghost ui-btn--icon\" data-chat-copy aria-label=\"답 복사\"><i class=\"ui-icon\" data-icon=\"copy\"></i></button></span>\n    </div>\n  </div>\n\n  <p class=\"ui-chat__note\">김하늘 님이 대화에 들어왔습니다</p>\n</div>\n```\n\n- 메시지는 `ui-chat__msg`, 내 말은 `--mine`이다. 상대 메시지는 얼굴(`__avatar`) · 머리(`__author`·`__time`) · 글(`__text`) · 근거(`__cites`) · 발(`__foot`) 순서다.\n- 내 말에는 얼굴과 이름을 두지 않는다. 시각은 말풍선 아래 발에 둔다.\n- 날짜 구분은 `ui-chat__day`, 들어옴·나감 같은 안내는 `ui-chat__note`다.\n- 근거는 `ui-chat__cite` 단추다. 종류(`<b>`)와 이름을 함께 쓰고, 누르면 `ui-chat:cite`(`detail.cite`)가 난다.\n\n## 행동\n\n- `data-ui=\"chat\"`: 바닥을 보고 있으면 새 메시지를 따라 내려간다. 위를 읽고 있으면 내려가지 않고 「새 메시지」 단추(`ui-chat__jump`)만 띄운다.\n- `Armatura.chat.append(list, { mine, author, avatar, time, text, status, cites })`가 메시지를 만든다. 글은 `textContent`로 들어간다. 서식이 있는 답은 소비자가 만든 노드를 그대로 넘긴다.\n- `Armatura.chat.setStatus(msg, \"sending\" | \"failed\" | null)`: 「보내는 중…」, 「보내지 못했습니다 · 다시 보내기」. 다시 보내기는 `ui-chat:retry`를 낸다.\n- `Armatura.chat.typing(list, true, { author, avatar })`: 상대가 쓰는 중이면 점 셋을 끝에 둔다. 답이 오면 `false`로 지운다.\n- 답이 흘러나오는 동안 글 끝에 `<span class=\"ui-chat__caret\"></span>`을 둔다. 다 오면 지운다.\n- `data-chat-copy` 단추는 그 메시지의 글을 복사하고 1.5초 동안 체크 아이콘을 보인다.\n\n## 움직임\n\n- 입력 중 점은 1200ms로 차례로 떠오른다. 움직임 줄이기에서는 멈춘 점 셋이다.\n- 따라 내려가기는 부드러운 스크롤이고, 움직임 줄이기에서는 바로 옮긴다.\n\n## 소비자가 주는 것\n\n- 메시지 데이터와 보내기·다시 보내기·근거 열기 처리. 이 컴포넌트는 모양과 스크롤만 맡는다.\n- 시각은 제품의 한 꼴(`14:20`, 날이 바뀌면 `ui-chat__day`)로 준다.\n- AI 답에 근거가 없으면 근거가 없다고 글로 말한다. 빈 근거 줄을 두지 않는다.\n\n## 하지 말 것\n\n- 상대 메시지에도 말풍선을 씌우지 않는다. 긴 답이 말풍선 안에 갇히면 읽기 어렵다.\n- 내 말을 키 컬러나 진한 색으로 칠하지 않는다. 회색 말풍선 하나로 충분하다.\n- 위를 읽는 사람을 새 메시지 때문에 바닥으로 끌어내리지 않는다.\n- 오류를 토스트로만 알리지 않는다. 보내지 못한 메시지 아래에 그 자리에서 알린다.\n",
   "previewHeight": 640,
   "thumb": true,
   "usedIn": []
  },
  {
   "name": "CodeBlock",
   "group": "Content",
   "summary": "머리줄(파일 이름·언어·복사)이 달린 코드 상자와, 글 속에 끼우는 인라인 코드다. 줄 번호·줄 강조·diff·긴 줄 처리·펼치기를 갖춘다.",
   "readme": true,
   "readmeSource": "머리줄(파일 이름·언어·복사)이 달린 코드 상자와, 글 속에 끼우는 인라인 코드다. 줄 번호·줄 강조·diff·긴 줄 처리·펼치기를 갖춘다.\n\n## 언제 쓰나\n\n- 설정·명령·응답 예시처럼 여러 줄 코드를 보여 줄 때 쓴다.\n- 글 속 낱말 하나(`order_id`, `retry()`)는 인라인 `ui-code`다.\n- 코드를 고치게 하려면 코드 상자가 아니라 입력 칸(TextField)을 쓴다. 이 상자는 읽기 전용이다.\n\n## 마크업\n\n```html\n<figure class=\"ui-code-block ui-code-block--numbered\" data-ui=\"code-block\"\n        data-file=\"cart.js\" data-lang=\"javascript\" data-highlight=\"3,5-7\">\n  <pre><code>function total(items) { … }</code></pre>\n</figure>\n\n<p>주문 번호는 <code class=\"ui-code\">order_id</code> 로 넘긴다.</p>\n```\n\n- 코드 속 `<`·`&` 는 `&lt;`·`&amp;` 로 적는다.\n- 변형: `--numbered`(줄 번호, 선택되지 않음) · `--wrap`(긴 줄 줄바꿈, 기본은 가로 스크롤).\n- 머리줄은 스크립트가 `data-file`·`data-lang` 으로 만든다. 언어는 `<code class=\"language-js\">` 에서도 읽는다.\n- 인라인 코드(`ui-code`)는 낱말 경계에서 먼저 줄을 바꾸고 정 모자랄 때만 글자 사이에서 꺾는다(`overflow-wrap: break-word`: 표 칸에서도 낱말이 쪼개지지 않고, 모자라면 표가 가로로 스크롤된다). 고정폭 글꼴 스택에는 한글 대체 글꼴이 뒤따라 코드 속 한글 주석의 자간이 벌어지지 않는다.\n\n## 행동\n\n- `data-highlight=\"3,5-7\"` 줄 강조. `data-diff` 는 줄 앞 `+`·`-` 로 바탕을 칠하고(`data-lang=\"diff\"` 도 같다), 칠할 언어는 `data-lang` 이 정한다.\n- `data-max-height=\"240\"` 을 넘으면 「펼치기」 단추가 생긴다(`aria-expanded`).\n- 복사 단추는 `clipboard` 로 원문을 복사하고 1.5초 동안 체크 아이콘과 「복사했습니다」를 보인다. 막히거나 1초 안에 답이 없으면 글자를 선택해 두고 직접 복사하라고 알린다. `data-copy=\"false\"` 로 끈다.\n- `window.hljs`(highlight.js)가 있으면 칠하고, 없거나 모르는 언어면 칠하지 않은 채로 둔다. 상자 자체는 라이브러리에 기대지 않는다.\n- 코드 영역은 `tabindex=\"0\"` 이라 키보드로 가로 스크롤한다.\n\n## 움직임\n\n- 복사 아이콘 교체: `duration-quick`, `scale-large`→1, 투명도, `ease-smooth-out`.\n- 펼치기 화살표 회전: `duration-quick`. 높이는 움직이지 않는다.\n\n## 소비자가 주는 것\n\n- 코드 원문, 언어(`data-lang`), 파일 이름(있으면).\n- highlight.js 와 필요한 언어. 라이브러리의 기본 테마 CSS 는 불러오지 않는다. `.hljs-*` 클래스를 `code-*` 토큰에 잇는 규칙이 `code-block.css` 에 있다.\n\n## 해야 할 것\n\n- 파일 이름이 있으면 머리줄에 적어 어디에 넣을 코드인지 알린다.\n- diff 의 기호 색은 `success-text`·`danger-text` 다. 색만으로 말하지 않게 `+`·`-` 글자를 그대로 둔다.\n\n## 하지 말 것\n\n- highlight.js 기본 테마 CSS 를 함께 불러오지 않는다. 두 테마와 토큰이 어긋난다.\n- 코드에 리터럴 색을 직접 입히지 않는다. 문법 색은 `code-*` 토큰만 쓴다.\n- 사용자 입력을 이스케이프 없이 `pre > code` 안에 넣지 않는다.\n\n## 좁은 폭과 넘침\n\n- 긴 줄이 넘치면 더 있는 쪽 끝이 24px 흐려진다(`pre`에 `data-overflow-start`·`data-overflow-end`, 코어 스크립트가 잰다). 줄 끝 여백은 줄(`__line`)의 오른쪽 안쪽 여백 16px이 맡는다.\n",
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
   "readmeSource": "손으로 자리를 잡아 그리는 편집용 다이어그램이다. 설명하는 글, 발표, 문서의 대표 그림에 쓴다. 인라인 SVG 위에 `ui-diagram__*` 클래스로 색과 글꼴을 입히고, 값은 전부 토큰에서 온다. 밝은 테마와 어두운 테마를 같은 마크업으로 따라간다.\n\n디자인 규칙은 [diagram-design](https://github.com/cathrynlavery/diagram-design)(cathrynlavery, MIT)의 철학을 Armatura 토큰에 맞춘 것이다.\n\n## 언제 쓰나\n\n- 한 가지 주장을 보여 주는 그림이 필요할 때 쓴다. 시스템이 어떻게 이어지는지, 분기가 어떻게 갈리는지, 무엇이 바뀌었는지.\n- 자동으로 배치되는 빠른 초안이 필요하면 텍스트에서 그리기(`fromMermaid`, 아래 「세 가지 길」)를 쓴다. 사용자가 쓴 마크다운 속 그림이 그 경우다.\n- 머메이드로 시작한 그림을 발표나 문서에 싣게 되면 변환하지 말고 Diagram으로 다시 그린다. 같은 내용을 두 방식으로 비교하려면 이 컴포넌트의 [미리보기](preview.html)의 「아키텍처」 그림과 Mermaid 미리보기의 「주문 조회 경로」를 나란히 본다.\n- 데이터를 읽는 차트는 이 컴포넌트가 아니다.\n\n### 그리기 전에\n\n문단이나 표로 말이 되면 그리지 않는다. 그림이 이기는 경우는 관계(누가 누구를 부르는가), 순서, 전후 차이를 한눈에 보여야 할 때뿐이다. 그림 하나는 주장 하나만 말한다.\n\n## 세 가지 길\n\n같은 시스템 안의 그림이 한 모양이 되도록 길을 고른다.\n\n1. **손배치(가장 좋음).** 위 마크업대로 좌표를 직접 잡는다. 발표·문서의 대표 그림은 이 길이다.\n2. **Mermaid 문법 변환(빠른 텍스트 그림, 같은 모양).** `Armatura.diagram.fromMermaid(원문, {caption, slug})`가 Mermaid 문법을 읽어 이 컴포넌트와 같은 클래스로 그린다. Promise 로 `<figure class=\"ui-diagram\">` 를 주고, 지원 밖이면 `null` 이다. `Armatura.diagram.supports(원문)` 은 지원 여부만 동기로 답한다. Mermaid 뷰어(`data-ui=\"mermaid\"`)와 Markdown 의 ```` ```mermaid ```` 블록은 이 길을 먼저 시도한다.\n3. **Mermaid 원본 렌더(지원 밖 종류).** 간트·파이·ER·클래스·여정·마인드맵·타임라인·깃 그래프, 또는 아래 표 밖의 문법. [Mermaid](../Mermaid/README.md) 컴포넌트가 라이브러리로 그린다. 같은 모양은 아니고 토큰 색만 입는다.\n\n### 지원하는 문법\n\n| 종류 | 지원 |\n| --- | --- |\n| `flowchart` · `graph` | 방향 `TD` `TB` `LR` `RL` `BT`. 노드 `A[글]` 사각, `A(글)` 둥근(사각과 같은 모서리 6), `A([글])` 시작·끝(알약), `A{글}` 판단(마름모), `A[(글)]` 저장소(`--store`), `A((글))` 원. 연결 `-->` `---` `-.->`(점선) `==>`(굵게, 초점 선). 라벨 `-->\\|라벨\\|` · `-- 라벨 -->`. 줄 연결 `A --> B --> C`, 묶음 `A & B --> C`. `subgraph 이름 [제목] … end`(점선 영역) |\n| `stateDiagram` · `stateDiagram-v2` | 상태, `[*]` 시작(채운 점)·끝(겹 원), `A --> B : 라벨`, `state \"긴 이름\" as A`, `state X { … }`(영역), `direction` |\n| `sequenceDiagram` | `participant` · `actor`(+ `as` 별칭), `->>` `-->>`(점선 응답) `->` `-->` `-x` `--x` `-)`, 메시지 라벨, `activate`·`deactivate`·`+`·`-` 활성 막대, `Note right of`·`left of`·`over`, `loop` `alt` `opt` `par` `critical` `break`(점선 틀과 머리 라벨, `else`·`and`·`option`) |\n| 초점 | `classDef focal …` 와 `class A focal`, `A:::focal`. 클래스 이름이 `focal` 일 때만 `accent` 로 칠한다 |\n| 접근성 | `accTitle`(없으면 첫 노드 이름들) · `accDescr`(그림 밑 설명) |\n\n### 무시하는 문법\n\n`style` · `linkStyle` · `click` · `classDef`(이름이 `focal` 이 아닌 것) · `class`(`focal` 이 아닌 것) · `direction`(영역 안) · `autonumber` · `rect`(색 배경) · 상태도의 `note`·상태 설명. 무시한 것은 `figure.__armaturaDiagram.ignored` 에 남는다. 색을 원문에 박아도 따라가지 않는다.\n\n읽지 못하는 것은 `null` 이 되어 Mermaid 렌더로 간다: 노드 모양 `[[ ]]` `{{ }}` `[/ /]` `>`, 양방향·`--o` 연결, 영역에 직접 이어지는 연결, 상태도의 `<<choice>>` `<<fork>>` 와 동시 영역(`--`), 시퀀스의 `box` `create` `destroy` `link`.\n\n### 자동 배치가 규칙을 지키는 방법\n\n- 흐름도·상태도는 ELK(`layered`, 직각 라우팅)로 자리를 잡는다. 노드 사이 48, 층 사이 64, 결과 좌표는 4px 격자에 맞춘다. 꺾이는 곳은 반지름 8의 사분원이다.\n- 한 변에 여러 연결이 닿으면 ELK 의 port 제약(`FIXED_SIDE`, 균등 분배)으로 따로 붙는다. 연결 수가 많으면 노드를 12×(수+1) 이상으로 키워 12px 간격을 지킨다. 시작·끝 점처럼 작은 노드는 변을 나눠 쓴다. 마름모·원·알약에는 끝점을 윤곽에 맞춘다.\n- 라벨은 가장 긴 직선 구간부터 시험한다. 선과 8px 떨어지게(가로면 위, 세로면 옆) 놓고, 노드·다른 선·다른 라벨과 겹치면 구간을 따라 밀거나 다음 구간으로 간다. 자리가 끝내 없으면 선 위에 놓고 `__armaturaDiagram.warnings` 에 남긴다.\n- 화살표를 상자보다 먼저 그린다. 노드 이름은 `font-sans` 600 13px, 한글 라벨 12px.\n- 시퀀스는 라이브러리 없이 직접 계산한다. 생명선 간격은 상자 폭과 메시지·메모 라벨 폭에서 구해 4px 격자로 올린다.\n- 노드 9개·연결 12개를 넘으면 그림 밑에 「노드가 많습니다 — 개요와 세부로 나눠 그리기를 권합니다」를 보인다.\n- ELK 는 무겁다(약 1.5MB). 흐름도·상태도를 처음 그릴 때만 `https://cdn.jsdelivr.net/npm/elkjs@0.9.3/lib/elk.bundled.js` 를 불러오고, 시퀀스는 불러오지 않는다. 불러오지 못하면(오프라인) `null` 이라 Mermaid 렌더로 간다.\n\n## 마크업\n\n```html\n<figure class=\"ui-diagram\">\n  <div class=\"ui-diagram__scroll\" role=\"region\" aria-labelledby=\"dg-cap\" tabindex=\"0\">\n    <svg class=\"ui-diagram__svg\" style=\"--_w:480px\" viewBox=\"0 0 480 160\"\n         role=\"img\" aria-labelledby=\"dg-title dg-desc\">\n      <title id=\"dg-title\">주문 조회 경로</title>\n      <desc id=\"dg-desc\">브라우저 요청이 주문 서비스에서 캐시로 간다.</desc>\n      <defs>\n        <marker id=\"dg-arrow\" markerUnits=\"userSpaceOnUse\" markerWidth=\"10\" markerHeight=\"8\" refX=\"9\" refY=\"4\" orient=\"auto\">\n          <polygon class=\"ui-diagram__head\" points=\"0 0, 10 4, 0 8\"/>\n        </marker>\n      </defs>\n      <!-- 화살표를 먼저, 노드를 나중에 그린다 -->\n      <path class=\"ui-diagram__edge\" d=\"M152,64 H248\" marker-end=\"url(#dg-arrow)\"/>\n      <rect class=\"ui-diagram__label-mask\" x=\"184\" y=\"40\" width=\"32\" height=\"16\" rx=\"2\"/>\n      <text class=\"ui-diagram__label ui-diagram__label--ko\" x=\"200\" y=\"52\" text-anchor=\"middle\">요청</text>\n      <rect class=\"ui-diagram__node-mask\" x=\"24\" y=\"32\" width=\"128\" height=\"64\" rx=\"6\"/>\n      <rect class=\"ui-diagram__node ui-diagram__node--external\" x=\"24\" y=\"32\" width=\"128\" height=\"64\" rx=\"6\"/>\n      <text class=\"ui-diagram__name\" x=\"88\" y=\"70\" text-anchor=\"middle\">브라우저</text>\n      <!-- … -->\n    </svg>\n  </div>\n  <figcaption class=\"ui-diagram__caption\" id=\"dg-cap\">그림이 말하는 주장을 한 문장으로.</figcaption>\n</figure>\n```\n\n- 손배치 마크업에는 스크립트가 없다. 좌표는 손으로 잡는다. 자동 배치는 아래 `fromMermaid` 길에서만 쓴다.\n- SVG 안 `fill`·`stroke`·`font`는 속성으로 쓰지 않고 클래스로 칠한다. 리터럴 색은 쓰지 않는다.\n- 가로 스크롤 상자(`ui-diagram__scroll`)가 좁은 화면에서 그림을 스크롤하게 한다. 칸이 viewBox 폭의 90% 이상이면 그만큼 줄여 넣고(글 폭에 맞춰 그린 그림이 안쪽 여백 몇 px 때문에 넘김 안내를 달지 않게), 그보다 좁을 때만 스크롤한다. 이 상자는 `tabindex=\"0\"`이어야 키보드로 옮길 수 있다. `--_w`에는 viewBox 폭을 그대로 적는다. 더 작게 적으면 글자까지 줄어든다.\n- 마커 `id`는 그림마다 접두를 붙인다(`dg-arch-arrow`). 한 문서에 그림이 둘이면 접두가 겹치지 않아야 한다.\n\n## 클래스\n\n| 클래스 | 뜻 |\n| --- | --- |\n| `__node-mask` | 노드 밑에 까는 불투명 바탕. 화살표가 상자 안으로 비치지 않게 한다 |\n| `__node` | 노드 상자(테두리 `text`, 바탕 `surface`). 그림자는 없다 |\n| `__node--store` · `--external` · `--async` · `--focal` | 저장소(움푹한 바탕) · 외부(옅은 테두리) · 선택(점선 테두리) · 초점(`accent`) |\n| `__tag` · `__tag-text` | 종류 꼬리표. 알약이 아니라 모서리 2의 사각형이고, 글자는 라틴 원문 그대로 `font-mono` 11px(대문자 변환·자간 없음). 상자는 높이 16, 너비는 글자 수 × 6.6 + 8을 4의 배수로 올린 값 |\n| `__name` · `__sub` | 이름(`font-sans` 600, 12px) · 기술 보조 글자(`font-mono` 11px, 포트·URL 같은 라틴만) |\n| `__edge` · `--focal` · `--link` · `--async` | 화살표 · 핵심 경로(`accent`, 2px) · 외부·API(`info`) · 선택·응답·비동기(점선 5 4) |\n| `__head` · `--focal` · `--link` | 마커 속 삼각형 |\n| `__label-mask` · `__label` · `--ko` · `--focal` · `--link` | 화살표 라벨과 그 마스크 |\n| `__zone` · `__zone-label` | 신뢰 경계 같은 영역(점선, `surface-sunken`) |\n| `__row-label` · `__rule` · `__legend-text` | 행 이름 · 가는 구분선 · 범례 글자 |\n\n## 역할과 토큰\n\ndiagram-design의 색 역할을 이렇게 옮겼다.\n\n| 역할 | 토큰 | 쓰임 |\n| --- | --- | --- |\n| paper | `surface` | 그림 바탕, 노드 바탕, 라벨 마스크 |\n| paper-2 | `surface-sunken` | 영역(zone), 저장소 노드 |\n| ink | `text` | 이름, 기본 노드 테두리 |\n| muted | `text-2` | 기본 화살표, 보조 글자 |\n| soft | `text-3` | 라틴 화살표 라벨, 영역 이름 |\n| rule | `border` | 바깥 틀, 구분선 |\n| rule-solid | `border-strong` | 외부·선택 노드 테두리, 꼬리표 테두리 |\n| accent · accent-tint | `accent` · `accent-soft` | 초점 한두 곳. 노드 바탕은 `accent-soft`, 글자는 `accent-text` |\n| link | `info` | 외부 시스템·API 화살표 |\n\n한 테마에서 `accent`와 `info`의 색이 가까우면(기본 스타일이 그렇다) 굵기가 둘을 가른다. 핵심 경로는 2px, 외부 호출은 1.2px이고, 범례가 이 둘을 따로 보인다. 색만으로 뜻을 말하지 않는다.\n\n## 규칙\n\n- **초점은 한 그림에 한두 개.** 모든 상자를 강조하면 아무것도 강조되지 않는다. 노드 하나와 그에 닿는 화살표 하나가 보통이다.\n- **연결선은 직각만.** 꺾이는 곳은 반지름 8의 사분원이다. 대각선은 쓰지 않는다. 선은 상자 변에 수직으로 나가고 들어가며, 모서리에서 8px 이상 떨어진 자리에 붙는다.\n- **라벨은 선 위가 아니라 곁에.** 라벨 마스크와 선 사이에 6~10px 틈을 둔다. 마스크는 불투명이라 뒤의 선이 비치지 않고, 나중에 그린 노드를 덮지 않는다.\n- **겹치지 않는다.** 선끼리 같은 길을 달리지 않는다. 한 변에 여러 연결이 닿으면 12px 이상 떨어진 따로 붙는 점을 쓴다. 상관없는 상자 뒤로 선을 지나가게 하지 않는다. 길이 막히면 돌아가거나 그림을 나눈다.\n- **4px 격자.** 상자 위치·폭·높이·간격은 4의 배수다. 글자 크기·모서리 반지름·선 굵기는 예외다.\n- **예산.** 한 그림에 상자 9개, 화살표 12개 이하. 넘으면 개요와 세부로 둘로 나눈다. 같은 표기가 반복될 때만 범례를 아래 가로 띠로 둔다.\n- **접근성.** `svg`에 `role=\"img\"`와 `aria-labelledby`, 첫 자식 `<title>`, 한 문장의 `<desc>`. 그림 밑 `<figcaption>`은 그림이 말하는 주장을 한 문장으로 쓴다. 제목·설명의 `id`는 그림마다 접두를 붙인다.\n- **그림자는 없다.** 면은 테두리로 가른다.\n\n## 한글 라벨\n\n- 한글 이름은 12px 아래로 줄이지 않는다. 안 들어가면 이름을 줄인다.\n- 화살표 라벨은 라틴이면 `font-mono` 12px 원문 그대로(`HTTPS`, `cancelReminder`), 한글이면 12px `font-sans` 500(`__label--ko`)이다. 어느 쪽도 대문자 변환·자간 넓힘이 없고, 마스크 높이는 16이다. 식별자의 대소문자가 뜻이므로 글자를 바꾸지 않는다.\n- 기술 보조 글자는 번역하지 않고 라틴 그대로 둔다(`nginx :443`).\n- 폭은 글자마다 센다. 한글 한 글자는 1em, 라틴·숫자·공백은 0.6em이다. 글자 폭에 여백을 더한 값을 4의 배수로 올림해 상자와 마스크 폭을 정한다. 한글 글자 수만 세면 숫자와 공백이 빠져 상자가 좁아진다.\n\n## 움직임\n\n없다. 읽는 그림은 움직이지 않는다.\n\n## 하지 말 것\n\n- 색을 `fill=\"#…\"`로 박지 않는다.\n- 화살표를 상자보다 나중에 그리지 않는다. 선이 상자 위로 올라온다.\n- 같은 표기가 한 번뿐인데 범례를 달지 않는다.\n- 한 그림에 두 가지 이야기를 담지 않는다.\n\n## 좁은 폭과 넘침\n\n- 그림이 칸보다 넓으면 더 있는 쪽 끝이 흐려지고, 그림 아래에 Mermaid와 같은 안내 「그림이 넓어 옆으로 넘겨 보아야 합니다(가로 스크롤).」(`ui-diagram__overflow-hint`)가 보인다. 안내 문단은 스크립트가 붙인다. Mermaid 안의 그림은 Mermaid 의 안내를 쓴다.\n",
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
   "readmeSource": "해야 할 것과 하지 말 것을 나란히 놓는 두 칸이다. 칸 위의 성공·위험 띠와 판정 이름표가 어느 쪽인지 알리고, 그 아래에 예시와 설명이 온다.\n\n## 언제 쓰나\n\n- 문서에서 같은 상황의 좋은 예와 나쁜 예를 견줘 보일 때 쓴다. 부품 사용 규칙, 문구 규칙, 배치 규칙이 여기에 든다.\n- 화면의 상태를 알리는 일은 `Alert`·`Banner`다. 이 부품은 규칙을 설명하는 문서용이다.\n- 견줄 예시 없이 규칙만 늘어놓을 때도 쓸 수 있다. 예시 자리를 빼고 이름표와 목록만 둔다.\n\n## 마크업\n\n```html\n<div class=\"ui-do-dont\">\n  <figure class=\"ui-do-dont__item ui-do-dont__item--do\">\n    <div class=\"ui-do-dont__example\">…예시 마크업…</div>\n    <figcaption class=\"ui-do-dont__body\">\n      <p class=\"ui-do-dont__verdict\"><i class=\"ui-icon\" data-icon=\"check-circle\" data-weight=\"fill\"></i>해야 할 것</p>\n      <p class=\"ui-do-dont__text\">확인 단추는 동작 이름을 반복한다.</p>\n    </figcaption>\n  </figure>\n  <figure class=\"ui-do-dont__item ui-do-dont__item--dont\">\n    <div class=\"ui-do-dont__example\">…예시 마크업…</div>\n    <figcaption class=\"ui-do-dont__body\">\n      <p class=\"ui-do-dont__verdict\"><i class=\"ui-icon\" data-icon=\"x-circle\" data-weight=\"fill\"></i>하지 말 것</p>\n      <p class=\"ui-do-dont__text\">「확인」「예」처럼 무슨 일인지 알 수 없는 글자를 쓰지 않는다.</p>\n    </figcaption>\n  </figure>\n</div>\n```\n\n- 칸 위 4px 띠는 해야 할 것이 `success`, 하지 말 것이 `danger`다. 판정 이름표는 같은 계열의 글자색(`success-text`·`danger-text`)에 채운 아이콘(`check-circle`·`x-circle`)과 글자를 함께 둔다. 색만으로 구별하지 않는다.\n- 예시 자리(`__example`)는 `bg-subtle` 바탕에 가운데 정렬, 최소 높이 128px, 안쪽 여백 24px다. 예시가 넓으면 칸 안에서 가로로 민다. 예시가 없으면 이 자리를 빼고, 띠 바로 아래에 이름표가 온다.\n- 설명은 한 문장이면 `__text`(`body-sm`, `text-2`), 여러 개면 `__list`(점 목록)다.\n- 칸은 `surface` 면에 1px `border`, `radius-lg` 모서리다. 두 칸 사이는 16px이다.\n- 목록으로 쓸 때는 바깥을 `ul.ui-do-dont`, 칸을 `li.ui-do-dont__item`으로 둬도 된다.\n\n## 좁은 폭\n\n- 칸은 최소 256px이다. 부모 폭이 두 칸에 모자라면 한 줄에 하나씩 쌓이고, 해야 할 것이 위에 온다. 390px 화면에서는 늘 쌓인다.\n- 예시가 칸보다 넓으면 예시 자리 안에서 가로로 민다. 칸이 화면 밖으로 넘치지 않는다.\n\n## 행동\n\n없다. 스크립트가 필요 없다.\n\n## 움직임\n\n없다.\n\n## 소비자가 주는 것\n\n- 판정 이름표 글자. 문서 사이트는 README 절 이름과 같은 「해야 할 것」·「하지 말 것」을 쓴다.\n- 예시 마크업과 설명 글. 예시는 실제 부품으로 짓는다. 그림 파일로 대신하지 않는다.\n\n## 해야 할 것\n\n- 두 칸은 같은 상황을 다룬다. 해야 할 것 칸과 하지 말 것 칸의 예시는 한 곳만 다르게 만든다.\n- 해야 할 것을 먼저(왼쪽·위) 둔다.\n- 설명은 규칙 한 문장으로 쓴다. 왜 그런지는 한 절로 덧붙인다.\n\n## 하지 말 것\n\n- 띠 색만 바꾸고 이름표를 빼지 않는다. 색을 구별하지 못하는 사람에게는 두 칸이 같아 보인다.\n- 한 묶음에 칸을 셋 넘게 두지 않는다. 비교가 흐려진다.\n- 나쁜 예시를 실제 화면처럼 눌리게 두지 않는다. 예시 안 단추는 시연용이다.\n",
   "previewHeight": 640,
   "thumb": true,
   "usedIn": []
  },
  {
   "name": "Example",
   "group": "Content",
   "summary": "부품 예시를 보이는 틀이다. 위 막대에서 테마(밝음·어두움)와 폭(넓게·390)을 바꾸고, 예시의 코드를 펼치거나 복사한다.",
   "readme": true,
   "readmeSource": "부품 예시를 보이는 틀이다. 위 막대에서 테마(밝음·어두움)와 폭(넓게·390)을 바꾸고, 예시의 코드를 펼치거나 복사한다.\n\n## 언제 쓰나\n\n- 문서에서 부품의 한 쓰임을 실제 마크업으로 보이고, 같은 예시를 어둡게·좁게 바꿔 볼 때 쓴다.\n- 코드만 보일 때는 `CodeBlock`이다. 예시 없이 규칙을 견줄 때는 `DoDont`다.\n- 화면 하나 전체를 보일 때는 `data-src`로 그 화면의 미리보기 문서를 iframe으로 넣는다.\n\n## 마크업\n\n```html\n<figure class=\"ui-example\" data-ui=\"example\">\n  <figcaption class=\"ui-example__bar\"><p class=\"ui-example__title\">확인 대화상자의 단추</p></figcaption>\n  <div class=\"ui-example__stage\">\n    <div class=\"ui-example__canvas\">\n      <div class=\"ui-cluster ui-cluster--8\">\n        <button type=\"button\" class=\"ui-btn ui-btn--secondary\">취소</button>\n        <button type=\"button\" class=\"ui-btn ui-btn--danger\">계정 삭제</button>\n      </div>\n    </div>\n  </div>\n</figure>\n\n<!-- 다른 문서를 iframe 으로: 테마는 주소의 ?theme= 로 넘긴다 -->\n<figure class=\"ui-example\" data-ui=\"example\" data-src=\"components/Button/preview.html\" data-code=\"off\">\n  <figcaption class=\"ui-example__bar\"><p class=\"ui-example__title\">Button 미리보기</p></figcaption>\n</figure>\n```\n\n- 막대 오른쪽의 조작은 스크립트가 만든다. 테마 분할 선택(밝음·어두움), 폭 분할 선택(넓게·390), 「코드」 펼치기 단추, 코드 복사 단추(`CopyButton`) 순서다. 모두 `sm`(32px)이다. 코드를 펼치면 막대의 복사 단추는 숨고 `CodeBlock` 머리줄의 「복사」 단추 하나만 남는다.\n- 무대(`__stage`)는 쪽 테마의 `bg-subtle` 바탕이다. 그 안 캔버스(`__canvas`)에 고른 테마의 `data-theme`이 걸려 `bg` 바탕과 그 테마의 토큰으로 칠해진다. 테마별 부품 규칙(어두운 테마의 중립 `Badge` 바탕, `Mermaid` 색)도 가장 가까운 `data-theme`을 따르므로, 어두운 쪽 안의 밝은 캔버스는 밝은 규칙으로 그려진다. 쪽에 `data-preset`이 걸려 있으면 캔버스에도 그 프리셋이 다시 걸린다. 무대와 캔버스가 갈려 어두운 예시도 쪽 안에서 경계가 보인다.\n- 폭 390을 고르면 루트에 `data-width=\"390\"`이 붙고 캔버스가 390px(무대가 더 좁으면 무대 폭)이 된다.\n- 코드는 `template.ui-example__source`의 글자다. 없으면 캔버스 안 마크업이고, 스크립트가 바꾼 아이콘은 `<i class=\"ui-icon\" data-icon>` 꼴로 되돌려 보인다. 펼친 코드는 `CodeBlock`(`--wrap`, 긴 줄은 상자 폭에서 줄바꿈)이라 머리줄에 언어와 복사 단추가 있다. 언어는 `data-lang`(기본 `html`), 파일 이름은 `data-file`이다.\n- 상자는 `surface` 면, 1px `border`, `radius-lg` 모서리다. 막대·무대·코드는 1px 선으로 나뉜다.\n\n## 좁은 폭\n\n- 상자 폭이 480px보다 좁으면 제목이 한 줄을 차지하고, 조작 묶음은 그 아래 줄에서 왼쪽부터 놓인다.\n- 캔버스 안 예시는 상자 폭을 따른다. 넓은 예시는 무대 안에서 가로로 민다.\n- 인라인 예시의 폭 390은 상자 폭만 줄인다. 화면 폭(`@media`)에 걸린 규칙은 바뀌지 않는다. 컨테이너 쿼리로 짠 부품(표 쌓기, 위 막대 접기 등)은 바뀐다. 휴대폰 모양 전체를 보이려면 `data-src` iframe을 쓴다. iframe은 폭이 실제로 390px이 되어 `@media` 규칙까지 바뀐다.\n\n## 행동\n\n- 테마·폭을 바꾸면 `ui-example:change`(`detail.theme`, `detail.width`)가 오른다. 처음 테마는 `data-theme-value`, 없으면 쪽의 테마다. `data-theme-value`가 없는 예시는 쪽 테마(`html`의 `data-theme`, 없으면 운영체제 설정)가 바뀌면 따라 바뀐다. 사용자가 막대에서 테마를 고르거나 `set({ theme })`을 부르면 그 뒤로는 고른 값에 머문다. `data-src` 예시도 같고, 테마가 바뀌면 iframe을 새 주소로 다시 연다. 처음 폭은 `data-width-value`, 없으면 넓게다.\n- 「코드」 단추는 `aria-expanded`·`aria-controls`로 코드 칸을 펼치고 접는다. 펼치면 글자가 「코드 접기」로 바뀐다.\n- 막대 복사 단추가 실패하면(`CopyButton` 실패 쪽) 코드 칸을 펼치고 그 글자를 선택해 둔다. 말풍선·낭독 문구는 `CopyButton`과 같다.\n- `data-src`: 캔버스에 iframe을 넣고 주소 끝에 `?theme=light|dark`를 붙인다. 테마를 바꾸면 iframe을 새 주소로 다시 연다. iframe 안 문서가 `components/standalone.js`로 내용 높이를 `postMessage`(`armatura:preview-height`)로 알려 오면 그 높이에 맞춘다. 처음 높이는 320px이다.\n- 끄기: `data-themes=\"off\"`(테마 선택 없음) · `data-widths=\"off\"`(폭 선택 없음) · `data-code=\"off\"`(코드 단추·복사 없음).\n- 명령형: `Armatura.example.set(el, { theme, width })` · `.state(el)` · `.source(el)` · `.code(el, open)`.\n- 키보드: 분할 선택은 방향키, 단추는 Enter·Space다.\n\n## 움직임\n\n- 분할 선택의 알약 이동은 `SegmentedControl`과 같다. 코드 단추의 갈매기는 `duration-fast`로 180도 돈다. 코드 칸 높이와 캔버스 폭은 움직이지 않는다.\n\n## 소비자가 주는 것\n\n- 예시 마크업과 제목. 코드로 보일 글자가 캔버스 마크업과 다르면 `template.ui-example__source`.\n- `data-src` 예시의 문서. 그 문서는 `components/standalone.js`를 불러야 테마와 높이가 맞는다.\n\n## 해야 할 것\n\n- 예시 하나에 쓰임 하나를 보인다. 제목은 그 쓰임을 부른다(「확인 대화상자의 단추」).\n- 예시는 실제 부품 마크업으로 짓는다. 코드 칸의 글자를 그대로 붙여 넣으면 같은 모양이 나와야 한다.\n\n## 하지 말 것\n\n- 예시 안에 쪽 전용 CSS를 넣지 않는다. 복사한 코드가 다르게 보인다.\n- 한 상자에 여러 예시를 늘어놓지 않는다. 비교가 필요하면 상자를 나누거나 `DoDont`를 쓴다.\n- 인라인 예시의 폭 390을 휴대폰 화면 확인으로 대신하지 않는다. 화면 폭 규칙은 `data-src` iframe에서 본다.\n",
   "previewHeight": 1500,
   "thumb": true,
   "usedIn": []
  },
  {
   "name": "Heading",
   "group": "Content",
   "summary": "화면과 절의 제목. 모양 단계(`display`·1·2·3)와 제목 옆 배지·동작 줄, 위 설명(eyebrow)이 있다.",
   "readme": true,
   "readmeSource": "화면과 절의 제목. 모양 단계(`display`·1·2·3)와 제목 옆 배지·동작 줄, 위 설명(eyebrow)이 있다.\n\n## 언제 쓰나\n\n- 화면 제목, 절 제목, 카드 제목처럼 아래 내용의 이름이 될 때 쓴다.\n- 절 머리에 건수·동작이 붙는 구조는 `Section`이 이미 갖고 있다. 이 컴포넌트는 글자 모양과 제목 줄만 맡는다.\n- 큰 숫자는 제목이 아니다. 요약 수치는 `Stat`을 쓴다. `ui-heading--display`는 제목 자리에 큰 글자가 필요한 첫 화면용이다.\n\n## 마크업\n\n```html\n<div class=\"ui-heading-group\">\n  <p class=\"ui-heading__eyebrow\">이번 주</p>\n  <div class=\"ui-heading-row\">\n    <h2 class=\"ui-heading ui-heading--1\">주문 현황</h2>\n    <span class=\"ui-badge ui-badge--success\"><span class=\"ui-badge__dot\"></span>정상</span>\n    <div class=\"ui-heading-row__actions\">\n      <button type=\"button\" class=\"ui-btn ui-btn--primary ui-btn--sm\">새 주문</button>\n    </div>\n  </div>\n  <p class=\"ui-heading__desc\">지난 7일 동안 들어온 주문을 상태별로 모았습니다.</p>\n</div>\n```\n\n- 모양: `ui-heading--display-lg`(56px) · `--display`(36px) · `--1`(26px, 500px 이하 24px) · `--2`(20px) · `--3`(16px). 클래스만 쓰면 `--2`다. 글자는 모두 `--type-*` 토큰이다.\n- `ui-heading--display-lg`는 랜딩 첫 화면의 큰 제목(히어로) 하나에만 쓴다. `display-lg` 토큰(700 56/64, 자간 -0.035em)에 `text-wrap: balance`다.\n- **태그 단계와 모양 단계는 따로 고른다.** 문서 구조는 `h1`~`h6`로, 보이는 크기는 `--1`~`--3`로 정한다. 절 제목이 `h2`여도 화면에서 작게 보여야 하면 `<h2 class=\"ui-heading ui-heading--3\">`이다. 단계를 건너뛰지 않는다.\n- `ui-heading__eyebrow`는 `overline` 스타일의 위 설명이다. `ui-heading__desc`는 아래 설명이다.\n- `ui-heading-row`는 제목·배지·동작을 한 줄에 놓고, 좁으면 줄을 바꾼다. 동작은 `ui-heading-row__actions`로 묶어 오른쪽 끝으로 민다. 줄의 폭이 520px 이하이면 동작이 다음 줄 왼쪽에서 시작한다(컨테이너 쿼리라 화면 폭이 아니라 줄의 폭을 본다).\n- 4단 `ui-heading--4`(14px)가 있다. 절(`Section`)·서랍 몸 안의 `ui-heading--3`도 같은 14px로 내려가 절 제목(15px)과 서랍 제목(16px)의 위계를 뒤집지 않는다.\n\n## 움직임\n\n없다. 제목은 움직이지 않는다.\n\n## 소비자가 주는 것\n\n- 제목 글자와 알맞은 태그(`h1`~`h6`). 화면에 `h1`은 하나다.\n- 배지 글자, 동작 단추.\n\n## 해야 할 것\n\n- 제목은 무엇의 이름인지 한눈에 읽히게 쓴다.\n- 한 화면에 모양 단계를 세 개 넘게 쓰지 않는다.\n- 제목에는 `text-wrap: balance`가 걸려 있다. 줄바꿈을 직접 넣지 않는다.\n\n## 하지 말 것\n\n- 모양이 마음에 든다는 이유로 태그 단계를 바꾸지 않는다. 낭독기 사용자가 구조를 잃는다.\n- `ui-heading` 안에 배지·단추를 넣지 않는다. `ui-heading-row`에 나란히 둔다.\n- `display`·`display-lg`를 절 제목에 쓰지 않는다. `display-lg`는 앱 화면(대시보드·목록)에 쓰지 않는다.\n\n## 좁은 폭과 넘침\n\n- 제목 줄(`ui-heading-row`)이 든 묶음(`ui-heading-group`)은 자기 폭을 잰다. 520px보다 좁으면 단추(`__actions`)가 설명 뒤 줄로 간다. 순서는 제목(+배지) → 설명 → 단추다. 넓은 화면 배치는 그대로다.\n- 600px 미만에서는 `display-lg`가 `display` 크기(36/44)로 내려간다. 56px로는 390px 한 줄에 네댓 글자만 들어간다. 500px 이하에서 `display`는 31/38, `--1`은 24/32다.\n- 600px 미만에서 `--2`는 18/26·600으로 내려간다. `--1`(500px 이하 24)과 6px 이상, `--3`(17)과 1px 벌어지고 굵기는 `--1`(700)과 갈린다. 구역 제목과 그 아래 기능 제목이 같은 단계로 읽히지 않는다.\n- 600px 미만에서 `--3`은 17/24다(카드 제목·절 제목과 같은 크기). 절·서랍 안의 소제목(`--4`, `.ui-section .ui-heading--3`, `.ui-drawer__body .ui-heading--3`)은 16/24·600이라 본문(좁은 폭 16px)보다 작지 않다.\n",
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
   "readmeSource": "키보드 키를 글자로 보이는 작은 자판 모양 표시. 기본 `ui-kbd`는 툴팁 CSS에 있고, 이 컴포넌트가 크기와 키 조합을 더한다.\n\n## 언제 쓰나\n\n- 단축키 안내, 도움말 문장 안의 키 이름, 메뉴 항목 오른쪽의 단축키 표시에 쓴다.\n- 눌러서 동작하는 요소가 아니다. 동작은 `Button`이 맡는다.\n\n## 마크업\n\n```html\n<kbd class=\"ui-kbd\">Esc</kbd>\n\n<span class=\"ui-kbd-combo\">\n  <kbd class=\"ui-kbd\">⌘</kbd><span class=\"ui-kbd-combo__sep\" aria-hidden=\"true\">+</span><kbd class=\"ui-kbd\">K</kbd>\n</span>\n```\n\n- 크기: `ui-kbd--sm` · 기본 · `ui-kbd--lg`. 문장 안에서는 기본, 단축키 목록에서는 `--lg`가 읽기 좋다.\n- `ui-kbd--sm`은 글자 11px, 높이 20px(선 포함), 최소 폭 20px다. 작은 단추(`ui-btn--sm`, 32px) 안의 「⌘ K」처럼 좁은 자리에 쓴다. 11px 아래로는 ⌘ 같은 기호가 읽히지 않아 더 줄이지 않는다. 글 속 키(`ui-prose kbd`, 12px·21px)와는 한 단계 차이다.\n- 키 조합은 `ui-kbd-combo`로 묶는다. 사이의 「+」는 `aria-hidden`이고, 조합이 줄 중간에서 갈라지지 않는다(`nowrap`).\n- 툴팁 안에서는 `ui-tooltip .ui-kbd`가 투명 바탕으로 바뀐다.\n\n## 움직임\n\n없다.\n\n## 소비자가 주는 것\n\n- 키 이름. 맥 전용 기호(⌘ ⌥ ⇧)와 글자(Ctrl Alt Shift)는 제품이 사용자 환경에 맞춰 고른다.\n- 단축키가 실제로 동작하게 하는 일. 이 컴포넌트는 모양만 준다.\n\n## 해야 할 것\n\n- 실제 키 이름 그대로 쓴다(`Esc`, `Enter`). 영문 키 표기는 대소문자를 키보드 글자대로 맞춘다.\n- 키 하나는 `kbd` 하나다. 조합은 `kbd`를 나란히 둔다.\n- 단축키를 알려 줄 때 무엇을 하는 단축키인지 같은 문장에 쓴다.\n\n## 하지 말 것\n\n- `ui-kbd`를 단추처럼 눌리게 만들지 않는다.\n- 「Ctrl+K」를 한 `kbd` 안에 통째로 넣지 않는다. 낭독기와 줄바꿈이 둘 다 어긋난다.\n- 장식 용도로 쓰지 않는다.\n",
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
   "readmeSource": "마크다운이 바뀐 HTML 을 시스템 글꼴과 간격으로 읽게 하는 글 스타일 `ui-prose` 와, 변환·정화·렌더를 한 번에 하는 `Armatura.markdown.render` 다.\n\n## 언제 쓰나\n\n- 도움말·공지·README 처럼 마크다운으로 쓴 글을 화면에 보일 때 쓴다.\n- 입력 칸이 있는 화면의 구성에는 쓰지 않는다. 글만 읽히는 영역이다.\n\n## 마크업\n\n```html\n<div id=\"doc\" class=\"ui-prose\"></div>\n<script src=\".../marked.min.js\"></script>\n<script src=\".../purify.min.js\"></script>\n<script>Armatura.markdown.render('doc', source);</script>\n```\n\n- 제목(h1~h4)·문단·목록·작업 목록·인용·표·구분선·그림(figure/figcaption)·코드·각주·`kbd`·`mark`·`details` 의 모양이 정해져 있다. 표는 Table 클래스 없이도 같은 모양이다.\n- 인용(`blockquote`)은 `Blockquote` 부품과 한 모양이다. 바탕 없이 본문 글자(`text`), 왼쪽에 따옴표 기호(`quotes` fill, `text-3`, 24px), 본문은 기호 폭 + 12px 들여 쓴다. 글 안에 `ui-blockquote` 부품을 넣으면 이 규칙은 그 안에 걸리지 않는다(`:where(.ui-prose) blockquote:not(.ui-blockquote *)`).\n- 글 폭은 `prose-max`(640px)에서 멈추고 한글은 `keep-all` 이다.\n- 서랍·패널 안에 두는 글은 `ui-prose ui-prose--sm`(14px, 제목 15px 이하)을 쓴다. 서랍 제목보다 글 제목이 커 보이지 않는다.\n- 문단 뒤의 `figure`도 다른 요소처럼 16px 간격이 생긴다. 인라인 코드는 낱말 경계에서 먼저 줄을 바꾸고(`overflow-wrap: break-word`: 표 칸에서도 낱말이 쪼개지지 않고, 모자라면 표가 가로로 스크롤된다), 정 모자랄 때만 글자 사이에서 꺾는다.\n\n## 행동\n\n- `Armatura.markdown.render(el, source, {sanitize})`: `window.marked` 로 변환하고 **`window.DOMPurify` 로 정화한 뒤에만** 넣는다. `sanitize` 는 DOMPurify 설정 객체로, 허용을 더할 때만 준다. 정화를 끌 수는 없다.\n- DOMPurify 가 없으면 렌더를 거부하고 콘솔에 경고하며 원문을 글자로 보인다.\n- 제목에는 id 와 앵커(`#`)가 붙는다. 가리키면 나타난다.\n- ```` ```mermaid ```` 코드 블록은 Mermaid 뷰어로, 다른 코드 블록은 CodeBlock 으로 감싼다. 뷰어는 Armatura 렌더(Diagram 규칙, 흐름도·상태도·시퀀스의 지원 문법)를 먼저 시도하고, 지원 밖이면 mermaid 라이브러리로 그린다. 글 요소에 `data-mermaid-renderer=\"mermaid\"` 를 주거나 `render(el, src, {mermaid: \"mermaid\"})` 로 부르면 Mermaid 로 강제한다. 뷰어(Mermaid 컴포넌트)가 없으면 Diagram 그림만 직접 넣고, 지원 밖이면 코드 블록으로 남는다. mermaid 라이브러리는 지원 밖 종류에만 필요하다.\n- `data-ui=\"markdown\"` 요소 속 `<script type=\"text/markdown\">` 도 같은 길로 그린다.\n\n## 움직임\n\n- 앵커 `#` 나타남: `duration-quick`, `ease-smooth-out`, 투명도만.\n\n## 소비자가 주는 것\n\n- 마크다운 원문, marked·DOMPurify(필수), highlight.js·mermaid(코드·다이어그램을 쓸 때).\n- 각주는 marked 가 만들지 않는다. `sup` 링크와 `ol.footnotes` 를 HTML 로 직접 적는다.\n\n## 해야 할 것\n\n- 마크다운은 늘 `render` 를 거쳐 넣는다. 사용자가 쓴 글이면 더 그렇다. 정화 설정을 넓힐 땐 허용할 태그를 하나씩 적는다.\n- 그림에는 대체 글을 적고, 설명이 필요하면 따옴표 제목을 단다(`figcaption` 이 된다).\n\n## 하지 말 것\n\n- **정화 없이 `innerHTML` 에 변환 결과를 넣지 않는다.** marked 는 HTML 을 걸러 주지 않아 스크립트가 그대로 실행될 수 있다.\n- `render` 를 부르지 않고 `marked.parse` 결과를 직접 붙이지 않는다.\n- 글 폭을 `prose-max` 보다 넓히지 않는다. 줄이 길어 읽기 어렵다.\n",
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
   "readmeSource": "Mermaid 문법으로 쓴 흐름도·시퀀스·상태도를 그리는 틀이다. 머리줄(제목·「다이어그램/원문」 탭·확대·축소·맞추기·원문 복사)과 그림 밑 설명(figcaption), 그리는 중·문법 오류 상태를 갖는다.\n\n## 언제 쓰나\n\n- 사용자가 쓴 마크다운 속 그림을 빨리 보일 때, 흐름·순서·상태 전이를 글로 먼저 적어 보는 초안에 쓴다.\n- 설명·발표·문서의 대표 그림에는 쓰지 않는다. 그런 그림은 [Diagram](../Diagram/README.md)으로 다시 그린다(지원 문법이면 이 틀이 이미 Diagram 모양으로 그린다). Mermaid 원본 렌더는 자리를 자동으로 잡아서 선이 꼬이거나 라벨이 선과 붙을 수 있고, 한 그림의 초점을 고르는 일도 사람이 해야 한다. diagram-design의 import-mermaid 철학처럼 변환하지 말고 다시 그린다.\n- 같은 내용을 Diagram으로 그리면 어떻게 달라지는지는 [Diagram 미리보기](../Diagram/preview.html)의 「아키텍처」 그림과 이 컴포넌트 미리보기의 「주문 조회 경로」를 견준다.\n- 데이터를 읽는 차트는 이 컴포넌트가 아니라 차트 도구의 몫이다.\n\n## 렌더 순서\n\n1. **Armatura 렌더 먼저.** 원문이 흐름도·상태도·시퀀스의 지원 문법이면 `Armatura.diagram.fromMermaid` 가 [Diagram](../Diagram/README.md) 규칙대로 직접 그린다(라이브러리 없이, 지원 문법과 무시하는 문법은 Diagram README). 이 틀의 「다이어그램/원문」 탭·확대·축소·맞추기·원문 복사는 두 렌더에서 똑같이 동작한다. Armatura 렌더는 클래스로 칠해서 테마가 바뀌어도 다시 그리지 않는다. 처음에는 상자 폭에 맞추되 70%까지만 저절로 줄인다. 그보다 더 줄여야 들어가는 넓은 그림은 100%로 두고(글자를 읽을 수 있는 크기로) 스크롤하며, 「화면에 맞추기」를 누르면 그때는 끝까지 줄인다. 그래서 390px 화면에서 조금 넓은 상태도가 이름표가 잘린 채 열리지 않는다.\n2. **지원 밖이거나 읽지 못하면 Mermaid 렌더.** 간트·파이 같은 종류, 지원하지 않는 문법, ELK 를 불러오지 못한 경우가 여기로 온다. 아래 「겉모양」 이하는 이 렌더 이야기다.\n3. **강제.** `data-renderer=\"mermaid\"` 를 주면 1번을 건너뛰고 Mermaid 로 그린다. 어느 쪽이 그렸는지는 `data-renderer-used` 속성에 `armatura` 또는 `mermaid` 로 남는다.\n\n```html\n<figure data-ui=\"mermaid\" data-renderer=\"mermaid\" data-title=\"강제 Mermaid\">…</figure>\n```\n\nArmatura 렌더가 쓰는 ELK 는 무거워서 흐름도·상태도를 처음 그릴 때만 불러온다.\n\n## 마크업\n\n```html\n<figure data-ui=\"mermaid\" data-title=\"주문 조회 경로\">\n  <script type=\"text/plain\" data-mermaid-src>\n    flowchart LR\n      accTitle: 주문 조회 경로\n      accDescr: 요청이 주문 서비스에서 캐시로 간다.\n      O[주문 서비스] -- 읽기 --> C[(캐시)]\n      classDef focal stroke-width:1.2px\n      class C focal\n  </script>\n</figure>\n```\n\n## 겉모양\n\nDiagram과 최대한 같은 규칙으로 칠한다. 자동 배치 자체는 바꿀 수 없다.\n\n- 노드 바탕 `surface`, 테두리 `border-strong`, 글자 `text`. 선과 화살표는 `text-2`, 선 라벨의 바탕은 `surface`라 선이 비치지 않는다. 글꼴은 `font-sans`, 노드 13px·선 라벨 12px.\n- 모서리는 6(영역 8), 그림자·그라데이션 없음. 강조색은 기본으로 쓰지 않는다.\n- 연결은 곡선 대신 직각(`curve: 'step'`)이고 간격은 노드 48·단 80이다. 상태도의 전이선은 라이브러리가 곡선으로만 그려서 바꿀 수 없다.\n- 시퀀스는 같은 색 규칙이다. 참여자 상자는 `surface`, 생명선은 점선, 활성 막대와 노트는 `surface-sunken`, 메시지 글자는 12px이다.\n- 색은 CSS 변수로 입히므로 `data-theme`이 바뀌면 그림이 새 색으로 다시 그려진다.\n\n### 초점 하나 고르기\n\n초점은 사용자가 정할 때만 `accent`를 쓴다. 원문에 `focal`이라는 클래스를 달면 된다.\n\n```\nflowchart LR\n  A[요청] --> B[캐시]\n  classDef focal stroke-width:1.2px\n  class B focal\n```\n\n한 그림에 한두 노드만 단다. `style`·`classDef`에 색을 적지 않는다(아래 「하지 말 것」). 색은 컴포넌트가 칠한다.\n\n## 행동\n\n- `data-ui=\"mermaid\"` 가 `window.mermaid` 를 `securityLevel: 'strict'`, `theme: 'base'` 로 초기화한다. `themeVariables` 는 지금 계산된 CSS 변수(`--surface`, `--text`, `--border-strong`, `--font-sans` 등)에서 읽는다.\n- 화면에 들어올 때 그린다(IntersectionObserver). 그리는 중에는 Skeleton 이 보인다.\n- `data-theme` 이 바뀌면 다시 그린다.\n- 그림 `svg`는 `role=\"img\"`다. 원문에 `accTitle`·`accDescr` 가 있으면 라이브러리가 단 제목·설명 연결을 쓰고, 없으면 `data-title` 로 `aria-label` 을 단다.\n- 그림 밑 설명(`figcaption`)은 `data-caption` 이 먼저이고, 없으면 `accDescr` 문장이다. 둘 다 없으면 만들지 않는다.\n- 확대·축소는 25%씩(25~300%), 맞추기는 상자 폭에 맞춘다. 상자보다 넓으면 상자 안에서 스크롤한다. 그림에 포커스를 두고 `+`·`-`·`0` 으로도 바꾼다.\n- 문법 오류는 Alert danger 모양 상자에 오류 메시지와 원문 줄 번호를 보인다. 「원문」 탭은 항상 열린다.\n- 탭은 좌우 방향키로 옮긴다. 명령형으로는 `Armatura.mermaid.create(source, {title})` 가 요소를 만든다.\n\n## 움직임\n\n- 그림 나타남: `duration-slow`, 흐림 `blur-small`, `ease-in-out`(Skeleton 과 같다).\n- 확대·축소: `transform: scale`, `duration-quick`, `ease-smooth-out`.\n\n## 소비자가 주는 것\n\n- Mermaid 원문과 `data-title`. mermaid 10 라이브러리(필요한 화면에서만 늦게 불러온다).\n\n## 해야 할 것\n\n- 원문에 `accTitle`·`accDescr` 를 적는다. 화면 낭독기가 그림의 제목과 설명을 읽고, 그림 밑 설명도 된다.\n- 선택지·조건에는 화살표 라벨을 단다(`A -- 예 --> B`). 라벨 없는 분기는 읽는 사람이 추측해야 한다.\n- 노드는 9개 안팎으로 둔다. 넘으면 그림을 나눈다.\n- mermaid 는 3MB 가량이라 무겁다. 다이어그램이 있는 화면에서만 스크립트를 늦게 불러온다.\n- 엄격 모드(strict)를 유지한다.\n\n## 하지 말 것\n\n- `securityLevel` 을 `loose` 로 풀지 않는다. 원문 속 HTML 과 클릭 동작이 열린다.\n- 색을 원문 `style` 줄로 하나씩 박지 않는다. 테마가 바뀔 때 따라오지 않는다.\n- 사용자가 쓴 원문을 검증 없이 믿지 않는다. 오류는 이 컴포넌트가 상자로 받는다.\n- 발표·문서의 대표 그림을 머메이드로 두지 않는다. Diagram 으로 다시 그린다.\n\n## 크기\n\n그림은 기본으로 전체 높이를 보인다. 높이를 묶으려면 `data-max=\"480px\"`처럼 준다. 그림이 틀보다 넓으면 한글 글자를 12px 아래로 줄이지 않으려고 가로 스크롤로 두고, 틀 아래에 「옆으로 넘겨 보아야 합니다」를 띄운다. 「화면에 맞추기」를 누르면 줄여서 맞춘다. 좁은 화면에 들어갈 그림은 `flowchart TD`(위에서 아래)로 쓰는 편이 낫다.\n",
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
   "readmeSource": "본문 글자의 크기·색·굵기와 줄 자르기, 형광 강조. 날짜·숫자를 같은 꼴로 만드는 `Armatura.format`도 이 폴더의 규칙이다.\n\n## 언제 쓰나\n\n- 문단, 보조 설명, 메타 정보처럼 읽는 글을 놓을 때 쓴다.\n- 읽는 긴 글(글 본문·약관)은 `Markdown`·`ui-prose`가 맡고, 한두 문단의 화면 문구는 이 클래스를 쓴다.\n\n## 마크업\n\n```html\n<p class=\"ui-text ui-text--lg\">읽는 글은 큰 본문이다.</p>\n<p class=\"ui-text ui-text--sm ui-text--muted\">최대 10MB까지 올릴 수 있습니다.</p>\n<p class=\"ui-text ui-text--clamp-2\">두 줄까지만 보인다 …</p>\n<p class=\"ui-text\">검색어 <mark class=\"ui-mark\">결제</mark> 강조</p>\n```\n\n- 크기: 기본 `body`(14px) · `--lg`(16px) · `--sm`(13px) · `--caption`(12px).\n- 색: `--muted`(`text-2`) · `--subtle`(`text-3`) · `--danger` · `--success`. 상태 색은 낱말이나 아이콘과 같이 쓴다.\n- 굵기: `--medium` · `--strong`.\n- 자르기: `--truncate`(한 줄 말줄임) · `--clamp-2` · `--clamp-3`. 자른 글은 전체를 볼 길(`title`, 펼치기)을 둔다.\n- `--tabular`는 자릿수를 맞춘다. 숫자가 위아래로 놓일 때 쓴다. `--prose`는 `prose-max`에서 멈춘다.\n- `ui-mark`는 `accent-soft` 바탕의 강조다. 검색어 표시에 쓴다.\n\n## 날짜·숫자는 한 함수에서\n\n화면에 보이는 날짜·숫자는 손으로 짜지 않고 `Armatura.format`에서 만든다. 로캘은 `ko-KR`, 시간대는 실행 환경이고 `Armatura.format.setLocale(locale, timeZone)`로 바꾼다. 잘못된 값은 「—」이다. 이 폴더의 미리보기 하단에 결과표가 있다.\n\n| 호출 | 결과 |\n| --- | --- |\n| `date(v, \"short\")` · `\"datetime\"` · `\"full\"` · `\"long\"` · `\"time\"` | `10-17` · `10-17 14:30` · `2026-10-17 14:30` · `2026년 10월 17일` · `14:30` |\n| `relative(v, now?)` | `방금` · `3분 전` · `2시간 전` · `어제` · `3일 전`, 7일을 넘으면 `10-07`, 미래는 `3분 후` |\n| `number(n, {decimals})` · `percent(n, {decimals})` | `1,284` · `25.6%`(n 은 비율, 0.256) |\n| `currency(n, \"KRW\")` | `12,000원`. 그 밖의 통화는 Intl 통화 꼴 |\n| `compact(n, {locale, style, decimals, trim})` | 큰 수 줄임. 한국어 `1.2만`·`3.5억`·`1.5조`, 영어 `1.2K`·`10.0K`·`2.5M`·`3.2B`. 기본 소수 한 자리, `trim: true` 면 `10K`. 반올림으로 단위가 넘어가면 올린다(999,950 → `1.0M`). `style: \"latin\"`은 한국어 화면에서도 K·M |\n| `bytes(n)` · `duration(ms)` | `1.2MB`(1024 기준, 소수 한 자리, `.0`은 뗀다) · `1시간 5분` · `3분 20초` |\n\n## 소비자가 주는 것\n\n- 글. 숫자와 날짜는 데이터에서 `Armatura.format`으로 만든다.\n\n## 해야 할 것\n\n- 줄을 자르는 곳은 부모 너비를 정해 준다.\n- 색은 의미 토큰이 입혀 준다. 낱말이 상태를 말하게 둔다.\n\n## 하지 말 것\n\n- 새 글자 크기를 만들지 않는다. 위 네 크기에서 고른다.\n- 연한 `--subtle`로 꼭 읽어야 할 문장을 쓰지 않는다. 메타 정보용이다.\n- 화면마다 `toLocaleString`으로 날짜를 따로 짜지 않는다.\n",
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
   "readmeSource": "사람이나 팀의 얼굴 사진 또는 머리글자를 동그랗게 보이는 표시이며, 겹친 묶음도 있다.\n\n## 언제 쓰나\n\n- 작성자·담당자·참여자가 누구인지 알릴 때 쓴다.\n- 접속 상태를 같이 보여야 할 때 상태 점을 붙인다.\n- 여러 사람을 한 줄에 줄여 보일 때 겹친 묶음을 쓴다.\n- 분류나 상태 표시에는 쓰지 않는다. 그것은 `Tag`와 `Badge`다.\n\n## 마크업\n\n```html\n<span class=\"ui-avatar ui-avatar--lg\" role=\"img\" aria-label=\"김지원\">\n  김<span class=\"ui-avatar__status ui-avatar__status--online\" role=\"img\" aria-label=\"접속 중\"></span>\n</span>\n\n<div class=\"ui-avatar-stack\" role=\"group\" aria-label=\"참여자 6명\">\n  <span class=\"ui-avatar\" role=\"img\" aria-label=\"김지원\">김</span>\n  <span class=\"ui-avatar\" role=\"img\" aria-label=\"이서준\">이</span>\n  <span class=\"ui-avatar ui-avatar--more\" role=\"img\" aria-label=\"외 4명\">+4</span>\n</div>\n```\n\n- 크기: `ui-avatar--sm`(24px), 기본(32px), `--lg`(40px), `--xl`(64px). 머리글자 크기는 아바타 크기의 40%로 따라가되 11px 아래로 내려가지 않는다(`--sm`은 11px 600). 글자색 `accent-text`는 바탕 `accent-soft` 위에서 두 테마 모두 4.5:1 이상이다(`scripts/check_contrast.py`가 잰다).\n- 상태 점: `ui-avatar__status--online`·`--away`·`--busy`. 점이 없으면 중립 색이다.\n- **기본은 머리글자다.** 사진은 본인이 직접 올린 경우에만 `img`로 넣는다. 예시·샘플 화면에 남의 얼굴 사진이나 무작위 인물 사진을 넣지 않는다. 사진을 못 불러오면 머리글자로 돌아간다.\n- 겹침(`ui-avatar-stack`)은 아바타 크기의 25%다(기본 8px, `--xl`이면 16px). 안에 아이콘(익명·탈퇴)을 두면 아바타 크기의 60%로 줄어든다.\n\n## 소비자가 주는 것\n\n- 머리글자: 한글 이름은 성 한 글자, 영문은 두 글자.\n- 이름을 담은 `aria-label`과 `role=\"img\"`. 옆에 이름 글자가 이미 있으면 `aria-hidden=\"true\"`로 가린다.\n- 상태 점에는 상태를 말하는 `aria-label`을 단다. 색만으로 상태를 말하지 않는다.\n- 사진을 쓸 때는 `alt`를 빈 값으로 두거나 이름을 적는다.\n\n## 해야 할 것\n\n- 한 화면에서 아바타 크기를 목록마다 통일한다.\n- 겹친 묶음은 보이는 수를 제한하고 나머지를 `ui-avatar--more`로 묶는다.\n\n## 하지 말 것\n\n- 머리글자를 세 글자 이상 넣지 않는다.\n- 상태 점을 장식으로 쓰지 않는다.\n- 아바타를 눌러 동작하게 하려면 `button`으로 감싼다. `span`에 클릭을 달지 않는다.\n\n## 좁은 폭\n\n- 크기는 폭에 따라 바뀌지 않는다. 390px에서도 목록은 기본(32px), 머리글은 `--sm`(24px)이다. 겹친 묶음은 보이는 수를 셋 이하로 줄이고 나머지를 `--more`로 묶는다.\n",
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
