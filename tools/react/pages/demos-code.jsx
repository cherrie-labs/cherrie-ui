// data 묶음(7단계)의 React 시범: CodeBlock. 미리보기(components/CodeBlock/preview.html)의 본문을 스타일 입힌 React 부품으로 옮겼다.
// 줄 나누기는 디자인 층의 codeLines(src/design/code-lines.js)가, 복사·펼치기는 헤드리스 코어가 한다.
// 조작부의 data-cherrie-part 는 바닐라 그리기(src/js/code-block.js)가 다는 것과 같다. 장면 시험이 같은 선택자로 누르고 읽는다.
import * as React from 'react';
import { CodeBlock, icon, codeLines } from '../../../src/react/index.js';

const { useMemo, useState, useRef, useId, useLayoutEffect } = React;
// 서버 그리기에서는 useLayoutEffect 가 경고를 내므로 브라우저에서만 쓴다
const useIsoLayoutEffect = typeof window === 'undefined' ? React.useEffect : useLayoutEffect;

/** 같은 줄이면 같은 { __html }. React 는 객체가 바뀌면 같은 글자라도 innerHTML 을 다시 쓴다 */
function useLineHtml(lines) {
  return useMemo(() => lines.map(l => ({ __html: l.html })), [lines]);
}

/**
 * @param {{ file?: string, lang?: string, highlight?: string, diff?: boolean, numbered?: boolean, wrapLines?: boolean, maxHeight?: number, children: string }} p
 */
function Block({ file, lang = '', highlight, diff = false, numbered, wrapLines, maxHeight, children }) {
  const d = useMemo(() => codeLines({ source: children, lang, diff, highlight }), [children, lang, diff, highlight]);
  const html = useLineHtml(d.lines);
  const pre = useRef(null);
  const preId = useId();
  // 펼칠 만큼 긴지는 그린 뒤에 잰다(바닐라 그리기와 같은 기준: 최대 높이 + 2px)
  const [collapsible, setCollapsible] = useState(false);
  useIsoLayoutEffect(() => {
    if (maxHeight && pre.current && pre.current.scrollHeight > maxHeight + 2) setCollapsible(true);
  }, [maxHeight]);
  const style = { '--_digits': String(d.digits), ...(maxHeight ? { '--_max': `${maxHeight}px` } : {}) };
  return (
    <CodeBlock collapsible={collapsible}>
      <CodeBlock.Root numbered={numbered} wrapLines={wrapLines} style={style} data-cherrie="code-block"
        data-file={file} data-lang={lang || undefined} data-highlight={highlight} data-diff={diff ? '' : undefined}
        data-max-height={maxHeight} data-collapsible={collapsible ? '' : undefined}>
        <CodeBlock.Head>
          {file ? <CodeBlock.File>{file}</CodeBlock.File> : null}
          {d.label ? <CodeBlock.Lang>{d.label}</CodeBlock.Lang> : null}
          <CodeBlock.Copy data-cherrie-part="copy">
            <CodeBlock.CopyIcon>{icon('copy')}{icon('check')}</CodeBlock.CopyIcon>
            <CodeBlock.CopyLabel data-cherrie-part="copy-label" />
          </CodeBlock.Copy>
        </CodeBlock.Head>
        <CodeBlock.Body>
          {/* 가로 넘침 표시(data-overflow-*)는 아직 옛 00-core 의 넘침 감시가 수화 전에 pre 에 단다. 넘침 감시가 코어 효과로 오면 suppressHydrationWarning 을 걷는다 */}
          <CodeBlock.Code suppressHydrationWarning ref={pre} id={collapsible ? preId : undefined} tabIndex={0} role="region" aria-label={`${file || d.label || '코드'} 코드`}>
            <code className={lang ? `language-${d.lang}` : undefined}>
              {d.lines.map((l, i) => (
                <CodeBlock.Line key={i} data-diff={l.diff} data-hl={l.hl ? '' : undefined} dangerouslySetInnerHTML={html[i]} />
              ))}
            </code>
          </CodeBlock.Code>
        </CodeBlock.Body>
        <CodeBlock.Status data-cherrie-part="status" />
        {collapsible ? (
          <CodeBlock.More>
            <CodeBlock.Expand data-cherrie-part="expand" aria-controls={preId}>
              <CodeBlock.ExpandLabel data-cherrie-part="expand-label" />{icon('caret-down')}
            </CodeBlock.Expand>
          </CodeBlock.More>
        ) : null}
      </CodeBlock.Root>
    </CodeBlock>
  );
}

