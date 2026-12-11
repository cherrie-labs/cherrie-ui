// 소비자 시험: 정밀 타입. 사건 prop 의 detail 추론, 명령형 API 의 서명, 닫힌 prop, 옵션의 값 목록, 부위 목록.
// 부품마다의 음성 사례는 consumer-neg.mjs 가 만든다(neg.tsx). 여기는 손으로 고른 대표 사례와 양성 사례다.
import * as React from "react";
import { Button, DataTable, Dialog, Tabs, Combobox, createComponent } from "cherrie/react";
import type { ApiOf } from "cherrie/react";
import { dialog, datatable, createMachine, bundle } from "cherrie/headless";
import type { ComponentSpec, DatatableApi, DatatableEvents, SpecApi, SpecEvents } from "cherrie/headless";

// 사건: 줄 안 함수의 detail 이 명세의 사건 표에서 추론된다
export function Events(): React.ReactElement {
  return (
    <>
      <DataTable onView={(d) => d.page satisfies number} onSort={(d, e) => [d.key satisfies string, d.dir satisfies "asc" | "desc" | "none", e.detail.id satisfies number]} />
      <Combobox onSelect={(d) => [d.value satisfies string, d.created satisfies boolean]} onQuery={(d) => d.q satisfies string} />
      <Dialog onOpen={() => undefined} onClose={() => undefined} />
      <Dialog.Headless onOpen={() => undefined} defaultOpen><Dialog.Headless.Root aria-label="대화상자" onClose={(e) => e.currentTarget.returnValue} /></Dialog.Headless>
      {/* @ts-expect-error 오타 사건(onOpenChange) */}
      <Dialog onOpenChagne={() => undefined} />
      {/* @ts-expect-error 오타 prop(defaultOpen) */}
      <Dialog.Headless defualtOpen />
      {/* @ts-expect-error 틀린 detail: view 의 page 는 숫자다 */}
      <DataTable onView={(d: { page: string }) => d.page} />
      {/* @ts-expect-error view 의 detail 에 sort 는 없다 */}
      <DataTable onView={(d) => d.sort} />
      {/* @ts-expect-error variant 는 "line" | "segmented" 다 */}
      <Tabs variant="pill" />
      {/* @ts-expect-error 헤드리스 공급자의 variant 도 같다 */}
      <Dialog.Headless variant="sheet" />
      {/* @ts-expect-error 대화상자 뿌리(dialog)에 href 는 없다 */}
      <Dialog.Headless.Root href="/x" />
      {/* @ts-expect-error 없는 부위 */}
      <Dialog.Headless.Opner />
    </>
  );
}

// 명령형 API: 메서드마다 정확한 서명
export function Api(): React.ReactElement {
  const table = React.useRef<ApiOf<typeof DataTable> | null>(null);
  const api = DataTable.useApi();
  React.useEffect(() => {
    const t = table.current;
    if (!t) return;
    t.setRows([{ key: "a", cells: { name: "가" } }], { total: 1, page: 1 });
    t.setLoading(true);
    const keys: string[] = t.getSelection();
    const latest: boolean = t.isLatest(3);
    // @ts-expect-error setLoading 은 참·거짓을 받는다
    t.setLoading("yes");
    // @ts-expect-error setRows 의 행에는 key 가 있어야 한다
    t.setRows([{ cells: {} }]);
    // @ts-expect-error 없는 메서드
    t.setRow();
    // @ts-expect-error getSelection 은 string[] 을 돌려준다
    const wrong: number = t.getSelection();
    void [keys, latest, wrong, api];
  }, [api]);
  return <DataTable apiRef={table} />;
}

// 명세: 부위 목록이 닫혀 있고, 타입 인자를 꺼내 쓸 수 있다
const root = dialog.parts.root;
// @ts-expect-error 없는 부위
const nope = dialog.parts.nope;
const tableApi: SpecApi<typeof datatable> = datatable.create({ name: "datatable", options: {}, ids: {}, items: {} }).api satisfies DatatableApi;
type ViewDetail = SpecEvents<typeof datatable>["view"];
const view: ViewDetail["page"] = 1 satisfies DatatableEvents["view"]["page"];
// 코어 명세는 가장 넓은 명세 자리에 그대로 들어간다(바닐라 start 의 specs, 직접 만든 목록)
const list: ComponentSpec[] = [dialog, datatable];

// 직접 만든 명세(타입을 적지 않은 것)는 전처럼 느슨하다: 어떤 prop·메서드든 받고, 부위는 이름을 주는 Part 로 그린다
const mine: ComponentSpec = {
  name: "mine",
  parts: { root: { tag: "div" } },
  create: () => createMachine<{ on: boolean }>({ initial: { on: false }, transition: (s) => s, props: () => bundle({}) })
};
const Mine = createComponent(mine);
export function Loose(): React.ReactElement {
  const api = Mine.useApi();
  api?.anything?.(1, "a");
  return <Mine anyProp={1} onAnything={(detail: unknown) => detail}><Mine.Part part="root" data-x="1" anything="2" /></Mine>;
}

// 코어 없는 부품: 기본 태그의 속성, as 로 고른 태그의 속성
export function Static(): React.ReactElement {
  const button = React.useRef<HTMLButtonElement>(null);
  return (
    <>
      <Button ref={button} variant="primary" type="submit">저장</Button>
      <Button as="a" href="/next">다음</Button>
      {/* @ts-expect-error 단추에 href 는 없다(as="a" 일 때만) */}
      <Button href="/next">다음</Button>
    </>
  );
}

export { root, nope, tableApi, view, list };
