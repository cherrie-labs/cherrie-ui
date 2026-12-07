# 커뮤니티: 마실

샘플 모음(`../README.md`)의 하나다. 동네 취미 모임 게시판에서 글 목록, 댓글과 답글, 글쓰기 폼, 프로필이 컴포넌트끼리 맞물리는지 본다. 긴 별명·긴 제목·탈퇴한 사람·댓글 300개처럼 사람이 쓴 글에서 생기는 어려운 값을 일부러 넣었다.

가상의 동네 모임 「마실」의 게시판이다. 자전거·사진·텃밭·걷기 모임과 동네 이야기 게시판이 있다. 사람·글·모임은 모두 예시 데이터다. 기준 시각은 2026-12-04(금) 14:00 KST이고 씨앗값을 고정해서, 몇 번을 열어도 같은 화면이 나온다. 로그인한 사람은 「보리차」로 정해 두었다.

## 여는 법

1. `src/`를 바꿨으면 `python3 scripts/build_bundle.py`를 실행한다.
2. `examples/sample-site/community/index.html`을 브라우저로 연다. 서버는 필요 없다.

## 화면과 쓰는 컴포넌트

| 파일 | 화면 | 쓰는 컴포넌트 |
| --- | --- | --- |
| `index.html` | 게시판. 게시판 고르기(탭), 공지 고정 글, 글 목록(말머리·제목·상태·글쓴이(이름에 올리면 프로필 미리보기)·시각·조회·댓글·추천·사진 수), 최신·인기 정렬, 검색, 쪽 넘김, 글쓰기 단추, 옆 칸의 다가오는 모임 | TopNav, MobileNav, Heading, Tabs, Badge(개수·상태), TextField(검색), SegmentedControl, List, Avatar, HoverCard(글쓴이), Tag, Timestamp(마크업만), Pagination, Section, EmptyState, Skeleton |
| `thread.html?id=…` | 글 보기. 경로, 말머리와 상태, 글쓴이(이름에 올리면 프로필 미리보기), 모임 정보, 본문과 사진, 추천, 공유·신고 메뉴, 댓글과 답글(깊이 2), 지운 댓글 자리, 글쓴이 표시, 20개씩 더 보기, 댓글 쓰기(검증·보내는 중·실패), 답글 폼, 내 댓글 지우기, 같은 게시판의 다른 글 | Breadcrumb, Heading, MetadataList, Prose(`ui-prose`), AspectRatio, ToggleButton, Menu, Dialog(시트), Select, TextField, FormLayout, Spinner, Toast, Tag, Avatar, HoverCard(글쓴이·댓글 쓴 사람), List, EmptyState |
| `write.html` | 글쓰기. 임시 저장한 글 알림, 게시판 고르기, 말머리, 말머리가 「모임」일 때만 나오는 모임 일시(지난 시각 오류), 제목·본문 글자 수, 본문 서식 도구 줄(굵게·기울임·목록·인용·링크·사진), 사진 올리기, 태그, 임시 저장 알림, 나가기 전 확인 | Container(prose), Alert, FormLayout(오류 요약), Select, SegmentedControl, DateTimeInput, Toolbar(+Tooltip), TextField, FileUpload, TagInput(제안·검증), Dialog(단추 셋), Toast, Spinner, EmptyState |
| `profile.html?u=…` | 프로필. 아바타, 별명, 소개, 가입일과 활동 수, 활동 모임, 쓴 글·댓글 탭, 활동 기록, 차단과 신고, 차단한 사람 알림 | Avatar(xl), Heading, Tag, Badge, Menu, Tabs, List, Timeline, Dialog, Select, Alert, Toast, EmptyState |

## 데이터

| 파일 | 하는 일 |
| --- | --- |
| `assets/data/catalog.js` | 손으로 쓴 값. 게시판 5개, 말머리 5개와 상태 5개, 회원 21명(별명·소개·사진 유무), 글 39개(공지 2개 포함)의 제목과 본문, 게시판별 댓글 문장과 답글 문장 |
| `assets/data/generate.js` | faker(고정 시드)로 글의 시각·조회 수·추천 수, 댓글 수, 댓글 단 사람과 시각, 답글 수, 지운 댓글을 흩뿌린다. 사람별 쓴 글·댓글·받은 추천도 센다 |
| `assets/app.js` | 네 쪽이 함께 쓰는 조각: 시나리오, 불러오는 중과 오류, 아바타와 이름(탈퇴한 사람 포함), 시각 글자, 글 한 줄 |
| `assets/shell.js` | 위쪽 막대, 휴대폰 메뉴, 바닥글 |

