/* 부품 이름 목록 → 그 부품들이 쓰는 압축 파일(dist/parts/)을 순서대로 이은 묶음 주소(jsDelivr combine).
   scripts/parts.py 와 같은 규칙이고, 자료도 같은 dist/parts.json 이다(build.py 가 data.js 의 parts 로 옮긴다).
   규칙은 scripts/parts.py 머리 설명 1~6. 두 구현이 같은 답을 내는지는 tools/capture/test-parts.mjs 가 본다.
   판은 배포 때 app.js 의 SITE_VERSION 에 찍힌 태그를 넘긴다. 판이 없으면(로컬 사본·file://) Pages 의 전체 압축판 주소다. */
(function (root) {
  const TAG = /^v\d+\.\d+\.\d+$/;
  const stem = f => f.replace(/\.[^.]+$/, "");

  function resolve(names, data) {
    const comps = data.components;
    const unknown = names.filter(n => !comps[n]);
    const css = new Set(data.always.css), js = new Set(data.always.js), icons = new Set();
    names.filter(n => comps[n]).forEach(n => {
      comps[n].css.forEach(f => css.add(f));
      comps[n].js.forEach(f => js.add(f));
      comps[n].icons.forEach(f => icons.add(f));
    });
    const cssPaths = [data.tokens].concat(data.order.css.filter(f => css.has(f)).map(f => `css/${stem(f)}.min.css`));
    const jsPaths = [];
    data.order.js.forEach(f => {
      if (f === data.iconRuntime) {
        /* 이름 차례는 파이썬 sorted 와 같게 코드 단위로 견준다(localeCompare 를 쓰지 않는다) */
        Array.from(icons).sort((a, b) => (a < b ? -1 : a > b ? 1 : 0)).forEach(n => jsPaths.push(`icons/${n}.min.js`));
        jsPaths.push(`js/${stem(f)}.min.js`);
      } else if (js.has(f)) jsPaths.push(`js/${stem(f)}.min.js`);
    });
    return { css: cssPaths, js: jsPaths, unknown };
  }

  function chunk(entries, data) {
    const out = [];
    let cur = [];
    entries.forEach(e => {
      if (cur.length && (data.cdn + cur.concat([e]).join(",")).length > data.limit) {
        out.push(data.cdn + cur.join(","));
        cur = [];
      }
      cur.push(e);
    });
    if (cur.length) out.push(data.cdn + cur.join(","));
    return out;
  }

  function urls(names, data, tag) {
    const r = resolve(names, data);
    if (!(tag && TAG.test(tag))) {
      const full = data.full;
      return { css: [data.pages + full.css], js: [data.pages + full.js],
        br: { css: data.size[full.css], js: data.size[full.js] }, pinned: false, unknown: r.unknown };
    }
    const base = `gh/${data.repo}@${tag}/${data.dir}`;
    const sum = list => list.reduce((n, p) => n + data.size[data.dir + p], 0);
    return { css: chunk(r.css.map(p => base + p), data), js: chunk(r.js.map(p => base + p), data),
      br: { css: sum(r.css), js: sum(r.js) }, pinned: true, unknown: r.unknown };
  }

  function html(u) {
    return u.css.map(x => `<link rel="stylesheet" href="${x}">`).concat(u.js.map(x => `<script src="${x}"></script>`));
  }

  root.ArmaturaParts = { resolve, urls, html };
})(typeof window !== "undefined" ? window : globalThis);
