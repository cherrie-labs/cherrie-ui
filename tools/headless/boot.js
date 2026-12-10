/* 시범 화면의 시작: 헤드리스 코어 명세 전부를 바닐라 연결 층에 붙인다. 디자인 꾸미기는 부위 대응표(src/partmap)를 읽는 디자인 묶음이 맡는다.
   window.CherrieHeadless.get(요소나 id) 로 명령형 API(open, close, setOptions…)를 얻는다. */
import { specs, config } from "../../src/headless/core/index.js";
import { start } from "../../src/headless/vanilla/index.js";
import { createDecorator } from "../../src/design/decorate.js";
import { partmap } from "../../src/design/partmap.js";

// 양성 대조(시험 전용): ?drop=<부품>.<부위> 면 대응표에서 그 부위의 클래스를 지운다. 견주기의 클래스 자국이 이를 잡아야 한다
const drop = new URLSearchParams(location.search).get("drop");
if (drop) {
  const [c, p] = drop.split(".");
  if (partmap[c] && partmap[c].parts[p]) partmap[c].parts[p].class = null;
}

// 대응표의 아이콘 등록부에 없는 아이콘(옵션의 data-icon 등)은 옛 아이콘 런타임(legacy.js 의 Cherrie.icon)에서 받는다
const iconSource = (name, weight) => {
  const art = window.Cherrie && window.Cherrie.icon ? window.Cherrie.icon(name, { weight }) : null;
  return art ? art.innerHTML : null;
};
// 옛 전역 설정(legacy.js 의 Cherrie.config)의 기준 시각을 헤드리스 설정으로 잇는다(함수면 불러서). 옮기는 동안 앱은 옛 API 를 그대로 쓴다
config({ now: () => { const v = window.Cherrie && window.Cherrie.config ? window.Cherrie.config().now : null; return typeof v === "function" ? v() : v; } });
window.CherrieHeadless = start(specs, { decorate: createDecorator({ iconSource }) });
document.documentElement.setAttribute("data-headless-ready", "");
// 켜진 ToggleButton 의 아이콘 굵기는 디자인 몫이다(헤드리스는 aria-pressed 만 바꾼다)
import("../../src/design/pressed-icons.js").then(m => m.followPressedIcons(document, (name, weight) => iconSource(name, weight)));
