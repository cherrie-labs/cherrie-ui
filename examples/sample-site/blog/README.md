# 블로그 샘플 「느린 기록」

한 사람이 개발과 생활 이야기를 한 달에 한 편씩 쓰는 개인 블로그를 흉내 낸 정적 HTML 네 쪽이다. 긴 글을 읽는 화면(`cherrie-prose`)과 그 안의 코드·표·각주·그림, 댓글과 답글, 글 목록 거르기를 Armatura 컴포넌트로 조합해서 어긋남을 찾는다.

글쓴이 「윤서진」과 글 26편, 댓글은 모두 지어낸 예시다. 기준 시각은 2026-12-04 금요일 14:00 KST로 고정했고, 댓글은 고정 씨앗값의 faker로 만들어 몇 번을 열어도 같은 화면이 나온다. 서버 없이 `index.html`을 file://로 연다.

## 화면과 쓰는 컴포넌트

| 파일 | 화면 | 쓰는 컴포넌트 |
| --- | --- | --- |
| `index.html` | 글 목록. 대표 글 카드, 최신 글(제목·요약·날짜·읽는 시간·댓글 수·태그), 검색(일치한 낱말 표시), 태그 거르기, 쪽 넘김(8편씩). 옆 칸에 글쓴이 소개와 태그 구름(쪽 안쪽 896px 미만에서는 목록 뒤) | TopNav, MobileNav(전체 화면 메뉴), Page(`cherrie-page` 읽는 쪽 · `cherrie-page-header`), Heading, Section, Card(눌리는), AspectRatio, TextField(검색), Tag(필터 칩·분류), Text(`cherrie-mark`·줄 자르기), Divider, Pagination, Avatar, Link, EmptyState, Skeleton |
| `post.html?id=…` | 긴 글 하나. 경로, 태그·제목·부제·글쓴이·날짜·읽는 시간, 표지, 목차(옆 칸에 붙어 따라오며 지금 읽는 절을 표시하고, 좁으면 본문 위 접힌 한 줄. 절이 셋 미만인 글은 옆 칸에 글쓴이·태그), 본문, 이전·다음 글, 같은 태그의 글, 댓글(답글 한 단, 20개씩 더 보기), 댓글 쓰기 폼(검증 오류·오류 요약·답글 대상 알림) | Page(읽는 쪽), Breadcrumb, TableOfContents, Tag, Avatar, AspectRatio, Markdown(`cherrie-prose`: 제목 단계·목록·인용·표·각주·그림), Blockquote(출처 있는 인용), CodeBlock(Bash·YAML·SQL·Python·JSON·JavaScript·HTML), Card, List, Section, EmptyState, FormLayout(`regular` 섬 카드), TextField, Checkbox, FieldValidate, Alert, Button, Spinner, Toast |
| `archive.html` | 연도·달별 보관함, 연도로 건너뛰기, 태그별 글 수와 「태그 없음」 | Heading, Grid, Section, List, Link |
| `about.html` | 글쓴이 소개와 새 글 메일 구독 폼(성공하면 성공 알림으로 바뀜) | Container(읽는 글), Avatar, Markdown(`cherrie-prose`), FormLayout, TextField, Radio, Checkbox, FieldValidate, Alert, Spinner |

## 데이터

| 파일 | 하는 일 |
| --- | --- |
| `assets/data/posts.js` | 손으로 쓴 글 26편(2024-03 ~ 2026-11). 제목·요약·본문 블록·각주·처음 댓글 수. 긴 글 세 편(배포 규칙, 사워도우, SQLite)은 실제로 읽히는 분량이다 |
| `assets/data/comments.js` | 손으로 쓴 댓글·답글 문장과 일부러 넣는 긴 값 |
| `assets/data/generate.js` | faker로 댓글 쓴 사람 이름과 댓글 시각만 흩뿌리고, 답글(약 35%, 글쓴이 답글 포함)을 붙인다. 읽는 시간(1분에 500자, 코드는 절반 속도)과 태그별 글 수를 센다 |
| `assets/app.js` | 네 쪽이 함께 쓰는 조각: 시나리오 유지, 불러오는 중·오류·다시 시도, 본문 블록 → `cherrie-prose` HTML(글쓴이 자신의 문장은 `quote`, 다른 사람의 말을 출처와 함께 싣는 것은 `cite`), 공용 사진 고르기 |
| `assets/shell.js` | 위쪽 막대, 휴대폰 메뉴, 바닥글 |

faker(`../shared/lib/faker-ko-10.6.0.min.js`)는 이름과 시각에만 쓴다. 한국어판이 문장을 무의미하게 내서 글과 댓글은 손으로 썼다.

