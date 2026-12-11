# Cherrie 상징

Cherrie 상징은 둥근 네모 조각 셋을 2×2 격자에 놓은 체리다. 왼쪽 아래와 오른쪽 아래는 열매, 오른쪽 위는 잎이다. 열매는 체리색 두 가지(#C7304F, #E64885)이고 잎은 잉크색이다. 조각마다 한 모서리가 각져 있어 셋이 한 덩어리로 읽힌다.

도형은 48 격자에 그린다. 조각은 한 변 15(잎은 가로 15, 세로 14), 조각 사이 틈 2, 둥근 모서리 6.5다. 열매는 24.5~39.5 높이에 있고, 왼쪽 열매는 8~23, 오른쪽 열매는 25~40, 잎은 가로 25~40·세로 8.5~22.5다.

## 파일

| 파일 | 쓰는 곳 |
| --- | --- |
| `mark.svg` | 인라인 SVG로 넣는 원본. 잎이 `currentColor`라 놓인 글자색을 따라 밝은 테마와 어두운 테마에서 같은 파일을 쓴다 |
| `mark-light.svg` | 밝은 바탕용. 잎 #1B1D22 |
| `mark-dark.svg` | 어두운 바탕용. 잎 #F7F8FA |
| `favicon.svg` | 파비콘. 시스템 테마(`prefers-color-scheme`)에 따라 잎이 #1B1D22 또는 #F7F8FA |
| `png/favicon-16.png`·`png/favicon-32.png` | SVG 파비콘을 못 읽는 브라우저의 대체. 흰 둥근 네모 바탕(모서리 3·6)에 상징이라 밝은 탭과 어두운 탭에서 모두 보인다 |
| `png/apple-touch-icon.png` | 홈 화면 아이콘 180px. 흰 바탕에 상징 144px |
| `png/mark-512.png`·`png/mark-512-white.png`·`png/mark-dark-512.png` | 문서·발표 자료. 투명 바탕, 흰 바탕, 어두운 바탕용(잎 #F7F8FA) |

PNG는 SVG에서 굽는다. SVG를 고치면 `node tools/capture/brand-png.mjs`를 다시 돌려 함께 커밋한다.

`<head>`에 넣는 파비콘 세 줄이다. PNG 대체를 먼저, SVG를 뒤에 둔다. 그래야 SVG를 읽는 브라우저가 SVG를 고른다.

```html
<link rel="icon" href="docs/brand/png/favicon-32.png" type="image/png" sizes="32x32">
<link rel="icon" href="docs/brand/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="docs/brand/png/apple-touch-icon.png">
```

## 쓰는 법

- **크기:** 16px보다 작게 쓰지 않는다. 16px에서 조각 사이 틈은 1px 가까이이고, 열매 둘과 잎이 따로 보이는 것이 하한이다. 이름과 나란히 둘 때는 24px(`--cherrie-icon-lg`)이고, 이름과의 사이는 8이다.
- **여백:** 상징 둘레에 상징 한 변의 ¼만큼 비운다(24px 상징이면 6). 48 격자의 바깥 여백 8은 도형에 이미 들어 있으니 그 밖으로 더 비운다.
- **색:** 열매 둘은 어느 바탕에서도 #C7304F와 #E64885다. 잎만 밝은 바탕에서 잉크색, 어두운 바탕에서 #F7F8FA다. 인라인 SVG는 `mark.svg`를 넣고 상표 글자색이 잎을 칠하게 한다.
- **이름과 함께:** 링크나 머리글에 넣을 때 이름 「Cherrie UI」를 글자로 두고 상징은 `aria-hidden="true"`로 숨긴다. 화면 낭독기는 이름을 한 번만 읽는다.

## 하지 말 것

- 가로세로 비율을 바꿔 늘이거나 누르지 않는다.
- 돌리거나 뒤집지 않는다. 잎은 늘 오른쪽 위, 열매는 아래에 둔다.
- 열매 색을 바꾸지 않는다. 제품 테마의 키 색이 달라도 열매는 체리색이고, 잎 말고는 다른 색을 칠하지 않는다.
- 그림자·테두리·그라데이션을 더하지 않는다.
- 샘플 사이트처럼 가상의 다른 브랜드를 보이는 화면에는 넣지 않는다. 상징은 Cherrie 자체를 나타내는 쪽(문서 사이트, 저장소 README)에만 쓴다.
