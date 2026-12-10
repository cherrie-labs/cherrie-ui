/* Diagram render — Mermaid 문법(흐름도·상태도·시퀀스의 일부)을 읽어 Diagram 규칙대로 그린다.
   머메이드 라이브러리를 쓰지 않는다. 글을 읽어(파서) → 자리를 잡고(흐름도·상태도는 ELK, 시퀀스는 직접 계산) →
   Diagram 컴포넌트와 같은 클래스의 인라인 SVG 를 만든다. 색은 클래스가 칠하므로 밝음·어두움을 그대로 따라간다.
   지원 밖이거나 읽지 못하면 null 을 돌려 호출자가 Mermaid 렌더로 넘기게 한다.
   ELK(elkjs)는 무거워서 흐름도·상태도를 처음 그릴 때만 불러온다. */
(() => {
  "use strict";

  const NS = "http://www.w3.org/2000/svg";
  const ELK_URL = "https://cdn.jsdelivr.net/npm/elkjs@0.9.3/lib/elk.bundled.js";
  const MAX_NODES = 9, MAX_EDGES = 12;
  const MARGIN = 24;      // 그림 바깥 여백(4의 배수)
  const LABEL_GAP = 8;    // 선과 라벨 마스크 사이(6~10)
  const NAME_SIZE = 13;   // 노드 이름 글자 크기
  const LINE_H = 20;      // 노드 이름 줄 높이
  let uid = 0;
  let lastReason = "";

  /* ───────────── 작은 도구 ───────────── */
  function up4(n) { return Math.ceil(n / 4 - 1e-9) * 4; }
  function rd4(n) { return Math.round(n / 4) * 4; }
  function fail(why) { const e = new Error(why); e.unsupported = true; throw e; }

  /* 넓은 글자(한글·한자·전각)는 1em, 그 밖은 0.6em */
  function isWide(cp) {
    return (cp >= 0x1100 && cp <= 0x11ff) || (cp >= 0x2e80 && cp <= 0xa4cf) || (cp >= 0xac00 && cp <= 0xd7a3) ||
      (cp >= 0xf900 && cp <= 0xfaff) || (cp >= 0xfe30 && cp <= 0xfe6f) || (cp >= 0xff00 && cp <= 0xff60) ||
      (cp >= 0xffe0 && cp <= 0xffe6) || cp >= 0x1f300;
  }
  function textW(s, size) {
    let w = 0;
    Array.from(String(s)).forEach(ch => { w += (isWide(ch.codePointAt(0)) ? 1 : 0.6) * size; });
    return w;
  }
  /* 시퀀스 틀 꼬리표의 너비: 원문 그대로 mono 11px 글자 폭에 좌우 6씩 */
  function tagW(op) { return Math.max(36, up4(textW(op, 11) + 12)); }
  function hasWide(s) { return Array.from(String(s)).some(ch => ch.codePointAt(0) > 0x7f); }

  const ENT = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'", "&nbsp;": " " };
  /* 라벨 글: 따옴표·<br>·태그·엔티티를 걷어 줄 배열로 */
  function cleanLines(raw) {
    let s = String(raw == null ? "" : raw).trim();
    if (/^"[\s\S]*"$/.test(s)) s = s.slice(1, -1);
    s = s.replace(/^`([\s\S]*)`$/, "$1");
    s = s.replace(/<br\s*\/?>/gi, "\n").replace(/<\/?[a-z][^>]*>/gi, "");
    s = s.replace(/&(amp|lt|gt|quot|nbsp);|&#39;/g, m => ENT[m] || m);
    s = s.replace(/#(\d+);/g, (m, n) => String.fromCodePoint(+n));
    const lines = s.split("\n").map(l => l.trim()).filter(l => l);
    return lines.length ? lines : [""];
  }
  function oneLine(lines) { return lines.join(" "); }

  /* 긴 이름은 두 줄 이상으로 접는다(공백에서 먼저, 없으면 글자 단위) */
  function wrapLines(lines, maxW, size) {
    const out = [];
    lines.forEach(line => {
      if (textW(line, size) <= maxW) { out.push(line); return; }
      let cur = "";
      const tokens = line.split(/(\s+)/);
      tokens.forEach(tok => {
        Array.from(tok).forEach((ch, i, arr) => {
          const wide = isWide(ch.codePointAt(0));
          const test = cur + ch;
          if (textW(test, size) > maxW && cur.trim()) {
            if (!wide && /\s/.test(ch)) { out.push(cur.trim()); cur = ""; return; }
            out.push(cur.trim()); cur = /\s/.test(ch) ? "" : ch;
          } else cur = test;
        });
      });
      if (cur.trim()) out.push(cur.trim());
    });
    return out.length ? out : [""];
  }

  /* ───────────── 전처리 ───────────── */
  function preprocess(source) {
    let text = String(source == null ? "" : source).replace(/\r\n?/g, "\n").replace(/^﻿/, "");
    const fm = /^\s*---\n([\s\S]*?)\n---\s*(\n|$)/.exec(text);
    let title = "";
    if (fm) {
      const t = /^\s*title\s*:\s*(.+)$/m.exec(fm[1]);
      if (t) title = t[1].trim().replace(/^["']|["']$/g, "");
      text = text.slice(fm[0].length);
    }
    return { text, title };
  }

  function stripComment(line) {
    if (/^\s*%%\{/.test(line)) return line; // init 지시문은 따로 센다
    return line.replace(/^\s*%%.*$/, "");
  }

  /* 한 줄의 ; 구분(괄호·따옴표 밖) */
  function splitStatements(line) {
    const out = [];
    let cur = "";
    let depth = 0;
    let q = false;
    let i;
    let ch;
    for (i = 0; i < line.length; i++) {
      ch = line.charAt(i);
      if (ch === '"') q = !q;
      if (!q) {
        if (ch === "[" || ch === "(" || ch === "{") depth++;
        else if (ch === "]" || ch === ")" || ch === "}") depth = Math.max(0, depth - 1);
      }
      if (ch === ";" && !q && depth === 0) { out.push(cur); cur = ""; } else cur += ch;
    }
    out.push(cur);
    return out.map(s => s.trim()).filter(s => s);
  }

  const ID = "[A-Za-z0-9_\\u00C0-\\uFFFF]+";

  /* accTitle / accDescr 를 모은다. 한 줄 형태와 { } 여러 줄 형태 */
  function takeAcc(lines) {
    const acc = { title: "", descr: "" };
    const out = [];
    let i = 0;
    let m;
    while (i < lines.length) {
      const l = lines[i];
      if ((m = /^\s*accTitle\s*:\s*(.*)$/.exec(l))) { acc.title = m[1].trim(); i++; continue; }
      if ((m = /^\s*accDescr\s*:\s*(.*)$/.exec(l))) { acc.descr = m[1].trim(); i++; continue; }
      if ((m = /^\s*accDescr\s*\{\s*(.*)$/.exec(l))) {
        const buf = [], first = m[1];
        if (/\}\s*$/.test(first)) { buf.push(first.replace(/\}\s*$/, "")); i++; }
        else {
          if (first) buf.push(first);
          i++;
          while (i < lines.length && !/\}/.test(lines[i])) { buf.push(lines[i].trim()); i++; }
          if (i < lines.length) { buf.push(lines[i].replace(/\}.*$/, "").trim()); i++; }
        }
        acc.descr = buf.join(" ").replace(/\s+/g, " ").trim();
        continue;
      }
      out.push(l); i++;
    }
    return { acc, lines: out };
  }

  /* ───────────── 흐름도 파서 ───────────── */
  function newModel(kind, dir) {
    return { kind, dir: dir || "TB", nodes: [], byId: {}, edges: [], groups: [], ignored: [], accTitle: "", accDescr: "" };
  }
  function noteIgnored(m, what) { if (!m.ignored.includes(what)) m.ignored.push(what); }

  function ensureNode(m, id, group) {
    let n = m.byId[id];
    if (!n) {
      n = { id, shape: "rect", lines: [id], focal: false, group: null };
      m.byId[id] = n; m.nodes.push(n);
    }
    if (!n.group && group) n.group = group;
    return n;
  }

  const SHAPES = [
    ["(((", null], ["[(", "store", ")]"], ["([", "terminal", "])"], ["((", "circle", "))"],
    ["[[", null], ["{{", null], ["[/", null], ["[\\", null],
    ["[", "rect", "]"], ["(", "round", ")"], ["{", "diamond", "}"]
  ];

  function parseChain(m, str, group) {
    let pos = 0;
    function rest() { return str.slice(pos); }
    function skip() { while (pos < str.length && /\s/.test(str.charAt(pos))) pos++; }

    function readNode() {
      skip();
      let r = rest();
      const mm = new RegExp(`^(${ID})`).exec(r);
      if (!mm) fail(`노드 이름을 읽지 못함: ${r.slice(0, 20)}`);
      const ref = { id: mm[1], shape: null, lines: null, cls: "" };
      pos += mm[1].length;
      r = rest();
      if (r.charAt(0) === ">" || r.indexOf("@{") === 0) fail("지원하지 않는 노드 모양");
      let i, t = null;
      for (i = 0; i < SHAPES.length; i++) if (r.indexOf(SHAPES[i][0]) === 0) { t = SHAPES[i]; break; }
      if (t) {
        if (!t[1]) fail(`지원하지 않는 노드 모양 ${t[0]}`);
        pos += t[0].length;
        r = rest();
        let content;
        if (r.charAt(0) === '"') {
          const q = r.indexOf('"', 1);
          if (q < 0) fail("따옴표가 닫히지 않음");
          content = r.slice(0, q + 1);
          pos += q + 1; skip();
          if (rest().indexOf(t[2]) !== 0) fail("노드 닫는 기호 없음");
          pos += t[2].length;
        } else {
          const e = r.indexOf(t[2]);
          if (e < 0) fail("노드 닫는 기호 없음");
          content = r.slice(0, e);
          pos += e + t[2].length;
        }
        ref.shape = t[1];
        ref.lines = cleanLines(content);
      }
      const c = /^:::([\w-]+)/.exec(rest());
      if (c) { ref.cls = c[1]; pos += c[0].length; }
      return ref;
    }
    function readGroup() {
      const g = [readNode()];
      for (;;) {
        skip();
        if (str.charAt(pos) === "&") { pos++; g.push(readNode()); } else break;
      }
      return g;
    }
    function readEdge() {
      skip();
      const r = rest();
      let mm;
      if (!r) return null;
      if (/^<(-|=)/.test(r) || /^(--|==)[ox](\s|$)/.test(r) || /^[-=]{1,}[ox]\s/.test(r)) fail("지원하지 않는 연결 끝 모양");
      if (/^~~~/.test(r)) { pos += r.match(/^~+/)[0].length; return { hidden: true }; }
      let label = "", style = "solid", arrow = true;
      if ((mm = /^--\s+(.+?)\s+(-->|---)/.exec(r))) { label = mm[1]; arrow = mm[2] === "-->"; }
      else if ((mm = /^-\.\s+(.+?)\s+(\.->|\.-)/.exec(r))) { label = mm[1]; style = "dotted"; arrow = mm[2] === ".->"; }
      else if ((mm = /^==\s+(.+?)\s+(==>|===)/.exec(r))) { label = mm[1]; style = "thick"; arrow = mm[2] === "==>"; }
      else if ((mm = /^(-{2,}>|-{3,}|={2,}>|={3,}|-\.+->|-\.+-)/.exec(r))) {
        const op = mm[1];
        style = op.charAt(0) === "=" ? "thick" : (op.indexOf(".") > 0 ? "dotted" : "solid");
        arrow = /> *$/.test(op);
        pos += op.length;
        const lm = /^\s*\|([^|]*)\|/.exec(rest());
        if (lm) { label = lm[1]; pos += lm[0].length; }
        return { style, arrow, lines: label ? cleanLines(label) : null };
      } else return null;
      pos += mm[0].length;
      return { style, arrow, lines: label ? cleanLines(label) : null };
    }
    function reg(ref) {
      const n = ensureNode(m, ref.id, group);
      if (ref.shape) n.shape = ref.shape;
      if (ref.lines) n.lines = ref.lines;
      if (ref.cls) { if (/^focal$/i.test(ref.cls)) n.focal = true; else noteIgnored(m, `:::${ref.cls}`); }
    }

    let g = readGroup();
    g.forEach(reg);
    for (;;) {
      skip();
      if (pos >= str.length) break;
      const e = readEdge();
      if (!e) fail(`읽지 못한 문법: ${rest().slice(0, 24)}`);
      const g2 = readGroup();
      g2.forEach(reg);
      if (e.hidden) noteIgnored(m, "~~~");
      else g.forEach(a => {
        g2.forEach(b => {
          m.edges.push({ from: a.id, to: b.id, lines: e.lines, style: e.style, arrow: e.arrow });
        });
      });
      g = g2;
    }
  }

  function groupOf(m, id) { return m.groups.filter(g => g.id === id)[0]; }

  function parseFlow(lines, head) {
    const m = newModel("flow", head.dir);
    const stack = [];
    let gseq = 0;
    lines.forEach(line => {
      const cur = stack.length ? stack[stack.length - 1] : null;
      let mm;
      if (/^%%\{/.test(line)) { noteIgnored(m, "init"); return; }
      if (/^end$/i.test(line)) { if (!stack.length) fail("end 짝 없음"); stack.pop(); return; }
      if ((mm = /^subgraph\s+(.+)$/i.exec(line))) {
        const rest = mm[1].trim();
        let id;
        let title;
        let b;
        if ((b = new RegExp(`^(${ID})\\s*\\[(.*)\\]$`).exec(rest))) { id = b[1]; title = cleanLines(b[2]); }
        else { title = cleanLines(rest); id = /^[\wÀ-￿]+$/.test(rest) ? rest : `sg${++gseq}`; }
        const g = { id, lines: title, parent: cur ? cur.id : null };
        m.groups.push(g);stack.push(g);
        return;
      }
      if (/^direction\s+/i.test(line)) { noteIgnored(m, "direction"); return; }
      if (/^style\s/i.test(line)) { noteIgnored(m, "style"); return; }
      if (/^linkStyle\s/i.test(line)) { noteIgnored(m, "linkStyle"); return; }
      if (/^click\s/i.test(line)) { noteIgnored(m, "click"); return; }
      if ((mm = /^classDef\s+(\S+)/i.exec(line))) { if (!/^focal$/i.test(mm[1])) noteIgnored(m, `classDef ${mm[1]}`); return; }
      if ((mm = /^class\s+(\S+)\s+(\S+)\s*$/i.exec(line))) {
        mm[1].split(",").forEach(id => {
          const n = ensureNode(m, id.trim(), cur ? cur.id : null);
          if (/^focal$/i.test(mm[2])) n.focal = true; else noteIgnored(m, `class ${mm[2]}`);
        });
        return;
      }
      parseChain(m, line, cur ? cur.id : null);
    });
    if (stack.length) fail("subgraph 가 end 로 닫히지 않음");
    m.groups.forEach(g => { if (m.byId[g.id]) fail("영역에 직접 이어지는 연결"); });
    m.edges.forEach(e => {
      if (groupOf(m, e.from) || groupOf(m, e.to)) fail("영역에 직접 이어지는 연결");
    });
    if (!m.nodes.length) fail("노드 없음");
    return m;
  }

  /* ───────────── 상태도 파서 ───────────── */
  function parseState(lines, head) {
    const m = newModel("state", head.dir);
    const stack = [];
    let i = 0;
    const starts = {};
    const ends = {};
    const SID = `(\\[\\*\\]|${ID})(?::::([\\w-]+))?`;
    function scope() { return stack.length ? stack[stack.length - 1].id : ""; }
    function stateRef(tok, role) {
      if (tok === "[*]") {
        const key = scope();
        const pool = role === "from" ? starts : ends;
        const id = (role === "from" ? "[*]start:" : "[*]end:") + key;
        if (!pool[key]) {
          const n = ensureNode(m, id, stack.length ? scope() : null);
          n.shape = role === "from" ? "start" : "end"; n.lines = [""];
          pool[key] = id;
        }
        return pool[key];
      }
      ensureNode(m, tok, stack.length ? scope() : null);
      return tok;
    }
    function focalMark(id, cls) {
      if (!cls) return;
      if (/^focal$/i.test(cls)) m.byId[id].focal = true; else noteIgnored(m, `:::${cls}`);
    }
    while (i < lines.length) {
      const line = lines[i++];
      let mm;
      if (/^%%\{/.test(line)) { noteIgnored(m, "init"); continue; }
      if (line === "}") { if (!stack.length) fail("} 짝 없음"); stack.pop(); continue; }
      if (/^direction\s+/i.test(line)) { noteIgnored(m, "direction"); continue; }
      if (/^--$/.test(line)) fail("동시 영역(--) 지원 안 함");
      if (/^note\b/i.test(line)) {
        noteIgnored(m, "note");
        if (!/:/.test(line)) { while (i < lines.length && !/^end\s+note\b/i.test(lines[i])) i++; i++; }
        continue;
      }
      if (/^classDef\s/i.test(line)) { mm = /^classDef\s+(\S+)/i.exec(line); if (!/^focal$/i.test(mm[1])) noteIgnored(m, `classDef ${mm[1]}`); continue; }
      if ((mm = /^class\s+(\S+)\s+(\S+)\s*$/i.exec(line))) {
        mm[1].split(",").forEach(id => {
          ensureNode(m, id.trim(), stack.length ? scope() : null);
          focalMark(id.trim(), mm[2]);
        });
        continue;
      }
      if (/^(style|click|linkStyle)\s/i.test(line)) { noteIgnored(m, line.split(/\s/)[0]); continue; }
      if ((mm = new RegExp(`^state\\s+"([^"]*)"\\s+as\\s+(${ID})\\s*$`).exec(line))) {
        const sn = ensureNode(m, mm[2], stack.length ? scope() : null);
        sn.lines = cleanLines(mm[1]);
        continue;
      }
      if (/^state\s.*<<\w+>>/i.test(line)) fail("choice·fork·join 지원 안 함");
      if ((mm = new RegExp(`^state\\s+(?:"([^"]*)"\\s+as\\s+)?(${ID})\\s*\\{\\s*$`).exec(line))) {
        const gg = { id: mm[2], lines: cleanLines(mm[1] || mm[2]), parent: stack.length ? scope() : null };
        m.groups.push(gg); stack.push(gg);
        continue;
      }
      if ((mm = new RegExp(`^${SID}\\s*-->\\s*${SID}\\s*(?::\\s*(.*))?$`).exec(line))) {
        const a = stateRef(mm[1], "from"), b = stateRef(mm[3], "to");
        focalMark(a, mm[2]); focalMark(b, mm[4]);
        m.edges.push({ from: a, to: b, lines: mm[5] ? cleanLines(mm[5]) : null, style: "solid", arrow: true });
        continue;
      }
      if ((mm = new RegExp(`^(${ID})\\s*:\\s*(.+)$`).exec(line))) {
        ensureNode(m, mm[1], stack.length ? scope() : null);
        noteIgnored(m, "state 설명");
        continue;
      }
      if ((mm = new RegExp(`^${SID}\\s*$`).exec(line)) && mm[1] !== "[*]") {
        ensureNode(m, mm[1], stack.length ? scope() : null);
        focalMark(mm[1], mm[2]);
        continue;
      }
      fail(`읽지 못한 상태도 문법: ${line.slice(0, 24)}`);
    }
    if (stack.length) fail("state { } 가 닫히지 않음");
    m.groups.forEach(g => { if (m.byId[g.id]) fail("합성 상태에 직접 이어지는 전이"); });
    if (!m.nodes.length) fail("상태 없음");
    return m;
  }

  /* ───────────── 시퀀스 파서 ───────────── */
  function parseSeq(lines) {
    const m = { kind: "seq", parts: [], byId: {}, items: [], ignored: [], accTitle: "", accDescr: "" };
    const stack = [];
    function part(id, label, actor) {
      let p = m.byId[id];
      if (!p) { p = { id, lines: [id], actor: false }; m.byId[id] = p; m.parts.push(p); }
      if (label) p.lines = label;
      if (actor) p.actor = true;
      return p;
    }
    const MSG = new RegExp(`^(${ID})\\s*(-->>|->>|-->|->|--x|-x|--\\)|-\\))\\s*([+-])?\\s*(${ID})\\s*(?::\\s*(.*))?$`);
    const BLOCK = /^(loop|alt|opt|par|critical|break)\b\s*(.*)$/i;
    const ELSE = /^(else|and|option)\b\s*(.*)$/i;
    lines.forEach(line => {
      let mm;
      if (/^%%\{/.test(line)) { m.ignored.push("init"); return; }
      if (/^autonumber\b/i.test(line)) { noteIgnored(m, "autonumber"); return; }
      if (/^title\b/i.test(line)) { noteIgnored(m, "title"); return; }
      if (/^(link|links|box|create|destroy)\b/i.test(line)) fail(`지원하지 않는 시퀀스 문법: ${line.split(/\s/)[0]}`);
      if ((mm = new RegExp(`^(participant|actor)\\s+(?:"([^"]*)"\\s+as\\s+)?(${ID})(?:\\s+as\\s+(.+))?\\s*$`, "i").exec(line))) {
        const lab = mm[4] ? cleanLines(mm[4]) : (mm[2] ? cleanLines(mm[2]) : null);
        part(mm[3], lab, /^actor$/i.test(mm[1]));
        return;
      }
      if ((mm = new RegExp(`^(activate|deactivate)\\s+(${ID})\\s*$`, "i").exec(line))) {
        part(mm[2]); m.items.push({ t: "act", id: mm[2], on: /^activate$/i.test(mm[1]) });
        return;
      }
      if ((mm = new RegExp(`^note\\s+(right of|left of|over)\\s+(${ID})(?:\\s*,\\s*(${ID}))?\\s*:\\s*(.*)$`, "i").exec(line))) {
        part(mm[2]); if (mm[3]) part(mm[3]);
        m.items.push({ t: "note", pos: mm[1].toLowerCase().replace(/\s+of$/, ""), ids: mm[3] ? [mm[2], mm[3]] : [mm[2]], lines: cleanLines(mm[4]) });
        return;
      }
      if ((mm = /^rect\b/i.exec(line))) { stack.push("rect"); noteIgnored(m, "rect"); return; }
      if ((mm = BLOCK.exec(line))) {
        stack.push("frame");
        m.items.push({ t: "fs", op: mm[1].toLowerCase(), text: mm[2] ? oneLine(cleanLines(mm[2])) : "" });
        return;
      }
      if ((mm = ELSE.exec(line))) {
        if (stack[stack.length - 1] !== "frame") fail("else 의 짝 없음");
        m.items.push({ t: "fe", text: mm[2] ? oneLine(cleanLines(mm[2])) : "" });
        return;
      }
      if (/^end$/i.test(line)) {
        const top = stack.pop();
        if (!top) fail("end 짝 없음");
        if (top === "frame") m.items.push({ t: "ff" });
        return;
      }
      if ((mm = MSG.exec(line))) {
        part(mm[1]); part(mm[4]);
        const op = mm[2];
        m.items.push({
          t: "msg", from: mm[1], to: mm[4], text: mm[5] ? oneLine(cleanLines(mm[5])) : "",
          dotted: op.charAt(1) === "-", head: /x$/.test(op) ? "cross" : (/\)$/.test(op) ? "open" : (/>>$/.test(op) ? "filled" : "none")),
          plus: mm[3] === "+", minus: mm[3] === "-"
        });
        return;
      }
      fail(`읽지 못한 시퀀스 문법: ${line.slice(0, 24)}`);
    });
    if (stack.length) fail("블록이 end 로 닫히지 않음");
    if (!m.parts.length) fail("참여자 없음");
    if (!m.items.some(it => it.t === "msg")) fail("메시지 없음");
    return m;
  }

  /* ───────────── 진입: 종류를 가려 파싱 ───────────── */
  function parse(source) {
    lastReason = "";
    try {
      const pre = preprocess(source);
      const raw = pre.text.split("\n");
      const lines = [];
      const flow = false;
      let k;
      for (k = 0; k < raw.length; k++) {
        const parts = stripComment(raw[k]).trim();
        if (parts) lines.push(parts);
      }
      if (!lines.length) fail("빈 원문");
      const headLine = lines[0];
      const rest = lines.slice(1);
      let head;
      let m;
      let mm;
      let acc;
      if ((mm = /^(flowchart|graph)(?:\s+(TB|TD|BT|RL|LR))?\s*;?$/i.exec(headLine))) {
        head = { dir: (mm[2] || "TB").toUpperCase().replace("TD", "TB") };
        acc = takeAcc(rest);
        // 한 줄에 ; 로 이어진 문장을 나눈다
        const stm = [];
        acc.lines.forEach(l => { splitStatements(l).forEach(s => { stm.push(s); }); });
        m = parseFlow(stm, head);
      } else if ((mm = /^stateDiagram(?:-v2)?\s*$/i.exec(headLine))) {
        head = { dir: "TB" };
        acc = takeAcc(rest);
        const dm = acc.lines.filter(l => /^direction\s+(TB|BT|LR|RL)\s*$/i.test(l))[0];
        if (dm) head.dir = /direction\s+(\w+)/i.exec(dm)[1].toUpperCase();
        m = parseState(acc.lines, head);
      } else if (/^sequenceDiagram\s*$/i.test(headLine)) {
        acc = takeAcc(rest);
        m = parseSeq(acc.lines);
      } else fail(`지원하지 않는 종류: ${headLine.split(/\s/)[0]}`);
      m.accTitle = acc.acc.title || pre.title || "";
      m.accDescr = acc.acc.descr || "";
      return m;
    } catch (e) {
      lastReason = e && e.message ? e.message : String(e);
      return null;
    }
  }

  /* ───────────── 라벨 크기 ───────────── */
  function labelBox(lines) {
    const text = oneLine(lines);
    if (hasWide(text)) return { ko: true, text, w: up4(textW(text, 12) + 8), h: 16, dy: 12 };
    /* 라틴 라벨은 원문 그대로(대문자로 바꾸면 cancelReminder 같은 식별자의 뜻이 달라진다). mono 12px, 자간 없음 */
    return { ko: false, text, w: up4(textW(text, 12) + 8), h: 16, dy: 12 };
  }

  /* ───────────── 노드 크기·모양 ───────────── */
  function measureNode(n, ports) {
    const wrapped = n.shape === "start" || n.shape === "end" ? [""] : wrapLines(n.lines, 200, NAME_SIZE);
    let tw = 0;
    wrapped.forEach(l => { tw = Math.max(tw, textW(l, NAME_SIZE)); });
    const lh = wrapped.length * LINE_H;
    let w;
    let h;
    switch (n.shape) {
      case "start": w = 12; h = 12; break;
      case "end": w = 16; h = 16; break;
      case "terminal": h = Math.max(40, up4(lh + 20)); w = Math.max(96, up4(tw + 48)); break;
      case "diamond":
        h = Math.max(72, up4(lh + 52));
        w = Math.max(112, up4((tw + 12) / (1 - (lh / 2) / (h / 2))));
        break;
      case "circle": w = h = Math.max(64, up4(Math.sqrt(tw * tw + lh * lh) + 16)); break;
      default: w = Math.max(96, up4(tw + 32)); h = Math.max(48, up4(lh + 28));
    }
    /* 한 변에 연결이 k 개 닿으면 L ≥ 12(k+1) 이어야 따로 붙는 점이 12px 이상 떨어진다 */
    if (n.shape !== "start" && n.shape !== "end") {
      w = Math.max(w, up4(12 * (Math.max(ports.N, ports.S) + 1)));
      h = Math.max(h, up4(12 * (Math.max(ports.E, ports.W) + 1)));
      if (n.shape === "circle") { w = h = Math.max(w, h); }
    }
    return { w, h, lines: wrapped };
  }

  /* ───────────── 연결의 변 정하기 ───────────── */
  const DIRMAP = {
    TB: { elk: "DOWN", out: "S", inn: "N", perp: ["E", "W"] },
    BT: { elk: "UP", out: "N", inn: "S", perp: ["E", "W"] },
    LR: { elk: "RIGHT", out: "E", inn: "W", perp: ["S", "N"] },
    RL: { elk: "LEFT", out: "W", inn: "E", perp: ["S", "N"] }
  };
  const SIDE_NAME = { N: "NORTH", S: "SOUTH", E: "EAST", W: "WEST" };

  function findBackEdges(m) {
    const adj = {}, color = {}, back = {};
    m.nodes.forEach(n => { adj[n.id] = []; });
    m.edges.forEach((e, i) => { adj[e.from].push([e.to, i]); });
    function dfs(id) {
      color[id] = 1;
      adj[id].forEach(p => {
        if (color[p[0]] === 1) back[p[1]] = true;
        else if (!color[p[0]]) dfs(p[0]);
      });
      color[id] = 2;
    }
    m.nodes.forEach(n => { if (!color[n.id]) dfs(n.id); });
    return back;
  }

  /* 연결마다 ELK 에 줄 방향을 정한다. 되돌아가는 연결(순환)은 거꾸로 줘서 ELK 가 순환을 풀지 않아도 되게 하고,
     결과 경로를 다시 뒤집어 그린다. 자기 자신으로 가는 연결만 흐름과 직각인 변을 쓴다 */
  function assignSides(m, dm) {
    const back = findBackEdges(m);
    const eff = m.edges.map((e, i) => back[i] && e.from !== e.to ? { from: e.to, to: e.from, rev: true } : { from: e.from, to: e.to, rev: false });
    const tiny = {};
    m.nodes.forEach(n => { tiny[n.id] = n.shape === "start" || n.shape === "end" || n.shape === "circle"; });
    const sides = m.edges.map(e => e.from === e.to ? { s: dm.perp[0], t: dm.perp[0] } : { s: dm.out, t: dm.inn });
    /* 작은 노드(시작·끝·원)는 한 변이 좁아 따로 붙는 점을 못 두니 변을 나눠 쓴다 */
    ["s", "t"].forEach(end => {
      const count = {};
      m.edges.forEach((e, i) => {
        if (e.from === e.to) return;
        const id = end === "s" ? eff[i].from : eff[i].to;
        if (!tiny[id]) return;
        const key = `${id}:${end}`, k = count[key] || 0;
        count[key] = k + 1;
        const alt = [end === "s" ? dm.out : dm.inn, dm.perp[0], dm.perp[1]];
        sides[i][end] = alt[Math.min(k, alt.length - 1)];
      });
    });
    return { sides, eff };
  }

  /* ───────────── ELK 불러오기 ───────────── */
  let elkPromise = null, elkInstance = null;
  function loadElk() {
    if (elkInstance) return Promise.resolve(elkInstance);
    if (elkPromise) return elkPromise;
    elkPromise = new Promise((resolve, reject) => {
      function done() {
        try { elkInstance = new window.ELK(); resolve(elkInstance); } catch (e) { reject(e); }
      }
      if (window.ELK) { done(); return; }
      const s = document.createElement("script");
      s.src = ELK_URL; s.async = true;
      const timer = setTimeout(() => { reject(new Error("ELK timeout")); }, 15000);
      s.onload = () => { clearTimeout(timer); if (window.ELK) done(); else reject(new Error("ELK missing")); };
      s.onerror = () => { clearTimeout(timer); reject(new Error("ELK load failed")); };
      document.head.appendChild(s);
    }).catch(e => { elkPromise = null; throw e; });
    return elkPromise;
  }

  /* ───────────── 흐름도·상태도 배치 ───────────── */
  function layoutGraph(m, elk) {
    const dm = DIRMAP[m.dir] || DIRMAP.TB;
    const as = assignSides(m, dm), sides = as.sides, eff = as.eff;
    const idx = {};
    m.nodes.forEach((n, i) => { idx[n.id] = i; });

    /* 노드마다 변별 연결 수를 세어 크기를 정한다 */
    const portCount = m.nodes.map(() => ({
      N: 0,
      S: 0,
      E: 0,
      W: 0
    }));
    m.edges.forEach((e, i) => {
      portCount[idx[eff[i].from]][sides[i].s]++;
      portCount[idx[eff[i].to]][sides[i].t]++;
    });
    const geom = m.nodes.map((n, i) => measureNode(n, portCount[i]));

    const elkNode = m.nodes.map((n, i) => ({
      id: `n${i}`,
      width: geom[i].w,
      height: geom[i].h,
      ports: [],
      layoutOptions: { "elk.portConstraints": "FIXED_SIDE", "elk.portAlignment.default": "DISTRIBUTED" }
    }));
    const labels = m.edges.map(e => e.lines ? labelBox(e.lines) : null);
    const elkEdges = m.edges.map((e, i) => {
      const a = idx[eff[i].from], b = idx[eff[i].to];
      elkNode[a].ports.push({ id: `e${i}s`, width: 0, height: 0, layoutOptions: { "elk.port.side": SIDE_NAME[sides[i].s] } });
      elkNode[b].ports.push({ id: `e${i}t`, width: 0, height: 0, layoutOptions: { "elk.port.side": SIDE_NAME[sides[i].t] } });
      const ed = { id: `e${i}`, sources: [`e${i}s`], targets: [`e${i}t`] };
      if (labels[i]) ed.labels = [{ text: labels[i].text, width: labels[i].w, height: labels[i].h }];
      return ed;
    });

    /* 영역(subgraph)은 안을 감싼 노드로 */
    const groupNode = {};
    m.groups.forEach((g, i) => {
      const tw = Math.max.apply(null, g.lines.map(l => textW(l, 12)));
      groupNode[g.id] = {
        id: `g${i}`, children: [],
        layoutOptions: {
          "elk.padding": "[top=40,left=16,bottom=16,right=16]",
          "elk.nodeSize.constraints": "MINIMUM_SIZE",
          "elk.nodeSize.minimum": `(${up4(tw + 32)},48)`
        }
      };
    });
    const rootKids = [];
    function put(child, gid) {
      const g = gid ? groupOf(m, gid) : null;
      if (g) groupNode[g.id].children.push(child); else rootKids.push(child);
    }
    m.groups.forEach(g => { put(groupNode[g.id], g.parent); });
    m.nodes.forEach((n, i) => { put(elkNode[i], n.group); });
    /* 비어 있는 영역은 뺀다 */
    function prune(list) {
      return list.filter(c => {
        if (c.children) { c.children = prune(c.children); return c.children.length > 0; }
        return true;
      });
    }
    const kids = prune(rootKids);

    const graph = {
      id: "root",
      layoutOptions: {
        "elk.algorithm": "layered",
        "elk.direction": dm.elk,
        "elk.edgeRouting": "ORTHOGONAL",
        "elk.hierarchyHandling": "INCLUDE_CHILDREN",
        "elk.spacing.nodeNode": "48",
        "elk.layered.spacing.nodeNodeBetweenLayers": "64",
        "elk.spacing.edgeNode": "24",
        "elk.layered.spacing.edgeNodeBetweenLayers": "24",
        "elk.spacing.edgeEdge": "16",
        "elk.layered.spacing.edgeEdgeBetweenLayers": "16",
        "elk.spacing.portPort": "12",
        "elk.spacing.edgeLabel": String(LABEL_GAP),
        "elk.layered.considerModelOrder.strategy": "NODES_AND_EDGES",
        "elk.padding": "[top=0,left=0,bottom=0,right=0]"
      },
      children: kids,
      edges: elkEdges
    };

    return elk.layout(graph).then(res => {
      const rects = {};
      let zones = [];
      function walk(node, ox, oy) {
        (node.children || []).forEach(c => {
          const ax = ox + (c.x || 0), ay = oy + (c.y || 0);
          rects[c.id] = { x: ax, y: ay, w: c.width, h: c.height };
          walk(c, ax, ay);
        });
      }
      walk(res, 0, 0);
      const nodes = m.nodes.map((n, i) => {
        const r = rects[`n${i}`];
        return { id: n.id, shape: n.shape, focal: n.focal, lines: geom[i].lines, x: rd4(r.x), y: rd4(r.y), w: geom[i].w, h: geom[i].h };
      });
      zones = m.groups.map((g, i) => {
        const r = rects[`g${i}`];
        return r ? { id: g.id, lines: g.lines, x: Math.floor(r.x / 4) * 4, y: Math.floor(r.y / 4) * 4, w: 0, h: 0, r } : null;
      }).filter(Boolean).map(z => {
        const right = Math.ceil((z.r.x + z.r.w) / 4) * 4, bottom = Math.ceil((z.r.y + z.r.h) / 4) * 4;
        return { id: z.id, lines: z.lines, x: z.x, y: z.y, w: right - z.x, h: bottom - z.y };
      });
      /* 영역 안 노드끼리의 연결은 container 가 그 영역이고, 좌표도 그 영역 기준이다 */
      const edges = (res.edges || []).map(ee => {
        const i = +ee.id.slice(1), box = rects[ee.container] || { x: 0, y: 0 }, fe = { ox: box.x, oy: box.y };
        const sec = ee.sections && ee.sections[0];
        if (!sec) fail("ELK 가 연결 경로를 주지 않음");
        let pts = [sec.startPoint].concat(sec.bendPoints || [], [sec.endPoint]).map(p => ({
          x: rd4(p.x + fe.ox),
          y: rd4(p.y + fe.oy)
        }));
        if (eff[i].rev) pts = pts.reverse();
        return {
          i, pts: tidyPts(pts),
          src: idx[m.edges[i].from], dst: idx[m.edges[i].to],
          elkLabel: null
        };
      }).sort((a, b) => a.i - b.i);
      return { nodes, zones, edges, labels, sides };
    });
  }

  /* 같은 점·일직선 중간점을 지우고, 비스듬한 구간은 직각으로 편다 */
  function tidyPts(pts) {
    const out = [];
    pts.forEach(p => {
      const last = out[out.length - 1];
      if (last && last.x === p.x && last.y === p.y) return;
      if (last && last.x !== p.x && last.y !== p.y) out.push({ x: p.x, y: last.y });
      out.push(p);
    });
    const res = [];
    out.forEach((p, k) => {
      const a = res[res.length - 1], b = out[k + 1];
      if (a && b && ((a.x === p.x && p.x === b.x) || (a.y === p.y && p.y === b.y))) return;
      res.push(p);
    });
    return res;
  }

  /* 노드 모양의 실제 윤곽에 끝점을 맞춘다(마름모·원·알약은 상자 변에 점이 떠 있기 쉽다) */
  function boundaryPoint(node, pt, vertical, outwardSign) {
    const cx = node.x + node.w / 2;
    const cy = node.y + node.h / 2;
    const hw = node.w / 2;
    const hh = node.h / 2;
    let off;
    let d;
    if (node.shape === "diamond") {
      if (vertical) { off = Math.abs(pt.x - cx); d = hh * (1 - Math.min(1, off / hw)); return { x: pt.x, y: cy + outwardSign * d }; }
      off = Math.abs(pt.y - cy); d = hw * (1 - Math.min(1, off / hh)); return { x: cx + outwardSign * d, y: pt.y };
    }
    if (node.shape === "circle" || node.shape === "start" || node.shape === "end") {
      const rr = hw;
      if (vertical) { off = Math.min(Math.abs(pt.x - cx), rr); return { x: pt.x, y: cy + outwardSign * Math.sqrt(rr * rr - off * off) }; }
      off = Math.min(Math.abs(pt.y - cy), rr); return { x: cx + outwardSign * Math.sqrt(rr * rr - off * off), y: pt.y };
    }
    if (node.shape === "terminal") {
      const R = hh;
      if (vertical) {
        off = Math.abs(pt.x - cx) - (hw - R);
        if (off <= 0) return pt;
        return { x: pt.x, y: cy + outwardSign * Math.sqrt(Math.max(0, R * R - off * off)) };
      }
      off = Math.min(Math.abs(pt.y - cy), R);
      return { x: cx + outwardSign * ((hw - R) + Math.sqrt(R * R - off * off)), y: pt.y };
    }
    return pt;
  }

  function clipEdgeEnds(edge, nodes) {
    const pts = edge.pts.slice();
    if (pts.length < 2) return edge;
    const a = pts[0], b = pts[1], s = nodes[edge.src], t = nodes[edge.dst];
    let vert = a.x === b.x;
    let sign = vert ? (b.y > a.y ? 1 : -1) : (b.x > a.x ? 1 : -1);
    pts[0] = boundaryPoint(s, a, vert, sign);
    const n = pts.length, c = pts[n - 1], d = pts[n - 2];
    vert = c.x === d.x;
    sign = vert ? (d.y > c.y ? 1 : -1) : (d.x > c.x ? 1 : -1);
    pts[n - 1] = boundaryPoint(t, c, vert, sign);
    return { i: edge.i, pts, src: edge.src, dst: edge.dst, elkLabel: edge.elkLabel };
  }

  /* ───────────── 라벨 자리 잡기 ───────────── */
  function rectHit(a, b, m) {
    return a.x < b.x + b.w + m && a.x + a.w + m > b.x && a.y < b.y + b.h + m && a.y + a.h + m > b.y;
  }
  function segRect(p, q) {
    return { x: Math.min(p.x, q.x), y: Math.min(p.y, q.y), w: Math.abs(p.x - q.x), h: Math.abs(p.y - q.y) };
  }
  function segsOf(pts) {
    const out = [];
    for (let i = 0; i + 1 < pts.length; i++) {
      const p = pts[i], q = pts[i + 1];
      out.push({ p, q, horiz: p.y === q.y, len: Math.abs(p.x - q.x) + Math.abs(p.y - q.y) });
    }
    return out;
  }

  /* 가장 긴 직선 구간부터, 가로면 위·아래, 세로면 오른쪽·왼쪽에 선과 8px 띄워 놓는다.
     노드·다른 선·다른 라벨과 겹치면 구간을 따라 밀어 보고, 그래도 안 되면 다음 구간으로 간다 */
  function placeLabels(G, extraObstacles) {
    const warnings = [];
    const obstacles = G.nodes.map(n => ({
      x: n.x,
      y: n.y,
      w: n.w,
      h: n.h
    }))
      .concat(extraObstacles || []);
    const allSegs = [];
    G.edges.forEach(e => { segsOf(e.pts).forEach(s => { allSegs.push(segRect(s.p, s.q)); }); });
    const placed = [];
    const out = G.edges.map(e => {
      const lb = G.labels[e.i];
      if (!lb) return null;
      const segs = segsOf(e.pts).sort((a, b) => b.len - a.len);
      const margins = [4, 2, 0];
      let mi;
      let si;
      let k;
      let sd;
      let cand;
      function free(r, margin) {
        let j;
        for (j = 0; j < obstacles.length; j++) if (rectHit(r, obstacles[j], margin)) return false;
        for (j = 0; j < placed.length; j++) if (rectHit(r, placed[j], margin)) return false;
        for (j = 0; j < allSegs.length; j++) if (rectHit(r, allSegs[j], margin)) return false;
        return true;
      }
      /* 1차: 라벨이 구간 안에 들어가게. 2차(짧은 구간·자기 연결): 구간 가운데 기준으로 양끝을 넘어도 겹침만 없으면 */
      for (let relax = 0; relax < 2; relax++) {
        for (mi = 0; mi < margins.length; mi++) {
          for (si = 0; si < segs.length; si++) {
            const s = segs[si];
            const lenNeeded = (s.horiz ? lb.w : lb.h);
            if (!relax && s.len < lenNeeded + 8) continue;
            const lo = s.horiz ? Math.min(s.p.x, s.q.x) : Math.min(s.p.y, s.q.y);
            const hi = lo + s.len;
            const mid = lo + s.len / 2;
            const shifts = [0];
            for (k = 4; k <= s.len / 2; k += 4) { shifts.push(k); shifts.push(-k); }
            for (k = 0; k < shifts.length; k++) {
              const c = mid + shifts[k];
              const start = rd4(c - lenNeeded / 2);
              if (!relax && (start < lo + 4 || start + lenNeeded > hi - 4)) continue;
              const sidesTry = s.horiz ? [-1, 1] : [1, -1];
              for (sd = 0; sd < 2; sd++) {
                const side = sidesTry[sd];
                if (s.horiz) {
                  cand = { x: start, y: side < 0 ? s.p.y - LABEL_GAP - lb.h : s.p.y + LABEL_GAP, w: lb.w, h: lb.h };
                } else {
                  cand = { x: side > 0 ? s.p.x + LABEL_GAP : s.p.x - LABEL_GAP - lb.w, y: start, w: lb.w, h: lb.h };
                }
                if (free(cand, margins[mi])) {
                  placed.push(cand);
                  return { box: cand, lb };
                }
              }
            }
          }
        }
      }
      /* 자리가 없다 — 가장 긴 구간 가운데에 놓고 경고한다(라벨이 선에 닿을 수 있다) */
      const s0 = segs[0];
      const mx = (s0.p.x + s0.q.x) / 2, my = (s0.p.y + s0.q.y) / 2;
      cand = { x: rd4(mx - lb.w / 2), y: rd4(my - lb.h / 2), w: lb.w, h: lb.h };
      placed.push(cand);
      warnings.push(`라벨 자리 없음: ${lb.text}`);
      return { box: cand, lb, forced: true };
    });
    return { placed: out, warnings };
  }

  /* ───────────── SVG 만들기 ───────────── */
  function el(tag, attrs, text) {
    const e = document.createElementNS(NS, tag);
    if (attrs) Object.keys(attrs).forEach(k => { e.setAttribute(k, attrs[k]); });
    if (text != null) e.textContent = text;
    return e;
  }
  function f(n) { return String(Math.round(n * 10) / 10); }

  /* 꺾인 점들을 반지름 8 둥근 직각 경로로 */
  function roundedPath(pts, r) {
    let d = `M${f(pts[0].x)},${f(pts[0].y)}`;
    for (let i = 1; i < pts.length; i++) {
      const p = pts[i], a = pts[i - 1];
      if (i === pts.length - 1) {
        d += (p.x === a.x ? ` V${f(p.y)}` : ` H${f(p.x)}`);
        break;
      }
      const b = pts[i + 1];
      const d1 = { x: Math.sign(p.x - a.x), y: Math.sign(p.y - a.y) };
      const d2 = { x: Math.sign(b.x - p.x), y: Math.sign(b.y - p.y) };
      const l1 = Math.abs(p.x - a.x) + Math.abs(p.y - a.y), l2 = Math.abs(b.x - p.x) + Math.abs(b.y - p.y);
      const rr = Math.min(r, l1 / 2, l2 / 2);
      const sx = p.x - d1.x * rr, sy = p.y - d1.y * rr, ex = p.x + d2.x * rr, ey = p.y + d2.y * rr;
      d += `${p.x === a.x ? ` V${f(sy)}` : ` H${f(sx)}`} Q${f(p.x)},${f(p.y)} ${f(ex)},${f(ey)}`;
    }
    return d;
  }

  function markers(pfx) {
    const defs = el("defs");
    function head(id, cls) {
      const mk = el("marker", { id: pfx + id, markerUnits: "userSpaceOnUse", markerWidth: "10", markerHeight: "8", refX: "9", refY: "4", orient: "auto" });
      mk.appendChild(el("polygon", { "class": cls, points: "0 0, 10 4, 0 8" }));
      defs.appendChild(mk);
    }
    head("arrow", "cherrie-diagram__head");
    head("arrow-focal", "cherrie-diagram__head cherrie-diagram__head--focal");
    const open = el("marker", { id: `${pfx}open`, markerUnits: "userSpaceOnUse", markerWidth: "10", markerHeight: "8", refX: "9", refY: "4", orient: "auto" });
    open.appendChild(el("polyline", { "class": "cherrie-diagram__edge", points: "0 0, 9 4, 0 8" }));
    defs.appendChild(open);
    const cross = el("marker", { id: `${pfx}cross`, markerUnits: "userSpaceOnUse", markerWidth: "10", markerHeight: "10", refX: "5", refY: "5", orient: "auto" });
    cross.appendChild(el("path", { "class": "cherrie-diagram__edge", d: "M1,1 L9,9 M9,1 L1,9" }));
    defs.appendChild(cross);
    return defs;
  }

  function nameText(lines, cx, cy) {
    const t = el("text", { "class": "cherrie-diagram__name", "text-anchor": "middle", x: f(cx), y: f(cy - (lines.length - 1) * LINE_H / 2 + 4.5) });
    if (lines.length === 1) { t.textContent = lines[0]; return t; }
    lines.forEach((l, i) => {
      const ts = el("tspan", { x: f(cx) }, l);
      if (i) ts.setAttribute("dy", String(LINE_H));
      t.appendChild(ts);
    });
    return t;
  }

  function drawNode(g, n) {
    const cx = n.x + n.w / 2;
    const cy = n.y + n.h / 2;
    let mod = "";
    if (n.shape === "store") mod += " cherrie-diagram__node--store";
    if (n.focal) mod += " cherrie-diagram__node--focal";
    const cls = `cherrie-diagram__node${mod}`;
    if (n.shape === "start") {
      g.appendChild(el("circle", { "class": "cherrie-diagram__dot", cx: f(cx), cy: f(cy), r: "6" }));
      return;
    }
    if (n.shape === "end") {
      g.appendChild(el("circle", { "class": "cherrie-diagram__node-mask", cx: f(cx), cy: f(cy), r: "8" }));
      g.appendChild(el("circle", { "class": `cherrie-diagram__dot-ring${n.focal ? " cherrie-diagram__dot-ring--focal" : ""}`, cx: f(cx), cy: f(cy), r: "8" }));
      g.appendChild(el("circle", { "class": `cherrie-diagram__dot${n.focal ? " cherrie-diagram__dot--focal" : ""}`, cx: f(cx), cy: f(cy), r: "5" }));
      return;
    }
    if (n.shape === "diamond") {
      const pts = [[cx, n.y], [n.x + n.w, cy], [cx, n.y + n.h], [n.x, cy]].map(p => `${f(p[0])},${f(p[1])}`).join(" ");
      g.appendChild(el("polygon", { "class": "cherrie-diagram__node-mask", points: pts }));
      g.appendChild(el("polygon", { "class": cls, points: pts }));
    } else if (n.shape === "circle") {
      g.appendChild(el("circle", { "class": "cherrie-diagram__node-mask", cx: f(cx), cy: f(cy), r: f(n.w / 2) }));
      g.appendChild(el("circle", { "class": cls, cx: f(cx), cy: f(cy), r: f(n.w / 2) }));
    } else {
      const rx = n.shape === "terminal" ? n.h / 2 : 6;
      const a = { x: f(n.x), y: f(n.y), width: f(n.w), height: f(n.h), rx: f(rx) };
      g.appendChild(el("rect", Object.assign({ "class": "cherrie-diagram__node-mask" }, a)));
      g.appendChild(el("rect", Object.assign({ "class": cls }, a)));
    }
    g.appendChild(nameText(n.lines, cx, cy));
  }

  function drawLabel(g, box, lb, focal) {
    g.appendChild(el("rect", { "class": "cherrie-diagram__label-mask", x: f(box.x), y: f(box.y), width: f(box.w), height: f(box.h), rx: "2" }));
    const cls = `cherrie-diagram__label${lb.ko ? " cherrie-diagram__label--ko" : ""}${focal ? " cherrie-diagram__label--focal" : ""}`;
    g.appendChild(el("text", { "class": cls, x: f(box.x + box.w / 2), y: f(box.y + lb.dy), "text-anchor": "middle" }, lb.text));
  }

  function edgeClass(e) {
    return `cherrie-diagram__edge${e.style === "thick" ? " cherrie-diagram__edge--focal" : ""}${e.style === "dotted" ? " cherrie-diagram__edge--async" : ""}`;
  }

  /* 모든 좌표를 4px 격자 여백 안으로 옮기고 viewBox 를 정한다 */
  function bounds(parts) {
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    parts.forEach(r => {
      minX = Math.min(minX, r.x); minY = Math.min(minY, r.y);
      maxX = Math.max(maxX, r.x + r.w); maxY = Math.max(maxY, r.y + r.h);
    });
    return { minX, minY, maxX, maxY };
  }

  function buildGraphSvg(m, G, pfx) {
    const clipped = G.edges.map(e => clipEdgeEnds(e, G.nodes));
    G = { nodes: G.nodes, zones: G.zones, edges: clipped, labels: G.labels, sides: G.sides };
    const zoneLabelRects = G.zones.map(z => {
      const w = up4(textW(oneLine(z.lines), 12));
      return { x: z.x + 16, y: z.y + 8, w, h: 20 };
    });
    /* 영역의 점선 테두리도 라벨이 걸치면 안 되는 선이다 */
    const zoneBorders = [];
    G.zones.forEach(z => {
      zoneBorders.push({ x: z.x, y: z.y, w: z.w, h: 0 }, { x: z.x, y: z.y + z.h, w: z.w, h: 0 },
        { x: z.x, y: z.y, w: 0, h: z.h }, { x: z.x + z.w, y: z.y, w: 0, h: z.h });
    });
    const lp = placeLabels(G, zoneLabelRects.concat(zoneBorders));

    const parts = [];
    G.nodes.forEach(n => { parts.push({ x: n.x, y: n.y, w: n.w, h: n.h }); });
    G.zones.forEach(z => { parts.push({ x: z.x, y: z.y, w: z.w, h: z.h }); });
    G.edges.forEach(e => { e.pts.forEach(p => { parts.push({ x: p.x, y: p.y, w: 0, h: 0 }); }); });
    lp.placed.forEach(p => { if (p) parts.push(p.box); });
    const b = bounds(parts);
    const dx = MARGIN - Math.floor(b.minX / 4) * 4, dy = MARGIN - Math.floor(b.minY / 4) * 4;
    const W = up4(b.maxX + dx + MARGIN), H = up4(b.maxY + dy + MARGIN);

    function mv(r) { return Object.assign({}, r, { x: r.x + dx, y: r.y + dy }); }
    const nodes = G.nodes.map(mv), zones = G.zones.map(mv);
    const edges = G.edges.map(e => Object.assign({}, e, { pts: e.pts.map(p => ({
      x: p.x + dx,
      y: p.y + dy
    })) }));
    const labels = lp.placed.map(p => p ? { box: mv(p.box), lb: p.lb, forced: p.forced } : null);

    const svg = el("svg", { "class": "cherrie-diagram__svg", style: `--_w:${W}px`, viewBox: `0 0 ${W} ${H}` });
    svg.appendChild(markers(pfx));
    zones.forEach(z => {
      svg.appendChild(el("rect", { "class": "cherrie-diagram__zone", x: f(z.x), y: f(z.y), width: f(z.w), height: f(z.h), rx: "8" }));
      svg.appendChild(el("text", { "class": "cherrie-diagram__zone-label", x: f(z.x + 16), y: f(z.y + 24) }, oneLine(z.lines)));
    });
    edges.forEach(e => {
      const me = m.edges[e.i], focal = me.style === "thick";
      const attrs = { "class": edgeClass(me), d: roundedPath(e.pts, 8) };
      if (me.arrow) attrs["marker-end"] = `url(#${pfx}${focal ? "arrow-focal" : "arrow"})`;
      svg.appendChild(el("path", attrs));
      const L = labels[e.i];
      if (L) drawLabel(svg, L.box, L.lb, focal);
    });
    nodes.forEach(n => { drawNode(svg, n); });

    return {
      svg, W, H, warnings: lp.warnings,
      geom: { nodes, zones, edges, labels }
    };
  }

  /* ───────────── 시퀀스 배치·그리기 ───────────── */
  function buildSeqSvg(m, pfx) {
    const P = m.parts.map(p => {
      const lines = wrapLines(p.lines, 200, NAME_SIZE);
      let tw = 0;
      lines.forEach(l => { tw = Math.max(tw, textW(l, NAME_SIZE)); });
      return { id: p.id, actor: p.actor, lines, w: Math.max(96, up4(tw + 32)), h: Math.max(40, up4(lines.length * LINE_H + 20)) };
    });
    const pi = {};
    P.forEach((p, i) => { pi[p.id] = i; });
    const boxH = Math.max.apply(null, P.map(p => p.h));

    /* 생명선 간격: 이웃 상자 폭 + 여백, 메시지·메모 라벨이 들어갈 만큼 */
    const gap = [];
    for (let k = 0; k + 1 < P.length; k++) gap.push(up4((P[k].w + P[k + 1].w) / 2 + 24));
    function need(i, j, w) {
      if (i > j) { const t = i; i = j; j = t; }
      let cur = 0;
      const n = j - i;
      let q;
      for (q = i; q < j; q++) cur += gap[q];
      if (cur >= w || n === 0) return;
      const add = up4((w - cur) / n);
      for (q = i; q < j; q++) gap[q] += add;
    }
    const lbl = {};
    m.items.forEach((it, idx) => {
      if (it.t === "msg") {
        const lb = it.text ? labelBox([it.text]) : null;
        lbl[idx] = lb;
        const a = pi[it.from], b = pi[it.to];
        if (a === b) { if (lb && a + 1 < P.length) need(a, a + 1, 36 + lb.w + 16); }
        else if (lb) need(a, b, lb.w + 32);
      } else if (it.t === "note") {
        const lines = it.lines.map(l => l);
        let tw = 0; lines.forEach(l => { tw = Math.max(tw, textW(l, 12)); });
        it.w = Math.max(96, up4(tw + 24)); it.h = up4(lines.length * 16 + 16);
        if (it.pos === "over" && it.ids.length === 2) need(pi[it.ids[0]], pi[it.ids[1]], it.w - 32);
      }
    });

    const cx = [24 + P[0].w / 2];
    for (let k = 1; k < P.length; k++) cx.push(cx[k - 1] + gap[k - 1]);

    /* 가로 범위(왼쪽 메모·오른쪽 자기 호출·틀이 상자 밖으로 나가는 만큼) */
    let left = cx[0] - P[0].w / 2, right = cx[P.length - 1] + P[P.length - 1].w / 2;

    /* 세로 배치 */
    let y = MARGIN + boxH + 28;
    const rows = [], frames = [], fstack = [], acts = [], openAct = {};
    let lastMsgY = null;
    function pushAct(id, y0, y1, depth) { acts.push({ i: pi[id], y0, y1, depth }); }
    m.items.forEach((it, idx) => {
      if (it.t === "msg") {
        const a = pi[it.from], b = pi[it.to], lb = lbl[idx];
        fstack.forEach(fr => { fr.ids.push(a, b); });
        if (a === b) {
          const ly = y + 16;
          rows.push({ it, idx, y: ly, self: true, lb });
          lastMsgY = ly; y = ly + 24 + 28;
          if (lb) right = Math.max(right, cx[a] + 36 + lb.w);
          else right = Math.max(right, cx[a] + 28);
        } else {
          const ly2 = y + 28;
          rows.push({ it, idx, y: ly2, lb });
          lastMsgY = ly2; y = ly2 + 20;
        }
        const r = rows[rows.length - 1];
        if (it.plus) { openAct[it.to] = (openAct[it.to] || []).concat([r.y]); }
        if (it.minus) {
          const st = openAct[it.from];
          if (st && st.length) { const y0 = st[st.length - 1]; openAct[it.from] = st.slice(0, -1); pushAct(it.from, y0, r.y, st.length - 1); }
        }
      } else if (it.t === "act") {
        const ref = lastMsgY == null ? y : lastMsgY;
        if (it.on) openAct[it.id] = (openAct[it.id] || []).concat([ref]);
        else {
          const st2 = openAct[it.id];
          if (st2 && st2.length) { const yy = st2[st2.length - 1]; openAct[it.id] = st2.slice(0, -1); pushAct(it.id, yy, ref, st2.length - 1); }
        }
      } else if (it.t === "note") {
        const ids = it.ids.map(id => pi[id]);
        fstack.forEach(fr => { ids.forEach(q => { fr.ids.push(q); }); });
        let nx, nw = it.w;
        if (it.pos === "over") {
          if (ids.length === 2) { const x1 = cx[Math.min(ids[0], ids[1])] - 16, x2 = cx[Math.max(ids[0], ids[1])] + 16; nx = x1; nw = Math.max(nw, x2 - x1); }
          else nx = cx[ids[0]] - nw / 2;
        } else if (it.pos === "right") nx = cx[ids[0]] + 12;
        else nx = cx[ids[0]] - 12 - nw;
        nx = rd4(nx);
        rows.push({ it, idx, y, nx, nw });
        left = Math.min(left, nx); right = Math.max(right, nx + nw);
        y += it.h + 16;
      } else if (it.t === "fs") {
        const fr = { op: it.op, text: it.text, y0: y, divs: [], depth: fstack.length, ids: [], below: 0 };
        fstack.push(fr); frames.push(fr);
        rows.push({ it, idx, y, frame: fr });
        y += 28;
      } else if (it.t === "fe") {
        const fr2 = fstack[fstack.length - 1];
        y += 4;
        const dv = { y, text: it.text };
        fr2.divs.push(dv);
        rows.push({ it, idx, y, frame: fr2, div: dv });
        y += 24;
      } else if (it.t === "ff") {
        const fr3 = fstack.pop();
        fr3.y1 = y;
        if (fstack.length) fstack[fstack.length - 1].below = Math.max(fstack[fstack.length - 1].below, fr3.below + 1);
        y += 16;
      }
    });
    /* 닫히지 않은 활성 막대는 마지막 메시지까지 */
    Object.keys(openAct).forEach(id => {
      openAct[id].forEach((y0, depth) => { pushAct(id, y0, lastMsgY, depth); });
    });
    const endY = y;

    frames.forEach(fr => {
      const lo = fr.ids.length ? Math.min.apply(null, fr.ids) : 0, hi = fr.ids.length ? Math.max.apply(null, fr.ids) : P.length - 1;
      const pad = 28 + 8 * fr.below;
      fr.x0 = rd4(cx[lo] - pad); fr.x1 = rd4(cx[hi] + pad);
      m.items.forEach((it, idx) => {
        if (it.t === "msg" && pi[it.from] === pi[it.to] && pi[it.from] === hi && lbl[idx]) fr.x1 = Math.max(fr.x1, rd4(cx[hi] + 36 + lbl[idx].w + 12 + 8 * fr.below));
      });
      const headW = tagW(fr.op) + 8 + (fr.text ? textW(`[${fr.text}]`, 12) : 0) + 16;
      fr.x1 = Math.max(fr.x1, fr.x0 + up4(headW));
      left = Math.min(left, fr.x0); right = Math.max(right, fr.x1);
    });
    /* 메모가 틀 가장자리를 넘으면 틀을 맞춘다 */
    rows.forEach(r => {
      if (r.it.t !== "note") return;
      frames.forEach(fr => {
        if (r.y >= fr.y0 && r.y <= fr.y1) {
          fr.x0 = Math.min(fr.x0, r.nx - 12 - 8 * fr.below); fr.x1 = Math.max(fr.x1, r.nx + r.nw + 12 + 8 * fr.below);
        }
      });
    });
    frames.forEach(fr => { fr.x0 = rd4(fr.x0); fr.x1 = rd4(fr.x1); left = Math.min(left, fr.x0); right = Math.max(right, fr.x1); });

    const dx = MARGIN - Math.floor(left / 4) * 4;
    const W = up4(right + dx + MARGIN), H = up4(endY + 8 + MARGIN);
    function X(v) { return v + dx; }

    const svg = el("svg", { "class": "cherrie-diagram__svg", style: `--_w:${W}px`, viewBox: `0 0 ${W} ${H}` });
    svg.appendChild(markers(pfx));

    /* 생명선 → 틀 → 활성 막대 → 메시지 → 상자 → 메모 → 틀 머리 */
    const lifeTop = MARGIN + boxH, lifeBot = endY - 12;
    P.forEach((p, i) => {
      svg.appendChild(el("line", { "class": "cherrie-diagram__lifeline", x1: f(X(cx[i])), y1: f(lifeTop), x2: f(X(cx[i])), y2: f(lifeBot) }));
    });
    frames.forEach(fr => {
      svg.appendChild(el("rect", { "class": "cherrie-diagram__frame", x: f(X(fr.x0)), y: f(fr.y0), width: f(fr.x1 - fr.x0), height: f(fr.y1 - fr.y0), rx: "4" }));
      fr.divs.forEach(dv => {
        svg.appendChild(el("line", { "class": "cherrie-diagram__frame", x1: f(X(fr.x0)), y1: f(dv.y), x2: f(X(fr.x1)), y2: f(dv.y) }));
      });
    });
    acts.forEach(a => {
      const ax = X(cx[a.i]) - 4 + 4 * a.depth;
      svg.appendChild(el("rect", { "class": "cherrie-diagram__node cherrie-diagram__node--store", x: f(ax), y: f(a.y0 - 8), width: "8", height: f(Math.max(16, a.y1 - a.y0 + 16)), rx: "0" }));
    });
    function barEdge(i, yv, towardRight) {
      let n = 0;
      acts.forEach(a => { if (a.i === i && yv >= a.y0 - 8 && yv <= a.y1 + 8) n = Math.max(n, a.depth + 1); });
      if (!n) return X(cx[i]);
      return towardRight ? X(cx[i]) + 4 + 4 * (n - 1) : X(cx[i]) - 4;
    }
    rows.forEach(r => {
      if (r.it.t !== "msg") return;
      const it = r.it, a = pi[it.from], b = pi[it.to];
      const cls = `cherrie-diagram__edge${it.dotted ? " cherrie-diagram__edge--async" : ""}`;
      const mk = it.head === "filled" ? "arrow" : (it.head === "open" ? "open" : (it.head === "cross" ? "cross" : ""));
      let attrs;
      if (a === b) {
        const x0 = barEdge(a, r.y, true), yy = r.y;
        attrs = { "class": cls, d: `M${f(x0)},${f(yy)} H${f(x0 + 20)} Q${f(x0 + 28)},${f(yy)} ${f(x0 + 28)},${f(yy + 8)} V${f(yy + 16)} Q${f(x0 + 28)},${f(yy + 24)} ${f(x0 + 20)},${f(yy + 24)} H${f(x0 + 4)}` };
        if (mk) attrs["marker-end"] = `url(#${pfx}${mk})`;
        svg.appendChild(el("path", attrs));
        if (r.lb) drawLabel(svg, { x: x0 + 36, y: yy + 12 - r.lb.h / 2, w: r.lb.w, h: r.lb.h }, r.lb, false);
        return;
      }
      const rightward = b > a;
      const xs = barEdge(a, r.y, rightward), xe = barEdge(b, r.y, !rightward);
      attrs = { "class": cls, d: `M${f(xs)},${f(r.y)} H${f(xe)}` };
      if (mk) attrs["marker-end"] = `url(#${pfx}${mk})`;
      svg.appendChild(el("path", attrs));
      if (r.lb) {
        const mx = rd4((xs + xe) / 2 - r.lb.w / 2);
        drawLabel(svg, { x: mx, y: r.y - LABEL_GAP - r.lb.h, w: r.lb.w, h: r.lb.h }, r.lb, false);
      }
    });
    P.forEach((p, i) => {
      const n = { shape: "rect", x: X(cx[i]) - p.w / 2, y: MARGIN, w: p.w, h: boxH, lines: p.lines, focal: false };
      const cls = `cherrie-diagram__node${p.actor ? " cherrie-diagram__node--external" : ""}`;
      const a = { x: f(n.x), y: f(n.y), width: f(n.w), height: f(n.h), rx: "6" };
      svg.appendChild(el("rect", Object.assign({ "class": "cherrie-diagram__node-mask" }, a)));
      svg.appendChild(el("rect", Object.assign({ "class": cls }, a)));
      svg.appendChild(nameText(p.lines, X(cx[i]), n.y + n.h / 2));
    });
    rows.forEach(r => {
      const it = r.it;
      if (it.t === "note") {
        const a = { x: f(X(r.nx)), y: f(r.y), width: f(r.nw), height: f(it.h), rx: "4" };
        svg.appendChild(el("rect", Object.assign({ "class": "cherrie-diagram__node-mask" }, a)));
        svg.appendChild(el("rect", Object.assign({ "class": "cherrie-diagram__node cherrie-diagram__node--store cherrie-diagram__node--external" }, a)));
        const t = el("text", { "class": "cherrie-diagram__note-text", "text-anchor": "middle", x: f(X(r.nx) + r.nw / 2), y: f(r.y + 8 + 12) });
        if (it.lines.length === 1) t.textContent = it.lines[0];
        else it.lines.forEach((l, i2) => { const ts = el("tspan", { x: f(X(r.nx) + r.nw / 2) }, l); if (i2) ts.setAttribute("dy", "16"); t.appendChild(ts); });
        svg.appendChild(t);
      } else if (it.t === "fs") {
        const fr = r.frame, tw = tagW(fr.op);
        svg.appendChild(el("rect", { "class": "cherrie-diagram__node-mask", x: f(X(fr.x0) + 8), y: f(fr.y0 + 4), width: String(tw), height: "16", rx: "2" }));
        svg.appendChild(el("rect", { "class": "cherrie-diagram__tag", x: f(X(fr.x0) + 8), y: f(fr.y0 + 4), width: String(tw), height: "16", rx: "2" }));
        svg.appendChild(el("text", { "class": "cherrie-diagram__tag-text", x: f(X(fr.x0) + 8 + tw / 2), y: f(fr.y0 + 16), "text-anchor": "middle" }, fr.op));
        if (fr.text) svg.appendChild(el("text", { "class": "cherrie-diagram__zone-label", x: f(X(fr.x0) + 8 + tw + 8), y: f(fr.y0 + 16) }, `[${fr.text}]`));
      } else if (it.t === "fe" && r.div) {
        if (r.div.text) svg.appendChild(el("text", { "class": "cherrie-diagram__zone-label", x: f(X(r.frame.x0) + 16), y: f(r.div.y + 16) }, `[${r.div.text}]`));
      }
    });

    return { svg, W, H, warnings: [], geom: null };
  }

  /* ───────────── 이름·설명·그림 조립 ───────────── */
  const KIND_NAME = { flow: "흐름도", state: "상태도", seq: "시퀀스 다이어그램" };

  function labelList(m) {
    const items = m.kind === "seq" ? m.parts.map(p => oneLine(p.lines))
      : m.nodes.filter(n => n.shape !== "start" && n.shape !== "end").map(n => oneLine(n.lines));
    return items;
  }
  function autoTitle(m) {
    const names = labelList(m);
    let s = names.slice(0, 3).join(", ");
    if (names.length > 3) s += ` 외 ${names.length - 3}개`;
    return `${KIND_NAME[m.kind]}: ${s}`;
  }
  function autoDesc(m) {
    if (m.kind === "seq") {
      const msgs = m.items.filter(it => it.t === "msg");
      return `참여자 ${m.parts.length}명이 주고받는 메시지 ${msgs.length}개를 위에서 아래로 시간 순서대로 그린 그림.`;
    }
    const name = id => { const n = m.byId[id]; return n.shape === "start" ? "시작" : (n.shape === "end" ? "끝" : oneLine(n.lines)); };
    const pairs = m.edges.slice(0, 6).map(e => `${name(e.from)}에서 ${Cherrie.format.particle(name(e.to), "으로/로")}`);
    return `노드 ${m.nodes.length}개와 연결 ${m.edges.length}개. ${pairs.join(", ")}${m.edges.length > 6 ? " 등으로 이어진다." : " 이어진다."}`;
  }

  function sizeOf(m) {
    return m.kind === "seq"
      ? { nodes: m.parts.length, edges: m.items.filter(it => it.t === "msg").length }
      : { nodes: m.nodes.length, edges: m.edges.length };
  }

  function assemble(m, built, opts, pfx) {
    const title = m.accTitle || opts.title || autoTitle(m);
    const desc = m.accDescr || autoDesc(m);
    const caption = opts.caption != null && opts.caption !== "" ? opts.caption : m.accDescr;
    const svg = built.svg;
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-labelledby", `${pfx}title ${pfx}desc`);
    svg.insertBefore(el("desc", { id: `${pfx}desc` }, desc), svg.firstChild);
    svg.insertBefore(el("title", { id: `${pfx}title` }, title), svg.firstChild);

    const fig = document.createElement("figure");
    fig.className = "cherrie-diagram cherrie-diagram--rendered";
    fig.setAttribute("data-renderer", "armatura");
    fig.setAttribute("data-kind", m.kind);
    const scroll = document.createElement("div");
    scroll.className = "cherrie-diagram__scroll";
    scroll.setAttribute("role", "region");
    scroll.tabIndex = 0;
    scroll.appendChild(svg);
    fig.appendChild(scroll);
    if (caption) {
      const cap = document.createElement("figcaption");
      cap.className = "cherrie-diagram__caption"; cap.id = `${pfx}cap`; cap.textContent = caption;
      scroll.setAttribute("aria-labelledby", `${pfx}cap`);
      fig.appendChild(cap);
    } else scroll.setAttribute("aria-label", title);
    const sz = sizeOf(m);
    const over = sz.nodes > MAX_NODES || sz.edges > MAX_EDGES;
    if (over) {
      const note = document.createElement("p");
      note.className = "cherrie-text cherrie-text--caption cherrie-text--subtle cherrie-diagram__budget";
      note.textContent = "노드가 많습니다 — 개요와 세부로 나눠 그리기를 권합니다";
      fig.appendChild(note);
    }
    fig.__armaturaDiagram = {
      kind: m.kind, nodes: sz.nodes, edges: sz.edges, overBudget: over, ignored: m.ignored.slice(),
      warnings: built.warnings, width: built.W, height: built.H, geom: built.geom, title
    };
    return fig;
  }

  function slugOf(opts) {
    const s = opts && opts.slug ? String(opts.slug).replace(/[^A-Za-z0-9_-]/g, "-") : "";
    return `dgr-${s || ++uid}-`;
  }

  /* 원문 → <figure class="cherrie-diagram">. 지원 밖이거나 그리지 못하면 null */
  function fromMermaid(source, opts) {
    opts ??= {};
    const m = parse(source);
    if (!m) return Promise.resolve(null);
    const pfx = slugOf(opts);
    try {
      if (m.kind === "seq") return Promise.resolve(assemble(m, buildSeqSvg(m, pfx), opts, pfx));
    } catch (e) { lastReason = String(e && e.message || e); return Promise.resolve(null); }
    return loadElk().then(elk => layoutGraph(m, elk)).then(G => assemble(m, buildGraphSvg(m, G, pfx), opts, pfx)).catch(e => {
      lastReason = String(e && e.message || e);
      return null;
    });
  }

  function supports(source) { return !!parse(source); }

  Cherrie.diagram = {
    fromMermaid,
    supports,
    /* 시험용: 파서와 마지막 실패 이유 */
    _parse: parse,
    _reason() { return lastReason; },
    _layoutGraph: layoutGraph,
    _buildGraphSvg: buildGraphSvg,
    _setElk(e) { elkInstance = e; }
  };
})();