글쓴이 이름의 프로필 미리보기(HoverCard)는 `app.js`의 `who()`가 만든다. 소개·글 수·댓글 수는 `generate.js`가 센 `data.activity`에서 가져오고, 탈퇴한 사용자는 카드 없이 「탈퇴한 사용자」 글자만 남는다. 터치처럼 카드가 안 뜨는 기기에서는 이름이 그냥 프로필 링크다.

faker 한국어판은 문장을 영어나 뜻 없는 말로 내서, 글과 댓글은 모두 `catalog.js`에 손으로 적었다. 별명도 손으로 지었다. faker는 숫자와 시각, 누가 댓글을 다는지에만 쓴다.

서식 단추는 본문 글자에 기호(`**굵게**`, `- 목록`, `> 인용`, `[글](주소)`)를 넣는다. 이 샘플은 글을 저장하지 않아서 글 보기 쪽은 기호를 풀어 보이지 않는다.

데이터에 일부러 넣은 어려운 경우:

- 아주 긴 제목(`p07`, 공백 포함 101자)과 26자 별명 「주말마다한강자전거길을달리는초보라이더김씨네둘째」(`u19`)
- 댓글 300개(`p18`): 처음 20개, 이후 20개씩 더 보기. 지운 댓글 아래 답글이 남는 자리 포함
- 댓글 0개(`p15`)
- 탈퇴한 사용자(`gone`): 글 `p36`·`p37`과 여러 댓글이 「탈퇴한 사용자」로 남고, 프로필은 열리지 않는다
- 사진 없는 사람 9명은 글자 아바타, 사진 있는 사람은 공용 사진(아래 「사진」)
- 정원이 찬 모임(`p10`, `p26`)과 운영진 계정(차단·신고 꺼짐)

## 주소로 여는 상태

| 값 | 뜻 |
| --- | --- |
| `?scenario=empty` | 게시판을 막 열어 글이 0개 |
| `?scenario=error` | 불러오기가 실패한다. 「다시 시도」 단추가 나온다 |
| `index.html?board=bike&sort=hot&q=배추&page=2` | 게시판·정렬·검색어·쪽. 바꾸면 주소도 바뀐다 |
| `thread.html?id=p18` | 그 글. 없는 id면 「찾을 수 없습니다」 |
| `thread.html?…&invalid=1` | 빈 댓글로 제출해 오류를 보인다 |
| `thread.html?…&act=report` / `&act=reply` | 신고 대화상자 / 첫 댓글의 답글 폼 |
| `thread.html?…&more=1` | 댓글을 한 번 더 펼친다 |
| `thread.html?…&send=fail` | 댓글·답글 보내기가 실패해 쓴 글이 남는다 |
| `write.html?board=photo` / `?edit=p05` | 게시판을 미리 고름 / 내 글 고치기 |
| `write.html?invalid=1` | 빈 칸으로 올려 오류 요약을 보인다 |
| `write.html?act=meeting` | 말머리 「모임」에 지난 시각(기준 시각보다 5시간 앞)을 넣어 모임 일시 오류를 보인다 |
| `write.html?act=leave` / `?act=draft` | 쓰던 글이 있는 채로 나가기 확인 / 임시 저장 알림 |
| `profile.html?u=u19` | 그 사람. `u` 없으면 내 프로필, `u=gone`은 탈퇴한 사용자 |
| `profile.html?u=…&act=block` / `&act=report` / `&blocked=1` / `&tab=comments` | 차단 확인 / 신고 / 차단한 뒤 / 댓글 탭 |

시나리오 값은 화면 안의 링크를 따라가도 유지된다.

## 사진

