// .d.ts 확인: 스타일 입힌 부품(src/react/index.d.ts)과 헤드리스 연결 층(src/headless/react/index.d.ts)의 타입으로 짠 코드가 tsc 를 지나는가.
//   node_modules/.bin/tsc -p tools/react/tsconfig.json   (test-react.mjs 가 부른다)
import * as React from 'react';
import { Dialog, Menu, Combobox, Drawer, CherrieRoot, Button, Card, Stack, Text, AspectRatio, Table, Progress, StatusDot, TextField, DoDont, List, TreeList, MultiSelect, Timestamp, Composer, Tabs, codeLines, langName } from '../../src/react/index.js';
import type { ApiOf } from '../../src/react/index.js';
import { createComponent } from '../../src/headless/react/index.js';
import { dialog } from '../../src/headless/core/index.js';

// 코어 명세는 JSDoc 으로 ComponentSpec 타입을 단다. 바로 넘긴다
const H = createComponent(dialog);

export function App() {
  const api = React.useRef<ApiOf<typeof Dialog> | null>(null);
  const [open, setOpen] = React.useState(false);
  const dlg = React.useRef<HTMLDialogElement>(null);
  return (
    <CherrieRoot idPrefix="app">
      <Dialog open={open} onOpenChange={(v: boolean) => setOpen(v)} apiRef={api}>
        <Dialog.Trigger className="cherrie-btn">열기</Dialog.Trigger>
        <Dialog.Overlay ref={dlg} aria-labelledby="t" onClick={e => e.currentTarget.close()}>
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
      {/* 글자 옵션: 읽는 방법이 여럿 중 하나(any)여도 갈래가 모두 글자면 글자다 */}
      <Combobox name="city" />
      <MultiSelect name="skills" value={['a']} onValueChange={(v: readonly string[]) => v} />
      <List value={null} onValueChange={(v: string | null) => v}><List.Root variant="card" divided aria-label="목록" /></List>
      <TreeList value="r" expanded={['p']} onValueChange={(v: string | null) => v} onExpandedChange={(e: readonly string[]) => e} />
      <Combobox value="kr" debounce={200} onValueChange={(v: string) => v}>
        <Combobox.Field><Combobox.InputGroup><Combobox.Input /></Combobox.InputGroup></Combobox.Field>
      </Combobox>
      <H><H.Root as="dialog" /></H>
      {/* 코어 없는 부품(순수 표현 부품): 변형은 허용 값으로 막히고, 숫자 꼴 값은 숫자도 받고, as 로 태그를 바꾼다 */}
      <Button variant="key" size="lg" block iconOnly disabled onClick={e => e.currentTarget.blur()}>저장</Button>
      <Card as="a" href="#" interactive><Card.Header><Card.Title>제목</Card.Title></Card.Header><Card.Body>본문</Card.Body></Card>
      <Stack gap={16} align="center"><Text size="sm" tone="muted" clamp={2} truncate>글</Text></Stack>
      <Stack gap="tight" />
      <AspectRatio ratio="16:9" role="img" aria-label="자리" />
      <Table density="compact"><Table.Head><Table.Row><Table.HeaderCell column="num">금액</Table.HeaderCell></Table.Row></Table.Head></Table>
      <Progress tone="success" aria-label="진행" aria-valuenow={60}><Progress.Bar style={{ width: '60%' }} /></Progress>
      <StatusDot tone="success" live hollow />
      <Button as="a" href="#" variant="primary">링크 단추</Button>
      <TextField.Field measure="short"><TextField.Label htmlFor="a">이름<TextField.Optional>(선택)</TextField.Optional></TextField.Label><TextField id="a" size="sm" aria-invalid /></TextField.Field>
      <TextField as="textarea" rows={3} />
      <DoDont><DoDont.Item verdict="dont" /></DoDont>
      {/* 옵션 타입은 읽기 규칙에서: now 는 Date 도(propType), disabled 는 참·거짓(aria-disabled="true" 읽기) */}
      <Timestamp now={new Date()} datetime="2026-12-10T09:00:00+09:00"><Timestamp.Root /></Timestamp>
      <Timestamp now="2026-12-10T09:00:00+09:00" />
      <Composer disabled streaming={false} />
      {/* Tabs: id 를 잇지 않고 value 로 탭과 패널을 짝짓는다. 패널은 div 지만 value 를 받는다(data-value 로 적힌다) */}
      <Tabs defaultValue="tasks" onValueChange={(v: string) => v}>
        <Tabs.Root><Tabs.List><Tabs.Tab value="overview">개요</Tabs.Tab><Tabs.Tab value="tasks">작업</Tabs.Tab></Tabs.List>
          <Tabs.Panel value="overview">개요</Tabs.Panel><Tabs.Panel value="tasks">작업</Tabs.Panel></Tabs.Root>
      </Tabs>
      {/* 디자인 층 함수(대응표 designExports) */}
      <pre>{codeLines({ source: 'a\n\nb', lang: 'js' }).lines.map(l => l.html).join('') + langName('js')}</pre>
    </CherrieRoot>
  );
}
