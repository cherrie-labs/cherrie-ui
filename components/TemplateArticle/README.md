상단 막대 아래에 쪽 머리, 본문, 오른쪽 목차를 두고 글 끝에 글쓴이 카드를 두는 긴 글 쪽 견본이다.
<!-- template: category=content -->

## 푸는 문제

- 블로그 글·공지·사례 글처럼 위에서 아래로 끝까지 읽는 글을 한 틀에 담는다. 본문 줄은 `measure`(680)에서 멈추고, 목차는 그 오른쪽 `side-width`(240) 칸에서 스크롤을 따라온다.
- 쪽 전체가 가운데에 선다. `<html data-width="read">`가 본문 폭을 본문 + `gap-aside` + 목차 폭(`read-max`, `regular` 968)으로 줄여, 1440px에서 왼쪽 여백 236과 오른쪽 여백 236이 같다.
- 쪽 머리에는 이름·날짜·읽는 시간·분류만, 글쓴이 소개는 글 끝 카드 하나에 둔다.

## 화면 순서 (위에서 아래로)

1. **상단 막대(`TopNav`):** 서비스 이름 · 쪽 링크 · 검색 아이콘 단추. 읽는 사이트라 막대 안쪽 폭도 `read-max`다.
2. **쪽 머리:** 경로(`Breadcrumb`) · 제목 · 한두 문장 요약 · 메타 줄(머리글자 아바타, 글쓴이, 날짜, 읽는 시간, 분류 `Tag`).
3. **표지 그림:** 16:9 `AspectRatio`와 설명 한 줄. 본문 끝선에서 멈춘다.
4. **본문(`cherrie-prose`):** 문단 · `h2`/`h3` · 인용 · 표(`cherrie-table-wrap` 안 `cherrie-table`) · 코드 상자.
5. **글쓴이 카드(`Card`):** 머리글자 아바타 · 이름 · 한 줄 소개 · 「다른 글」 보조 단추.
6. **이전 글·다음 글:** 두 칸 격자의 눌리는 카드.
7. **오른쪽 목차(`TableOfContents --sticky`):** 쪽 머리 높이에서 시작해 본문 끝까지 따라온다.

## 쓰는 컴포넌트

`TopNav` · `MobileNav`(전체 화면 메뉴) · `Page`(읽는 쪽 틀·쪽 머리) · `Breadcrumb` · `Avatar` · `Tag` · `AspectRatio` · `Markdown`(`cherrie-prose`) · `Table` · `Card`(`--interactive`) · `Grid` · `Cluster` · `Button` · `Link` · `TableOfContents`.

## 행동

- 목차(`data-cherrie="toc"`)는 지금 읽는 절을 표시하고, 누르면 그 절로 간다.
- 쪽 안쪽 폭이 896px보다 좁으면 목차가 쪽 머리 아래, 본문 위로 와서 접힌 한 줄이 된다.
- 목차 링크를 누르면 그 절 제목이 지금 읽는 절로 표시된다. 목차는 제목의 `scroll-margin-top`(24px)까지 더한 선을 기준으로 삼는다.
- 표지 사진은 샘플 사이트 공용 사진(`examples/sample-site/shared/images.js`)에서 읽는다. 그 파일이 없는 곳에서는 「표지 사진 자리」가 남는다. 설명 줄(`figcaption`)이 사진 내용을 말하므로 사진의 `alt`는 비운다. 제품은 사진과 설명 줄을 함께 바꾼다.
- 목차 랜드마크 이름(「이 글 목차」)은 `nav`에만 단다. 감싸는 `aside`에는 이름을 달지 않는다.

## 바꿔 쓸 때 지킬 것

- 끝선은 하나다. 표지·표·코드 상자·글쓴이 카드가 모두 본문 오른쪽 끝에서 멈춘다.
- 본문 안 표는 `cherrie-table-wrap`으로 감싸고 남는 폭을 가질 칸에 `cherrie-table__primary`, 짧은 값 칸에 `cherrie-table__nowrap`을 준다.
- 목차가 아닌 옆 칸(태그·관련 글)을 두려면 `cherrie-page__aside--end`를 달아 좁은 폭에서 본문 뒤로 보낸다.
- 쪽에 `data-density="regular"`를 적는다. 글 쪽은 보통 밀도다.

## 하지 말 것

- `data-width="read"` 없이 읽는 쪽 틀만 쓰지 않는다. 넓은 화면에서 쪽 묶음이 왼쪽에 붙고 오른쪽만 빈다.
- 쪽 머리에 글쓴이 소개 문단을 넣지 않는다. 본문이 화면 아래로 밀린다.
- 글쓴이 사진으로 남의 얼굴이나 무작위 인물 사진을 넣지 않는다. 기본은 머리글자다(`Avatar`).
