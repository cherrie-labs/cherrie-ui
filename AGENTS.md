# Cherrie 저장소의 에이전트 안내

이 파일은 에이전트가 Cherrie 문서 사이트 링크나 이 저장소에서 일을 시작하는 순서를 적는다. 복사해 간 제품 안에서 지킬 화면 규칙의 요약은 [`dist/AGENTS.cherrie.md`](dist/AGENTS.cherrie.md)가 맡는다.

| 파일 | 맡는 일 |
| --- | --- |
| `AGENTS.md`(이 파일) | 링크·저장소에서 시작하는 순서, 문서 사이트 주소를 짝 문서 주소로 바꾸는 규칙 |
| [`dist/AGENTS.cherrie.md`](dist/AGENTS.cherrie.md) | 규칙 요약. CLI가 제품의 `cherrie/AGENTS.cherrie.md`로 넣고, 제품의 `AGENTS.md`가 가리킨다 |
| [`llms.txt`](llms.txt) | 짝 문서 전체 목록(종류별). 공개 주소 https://cherrie-labs.github.io/cherrie-ui/llms.txt |
| [`skills/cherrie/SKILL.md`](skills/cherrie/SKILL.md) | 같은 순서를 Claude Code 스킬로 묶은 것 |

짝 문서는 문서 사이트 쪽마다 하나씩 있는 에이전트용 마크다운이다(`examples/sample-site/system/agents/`). 불러올 파일, 마크업, 해야 할 것과 하지 말 것, 좁은 폭, 접근성, 관련 문서, 끝나면 확인할 것을 한 파일에 담는다. 짝 문서와 문서 사이트에는 가져다 쓰는 데 필요한 글만 있다. 이 저장소를 빌드·검사하는 절차는 아래 「이 저장소를 고치는 일이면」이 가리키는 저장소 문서에 있다.

## Cherrie로 구현하라는 요청을 받으면

1. 문서 사이트 링크를 받았으면 아래 표로 그 쪽의 짝 문서 주소를 구한다.
2. 짝 문서를 원문 그대로 받는다. 공개 주소는 `curl -fsSL <주소>`로, `file://` 주소는 그 경로의 파일을 읽는다. 요약해 돌려주는 가져오기 도구는 코드 블록을 줄이므로 쓰지 않는다.
3. 길을 고르고 쓰는 부품만 받는다. React 앱이면 `npm i @cherrie-labs/ui` 뒤 진입 파일에서 `import "@cherrie-labs/ui/css";`로 CSS를 불러오고 `@cherrie-labs/ui/react`의 부품을 쓴다(짝 문서 「React로 쓰기」). 모양을 직접 정하면 헤드리스 층만 쓴다. React에서는 `@cherrie-labs/ui/headless`의 명세를 `@cherrie-labs/ui/react`의 `createComponent`에 넘겨 부위 컴포넌트를 만들고, 프레임워크가 없으면 `@cherrie-labs/ui/headless`의 `start()`를 부른다(`docs/headless.md`, Tailwind는 `docs/tailwind.md`). 프레임워크 없는 HTML이면 CLI `npx @cherrie-labs/ui init` 뒤 `npx @cherrie-labs/ui add <부품 이름…>`으로 제품 폴더 `cherrie/`에 고른 부품만 담은 `cherrie.css`·`cherrie.js`를 넣는다(짝 문서 「불러올 파일」 첫 코드). 부품을 더하면 `add`, 판을 올리면 `update`를 같은 꼴로 돌린다. 파일을 둘 수 없는 곳(아티팩트·한 파일 화면)에서는 「불러올 파일」의 묶음 주소 두 줄(판을 고정한 jsDelivr 주소)을 쓰고, 부품이 여럿이면 같은 절의 합치기 규칙대로 한 묶음으로 합친다. 글꼴 두 줄도 넣는다. 전체 파일(`dist/cherrie.min.css`·`cherrie.min.js`)은 시험하거나 여러 부품을 넓게 쓸 때 쓰고, 이 저장소 안이면 `dist/`의 파일을 쓴다.
4. 규칙 요약 [`dist/AGENTS.cherrie.md`](dist/AGENTS.cherrie.md)를 읽는다. CLI(`init`·`add`)는 이 파일을 제품의 `cherrie/AGENTS.cherrie.md`로 함께 넣는다. 제품 `AGENTS.md`(없으면 `CLAUDE.md`)에 「화면 규칙은 cherrie/AGENTS.cherrie.md를 따른다」를 더한다.
5. 짝 문서의 「마크업」(React면 「React로 쓰기」, 템플릿은 「이 템플릿 스타일로 만들기」와 「전체 마크업」)을 옮긴다. 쓰는 부품마다 그 부품의 짝 문서를 열어 「하지 말 것」을 지킨다.
6. 짝 문서 「끝나면 확인할 것」을 돈다. 콘솔 오류 0, 두 테마, 390px 가로 넘침, 키보드, `check_spacing.py` 간격 검사다.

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

링크 없이 「Cherrie로 만들어」(옛 이름 「Armatura로 만들어」)만 받았으면 템플릿 목록 짝 문서(https://cherrie-labs.github.io/cherrie-ui/examples/sample-site/system/agents/templates.md)에서 가장 가까운 화면 견본을 고르고 1번 대신 그 짝 문서를 연다.

## 이 저장소를 고치는 일이면

화면 규칙 대신 저장소 규칙을 따른다. 짝 문서는 `examples/sample-site/system/build.py`가 컴포넌트 README·`tokens.json`·`docs/foundations/`·`dist/components.json`에서 만들고, 원천의 개발용 글(빌드·시험·캡처 도구)은 `examples/sample-site/system/public_scope.py`가 옮길 때 뺀다. 고치는 순서는 [`docs/maintaining.md`](docs/maintaining.md), 파일 자리는 [`docs/repository.md`](docs/repository.md)에 있다. 짝 문서·`llms.txt`·위 주소 규칙 표는 빌드가 만드는 파일이라 손으로 고치지 않는다. 원천(컴포넌트 README, `docs/foundations/`, `tokens.json`)을 고친 뒤 `python3 examples/sample-site/system/build.py`를 돌린다.
