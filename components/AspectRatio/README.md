이미지나 동영상이 들어갈 자리를 일정한 비율로 유지하는 상자다. 정사각·4:3·16:9·21:9 비율과 비어 있는 자리 표시를 제공한다.

## 언제 쓰나

- 카드의 썸네일, 영상 미리보기, 아직 고르지 않은 이미지 자리에 쓴다. 컨텐츠가 들어오기 전에도 필요한 높이를 확보해 주변 내용이 밀리는 일을 줄인다.

### 쓰지 않을 때

- 글이 길어지는 본문 상자에는 쓰지 않는다.

## 마크업

```html
<div class="cherrie-aspect cherrie-aspect--16-9">
  <img src="/product.jpg" alt="푸른 표지의 주간 기록 노트">
</div>

<div class="cherrie-aspect cherrie-aspect--4-3" role="img" aria-label="이미지 자리">
  <span class="cherrie-aspect__placeholder">
    <i class="cherrie-icon" data-icon="image"></i>
    <span>이미지를 추가해 주세요</span>
  </span>
</div>

<div class="cherrie-aspect cherrie-aspect--21-9">
  <video src="/intro.mp4" controls aria-label="상품 소개 영상"></video>
</div>
```

기본은 16:9다. 변형은 `cherrie-aspect--1-1`·`--4-3`·`--16-9`·`--21-9`다. 제품에 다른 비율이 필요하면 내부 변수 `--_ratio`를 설정한다. 상자의 가로 폭은 부모를 채우고 높이는 CSS `aspect-ratio`가 정한다.

이미지와 동영상은 상자를 채우고 `object-fit: cover`로 가장자리가 잘린다. 빈 자리에는 `surface-sunken` 바탕과 Image 아이콘을 쓴다. 실제 이미지 URL은 소비자가 제공한다. preview는 외부 이미지를 불러오지 않고 네 비율의 자리 표시를 비교한다.
- 안에 `img`·`video`·`picture`를 바로 두면 칸을 꽉 채운다(`picture > img`는 `object-fit: cover`).
- 칸 안쪽에 1px 사진 고리(`photo-ring`)를 그린다(`::after`, `z-index: 1`, 모서리는 칸을 따른다). 흰 바탕 사진이 페이지 바탕에 녹아 사라지지 않는다. 사진 위에 배지·단추를 얹으면 `z-index: 2`로 두어 고리 위에 오게 한다.
- 칸 아래 캡션은 `<figure>` 안에서 칸 바로 뒤 `<figcaption>`으로 둔다. 칸과 캡션 사이는 `space-8`이다.

## 움직임

컴포넌트에는 애니메이션과 JavaScript가 없다. 미리보기의 비율 단추는 해당 변형만 교체한다. 비율 변경 시 높이 전환은 넣지 않는다. 동영상 재생·정지는 브라우저의 기본 컨트롤이 맡는다.

## 소비자가 주는 것

미디어 주소, 비율, 이미지 대체 문구를 준다. 동영상에는 이름과 필요하면 자막·포스터를 준다. 업로드나 파일 고르기 동작은 별도 실제 단추 또는 FileUpload로 연결한다. 자리 표시 자체는 단추가 아니다.

## 해야 할 것

사진의 핵심 부분이 잘리지 않는지 확인하고 필요하면 제품 CSS로 `object-position`을 준다. 내용상 중요하지 않은 장식 이미지는 빈 alt를 준다. 크롭이 허용되지 않는 문서나 상품 전체 사진에는 소비자 스타일로 `object-fit: contain`을 택한다.

## 하지 말 것

대체 문구를 파일 이름이나 「이미지」로만 적지 않는다. 이미지가 없는데 alt만 둔 깨진 img를 남기지 않는다. 비율을 유지하려고 높이를 JavaScript로 계산하지 않는다. 자동 재생 영상으로 사용자의 읽기를 방해하지 않는다.
