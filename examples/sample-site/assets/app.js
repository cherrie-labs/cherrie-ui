/* 세 화면이 함께 쓰는 조각. 값은 SampleData, 꼴은 Armatura.format 에서만 만든다. */
(function () {
  var F = function () { return window.Armatura.format; };

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }

  function badge(o) {
    return '<span class="ui-badge' + (o.tone ? " ui-badge--" + o.tone : "") + '"><span class="ui-badge__dot"></span>' + esc(o.status) + "</span>";
  }

  function won(n) { return F().currency(n); }

  function metaItem(k, v) {
    return '<div class="ui-metadata__item"><dt>' + esc(k) + "</dt><dd>" + v + "</dd></div>";
  }

  /* 주문 하나의 처리 기록. 상태에 따라 지나온 단계만 보인다. */
  function history(o) {
    var steps = [
      { at: o.ts, title: "주문 접수", desc: o.product + " " + o.qty + "개" },
      { at: o.ts + 0.4 * 3600000, title: "결제 완료", desc: "신용카드" },
      { at: o.ts + 20 * 3600000, title: "출고", desc: "CJ대한통운 송장 등록" },
      { at: o.ts + 60 * 3600000, title: "배송 완료", desc: o.region }
    ];
    var reach = { "결제 대기": 1, "출고 준비": 2, "배송 중": 3, "배송 완료": 4, "취소": 1 }[o.status];
    var shown = steps.slice(0, reach).reverse();
    if (o.status === "취소") shown.unshift({ at: o.ts + 1 * 3600000, title: "주문 취소", desc: "고객 요청", tone: "danger" });
    return '<ol class="ui-timeline">' + shown.map(function (s, i) {
      return '<li class="ui-timeline__item' + (s.tone ? " ui-timeline__item--" + s.tone : "") + '"' + (i === 0 ? ' aria-current="step"' : "") + ">" +
        '<span class="ui-timeline__dot"></span><div class="ui-timeline__body">' +
        '<time class="ui-timeline__time">' + F().date(s.at) + "</time>" +
        '<p class="ui-timeline__title">' + esc(s.title) + "</p>" +
        '<p class="ui-timeline__desc">' + esc(s.desc) + "</p></div></li>";
    }).join("") + "</ol>";
  }

  function ready(fn) {
    if (window.Armatura && document.readyState !== "loading") fn();
    else window.addEventListener("DOMContentLoaded", fn);
  }

  window.App = { esc: esc, badge: badge, won: won, metaItem: metaItem, history: history, ready: ready };
})();
