---
name: cherrie
description: Cherrie 디자인 시스템으로 화면을 만들 때 쓴다. 문서 사이트 링크(https://cherrie-labs.github.io/cherrie-ui/… 또는 file://…/examples/sample-site/system/…)를 받았거나 「Cherrie로」「Armatura로」「아르마 디자인으로」「이 템플릿 스타일로」「이 컴포넌트 써서」 같은 요청이면, 링크를 에이전트용 짝 문서 주소로 바꿔 읽고 그대로 구현한다. Cherrie 저장소 자체를 고치는 일에는 쓰지 않는다.
---

# Cherrie로 화면 만들기

설치는 이 폴더를 `~/.claude/skills/cherrie`로 링크하는 한 줄이다: `ln -s <Cherrie 저장소>/skills/cherrie ~/.claude/skills/cherrie`.

문서 사이트 쪽은 스크립트로 그려서, HTML을 그대로 받으면 본문이 비어 있다. 쪽마다 짝을 이루는 에이전트용 마크다운(짝 문서)이 있고, 짝 문서 하나에 불러올 파일 · 마크업 · 해야 할 것과 하지 말 것 · 좁은 폭 · 접근성 · 끝나면 확인할 것이 다 있다.

## 순서

1. 받은 링크를 아래 표로 짝 문서 주소로 바꾼다.
2. 짝 문서를 원문 그대로 받는다. `https://` 주소는 `curl -fsSL <주소>`로 받는다. `file://` 주소는 그 경로의 파일을 읽는다.
3. 짝 문서를 끝까지 읽는다.
4. 길을 고르고 쓰는 부품만 받는다. React 앱이면 `npm i @cherrie-labs/ui` 뒤 `import "@cherrie-labs/ui/css";`와 `@cherrie-labs/ui/react`의 부품을 쓴다. 프레임워크 없는 HTML이면 「불러올 파일」 첫 코드의 CLI(`npx @cherrie-labs/ui add <부품 이름…>`)로 제품 폴더 `cherrie/`에 `cherrie.css`·`cherrie.js`를 넣는다. 파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 같은 절의 묶음 주소 두 줄을 쓰고, 부품이 여럿이면 합치기 규칙대로 한 묶음으로 합친다. 글꼴 두 줄도 넣는다. 전체 파일(`cherrie.min.css`·`cherrie.min.js`)은 시험하거나 여러 부품을 넓게 쓸 때 쓴다.
5. 「마크업」을 옮긴다. React면 「React로 쓰기」의 부위 구조와 prop을 따른다. 템플릿이면 「이 템플릿 스타일로 만들기」 순서대로 「전체 마크업」에서 시작한다.
6. 쓰는 부품마다 「관련」의 그 부품 짝 문서를 열어 「하지 말 것」을 지킨다.
7. 「끝나면 확인할 것」을 돈다. 걸린 것을 고친 뒤 다시 돈다.

<!-- agents.py: 주소 규칙 표. 손으로 고치지 않는다(examples/sample-site/system/agents.py 의 ADDRESS_RULES) -->
| 받은 주소 | 열 짝 문서 |
| --- | --- |
| `…/system/component.html?name=<이름>` (컴포넌트) | `…/system/agents/components/<이름>.md` |
| `…/system/component.html?name=Template<이름>` (템플릿) | `…/system/agents/templates/<이름>.md` (앞의 `Template`을 뗀다) |
| `…/system/templates.html#preview=Template<이름>` (템플릿 보기 창) | `…/system/agents/templates/<이름>.md` (앞의 `Template`을 뗀다) |
| `https://cherrie-labs.github.io/cherrie-ui/components/<이름>/preview.html` (미리보기만 연 창) | `…/system/agents/components/<이름>.md`. 이름이 `Template`으로 시작하면 그 말을 뗀 `…/system/agents/templates/<이름>.md` |
| `…/system/foundations-<쪽>.html` (기초) | `…/system/agents/foundations/<쪽>.md` |
| `…/system/samples.html?site=<폴더>` (샘플 사이트 설명) | `…/system/agents/samples/<폴더>.md` |
| `https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/<폴더>/<쪽>.html` (샘플 사이트의 쪽) | `…/system/agents/samples/<폴더>.md` |
| `…/system/component.html` (이름 없음) | `…/system/agents/components.md` |
| `…/system/theme-preview.html` (테마 쪽 안의 견본 화면) | `…/system/agents/themes.md` |
| `…/system/<쪽>.html` (위에 없는 쪽) | `…/system/agents/<쪽>.md` |
| `https://cherrie-labs.github.io/cherrie-ui/` · `https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/` · `…/system/` (첫 화면) | `…/system/agents/index.md` |

`…/system/`은 `https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/`이다. `file://`로 받은 저장소 안 주소도 같은 규칙으로 바꾸고, 그 저장소의 `examples/sample-site/system/agents/` 파일을 연다. `#preview=`는 그 값(템플릿 이름)만 쓰고 뒤의 `&width=`·`&theme=`는 뗀다. 그 밖의 `#…` 절 주소와 `scenario`·`theme`·`example` 같은 다른 쿼리는 떼고 연다.
<!-- /agents.py -->

링크가 없으면 https://cherrie-labs.github.io/cherrie-ui/llms.txt 에서 가장 가까운 템플릿이나 컴포넌트의 짝 문서를 고른다.

## 하지 말 것

- 문서 사이트 HTML을 긁어 읽지 않는다. 짝 문서를 읽는다.
- 요약해 돌려주는 가져오기 도구로 짝 문서를 읽지 않는다. 코드 블록이 줄어 마크업을 잘못 옮긴다.
- 짝 문서에 없는 `cherrie-` 클래스를 지어내지 않는다.
- 새 색·간격·글자 크기 값을 만들지 않는다. `var(--cherrie-<토큰>)`만 쓴다.
