진행 막대. 올리기·처리처럼 끝이 있는 일이 얼마나 왔는지 보이고, 값을 모르면 흐르는 띠로 바뀐다.

## 언제 쓰나

- 파일 올리기, 가져오기, 여러 단계로 된 가입처럼 끝이 있는 일의 진행을 보일 때 쓴다.
- 값을 모르면 숫자를 지어내지 말고 불확정 변형(`cherrie-progress--indeterminate`)을 쓴다.

### 쓰지 않을 때

- 자리 모양을 아는 곳의 불러오기는 `Skeleton`, 단추 안은 `cherrie-spinner`가 맡는다.

## 마크업

```html
<div class="cherrie-progress-field">
  <div class="cherrie-progress-field__head">
    <span class="cherrie-progress-field__label" id="p-l">보고서.pdf 올리는 중</span>
    <span class="cherrie-progress-field__value">60%</span>
  </div>
  <div class="cherrie-progress" role="progressbar" aria-labelledby="p-l"
       aria-valuemin="0" aria-valuemax="100" aria-valuenow="60" style="--_v:.6">
    <div class="cherrie-progress__bar"></div>
  </div>
</div>

<ol class="cherrie-progress-steps" aria-label="가입 단계">
  <li class="cherrie-progress-steps__step" data-state="done">…</li>
  <li class="cherrie-progress-steps__step" data-state="current" aria-current="step">…</li>
</ol>
```

- 크기: 기본 8px, `cherrie-progress--sm` 4px. 상태가 둘 이상으로 갈리면(완료·진행·막힘) `StatusBar`를 쓴다. 상태: `--cherrie-success` · `--cherrie-warning` · `--cherrie-danger`.
- 채움 값은 `--_v`(0~1)다. 소비자가 `aria-valuenow`와 함께 바꾼다.
- 단계 막대는 칸마다 `data-state="done"`(꽉 참)·`"current"`(반)·없음(빔)이다.
- 진행 막대 옆 값(`cherrie-progress-field__value`)은 본문 글꼴에 `tabular-nums`다. 「329,400원」처럼 단위(한글)가 붙어도 자간이 벌어지지 않는다.
- 기준 눈금: 막대 위 한 지점(예산에서 「오늘까지 써도 되는 만큼」)을 세로 선으로 표시한다. 막대와 눈금을 `cherrie-progress-track`으로 함께 감싸고, 눈금(`cherrie-progress__mark`)에 `--_at`(0~100)을 준다. 라벨(`cherrie-progress__mark-label`)은 눈금 위에 `caption`·`text-2`로 놓인다.

```html
<div class="cherrie-progress-track">
  <div class="cherrie-progress cherrie-progress--warning" role="progressbar" aria-label="이번 달 식비" aria-valuenow="72" aria-valuemin="0" aria-valuemax="100" style="--_v:.72">
    <div class="cherrie-progress__bar"></div>
  </div>
  <span class="cherrie-progress__mark" style="--_at:60"><span class="cherrie-progress__mark-label">오늘</span></span>
</div>
```

  눈금은 막대보다 위아래로 2px 길고 `text` 색이다. 막대가 눈금을 넘어 주황이면 「오늘 기준보다 많이 썼다」는 이유가 눈에 보인다. 눈금은 장식이라 낭독기에 읽히지 않으므로, 같은 뜻을 `cherrie-progress-field__value` 글자로도 쓴다.
- 트랙(빈 부분)은 `control-track`이다. 어두운 테마에서도 바탕과 구분된다(2026-12-06).

## 움직임

- 값이 바뀌면 `transform: scaleX`가 `duration-slow`·`ease-smooth-out`으로 따라간다. `width`를 움직이지 않는다.
- 불확정 띠는 `ease-linear`로 되풀이해 흐른다.
- 단계 막대도 같은 길이·곡선으로 칸이 찬다.

## 소비자가 주는 것

- `--_v`와 `aria-valuenow`, 이름(`aria-labelledby` 또는 `aria-label`).
- 이름·퍼센트 글자. 퍼센트는 `numeric` 꼴로 센 값을 쓴다.
- 상태 변형. 실패는 `--cherrie-danger`와 함께 글자로도 말한다.

## 해야 할 것

- 막대에 `role="progressbar"`와 이름을 단다.
- 퍼센트는 데이터에서 센 값을 쓴다.
- 끝났으면 `--cherrie-success`로 바꾸고 글자도 「올렸습니다」처럼 바꾼다.

```html
<div class="cherrie-progress-field" style="inline-size: min(100%, 240px)">
  <div class="cherrie-progress-field__head">
    <span class="cherrie-progress-field__label">보고서.pdf 올리는 중</span>
    <span class="cherrie-progress-field__value">60%</span>
  </div>
  <div class="cherrie-progress" role="progressbar" aria-label="보고서.pdf 올리는 중" aria-valuemin="0" aria-valuemax="100" aria-valuenow="60" style="--_v:.6">
    <div class="cherrie-progress__bar"></div>
  </div>
</div>
```

## 하지 말 것

- 색만으로 실패를 알리지 않는다.
- 값을 모르는데 가짜 퍼센트를 보이지 않는다.
- 채움을 `width`로 움직이지 않는다.

```html
<div class="cherrie-progress-field" style="inline-size: min(100%, 240px)">
  <div class="cherrie-progress-field__head">
    <span class="cherrie-progress-field__label">보고서.pdf</span>
    <span class="cherrie-progress-field__value">60%</span>
  </div>
  <div class="cherrie-progress cherrie-progress--danger" role="progressbar" aria-label="보고서.pdf" aria-valuemin="0" aria-valuemax="100" aria-valuenow="60" style="--_v:.6">
    <div class="cherrie-progress__bar"></div>
  </div>
</div>
```

## 좁은 폭

- 막대는 폭을 다 쓰고 높이는 그대로다. 눈금 라벨은 자기 폭의 `--_at`%만큼 왼쪽으로 당겨진다. 그래서 눈금이 0이면 라벨이 막대 왼쪽 끝에, 100이면 오른쪽 끝에 맞고, 390px에서도 막대 밖으로 넘치지 않는다. 라벨이 눈금 정가운데에 오는 것은 `--_at`이 50일 때뿐이다.