공용 사진: `../shared/images.js`(전역 `SampleImages`)의 글쓴이·댓글 아바타(`people`)와 표지·본문 그림(`covers`)을 쓴다. `people`은 비어 있어 아바타는 모두 글자 아바타다. 사진을 읽지 못하면 AspectRatio 빈 자리로 보인다. 사진이 있어도 이름 해시가 3의 배수인 댓글 쓴 사람은 글자 아바타로 두어 둘 다 보인다. 항목은 문자열 주소나 `{ src, alt }`를 받고, `shared/`로 시작하는 주소와 `img/…` 같은 상대 주소를 이 폴더 기준으로 고쳐 쓴다.

인용은 둘로 가른다. 글쓴이 자신이 정리한 문장은 `cherrie-prose`의 `blockquote`(`quote` 블록)로 두고, 다른 사람이 한 말을 출처와 함께 실을 때만 Blockquote 컴포넌트(`cite` 블록)를 쓴다. `sourdough-90days`의 동네 빵집 사장님 말이 그 한 곳이다.

데이터에 일부러 넣은 어려운 경우:

- 아주 긴 제목(`first-postmortem`): 경로·제목·목록·보관함에서 줄바꿈
- 한 줄짜리 글(`first-snow`), 태그 없는 글(`books-to-read`), 댓글 0개인 글 다섯 편
- 댓글 많은 글(`new-laptop`): 처음 댓글 46개, 답글을 더해 75개. 긴 이름 「알렉산드라 크리스티나 페트로바」, 긴 댓글, 끊을 곳 없는 긴 주소
- 본문의 줄 긴 코드(가로 스크롤), 한글 주석이 든 코드, 숫자 열을 오른쪽 맞춤한 표

## 주소로 여는 상태

| 값 | 뜻 |
| --- | --- |
| `?scenario=empty` | 글 0편. 목록·보관함은 빈 상태, 글 쪽은 「아직 올린 글이 없습니다」 |
| `?scenario=error` | 불러오기 실패. 「다시 시도」 단추가 나온다 |
| `index.html?q=고양이` | 검색 결과 없음 |
| `index.html?tag=빵` | 그 태그로 거른다(쪽 넘김이 사라진다) |
| `index.html?page=3` | 3쪽 |
| `post.html?id=<글 id>` | 그 글. 없는 id는 「이 주소의 글을 찾을 수 없습니다」 |
| `post.html?id=…&invalid=1` | 댓글 폼을 빈 칸과 틀린 메일로 제출해 오류 네 개와 오류 요약을 보인다 |
| `post.html?id=…&reply=1` | 첫 댓글의 「답글」을 눌러 답글 대상 알림을 연다 |
| `about.html?invalid=1` | 구독 폼 오류 |

시나리오 값은 화면 안의 링크를 따라가도 유지된다.

## 점검 순서

1. 캡처 검사를 돌린다. `capture.json`의 13개 상태를 밝음·어두움 × 넓은 폭·390px로 찍는다.
2. 찍은 결과를 눈으로 본다. 특히 긴 글의 코드 블록, 표, 각주, 390px의 경로와 긴 제목.
3. 직접 눌러 본다.
   - 목록: 2쪽으로 넘기기(대표 글이 사라진다), 옆 태그 구름에서 「빵」 누르기, 「스타터」 검색(일치한 낱말 표시), 「거르기 풀기」
   - 글: `sourdough-90days`의 「첫 빵은 납작했다」 절 인용, 목차 누르기, 각주 번호와 「본문으로」 오가기, 코드 「복사」
   - 댓글: 「댓글 26개 더 보기」, 「답글」 → 이름·댓글·동의 → 「댓글 남기기」(댓글 수가 하나 는다)
   - 폼: 빈 칸 제출로 오류 보기, 고친 뒤 제출
   - 390px: 메뉴 열고 Esc로 닫기

`assets/app.css`에는 이 샘플에만 있는 배치(옆 칸 따라오기, 댓글 두 칸, 글 목록 줄)만 둔다. 쪽 여백·본문 680·옆 칸 240·사이 64는 쪽 틀(`cherrie-page data-frame="read"`)이, 사이트 폭 984는 `<html data-width="read">`가, 간격·글자는 `data-density="spacious"`가 정한다. Armatura 결함은 여기서 덮지 않는다.

## 지금 보이는 결함(2026-12-05 검토)

