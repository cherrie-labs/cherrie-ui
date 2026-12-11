# 아이콘

문서 사이트 「아이콘」 쪽(`foundations-icons.html`)의 규칙 글이다.

## 아이콘

- 아이콘은 [Phosphor](https://phosphoricons.com)(MIT) 한 벌만 쓴다. 다른 세트를 섞지 않고, 손으로 그리지 않는다. 없는 아이콘이 필요하면 Phosphor 안에서 가장 가까운 것을 고른다.
- 마크업은 `<i class="cherrie-icon" data-icon="trash"></i>`다. `bundle.js`가 실제 svg로 바꾼다. 스크립트에서는 `Cherrie.icon('trash')`. 저장소에는 쓰는 아이콘만 `vendor/phosphor/`에 들여 두고, 새로 쓰려면 `python3 scripts/build_icons.py add --from <@phosphor-icons/core 의 assets> <이름>`으로 들인다.
- 굵기는 `regular`가 기본이다. 선택·켜짐 상태(선택된 내비 항목 등)는 `data-weight="fill"`(글자·정렬 아이콘은 채우면 속이 찬 네모가 되므로 제외), 16px 이하에서 가늘어 보이면 `bold`. 그 밖의 굵기(thin·light·duotone)는 쓰지 않는다.
- 색은 글자색을 따르고(`fill: currentColor`), 상태 아이콘만 상태의 진한 색을 쓴다.
- 크기는 `icon-sm`(16px)·`icon-md`(20px)·`icon-lg`(24px) 셋이다. 바깥으로 나가는 링크는 아이콘 대신 끝에 ↗를 붙인다.
- React에서는 `@cherrie-labs/ui/react`의 `icon("<이름>")`으로 그린다. 부품이 쓰는 아이콘은 묶음에 들어 있고, 그 밖의 아이콘은 `addIcons`로 그림을 등록한 뒤 쓴다. Vue처럼 Cherrie 묶음이 없는 스택에서는 공식 패키지(`@phosphor-icons/vue`)를 쓴다. 이름이 같아서 마크업을 옮겨도 아이콘이 바뀌지 않는다.
- 체크박스의 체크 선, 단계 표시의 체크, 스피너, 표의 정렬 표시는 아이콘이 아니라 컴포넌트가 그리는 표식이다. 선을 그리는 움직임이 있어 Phosphor로 바꾸지 않는다.
- 글자 없는 아이콘 단추(`cherrie-btn--icon`)에는 `aria-label`을 달고 툴팁으로 이름을 보인다. 장식 아이콘은 `aria-hidden="true"`다.
- 로고와 마스코트는 뼈대에 없다. 제품이 자기 파일로 넣는다.