const LONG = `curl --fail --silent --show-error --location --header "Authorization: Bearer $TOKEN" --header "Content-Type: application/json" --data '{"ref":"main","environment":"staging"}' https://api.example.com/v1/deployments
echo "배포 요청을 보냈습니다"`;

function CodeBlockDemo() {
  return (
    <div className="pv-col">
      <div className="pv-set" data-example="줄 번호와 줄 강조">
        <div className="pv-cap">줄 번호 + 줄 강조(3, 5-7) · 복사 단추를 누르면 코드가 복사된다</div>
        <Block numbered file="cart.js" lang="javascript" highlight="3,5-7">{`// 장바구니 합계를 구한다
function total(items, coupon) {
  const sum = items.reduce((acc, item) => {
    return acc + item.price * item.qty;
  }, 0);
  const discount = coupon ? Math.round(sum * coupon.rate) : 0;
  return { sum, discount, pay: sum - discount };
}

console.log(total([{ price: 12900, qty: 2 }], { rate: 0.1 }));`}</Block>
      </div>

      <div className="pv-set" data-example="언어별 칠하기">
        <div className="pv-cap">CSS · Python · Bash · JSON</div>
        <Block file="button.css" lang="css">{`.cherrie-btn:focus-visible {
  outline: 2px solid var(--cherrie-focus-ring);
  outline-offset: 2px;
}
@media (min-width: 768px) {
  .cherrie-btn--block { width: auto; }
}`}</Block>
        <Block file="report.py" lang="python">{`from dataclasses import dataclass

@dataclass
class Order:
    id: int
    amount: float

def paid(orders: list[Order]) -> float:
    """결제 완료 금액의 합"""
    return sum(o.amount for o in orders if o.amount > 0)`}</Block>
        <Block lang="bash">{`# 의존성을 설치하고 개발 서버를 연다
cd my-app && npm install
export PORT=3000
npm run dev -- --port "$PORT"`}</Block>
        <Block file="response.json" lang="json">{`{
  "id": 20481,
  "status": "paid",
  "items": [{ "sku": "A-100", "qty": 2 }],
  "coupon": null
}`}</Block>
      </div>

      <div className="pv-set" data-example="diff">
        <div className="pv-cap">diff — 줄 앞 + / - 에 따라 바탕이 칠해진다</div>
        <Block numbered diff file="cart.js" lang="javascript">{`@@ -1,5 +1,6 @@
 function total(items) {
-  let sum = 0;
-  for (const i of items) sum += i.price;
+  const sum = items.reduce((a, i) => a + i.price * i.qty, 0);
+  if (sum < 0) throw new Error("합계가 음수입니다");
   return sum;
 }`}</Block>
      </div>

      <div className="pv-set" data-example="긴 줄">
        <div className="pv-cap">긴 줄 — 기본은 가로 스크롤, <code className="cherrie-code">cherrie-code-block--wrap</code> 은 줄바꿈</div>
        <Block numbered file="deploy.sh" lang="bash">{LONG}</Block>
        <Block wrapLines file="deploy.sh" lang="bash">{LONG}</Block>
      </div>

      <div className="pv-set" data-example="최대 높이">
        <div className="pv-cap">최대 높이(160px)를 넘으면 「펼치기」</div>
        <Block numbered file="routes.js" lang="javascript" maxHeight={160}>{`const routes = [
  { path: "/", name: "home" },
  { path: "/orders", name: "orders" },
  { path: "/orders/:id", name: "order-detail" },
  { path: "/customers", name: "customers" },
  { path: "/customers/:id", name: "customer-detail" },
  { path: "/reports", name: "reports" },
  { path: "/reports/:id", name: "report-detail" },
  { path: "/settings", name: "settings" },
  { path: "/settings/members", name: "members" },
  { path: "/settings/billing", name: "billing" },
  { path: "/help", name: "help" },
];

export default routes;`}</Block>
      </div>

      <div className="pv-set" data-example="인라인 코드">
        <div className="pv-cap">인라인 코드</div>
        <p className="pv-text">주문 번호는 <code className="cherrie-code">order_id</code> 로 넘기고, 실패하면 <code className="cherrie-code">retry()</code> 를 한 번만 부릅니다.</p>
      </div>

      <div className="pv-set" data-example="라이브러리 없이">
        <div className="pv-cap">라이브러리 없이(칠하지 않음) — 번호·복사는 그대로</div>
        <Block numbered file="memo.txt" lang="nohighlight">{`highlight.js 가 없거나 언어를 모르면
글자는 칠하지 않고 그대로 둡니다.`}</Block>
      </div>
    </div>
  );
}

export const codeDemos = { CodeBlock: CodeBlockDemo };
