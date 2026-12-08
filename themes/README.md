# 견본 테마

토큰의 값 네 묶음만 바꾼 덮어쓰기 CSS 세 벌이다. 바꾸는 값은 브랜드 색 열 단계(`brand-50`~`900`)·글꼴(`font-sans`·`font-display`·`font-mono`)·모서리(`radius-xs`~`xl`)·그림자(`shadow-xs`~`lg`)다. 의미 토큰(`bg`·`text`·`accent`·`key` …)의 이름과 별칭, 상태 색, 간격, 밀도는 그대로라 부품 CSS를 고치지 않아도 화면 전체가 따라온다(`docs/principles.md` 「뼈대와 살」).

| 파일 | 이름 | 대표색 | 글꼴 | 모서리(md) | 그림자 |
| --- | --- | --- | --- | --- | --- |
| `ink.css` | 먹 | `#3b5bdb` 남색 | 제목 Hahmlet(명조), 본문 Pretendard | 4px | 얕고 또렷하다 |
| `forest.css` | 숲 | `#2f9e44` 초록 | IBM Plex Sans KR | 12px | 넓게 퍼진다 |
| `plum.css` | 자두 | `#ae3ec9` 자주 | 운영체제 글꼴(내려받지 않는다) | 6px | 그림자 대신 1px 고리 |

문서 사이트 「테마」 쪽(`examples/sample-site/system/themes.html`)에서 같은 견본 화면(상품 카드·주문 폼·상담 대화·재고 표)을 테마마다 견주고 CSS를 복사한다.

## 쓰는 법

1. `themes/<id>.css`를 제품 저장소에 복사한다.
2. `tokens.css`와 `bundle.css`를 따로 쓰면 `tokens.css` 바로 다음, `bundle.css`보다 앞에 불러온다. 선택자가 `tokens.css`와 같은 자리(`:root`·`[data-theme]`·시스템 어두운 테마)라 뒤에 온 값이 이긴다.
3. 글꼴을 내려받는 테마(먹·숲)는 맨 위 `@import` 줄이 있다. 다른 CSS 파일에 붙여 넣으면 그 파일의 맨 위에 둔다.
4. 토큰이 든 한 파일 합본 `dist/armatura.css`를 쓰면 테마를 그 **뒤에** 불러온다. 합본의 토큰은 층(`@layer`) 밖 파일 맨 위에 있어서, 앞에 둔 테마는 진다.
5. 아티팩트처럼 합본을 `<style>`에 통째로 넣으면 테마는 별도 `<style>`로 합본 뒤에 둔다. `@import` 줄은 그 `<style>`의 맨 위에 둔다. 같은 `<style>` 끝에 붙이면 규칙 뒤에 놓인 `@import`를 브라우저가 무시해 글꼴만 빠진다.

주 단추는 견본 테마에서도 검정이다. 상점처럼 `data-preset="consumer"`를 단 손님 화면에서만 브랜드 색 면이 된다(`docs/foundations/color.md` 「소비자 화면 프리셋」).

## 내 테마 만들기

원본을 받은 폴더의 `themes.json`에 한 벌을 더하고 `python3 scripts/build_tokens.py`로 `themes/<id>.css`를 만든다. `*.css`는 만들어진 파일이라 손으로 고치지 않는다. 만든 뒤 `python3 scripts/check_contrast.py`로 견본 테마마다 두 테마 × 프리셋 대비와 키·위험 색상각을 잰다.

- 브랜드 색은 대표색(`brand`) 하나만 적는다. `scripts/brand.py`와 같은 계산으로 열 단계를 만든다(대표색이 `brand-400`, `brand-500`이 흰 글자와 4.5:1, `brand-600`이 흰 바탕 위 4.5:1).
- 대표색의 색상각이 위험 빨강(`danger`, 33도)과 30도 안쪽이면 `check_contrast.py`가 실패한다. 키 표시가 오류로 읽히기 때문이다.
- 네 묶음 밖의 칸(의미 토큰, `radius-none`·`radius-full`, `photo-ring`)을 적으면 `build_tokens.py`가 테마를 만들다 무엇이 틀렸는지 적고 멈춘다.
- 그림자는 `light`·`dark` 두 값을 다 적는다. 어두운 테마의 떠 있는 면은 그림자에 고리를 더하는 자리가 따로다.

## 저장소에서 만들고 검사하기

`themes.json`에서 뺀 테마의 파일은 `build_themes.py`가 지운다. 지우는 것은 머리줄 「themes/themes.json 에서 만든 파일이다」(2026-12-08 전 파일은 「build_themes.py 가 만들었다」)가 있는 파일뿐이다. 손으로 만든 `themes/my-brand.css` 같은 파일은 그대로 두고 알림만 찍는다.

```sh
python3 scripts/build_tokens.py          # tokens.css 와 함께 themes/*.css 를 다시 쓴다
python3 scripts/build_themes.py --check  # themes/*.css 가 themes.json 과 같은지만 본다
python3 scripts/check_contrast.py        # 견본 테마마다 두 테마 × 프리셋 대비, 키·위험 색상각
python3 scripts/test_build_themes.py     # 원천 규칙·만든 CSS·대비 검사의 시험
```
