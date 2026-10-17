# 패턴

컴포넌트 하나로 풀리지 않고, 제품이 달라도 되풀이되는 문제의 해법이다. 도메인 이름은 넣지 않았다. 마크업은 `components/<이름>/preview.html`, 문구는 `copy.md`를 따른다.

- [LiveList — 열린 목록을 깜빡임 없이 갱신하기](#livelist--열린-목록을-깜빡임-없이-갱신하기)
- [낙관적 갱신과 되돌리기](#낙관적-갱신과-되돌리기)
- [삭제 확인 단계](#삭제-확인-단계)
- [빈·불러오는 중·오류 세 상태 고르기](#빈불러오는-중오류-세-상태-고르기)
- [긴 작업 진행 알리기](#긴-작업-진행-알리기)
- [폼 검증 시점](#폼-검증-시점)

## LiveList — 열린 목록을 깜빡임 없이 갱신하기

화면이 열려 있는 동안 서버의 새 데이터를 주기로 받아도, 바뀐 행만 고쳐서 화면이 깜빡이지 않게 하는 방법이다. 행을 통째로 다시 그리면 사람이 누르려던 행의 포커스·hover·선택이 날아간다. 그래서 데이터를 다시 받을 때마다 「무엇이 바뀌었나」를 견주고 바뀐 조각만 DOM에 반영한다.

### 언제 쓰나

- 사람이 보는 동안 값이 바뀌는 목록이다. 열린 요청, 실행 중인 작업, 대기열 같은 것. 한 번 열면 끝인 상세는 해당 없다.
- 행이 눌리는 줄일 때 특히 필요하다. 눌리는 줄은 포커스를 갖는다.

### 규칙

- 행마다 바뀌지 않는 키(`data-key`)를 단다. 번호나 id 같은 값이다. 표시 순서나 인덱스는 키가 아니다.
- 행은 키로 찾아 마크업 문자열이 이전과 달라진 행만 교체한다. 같은 행은 건드리지 않으므로 포커스와 hover가 그대로 남는다.
- 사라진 행은 지우고, 새 행은 넣고, 마지막에 데이터 순서대로 자리를 맞춘다. 순서만 바뀐 행은 교체 없이 옮기기만 한다.
- 행이 아닌 조각(소제목의 개수, 필터 칩, 「확인 10-15 16:46」 같은 시각)도 안쪽 마크업이 바뀌었을 때만 고친다(`setIfChanged`).
- 비었음은 행이 0개가 될 때 한 번만 `EmptyState`를 넣고, 행이 생기면 치운다.
- 갱신은 그 화면이 열려 있는 동안만 돈다. 다른 화면으로 가면 타이머를 끄고, 탭이 숨겨진 동안(`document.hidden`)에는 받지 않으며, 탭이 다시 보이면 한 번 바로 받는다. 간격은 20초가 예다.
- 받지 못했을 때는 마지막으로 받은 목록을 그대로 두고 머리 옆에 「새로 받지 못했습니다」만 보인다. `Badge`(`ui-badge--warning`)나 `Text`의 `--danger` 한 줄이다. 화면을 오류 상태로 바꾸지 않는다. 앞서 받은 값이 아직 유효하기 때문이다. 처음부터 받지 못했다면 `EmptyState`의 오류 변형(`ui-empty--danger`)에 「다시 시도」 단추를 준다.
- 열려 있는 서랍이나 상세는 그 항목의 데이터가 바뀌었을 때만 다시 그린다.

### 코드

```js
// 안쪽 마크업이 바뀌었을 때만 고친다 — 같으면 포커스와 hover가 그대로다
function setIfChanged(el, html) {
  if (el && el._html !== html) { el.innerHTML = html; el._html = html; }
}

// rows: [[키, 행 마크업], …] 데이터 순서. box의 자식은 data-key를 가진 행이다.
function syncRows(box, rows, emptyHtml) {
  if (!box) return;
  if (!rows.length) { if (!box._empty) { box.innerHTML = emptyHtml; box._empty = true; } return; }
  if (box._empty) { box.innerHTML = ""; box._empty = false; }
  const cur = new Map([...box.children].map((e) => [e.dataset.key, e]));
  const want = new Set(rows.map(([k]) => k));
  for (const [k, e] of cur) if (!want.has(k)) e.remove();
  let prev = null;
  for (const [k, html] of rows) {
    let e = cur.get(k);
    if (!e || e._sig !== html) {
      const t = document.createElement("template");
      t.innerHTML = html.trim();
      const n = t.content.firstElementChild;
      n._sig = html;
      if (e) e.replaceWith(n);
      e = n;
    }
    const at = prev ? prev.nextElementSibling : box.firstElementChild;
    if (e !== at) box.insertBefore(e, at);
    prev = e;
  }
}
```

주기 갱신은 이렇게 건다.

```js
let busy = false, timer = null;
async function refresh() {
  if (busy || document.hidden) return;   // 겹치는 요청과 숨은 탭은 건너뛴다
  busy = true;
  try {
    const data = await fetchList();
    const p = parts(data);               // 첫 그림과 갱신이 같은 함수를 쓴다
    setIfChanged(head, p.head);
    syncRows(box, p.rows, p.empty);
    note.hidden = true;                  // 「새로 받지 못했습니다」를 걷는다
  } catch (e) {
    note.hidden = false;                 // 목록은 그대로 둔다
  } finally { busy = false; }
}
function start() { refresh(); timer = setInterval(refresh, 20000); }
function stop()  { clearInterval(timer); }
document.addEventListener("visibilitychange", () => { if (!document.hidden) refresh(); });
```

- 목록은 조각별 마크업을 만드는 함수 하나(`parts()`)가 돌려준다: 머리·필터·행 배열·비었음.
- 갱신은 받은 값이 이전과 달라졌는지(`JSON.stringify` 비교)를 먼저 보고, 달라졌을 때만 열린 서랍을 다시 그린다.
- 주기는 `setInterval`이 돌리고 화면을 떠날 때 `clearInterval`이다. 같은 요청이 겹치지 않게 진행 중 표시(`busy`)가 있으면 건너뛴다.
- `DataTable`을 쓰면 `Armatura.datatable.setRows`가 같은 일을 한다. 선택이 `data-key`로 남고 포커스가 같은 컨트롤에 남는다.

### 하지 말 것

- 갱신할 때마다 목록 전체를 `innerHTML`로 갈아끼우지 않는다.
- 행의 위치(인덱스)를 키로 쓰지 않는다. 앞 행이 사라지면 뒤 행이 다른 행으로 보인다.
- 갱신 때문에 화면 스크롤이나 열린 서랍을 닫지 않는다.
- 갱신 중이라는 문구나 스피너를 목록 위에 띄우지 않는다. 사람은 값이 바뀐 것만 알면 된다.

## 낙관적 갱신과 되돌리기

서버 답을 기다리지 않고 화면을 먼저 바꾸고, 실패하면 되돌리는 방법이다. 켜고 끄기, 즐겨찾기, 체크, 순서 바꾸기처럼 거의 늘 성공하는 동작에 쓴다.

### 규칙

- 누르는 순간 화면을 바꾼다. 스피너를 띄우지 않는다.
- 요청이 실패하면 값을 이전으로 되돌리고 `Toast`로 이유와 다음 행동을 알린다. 오류 토스트는 닫을 때까지 남는다.
- 되돌릴 수 있는 동작이면 성공 토스트에 「되돌리기」를 단다. 시간은 기본 5초이고 눌러도 같은 요청 경로로 반대 동작을 보낸다.
- 이전 값은 요청을 보내기 전에 지역 변수에 복사해 둔다. 요청이 여럿 겹치면 마지막 요청의 결과만 화면에 반영한다.
- 되돌아가는 일이 생기면 되돌아간 사실이 눈에 보여야 한다. 조용히 원래 값으로 돌아가면 사용자는 자기가 잘못 눌렀다고 생각한다.

```js
async function toggle(el, id) {          // change 이벤트에서 부른다. el.checked 는 이미 바뀐 값이다
  const next = el.checked;               // 사용자가 원한 값
  try {
    await api.setEnabled(id, next);
  } catch (e) {
    el.checked = !next;                  // 이전 값으로 되돌린다
    Armatura.toast.show({ tone: "danger", title: "설정을 바꾸지 못했습니다", text: "연결을 확인한 뒤 다시 시도해 주세요." });
  }
}

function archive(item) {
  removeRow(item.id);                     // 먼저 화면에서 치운다
  Armatura.toast.show({
    tone: "success", title: "보관했습니다", duration: 6000,
    action: { label: "되돌리기", onClick: () => { restoreRow(item); api.unarchive(item.id); } }
  });
  api.archive(item.id).catch(() => {
    restoreRow(item);
    Armatura.toast.show({ tone: "danger", title: "보관하지 못했습니다", text: "목록을 원래대로 되돌렸습니다." });
  });
}
```

### 하지 말 것

- 돈·권한·삭제처럼 실패의 대가가 큰 동작에 쓰지 않는다. 서버가 확정한 뒤 바꾼다.
- 실패했는데 화면을 그대로 두지 않는다.

## 삭제 확인 단계

삭제는 되돌릴 수 있는지에 따라 확인 방식이 둘로 갈린다.

| 되돌릴 수 있나 | 방식 | 이유 |
| --- | --- | --- |
| 된다(휴지통·보관·소프트 삭제) | 확인 없이 지우고 `Toast`에 「되돌리기」 | 묻는 것보다 되돌리는 것이 빠르고 흐름을 끊지 않는다 |
| 안 된다(영구 삭제·계정·데이터 파기) | `Dialog`로 묻고, 대상 이름을 다시 입력하게 한다 | 실수로 눌러도 한 번 더 멈추게 한다 |

### 되돌릴 수 없을 때의 대화상자

- 제목은 「~할까요?」(「프로젝트를 삭제할까요?」), 본문은 무엇이 사라지는지 결과를 쓴다(「파일 12개와 댓글이 모두 사라지고, 되돌릴 수 없습니다.」).
- 대상 이름을 입력 칸에 다시 쓰게 하고, 같을 때만 삭제 단추를 켠다. 비교는 앞뒤 공백을 자르고 글자 그대로 한다.
- 단추는 「취소」(보조, 처음 포커스)와 「프로젝트 삭제」(위험). 확인 단추는 동작 이름을 반복한다. 「확인」「예」를 쓰지 않는다.
- 이름이 없는 대상(여러 건 선택)은 개수를 입력하게 한다(「12」).
- 견본: `TemplateSettings`의 계정 삭제.

### 하지 말 것

- 되돌릴 수 있는 삭제마다 대화상자를 띄우지 않는다. 사용자가 확인에 익숙해져 읽지 않게 된다.
- 삭제 단추를 취소 단추 옆에 같은 무게로 두지 않는다. 처음 포커스는 취소다.

## 빈·불러오는 중·오류 세 상태 고르기

목록이나 패널이 그릴 것이 없을 때는 이유가 셋 중 하나다. 이유에 따라 화면이 다르다.

| 상태 | 언제 | 보이는 것 | 사용자가 할 일 |
| --- | --- | --- | --- |
| 불러오는 중 | 요청을 보냈고 답이 아직 없다 | 자리 모양을 아는 곳은 `Skeleton`, 단추 안은 `ui-spinner` | 기다린다. 진행률을 모르면 숫자를 지어내지 않는다 |
| 빈 | 답이 왔고 항목이 0개다 | `EmptyState`: 무엇이 비었는지 + 첫 동작 단추 | 만들거나 가져온다 |
| 오류 | 답을 받지 못했다 | `EmptyState`(`ui-empty--danger`) 또는 `Alert`: 무엇이·왜·어떻게 + 「다시 시도」 | 다시 시도한다 |

- 세 상태는 겹치지 않는다. 불러오는 중에 「항목이 없습니다」를 먼저 보이지 않는다. 답이 오기 전에는 빈 상태가 아니다.
- 필터·검색 결과가 0개인 것은 빈 상태와 다르다. 「조건에 맞는 항목이 없습니다」와 「조건 지우기」를 준다(`copy.md`).
- 이미 목록을 한 번 받은 뒤의 갱신 실패는 오류 상태가 아니다. 목록을 두고 알림만 더한다(LiveList).
- 오류 상태는 오류 종류별 문장(`copy.md`)을 쓰고, 권한 없음은 「다시 시도」를 주지 않는다.
- 상태 전환은 화면이 한 번에 바뀐다. 목록이 먼저 비었다가 채워지는 깜빡임이 없도록 상태를 한 변수(`"loading" | "empty" | "error" | "ready"`)로 둔다.
- 견본: `TemplateListDetail`(불러오는 중), `TemplateEmpty`(빈), `TemplateError`(오류).

## 긴 작업 진행 알리기

몇 초 넘게 걸리는 작업은 사용자가 지금 무슨 일이 일어나는지 알 수 있어야 한다. 기준은 시간이다.

| 걸리는 시간 | 알리는 법 |
| --- | --- |
| 1초 안팎 | 누른 단추가 `aria-busy`(스피너 + 「저장 중」). 다른 표시를 더하지 않는다 |
| 몇 초~수십 초 | 진행률을 알면 `Progress`(확정), 모르면 불확정 막대. 위에 한 줄 설명(「보고서.pdf 올리는 중」) |
| 그보다 길다 | 작업을 뒤에서 돌리고 화면을 풀어 준다. 끝나면 `Toast`(성공·실패). 오래 걸림을 미리 말한다 |

- 진행률은 센 값만 쓴다(올린 바이트÷전체). 알 수 없으면 숫자를 지어내지 않고 불확정 막대를 쓴다.
- 진행 중인 작업은 취소할 수 있게 한다. 취소 단추 글자는 「취소」이고, 취소된 뒤에는 남은 부분이 정리되었음을 알린다.
- 끝났을 때 사용자가 다른 화면에 있을 수 있으니 결과는 `Toast`로 알린다. 성공은 5초 뒤 닫히고, 실패는 이유와 「다시 시도」를 담아 남는다.
- 진행 정보는 `aria-valuenow`와 함께 갱신하고, 화면 낭독기에는 10% 단위나 상태가 바뀔 때만 읽히게 한다(`role="status"` 영역을 따로 두고 바뀔 때만 쓴다).
- 진행 중 이탈은 막지 않는다. 막아야 할 만큼 중요한 작업이면 시작 전에 말한다.

```js
const t = Armatura.toast.show({ tone: "info", title: "내보내는 중입니다", text: "끝나면 알려 드립니다.", duration: 0 });
const result = await exportAll(onProgress);
t.close();
Armatura.toast.show({ tone: "success", title: "내보냈습니다", action: { label: "열기", onClick: () => open(result) } });
```

## 폼 검증 시점

검증은 사용자가 입력을 끝냈다고 알린 뒤에 시작한다.

| 시점 | 할 일 |
| --- | --- |
| 입력 중(처음) | 검사하지 않는다. 쓰는 도중에 「형식이 맞지 않습니다」를 보이지 않는다 |
| 제출 | 모든 칸을 검사한다. 틀린 칸마다 `aria-invalid="true"`와 칸 아래 오류 문장, 위쪽 오류 요약(`FormLayout`), 첫 틀린 칸으로 포커스 |
| 제출 뒤 고치는 중 | 오류가 난 칸만 입력할 때마다 다시 검사해, 고쳐지는 즉시 그 칸의 오류와 요약 줄을 걷는다 |
| 칸을 떠날 때 | 서버만 아는 값(중복 이메일 등)은 떠날 때 한 번 확인해도 된다. 형식 검사는 제출 전까지 기다린다 |

- 오류는 요약과 칸 아래 두 곳에 같은 문장으로 둔다. 문장은 무엇이 잘못됐고 어떻게 고치는지다(`copy.md`).
- 오류 표시는 색만이 아니다. 테두리 `danger` + 아이콘 + 문장이다.
- 제출 단추는 막지 않는다. 틀렸을 때 비활성 단추는 이유를 말해 주지 않는다. 눌러서 오류를 보게 한다.
- 서버가 돌려준 오류는 칸에 붙인다. 칸을 특정할 수 없는 오류는 폼 위 `Alert`다.
- 견본: `TemplateForm`.
