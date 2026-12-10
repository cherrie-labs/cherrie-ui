// .d.ts 확인: 스타일 입힌 부품(src/react/index.d.ts)과 헤드리스 연결 층(src/headless/react/index.d.ts)의 타입으로 짠 코드가 tsc 를 지나는가.
//   node_modules/.bin/tsc -p tools/react/tsconfig.json   (test-react.mjs 가 부른다)
import * as React from 'react';
import { Dialog, Menu, Combobox, Drawer, CherrieRoot, List, TreeList } from '../../src/react/index.js';
import { createComponent } from '../../src/headless/react/index.js';
import { dialog } from '../../src/headless/core/index.js';

// 코어 명세는 JSDoc 으로 ComponentSpec 타입을 단다. 바로 넘긴다
const H = createComponent(dialog);

export function App() {
  const api = React.useRef<Record<string, (...a: any[]) => any> | null>(null);
  const [open, setOpen] = React.useState(false);
  const dlg = React.useRef<HTMLDialogElement>(null);
  return (
    <CherrieRoot idPrefix="app">
      <Dialog open={open} onOpenChange={(v: boolean) => setOpen(v)} apiRef={api}>
        <Dialog.Trigger className="cherrie-btn">열기</Dialog.Trigger>
        <Dialog.Overlay ref={dlg} aria-labelledby="t" sheet onClick={e => e.currentTarget.close()}>
          <Dialog.Content size="lg">
            <Dialog.Header><Dialog.Title id="t">제목</Dialog.Title><Dialog.Tools as="section"><Dialog.CloseIcon /></Dialog.Tools></Dialog.Header>
            <Dialog.Body>본문</Dialog.Body>
            <Dialog.Footer><Dialog.Close data-autofocus>취소</Dialog.Close></Dialog.Footer>
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog>
      <Drawer><Drawer.Overlay aria-label="서랍"><Drawer.Content side="left" /></Drawer.Overlay></Drawer>
      <Menu ids={{ content: 'm' }} onSelect={(d: any) => d}>
        <Menu.Anchor><Menu.Trigger>메뉴</Menu.Trigger><Menu.Content align="end"><Menu.Item tone="danger" role="menuitem">삭제</Menu.Item></Menu.Content></Menu.Anchor>
      </Menu>
      <Combobox value={null} onValueChange={(v: string) => v} />
      <List value={null} onValueChange={(v: string | null) => v}><List.Root variant="card" divided aria-label="목록" /></List>
      <TreeList value="r" expanded={['p']} onValueChange={(v: string | null) => v} onExpandedChange={(e: readonly string[]) => e} />
      <Combobox value="kr" debounce={200} onValueChange={(v: string) => v}>
        <Combobox.Field><Combobox.InputGroup><Combobox.Input /></Combobox.InputGroup></Combobox.Field>
      </Combobox>
      <H><H.Root as="dialog" /></H>
    </CherrieRoot>
  );
}