| 어디서 보이나 | 무엇 | 원인 |
| --- | --- | --- |
| 글 쪽 댓글 쓰기의 동의 상자, 소개 쪽 구독 동의 상자(`?invalid=1`) | 체크하지 않고 제출하면 `data-error-missing`에 적은 문장 대신 「형식이 올바르지 않습니다. 다시 확인해 주세요.」가 나온다 | `field.js`의 `message()`가 `input.value.trim() === ""`로 빈 칸을 가린다. 체크박스의 value는 늘 `"on"`이라 꼴 오류로 판정된다 |
| 글 목록의 쪽 넘김 | 태그·검색으로 쪽 수가 바뀌어도 쪽 넘김이 처음 쪽 수를 그대로 그린다 | Pagination이 처음 붙을 때만 `data-total`을 읽고, 전체 쪽 수를 바꾸는 API가 없다. 샘플은 거를 때마다 `nav`를 새로 만들어 피했다 |
| 쪽 넘김·알림·폼 상자를 `hidden`으로 숨길 때 | `hidden` 속성을 달아도 계속 보인다(답글 대상 알림이 처음부터 보였다) | `.cherrie-pagination`·`.cherrie-alert`·`.cherrie-form-layout` 등이 `display`를 정하는데 `[hidden]` 규칙이 없다. 일부(`cherrie-field__error`, `cherrie-form-layout__summary` 등)만 따로 처리돼 있다. 샘플은 감싸는 `div`를 숨겨 피했다 |
| 글 본문의 인라인 코드(`sqlite-again`의 `VACUUM INTO`) | 띄어쓰기 자리가 있는데도 낱말 한가운데(「VA / CUUM」)에서 줄이 꺾인다 | `prose.css`의 `.cherrie-prose :not(pre) > code`가 `word-break: break-all`이다 |
| 코드 블록 속 한글 주석 | 「운영 배포만 골라」처럼 낱말 사이가 넓다 | 고정폭 글꼴(IBM Plex Mono)에 한글이 없어 대체 글꼴로 그려지고 공백만 고정폭 너비로 남는다(커머스 샘플에서 본 문제와 같다) |
| 코드 블록 | 언어 이름은 나오지만 문법 색이 없다 | highlight.js를 불러오지 않았다(file://에서 외부 스크립트 없이 열려고). 결함이 아니라 이 샘플의 선택이다 |
| `post.html?id=sourdough-90days` 「첫 빵은 납작했다」 절의 인용(Blockquote) | 인용 글이 회색 상자(안쪽 여백·둥근 모서리)에 담겨 따옴표 기호 옆에 떠 있고, 출처 줄이 상자 밑에서 8px 더 떨어진다. Blockquote README가 그리는 「기호 + 들여 쓴 글 + 출처 줄」이 아니다 | `.cherrie-prose blockquote`(`padding`·`background: surface-sunken`·`border-radius`)가 `figure.cherrie-blockquote` 안의 `blockquote.cherrie-blockquote__body`에도 걸리고, `.cherrie-prose figure > figcaption { margin-top: 8px }`가 출처 줄에 겹쳐 걸린다. Blockquote 쪽은 이 둘을 막는 규칙이 없다 |

고친 기록(2026-12-07, 밀도 적용): 모든 쪽을 `spacious` 밀도와 읽는 쪽 틀로 옮겼다. 상표와 쪽 제목이 x=228에서 만나고, 소개·보관함에도 옆 칸(태그)을 채웠다. 없는 클래스 `cherrie-stack--48`(간격이 8px로 그려졌다)을 지웠다. 댓글 쓰기와 구독 폼은 `regular` 섬 카드다. 소개 쪽 상태 둘을 캡처에 더했다. 바닥글의 글자 링크 줄만 `cherrie-cluster--16`을 남긴다. 여백 없는 글자 링크 사이는 부품 바닥의 글자 단추 사이처럼 밀도와 관계없이 16이다(CHANGELOG 「글자 단추와 아이콘 도구 단추를 나눴다」). 바닥글 바깥 줄은 `cherrie-cluster--group`이다.

고친 기록(2026-12-06, 샘플 화면 검토): 글 표지 사진 폭을 본문 폭(`--cherrie-prose-max`)에 맞췄다. 「다음 글」 카드를 오른쪽 정렬했다. 글 쪽에서도 「글」이 지금 자리로 보인다. 머리에 「샘플 모음」 링크를 두고 메뉴 바닥 단추는 뺐다.

고친 기록(2026-12-07, title 말풍선 걷기): 댓글 시각에 달던 전체 시각 `title`을 걷었다. 휴대폰에는 마우스 올림이 없다. 댓글 시각은 하루 안이면 「3시간 전」, 그보다 오래면 날짜(「12월 1일」)가 보인다. 글 날짜도 같은 꼴(`Cherrie.format.day`: 같은 해면 「11월 28일」, 해가 다르면 「2025년 11월 28일」)로 바꿔, 한 쪽 안에서 글 날짜와 댓글 날짜의 꼴이 갈리지 않는다.
