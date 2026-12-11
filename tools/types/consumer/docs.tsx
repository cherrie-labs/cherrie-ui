// 소비자 시험: 문서(README · USING.md · docs/headless.md)에 적힌 import 예와 대표 사용을 그대로 옮긴 것.
// check-consumer.mjs 가 npm pack 결과를 깐 자리에서 TS 판 · 모듈 해석 · React 18·19 타입마다 검사한다.
// 「쓰지 않은 오류 기대 지시문」(TS2578)이 나면 그 자리 타입이 any 로 샌 것이다(반례 확인).
import * as React from "react";
import "@cherrie-labs/ui/css";
import { Button, Dialog } from "@cherrie-labs/ui/react";
import { Select, Tabs, DataTable, CherrieRoot, createComponent, icon, addIcons, type ApiOf, type ProviderProps } from "@cherrie-labs/ui/react";
import { dialog, specs, start } from "@cherrie-labs/ui/headless";
import type { Connection, ComponentSpec } from "@cherrie-labs/ui/headless";

// docs/headless.md 「React」: 공급자와 부위 컴포넌트
export function DeleteProject(): React.ReactElement {
  return (
    <Dialog alert>
      <Dialog.Trigger className="cherrie-btn cherrie-btn--danger">프로젝트 삭제</Dialog.Trigger>
      <Dialog.Overlay>
        <Dialog.Content>
          <Dialog.Header>
            <Dialog.Title>프로젝트를 삭제할까요?</Dialog.Title>
            <Dialog.CloseIcon />
          </Dialog.Header>
          <Dialog.Body>삭제하면 되돌릴 수 없습니다.</Dialog.Body>
          <Dialog.Footer>
            <Dialog.Cancel className="cherrie-btn cherrie-btn--secondary">취소</Dialog.Cancel>
            <Dialog.Close className="cherrie-btn cherrie-btn--danger">프로젝트 삭제</Dialog.Close>
          </Dialog.Footer>
        </Dialog.Content>
      </Dialog.Overlay>
    </Dialog>
  );
}

// 「제어 값」과 「사건과 명령형 API」: open · onOpenChange, apiRef · ApiOf
export function Controlled(): React.ReactElement {
  const [open, setOpen] = React.useState(false);
  const api = React.useRef<ApiOf<typeof Dialog> | null>(null);
  return (
    <>
      <Dialog open={open} onOpenChange={setOpen} apiRef={api}>…</Dialog>
      <button onClick={() => api.current?.open()}>열기</button>
      <Button variant="primary" size="sm" onClick={() => api.current?.close()}><Button.Label>닫기</Button.Label></Button>
      {/* @ts-expect-error Button 의 variant 는 정해진 이름뿐이다 */}
      <Button variant="huge" />
      {/* @ts-expect-error Dialog 의 명령형 API 에 없는 이름이다 */}
      <button onClick={() => api.current?.explode()}>없는 명령</button>
    </>
  );
}

// Tabs 의 제어 값, Select
export function Fields(): React.ReactElement {
  const [tab, setTab] = React.useState("a");
  const select = React.useRef<ApiOf<typeof Select> | null>(null);
  return (
    <CherrieRoot idPrefix="docs">
      <Tabs value={tab} onValueChange={setTab}>
        <Tabs.Root variant="segmented">
          <Tabs.List aria-label="보기"><Tabs.Tab id="a">표</Tabs.Tab><Tabs.Tab id="b">차트</Tabs.Tab></Tabs.List>
          <Tabs.Panel>표</Tabs.Panel>
        </Tabs.Root>
      </Tabs>
      <Select required ariaLabel="나라" apiRef={select} onChange={(detail: { value: string }) => detail.value}>
        <Select.Root>
          <Select.Label>나라</Select.Label>
          <Select.Source defaultValue="kr"><Select.Option value="kr">한국</Select.Option></Select.Source>
        </Select.Root>
      </Select>
      {/* @ts-expect-error onValueChange 는 string 을 넘긴다 */}
      <Tabs onValueChange={(v: number) => v} />
      {/* @ts-expect-error Tabs.Root 의 variant 는 "segmented" 뿐이다 */}
      <Tabs.Root variant="pill" />
    </CherrieRoot>
  );
}

// DataTable 서버 모드: 정렬 · 쪽 · 검색을 부모가 쥐고, 사건(onView)과 명령형 API 로 서버 응답을 잇는다
export function Orders(): React.ReactElement {
  const [page, setPage] = React.useState(1);
  const [sort, setSort] = React.useState<string | null>(null);
  const [selected, setSelected] = React.useState<readonly string[]>([]);
  const table = React.useRef<ApiOf<typeof DataTable> | null>(null);
  const props: ProviderProps<ApiOf<typeof DataTable>> = { apiRef: table };
  return (
    <DataTable {...props} mode="server" total={120} page={page} onPageChange={setPage} sort={sort} onSortChange={setSort}
      selected={selected} onSelectedChange={setSelected} defaultPageSize={20}
      onView={(detail: { page: number; sort: string | null }) => { table.current?.setLoading(true); return void detail; }}>
      <DataTable.Root variant="scroll">
        <DataTable.Toolbar><DataTable.SearchBox><DataTable.Search aria-label="검색" /></DataTable.SearchBox></DataTable.Toolbar>
        <DataTable.Wrap><DataTable.Table><DataTable.Body /></DataTable.Table></DataTable.Wrap>
      </DataTable.Root>
      {/* @ts-expect-error onPageChange 는 number 를 넘긴다 */}
      <DataTable onPageChange={(p: string) => p} />
      {/* @ts-expect-error total 은 number 다 */}
      <DataTable total="120" />
    </DataTable>
  );
}

// docs/headless.md 「디자인 없이 쓰기」: 명세로 헤드리스 부품을 만든다. 부위 컴포넌트 이름은 명세의 부위 이름에서 온다
const Sheet = createComponent(dialog);
export function Bare(): React.ReactElement {
  return (
    <Sheet defaultOpen>
      <Sheet.Opener>열기</Sheet.Opener>
      <Sheet.Root><Sheet.Panel><Sheet.Title>제목</Sheet.Title><Sheet.Close>닫기</Sheet.Close></Sheet.Panel></Sheet.Root>
      <Dialog.Headless.Part part="body" />
      {/* @ts-expect-error dialog 명세에 없는 부위다 */}
      <Sheet.Opner />
      {/* @ts-expect-error Dialog 의 헤드리스 부품에 없는 부위다 */}
      <Dialog.Headless.Thumb />
    </Sheet>
  );
}
// 부위 이름을 적지 않은 명세(직접 만든 것)는 대문자로 시작하는 이름을 부위 컴포넌트로 받는다
declare const mine: ComponentSpec;
const Mine = createComponent(mine, { displayName: "Mine" });
export const MineRoot = Mine["Root"];

// 아이콘
addIcons({ rocket: { regular: "<path d='M0 0'/>", bold: "<path d='M1 1'/>" } });
export const art: React.ReactElement | null = icon("rocket", "bold");

// docs/headless.md 「프레임워크 없이」: start 에 명세 목록을 준다
const cherrie: Connection = start(specs);
cherrie.get("dlg")?.open?.();
cherrie.sync("dlg");
cherrie.stop();
// @ts-expect-error start 의 첫 인자는 명세 목록이다
start(dialog);
// @ts-expect-error get 은 id 나 요소를 받는다
cherrie.get(1);