공용 사진 묶음 `../shared/images.js`(전역 `SampleImages`)가 생기면 아바타와 본문 사진 자리가 사진으로 바뀐다. 2026-12-05 현재 그 파일이 없어 쪽에서 부르지 않는다. 없는 파일을 `<script src>`로 부르면 콘솔 오류가 나기 때문이다. 파일이 생기면 네 쪽의 `faker` 스크립트 줄 뒤에 `<script src="../shared/images.js"></script>`를 더한다. 그 전까지는 글자 아바타와 AspectRatio 빈 자리로 보인다.

## 점검 순서

1. 캡처 검사를 돌린다. `capture.json`의 11개 상태를 밝음·어두움 × 1200·390px로 찍는다.

   ```sh
   node tools/capture/capture.mjs --only 'Sample-community-*' --out out/capture/community
   ```

2. 찍은 화면을 눈으로 본다. 390px의 `community-profile-long`은 아래 결함 때문에 가로로 넘친다.
3. 직접 눌러 본다.
   - 글쓴이 이름에 올려 프로필 미리보기 보기(키보드는 이름에 포커스 → Tab으로 「프로필 보기」, Esc로 닫기)
   - 게시판: 탭 바꾸기(주소와 설명이 바뀐다), 인기 정렬, 2쪽, 「없는낱말」 검색 뒤 「검색어 지우기」
   - 글: 「댓글 267개 더 보기」, 추천 켜고 끄기, 답글 폼을 빈 채로 보내 오류 보기, 답글과 댓글 남기기, 내 댓글 지우기
   - 메뉴: 「공유·신고」 → 신고 → 이유 없이 보내 오류 → 이유 골라 보내기
   - 글쓰기: 서식 단추(굵게·목록·링크, 방향키로 단추 옮기기, 사진 단추로 파일 고르기), 말머리 「모임」에서 모임 일시 칸 켜고 끄기와 지난 시각 오류, 빈 채로 올리기, 사진 올리기, 열 글자 넘는 태그, 임시 저장, 내용이 있을 때 위쪽 「게시판」 링크(나가기 확인)
   - 프로필: `?u=u02`에서 … → 차단 → 알림의 「차단 풀기」

`assets/app.css`에는 이 샘플에만 있는 배치만 둔다. 긴 별명·제목이 넘치는 곳에 `overflow-wrap`을 따로 주지 않았다. 아래 첫 결함을 그대로 보이기 위해서다.

## 지금 보이는 결함

2026-12-05 점검(ego 브라우저, 1440·390px, 밝음·어두움). 고치지 않고 적어만 둔다.

