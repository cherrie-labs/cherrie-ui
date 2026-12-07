글자 스타일 전부를 한글·라틴·숫자로 함께 보는 견본이다. 디자인 시스템 페이지의 Typography 보기는 영어 문장만 보여 주므로 한글 확인은 이 카드로 한다.

`scripts/build_type_specimen.py`가 `tokens.json`의 `type`에서 만든다. 스타일을 바꾸면 빌드가 다시 만든다 — 손으로 고치지 않는다.

## 볼 것

- 한글과 라틴·숫자가 같은 줄 높이 안에서 높이와 굵기가 어긋나지 않는지.
- 제목 계열(`display`, `heading-*`)의 음수 자간이 한글을 너무 좁히지 않는지.
- 고정폭 글꼴은 `code`만 쓴다. IBM Plex Mono에는 한글이 없어 한글이 대체 글꼴로 넘어갈 때 크기가 튀지 않는지 본다.
- `numeric`은 본문 글꼴에 `tabular-nums`를 켠 스타일이다. 표 숫자의 자릿수가 줄마다 맞는지 본다. `overline`도 본문 글꼴이다.

## 좁은 폭

견본 카드는 넓은 화면 값을 보여 준다. 좁은 화면에서는 다음 크기가 바뀐다.

- `display-lg`: 56px / 64px → 31px / 38px. `tokens.css`가 `(max-width: 599.98px)`에서 `--type-display-lg-size`·`--type-display-lg-line`을 바꾼다.
- `display`: 36px / 44px → 31px / 38px. `tokens.css`가 `(max-width: 599.98px)`에서 `--type-display-size`·`--type-display-line`을 바꾼다.
- `heading-1`: 26px / 32px → 24px / 32px. `tokens.css`가 `(max-width: 599.98px)`에서 `--type-heading-1-size`·`--type-heading-1-line`을 바꾼다.
- `heading-2`: 20px / 28px → 18px / 26px. `tokens.css`가 `(max-width: 599.98px)`에서 `--type-heading-2-size`·`--type-heading-2-line`을 바꾼다.
- `heading-3`: 16px / 24px → 17px / 24px. `tokens.css`가 `(max-width: 599.98px)`에서 `--type-heading-3-size`·`--type-heading-3-line`을 바꾼다.
- `section-title`: 15px / 24px → 17px / 24px. `tokens.css`가 `(max-width: 599.98px)`에서 `--type-section-title-size`·`--type-section-title-line`을 바꾼다.
- `body`: 14px / 22px → 16px / 24px. `tokens.css`가 `(max-width: 599.98px)`에서 `--type-body-size`·`--type-body-line`을 바꾼다.
- `body-sm`: 13px / 20px → 14px / 20px. `tokens.css`가 `(max-width: 599.98px)`에서 `--type-body-sm-size`·`--type-body-sm-line`을 바꾼다.
- `ui-heading--display-lg`: 599px 이하에서 `display` 크기(36 / 44)로 내린다. 56px로는 휴대폰 한 줄에 네댓 글자만 들어간다.
- `ui-heading--display`: 500px 이하에서 `display`와 `heading-1`의 가운데 크기(31 / 38)로 내린다.
- `ui-heading--1`: 500px 이하에서 22 / 28로 내린다.
