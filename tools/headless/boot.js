/* 시범 화면의 시작: 헤드리스 코어 명세 전부를 바닐라 연결 층에 붙인다.
   window.CherrieHeadless.get(요소나 id) 로 명령형 API(open, close, setOptions…)를 얻는다. */
import { specs } from "../../src/headless/core/index.js";
import { start } from "../../src/headless/vanilla/index.js";
import { decorate } from "./glue.js";

window.CherrieHeadless = start(specs, { decorate });
document.documentElement.setAttribute("data-headless-ready", "");
