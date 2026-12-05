/* DateTimeInput — 날짜 칸과 시각 칸을 한 칸으로 묶는다. 폼 값은 ISO YYYY-MM-DDTHH:MM (시간대 표시 없음).
   아래에 이 기기의 시간대를 Intl 로 읽어 한 줄로 보인다.
   <div class="ui-field ui-datetime-input" data-ui="datetime-input" data-name="starts-at" data-value="2026-10-17T14:30"
        data-min="2026-10-01" data-max="2026-12-31" data-time-step="30" data-hour12 data-quick="today,tomorrow">
     <span class="ui-field__label">회의 시작</span>
   </div>
   명령형: Armatura.datetimeInput.get(el) → {getValue, setValue, setOptions, setDisabled, setReadOnly}. */
(function () {
  var inst = new WeakMap();
  var U;

  function setup(host) {
    U = Armatura.dateUtil;
    var d = host.dataset;
    var idBase = U.uid("ui-dt");

    var label = host.querySelector(".ui-field__label");
    if (label && !label.id) label.id = idBase + "-l";

    var row = document.createElement("div");
    row.className = "ui-datetime-input__row";
    row.setAttribute("role", "group");
    if (label) row.setAttribute("aria-labelledby", label.id);

    var minDate = (d.min || "").slice(0, 10), maxDate = (d.max || "").slice(0, 10);
    var dv = U.splitDateTime(d.value || "");
    var dateHost = document.createElement("div");
    dateHost.className = "ui-field ui-date-input";
    dateHost.setAttribute("data-ui", "date-input");
    if (dv) dateHost.setAttribute("data-value", dv.date);
    if (minDate) dateHost.setAttribute("data-min", minDate);
    if (maxDate) dateHost.setAttribute("data-max", maxDate);
    if (d.format) dateHost.setAttribute("data-format", d.format);
    if (d.quick) dateHost.setAttribute("data-quick", d.quick);
    if (d.weekStart) dateHost.setAttribute("data-week-start", d.weekStart);
    var dateIn = document.createElement("input");
    dateIn.className = "ui-input"; dateIn.setAttribute("aria-label", "날짜"); dateIn.placeholder = d.format === "long" ? "2026년 10월 17일" : "YYYY-MM-DD";
    dateHost.appendChild(dateIn);

    var timeHost = document.createElement("div");
    timeHost.className = "ui-field ui-time-input";
    timeHost.setAttribute("data-ui", "time-input");
    if (dv) timeHost.setAttribute("data-value", dv.time);
    if (d.timeStep) timeHost.setAttribute("data-step", d.timeStep);
    if (d.timeMin) timeHost.setAttribute("data-min", d.timeMin);
    if (d.timeMax) timeHost.setAttribute("data-max", d.timeMax);
    if (d.hour12 !== undefined) timeHost.setAttribute("data-hour12", d.hour12 || "true");
    var timeIn = document.createElement("input");
    timeIn.className = "ui-input"; timeIn.setAttribute("aria-label", "시각"); timeIn.placeholder = d.hour12 !== undefined ? "오후 2:30" : "14:30";
    timeHost.appendChild(timeIn);

    row.appendChild(dateHost); row.appendChild(timeHost);

    var tz = document.createElement("p");
    tz.className = "ui-field__help ui-datetime-input__tz";
    tz.id = idBase + "-tz";
    tz.innerHTML = '<i class="ui-icon ui-icon--sm" data-icon="globe-hemisphere-east"></i><span></span>';
    tz.querySelector("span").textContent = "시간대: " + U.timeZoneLabel(d.timezone);
    dateIn.setAttribute("aria-describedby", tz.id); timeIn.setAttribute("aria-describedby", tz.id);

    var hidden = document.createElement("input");
    hidden.type = "hidden"; if (d.name) hidden.name = d.name;

    var anchor = host.querySelector(".ui-field__help");
    host.insertBefore(row, anchor || null);
    host.insertBefore(tz, anchor || null);
    host.appendChild(hidden);
    Armatura.init(row);
    Armatura.init(tz);

    var dateApi = Armatura.dateInput.get(dateHost);
    var timeApi = Armatura.timeInput.get(timeHost);
    var value = "";

    function setError(msg) { U.showError(host, [dateIn, timeIn], msg, row); }
    function show(iso) {
      var p = U.splitDateTime(iso);
      if (!p) return U.format(U.parseISO(iso.slice(0, 10)), d.format === "long" ? "long" : "iso");
      return U.format(U.parseISO(p.date), d.format === "long" ? "long" : "iso") + " " + U.formatTime(U.parseHHMM(p.time), d.hour12 !== undefined);
    }
    function problem(v) {
      var lo = d.min && d.min.length > 10 ? d.min : "", hi = d.max && d.max.length > 10 ? d.max : "";
      if (lo && v < lo) return show(lo) + " 이후로 고를 수 있습니다.";
      if (hi && v > hi) return show(hi) + " 이전으로 고를 수 있습니다.";
      return "";
    }
    function combine() {
      var dvv = dateApi.getValue(), tvv = timeApi.getValue();
      var v = dvv && tvv ? dvv + "T" + tvv : "";
      var msg = v ? problem(v) : "";
      if (msg) { v = ""; setError(msg); } else if (host.querySelector(":scope > .ui-field__error:not([hidden])")) setError("");
      hidden.value = v;
      if (v !== value) {
        value = v;
        hidden.dispatchEvent(new Event("change", { bubbles: true }));
        host.dispatchEvent(new CustomEvent("ui-datetime-input:change", { bubbles: true, detail: { value: v } })); /* 옛 이름도 보낸다(다음 큰 판에서 뺀다) */ host.dispatchEvent(new CustomEvent("datetime-input:change", { bubbles: true, detail: { value: v } }));
      }
    }
    function onChild(e) { if (e.target !== host) combine(); }
    function onFocusOut(e) {
      if (e.relatedTarget && host.contains(e.relatedTarget)) return;
      var a = !!dateApi.getValue(), b = !!timeApi.getValue();
      if (d.required !== undefined && (a !== b) ) setError(a ? "시각을 입력해 주세요." : "날짜를 입력해 주세요.");
    }
    host.addEventListener("ui-date-input:change", onChild);
    host.addEventListener("ui-time-input:change", onChild);
    host.addEventListener("focusout", onFocusOut);

    function applyState() {
      var off = host.hasAttribute("data-disabled"), ro = host.hasAttribute("data-readonly");
      dateApi.setDisabled(off); timeApi.setDisabled(off);
      dateApi.setReadOnly(ro); timeApi.setReadOnly(ro);
    }
    var mo = new MutationObserver(applyState);
    mo.observe(host, { attributes: true, attributeFilter: ["data-disabled", "data-readonly"] });
    applyState();
    combine();

    var api = {
      el: host,
      getValue: function () { return value; },
      setValue: function (iso) {
        var p = U.splitDateTime(iso);
        dateApi.setValue(p ? p.date : ""); timeApi.setValue(p ? p.time : "");
        combine();
      },
      setOptions: function (patch) {
        if ("min" in patch) { patch.min ? d.min = patch.min : delete d.min; dateApi.setOptions({ min: (patch.min || "").slice(0, 10) }); }
        if ("max" in patch) { patch.max ? d.max = patch.max : delete d.max; dateApi.setOptions({ max: (patch.max || "").slice(0, 10) }); }
        if ("isDisabled" in patch) dateApi.setOptions({ isDisabled: patch.isDisabled });
        var t = {};
        if ("timeMin" in patch) t.min = patch.timeMin;
        if ("timeMax" in patch) t.max = patch.timeMax;
        if ("timeStep" in patch) t.step = patch.timeStep;
        if (Object.keys(t).length) timeApi.setOptions(t);
      },
      setDisabled: function (on) { on ? host.setAttribute("data-disabled", "") : host.removeAttribute("data-disabled"); },
      setReadOnly: function (on) { on ? host.setAttribute("data-readonly", "") : host.removeAttribute("data-readonly"); },
      validate: function () { var a = dateApi.validate(), b = timeApi.validate(); return a && b; }
    };
    inst.set(host, api);
    return function cleanup() {
      mo.disconnect();
      host.removeEventListener("ui-date-input:change", onChild);
      host.removeEventListener("ui-time-input:change", onChild);
      host.removeEventListener("focusout", onFocusOut);
      inst.delete(host);
    };
  }

  function get(idOrEl) {
    var el = Armatura.byId(idOrEl);
    if (el && !inst.get(el)) Armatura.init(el.parentNode || document);
    return el && inst.get(el);
  }

  Promise.resolve().then(function () { Armatura.register("datetime-input", setup); });
  Armatura.datetimeInput = { get: get };
})();
