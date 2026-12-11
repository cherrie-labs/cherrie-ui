// 스타일 입힌 React 부품(src/react, 생성물)으로 지금 미리보기(components/<부품>/preview.html)의 본문을 그대로 옮긴 쪽.
// 장면 시험(tools/headless/scenarios.mjs)이 미리보기와 같은 선택자로 누르도록 id·data-* 속성도 미리보기와 같게 둔다.
// data-cherrie-open·data-cherrie-close 는 React 에서 동작에 쓰이지 않는다. 장면의 선택자를 맞추려는 표시일 뿐이다.
import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { config } from '../../../src/headless/core/index.js';
import { Dialog, Drawer, Menu, Combobox, ToggleButton, ToggleGroup, SegmentedControl, icon } from '../../../src/react/index.js';
import { MultiSelect } from '../../../src/react/index.js';
import { Select } from '../../../src/react/index.js';
import { ContextMenu } from '../../../src/react/index.js';
import { CommandPalette } from '../../../src/react/index.js';
import { pressedWeight } from '../../../src/design/pressed-icons.js';
// 7단계 묶음 D(탐색·쪽 틀)
import { Tabs, Accordion, Stepper, Pagination } from '../../../src/react/index.js';
import { Sidebar, MobileNav, MobileMenu, TopNav, ScrollArea } from '../../../src/react/index.js';
import { TableOfContents as Toc } from '../../../src/react/index.js';
import { inputDemos } from './input/index.jsx';

const { useState, useRef, useEffect } = React;

/** 장면 시험이 명령형 API 를 부를 수 있게(window.CherrieHeadless.get(id)) id 별로 모아 둔다 */
const apis = {};
// 요소를 주면 그 요소의 id 로 찾는다(장면이 목차 요소를 넘긴다). config: 코어의 전역 설정(기준 시각). 장면이 React 앱처럼 코어 config 를 부른다
if (typeof window !== 'undefined') window.CherrieHeadless = { get: x => { const id = typeof x === 'string' ? x : x && x.id; return (apis[id] && apis[id].current) || null; }, config };
function useApiFor(id) {
  const ref = useRef(null);
  apis[id] = ref;
  return ref;
}

/* ── Dialog ── */
function DialogDemo() {
  return (
    <div className="pv-col">
      <div className="pv-set" data-example="삭제 확인">
        <div className="pv-cap">눌러 보기 — 단추를 누르면 열린다. Esc · 바깥 · 취소로 닫는다.</div>
        <Dialog>
          <div className="pv-row"><Dialog.Trigger className="cherrie-btn cherrie-btn--danger" data-cherrie-open="dlg">프로젝트 삭제</Dialog.Trigger></div>
          <Dialog.Overlay id="dlg" aria-labelledby="dlg-title" aria-describedby="dlg-desc">
            <Dialog.Content>
              <Dialog.Header>
                <Dialog.Title id="dlg-title">프로젝트를 삭제할까요?</Dialog.Title>
                <Dialog.CloseIcon data-cherrie-close />
              </Dialog.Header>
              <Dialog.Body id="dlg-desc">삭제하면 프로젝트와 안에 있는 파일 42개가 모두 사라지고 되돌릴 수 없습니다.</Dialog.Body>
              <Dialog.Footer>
                <Dialog.Close className="cherrie-btn cherrie-btn--secondary" data-cherrie-close data-autofocus>취소</Dialog.Close>
                <Dialog.Close className="cherrie-btn cherrie-btn--danger" data-cherrie-close>프로젝트 삭제</Dialog.Close>
              </Dialog.Footer>
            </Dialog.Content>
          </Dialog.Overlay>
        </Dialog>
      </div>
      <div className="pv-set" data-example="열린 모양" aria-hidden="true">
        <div className="pv-cap">열린 모양 — 삭제 확인</div>
        <div className="pv-stage pv-static">
          <div className="cherrie-overlay">
            <div className="cherrie-dialog" role="dialog" aria-labelledby="dlg-s-title" aria-describedby="dlg-s-desc">
              <div className="cherrie-dialog__head">
                <h2 className="cherrie-dialog__title" id="dlg-s-title">프로젝트를 삭제할까요?</h2>
                <button type="button" className="cherrie-dialog__close" aria-label="닫기">{icon('x')}</button>
              </div>
              <div className="cherrie-dialog__body" id="dlg-s-desc">삭제하면 프로젝트와 안에 있는 파일 42개가 모두 사라지고 되돌릴 수 없습니다.</div>
              <div className="cherrie-dialog__foot">
                <button type="button" className="cherrie-btn cherrie-btn--secondary">취소</button>
                <button type="button" className="cherrie-btn cherrie-btn--danger">프로젝트 삭제</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="pv-set" data-example="거의 화면 전체">
        <div className="pv-cap">눌러 보기 — 미리보기처럼 화면을 넓게 쓰는 내용을 연다.</div>
        <Dialog>
          <div className="pv-row"><Dialog.Trigger className="cherrie-btn cherrie-btn--secondary" data-cherrie-open="dlg-full">크게 열기</Dialog.Trigger></div>
          <Dialog.Overlay id="dlg-full" aria-labelledby="dlg-full-title">
            <Dialog.Content size="full">
              <Dialog.Header>
                <Dialog.Title id="dlg-full-title">대시보드 미리보기</Dialog.Title>
                <Dialog.Tools>
                  {/* Segmented 는 옛 행동 스크립트(legacy.js)가 수화 전에 style 을 적는다. React 밖의 위젯이라 수화 경고를 끈다 */}
                  {/* 폭 고르기: 옛 Segmented 스크립트를 뺐으므로 생성 부품으로 그린다(알약 자리는 헤드리스가 잰다) */}
                  <Seg name="dlg-full-w" label="미리보기 폭" size="sm" items={[['wide', '넓게'], ['390', '390']]} />
                  <a className="cherrie-btn cherrie-btn--text cherrie-btn--sm" href="preview.html" target="_blank" rel="noopener">새 탭에서 열기</a>
                </Dialog.Tools>
                <Dialog.CloseIcon data-cherrie-close />
              </Dialog.Header>
              <Dialog.Body><img className="pv-img" src="../Catalog/thumbs/TemplateDashboard-light.jpg" alt="대시보드 템플릿 화면의 위쪽" width="880" height="550" /></Dialog.Body>
            </Dialog.Content>
          </Dialog.Overlay>
        </Dialog>
      </div>
    </div>
  );
}

/* ── Drawer ── */
/** 문서 맨 끝(body)에 그린다. 겹쳐 여는 서랍이 아래 서랍 안에 놓이면 아래 서랍이 밀려날 때 건 pointer-events: none 을 물려받는다.
    서버에서는 portal 을 못 그리므로 붙은 뒤에 그린다 */
function AtBody({ children }) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return ready ? ReactDOM.createPortal(children, document.body) : null;
}

