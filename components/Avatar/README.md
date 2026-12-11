사람이나 팀의 얼굴 사진 또는 머리글자를 동그랗게 보이는 표시이며, 겹친 묶음도 있다.

## 언제 쓰나

- 작성자·담당자·참여자가 누구인지 알릴 때 쓴다.
- 접속 상태를 같이 보여야 할 때 상태 점을 붙인다.
- 여러 사람을 한 줄에 줄여 보일 때 겹친 묶음을 쓴다.

### 쓰지 않을 때

- 분류나 상태 표시에는 쓰지 않는다. 그것은 `Tag`와 `Badge`다.

## 마크업

```html
<span class="cherrie-avatar cherrie-avatar--lg" role="img" aria-label="김지원">
  김<span class="cherrie-avatar__status cherrie-avatar__status--online" role="img" aria-label="접속 중"></span>
</span>

<div class="cherrie-avatar-stack" role="group" aria-label="참여자 6명">
  <span class="cherrie-avatar" role="img" aria-label="김지원">김</span>
  <span class="cherrie-avatar" role="img" aria-label="이서준">이</span>
  <span class="cherrie-avatar cherrie-avatar--more" role="img" aria-label="외 4명">+4</span>
</div>
```

- 크기: `cherrie-avatar--sm`(24px), 기본(32px), `--lg`(40px), `--xl`(64px). 머리글자 크기는 아바타 크기의 40%로 따라가되 11px 아래로 내려가지 않는다(`--sm`은 11px 600). 글자색 `accent-text`는 바탕 `accent-soft` 위에서 두 테마 모두 4.5:1 이상이다(`scripts/check_contrast.py`가 잰다).
- 상태 점: `cherrie-avatar__status--online`·`--away`·`--busy`. 점이 없으면 중립 색이다.
- **기본은 머리글자다.** 사진은 본인이 직접 올린 경우에만 `img`로 넣는다. 예시·샘플 화면에 남의 얼굴 사진이나 무작위 인물 사진을 넣지 않는다. 사진을 못 불러오면 머리글자로 돌아간다.
- 겹침(`cherrie-avatar-stack`)은 아바타 크기의 25%다(기본 8px, `--xl`이면 16px). 겹친 얼굴은 바깥 2px `surface` 고리와 안쪽 1px `border` 선을 둔다. 밝은 테마 얼굴(`accent-soft`)은 흰 고리와 1.12:1 뿐이라 고리만으로는 얼굴끼리 붙어 보인다. 안에 아이콘(익명·탈퇴)을 두면 아바타 크기의 60%로 줄어든다.

## 소비자가 주는 것

- 머리글자: 한글 이름은 성 한 글자, 영문은 두 글자.
- 이름을 담은 `aria-label`과 `role="img"`. 옆에 이름 글자가 이미 있으면 `aria-hidden="true"`로 가린다.
- 상태 점에는 상태를 말하는 `aria-label`을 단다. 색만으로 상태를 말하지 않는다.
- 사진을 쓸 때는 `alt`를 빈 값으로 두거나 이름을 적는다.

## 해야 할 것

- 한 화면에서 아바타 크기를 목록마다 통일한다.
- 겹친 묶음은 보이는 수를 제한하고 나머지를 `cherrie-avatar--more`로 묶는다.

```html
<div class="cherrie-stack cherrie-stack--8">
  <div class="cherrie-cluster cherrie-cluster--8"><span class="cherrie-avatar" role="img" aria-label="김지원">김</span><span>김지원</span></div>
  <div class="cherrie-cluster cherrie-cluster--8"><span class="cherrie-avatar" role="img" aria-label="이서준">이</span><span>이서준</span></div>
  <div class="cherrie-cluster cherrie-cluster--8"><span class="cherrie-avatar" role="img" aria-label="박하늘">박</span><span>박하늘</span></div>
</div>
```

## 하지 말 것

- 머리글자를 세 글자 이상 넣지 않는다.
- 상태 점을 장식으로 쓰지 않는다.
- 아바타를 눌러 동작하게 하려면 `button`으로 감싼다. `span`에 클릭을 달지 않는다.

```html
<div class="cherrie-cluster cherrie-cluster--8">
  <span class="cherrie-avatar cherrie-avatar--lg" role="img" aria-label="김지원">김지원</span>
</div>
```

## 좁은 폭

- 크기는 폭에 따라 바뀌지 않는다. 390px에서도 목록은 기본(32px), 머리글은 `--sm`(24px)이다. 겹친 묶음은 보이는 수를 셋 이하로 줄이고 나머지를 `--more`로 묶는다.
