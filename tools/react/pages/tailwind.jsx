// 「헤드리스 + Tailwind 만으로 꾸미기」 시범: 헤드리스 React 부품(스타일 없음)에 Tailwind 유틸리티와 Cherrie 별칭 변형(cherrie-open: 등)만 단다.
// Cherrie 디자인 클래스(cherrie-dialog 등)는 하나도 쓰지 않는다. 토큰은 bg-surface-raised · p-space-24 처럼 Tailwind 이름으로 읽는다.
import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { dialog, menu } from '../../../src/headless/core/index.js';
import { createComponent } from '../../../src/headless/react/index.js';

const Dialog = createComponent(dialog);
const Menu = createComponent(menu);

const btn = 'inline-flex h-control-md items-center gap-space-8 rounded-md px-space-12 text-label font-medium cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring';
const secondary = `${btn} border border-control-border bg-surface text-text hover:bg-surface-hover`;
const danger = `${btn} bg-danger text-text-on-danger hover:bg-danger-hover`;

function App() {
  const [out, setOut] = React.useState('');
  const [open, setOpen] = React.useState(false);
  // 체크 항목은 앱 상태가 원천(작성자 ARIA 를 코어가 덮지 않는다)
  const [sort, setSort] = React.useState('recent');
  const [dir, setDir] = React.useState(false);
  return (
    <main className="grid gap-space-24 p-space-24 text-text">
      <section className="grid gap-space-8">
        <h1 className="text-title">대화상자</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <div className="flex gap-space-8">
            <Dialog.Opener id="tw-open" className={danger}>프로젝트 삭제</Dialog.Opener>
          </div>
          <Dialog.Root id="tw-dlg" aria-labelledby="tw-title"
            className="m-auto bg-transparent p-space-16 backdrop:bg-overlay cherrie-open:grid cherrie-open:animate-pop-in cherrie-closing:animate-pop-out">
            <Dialog.Panel className="grid w-[min(480px,100%)] gap-space-16 rounded-xl bg-surface-raised p-space-24 shadow-lg">
              <div className="flex items-start gap-space-12">
                <Dialog.Title id="tw-title" className="m-0 flex-1 text-title">프로젝트를 삭제할까요?</Dialog.Title>
                <Dialog.Close aria-label="닫기" className="grid size-control-sm place-items-center rounded-md text-text-2 hover:bg-surface-hover">✕</Dialog.Close>
              </div>
              <Dialog.Body className="text-text-2">삭제하면 되돌릴 수 없습니다.</Dialog.Body>
              <Dialog.Footer className="flex justify-end gap-space-8">
                <Dialog.Closer id="tw-cancel" className={secondary} data-autofocus>취소</Dialog.Closer>
                <Dialog.Closer className={danger}>삭제</Dialog.Closer>
              </Dialog.Footer>
            </Dialog.Panel>
          </Dialog.Root>
        </Dialog>
        <p id="tw-open-state" className="text-label text-text-3">{open ? '열림' : '닫힘'}</p>
      </section>

      <section className="grid gap-space-8">
        <h1 className="text-title">메뉴</h1>
        <Menu ids={{ content: 'tw-menu' }} onSelect={d => { setOut(`${d.value}${d.checked ? ' (켜짐)' : ''}`); if (d.value === 'dir') setDir(d.checked); else setSort(d.value); }}>
          <div className="relative inline-flex">
            <Menu.Root id="tw-menu-btn" className={`${secondary} cherrie-expanded:bg-surface-pressed`}>정렬</Menu.Root>
            <Menu.Content
              className="inset-auto m-0 mt-space-4 min-w-[200px] gap-px rounded-md border border-border bg-surface-raised p-space-4 shadow-md [position-area:block-end_span-inline-end] cherrie-open:grid">
              <Menu.Item role="menuitemradio" name="sort" aria-checked={String(sort === 'recent')} data-value="recent"
                className="group flex h-control-sm items-center gap-space-8 rounded-sm px-space-8 text-left text-label outline-none cherrie-highlighted:bg-surface-hover">
                <span className="w-icon-sm text-accent-text opacity-0 group-cherrie-checked:opacity-100">✓</span>최근 수정순
              </Menu.Item>
              <Menu.Item role="menuitemradio" name="sort" aria-checked={String(sort === 'name')} data-value="name"
                className="group flex h-control-sm items-center gap-space-8 rounded-sm px-space-8 text-left text-label outline-none cherrie-highlighted:bg-surface-hover">
                <span className="w-icon-sm text-accent-text opacity-0 group-cherrie-checked:opacity-100">✓</span>이름순
              </Menu.Item>
              <Menu.Item role="menuitem" data-value="move" disabled
                className="flex h-control-sm items-center gap-space-8 rounded-sm px-space-8 text-left text-label text-text-disabled outline-none">
                <span className="w-icon-sm"></span>다른 폴더로 이동
              </Menu.Item>
              <Menu.Item role="menuitemcheckbox" aria-checked={String(dir)} data-value="dir"
                className="group flex h-control-sm items-center gap-space-8 rounded-sm px-space-8 text-left text-label outline-none cherrie-highlighted:bg-surface-hover">
                <span className="w-icon-sm text-accent-text opacity-0 group-cherrie-checked:opacity-100">✓</span>폴더를 위에
              </Menu.Item>
            </Menu.Content>
          </div>
        </Menu>
        <p id="tw-menu-out" className="text-label text-text-2">{out}</p>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
setTimeout(() => document.documentElement.setAttribute('data-react-ready', ''), 50);