| 어디서 보이나 | 무엇 | 원인 |
| --- | --- | --- |
| `profile.html?u=u19` 390px, `?act=report` | 띄어쓰기 없는 26자 별명이 제목(`ui-heading`)과 대화상자 제목에서 줄을 바꾸지 않아 쪽이 560px로 넘친다. 신고 시트는 단추와 입력 칸까지 화면 밖으로 밀린다 | `.ui-root`가 `word-break: keep-all`만 걸고 `overflow-wrap`을 주지 않는다. List·MetadataList·Table은 자기 칸에 `overflow-wrap`이 있어 괜찮지만 Heading·Text·Dialog 제목에는 없다. `.ui-dialog__title`은 `flex: 1`에 `min-width: 0`도 없다 |
| `thread.html?id=p18` 본문 사진 | 문단 바로 뒤 그림(`figure`)이 문단에 붙는다(간격 0px, 문단끼리는 16px) | `.ui-prose figure:not(.ui-code-block, .ui-mermaid) { margin: 0 }`의 선택자 세기가 흐름 간격 `.ui-prose > * + * { margin-top }`보다 높아 위 간격을 지운다 |
| `profile.html?u=u02` → … → 차단·신고, `thread.html` → 공유·신고 → 신고 | 메뉴 항목에서 연 대화상자에 포커스가 들어가지 않는다. 포커스가 메뉴 단추에 남고, Tab이 대화상자 뒤 탭으로 간다 | `menu.js`가 `ui-menu:select`를 올린 뒤 `close(true)`로 트리거에 포커스를 돌려, 핸들러 안에서 연 대화상자의 첫 포커스를 빼앗는다 |
| `thread.html?id=p36`, `p07`의 탈퇴한 사용자 | 사진·글자 대신 아이콘을 넣은 아바타에서 아이콘이 크기를 따르지 않는다. 24px 아바타 안에 20px 아이콘이 꽉 찬다 | Avatar에 아이콘(익명·탈퇴) 모양이 없다. 글자는 아바타 크기의 40%로 줄지만 `ui-icon`은 늘 `icon-md`다 |
| `index.html?scenario=empty` | 글이 없을 때 숨긴 검색·정렬 줄이 그대로 보인다 | 줄에 `hidden` 속성을 달았지만 `.ui-cluster { display: flex }`가 브라우저 기본 `[hidden] { display: none }`을 이긴다. 배치 틀(Cluster·Stack·Grid)에 `[hidden]` 규칙이 없다 |
| `write.html` 사진 칸 | 올린 파일이 없어도 끌어 놓기 상자 아래 빈 목록이 12px를 차지해, 다음 칸까지 간격이 다른 칸보다 넓다 | `.ui-upload`가 `gap: 12px` 격자이고 빈 `.ui-upload__list`를 숨기지 않는다 |
| 모든 쪽의 시각 | Timestamp의 상대 시각을 기준 시각(12-04 14:00)으로 셀 수 없어 `data-ui="timestamp"`를 달지 못했다. 마크업만 쓰고 글자는 `Armatura.format.relative(t, NOW)`로 채운다 | `timestamp.js`가 늘 실제 지금(`new Date()`)을 기준으로 센다. 기준 시각을 넘길 속성(`data-now` 같은 것)이 없다 |
| `write.html` 모임 일시(DateTimeInput) | 필수인데 날짜와 시각을 모두 비워 두고 올려도 칸이 아무 말을 하지 않는다(하나만 채우면 알린다). 올리기를 눌렀을 때 오류 요약에도 나오지 않아, 샘플이 제출 때 직접 검사해 `dateUtil.showError`로 오류를 붙였다 | 숨은 입력이 하나라 `field-validate`가 못 보고, `data-required`는 칸을 벗어날 때 「한쪽만 빔」만 확인한다. 날짜·시각 오류가 호스트에 붙어 오류 요약이 쓰는 `closest(".ui-field")` 찾기로는 문장을 못 읽는다(샘플이 따로 읽는다) |

고친 기록(2026-12-07, 밀도 적용): 네 쪽에 `regular` 밀도를 명시하고 본문을 쪽 틀(`<main class="ui-page">`, 글쓰기 쪽은 읽는 쪽 틀)로 바꿨다. `app-main`의 위아래 여백을 지우고 숫자 변형과 `--space-16` 이상 직접 값을 역할로 바꿨다. 없는 클래스 `ui-type-heading-3`(말풍선 이름)·`ui-btn__label`(공유·신고 단추)을 지웠다. 댓글 동작 줄의 추천·답글 단추를 세로 가운데로 맞췄다. 바닥글의 글자 링크 줄만 `ui-cluster--16`을 남긴다. 여백 없는 글자 링크 사이는 부품 바닥의 글자 단추 사이처럼 밀도와 관계없이 16이다(CHANGELOG 「글자 단추와 아이콘 도구 단추를 나눴다」). 바닥글 바깥 줄, 게시판 검색·정렬 줄, 프로필 불러오는 중 자리는 `ui-cluster--block`이다.

고친 기록(2026-12-06, 샘플 화면 검토): 글 목록 제목을 한 덩어리로 두고 말머리·상태 태그를 제목 줄 안에 맞췄다. 메타 줄의 「·」를 앞 항목 끝에 붙여, 줄이 바뀌어도 「·」가 줄 머리에 혼자 남지 않는다. 긴 별명은 메타 줄에서 말줄임으로 끊는다(전체는 별명을 누르면 열리는 프로필에 있다). 글 쪽 제목은 말머리·제목·상태를 h1 한 줄에 둔다. 작성자 호버 카드는 아바타를 lg로 줄이고 이름을 제목 단계로 올렸다. 프로필 390px에서 단추 줄을 소개 글과 같은 들여쓰기로 맞췄다.

고친 기록(2026-12-07, title 말풍선 걷기): 시각(`time`)에 달던 전체 시각 `title`을 걷었다. 휴대폰에는 마우스 올림이 없다. 상대 시각은 하루 안이면 「3시간 전」, 그보다 오래면 날짜(「12월 1일」, 해가 다르면 연도까지)가 보인다.
