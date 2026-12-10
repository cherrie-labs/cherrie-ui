독립된 상태 점. 상태 색 다섯 가지와 브랜드 점 하나, 크기 셋, 진행 중을 알리는 맥박 변형이 있다.

## 언제 쓰나

- 목록 행이나 이름 옆의 작은 상태 표시: 온라인, 연결 끊김, 점검 중.
- 살아 있음(실시간 연결, 녹화 중)처럼 지금 진행 중인 것에만 맥박(`--live`)을 쓴다.

### 쓰지 않을 때

- 칩 모양이 필요하면 점 대신 `Badge`다. 점은 글자 없이 홀로 쓰기엔 작다.

## 마크업

```html
<span class="cherrie-status">
  <span class="cherrie-status-dot cherrie-status-dot--success" aria-hidden="true"></span>정상 운영 중
</span>

<span class="cherrie-status-dot cherrie-status-dot--success cherrie-status-dot--live" role="img" aria-label="온라인"></span>
```

- 상태: `cherrie-status-dot--success|warning|danger|info|neutral`. 뜻은 README의 상태 색 표를 따른다.
- 브랜드 점: `cherrie-status-dot--key`(체리). 상태가 아니라 「새 소식·안 읽음」 표시다. 키 컬러가 나오는 몇 안 되는 자리이므로 한 화면에 몇 개만 둔다.
- 크기: `--sm` 6px · 기본 8px · `--lg` 10px.
- 속 빈 점 `--hollow`는 색 말고 모양으로 구분해야 할 상태(예: 이번 범위 밖)에 쓴다.
- `cherrie-status`는 점과 글자를 한 줄로 묶는다. `cherrie-status--sm`은 작은 글자용이다.

## 움직임

- `--live`: 점이 투명도 1↔0.5로 맥박 치고, 바깥으로 링이 퍼진다. 둘 다 1000ms `ease-linear`로 되풀이한다(transitions.dev의 맥박).
- 움직임 줄이기 설정에서는 멈추고 점만 남는다.

## 소비자가 주는 것

- 점 옆 글자. 글자를 못 두면 점에 `role="img"`와 `aria-label`을 단다.
- 낱말을 상태에 놓는 대응표(진행 중 → `info`, 완료 → `success`).

## 해야 할 것

- **색만으로 말하지 않는다.** 점은 장식이고 뜻은 늘 옆 글자가 말한다. 글자를 함께 두는 곳에서는 점에 `aria-hidden="true"`를 단다.
- 맥박은 화면에 몇 개만 둔다.

```html
<span class="cherrie-status">
  <span class="cherrie-status-dot cherrie-status-dot--success" aria-hidden="true"></span>정상 운영 중
</span>
```

## 하지 말 것

- 상태가 아닌 분류(부서·종류)에 점 색을 쓰지 않는다. 상태로 읽힌다.
- 끝난 것·꺼진 것에 맥박을 두지 않는다.
- 새 색을 만들지 않는다. 더 나눠야 하면 `--hollow` 같은 모양을 더한다.

```html
<div class="cherrie-stack cherrie-stack--8">
  <span class="cherrie-status"><span class="cherrie-status-dot cherrie-status-dot--success" aria-hidden="true"></span>디자인팀</span>
  <span class="cherrie-status"><span class="cherrie-status-dot cherrie-status-dot--danger" aria-hidden="true"></span>개발팀</span>
</div>
```

