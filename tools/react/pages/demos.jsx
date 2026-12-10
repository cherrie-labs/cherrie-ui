// 스타일 입힌 React 부품(src/react, 생성물)으로 지금 미리보기(components/<부품>/preview.html)의 본문을 그대로 옮긴 쪽.
// 장면 시험(tools/headless/scenarios.mjs)이 미리보기와 같은 선택자로 누르도록 id·data-* 속성도 미리보기와 같게 둔다.
// data-cherrie-open·data-cherrie-close 는 React 에서 동작에 쓰이지 않는다. 장면의 선택자를 맞추려는 표시일 뿐이다.
import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { Dialog, Drawer, Menu, Combobox, icon } from '../../../src/react/index.js';
// 7단계 묶음 D(탐색·쪽 틀)
import { Tabs, Accordion, Stepper, Pagination } from '../../../src/react/index.js';
import { Sidebar, MobileNav, MobileMenu, TopNav, ScrollArea } from '../../../src/react/index.js';
import { TableOfContents as Toc } from '../../../src/react/index.js';

const { useState, useRef, useEffect } = React;

/** 장면 시험이 명령형 API 를 부를 수 있게(window.CherrieHeadless.get(id)) id 별로 모아 둔다 */
const apis = {};
// 요소를 주면 그 요소의 id 로 찾는다(장면이 목차 요소를 넘긴다)
if (typeof window !== 'undefined') window.CherrieHeadless = { get: x => { const id = typeof x === 'string' ? x : x && x.id; return (apis[id] && apis[id].current) || null; } };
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
                  <div suppressHydrationWarning className="cherrie-segmented cherrie-segmented--sm" data-cherrie="segmented" role="radiogroup" aria-label="미리보기 폭"><span className="cherrie-segmented__thumb" aria-hidden="true"></span><label className="cherrie-segmented__item"><input className="cherrie-segmented__input" type="radio" name="dlg-full-w" value="wide" defaultChecked /><span>넓게</span></label><label className="cherrie-segmented__item"><input className="cherrie-segmented__input" type="radio" name="dlg-full-w" value="390" /><span>390</span></label></div>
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

export const demos = { Dialog: DialogDemo, Drawer: DrawerDemoFlat, Menu: MenuDemo, Combobox: ComboboxDemo };
// 7단계 묶음 D(탐색·쪽 틀)
Object.assign(demos, { Tabs: TabsDemo, Accordion: AccordionDemo, Stepper: StepperDemo, Pagination: PaginationDemo });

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

Object.assign(demos, { SidebarNav: SidebarNavDemo, MobileNav: MobileNavDemo, TopNav: TopNavDemo, ScrollArea: ScrollAreaDemo });

/* ── 7단계 묶음 D 후속: TableOfContents ── */
// 글 속 코드 칩은 옛 강화 스크립트(code-block.js)가 붙은 뒤 묶는 꼴(cherrie-code-glue)로 미리 그린다.
// 서버가 그린 HTML 을 수화 전에 그 스크립트가 바꾸면 수화가 어긋난다. 이미 묶였으면 스크립트는 두지 않는다
const TOC_SECTIONS = [
  ['toc-color', '색 — 두 층'], ['toc-type', '글자'], ['toc-space', '간격 — 두 단계 리듬'], ['toc-align', '정렬 — 선을 잇는다'], ['toc-shape', '모양 — 모양 하나에 뜻 하나']
];
const tocLinks = n => TOC_SECTIONS.slice(0, n).map(([id, t]) => <li key={id}><Toc.Link href={`#${id}`}>{t}</Toc.Link></li>);

function TocDemo() {
  // 미리보기 「좁은 폭 · 펼침」: 붙은 뒤 연다(옛 Cherrie.toc.open("toc-open"))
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

Object.assign(demos, { TableOfContents: TocDemo });
