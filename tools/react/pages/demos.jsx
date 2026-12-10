// 스타일 입힌 React 부품(src/react, 생성물)으로 지금 미리보기(components/<부품>/preview.html)의 본문을 그대로 옮긴 쪽.
// 장면 시험(tools/headless/scenarios.mjs)이 미리보기와 같은 선택자로 누르도록 id·data-* 속성도 미리보기와 같게 둔다.
// data-cherrie-open·data-cherrie-close 는 React 에서 동작에 쓰이지 않는다. 장면의 선택자를 맞추려는 표시일 뿐이다.
import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { Dialog, Drawer, Menu, Combobox, icon } from '../../../src/react/index.js';

const { useState, useRef, useEffect } = React;

/** 장면 시험이 명령형 API 를 부를 수 있게(window.CherrieHeadless.get(id)) id 별로 모아 둔다 */
const apis = {};
if (typeof window !== 'undefined') window.CherrieHeadless = { get: id => (apis[id] && apis[id].current) || null };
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

export const demos = { Dialog: DialogDemo, Drawer: DrawerDemoFlat, Menu: MenuDemo, Combobox: ComboboxDemo };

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
        <div className="pv-set pv-static" data-example="모양" data-example-figure="" {...figure} aria-hidden="true" data-example-note="뜬 토스트를 멈춘 채 그린 그림이다. 토스트는 마크업으로 두지 않고 `Cherrie.toast.show()` 나 `data-cherrie-toast` 단추로 띄운다">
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
import { OverflowList } from '../../../src/react/index.js';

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
const STAGES = ['전체', '결제 완료', '출고 준비', '배송 중', '배송 완료', '취소', '환불'];
const tag = t => <span className="cherrie-tag">{t}</span>;
const avatar = sm => ([a, n]) => <span className={`cherrie-avatar${sm ? ' cherrie-avatar--sm' : ''}`} role="img" aria-label={n}>{a}</span>;
const stage = t => <button type="button" className="cherrie-tag cherrie-tag--filter" aria-pressed={t === '전체' ? 'true' : 'false'}>{t}</button>;

function OverflowListDemo() {
  const wrap = React.useRef(null);
  const [width, setWidth] = React.useState(70);
  return (
    <>
      <div className="pv-stack">
        <section className="pv-section" data-example="프로젝트 분류">
          <h2 className="pv-cap">프로젝트 분류 · 폭에 맞춰 나머지를 접는다</h2>
          <div className="cherrie-slider" data-cherrie="slider" data-unit="%">
            <div className="cherrie-slider__head">
              <label className="cherrie-slider__label" htmlFor="overflow-width">목록 너비</label>
              <output className="cherrie-slider__value" htmlFor="overflow-width">{`${width}%`}</output>
            </div>
            {/* 슬라이더는 아직 옛 바닐라 스크립트가 맡아 수화 전에 aria-valuetext·--_p 를 쓴다. 그 속성의 어긋남은 React 가 고칠 일이 아니다 */}
            <input suppressHydrationWarning className="cherrie-slider__input" id="overflow-width" type="range" min="35" max="100" defaultValue="70"
              onInput={e => { setWidth(e.currentTarget.value); wrap.current.style.width = `${e.currentTarget.value}%`; }} />
          </div>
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
              <div className="cherrie-filter-bar__group"><Overflow items={STAGES} render={stage} /></div>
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
