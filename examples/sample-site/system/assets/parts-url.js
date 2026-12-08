/* 부품 이름 목록 → 그 부품들이 쓰는 압축 파일(dist/parts/)을 순서대로 이은 묶음 주소(jsDelivr combine).
   scripts/parts.py 와 같은 규칙이고, 자료도 같은 dist/parts.json 이다(build.py 가 data.js 의 parts 로 옮긴다).
   규칙은 scripts/parts.py 머리 설명 1~6. 두 구현이 같은 답을 내는지는 tools/capture/test-parts.mjs 가 본다.
   판은 배포 때 app.js 의 SITE_VERSION 에 찍힌 태그를 넘긴다. 판이 없으면(로컬 사본·file://) Pages 의 전체 압축판 주소다. */
(function (root) {
  const TAG = /^v\d+\.\d+\.\d+$/;
  const stem = f => f.replace(/\.[^.]+$/, "");
  const cmp = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

  /* 묶음에 넣을 수 있는 아이콘 이름(dist/parts/icons/ 파일마다 하나, 이름 차례) */
  function iconNames(data) {
    const head = `${data.dir}icons/`;
    return Object.keys(data.size).filter(k => k.startsWith(head)).map(k => k.slice(head.length, -".min.js".length)).sort(cmp);
  }

  /* extra: 부품 미리보기 밖에서 더 쓰는 아이콘 이름. 부품의 icons 는 미리보기에 나온 것뿐이다 */
  function resolve(names, data, extra) {
    extra = extra || [];
    const comps = data.components;
    const unknown = names.filter(n => !comps[n]);
    const have = new Set(iconNames(data));
    const unknownIcons = extra.filter(n => !have.has(n));
    const css = new Set(data.always.css), js = new Set(data.always.js), icons = new Set(extra.filter(n => have.has(n)));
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
        Array.from(icons).sort(cmp).forEach(n => jsPaths.push(`icons/${n}.min.js`));
        jsPaths.push(`js/${stem(f)}.min.js`);
      } else if (js.has(f)) jsPaths.push(`js/${stem(f)}.min.js`);
    });
    return { css: cssPaths, js: jsPaths, unknown, unknownIcons };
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

  function urls(names, data, tag, extra) {
    const r = resolve(names, data, extra);
    const miss = { unknown: r.unknown, unknownIcons: r.unknownIcons };
    if (!(tag && TAG.test(tag))) {
      const full = data.full;
      return { css: [data.pages + full.css], js: [data.pages + full.js],
        br: { css: data.size[full.css], js: data.size[full.js] }, pinned: false, ...miss };
    }
    const base = `gh/${data.repo}@${tag}/${data.dir}`;
    const sum = list => list.reduce((n, p) => n + data.size[data.dir + p], 0);
    return { css: chunk(r.css.map(p => base + p), data), js: chunk(r.js.map(p => base + p), data),
      br: { css: sum(r.css), js: sum(r.js) }, pinned: true, ...miss };
  }

  function html(u) {
    return u.css.map(x => `<link rel="stylesheet" href="${x}">`).concat(u.js.map(x => `<script src="${x}"></script>`));
  }

  root.ArmaturaParts = { resolve, urls, html, iconNames };
})(typeof window !== "undefined" ? window : globalThis);