function DrawerDemoFlat() {
  const right = useApiFor('dr-right');
  const stack = useApiFor('dr-stack');
  const bottom = useApiFor('dr-bottom');
  return (
    <>
      <div className="pv-col">
        <div className="pv-row">
          <Drawer apiRef={right}><Drawer.Trigger className="cherrie-btn cherrie-btn--primary" data-cherrie-open="dr-right">오른쪽 서랍 열기</Drawer.Trigger><RightDrawer stack={stack} /></Drawer>
          <Drawer apiRef={bottom}><Drawer.Trigger className="cherrie-btn cherrie-btn--secondary" data-cherrie-open="dr-bottom">아래 시트 열기</Drawer.Trigger><BottomDrawer /></Drawer>
        </div>
        <div className="pv-col" data-example="정적 모양">
          <div className="pv-cap">정적 모양 — 오른쪽 서랍</div>
          <div className="pv-stage">
            <div className="cherrie-overlay cherrie-overlay--drawer">
              <section className="cherrie-drawer" style={{ '--_w': '320px' }} role="dialog" aria-labelledby="dr-s-t">
                <div className="cherrie-drawer__head"><h2 className="cherrie-drawer__title" id="dr-s-t">프로젝트 설정</h2><button type="button" className="cherrie-drawer__close" aria-label="닫기">{icon('x')}</button></div>
                <div className="cherrie-drawer__body">이름, 공개 범위, 알림 같은 설정을 한곳에서 고칩니다.</div>
                <div className="cherrie-drawer__foot"><button type="button" className="cherrie-btn cherrie-btn--secondary">취소</button><button type="button" className="cherrie-btn cherrie-btn--primary">저장</button></div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/** 오른쪽 서랍. 안의 「권한 설정 열기」는 둘째 서랍의 공급자 안에 있어야 한다 */
function RightDrawer({ stack }) {
  return (
    <Drawer.Overlay id="dr-right" aria-labelledby="dr-right-t">
      <Drawer.Content>
        <Drawer.Header><Drawer.Title id="dr-right-t">프로젝트 설정</Drawer.Title><Drawer.CloseIcon data-cherrie-close /></Drawer.Header>
        <Drawer.Body>
          <div className="pv-fields">
            <div className="cherrie-field"><label className="cherrie-field__label" htmlFor="dr-name">프로젝트 이름</label><input className="cherrie-input" id="dr-name" defaultValue="새 프로젝트" /></div>
            <p>멤버 12명이 이 프로젝트를 보고 있습니다. 공개 범위를 바꾸면 다음 접속부터 적용됩니다.</p>
            <p>자세한 권한은 별도 화면에서 고칩니다. 아래 단추로 권한 서랍을 겹쳐 열어 볼 수 있습니다.</p>
            <Drawer apiRef={stack}>
              <div><Drawer.Trigger className="cherrie-btn cherrie-btn--secondary" data-cherrie-open="dr-stack">권한 설정 열기</Drawer.Trigger></div>
              <AtBody><StackDrawer /></AtBody>
            </Drawer>
          </div>
        </Drawer.Body>
        <Drawer.Footer><Drawer.Close className="cherrie-btn cherrie-btn--secondary" data-cherrie-close>취소</Drawer.Close><Drawer.Close className="cherrie-btn cherrie-btn--primary" data-cherrie-close>저장</Drawer.Close></Drawer.Footer>
      </Drawer.Content>
    </Drawer.Overlay>
  );
}

/** 둘째 서랍. 공급자(여는 단추의 문맥)는 오른쪽 서랍 몸 안에 있고, 요소는 AtBody 로 body 끝에 그린다 */
function StackDrawer() {
  return (
    <Drawer.Overlay id="dr-stack" aria-labelledby="dr-stack-t">
      <Drawer.Content style={{ '--_w': '400px' }}>
        <Drawer.Header><Drawer.Title id="dr-stack-t">권한 설정</Drawer.Title><Drawer.CloseIcon data-cherrie-close /></Drawer.Header>
        <Drawer.Body>멤버별로 보기, 고치기, 관리 권한을 정합니다. 닫으면 아래 서랍으로 돌아갑니다.</Drawer.Body>
        <Drawer.Footer><Drawer.Close className="cherrie-btn cherrie-btn--primary" data-cherrie-close>완료</Drawer.Close></Drawer.Footer>
      </Drawer.Content>
    </Drawer.Overlay>
  );
}

function BottomDrawer() {
  return (
    <Drawer.Overlay id="dr-bottom" aria-labelledby="dr-bottom-t">
      <Drawer.Content side="bottom">
        <Drawer.Header><Drawer.Title id="dr-bottom-t">공유하기</Drawer.Title><Drawer.CloseIcon data-cherrie-close /></Drawer.Header>
        <Drawer.Body>링크를 복사하거나 멤버에게 바로 보낼 수 있습니다. 링크를 아는 사람은 누구나 읽을 수 있습니다.</Drawer.Body>
        <Drawer.Footer><Drawer.Close className="cherrie-btn cherrie-btn--secondary" data-cherrie-close>닫기</Drawer.Close><Drawer.Close className="cherrie-btn cherrie-btn--primary" data-cherrie-close>링크 복사</Drawer.Close></Drawer.Footer>
      </Drawer.Content>
    </Drawer.Overlay>
  );
}

/* ── Menu ── */
function MenuDemo() {
  const [out, setOut] = useState('선택한 항목이 여기에 나옵니다.');
  // 체크 항목의 aria-checked 는 앱 상태가 원천이다(작성자가 준 ARIA 를 코어가 덮지 않는다). 고르면 onSelect 로 받아 바꾼다
  const [sort, setSort] = useState('recent');
  const [foldersFirst, setFoldersFirst] = useState(true);
  const onSelect = d => setOut(`선택: ${d.value}${d.checked ? ' (켜짐)' : ''}`);
  const onSortSelect = d => {
    onSelect(d);
    if (d.value === 'folders-first') setFoldersFirst(d.checked);
    else if (['recent', 'name', 'size'].includes(d.value)) setSort(d.value);
  };
  const radio = v => ({ role: 'menuitemradio', name: 'sort', 'aria-checked': String(sort === v), 'data-value': v });
  return (
    <div className="pv-col">
      <div className="pv-row">
        <div className="pv-set" data-example="아이콘 단추">
          <div className="pv-cap">눌러 보기 — 아이콘 단추</div>
          <Menu ids={{ content: 'menu-1' }} onSelect={onSelect}>
            <Menu.Anchor>
              <Menu.Trigger className="cherrie-btn cherrie-btn--secondary cherrie-btn--icon" aria-controls="menu-1" aria-label="더보기">{icon('dots-three')}</Menu.Trigger>
              <Menu.Content>
                <Menu.Item role="menuitem" data-value="rename">{icon('pencil-simple')}<Menu.ItemText>이름 바꾸기</Menu.ItemText><kbd className="cherrie-kbd">F2</kbd></Menu.Item>
                <Menu.Item role="menuitem" data-value="copy">{icon('copy')}<Menu.ItemText>복사본 만들기</Menu.ItemText><kbd className="cherrie-kbd">⌘D</kbd></Menu.Item>
                <Menu.Item role="menuitem" data-value="move" disabled>{icon('arrow-right')}<Menu.ItemText>다른 폴더로 이동</Menu.ItemText></Menu.Item>
                <Menu.Separator />
                <Menu.Item role="menuitem" tone="danger" data-value="delete">{icon('trash')}<Menu.ItemText>삭제</Menu.ItemText></Menu.Item>
              </Menu.Content>
            </Menu.Anchor>
          </Menu>
        </div>
        <div className="pv-set" data-example="묶음 머리와 체크 항목">
          <div className="pv-cap">눌러 보기 — 묶음 머리와 체크 항목</div>
          <Menu ids={{ content: 'menu-2' }} onSelect={onSortSelect}>
            <Menu.Anchor>
              <Menu.Trigger className="cherrie-btn cherrie-btn--secondary" aria-controls="menu-2"><span className="cherrie-btn__label">정렬</span>{icon('caret-down')}</Menu.Trigger>
              <Menu.Content>
                <Menu.Label>정렬 기준</Menu.Label>
                <Menu.Item {...radio('recent')}><Menu.ItemIndicator /><Menu.ItemText>최근 수정순</Menu.ItemText></Menu.Item>
                <Menu.Item {...radio('name')}><Menu.ItemIndicator /><Menu.ItemText>이름순</Menu.ItemText></Menu.Item>
                <Menu.Item {...radio('size')}><Menu.ItemIndicator /><Menu.ItemText>크기순</Menu.ItemText></Menu.Item>
                <Menu.Separator />
                <Menu.Item role="menuitemcheckbox" aria-checked={String(foldersFirst)} data-value="folders-first"><Menu.ItemIndicator /><Menu.ItemText>폴더를 위에</Menu.ItemText></Menu.Item>
              </Menu.Content>
            </Menu.Anchor>
          </Menu>
        </div>
      </div>
      <div className="pv-out" id="pv-menu-out" role="status">{out}</div>
      <div className="pv-set pv-static" data-example="열린 모양">
        <div className="pv-cap">열린 모양</div>
        <div className="cherrie-menu" role="menu" style={{ width: '220px' }}>
          <div className="cherrie-menu__label" role="presentation">계정</div>
          <button type="button" className="cherrie-menu__item" role="menuitem"><span className="cherrie-menu__text">프로필</span><kbd className="cherrie-kbd">G P</kbd></button>
          <button type="button" className="cherrie-menu__item" role="menuitem" disabled><span className="cherrie-menu__text">결제 정보</span></button>
          <hr className="cherrie-menu__sep" role="separator" />
          <button type="button" className="cherrie-menu__item cherrie-menu__item--danger" role="menuitem"><span className="cherrie-menu__text">로그아웃</span></button>
        </div>
      </div>
    </div>
  );
}

/* ── Combobox ── */
const COUNTRIES = [
  ['kr', '대한민국', '아시아'], ['jp', '일본', '아시아'], ['cn', '중국', '아시아'], ['tw', '대만', '아시아'], ['vn', '베트남', '아시아'],
  ['th', '태국', '아시아'], ['sg', '싱가포르', '아시아'], ['in', '인도', '아시아'], ['id', '인도네시아', '아시아'], ['ph', '필리핀', '아시아'],
  ['au', '호주', '오세아니아'], ['nz', '뉴질랜드', '오세아니아'], ['us', '미국', '북아메리카'], ['ca', '캐나다', '북아메리카'], ['mx', '멕시코', '북아메리카'],
  ['br', '브라질', '남아메리카'], ['ar', '아르헨티나', '남아메리카'], ['cl', '칠레', '남아메리카'], ['gb', '영국', '유럽'], ['fr', '프랑스', '유럽'],
  ['de', '독일', '유럽'], ['es', '스페인', '유럽'], ['it', '이탈리아', '유럽'], ['nl', '네덜란드', '유럽'], ['se', '스웨덴', '유럽'],
  ['no', '노르웨이', '유럽'], ['tr', '튀르키예', '유럽'], ['eg', '이집트', '아프리카'], ['za', '남아프리카공화국', '아프리카'], ['ke', '케냐', '아프리카']
];
const countryOptions = () => COUNTRIES.map(([v, l, m]) => <Combobox.Option key={v} value={v} data-meta={m}>{l}</Combobox.Option>);
const CITIES = [
  ['한국', [['seoul', '서울', 'map-pin', '본사'], ['busan', '부산', 'map-pin'], ['jeju', '제주', 'map-pin', '준비 중', true]]],
  ['일본', [['tokyo', '도쿄', 'map-pin'], ['osaka', '오사카', 'map-pin'], ['fukuoka', '후쿠오카', 'map-pin', '예약 마감', true]]],
  ['유럽', [['paris', '파리', 'globe-simple'], ['london', '런던', 'globe-simple'], ['berlin', '베를린', 'globe-simple']]]
];

function ComboboxDemo() {
  const [country, setCountry] = useState('');
  const [city, setCity] = useState('');
  const [remote, setRemote] = useState('');
  const asyncApi = useApiFor('cb-async-root');
  // 늦게 온 옛 응답은 코어가 버린다(요청 id 를 setOptions 에 함께 넘긴다)
  const onQuery = ({ q, id }) => {
    setTimeout(() => {
      const list = COUNTRIES.map(([value, label]) => ({ value, label })).filter(c => !q.trim() || c.label.includes(q.trim())).slice(0, 8);
      asyncApi.current.setOptions(list, { id });
    }, 400);
  };
  return (
    <>
      <div className="pv-grid">
        <section data-example="글자 맞춤">
          <div className="pv-cap">눌러 보기 — 나라 30곳. 「일」「아」를 치면 일치한 글자가 굵게 보인다.</div>
          <div className="cherrie-field">
            <label className="cherrie-field__label" htmlFor="cb-country">나라</label>
            <Combobox ids={{ input: 'cb-country' }} name="country" onSelect={d => setCountry(d.value ? `고른 값: ${d.label} (${d.value})` : '고른 값이 없습니다.')}>
              <Combobox.Field id="cb-country-root">
                <Combobox.InputGroup><Combobox.Input id="cb-country" placeholder="나라 이름을 검색합니다" aria-describedby="cb-country-help" /></Combobox.InputGroup>
                <Combobox.Source>{countryOptions()}</Combobox.Source>
              </Combobox.Field>
            </Combobox>
            <div className="cherrie-field__help" id="cb-country-help">위아래 화살표로 고르고 Enter로 정합니다. Esc로 닫습니다.</div>
          </div>
          <div className="pv-out" id="out-country" role="status">{country}</div>
        </section>

        <section data-example="묶음과 아이콘">
          <div className="pv-cap">눌러 보기 — 묶음 머리·아이콘·꺼진 항목·「새로 만들기」</div>
          <div className="cherrie-field">
            <label className="cherrie-field__label" htmlFor="cb-city">출장 도시</label>
            <Combobox ids={{ input: 'cb-city' }} name="city" creatable onSelect={d => setCity(d.value ? (d.created ? '새로 만든 도시: ' : '고른 도시: ') + d.label : '')}>
              <Combobox.Field id="cb-city-root">
                <Combobox.InputGroup><Combobox.Input id="cb-city" placeholder="도시를 고르거나 직접 추가합니다" /></Combobox.InputGroup>
                <Combobox.Source>
                  {CITIES.map(([g, list]) => (
                    <optgroup key={g} label={g}>
                      {list.map(([v, l, ic, meta, dis]) => <Combobox.Option key={v} value={v} data-icon={ic} data-meta={meta} disabled={dis}>{l}</Combobox.Option>)}
                    </optgroup>
                  ))}
                </Combobox.Source>
              </Combobox.Field>
            </Combobox>
            <div className="cherrie-field__help">목록에 없는 도시는 「새로 만들기」 행으로 추가합니다.</div>
          </div>
          <div className="pv-out" id="out-city" role="status">{city}</div>
        </section>

        <section data-example="비동기 검색">
          <div className="pv-cap">눌러 보기 — 비동기 검색. 가짜 서버가 0.4초 뒤에 답한다.</div>
          <div className="cherrie-field">
            <label className="cherrie-field__label" htmlFor="cb-async">나라 검색(서버)</label>
            <Combobox ids={{ input: 'cb-async' }} async name="country-remote" apiRef={asyncApi} onQuery={onQuery} onSelect={d => setRemote(d.value ? `고른 값: ${d.label}` : '')}>
              <Combobox.Field id="cb-async-root">
                <Combobox.InputGroup><Combobox.Input id="cb-async" placeholder="두 글자 이상 입력하면 좋습니다" /></Combobox.InputGroup>
              </Combobox.Field>
            </Combobox>
            <div className="cherrie-field__help">치는 동안 목록에 스피너 행이 보입니다. 최대 8개를 보여 줍니다.</div>
          </div>
          <div className="pv-out" id="out-async" role="status">{remote}</div>
        </section>

        <section data-example="처음부터 값이 있는 칸">
          <div className="pv-cap">처음부터 값이 있는 칸 — 지우기 단추가 보인다</div>
          <div className="cherrie-field">
            <label className="cherrie-field__label" htmlFor="cb-sel">거주 국가</label>
            <Combobox ids={{ input: 'cb-sel' }} name="home" defaultValue="kr">
              <Combobox.Field id="cb-sel-root">
                <Combobox.InputGroup><Combobox.Input id="cb-sel" /></Combobox.InputGroup>
                <Combobox.Source>{countryOptions()}</Combobox.Source>
              </Combobox.Field>
            </Combobox>
          </div>
        </section>

        <section data-example="오류">
          <div className="pv-cap">오류</div>
          <div className="cherrie-field">
            <label className="cherrie-field__label" htmlFor="cb-err">배송 국가</label>
            <Combobox ids={{ input: 'cb-err' }}>
              <Combobox.Field id="cb-err-root">
                <Combobox.InputGroup><Combobox.Input id="cb-err" aria-invalid="true" aria-describedby="cb-err-msg" placeholder="나라 이름을 검색합니다" /></Combobox.InputGroup>
                <Combobox.Source>{countryOptions()}</Combobox.Source>
              </Combobox.Field>
            </Combobox>
            <div className="cherrie-field__error" id="cb-err-msg">{icon('warning-circle')}<span>배송 국가를 목록에서 골라 주세요.</span></div>
          </div>
        </section>

        <section data-example="꺼짐 · 읽기 전용">
          <div className="pv-cap">꺼짐 · 읽기 전용</div>
          <div className="cherrie-stack cherrie-stack--16">
            <div className="cherrie-field">
              <label className="cherrie-field__label" htmlFor="cb-dis">나라</label>
              <Combobox ids={{ input: 'cb-dis' }}>
                <Combobox.Field id="cb-dis-root">
                  <Combobox.InputGroup><Combobox.Input id="cb-dis" disabled placeholder="지금은 고를 수 없습니다" /></Combobox.InputGroup>
                </Combobox.Field>
              </Combobox>
            </div>
            <div className="cherrie-field">
              <label className="cherrie-field__label" htmlFor="cb-ro">나라</label>
              <Combobox ids={{ input: 'cb-ro' }} defaultValue="jp">
                <Combobox.Field id="cb-ro-root">
                  <Combobox.InputGroup><Combobox.Input id="cb-ro" readOnly /></Combobox.InputGroup>
                  <Combobox.Source>{countryOptions()}</Combobox.Source>
                </Combobox.Field>
              </Combobox>
            </div>
          </div>
        </section>
      </div>
      <div className="pv-pad"></div>
    </>
  );
}

/* ── 7단계 묶음 D(탐색·쪽 틀) ── */
function TabsDemo() {
  const TEXT = { s1: '오늘 방문자는 187명입니다.', s2: '이번 주 방문자는 1,284명입니다.', s3: '이번 달 방문자는 5,902명입니다.' };
  const [seg, setSeg] = useState(TEXT.s2);
  return (
    <div className="pv-stack pv-narrow">
      <Tabs defaultValue="t1">
        <Tabs.Root className="cherrie-tabs" data-example="밑줄 탭">
          <div className="pv-cap">밑줄 탭 — 누르거나 방향키 · Home · End로 옮긴다.</div>
          <Tabs.List aria-label="프로젝트 보기">
            <Tabs.Tab id="t1" aria-controls="p1">개요</Tabs.Tab>
            <Tabs.Tab id="t2" aria-controls="p2">작업 <span className="cherrie-badge cherrie-badge--count">12</span></Tabs.Tab>
            <Tabs.Tab id="t3" aria-controls="p3">멤버</Tabs.Tab>
            <Tabs.Tab id="t4" aria-controls="p4" disabled>결제</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel id="p1">프로젝트의 진행 상황과 최근 활동을 한눈에 봅니다.</Tabs.Panel>
          <Tabs.Panel id="p2">열린 작업 12개가 있습니다.</Tabs.Panel>
          <Tabs.Panel id="p3">프로젝트에 참여한 사람을 관리합니다.</Tabs.Panel>
          <Tabs.Panel id="p4">결제 정보를 확인합니다.</Tabs.Panel>
        </Tabs.Root>
      </Tabs>
      <Tabs defaultValue="s2" onChange={d => setSeg(TEXT[d.tab.id])}>
        <Tabs.Root className="cherrie-tabs" variant="segmented" id="pv-seg" data-example="분할 단추">
          <div className="pv-cap">분할 단추 — 흰 알약이 미끄러진다.</div>
          <Tabs.List aria-label="기간">
            <Tabs.Tab id="s1" aria-controls="sp1">일</Tabs.Tab>
            <Tabs.Tab id="s2" aria-controls="sp1">주</Tabs.Tab>
            <Tabs.Tab id="s3" aria-controls="sp1">월</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel id="sp1">{seg}</Tabs.Panel>
        </Tabs.Root>
      </Tabs>
    </div>
  );
}

const FAQ = [
  ['요금은 언제 청구되나요?', '매월 가입한 날짜에 청구됩니다. 청구서는 청구 하루 전에 이메일로 보냅니다.'],
  ['팀원은 몇 명까지 초대할 수 있나요?', '요금제마다 다릅니다. 기본 요금제는 10명까지이고, 더 필요하면 요금제를 올리면 됩니다.'],
  ['데이터를 내려받을 수 있나요?', '설정의 「내보내기」에서 언제든 전체 데이터를 CSV로 받을 수 있습니다.']
];
function AccordionSet({ name, firstOpen }) {
  return (
    <Accordion defaultValue={firstOpen ? 'faq-0' : undefined}>
      <Accordion.Root>
        {FAQ.map(([q, a], i) => (
          <Accordion.Item key={q} name={name} data-value={`faq-${i}`}>
            <Accordion.Trigger><Accordion.Title>{q}</Accordion.Title>{React.cloneElement(icon('caret-down'), { className: 'cherrie-icon cherrie-accordion__icon' })}</Accordion.Trigger>
            <Accordion.Panel><Accordion.Content>{a}</Accordion.Content></Accordion.Panel>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </Accordion>
  );
}
function AccordionDemo() {
  return (
    <div className="pv-col">
      <div className="pv-set" data-example="하나만 열기">
        <div className="pv-cap">하나만 열기 (같은 name)</div>
        <AccordionSet name="faq-1" firstOpen />
      </div>
      <div className="pv-set" data-example="여럿 열기">
        <div className="pv-cap">여럿 열기</div>
        <AccordionSet />
      </div>
    </div>
  );
}

const STEPS = [['계정 만들기', '이메일과 비밀번호'], ['정보 입력', '이름과 연락처'], ['결제 수단', '카드 등록'], ['완료', '시작할 준비']];
const check = <svg className="cherrie-stepper__check" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" pathLength="1" /></svg>;
function StepList(props) {
  return (
    <Stepper.Root {...props}>
      {STEPS.map(([t, d], i) => (
        <Stepper.Step key={t}>
          {/* 마크업의 줄바꿈 공백(글자 내용에 남는다)을 미리보기와 같게 둔다 */}
          {' '}<Stepper.Marker><Stepper.Number>{i + 1}</Stepper.Number>{check}</Stepper.Marker>{' '}
          <Stepper.Body><Stepper.Title>{t}<Stepper.Status /></Stepper.Title><Stepper.Description>{d}</Stepper.Description></Stepper.Body>
        </Stepper.Step>
      ))}
    </Stepper.Root>
  );
}
function StepperDemo() {
  const [step, setStep] = useState(1);
  // 지금 미리보기는 처음에 「이전」이 꺼져 있다(스크립트가 단계를 읽기 전에 sync 가 돌아 0 으로 본다). 같은 첫 화면을 둔다
  const [touched, setTouched] = useState(false);
  const go = n => { setTouched(true); setStep(Math.max(0, Math.min(4, n))); };
  return (
    <div className="pv-stack">
      <div data-example="가로">
        <div className="pv-cap">가로 — 「다음」「이전」으로 단계를 옮긴다</div>
        <Stepper step={step} onStepChange={setStep}><StepList id="stp" /></Stepper>
        <div className="pv-row pv-control">
          <button type="button" className="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" id="prev" disabled={!touched || step <= 0} onClick={() => go(step - 1)}>이전</button>
          <button type="button" className="cherrie-btn cherrie-btn--primary cherrie-btn--sm" id="next" disabled={step >= 4} onClick={() => go(step + 1)}>다음</button>
        </div>
      </div>
      <div className="pv-v" data-example="세로">
        <div className="pv-cap">세로</div>
        <Stepper defaultStep={2}><StepList orientation="vertical" /></Stepper>
      </div>
    </div>
  );
}

function PaginationDemo() {
  const [out, setOut] = useState('5쪽을 보고 있습니다.');
  const [total, setTotal] = useState(12);
  return (
    <div className="pv-stack pv-box">
      <div data-example="쪽 번호">
        <div className="pv-cap">쪽 번호 — 누르면 그 쪽으로 넘어간다 (12쪽 중)</div>
        <Pagination total={12} defaultPage={5} onChange={d => setOut(`${d.page}쪽을 보고 있습니다.`)}><Pagination.Root id="pg-main" /></Pagination>
        <div className="pv-out" id="pg-out" aria-live="polite">{out}</div>
      </div>
      <div data-example="첫 쪽">
        <div className="pv-cap">첫 쪽 — 「이전」이 꺼진다</div>
        <Pagination total={12} defaultPage={1}><Pagination.Root /></Pagination>
      </div>
      <div data-example="작은 변형">
        <div className="pv-cap">작은 변형 — 건수 글자와 이전·다음만</div>
        <Pagination count={1284} size={20}><Pagination.Root className="cherrie-pagination--compact" /></Pagination>
      </div>
      <div data-example="고정 마크업">
        <div className="pv-cap">고정 마크업(스크립트 없이)</div>
        <nav className="cherrie-pagination" aria-label="쪽 넘김">
          <button type="button" className="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" disabled>{icon('caret-left')}이전</button>{' '}
          <ul className="cherrie-pagination__list">
            {' '}<li><button type="button" className="cherrie-pagination__page" aria-current="page" aria-label="1쪽">1</button></li>{' '}
            <li><button type="button" className="cherrie-pagination__page" aria-label="2쪽">2</button></li>{' '}
            <li><button type="button" className="cherrie-pagination__page" aria-label="3쪽">3</button></li>{' '}
          </ul>{' '}
          <button type="button" className="cherrie-btn cherrie-btn--secondary cherrie-btn--sm">다음{icon('caret-right')}</button>
        </nav>
      </div>
      <div data-example="전체 쪽 수 바꾸기">
        <div className="pv-cap">전체 쪽 수 바꾸기 — 거르기로 12쪽이 3쪽이 되면 현재 5쪽이 마지막 쪽으로 당겨진다</div>
        <div className="cherrie-stack cherrie-stack--12">
          <Pagination total={total} defaultPage={5}><Pagination.Root aria-label="쪽 넘김(거르기)" id="pg-filtered" /></Pagination>
          <div className="cherrie-cluster cherrie-cluster--8 cherrie-cluster--center">
            <button type="button" className="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" id="pg-filter" onClick={() => setTotal(3)}>거르기 적용(3쪽)</button>
            <button type="button" className="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" id="pg-reset" onClick={() => setTotal(12)}>되돌리기(12쪽)</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// 7단계 묶음 D(탐색·쪽 틀)

/* ── 7단계 묶음 D: 탐색 막대(Sidebar·MobileNav·MobileMenu·TopNav·ScrollArea) ── */
// 지금 쪽(aria-current)과 하위 목록의 펼침(aria-expanded)은 앱 상태가 원천이다(라우터가 거는 값). 작성자가 준 ARIA 를 코어가 덮지 않는다.
// 그래서 React 에서는 시연용 고르기(select)를 켜지 않고, 누르면 앱 상태를 바꾼다(제품의 라우터와 같은 꼴). 미리보기의 data-select 시연과 같은 화면이 된다

/** 미리보기의 「href="#" 링크는 쪽을 옮기지 않는다」 */
function useNoHashJump() {
  useEffect(() => {
    const f = e => { if (e.target.closest && e.target.closest("a[href='#']")) e.preventDefault(); };
    document.addEventListener('click', f);
    return () => document.removeEventListener('click', f);
  }, []);
}

function SidebarNavDemo() {
  useNoHashJump();
  const [cur, setCur] = useState('홈');
  const [projects, setProjects] = useState(true);
  // 지금 쪽이 아니면 null: 작성자가 이 속성을 맡는다고 알린다(undefined 면 코어가 처음 읽은 값을 그대로 둔다)
  const page = name => (cur === name ? 'page' : null);
  const item = (name, ic, extra, weight) => (
    <li><Sidebar.Item href="#" aria-current={page(name)} onClick={() => setCur(name)}>{icon(ic, weight)}<Sidebar.Label>{name}</Sidebar.Label>{extra}</Sidebar.Item></li>
  );
  return (
    <div className="pv-frame">
      <Sidebar>
        <Sidebar.Root aria-label="주 메뉴" data-example="주 메뉴">
          <Sidebar.Brand>서비스 이름</Sidebar.Brand>
          <Sidebar.Group>
            <Sidebar.List>
              {item('홈', 'house', null, 'fill')}
              {item('받은 알림', 'archive', <span className="cherrie-badge cherrie-badge--count">5</span>)}
              {item('내 작업', 'check-square', <Sidebar.Count>12</Sidebar.Count>)}
            </Sidebar.List>
          </Sidebar.Group>
          <Sidebar.Group>
            <Sidebar.GroupLabel>작업 공간</Sidebar.GroupLabel>
            <Sidebar.List>
              <li>
                <Sidebar.Trigger aria-expanded={String(projects)} aria-controls="sb-sub" onClick={() => setProjects(o => !o)}>{icon('folder')}<Sidebar.Label>프로젝트</Sidebar.Label><Sidebar.Chevron /></Sidebar.Trigger>
                <Sidebar.Sub as="ul" id="sb-sub">
                  {['웹사이트 개편', '모바일 앱', '고객 지원'].map(n => <li key={n}><Sidebar.SubItem href="#" aria-current={page(n)} onClick={() => setCur(n)}>{n}</Sidebar.SubItem></li>)}
                </Sidebar.Sub>
              </li>
              {item('멤버', 'users', <Sidebar.Count>8</Sidebar.Count>)}
            </Sidebar.List>
          </Sidebar.Group>
          <Sidebar.Group>
            <Sidebar.GroupLabel>관리</Sidebar.GroupLabel>
            <Sidebar.List>{item('설정', 'gear')}</Sidebar.List>
          </Sidebar.Group>
        </Sidebar.Root>
      </Sidebar>
      <main className="pv-main">
        <h1 id="pv-title">{cur}</h1>
        <p>왼쪽 메뉴의 항목을 눌러 보세요. 선택한 항목이 바뀝니다. 「프로젝트」를 누르면 하위 목록이 접히고 펼쳐집니다.</p>
      </main>
    </div>
  );
}

const MN_HEADS = { '홈': '오늘 할 일', '검색': '최근 검색', '메시지': '안 읽은 메시지', '알림': '새 소식', '내 정보': '계정' };
const MN_TEXTS = { '홈': '아래 탭에서 화면을 고릅니다. 선택한 탭은 같은 선 아이콘의 색이 바뀌고 글자가 굵어집니다.', '검색': '찾을 말을 입력하는 화면입니다.', '메시지': '받은 메시지가 모이는 화면입니다.', '알림': '새 소식이 모이는 화면입니다.', '내 정보': '계정과 설정을 바꾸는 화면입니다.' };

/** 쪽이 많은 메뉴 안의 사이드바 나무(지금 쪽은 고정) */
function HelpTree() {
  const [book, setBook] = useState(true);
  const [pay, setPay] = useState(false);
  return (
    <Sidebar>
      <Sidebar.Root aria-label="도움말 메뉴">
        <Sidebar.Group>
          <Sidebar.GroupLabel>시작</Sidebar.GroupLabel>
          <Sidebar.List>
            <li><Sidebar.Item href="#"><Sidebar.Label>처음 쓰는 분께</Sidebar.Label></Sidebar.Item></li>
            <li><Sidebar.Item href="#"><Sidebar.Label>요금 안내</Sidebar.Label></Sidebar.Item></li>
          </Sidebar.List>
        </Sidebar.Group>
        <Sidebar.Group>
          <Sidebar.GroupLabel>기능</Sidebar.GroupLabel>
          <Sidebar.List>
            <li><Sidebar.Trigger aria-expanded={String(book)} aria-controls="mn-sub-book" onClick={() => setBook(o => !o)}><Sidebar.Label>예약</Sidebar.Label><Sidebar.Count>3</Sidebar.Count><Sidebar.Chevron /></Sidebar.Trigger>
              <Sidebar.Sub as="ul" id="mn-sub-book">
                <li><Sidebar.SubItem href="#">예약 만들기</Sidebar.SubItem></li>
                <li><Sidebar.SubItem href="#" aria-current="page">예약 바꾸기</Sidebar.SubItem></li>
                <li><Sidebar.SubItem href="#">예약 취소</Sidebar.SubItem></li>
              </Sidebar.Sub></li>
            <li><Sidebar.Trigger aria-expanded={String(pay)} aria-controls="mn-sub-pay" onClick={() => setPay(o => !o)}><Sidebar.Label>결제</Sidebar.Label><Sidebar.Count>2</Sidebar.Count><Sidebar.Chevron /></Sidebar.Trigger>
              <Sidebar.Sub as="ul" id="mn-sub-pay">
                <li><Sidebar.SubItem href="#">결제 수단</Sidebar.SubItem></li>
                <li><Sidebar.SubItem href="#">영수증</Sidebar.SubItem></li>
              </Sidebar.Sub></li>
          </Sidebar.List>
        </Sidebar.Group>
      </Sidebar.Root>
    </Sidebar>
  );
}

/** 휴대폰 전체 메뉴의 링크(오른쪽 꺾쇠) */
const menuLink = (name, current) => <li key={name}><MobileMenu.Link href="#" aria-current={current ? 'page' : undefined}>{name}{icon('caret-right')}</MobileMenu.Link></li>;

function MobileNavDemo() {
  useNoHashJump();
  const [cur, setCur] = useState('홈');
  const tab = (name, ic) => (
    <MobileNav.Item href="#" aria-current={cur === name ? 'page' : null} onClick={() => setCur(name)}><MobileNav.Icon>{icon(ic)}</MobileNav.Icon><MobileNav.Label>{name}</MobileNav.Label></MobileNav.Item>
  );
  return (
    <div className="pv-page">
      <p className="pv-cap">눌러 보기 — 아래 탭을 누르면 선택이 바뀌고(아이콘 색과 글자 굵기), 오른쪽 위 단추는 전체 화면 메뉴를 연다</p>
      <div className="pv-phone" data-example="하단 탭과 전체 메뉴">
        <MobileMenu>
          <div className="pv-top cherrie-cluster cherrie-cluster--8 cherrie-cluster--between cherrie-cluster--nowrap"><h1 className="cherrie-heading cherrie-heading--3" id="mn-title">{cur}</h1><MobileMenu.Trigger className="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" data-cherrie-open="mn-menu" aria-label="메뉴 열기">{icon('list')}</MobileMenu.Trigger></div>
          <main className="pv-screen cherrie-stack cherrie-stack--8"><h2 className="cherrie-heading cherrie-heading--2" id="mn-head">{MN_HEADS[cur]}</h2><p className="cherrie-text cherrie-text--muted" id="mn-text">{MN_TEXTS[cur]}</p></main>
          <MobileNav>
            <MobileNav.Root aria-label="하단 메뉴">
              {tab('홈', 'house')}{tab('검색', 'magnifying-glass')}{tab('메시지', 'chat-circle')}{tab('알림', 'bell')}{tab('내 정보', 'user')}
            </MobileNav.Root>
          </MobileNav>
          <MobileMenu.Overlay id="mn-menu" aria-label="전체 메뉴">
            <MobileMenu.Content>
              <MobileMenu.Header><MobileMenu.Title>메뉴</MobileMenu.Title><MobileMenu.CloseIcon data-cherrie-close /></MobileMenu.Header>
              <MobileMenu.Body as="nav" aria-label="전체 메뉴">
                <div>
                  <MobileMenu.GroupLabel>서비스</MobileMenu.GroupLabel>
                  <MobileMenu.List>{menuLink('홈', true)}{menuLink('예약 내역')}{menuLink('결제 수단')}</MobileMenu.List>
                </div>
                <div>
                  <MobileMenu.GroupLabel>도움</MobileMenu.GroupLabel>
                  <MobileMenu.List>{menuLink('자주 묻는 질문')}{menuLink('문의하기')}</MobileMenu.List>
                </div>
              </MobileMenu.Body>
              <MobileMenu.Footer><MobileMenu.Close className="cherrie-btn cherrie-btn--secondary cherrie-btn--lg" data-cherrie-close>로그아웃</MobileMenu.Close></MobileMenu.Footer>
            </MobileMenu.Content>
          </MobileMenu.Overlay>
        </MobileMenu>
      </div>
      <p className="pv-cap">쪽이 많은 메뉴 — 본문 안에 cherrie-sidebar 나무(묶음 머리 · 접히는 하위 목록 · 지금 쪽)를 그대로 둔다. 메뉴를 연 상태 그대로 보인다</p>
      <div className="pv-phone" data-example="쪽이 많은 메뉴">
        <div className="cherrie-mobile-menu__panel" role="group" aria-label="전체 메뉴(열린 상태)">
          <div className="cherrie-mobile-menu__head"><p className="cherrie-mobile-menu__title">도움말</p><button type="button" className="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" aria-label="메뉴 닫기">{icon('x')}</button></div>
          <div className="cherrie-mobile-menu__body"><HelpTree /></div>
        </div>
      </div>
    </div>
  );
}

function TopNavDemo() {
  useNoHashJump();
  const [w, setW] = useState('100%');
  const width = v => ({ type: 'button', className: 'cherrie-btn cherrie-btn--secondary cherrie-btn--sm', 'data-w': v, 'aria-pressed': String(w === v), onClick: () => setW(v) });
  const menuItem = (value, ic, text) => <Menu.Item as="a" href="#" role="menuitem" data-value={value}>{icon(ic)}<Menu.ItemText>{text}</Menu.ItemText></Menu.Item>;
  return (
    <div className="pv-page">
      <div className="pv-bar pv-control" role="group" aria-label="미리보기 폭">
        <p className="pv-cap">눌러 보기 — 폭, 아래로 스크롤하면 그림자가 생긴다</p>
        <button {...width('100%')}>넓게</button>
        <button {...width('390px')}>휴대폰(메뉴 단추)</button>
      </div>
      <div className="pv-device" id="tn-device" data-example="위 막대와 휴대폰 메뉴" style={w === '100%' ? undefined : { width: w }}>
        <MobileMenu>
          <div className="pv-scroll">
            <TopNav>
              <TopNav.Root>
                <TopNav.Inner>
                  <MobileMenu.Trigger className="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-top-nav__toggle" data-cherrie-open="tn-menu" aria-label="메뉴 열기">{icon('list')}</MobileMenu.Trigger>
                  <TopNav.Brand href="#">서비스 이름</TopNav.Brand>
                  <TopNav.Links aria-label="주요 메뉴">
                    <TopNav.Link href="#" aria-current="page">홈</TopNav.Link>
                    <Menu ids={{ content: 'tn-m-prod' }}>
                      <Menu.Anchor>
                        <Menu.Trigger className="cherrie-top-nav__link" data-cherrie="menu" aria-controls="tn-m-prod">제품{icon('caret-down')}</Menu.Trigger>
                        <Menu.Content>
                          {menuItem('reports', 'chart-bar', '보고서')}
                          {menuItem('projects', 'folder', '프로젝트')}
                          {menuItem('members', 'users', '멤버 관리')}
                        </Menu.Content>
                      </Menu.Anchor>
                    </Menu>
                    <TopNav.Link href="#">요금</TopNav.Link>
                    <TopNav.Link href="#">문서</TopNav.Link>
                    <TopNav.Link href="#">고객 지원</TopNav.Link>
                  </TopNav.Links>
                  <TopNav.Actions>
                    <button type="button" className="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" aria-label="검색">{icon('magnifying-glass')}</button>
                    <button type="button" className="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" aria-label="알림">{icon('bell')}</button>
                    <Menu ids={{ content: 'tn-m-user' }}>
                      <Menu.Anchor>
                        <Menu.Trigger className="cherrie-top-nav__avatar" data-cherrie="menu" aria-controls="tn-m-user" aria-label="계정 메뉴"><span className="cherrie-avatar cherrie-avatar--sm" aria-hidden="true">김</span></Menu.Trigger>
                        <Menu.Content align="end">
                          <Menu.Label>김하늘</Menu.Label>
                          {menuItem('profile', 'user', '프로필')}
                          {menuItem('settings', 'gear', '설정')}
                          <Menu.Separator />
                          <Menu.Item role="menuitem" data-value="logout">{icon('sign-out')}<Menu.ItemText>로그아웃</Menu.ItemText></Menu.Item>
                        </Menu.Content>
                      </Menu.Anchor>
                    </Menu>
                  </TopNav.Actions>
                </TopNav.Inner>
              </TopNav.Root>
            </TopNav>
            <div className="pv-body pv-filler">
              <h1>홈</h1>
              <p>이 영역을 아래로 스크롤하면 위 막대 아래에 그림자가 생깁니다. 「제품」과 아바타를 눌러 메뉴를 열어 봅니다.</p>
              <div className="pv-sk"></div><div className="pv-sk"></div><div className="pv-sk"></div><div className="pv-sk"></div><div className="pv-sk"></div>
            </div>
          </div>
          <MobileMenu.Overlay id="tn-menu" aria-label="메뉴">
            <MobileMenu.Content>
              <MobileMenu.Header><MobileMenu.Title>서비스 이름</MobileMenu.Title><MobileMenu.CloseIcon data-cherrie-close /></MobileMenu.Header>
              <MobileMenu.Body as="nav" aria-label="전체 메뉴">
                <MobileMenu.List>{menuLink('홈', true)}{menuLink('제품')}{menuLink('요금')}{menuLink('문서')}{menuLink('고객 지원')}</MobileMenu.List>
              </MobileMenu.Body>
              <MobileMenu.Footer><button type="button" className="cherrie-btn cherrie-btn--secondary cherrie-btn--lg">로그인</button><button type="button" className="cherrie-btn cherrie-btn--primary cherrie-btn--lg">시작하기</button></MobileMenu.Footer>
            </MobileMenu.Content>
          </MobileMenu.Overlay>
        </MobileMenu>
      </div>
    </div>
  );
}

const ORDERS = [
  ['주문을 접수했습니다', '상품 준비가 시작됩니다.'], ['결제를 확인했습니다', '카드 승인이 완료됐습니다.'], ['상품을 준비하고 있습니다', '주문하신 상품을 모으고 있습니다.'],
  ['포장을 완료했습니다', '배송을 위해 포장을 마쳤습니다.'], ['배송을 시작했습니다', '배송 기사님께 전달했습니다.'], ['배송 중입니다', '도착 예정 시간은 오늘 오후입니다.'],
  ['배송을 완료했습니다', '지정한 장소에 전달했습니다.'], ['구매를 확정했습니다', '주문 처리가 완료됐습니다.']
];
const STAGES = ['주문 접수', '결제 확인', '상품 준비', '포장 완료', '배송 시작', '배송 완료'];
function ScrollAreaDemo() {
  const box = useRef(null);
  return (
    <div className="pv-stack">
      <section className="pv-section" data-example="세로 스크롤">
        <h2 className="pv-cap">주문 처리 기록 · 위아래 선으로 남은 내용을 표시한다</h2>
        <div className="pv-box">
          <ScrollArea>
            <ScrollArea.Root id="order-scroll" ref={box} tabIndex={0} aria-label="주문 처리 기록" style={{ '--_max': 'calc(var(--cherrie-control-lg) * 5)' }}>
              {/* 「N일 전」은 글자 노드 하나로 둔다. {i + 1}일 전 은 노드 둘(「1」「일 전」)로 갈려, 리눅스 Chromium 이 노드마다 글자 모양을 따로 잡아
                  미리보기(노드 하나)와 글자 자리가 1px 안쪽으로 어긋난다(macOS 에서는 같게 그린다) */}
              <ul className="cherrie-list cherrie-list--divided">
                {ORDERS.map(([t, d], i) => (
                  <li key={t}><div className="cherrie-list__row"><span className="cherrie-list__body"><span className="cherrie-list__title">{t}</span><span className="cherrie-list__description">{d}</span></span><span className="cherrie-list__meta">{`${i + 1}일 전`}</span></div></li>
                ))}
              </ul>
            </ScrollArea.Root>
          </ScrollArea>
        </div>
        <div className="pv-row">
          <button type="button" id="scroll-top" className="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" onClick={() => { box.current.scrollTop = 0; }}>처음으로 이동</button>
          <button type="button" id="scroll-end" className="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" onClick={() => { box.current.scrollTop = box.current.scrollHeight; }}>마지막으로 이동</button>
        </div>
        <p className="pv-result">영역에 포커스를 두고 방향키나 Page Down으로 이동할 수 있습니다.</p>
      </section>
      <section className="pv-section" data-example="가로 스크롤">
        <h2 className="pv-cap">가로 스크롤 · 시작과 끝에 남은 내용을 표시한다</h2>
        <ScrollArea>
          <ScrollArea.Root orientation="horizontal" tabIndex={0} aria-label="주문 단계" id="step-scroll">
            <div className="pv-wide">{STAGES.map((s, i) => <div className="pv-step" key={s}><span className="cherrie-badge">{i + 1}</span><span>{s}</span></div>)}</div>
          </ScrollArea.Root>
        </ScrollArea>
      </section>
    </div>
  );
}


/* ── 7단계 묶음 D 후속: TableOfContents ── */
// 글 속 코드 칩은 옛 강화 스크립트(code-block.js)가 붙은 뒤 묶는 꼴(cherrie-code-glue)로 미리 그린다.
// 서버가 그린 HTML 을 수화 전에 그 스크립트가 바꾸면 수화가 어긋난다. 이미 묶였으면 스크립트는 두지 않는다
const TOC_SECTIONS = [
  ['toc-color', '색 — 두 층'], ['toc-type', '글자'], ['toc-space', '간격 — 두 단계 리듬'], ['toc-align', '정렬 — 선을 잇는다'], ['toc-shape', '모양 — 모양 하나에 뜻 하나']
];
const tocLinks = n => TOC_SECTIONS.slice(0, n).map(([id, t]) => <li key={id}><Toc.Link href={`#${id}`}>{t}</Toc.Link></li>);

function TocDemo() {
  // 미리보기 「좁은 폭 · 펼침」: 붙은 뒤 연다(Cherrie.get("toc-open").open() 과 같다)
  const openApi = useApiFor('toc-open');
  // 장면이 목차 요소로 API 를 찾는다(미리보기의 첫 목차에는 id 가 없어 이 쪽에서만 단다)
  const mainApi = useApiFor('toc-main');
  useEffect(() => { if (openApi.current) openApi.current.open(); }, []);
  return (
    <div className="pv-stack">
      <section data-example="넓은 폭">
        <div className="pv-cap">넓은 폭 — 본문 옆에 붙어 따라온다. 상자 안을 스크롤하면 지금 절이 바뀐다</div>
        <div className="pv-page" id="toc-scroll">
          <article className="pv-article cherrie-stack cherrie-stack--24">
            <section><h2 className="cherrie-heading cherrie-heading--2" id="toc-color">색 — 두 층</h2><p className="cherrie-text">토큰은 두 층이다. 원시 팔레트(<span className="cherrie-code-glue"><code className="cherrie-code">neutral-*</code>,</span> <span className="cherrie-code-glue"><code className="cherrie-code">brand-*</code>)는</span> 값을 담고, 의미 토큰(<span className="cherrie-code-glue"><code className="cherrie-code">bg</code>,</span> <span className="cherrie-code-glue"><code className="cherrie-code">surface</code>,</span> <span className="cherrie-code-glue"><code className="cherrie-code">text</code>)은</span> 쓰임을 담는다.</p>
              <h3 className="cherrie-heading cherrie-heading--3" id="toc-status">상태 색</h3><p className="cherrie-text">색 하나에 뜻 하나다.</p></section>
            <section><h2 className="cherrie-heading cherrie-heading--2" id="toc-type">글자</h2><p className="cherrie-text">세 역할이다. 제목·큰 숫자는 <span className="cherrie-code-glue"><code className="cherrie-code">font-display</code>,</span> 본문은 <span className="cherrie-code-glue"><code className="cherrie-code">font-sans</code>,</span> 코드는 <span className="cherrie-code-glue"><code className="cherrie-code">font-mono</code>다.</span></p></section>
            <section><h2 className="cherrie-heading cherrie-heading--2" id="toc-space">간격 — 두 단계 리듬</h2><p className="cherrie-text">간격은 <span className="cherrie-code-glue"><code className="cherrie-code">space-*</code>에서</span> 고른다. 원시 px를 새로 만들지 않는다.</p></section>
            <section><h2 className="cherrie-heading cherrie-heading--2" id="toc-align">정렬 — 선을 잇는다</h2><p className="cherrie-text">상단 막대의 제목과 본문의 제목은 같은 세로선에서 시작한다.</p></section>
            <section><h2 className="cherrie-heading cherrie-heading--2" id="toc-shape">모양 — 모양 하나에 뜻 하나</h2><p className="cherrie-text">모서리·높이·테두리가 그 요소가 누르는 것인지 읽는 것인지를 말한다.</p></section>
          </article>
          <Toc apiRef={mainApi} target="toc-scroll" offset={24}>
            <Toc.Root id="toc-main" variant="sticky" data-scroll-target="toc-scroll" data-offset="24" aria-label="이 쪽 목차">
              <Toc.Title>이 쪽 목차</Toc.Title>
              <Toc.List>
                <li><Toc.Link href="#toc-color">색 — 두 층</Toc.Link>
                  <ol className="cherrie-toc__list"><li><Toc.Link href="#toc-status">상태 색</Toc.Link></li></ol></li>
                {tocLinks(5).slice(1)}
              </Toc.List>
            </Toc.Root>
          </Toc>
        </div>
      </section>
      <div className="pv-pair">
        <section className="pv-narrow" data-example="좁은 폭 · 접힘">
          <div className="pv-cap">좁은 폭 — 본문 위의 접힌 단추(cherrie-toc--fold). 누르면 펼쳐진다</div>
          <Toc>
            <Toc.Root variant="fold" aria-label="이 쪽 목차 (접힘)">
              <Toc.Title>이 쪽 목차</Toc.Title>
              <Toc.List>{tocLinks(3)}</Toc.List>
            </Toc.Root>
          </Toc>
        </section>
        <section className="pv-narrow" data-example="좁은 폭 · 펼침">
          <div className="pv-cap">좁은 폭 — 펼친 모습</div>
          <Toc apiRef={openApi}>
            <Toc.Root variant="fold" id="toc-open" aria-label="이 쪽 목차 (펼침)">
              <Toc.Title>이 쪽 목차</Toc.Title>
              <Toc.List>{tocLinks(3)}</Toc.List>
            </Toc.Root>
          </Toc>
        </section>
      </div>
    </div>
  );
}


/* ── MultiSelect ── */
const SKILLS = [['typescript', 'TypeScript', '웹'], ['javascript', 'JavaScript', '웹'], ['python', 'Python'], ['go', 'Go'], ['rust', 'Rust'], ['java', 'Java'],
  ['kotlin', 'Kotlin'], ['swift', 'Swift'], ['sql', 'SQL'], ['graphql', 'GraphQL'], ['docker', 'Docker', '인프라'], ['kubernetes', 'Kubernetes', '인프라']];
const TEAMS = ['디자인', '프론트엔드', '백엔드', '데이터', '제품', '운영', '보안', '고객 지원'];
const teamOptions = () => TEAMS.map((l, i) => <MultiSelect.Option key={i} value={`t${i}`}>{l}</MultiSelect.Option>);

// 자리 글자는 공급자 prop(placeholder)으로 준다. 코어가 고른 것이 있을 때 비우므로, 입력 칸에 직접 주면 작성자 값이 이겨 비워지지 않는다
function MultiSelectDemo() {
  const [skill, setSkill] = useState('');
  const [team, setTeam] = useState('');
  return (
    <>
      <div className="pv-grid">
        <section data-example="많이 고른 칸">
          <div className="pv-cap">눌러 보기 — 다섯 개를 골라 두었다. 칸을 벗어나면 「+2」로 줄어든다.</div>
          <div className="cherrie-field">
            <label className="cherrie-field__label" htmlFor="ms-skill">기술 스택</label>
            <MultiSelect placeholder="기술을 검색합니다" ids={{ input: 'ms-skill' }} name="skills" maxVisible={3} defaultValue={['typescript', 'python', 'go', 'sql', 'docker']}
              onChange={d => setSkill(`고른 값 ${d.values.length}개: ${d.options.map(o => o.label).join(', ')}`)}>
              <MultiSelect.Field id="ms-skill-root" data-cherrie="multi-select">
                <MultiSelect.InputGroup><MultiSelect.Tags><MultiSelect.Input id="ms-skill" aria-describedby="ms-skill-help" /></MultiSelect.Tags></MultiSelect.InputGroup>
                <MultiSelect.Source>{SKILLS.map(([v, l, m]) => <MultiSelect.Option key={v} value={v} data-meta={m}>{l}</MultiSelect.Option>)}</MultiSelect.Source>
              </MultiSelect.Field>
            </MultiSelect>
            <div className="cherrie-field__help" id="ms-skill-help">입력 칸이 비었을 때 Backspace로 마지막 태그를 지웁니다.</div>
          </div>
          <div className="pv-out" id="out-skill" role="status">{skill}</div>
        </section>

        <section data-example="최대 개수">
          <div className="pv-cap">눌러 보기 — 최대 3개. 다 고르면 나머지는 꺼진다.</div>
          <div className="cherrie-field">
            <label className="cherrie-field__label" htmlFor="ms-team">참여 팀</label>
            <MultiSelect placeholder="팀을 고릅니다" ids={{ input: 'ms-team' }} name="teams" max={3} onChange={d => setTeam(d.values.length ? `고른 팀 ${d.values.length}곳` : '')}>
              <MultiSelect.Field id="ms-team-root" data-cherrie="multi-select">
                <MultiSelect.InputGroup><MultiSelect.Tags><MultiSelect.Input id="ms-team" aria-describedby="ms-team-help" /></MultiSelect.Tags></MultiSelect.InputGroup>
                <MultiSelect.Source>{teamOptions()}</MultiSelect.Source>
              </MultiSelect.Field>
            </MultiSelect>
            <div className="cherrie-field__help" id="ms-team-help">최대 3개까지 고를 수 있습니다.</div>
          </div>
          <div className="pv-out" id="out-team" role="status">{team}</div>
        </section>

        <section data-example="오류">
          <div className="pv-cap">오류</div>
          <div className="cherrie-field">
            <label className="cherrie-field__label" htmlFor="ms-err">알림 받을 팀</label>
            <MultiSelect placeholder="팀을 고릅니다" ids={{ input: 'ms-err' }}>
              <MultiSelect.Field id="ms-err-root" data-cherrie="multi-select">
                <MultiSelect.InputGroup><MultiSelect.Tags><MultiSelect.Input id="ms-err" aria-invalid="true" aria-describedby="ms-err-msg" /></MultiSelect.Tags></MultiSelect.InputGroup>
                <MultiSelect.Source>{teamOptions()}</MultiSelect.Source>
              </MultiSelect.Field>
            </MultiSelect>
            <div className="cherrie-field__error" id="ms-err-msg">{icon('warning-circle')}<span>알림 받을 팀을 한 곳 이상 골라 주세요.</span></div>
          </div>
        </section>

        <section data-example="꺼짐 · 읽기 전용">
          <div className="pv-cap">꺼짐 · 읽기 전용</div>
          <div className="pv-stack">
            <div className="cherrie-field">
              <label className="cherrie-field__label" htmlFor="ms-dis">참여 팀</label>
              <MultiSelect placeholder="지금은 고를 수 없습니다" ids={{ input: 'ms-dis' }} defaultValue={['t0', 't2']}>
                <MultiSelect.Field id="ms-dis-root" data-cherrie="multi-select">
                  <MultiSelect.InputGroup><MultiSelect.Tags><MultiSelect.Input id="ms-dis" disabled /></MultiSelect.Tags></MultiSelect.InputGroup>
                  <MultiSelect.Source>{teamOptions()}</MultiSelect.Source>
                </MultiSelect.Field>
              </MultiSelect>
            </div>
            <div className="cherrie-field">
              <label className="cherrie-field__label" htmlFor="ms-ro">참여 팀</label>
              <MultiSelect ids={{ input: 'ms-ro' }} defaultValue={['t1', 't3', 't5', 't6']}>
                <MultiSelect.Field id="ms-ro-root" data-cherrie="multi-select">
                  <MultiSelect.InputGroup><MultiSelect.Tags><MultiSelect.Input id="ms-ro" readOnly /></MultiSelect.Tags></MultiSelect.InputGroup>
                  <MultiSelect.Source>{teamOptions()}</MultiSelect.Source>
                </MultiSelect.Field>
              </MultiSelect>
            </div>
          </div>
        </section>
      </div>
      <div className="pv-pad"></div>
    </>
  );
}

/* ── ToggleButton ── */
// aria-pressed 는 앱 상태가 원천이다(Menu 체크 항목과 같다). 누르면 onChange 로 받아 바꾸고, 켜진 모양 아이콘은 채운 굵기로 그린다
function Toggle({ initial = false, ic, onPressed, children, ...rest }) {
  const [on, setOn] = useState(initial);
  return (
    <ToggleButton onChange={d => { setOn(d.pressed); if (onPressed) onPressed(d.pressed); }}>
      <ToggleButton.Root aria-pressed={String(on)} {...rest}>{ic ? icon(ic, pressedWeight(ic, null, on)) : null}{children}</ToggleButton.Root>
    </ToggleButton>
  );
}

function ToggleButtonDemo() {
  const [fmt, setFmt] = useState({ '기울임': true });
  const [fav, setFav] = useState(false);
  const mark = k => p => setFmt(f => ({ ...f, [k]: p }));
  const out = Object.keys(fmt).filter(k => fmt[k]).join(' · ') || '서식 없음';
  return (
    <div className="pv-stack">
      <section data-example="상태">
        <div className="pv-cap">상태 — 꺼짐 · 켜짐 · 꺼진 단추 · 켜진 채 꺼진 단추 (켜지면 아이콘이 굵게 채워진다)</div>
        <div className="pv-row">
          <Toggle ic="star" className="cherrie-flush-start">즐겨찾기</Toggle>
          <Toggle ic="star" initial>즐겨찾기</Toggle>
          <Toggle ic="star" disabled>즐겨찾기</Toggle>
          <Toggle ic="star" initial disabled>즐겨찾기</Toggle>
        </div>
      </section>
      <section data-example="테두리 변형 · 크기">
        <div className="pv-cap">테두리 변형 · 크기 (작게 · 보통)</div>
        <div className="pv-row">
          <Toggle ic="bell" variant="outline">알림 받기</Toggle>
          <Toggle ic="bell" variant="outline" initial>알림 받기</Toggle>
        </div>
        <div className="pv-row">
          <Toggle size="sm" className="cherrie-flush-start">초안만 보기</Toggle>
          <Toggle>초안만 보기</Toggle>
        </div>
      </section>
      <section data-example="글자 모양">
        <div className="pv-cap">눌러 보기 — 글자 모양 (아이콘만, 이름은 aria-label)</div>
        <div className="pv-row">
          <Toggle ic="text-b" iconOnly className="cherrie-flush-start" aria-label="굵게" data-demo="굵게" onPressed={mark('굵게')} />
          <Toggle ic="text-italic" iconOnly initial aria-label="기울임" data-demo="기울임" onPressed={mark('기울임')} />
          <Toggle ic="text-underline" iconOnly aria-label="밑줄" data-demo="밑줄" onPressed={mark('밑줄')} />
          <span className="pv-out" id="pv-out" aria-live="polite">{out}</span>
        </div>
      </section>
      <section data-example="즐겨찾기">
        <div className="pv-cap">눌러 보기 — 즐겨찾기</div>
        <div className="pv-row">
          <Toggle ic="heart" variant="outline" id="pv-fav" onPressed={setFav}><span id="pv-fav-t">{fav ? '관심 등록됨' : '관심 등록'}</span></Toggle>
        </div>
      </section>
    </div>
  );
}

/* ── ToggleGroup ── */
// 칸의 켜짐(aria-pressed·aria-checked)도 앱 상태가 원천이다. onChange 의 value 로 바꾼다
function ToggleGroupDemo() {
  const [cols, setCols] = useState(['이름', '상태']);
  const [align, setAlign] = useState('왼쪽');
  const [view, setView] = useState('목록');
  const col = v => <ToggleGroup.Item key={v} variant="outline" data-value={v} aria-pressed={String(cols.includes(v))}>{v}</ToggleGroup.Item>;
  const al = (v, label, ic) => <ToggleGroup.Item key={v} iconOnly data-value={v} aria-label={label} aria-checked={String(align === v)}>{icon(ic)}</ToggleGroup.Item>;
  const vw = (v, dis) => <ToggleGroup.Item key={v} size="sm" data-value={v} aria-checked={String(view === v)} disabled={dis}>{v}</ToggleGroup.Item>;
  return (
    <div className="pv-stack">
      <section data-example="여러 개 켜기">
        <div className="pv-cap">여러 개 켜기 (role=group) — 방향키로 옮기고 Space 로 켠다.</div>
        <div className="pv-row">
          <ToggleGroup mode="multiple" onChange={d => setCols(d.value)}>
            <ToggleGroup.Root aria-label="보이는 열" id="pv-multi">{['이름', '상태', '담당자', '마감일'].map(col)}</ToggleGroup.Root>
          </ToggleGroup>
        </div>
        <p className="pv-out" id="pv-multi-out" aria-live="polite">켜진 열: {cols.join(', ') || '없음'}</p>
      </section>
      <section data-example="하나만">
        <div className="pv-cap">하나만 (role=radiogroup) — 글자 정렬</div>
        <div className="pv-row">
          <ToggleGroup mode="single" onChange={d => setAlign(d.value)}>
            <ToggleGroup.Root variant="outline" aria-label="글자 정렬" id="pv-single">
              {al('왼쪽', '왼쪽 정렬', 'text-align-left')}{al('가운데', '가운데 정렬', 'text-align-center')}{al('오른쪽', '오른쪽 정렬', 'text-align-right')}
            </ToggleGroup.Root>
          </ToggleGroup>
        </div>
        <p className="pv-out" id="pv-single-out" aria-live="polite">정렬: {align}</p>
      </section>
      <section data-example="글자 칸 · 꺼진 칸이 있는 묶음">
        <div className="pv-cap">글자 칸 · 꺼진 칸이 있는 묶음</div>
        <div className="pv-row">
          <ToggleGroup mode="single" onChange={d => setView(d.value)}>
            <ToggleGroup.Root variant="outline" aria-label="보기 방식">{vw('목록')}{vw('카드')}{vw('지도', true)}</ToggleGroup.Root>
          </ToggleGroup>
        </div>
      </section>
    </div>
  );
}

/* ── SegmentedControl ── */
// 고르기는 radio 가 원천이다(처음 고른 칸은 defaultChecked). 알약 자리는 헤드리스가 재서 적는다
function Seg({ name, items, label, size, block, onChange, id }) {
  const api = useApiFor(id || name);
  return (
    <SegmentedControl onChange={onChange} apiRef={api}>
      {/* 시험 쪽의 옛 공용 스크립트(legacy.js 의 넘침 가장자리)가 수화 전에 data-overflow-* 를 단다. 그 속성 차이만 넘긴다 */}
      <SegmentedControl.Root aria-label={label} size={size} block={block} id={id} suppressHydrationWarning>
        {items.map(([v, text, ic, dis, aria], i) => (
          <SegmentedControl.Item key={v} iconOnly={!!ic && !text}>
            <SegmentedControl.Input name={name} value={v} defaultChecked={i === 0} disabled={dis} aria-label={aria} />
            {ic ? icon(ic) : null}{text ? <span>{text}</span> : null}
          </SegmentedControl.Item>
        ))}
      </SegmentedControl.Root>
    </SegmentedControl>
  );
}

function SegmentedDemo() {
  const [cycle, setCycle] = useState('월간');
  return (
    <>
      <div className="pv-stack">
        <section data-example="글자만">
          <div className="pv-cap">글자만 — 누르면 알약이 미끄러진다. 방향키도 된다.</div>
          <div className="pv-row">
            <Seg name="cycle" label="청구 주기" id="pv-seg1" onChange={d => setCycle(d.value)} items={[['월간', '월간'], ['연간', '연간'], ['평생', '평생']]} />
            <span className="pv-out" id="pv-seg1-out" aria-live="polite">{cycle}</span>
          </div>
        </section>
        <section data-example="아이콘만 · 작은 크기">
          <div className="pv-cap">아이콘만 (이름은 aria-label) · 작은 크기</div>
          <div className="pv-row">
            <Seg name="view" label="보기 방식" items={[['list', '', 'list-bullets', false, '목록'], ['grid', '', 'squares-four', false, '바둑판']]} />
            <Seg name="seg-align" label="글자 정렬" size="sm" items={[['left', '', 'text-align-left', false, '왼쪽 정렬'], ['center', '', 'text-align-center', false, '가운데 정렬'], ['right', '', 'text-align-right', false, '오른쪽 정렬']]} />
          </div>
        </section>
        <section data-example="아이콘과 글자 · 꺼진 칸">
          <div className="pv-cap">아이콘과 글자 · 꺼진 칸</div>
          <div className="pv-row">
            <Seg name="scope" label="공개 범위" items={[['me', '나만', 'lock-simple'], ['team', '팀', 'users'], ['all', '전체', 'eye', true]]} />
          </div>
        </section>
        <section data-example="한 줄을 채우는 변형">
          <div className="pv-cap">한 줄을 채우는 변형</div>
          <Seg name="term" label="기간" block items={[['7', '7일'], ['30', '30일'], ['90', '90일']]} />
        </section>
      </div>
      <div className="pv-v2-wrap" style={{ padding: '0 0 var(--cherrie-space-24)' }}>
        <section className="pv-v2 pv-v2--narrow" style={{ display: 'grid', gap: 'var(--cherrie-space-8)', marginTop: 'var(--cherrie-gap-section)', minWidth: 0 }} data-example="넘침">
          <p className="pv-cap" style={{ margin: 0 }}>넘침 · 항목이 칸보다 넓으면 옆으로 밀리고, 더 있는 쪽 끝 24px 을 흐린다. 고른 칸 표시는 글꼴이 바뀌어도 칸에 맞는다(ResizeObserver)</p>
          <div style={{ width: '300px', maxWidth: '100%' }}>
            <Seg name="seg-over" label="주문 단계" items={['전체 1,240', '결제 완료 32', '출고 준비 18', '배송 중 54', '배송 완료 1,130', '취소 6'].map((t, i) => [String(i), t])} />
          </div>
        </section>
      </div>
    </>
  );
}

export const demos = { Dialog: DialogDemo, Drawer: DrawerDemoFlat, Menu: MenuDemo, Combobox: ComboboxDemo, ToggleButton: ToggleButtonDemo, ToggleGroup: ToggleGroupDemo, SegmentedControl: SegmentedDemo };
demos.MultiSelect = MultiSelectDemo;

/* ── Select ── */
function SelectField({ id, label, children, ...source }) {
  return (
    <Select ids={{ source: id }} apiRef={useApiFor(id)}>
      <Select.Label className="cherrie-field__label" htmlFor={id}>{label}</Select.Label>
      <Select.Root>
        <Select.Source id={id} {...source}>{children}</Select.Source>
        {icon('caret-down')}
      </Select.Root>
    </Select>
  );
}

function SelectDemo() {
  // 미리보기처럼 마지막 칸은 목록을 연 채로 보인다(초점은 옮기지 않는다)
  useEffect(() => {
    const t = setTimeout(() => { const api = window.CherrieHeadless.get('sel-d'); if (api) api.open({ focus: false, sheet: false }); }, 0);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="pv-col">
      <div className="cherrie-field" data-example="기본">
        <SelectField id="sel-a" label="역할" defaultValue="편집자">
          <Select.Option>관리자</Select.Option>
          <Select.Option>편집자</Select.Option>
          <Select.Option>보기 전용</Select.Option>
        </SelectField>
      </div>

      <div className="cherrie-field" data-example="선택 전 안내 글">
        <SelectField id="sel-b" label="공개 범위" defaultValue="" aria-invalid="true" aria-describedby="sel-b-d">
          <Select.Option value="">선택해 주세요</Select.Option>
          <Select.Option>팀원 전체</Select.Option>
          <Select.Option>초대한 사람만</Select.Option>
        </SelectField>
        <div className="cherrie-field__error" id="sel-b-d">
          {icon('warning-circle')}
          <span>공개 범위를 골라 주세요.</span>
        </div>
      </div>

      <div className="cherrie-field" data-example="설명 붙은 칸">
        <SelectField id="sel-c" label="언어" disabled aria-describedby="sel-c-d">
          <Select.Option>한국어</Select.Option>
        </SelectField>
        <div className="cherrie-field__help" id="sel-c-d">조직 설정을 따릅니다.</div>
      </div>

      <div className="cherrie-field pv-open" data-example="열린 목록">
        <p className="pv-cap">열린 목록: 묶음(optgroup)·꺼진 항목·고른 표시</p>
        <SelectField id="sel-d" label="배송 지역" defaultValue="경기">
          <optgroup label="수도권">
            <Select.Option>서울</Select.Option>
            <Select.Option>경기</Select.Option>
            <Select.Option>인천</Select.Option>
          </optgroup>
          <optgroup label="그 밖">
            <Select.Option>부산</Select.Option>
            <Select.Option disabled>제주(준비 중)</Select.Option>
          </optgroup>
        </SelectField>
      </div>
    </div>
  );
}
demos.Select = SelectDemo;


/* ── ContextMenu ── */
function ContextMenuDemo() {
  const [out, setOut] = useState(null);
  const onSelect = d => setOut([d.target.getAttribute('data-context-target') || '', d.item.textContent.trim()]);
  const row = (name, ic, meta) => (
    <li><ContextMenu.Target className="cherrie-list__row" tabIndex={0} data-context-target={name}><span className="cherrie-list__leading">{icon(ic)}</span><span className="cherrie-list__body"><span className="cherrie-list__title">{name}</span></span><span className="cherrie-list__meta">{meta}</span></ContextMenu.Target></li>
  );
  return (
    <div data-example="파일 목록의 오른쪽 클릭 메뉴">
      <ContextMenu onSelect={onSelect}>
        <div className="pv-col">
          <div className="pv-cap">행에서 오른쪽 단추를 누른다. 키보드는 행에 포커스한 뒤 Shift+F10 이나 메뉴 키, 터치는 0.5초 길게 누르기다.</div>
          <ContextMenu.Trigger as="ul" className="cherrie-list cherrie-list--card" data-cherrie="context-menu" data-context-menu="file-menu" aria-label="파일 목록">
            {row('분기 보고서.pdf', 'file-text', '2.4 MB')}
            {row('디자인 시안', 'folder-open', '12개 항목')}
            {row('회의록 10월.txt', 'file-text', '8 KB')}
          </ContextMenu.Trigger>
          <div className="pv-out" id="pv-out" aria-live="polite">{out ? <><b>{out[0]}</b>{` · ${out[1]}`}</> : '고른 동작이 여기에 표시됩니다.'}</div>
        </div>
        <ContextMenu.Content id="file-menu" aria-label="파일 동작">
          <ContextMenu.Item role="menuitem" data-value="open">{icon('folder-open')}<ContextMenu.ItemText>열기</ContextMenu.ItemText><kbd className="cherrie-kbd">↵</kbd></ContextMenu.Item>
          <ContextMenu.Item role="menuitem" data-value="rename">{icon('pencil-simple')}<ContextMenu.ItemText>이름 바꾸기</ContextMenu.ItemText><kbd className="cherrie-kbd">F2</kbd></ContextMenu.Item>
          <ContextMenu.Item role="menuitem" data-value="copy">{icon('copy')}<ContextMenu.ItemText>복사</ContextMenu.ItemText><kbd className="cherrie-kbd">⌘C</kbd></ContextMenu.Item>
          <ContextMenu.Sub>
            <ContextMenu.Item role="menuitem" aria-haspopup="menu" aria-controls="file-menu-sub">{icon('export')}<ContextMenu.ItemText>다른 이름으로 내보내기</ContextMenu.ItemText>{React.cloneElement(icon('caret-right'), { className: 'cherrie-icon cherrie-context-menu__next' })}</ContextMenu.Item>
            <ContextMenu.SubContent id="file-menu-sub" role="menu" aria-label="내보내기 형식">
              <ContextMenu.Item role="menuitem" data-value="export-pdf"><ContextMenu.ItemText>PDF 문서</ContextMenu.ItemText></ContextMenu.Item>
              <ContextMenu.Item role="menuitem" data-value="export-png"><ContextMenu.ItemText>PNG 이미지</ContextMenu.ItemText></ContextMenu.Item>
              <ContextMenu.Item role="menuitem" data-value="export-txt"><ContextMenu.ItemText>일반 텍스트</ContextMenu.ItemText></ContextMenu.Item>
            </ContextMenu.SubContent>
          </ContextMenu.Sub>
          <ContextMenu.Separator />
          <ContextMenu.Item role="menuitem" tone="danger" data-value="delete">{icon('trash')}<ContextMenu.ItemText>삭제</ContextMenu.ItemText></ContextMenu.Item>
        </ContextMenu.Content>
      </ContextMenu>
    </div>
  );
}


/* ── CommandPalette ── */
const CP_ITEMS = [
  { id: 'recent-settings', group: '최근', name: '프로젝트 설정', hint: '설정', icon: 'gear' },
  { id: 'recent-report', group: '최근', name: '지난주 보고서', hint: '문서', icon: 'file-text' },
  { id: 'page-home', group: '페이지', name: '홈', hint: '대시보드', icon: 'house', kbd: 'G H' },
  { id: 'page-members', group: '페이지', name: '팀원', hint: '멤버 관리', icon: 'users', kbd: 'G M' },
  { id: 'page-alerts', group: '페이지', name: '알림', hint: '받은 알림', icon: 'bell' },
  { id: 'act-new', group: '동작', name: '새 문서 만들기', icon: 'plus', kbd: ['⌘', 'N'] },
  { id: 'act-link', group: '동작', name: '링크 복사', icon: 'link-simple', kbd: ['⌘', 'L'] },
  { id: 'act-theme', group: '동작', name: '테마 바꾸기', icon: 'palette', children: [
    { id: 'theme-light', name: '밝은 테마', icon: 'sun' },
    { id: 'theme-dark', name: '어두운 테마', icon: 'moon' },
    { id: 'theme-system', name: '시스템 설정 따르기', icon: 'gear' }
  ] },
  { id: 'act-logout', group: '동작', name: '로그아웃', icon: 'sign-out' }
];
const cpIcon = (name, cls) => React.cloneElement(icon(name), { className: cls ? `cherrie-icon ${cls}` : 'cherrie-icon' });
function CommandPaletteDemo() {
  const api = useRef(null);
  const [ran, setRan] = useState(null);
  // 장면 시험이 팔레트를 하나 더 붙인다(한 번에 하나만 열림). 바닐라 쪽은 같은 마크업을 문서 끝에 넣는다
  const [second, setSecond] = useState(false);
  useEffect(() => { if (api.current) api.current.setItems(CP_ITEMS); }, []);
  useEffect(() => { window.pvAddPalette = () => setSecond(true); return () => { delete window.pvAddPalette; }; }, []);
  // 검색어 지우기: 입력 칸의 값을 비우고 input 사건을 낸다(미리보기 스크립트와 같은 일)
  const clear = e => {
    const inp = e.currentTarget.closest('dialog').querySelector('input');
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(inp, '');
    inp.dispatchEvent(new Event('input', { bubbles: true }));
    inp.focus();
  };
  const foot = (
    <>
      <span><kbd className="cherrie-kbd">↑</kbd><kbd className="cherrie-kbd">↓</kbd> 이동</span>
      <span><kbd className="cherrie-kbd">↵</kbd> 실행</span>
      <span><kbd className="cherrie-kbd">⌫</kbd> 뒤로</span>
      <span><kbd className="cherrie-kbd">esc</kbd> 닫기</span>
    </>
  );
  const row = (ic, name, hint, keys, sel) => (
    <div className="cherrie-command-palette__item" role="option" aria-selected={sel ? 'true' : 'false'}>{cpIcon(ic, 'cherrie-command-palette__icon')}<span className="cherrie-command-palette__text"><span className="cherrie-command-palette__name">{name}</span><span className="cherrie-command-palette__hint">{hint}</span></span>{keys ? <span className="cherrie-command-palette__keys">{keys.map(k => <kbd key={k} className="cherrie-kbd">{k}</kbd>)}</span> : null}</div>
  );
  return (
    <div className="pv-col">
      <div className="pv-set" data-example="단추와 ⌘K로 열기">
        <div className="pv-cap">눌러 보기 — 단추를 누르거나, 이 프레임을 한 번 누른 뒤 ⌘K (Ctrl+K)를 누르면 열린다.</div>
        <CommandPalette apiRef={api} onRun={d => setRan(d)}>
          <div className="pv-row">
            <CommandPalette.Trigger className="cherrie-btn cherrie-btn--secondary" data-cherrie-open="command-palette">{cpIcon('magnifying-glass')}명령 검색 <kbd className="cherrie-kbd">⌘K</kbd></CommandPalette.Trigger>
            <div className="pv-out" id="pv-out" aria-live="polite">{ran ? <>실행: <b>{ran.item.name}</b>{` (${ran.id})`}</> : '실행한 명령이 여기에 표시됩니다.'}</div>
          </div>
          <CommandPalette.Overlay id="command-palette" data-cherrie="command-palette" aria-label="명령 팔레트">
            <CommandPalette.Content>
              <CommandPalette.Search>
                {cpIcon('magnifying-glass')}
                <CommandPalette.Crumb />
                <CommandPalette.Input placeholder="명령이나 페이지 검색" aria-label="명령이나 페이지 검색" />
              </CommandPalette.Search>
              <CommandPalette.List />
              <CommandPalette.Empty>
                <CommandPalette.EmptyActions className="cherrie-command-palette__empty-actions">
                  <button type="button" className="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" id="pv-cp-clear" onClick={clear}>검색어 지우기</button>
                </CommandPalette.EmptyActions>
              </CommandPalette.Empty>
              <CommandPalette.Footer>{foot}</CommandPalette.Footer>
            </CommandPalette.Content>
          </CommandPalette.Overlay>
        </CommandPalette>
        {second ? (
          <CommandPalette>
            <CommandPalette.Trigger data-cherrie-open="command-palette-2">두 번째 팔레트</CommandPalette.Trigger>
            <CommandPalette.Overlay id="command-palette-2" data-cherrie="command-palette" data-shortcut="off" aria-label="두 번째 팔레트">
              <CommandPalette.Content>
                <CommandPalette.Search>
                  <CommandPalette.Crumb />
                  <CommandPalette.Input placeholder="두 번째 팔레트 검색" aria-label="두 번째 팔레트 검색" />
                </CommandPalette.Search>
                <CommandPalette.List />
                <CommandPalette.Empty />
              </CommandPalette.Content>
            </CommandPalette.Overlay>
          </CommandPalette>
        ) : null}
      </div>
      <div className="pv-set" data-example="열린 모양" data-example-figure {...{ inert: React.version.startsWith('18') ? '' : true }} aria-hidden="true" data-example-note="열린 팔레트를 멈춘 채 그린 그림이다. 따라 쓸 마크업은 「단추와 ⌘K로 열기」 예시다">
        <div className="pv-cap">열린 모양 — 검색어를 넣기 전 첫 목록</div>
        <div className="pv-stage">
          <div className="cherrie-command-palette">
            <div className="cherrie-command-palette__panel" role="dialog" aria-label="명령 팔레트">
              <div className="cherrie-command-palette__search">
                {cpIcon('magnifying-glass')}
                <input className="cherrie-command-palette__input" type="text" placeholder="명령이나 페이지 검색" aria-label="명령이나 페이지 검색" />
              </div>
              <div className="cherrie-command-palette__list" role="listbox" aria-label="명령">
                <div className="cherrie-command-palette__group" role="group" aria-labelledby="cp-s-g1">
                  <div className="cherrie-command-palette__group-label" id="cp-s-g1" role="presentation">최근</div>
                  {row('gear', '프로젝트 설정', '설정', null, true)}
                  {row('file-text', '지난주 보고서', '문서')}
                </div>
                <div className="cherrie-command-palette__group" role="group" aria-labelledby="cp-s-g2">
                  <div className="cherrie-command-palette__group-label" id="cp-s-g2" role="presentation">페이지</div>
                  {row('house', '홈', '대시보드', ['G', 'H'])}
                  {row('users', '팀원', '멤버 관리', ['G', 'M'])}
                </div>
              </div>
              <div className="cherrie-command-palette__foot">{foot}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

demos.ContextMenu = ContextMenuDemo;
demos.CommandPalette = CommandPaletteDemo;

/* ── 목록·선택 묶음 A: List·RowList·TreeList. 본문은 미리보기를 옮긴 list-a.js, 결과 줄과 미리보기 스크립트의 행동만 여기서 잇는다 ── */
import { ListBody, RowListBody, TreeListBody } from './list-a.js';

function ListDemo() {
  const [text, setText] = React.useState({});
  const put = (id, t) => setText(s => ({ ...s, [id]: t }));
  // 미리보기 스크립트와 같은 행동(헤드리스 부품이 아닌 단추·링크)
  React.useEffect(() => {
    const read = document.getElementById('read-notice');
    read.onclick = () => { read.disabled = true; put('notice-detail', '서연님의 알림을 읽음으로 표시했습니다.'); };
    document.getElementById('open-summary').onclick = () => put('notice-detail', '이번 주에는 작업 8개를 완료했습니다.');
    document.querySelector('a[href="#notice-detail"]').onclick = () => put('notice-detail', '발송 일정 문서에 댓글 2개가 등록됐습니다.');
  }, []);
  const on = { 'notice-filter': { onSelect: d => put('filter-result', `${d.option.querySelector('.cherrie-list__title').textContent}을 선택했습니다.`) } };
  return <ListBody on={on} text={text} />;
}

const ROW_PR = { 't-2': [234], 't-3': [236], 't-4': [234], 't-5': [227], 't-6': [227], 't-7': [224], 't-8': [199], 't-9': [199], 't-10': [191, 188, 186, 185] };
function RowListDemo() {
  const [text, setText] = React.useState({});
  const on = {
    'todo-rows': {
      onOpen: d => {
        // 고른 행 표시는 미리보기처럼 화면 쪽 몫이다(헤드리스는 행을 고르지 않는다)
        document.querySelectorAll('.cherrie-row-list__row[aria-selected]').forEach(r => r.removeAttribute('aria-selected'));
        d.row.setAttribute('aria-selected', 'true');
        const pr = ROW_PR[d.key];
        setText({ 'pv-out': '열린 행: ' + d.row.querySelector('.cherrie-row-list__title').textContent + (pr ? ' · PR ' + pr.map(n => '#' + n).join(' ') : '') });
      }
    }
  };
  return <RowListBody on={on} text={text} />;
}

function TreeListDemo() {
  const [text, setText] = React.useState({});
  const put = (id, t) => setText(s => ({ ...s, [id]: t }));
  const on = {
    'project-tree': { onSelect: d => put('tree-result', `${d.item.getAttribute('aria-label')}을 선택했습니다.`) },
    'export-tree': { onCheck: () => put('export-result', `파일 ${document.querySelectorAll('#export-tree [role="treeitem"][aria-checked="true"]:not([aria-expanded])').length}개를 선택했습니다.`) }
  };
  return <TreeListBody on={on} text={text} />;
}

Object.assign(demos, { List: ListDemo, RowList: RowListDemo, TreeList: TreeListDemo });

/* ── Toolbar ── */
// 막대의 칸은 다른 부품의 단추이기도 하다(한 요소를 두 부품이 맡는다). 칸 부위(Toolbar.Item)를 그 부품 부위의 as 로 준다.
// 더보기 단추·메뉴는 Toolbar 코어가 그리고, 그 안의 Menu 는 연결 층이 중첩 부품(명세의 nested)으로 붙인다
import { Toolbar } from '../../../src/react/index.js';

function BarToggle({ label, ic, demo, onPressed }) {
  return <Toggle size="sm" iconOnly ic={ic} aria-label={label} data-demo={demo} onPressed={onPressed} as={Toolbar.Item} />;
}
function BarAlign({ id, onAlign }) {
  const [align, setAlign] = useState('left');
  const it = (v, label, ic) => <ToggleGroup.Item key={v} as={Toolbar.Item} size="sm" iconOnly data-value={v} aria-label={label} aria-checked={String(align === v)}>{icon(ic)}</ToggleGroup.Item>;
  return (
    <ToggleGroup mode="single" onChange={d => { setAlign(d.value); if (onAlign) onAlign(d.value); }}>
      <ToggleGroup.Root aria-label="정렬" id={id}>{it('left', '왼쪽 정렬', 'text-align-left')}{it('center', '가운데 정렬', 'text-align-center')}{it('right', '오른쪽 정렬', 'text-align-right')}</ToggleGroup.Root>
    </ToggleGroup>
  );
}
function BarBody({ label, controls, onPressed, onAlign, alignId, act }) {
  const btn = (name, ic, msg) => <Toolbar.Item key={name} className="cherrie-btn cherrie-btn--ghost cherrie-btn--sm cherrie-btn--icon" aria-label={name} onClick={act ? () => act(msg) : undefined}>{icon(ic)}</Toolbar.Item>;
  const press = k => (onPressed ? p => onPressed(k, p) : undefined);
  return (
    <Toolbar>
      <Toolbar.Root aria-label={label} aria-controls={controls}>
        <Toolbar.Items>
          <Toolbar.Group>
            <BarToggle label="굵게" ic="text-b" demo={onPressed ? 'b' : undefined} onPressed={press('b')} />
            <BarToggle label="기울임" ic="text-italic" demo={onPressed ? 'i' : undefined} onPressed={press('i')} />
            <BarToggle label="밑줄" ic="text-underline" demo={onPressed ? 'u' : undefined} onPressed={press('u')} />
          </Toolbar.Group>
          <Toolbar.Separator />
          <Toolbar.Group><BarAlign id={alignId} onAlign={onAlign} /></Toolbar.Group>
          <Toolbar.Separator />
          <Toolbar.Group>{btn('링크', 'link-simple', '링크를 넣었습니다.')}{btn('이미지', 'image', '이미지를 넣었습니다.')}</Toolbar.Group>
          <Toolbar.Separator />
          <Toolbar.Group>{btn('실행 취소', 'arrow-u-up-left', '실행을 취소했습니다.')}{btn('다시 실행', 'arrow-u-up-right', '다시 실행했습니다.')}</Toolbar.Group>
        </Toolbar.Items>
      </Toolbar.Root>
    </Toolbar>
  );
}

function ToolbarDemo() {
  const [st, setSt] = useState({ b: false, i: false, u: false });
  const [align, setAlign] = useState(null);
  const [log, setLog] = useState('');
  const [width, setWidth] = useState('100%');
  const sample = { fontWeight: st.b ? '700' : '400', fontStyle: st.i ? 'italic' : 'normal', textDecoration: st.u ? 'underline' : 'none' };
  return (
    <div className="pv-stack">
      <section data-example="편집기 도구 막대">
        <div className="pv-cap">편집기 도구 막대 — 방향키 · Home · End 로 옮기고 Tab 은 막대를 한 번에 지나간다.</div>
        <div className="pv-editor">
          <BarBody label="글 서식" controls="editor-text" alignId="pv-align" onPressed={(k, p) => setSt(s => ({ ...s, [k]: p }))} onAlign={setAlign} act={setLog} />
          <div className="pv-editor__text" id="editor-text" style={align ? { textAlign: align } : undefined}><span id="pv-sample" style={sample}>안녕하세요. 이 문장에 서식을 바꿔 보세요.</span></div>
        </div>
        <p className="pv-out" id="pv-log" aria-live="polite">{log}</p>
      </section>
      <section data-example="넘침">
        <div className="pv-cap">넘치면 뒤쪽 묶음이 「더보기」 로 접힌다 — 폭을 줄이면 보인다.</div>
        <div className="pv-control">
          <Seg name="toolbar-width" label="막대 폭" size="sm" items={[['100%', '넓게'], ['300px', '보통'], ['240px', '좁게']]} onChange={d => setWidth(d.value)} />
        </div>
        <div className="pv-resize" id="pv-resize" style={{ width }}>
          <BarBody label="글 서식 (좁은 폭 시연)" />
        </div>
      </section>
    </div>
  );
}
demos.Toolbar = ToolbarDemo;

// data 묶음(7단계)
import { dataDemos } from './demos-data.jsx';
Object.assign(demos, dataDemos({ useApiFor }));
import { codeDemos } from './demos-code.jsx';
Object.assign(demos, codeDemos);
import { chatDemos } from './demos-chat.jsx';
Object.assign(demos, chatDemos);
// 7단계 DataTable: 행은 앱이 코어의 뷰(onView)대로 그린다
import { tableDemos } from './demos-datatable.jsx';
Object.assign(demos, tableDemos);

/* ── 7단계 묶음 B(float): 떠 있는 층·알림 ──
   data-cherrie="tooltip|banner|inline-confirm"·data-confirm-* 도 장면 선택자와 관찰(observe)을 맞추려는 표시다. React 동작에는 쓰이지 않는다 */
import { Popover, Tooltip, Banner, InlineConfirm } from '../../../src/react/index.js';

const checkTick = <span className="cherrie-check__box"><svg className="cherrie-check__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg></span>;

function PopoverDemo() {
  return (
    <div className="pv-col">
      <div className="pv-set" data-example="필터 설정">
        <div className="pv-cap">눌러 보기 — 필터 설정</div>
        <Popover ids={{ content: 'pop-1' }}>
          <Popover.Anchor>
            <Popover.Trigger className="cherrie-btn cherrie-btn--secondary" aria-controls="pop-1">{icon('funnel')}<span className="cherrie-btn__label">필터</span></Popover.Trigger>
            <Popover.Content id="pop-1" aria-labelledby="pop-1-t">
              <Popover.Title id="pop-1-t">필터 설정</Popover.Title>
              <Popover.Body>
                <div className="pv-checks">
                  <label className="cherrie-check"><input type="checkbox" defaultChecked />{checkTick}<span>진행 중인 프로젝트</span></label>
                  <label className="cherrie-check"><input type="checkbox" />{checkTick}<span>보관한 프로젝트</span></label>
                  <label className="cherrie-check"><input type="checkbox" />{checkTick}<span>내가 만든 프로젝트만</span></label>
                </div>
              </Popover.Body>
              <Popover.Footer>
                <Popover.Close className="cherrie-btn cherrie-btn--text cherrie-btn--sm" data-cherrie-close="">초기화</Popover.Close>
                <Popover.Close className="cherrie-btn cherrie-btn--primary cherrie-btn--sm" data-cherrie-close="">적용</Popover.Close>
              </Popover.Footer>
            </Popover.Content>
          </Popover.Anchor>
        </Popover>
      </div>
      <div className="pv-set pv-static" data-example="열린 모양">
        <div className="pv-cap">열린 모양 — 설명만 있는 팝오버</div>
        <div className="cherrie-popover" role="dialog" aria-labelledby="pop-s-t" style={{ width: '280px' }}>
          <h2 className="cherrie-popover__title" id="pop-s-t">보관이란?</h2>
          <div className="cherrie-popover__body">보관한 프로젝트는 목록에서 숨겨지고 읽기만 할 수 있습니다. 언제든 다시 꺼낼 수 있습니다.</div>
        </div>
      </div>
    </div>
  );
}

function TooltipDemo() {
  return (
    <div className="pv-col">
      <div className="pv-set" data-example="아이콘 도움말">
        <div className="pv-cap">아이콘에 마우스를 올리거나 Tab으로 포커스를 옮기면 말풍선이 뜬다. Esc로 닫힌다.</div>
        <div className="pv-tips"><div className="cherrie-cluster cherrie-cluster--32">
          <Tooltip ids={{ tip: 'pv-tip1' }} align="start">
            <Tooltip.Anchor as="span" data-cherrie="tooltip">
              <Tooltip.Trigger className="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-flush-start" aria-label="새 프로젝트">{icon('plus')}</Tooltip.Trigger>
              <Tooltip.Content id="pv-tip1">새 프로젝트</Tooltip.Content>
            </Tooltip.Anchor>
          </Tooltip>
          <Tooltip ids={{ tip: 'pv-tip2' }} side="bottom">
            <Tooltip.Anchor as="span" data-cherrie="tooltip">
              <Tooltip.Trigger className="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" aria-label="검색">{icon('magnifying-glass')}</Tooltip.Trigger>
              <Tooltip.Content id="pv-tip2">검색 <kbd className="cherrie-kbd">K</kbd></Tooltip.Content>
            </Tooltip.Anchor>
          </Tooltip>
          <Tooltip ids={{ tip: 'pv-tip3' }}>
            <Tooltip.Anchor as="span" data-cherrie="tooltip">
              <Tooltip.Trigger className="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" aria-label="도움말">{icon('question')}</Tooltip.Trigger>
              <Tooltip.Content id="pv-tip3">도움말 열기</Tooltip.Content>
            </Tooltip.Anchor>
          </Tooltip>
        </div></div>
      </div>
      <div className="pv-set pv-static" data-example="열린 모양" data-example-figure="" {...{ inert: Number(React.version.split('.')[0]) >= 19 ? true : '' }} aria-hidden="true" data-example-note="켠 말풍선을 멈춘 채 그린 그림이다. 따라 쓸 마크업은 「아이콘 도움말」 예시다">
        <div className="pv-cap">열린 모양 — 위(시작 맞춤) · 아래(단축키 포함)</div>
        <div className="pv-tips"><div className="cherrie-cluster cherrie-cluster--32">
          <span className="cherrie-tooltip-anchor">
            <button type="button" className="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-flush-start" aria-label="새 프로젝트" aria-describedby="tip-new-project">{icon('plus')}</button>
            <span className="cherrie-tooltip" data-align="start" id="tip-new-project" role="tooltip" data-open="">새 프로젝트</span>
          </span>
          <span className="cherrie-tooltip-anchor">
            <button type="button" className="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" aria-label="검색" aria-describedby="tip-search">{icon('magnifying-glass')}</button>
            <span className="cherrie-tooltip" data-side="bottom" id="tip-search" role="tooltip" data-open="">검색 <kbd className="cherrie-kbd">K</kbd></span>
          </span>
        </div></div>
      </div>
    </div>
  );
}

function OneBanner({ id, tone, role, iconName, apiRef, onDismiss, children }) {
  return (
    <Banner apiRef={apiRef} onDismiss={onDismiss}>
      <Banner.Root id={id} tone={tone} role={role} data-cherrie="banner">
        {React.cloneElement(icon(iconName), { className: 'cherrie-icon cherrie-banner__icon' })}
        {children}
        <Banner.Close data-cherrie-close="" />
      </Banner.Root>
    </Banner>
  );
}

function BannerDemo() {
  const [out, setOut] = useState(' ');
  const refs = [useApiFor('pv-b1'), useApiFor('pv-b2'), useApiFor('pv-b3')];
  const onDismiss = d => setOut(`닫음: ${d.banner.id} — 기억은 제품이 맡습니다.`);
  const reset = () => refs.forEach((r, i) => setTimeout(() => { if (r.current) r.current.show(); }, i * 40));
  return (
    <div className="pv-stack">
      <section data-example="여러 개 쌓임">
        <div className="pv-cap">여러 개 쌓임 — 닫기를 누르면 그 띠가 닫히고, 다시 띄우면 위에서 내려온다.</div>
        <div className="pv-page">
          <Banner.Stack id="pv-stack">
            <OneBanner id="pv-b1" tone="brand" role="status" iconName="sparkle" apiRef={refs[0]} onDismiss={onDismiss}>
              <Banner.Text><Banner.Title>체험판이 3일 남았습니다.</Banner.Title> 그 뒤에는 읽기만 할 수 있습니다. <Banner.Link href="#">요금제 보기</Banner.Link></Banner.Text>
              <Banner.Actions><button type="button" className="cherrie-btn cherrie-btn--secondary cherrie-btn--sm">지금 업그레이드</button></Banner.Actions>
            </OneBanner>
            <OneBanner id="pv-b2" tone="warning" role="alert" iconName="warning" apiRef={refs[1]} onDismiss={onDismiss}>
              <Banner.Text><Banner.Title>10월 20일 02:00~04:00 점검이 있습니다.</Banner.Title> 이 시간에는 저장이 되지 않습니다. <Banner.Link href="#">자세히 보기</Banner.Link></Banner.Text>
            </OneBanner>
            <OneBanner id="pv-b3" tone="danger" role="alert" iconName="wifi-slash" apiRef={refs[2]} onDismiss={onDismiss}>
              <Banner.Text><Banner.Title>오프라인입니다.</Banner.Title> 연결되면 바뀐 내용이 자동으로 저장됩니다.</Banner.Text>
              <Banner.Actions><button type="button" className="cherrie-btn cherrie-btn--secondary cherrie-btn--sm">다시 시도</button></Banner.Actions>
            </OneBanner>
          </Banner.Stack>
          <div className="pv-body">페이지 내용이 여기에서 시작합니다.</div>
        </div>
        <div className="pv-row" style={{ marginTop: 'var(--cherrie-space-12)' }}>
          <button type="button" className="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" id="pv-reset" onClick={reset}>모두 다시 띄우기</button>
          <span className="pv-out" id="pv-out" style={{ margin: 0 }} aria-live="polite">{out}</span>
        </div>
      </section>
      <section data-example="상태별">
        <div className="pv-cap">상태별</div>
        <div className="pv-page">
          <Banner.Stack>
            <OneBanner role="status" iconName="info"><Banner.Text>새 기능이 추가되었습니다. <Banner.Link href="#">알아보기</Banner.Link></Banner.Text></OneBanner>
            <OneBanner tone="success" role="status" iconName="check-circle"><Banner.Text>결제가 확인되었습니다. 이제 모든 기능을 쓸 수 있습니다.</Banner.Text></OneBanner>
          </Banner.Stack>
        </div>
      </section>
    </div>
  );
}

function InlineConfirmDemo() {
  const tries = useRef(0);
  const onConfirm = (d, e) => {
    e.preventDefault();
    setTimeout(() => { if (tries.current++ === 0) d.fail('연결을 해제하지 못했습니다. 서버에 닿지 못했습니다 — 잠시 뒤 다시 눌러 주세요.'); else d.done(); }, 900);
  };
  return (
    <div className="pv-box" data-example="삭제 확인" data-example-note="처음 누르면 실패(서버에 닿지 못함), 다시 누르면 성공한다">
      <section className="cherrie-card" aria-labelledby="confirm-title">
        <div className="cherrie-section__header"><h3 className="cherrie-section__title" id="confirm-title">내 Slack 연결</h3></div>
        <dl className="cherrie-metadata cherrie-metadata--horizontal">
          <div className="cherrie-metadata__item"><dt>연결 상태</dt><dd><span className="cherrie-badge cherrie-badge--success"><span className="cherrie-badge__dot"></span>{/* 배지 스크립트가 수화 전에 글자를 감싸므로 감싼 꼴로 둔다 */}<span className="cherrie-badge__text">연결됨</span></span></dd></div>
          <div className="cherrie-metadata__item"><dt>계정</dt><dd>hanul.kim</dd></div>
        </dl>
        <InlineConfirm idleLabel="연결 해제" busyLabel="해제하는 중…" onConfirm={onConfirm}>
          <InlineConfirm.Root id="pv-ic" data-cherrie="inline-confirm">
            <InlineConfirm.Trigger className="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" data-confirm-start="">연결 해제</InlineConfirm.Trigger>
            <InlineConfirm.Content aria-label="연결 해제 확인">
              <InlineConfirm.Text>연결을 해제하면 <b>이 계정의 새 대화는 더 이상 정리되지 않습니다.</b> 이미 정리된 결과는 남습니다.</InlineConfirm.Text>
              <InlineConfirm.Actions>
                <InlineConfirm.Confirm className="cherrie-btn cherrie-btn--danger cherrie-btn--sm" data-confirm-ok="" data-busy-label="해제하는 중…">연결 해제</InlineConfirm.Confirm>
                <InlineConfirm.Cancel className="cherrie-btn cherrie-btn--text cherrie-btn--sm" data-confirm-cancel="">취소</InlineConfirm.Cancel>
              </InlineConfirm.Actions>
            </InlineConfirm.Content>
          </InlineConfirm.Root>
        </InlineConfirm>
      </section>
      <p className="pv-cap">미리보기: 처음 누르면 실패(서버에 닿지 못함), 다시 누르면 성공한다.</p>
    </div>
  );
}

Object.assign(demos, { Popover: PopoverDemo, Tooltip: TooltipDemo, Banner: BannerDemo, InlineConfirm: InlineConfirmDemo });

/* ── 호버 카드·토스트·복사 단추 ──
   data-cherrie="hover-card|toast|copy"·data-copy 도 장면 선택자와 관찰(observe)을 맞추려는 표시다 */
import { HoverCard, Toast, CopyButton } from '../../../src/react/index.js';

const figure = { inert: Number(React.version.split('.')[0]) >= 19 ? true : '' };

function PersonCard({ label, initial, name, meta, href, children }) {
  return (
    <HoverCard.Content role="dialog" aria-label={label}>
      <HoverCard.Header>
        <span className="cherrie-avatar cherrie-avatar--xl" aria-hidden="true">{initial}</span>
        <HoverCard.Who><HoverCard.Name>{name}</HoverCard.Name><HoverCard.Meta>{meta}</HoverCard.Meta></HoverCard.Who>
      </HoverCard.Header>
      <HoverCard.Body>{children}</HoverCard.Body>
      <HoverCard.Footer><a className="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" href={href}>프로필 보기</a></HoverCard.Footer>
    </HoverCard.Content>
  );
}

function HoverCardDemo() {
  return (
    <div className="pv-col">
      <div className="pv-set" data-example="사람 이름 링크">
        <div className="pv-cap">링크에 포인터를 0.5초 올리거나 Tab 으로 포커스하면 카드가 뜬다. 카드로 옮겨도 유지되고, Esc 로 닫는다.</div>
        <div className="cherrie-stack cherrie-stack--16">
          {/* 빈칸과 글자를 한 글자 노드로 둔다. 노드가 갈리면 글자 모양 잡기가 따로 되어 뒤 글자가 반 화소쯤 어긋난다(미리보기는 한 노드) */}
          <p className="cherrie-text">{'이번 분기 일정은 '}
            <HoverCard>
              <HoverCard.Anchor as="span" data-cherrie="hover-card">
                <HoverCard.Trigger as="a" className="cherrie-link" href="#profile-jiwon">@이지원</HoverCard.Trigger>
                <PersonCard label="이지원 프로필 미리보기" initial="이" name="이지원" meta="프로덕트 디자이너" href="#profile-jiwon">디자인 시스템과 온보딩 흐름을 맡고 있습니다. 매주 수요일에 디자인 리뷰를 엽니다.</PersonCard>
              </HoverCard.Anchor>
            </HoverCard>
            {' 님이 정리했고, 검토는 아래 담당자가 맡습니다.'}</p>
          <div className="cherrie-cluster cherrie-cluster--12 cherrie-cluster--nowrap cherrie-text cherrie-text--sm cherrie-text--muted">
            <span>검토 담당</span>
            <HoverCard>
              <HoverCard.Anchor as="span" data-cherrie="hover-card">
                <HoverCard.Trigger as="a" className="cherrie-avatar cherrie-avatar--lg" href="#profile-seojun" aria-label="박서준 프로필">박</HoverCard.Trigger>
                <PersonCard label="박서준 프로필 미리보기" initial="박" name="박서준" meta="프론트엔드 엔지니어" href="#profile-seojun">컴포넌트 라이브러리와 접근성 점검을 맡고 있습니다.</PersonCard>
              </HoverCard.Anchor>
            </HoverCard>
          </div>
        </div>
      </div>
      <div className="pv-set pv-static" data-example="열린 모양" data-example-figure="" {...figure} aria-hidden="true" data-example-note="뜬 카드를 멈춘 채 그린 그림이다. 따라 쓸 마크업은 「사람 이름 링크」 예시다">
        <div className="pv-cap">열린 모양 — 사람 카드</div>
        <div className="cherrie-hover-card" role="dialog" aria-label="이지원 프로필 미리보기">
          <span className="cherrie-hover-card__head">
            <span className="cherrie-avatar cherrie-avatar--xl" aria-hidden="true">이</span>
            <span className="cherrie-hover-card__who"><span className="cherrie-hover-card__name">이지원</span><span className="cherrie-hover-card__meta">프로덕트 디자이너</span></span>
          </span>
          <span className="cherrie-hover-card__body">디자인 시스템과 온보딩 흐름을 맡고 있습니다. 매주 수요일에 디자인 리뷰를 엽니다.</span>
          <span className="cherrie-hover-card__foot"><a className="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" href="#profile-jiwon">프로필 보기</a></span>
        </div>
      </div>
    </div>
  );
}

function ToastFigure({ tone, iconName, title, text, action }) {
  return (
    <div className={`cherrie-toast cherrie-toast--${tone}`}>
      {icon(iconName)}
      <div className="cherrie-toast__body"><div className="cherrie-toast__title">{title}</div>{text && <div className="cherrie-toast__text">{text}</div>}{action && <button type="button" className="cherrie-toast__action">{action}</button>}</div>
      <button type="button" className="cherrie-toast__close" aria-label="닫기">{icon('x')}</button>
    </div>
  );
}

function ToastDemo() {
  const api = useApiFor('toast-region');
  const sendFailed = () => api.current.show({
    tone: 'danger', title: '메시지를 보내지 못했습니다', text: '연결을 확인한 뒤 다시 시도해 주세요.',
    action: { label: '되돌리기', onClick() { api.current.show({ tone: 'success', title: '되돌렸습니다' }); } }
  });
  return (
    <Toast apiRef={api}>
      <div className="pv-col">
        <div className="pv-set" data-example="종류별 토스트">
          <div className="pv-cap">단추를 누르면 오른쪽 아래에 토스트가 뜬다. 성공·안내는 5초 뒤에 닫히고, 오류는 직접 닫는다.</div>
          <div className="pv-row">
            <Toast.Trigger className="cherrie-btn cherrie-btn--secondary" data-cherrie-toast='{"tone":"success","title":"저장했습니다"}'>저장</Toast.Trigger>
            <button type="button" className="cherrie-btn cherrie-btn--secondary" id="pv-err" onClick={sendFailed}>전송</button>
            <Toast.Trigger className="cherrie-btn cherrie-btn--secondary" data-cherrie-toast='{"tone":"info","title":"새 버전이 있습니다","text":"새로 고치면 최신 화면으로 바뀝니다."}'>안내</Toast.Trigger>
          </div>
        </div>
        <div className="pv-set pv-static" data-example="모양" data-example-figure="" {...figure} aria-hidden="true" data-example-note="뜬 토스트를 멈춘 채 그린 그림이다. 토스트는 마크업으로 두지 않고 `Cherrie.get('toast-region').show()` 나 `data-cherrie-toast` 단추로 띄운다">
          <div className="pv-cap">모양 — 성공 · 안내 · 오류(되돌리기 단추)</div>
          <div className="cherrie-stack cherrie-stack--8" style={{ width: 'min(380px, 100%)' }}>
            <ToastFigure tone="success" iconName="check-circle" title="저장했습니다" />
            <ToastFigure tone="info" iconName="info" title="새 버전이 있습니다" text="새로 고치면 최신 화면으로 바뀝니다." />
            <ToastFigure tone="danger" iconName="warning-circle" title="메시지를 보내지 못했습니다" text="연결을 확인한 뒤 다시 시도해 주세요." action="되돌리기" />
          </div>
        </div>
      </div>
      <Toast.Region id="toast-region" data-cherrie="toast" />
    </Toast>
  );
}

const copyBtn = size => `cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--${size}`;

function CopyName({ children, copy, copied }) {
  return (
    <CopyButton copy={copy} copied={copied}>
      <CopyButton.Text>
        <CopyButton.Target as="code" className="cherrie-code">{children}</CopyButton.Target>
        <CopyButton.Button className={copyBtn('xs')} data-cherrie="copy" data-copy={copy} />
      </CopyButton.Text>
    </CopyButton>
  );
}

function CopyButtonDemo() {
  return (
    <div className="pv-stack">
      <section data-example="이름 옆">
        <div className="pv-cap">이름 옆 (cherrie-btn--xs) — 누르면 복사된다</div>
        <div className="pv-row">
          <CopyName copy="--cherrie-border-subtle">--cherrie-border-subtle</CopyName>
          <CopyName>cherrie-btn--key</CopyName>
        </div>
      </section>
      <section data-example="표의 이름 칸">
        <div className="pv-cap">표의 이름 칸</div>
        <div className="cherrie-table-wrap">
          <table className="cherrie-table">
            <caption className="cherrie-sr-only">선 토큰</caption>
            <thead><tr><th scope="col">토큰</th><th scope="col" className="cherrie-table__primary">쓰임</th></tr></thead>
            <tbody>
              <tr><td className="cherrie-table__nowrap"><CopyName copy="--cherrie-border">border</CopyName></td><td>바깥 틀과 열 머리 아래 선</td></tr>
              <tr><td className="cherrie-table__nowrap"><CopyName copy="--cherrie-border-subtle">border-subtle</CopyName></td><td>묶음 안 행 사이와 목록 구분선</td></tr>
            </tbody>
          </table>
        </div>
      </section>
      <section data-example="명령 한 줄">
        <div className="pv-cap">명령 한 줄 (cherrie-btn--sm, data-copy-target)</div>
        <div className="pv-row">
          <CopyButton label="명령 복사">
            <CopyButton.Text>
              <CopyButton.Target as="code" className="cherrie-code" id="cmd">python3 scripts/check_spacing.py --root ./src</CopyButton.Target>
              <CopyButton.Button className={copyBtn('sm')} data-cherrie="copy" aria-label="명령 복사" />
            </CopyButton.Text>
          </CopyButton>
        </div>
      </section>
      <section data-example="복사한 뒤">
        <div className="pv-cap">복사한 뒤 (data-copied)</div>
        <div className="pv-row">
          <CopyName copy="--cherrie-page-gutter" copied>--cherrie-page-gutter</CopyName>
        </div>
      </section>
    </div>
  );
}

Object.assign(demos, { HoverCard: HoverCardDemo, Toast: ToastDemo, CopyButton: CopyButtonDemo });

/* ── 7단계 float: 하단 시트 ── */
import { BottomSheet } from '../../../src/react/index.js';
import { particle } from '../../../src/headless/core/text.js';

const SHARE_TARGETS = [
  ['링', '링크 복사'], ['메', '메일'], ['메', '메시지'], ['메', '메모'], ['캘', '캘린더'], ['파', '파일로 저장'], ['인', '인쇄'],
  ['이', '이지원'], ['박', '박서준'], ['김', '김하늘'], ['최', '최민재'], ['정', '정유진'], ['한', '한도윤'], ['오', '오세아'],
  ['강', '강태양'], ['윤', '윤서아'], ['임', '임주원'], ['송', '송지호'], ['문', '문채원'], ['배', '배현우']
];

function SheetCheck({ label, checked }) {
  return (
    <label className="cherrie-check">
      <input type="checkbox" defaultChecked={checked} />
      <span className="cherrie-check__box">
        <svg className="cherrie-check__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
        <svg className="cherrie-check__dash" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12" /></svg>
      </span>
      <span>{label}</span>
    </label>
  );
}

/** React 는 뿌리에 data-snap 을 쓰지 않는다(작성자 prop 이 코어가 적는 값을 덮는다). 처음 단계는 defaultSnap, 제어는 snap·onSnapChange */
function BottomSheetDemo() {
  const share = useApiFor('share');
  const [out, setOut] = React.useState('고른 곳이 여기에 표시됩니다.');
  return (
    <>
      <div className="pv-cap pv-control" style={{ textAlign: 'center' }}>손잡이를 끌어 올리면 전체, 내리면 닫힌다. 손잡이를 누르면 높이가 바뀐다. 창을 768px 이상으로 넓히면 「보기 설정」은 가운데 상자가 된다.</div>
      <div className="pv-stage">
        <BottomSheet apiRef={share}>
          <div className="pv-body">
            <BottomSheet.Trigger className="cherrie-btn cherrie-btn--primary" data-cherrie-open="share">{icon('export')}공유하기</BottomSheet.Trigger>
            <BottomSheetView />
            <div className="pv-out" id="pv-out" aria-live="polite">{out}</div>
          </div>
          <BottomSheet.Root id="share" data-cherrie="bottom-sheet" aria-labelledby="share-title">
            <BottomSheet.Content>
              <BottomSheet.Grabber />
              <BottomSheet.Header>
                <BottomSheet.Title id="share-title">공유하기</BottomSheet.Title>
                <BottomSheet.CloseIcon data-cherrie-close />
              </BottomSheet.Header>
              <BottomSheet.Body>
                <ul className="cherrie-list" id="share-list">
                  {SHARE_TARGETS.map(([a, t]) => (
                    <li key={t}>
                      <button type="button" className="cherrie-list__row" onClick={() => { setOut(`${particle(t, '으로/로')} 공유했습니다.`); share.current.close(); }}>
                        <span className="cherrie-list__leading"><span className="cherrie-avatar cherrie-avatar--sm" aria-hidden="true">{a}</span></span>
                        <span className="cherrie-list__body"><span className="cherrie-list__title">{t}</span></span>
                      </button>
                    </li>
                  ))}
                </ul>
              </BottomSheet.Body>
            </BottomSheet.Content>
          </BottomSheet.Root>
        </BottomSheet>
      </div>
    </>
  );
}

/**
 * 넓은 화면에서 가운데 상자가 되는 시트. 여는 단추가 같은 공급자 안에 있어야 해서 뿌리도 가운데 정렬한 .pv-body 안에 그린다.
 * 미리보기는 뿌리가 .pv-body 밖이라, 물려받는 가운데 정렬을 뿌리에서 되돌린다
 */
function BottomSheetView() {
  return (
    <BottomSheet>
      <BottomSheet.Trigger className="cherrie-btn cherrie-btn--secondary" data-cherrie-open="view">보기 설정</BottomSheet.Trigger>
      <BottomSheet.Root id="view" variant="adaptive" data-cherrie="bottom-sheet" aria-labelledby="view-title" style={{ textAlign: 'start' }}>
        <BottomSheet.Content>
          <BottomSheet.Grabber />
          <BottomSheet.Header>
            <BottomSheet.Title id="view-title">보기 설정</BottomSheet.Title>
            <BottomSheet.CloseIcon data-cherrie-close />
          </BottomSheet.Header>
          <BottomSheet.Body>
            <div className="pv-opt">
              <SheetCheck label="완료한 항목 보이기" checked />
              <SheetCheck label="담당자 이름 보이기" />
              <BottomSheet.Close className="cherrie-btn cherrie-btn--primary" data-cherrie-close>적용</BottomSheet.Close>
            </div>
          </BottomSheet.Body>
        </BottomSheet.Content>
      </BottomSheet.Root>
    </BottomSheet>
  );
}

Object.assign(demos, { BottomSheet: BottomSheetDemo });

/* ── 7단계 float: 넘침 목록 ── */
import { OverflowList, Slider } from '../../../src/react/index.js';

/**
 * React 는 원본 항목을 옮기지 않는다. 코어가 정한 개수(onCountChange)를 받아 앞 count 개는 Track 에, 나머지는 PanelList 에 그린다.
 * 처음에는 모두 Track 에 둔다(폭을 재야 하므로)
 */
function Overflow({ id, max: initialMax, items, render }) {
  const [count, setCount] = React.useState(items.length);
  // 시범 쪽 장면은 루트의 data-max 를 바꾼다. React 는 옵션을 prop 으로 받으므로 그 변화를 상태로 옮겨 「작성자가 prop 을 바꾼 것」으로 다시 그린다
  const [max, setMax] = React.useState(initialMax);
  const root = React.useRef(null);
  React.useEffect(() => {
    const el = root.current;
    if (!el) return undefined;
    const mo = new MutationObserver(() => setMax(el.getAttribute('data-max') ?? undefined));
    mo.observe(el, { attributes: true, attributeFilter: ['data-max'] });
    return () => mo.disconnect();
  }, []);
  const item = (x, i) => <OverflowList.Item key={i}>{render(x)}</OverflowList.Item>;
  return (
    <OverflowList max={max} count={count} onCountChange={setCount}>
      <OverflowList.Root ref={root} id={id} data-cherrie="overflow-list" data-max={max}>
        <OverflowList.Track>
          {items.slice(0, count).map(item)}
          <OverflowList.More />
        </OverflowList.Track>
        <OverflowList.Panel>
          <OverflowList.PanelList>{items.slice(count).map((x, i) => item(x, count + i))}</OverflowList.PanelList>
        </OverflowList.Panel>
      </OverflowList.Root>
    </OverflowList>
  );
}

const TOPICS = ['기획', '디자인 검토', '개발', '문서 작성', '고객 지원', '운영', '번역', '접근성 검토'];
const PEOPLE = [['서', '서연'], ['도', '도윤'], ['지', '지우'], ['하', '하준'], ['수', '수아'], ['민', '민준']];
const ORDER_STAGES = ['전체', '결제 완료', '출고 준비', '배송 중', '배송 완료', '취소', '환불'];
const tag = t => <span className="cherrie-tag">{t}</span>;
const avatar = sm => ([a, n]) => <span className={`cherrie-avatar${sm ? ' cherrie-avatar--sm' : ''}`} role="img" aria-label={n}>{a}</span>;
const stage = t => <button type="button" className="cherrie-tag cherrie-tag--filter" aria-pressed={t === '전체' ? 'true' : 'false'}>{t}</button>;

function OverflowListDemo() {
  const wrap = React.useRef(null);
  return (
    <>
      <div className="pv-stack">
        <section className="pv-section" data-example="프로젝트 분류">
          <h2 className="pv-cap">프로젝트 분류 · 폭에 맞춰 나머지를 접는다</h2>
          {/* 넓이 조절 막대는 React Slider 부품(입력 부품 묶음). 값이 바뀌면 목록 감싸개의 폭을 바꾼다 */}
          <Slider unit="%" min="35" max="100" defaultValue={70} onValueChange={v => { wrap.current.style.width = `${v}%`; }}>
            <Slider.Root>
              <Slider.Header>
                <Slider.Label htmlFor="overflow-width">목록 너비</Slider.Label>
                <Slider.Value htmlFor="overflow-width" />
              </Slider.Header>
              <Slider.Input id="overflow-width" />
            </Slider.Root>
          </Slider>
          <div id="overflow-wrap" ref={wrap} style={{ width: '70%' }}>
            <Overflow id="topic-overflow" items={TOPICS} render={tag} />
          </div>
          <p className="pv-result">+N 단추를 누르면 나머지 분류를 확인합니다. Esc로 닫을 수 있습니다.</p>
        </section>
        <section className="pv-section" data-example="담당자">
          <h2 className="pv-cap">담당자 · 최대 3명까지 표시</h2>
          <Overflow id="people-overflow" max="3" items={PEOPLE} render={avatar(false)} />
          <p className="pv-result">원래 항목을 그대로 옮겨 이름과 동작을 유지합니다.</p>
        </section>
      </div>
      <div className="pv-v2-wrap" style={{ padding: '0 0 var(--cherrie-space-24)' }}>
        <section className="pv-v2 pv-v2--narrow" style={{ display: 'grid', gap: 'var(--cherrie-space-8)', marginTop: 'var(--cherrie-gap-section)', minWidth: 0 }} data-example="+N 모양">
          <p className="pv-cap" style={{ margin: 0 }}>+N 은 옆 항목 모양을 따른다 · 칩 줄은 칩(줄 높이·모서리 8), 태그 줄은 태그(22px·모서리 4), 아바타 줄은 원. 테두리는 모두 control-border</p>
          <div style={{ display: 'grid', gap: 'var(--cherrie-space-12)', width: '300px', maxWidth: '100%' }}>
            <div className="cherrie-filter-bar" role="group" aria-label="주문 단계">
              <div className="cherrie-filter-bar__group"><Overflow items={ORDER_STAGES} render={stage} /></div>
            </div>
            <Overflow items={TOPICS.slice(0, 7)} render={tag} />
            <div style={{ width: '120px' }}><Overflow items={PEOPLE} render={avatar(true)} /></div>
          </div>
        </section>
      </div>
    </>
  );
}

Object.assign(demos, { OverflowList: OverflowListDemo });
// 7단계 묶음 D(탐색·쪽 틀)
Object.assign(demos, { Tabs: TabsDemo, Accordion: AccordionDemo, Stepper: StepperDemo, Pagination: PaginationDemo });
Object.assign(demos, { SidebarNav: SidebarNavDemo, MobileNav: MobileNavDemo, TopNav: TopNavDemo, ScrollArea: ScrollAreaDemo });
Object.assign(demos, { TableOfContents: TocDemo });
// 입력 부품 묶음(0.2 7단계 input)의 쪽. tools/react/pages/input/<부품>.jsx
Object.assign(demos, inputDemos);

/* ── FilterBar ── */
// components/FilterBar/preview.html 과 같은 마크업. 칩은 묶음마다 하나만 눌린다(미리보기 예시 스크립트와 같다)
import { FilterBar, CherrieRoot } from '../../../src/react/index.js';

/** @param {{ items: Array<[string, string?]>, dflt?: boolean }} props */
function FilterChips({ items, dflt = true }) {
  const [on, setOn] = useState(0);
  return items.map(([t, n], i) => (
    <button key={t} type="button" className="cherrie-tag cherrie-tag--filter" aria-pressed={String(i === on)} data-default={dflt && i === 0 ? '' : undefined} onClick={() => setOn(i)}>
      {t}{n !== undefined ? <>{' '}<span className="cherrie-tag__n">{n}</span></> : null}
    </button>
  ));
}

const FbExport = () => <button type="button" className="cherrie-btn cherrie-btn--secondary cherrie-btn--sm">{icon('export')}<FilterBar.ActionLabel>내보내기</FilterBar.ActionLabel></button>;

/** 시험 장면이 window.pvAddFilterControls 로 더하는 묶음(선택 상자·체크 칸·슬라이더·MultiSelect). 바닐라 쪽 마크업과 같다 */
function FilterControls() {
  return (
    <FilterBar.Group aria-label="조건" data-narrow="sheet">
      <FilterBar.Label>조건</FilterBar.Label>
      <select aria-label="창고" defaultValue="전체 창고"><option>전체 창고</option><option>서울</option><option>부산</option></select>
      <label className="cherrie-checkbox"><input type="checkbox" aria-label="재고 있음만" /> 재고 있음만</label>
      <input type="range" min="0" max="100" defaultValue="50" aria-label="최소 금액" />
      <MultiSelect placeholder="택배사" ids={{ input: 'fb-ms' }}>
        <MultiSelect.Field id="fb-ms-root" data-cherrie="multi-select">
          <MultiSelect.InputGroup><MultiSelect.Tags><MultiSelect.Input id="fb-ms" aria-label="택배사" /></MultiSelect.Tags></MultiSelect.InputGroup>
          <MultiSelect.Source>{[['c0', '한진'], ['c1', '우체국'], ['c2', '로젠']].map(([v, l]) => <MultiSelect.Option key={v} value={v}>{l}</MultiSelect.Option>)}</MultiSelect.Source>
        </MultiSelect.Field>
      </MultiSelect>
    </FilterBar.Group>
  );
}

function FilterBarDemo() {
  const [extra, setExtra] = useState(false);
  useEffect(() => { window.pvAddFilterControls = () => ReactDOM.flushSync(() => setExtra(true)); return () => { delete window.pvAddFilterControls; }; }, []);
  return (
    <div className="pv-stack">
      <section data-example="찾기 · 거르기 · 동작">
        <div className="pv-cap">찾기 · 거르기 ←16→ … 동작은 오른쪽 끝</div>
        <FilterBar>
          <FilterBar.Root aria-label="할 일 도구">
            <FilterBar.Search>{icon('magnifying-glass')}<input className="cherrie-input cherrie-input--sm" type="search" placeholder="제목으로 찾기" aria-label="할 일 찾기" /></FilterBar.Search>
            <FilterBar.Group className="cherrie-tag-group" aria-label="상태로 거르기" data-narrow="sheet">
              <FilterChips items={[['전체', '83'], ['진행 중', '12'], ['막힘', '29']]} />
            </FilterBar.Group>
            <FilterBar.Actions><FbExport /></FilterBar.Actions>
          </FilterBar.Root>
        </FilterBar>
      </section>
      <section data-example="정렬 구분선">
        <div className="pv-cap">거르기와 정렬을 세로선으로 더 가른다</div>
        <div className="cherrie-filter-bar" role="group" aria-label="기획서 도구">
          <div className="cherrie-tag-group cherrie-filter-bar__group" role="group" aria-label="거르기">
            <FilterChips items={[['전체'], ['막힘 있음'], ['P0 있음']]} />
          </div>
          <hr className="cherrie-filter-bar__sep" aria-orientation="vertical" />
          <div className="cherrie-tag-group cherrie-filter-bar__group" role="group" aria-label="정렬">
            <span className="cherrie-filter-bar__label">정렬</span>
            <FilterChips items={[['기본'], ['막힘순']]} dflt={false} />
          </div>
          <div className="cherrie-filter-bar__actions"><button type="button" className="cherrie-btn cherrie-btn--text cherrie-btn--sm">조건 지우기</button><button type="button" className="cherrie-btn cherrie-btn--secondary cherrie-btn--sm">내보내기</button></div>
        </div>
      </section>
      <section data-example="390px 틀">
        <div className="pv-cap">390px 틀 — 첫 줄에 [검색 칸][필터 N][동작 아이콘]만 남는다. 「필터」를 누르면 칩이 아래 시트로 옮겨 간다</div>
        {/* 「주문 도구」는 CherrieRoot 안, 「할 일 도구」는 밖이다. 두 시트 모두 document.body 로 포털한다 */}
        <CherrieRoot>
        <div className="pv-narrow">
          <FilterBar>
            <FilterBar.Root aria-label="주문 도구">
              <FilterBar.Search>{icon('magnifying-glass')}<input className="cherrie-input cherrie-input--sm" type="search" placeholder="주문 찾기" aria-label="주문 찾기" /></FilterBar.Search>
              <FilterBar.Group className="cherrie-tag-group" aria-label="상태" data-narrow="sheet">
                <FilterChips items={[['전체', '412'], ['결제 완료', '38'], ['배송 준비', '21'], ['배송 중', '57'], ['배송 완료', '270'], ['취소', '14'], ['반품', '12']]} />
              </FilterBar.Group>
              <FilterBar.Group className="cherrie-tag-group" aria-label="결제 수단" data-narrow="sheet">
                <FilterBar.Label>결제 수단</FilterBar.Label>
                <FilterChips items={[['전체'], ['카드'], ['계좌 이체'], ['간편 결제']]} />
              </FilterBar.Group>
              {extra ? <FilterControls /> : null}
              <FilterBar.Actions><FbExport /></FilterBar.Actions>
            </FilterBar.Root>
          </FilterBar>
        </div>
        </CherrieRoot>
      </section>
    </div>
  );
}
demos.FilterBar = FilterBarDemo;
