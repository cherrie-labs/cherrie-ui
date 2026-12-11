// 소비자 시험: @cherrie-labs/ui/react 를 쓰는 대표 코드. check-consumer.mjs 가 React 18·19 타입으로 각각 검사한다.
// 「쓰지 않은 오류 기대 지시문」(TS2578)이 나면 그 자리 타입이 any 로 샌 것이다(반례 확인).
import * as React from "react";
import { Dialog, Drawer, Menu, Combobox, CherrieRoot, createComponent, icon, addIcons } from "@cherrie-labs/ui/react";
import { dialog } from "@cherrie-labs/ui/headless";

const Headless = createComponent(dialog, { displayName: "MyDialog" });
addIcons({ star: { regular: "<path d='M0 0'/>" } });

export function App(): React.ReactElement {
  const [open, setOpen] = React.useState(false);
  const overlay = React.useRef<HTMLDialogElement>(null);
  return (
    <CherrieRoot idPrefix="app">
      <Dialog sheet open={open} onOpenChange={(v: boolean) => setOpen(v)}>
        <Dialog.Trigger className="cherrie-btn">열기</Dialog.Trigger>
        <Dialog.Overlay ref={overlay} aria-labelledby="t" onClick={(e) => e.currentTarget.close()}>
          <Dialog.Content size="lg">
            <Dialog.Header>
              <Dialog.Title id="t">제목</Dialog.Title>
              <Dialog.Tools as="section"><Dialog.CloseIcon /></Dialog.Tools>
            </Dialog.Header>
            <Dialog.Body>본문 {icon("star", "bold")}</Dialog.Body>
            <Dialog.Footer><Dialog.Close data-autofocus>닫기</Dialog.Close></Dialog.Footer>
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog>
      <Drawer><Drawer.Overlay aria-label="서랍"><Drawer.Content side="left" /></Drawer.Overlay></Drawer>
      <Menu ids={{ content: "m" }}>
        <Menu.Anchor>
          <Menu.Trigger>메뉴</Menu.Trigger>
          <Menu.Content align="end"><Menu.Item tone="danger">삭제</Menu.Item></Menu.Content>
        </Menu.Anchor>
      </Menu>
      <Combobox value="kr" debounce={200} onValueChange={(v: string) => v}>
        <Combobox.Field><Combobox.InputGroup><Combobox.Input /></Combobox.InputGroup></Combobox.Field>
      </Combobox>
      <Headless><Headless.Part part="root" /></Headless>
      {/* @ts-expect-error Dialog.Content 의 size 는 "lg" | "full" 이다 */}
      <Dialog.Content size="xl" />
      {/* @ts-expect-error onOpenChange 는 boolean 을 넘긴다 */}
      <Dialog onOpenChange={(v: string) => v} />
      {/* @ts-expect-error Drawer.Content 의 side 는 "left" | "bottom" 이다 */}
      <Drawer.Content side="top" />
    </CherrieRoot>
  );
}

// @ts-expect-error icon 의 굵기는 정해진 이름뿐이다
icon("star", "heavy");
