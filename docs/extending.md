# 변형하고 확장하는 법

브랜드 색·글꼴·모양을 바꾸고 테마·변형·컴포넌트·토큰을 더하는 법이다.

## 변형하고 확장하는 법

- **브랜드 색 바꾸기:** `brand-50`~`brand-900` 열 단계만 갈아 끼운다(`python3 scripts/brand.py "#대표색"`). `key`·`key-solid`·`key-text` 같은 의미 토큰은 이 단계를 가리키는 별칭이라 그대로 따라온다. 대표색이 `brand-400`이 되고, 세 조건을 지킨다: `brand-400`이 `neutral-950` 위 4.5:1 이상, `brand-500`이 흰 글자와 4.5:1 이상, `brand-600`이 흰 바탕 위 4.5:1 이상. 대표색의 색상각은 `danger`와 30도 이상 떨어져야 한다. 더 가까우면 `brand.py`가 값을 쓰지 않고 종료 코드 1로 멈춘다(기초 「색」 쪽의 키·위험 색상각). 주 단추를 브랜드 색으로 칠하려면 `accent` 묶음을 `brand-*`로 다시 가리킨다.
- **글꼴 바꾸기:** `type.families`의 `sans`(본문·표지)·`display`(제목·큰 숫자)·`mono`(코드) 세 줄만 바꾼다. 스타일 이름(`heading-1`, `body` …)은 그대로 둔다. 화면에서 쓰는 클래스는 `cherrie-type-heading-1`, `cherrie-type-body`처럼 `cherrie-type-` 접두가 붙는다.
- **모양 바꾸기:** 모서리를 더 둥글게, 그림자를 더 깊게 하려면 `radius-*`·`shadow-*` 값을 바꾼다. 컴포넌트 CSS는 손대지 않아도 따라온다.
- **견본 테마에서 시작하기:** `themes/<id>.css`(먹·숲·자두)를 `tokens.css` 바로 다음에 불러오면 브랜드 색·글꼴·모서리·그림자가 한꺼번에 바뀐다. 한 파일 합본 `dist/armatura.css`를 쓰면 테마를 그 뒤에 불러온다. 합본의 토큰이 층 밖 맨 위에 있어 앞에 둔 테마는 지기 때문이다. 합본을 `<style>`에 통째로 넣는 아티팩트는 테마를 별도 `<style>`로 두고 `@import`를 그 맨 위에 둔다(`themes/README.md` 「쓰는 법」). 내 테마는 `themes/themes.json`에 대표색 하나와 글꼴·모서리·그림자 값을 적고 `python3 scripts/build_tokens.py`로 만든다. 이 네 묶음 밖의 토큰(의미 토큰·간격·밀도)을 적으면 `build_tokens.py`가 테마를 만들다 멈추고, `check_contrast.py`가 견본 테마마다 두 테마 × 프리셋 대비와 키·위험 색상각을 다시 잰다.
- **테마 더하기:** 새 테마는 의미 토큰만 다시 정의하는 블록 하나다. 원시 팔레트는 건드리지 않는다.

  ```css
  [data-theme="ocean"] {
    --cherrie-bg: var(--cherrie-neutral-50);
    --cherrie-accent: oklch(55% 0.13 200);
    --cherrie-accent-text: oklch(48% 0.12 200);
    --cherrie-focus-ring: oklch(60% 0.13 200);
  }
  ```
- **변형 더하기:** 기존 컴포넌트에 `cherrie-<이름>--<새 변형>` 클래스를 제품 층에 더한다. 컴포넌트가 내부 변수(`--_h`, `--_soft`, `--_ink` 같은 `--_` 접두)로 짜인 곳은 그 변수만 바꾸면 된다.

  ```css
  @layer product {
    .cherrie-btn--brand-outline { background: transparent; color: var(--cherrie-accent-text); border-color: var(--cherrie-accent); }
    .cherrie-badge--neutral-strong { --_soft: var(--cherrie-text); --_ink: var(--cherrie-bg); --_dot: var(--cherrie-bg); }
  }
  ```
- **새 컴포넌트 만들기:** 제품에만 있는 컴포넌트는 `cherrie-` 대신 제품 접두를 써서 `app-<이름>`으로 짓는다. `cherrie-`는 Armatura 부품의 이름이라, 같은 접두를 쓰면 다음에 원본을 다시 복사할 때 이름이 겹친다. 부분은 `__<부분>`, 변형은 `--<변형>`이다. 값은 의미 토큰에서만 가져오고, 상태는 클래스가 아니라 `aria-*`·`data-*`·`:disabled`로 건다. 포커스는 Armatura의 포커스 링(`--cherrie-focus-ring`, 기초 「접근성」 쪽 「조작 요소의 상태 표시」)을 그대로 쓴다.
- **토큰 더하기:** 새 의미 토큰이 필요하면 쓰임 이름으로 짓고(`sidebar-bg`, `chart-grid`), 값은 원시 팔레트의 별칭으로 둔다. 화면 코드가 원시 팔레트(`neutral-*`, `brand-*`)를 직접 쓰게 하지 않는다.
