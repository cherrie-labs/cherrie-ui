// 소비자 시험: 정밀 타입. 사건 prop 의 detail 추론, 명령형 API 의 서명, 닫힌 prop, 옵션의 값 목록, 부위 목록.
// 부품마다의 음성 사례는 consumer-neg.mjs 가 만든다(neg.tsx). 여기는 손으로 고른 대표 사례와 양성 사례다.
import * as React from "react";
import { Button, DataTable, Dialog, Tabs, Combobox, Upload, createComponent } from "@cherrie-labs/ui/react";
import type { ApiOf } from "@cherrie-labs/ui/react";
import { dialog, datatable, createMachine, bundle } from "@cherrie-labs/ui/headless";
import type { AnySpec, ComponentSpec, DatatableApi, DatatableEvents, SpecApi, SpecEvents } from "@cherrie-labs/ui/headless";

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

// as 다형성: as 를 주면 그 태그(또는 컴포넌트)의 속성과 ref 를 받는다. 헤드리스 부위도, 스타일 부위도, 코어 없는 부품도 같다
function Link(props: { to: string; children?: React.ReactNode }): React.ReactElement { return <a href={props.to}>{props.children}</a>; }
export function Polymorphic(): React.ReactElement {
  const anchor = React.useRef<HTMLAnchorElement>(null);
  const button = React.useRef<HTMLButtonElement>(null);
  const div = React.useRef<HTMLDivElement>(null);
  return (
    <>
      <Dialog.Headless.Opener ref={button} type="button" />
      <Dialog.Headless.Opener as="a" href="/x" ref={anchor} />
      <Dialog.Headless.Opener as={Link} to="/x" />
      <Dialog.Trigger as="a" href="/x" ref={anchor} />
      <Dialog.Trigger as={Link} to="/x" />
      <Button as="a" href="/" ref={anchor} />
      <Button as={Link} to="/x" variant="primary" />
      {/* @ts-expect-error 기본 태그(button)에 href 는 없다 */}
      <Dialog.Headless.Opener href="/x" />
      {/* @ts-expect-error as="a" 여도 없는 prop 은 오류다 */}
      <Dialog.Headless.Opener as="a" noSuchProp={1} />
      {/* @ts-expect-error as 로 고른 컴포넌트의 필수 prop(to)이 빠졌다 */}
      <Dialog.Headless.Opener as={Link} />
      {/* @ts-expect-error 단추의 ref 에 div 의 ref 는 못 준다 */}
      <Button ref={div} />
      {/* @ts-expect-error as="a" 여도 변형 값은 닫혀 있다 */}
      <Button as="a" href="/x" variant="nope" />
    </>
  );
}
// ComponentProps 는 as 를 요구하지 않는다(감싼 컴포넌트를 만들 때 쓴다)
export function Wrapped(props: React.ComponentProps<typeof Button>): React.ReactElement {
  const plain: React.ComponentProps<typeof Button> = { variant: "primary", type: "submit" };
  return <Button {...props} {...plain} />;
}

// 선택 prop 을 그대로 넘긴다(exactOptionalPropertyTypes 를 켠 앱): 없으면 undefined 가 간다
interface PassProps { onOpen?: () => void; open?: boolean; variant?: "dialog" | "drawer"; onSort?: (d: DatatableEvents["sort"]) => void; ids?: Record<string, string>; size?: "xs" | "sm" | "lg" }
export function Pass(p: PassProps): React.ReactElement {
  return (
    <>
      <Dialog onOpen={p.onOpen} open={p.open} defaultOpen={p.open} variant={p.variant} ids={p.ids} />
      <Dialog.Headless onOpen={p.onOpen} open={p.open} variant={p.variant} ids={p.ids} />
      <DataTable onSort={p.onSort} />
      <Button size={p.size} />
    </>
  );
}

// 배열: 받는 쪽은 읽기 전용 배열도 받고, 알리는 값은 setState 에 바로 넣는다
export function Arrays(): React.ReactElement {
  const [sel, setSel] = React.useState<string[]>([]);
  const fixed: readonly string[] = ["a"];
  const rows: ReadonlyArray<{ key: string }> = [{ key: "a" }];
  const table = React.useRef<ApiOf<typeof DataTable> | null>(null);
  React.useEffect(() => { table.current?.setRows(rows); table.current?.setHidden(fixed); setSel(table.current?.getSelection() ?? []); }, [rows, fixed]);
  return (
    <>
      <DataTable apiRef={table} selected={sel} onSelectedChange={setSel} onSelect={(d) => setSel(d.keys)} />
      <DataTable selected={fixed} defaultSelected={fixed} />
    </>
  );
}

// Upload: 사건의 파일은 사용자가 고른 File 이다(FormData 에 바로 넣는다)
export const upload = (
  <Upload onFiles={(d) => { const fd = new FormData(); d.files.forEach((f) => fd.append("file", f)); d.rejected.forEach((r) => fd.append("rejected", r.file)); }} onRemove={(d) => { const f: File | null = d.file; void f; }} />
);

// 직접 쓴 명세: API·사건 표를 interface 로 적어도 된다(CONTRACT.md 가 권하는 꼴)
interface MyApi { open(): void; close(): void }
interface MyEvents { open: { at: number } }
declare const typed: ComponentSpec<MyApi, MyEvents>;
const Typed = createComponent(typed);
export function Interfaces(): React.ReactElement {
  const api = Typed.useApi();
  api?.open();
  // @ts-expect-error 없는 메서드
  api?.toggle();
  return <Typed onOpen={(d) => d.at satisfies number} />;
}
// 옛 꼴(첫 타입 인자에 부위 이름)은 적은 자리에서 오류가 난다: 부위는 셋째 타입 인자(부위 표)다
// @ts-expect-error Type 'string' does not satisfy the constraint 'ApiObjectNotPartNames'
declare const old: ComponentSpec<"root" | "panel">;
// 타입을 적은 명세도 적지 않은 명세도 한 목록에 든다
const any: AnySpec[] = [dialog, datatable, typed, mine];

export { root, nope, tableApi, view, list, old, any };
