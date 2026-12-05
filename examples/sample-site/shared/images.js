/* 샘플 사이트 공용 사진 목록(전역 SampleImages). faker 의 이미지 주소를 그대로 쓴다. 사진 파일을 저장소에 두지 않는다.
   - people: 사람 얼굴. faker.image.personPortrait(AI가 만든 인물 사진, jsDelivr 의 faker-js/assets-person-portrait)
   - products(키 P01~P14)·covers·places·workspace: picsum.photos 에서 주제에 맞게 골라 번호로 고정한 사진
   씨앗값을 고정해 열 때마다 같은 사진이 나온다. 인터넷이 없으면 사진이 비고, 사이트는 깨진 그림 대신 빈 자리를 보인다.
   불러오는 순서: ../shared/lib/faker-ko-10.6.0.min.js 다음, 사이트 스크립트 앞. */
(() => {
  "use strict";
  if (!window.SampleFaker) return;
  const faker = window.SampleFaker.faker;
  faker.seed(20261204);

  function pic(id, w, h, alt) { return { src: `https://picsum.photos/id/${id}/${w}/${h}`, alt }; }
  function times(n, fn) { const out = []; for (let i = 0; i < n; i++) out.push(fn(i)); return out; }

  /* 얼굴: 여자·남자를 번갈아 40장. 이름 옆 장식이라 alt 는 비운다(이름은 옆 글자가 말한다). */
  /* faker 는 jsDelivr 주소를 주는데, 그 저장소가 jsDelivr 의 50MB 한도를 넘어 일부 사진이 열리지 않는다. 같은 파일을 GitHub 원본에서 받는다. */
  const people = times(40, i => {
    const src = faker.image.personPortrait({ sex: i % 2 ? "male" : "female", size: 256 })
      .replace("https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/", "https://raw.githubusercontent.com/faker-js/assets-person-portrait/main/");
    return { src, alt: "" };
  });

  /* 상품·표지·장소·협업 사진: picsum.photos(Unsplash 사진)에서 주제에 맞는 것을 눈으로 골라 번호로 고정했다.
     faker 의 주제별 주소(loremflickr)는 2026-12 기준 오류(500)를 내서 쓰지 않는다. 키 P01~P14 는 commerce/assets/data/catalog.js 순서. */
  const products = {
    P01: pic(30, 800, 800, "탁자 위 붉은 무늬 머그잔"),
    P02: pic(488, 800, 800, "나무 도마 위 채소 담은 토기 그릇"),
    P03: pic(999, 800, 800, "어두운 탁자 위 케이크 접시와 작은 종지들"),
    P04: pic(225, 800, 800, "꽃 옆 유리 찻주전자와 작은 찻잔"),
    P05: pic(365, 800, 800, "책 위에 놓인 김 나는 찻잔"),
    P06: pic(1068, 800, 800, "파란 벽 앞 탁자 위 작은 꽃병"),
    P07: pic(312, 800, 800, "꿀 막대 꽂힌 흰 도자기 꿀단지"),
    P08: pic(493, 800, 800, "딸기와 견과를 담은 흰 볼"),
    P09: pic(63, 800, 800, "빨간 바탕 위 흰 커피 컵"),
    P10: pic(635, 800, 800, "나무 탁자 위 법랑 컵 여러 개"),
    P11: pic(691, 800, 800, "침대 옆 탁자 위 초록 머그잔"),
    P12: pic(248, 800, 800, "둥근 화분에 심은 선인장"),
    P13: pic(490, 800, 800, "나무 탁자 위 절구와 무쇠 팬, 도마"),
    P14: pic(947, 800, 800, "흰 지붕 위 테라코타 항아리")
  };
  const covers = [
    pic(0, 1280, 720, "나무 책상 위 노트북과 커피잔"),
    pic(835, 1280, 720, "어두운 탁자 위 쿠키 그릇과 수선화"),
    pic(559, 1280, 720, "눈 덮인 가로수길"),
    pic(24, 1280, 720, "펼쳐 놓은 두꺼운 책"),
    pic(431, 1280, 720, "나무 탁자 위 라테와 주문서"),
    pic(335, 1280, 720, "숲 사이로 굽은 흙길"),
    pic(60, 1280, 720, "위에서 본 모니터와 태블릿, 키보드"),
    pic(292, 1280, 720, "도마 위 적양파와 채소"),
    pic(249, 1280, 720, "밤 다리와 강 건너 도시 불빛"),
    pic(530, 1280, 720, "유리 볼 안에 심은 다육식물"),
    pic(859, 1280, 720, "빨간 벽돌 벽 앞에 세운 자전거"),
    pic(250, 1280, 720, "피아노 건반 위 필름 카메라")
  ];
  const places = [
    pic(42, 960, 720, "긴 나무 탁자가 놓인 카페 안"),
    pic(163, 960, 720, "화분과 칠판이 걸린 식당 테이블"),
    pic(192, 960, 720, "큰 창 앞 카페 좌석과 손님 실루엣"),
    pic(526, 960, 720, "디자인 소품이 놓인 공방 작업대"),
    pic(284, 960, 720, "공구가 빼곡히 걸린 목공 창고"),
    pic(1060, 960, 720, "핸드드립 커피를 내리는 카페 바"),
    pic(1059, 960, 720, "옷과 액자를 진열한 가게 벽"),
    pic(535, 960, 720, "옷걸이에 걸린 색색의 셔츠"),
    pic(834, 960, 720, "액자 세 점이 걸린 벽과 가죽 소파"),
    pic(437, 960, 720, "빨간 파라솔 테라스가 있는 벽돌 식당 건물")
  ];
  const workspace = [
    pic(529, 1280, 720, "스피커와 모니터가 놓인 사무 책상"),
    pic(625, 1280, 720, "흰 의자를 둘러 놓은 회의 탁자"),
    pic(180, 1280, 720, "나무 책상 위 노트북과 펼친 노트"),
    pic(445, 1280, 720, "창가 책상 위 노트북"),
    pic(1073, 1280, 720, "벽에 빼곡히 붙인 종이 낱장"),
    pic(513, 1280, 720, "큰 창가 공용 테이블에 앉은 사람 뒷모습")
  ];

  /* 사진을 못 불러오면(오프라인 등) 깨진 그림 표시 대신 빈 자리로 둔다 */
  window.addEventListener("error", e => {
    const t = e.target;
    if (t && t.tagName === "IMG" && /assets-person-portrait|picsum\.photos/.test(t.src)) t.style.visibility = "hidden";
  }, true);

  window.SampleImages = { people, products, covers, places, workspace };
})();
