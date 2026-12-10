/* FormLayout — 오류 요약의 링크가 해당 칸으로 포커스를 옮긴다.
   마크업: <form class="cherrie-form-layout" data-cherrie="form-layout"> 안에 <div class="cherrie-alert cherrie-alert--danger cherrie-form-layout__summary" role="alert" tabindex="-1" hidden>.
   요약 목록의 <a href="#칸id"> 를 누르면 그 칸으로 스크롤하고 포커스를 둔다.
   Cherrie.formLayout.showSummary(form, [{ id, message }]) 가 요약을 채우고 보이고 포커스를 요약으로 옮긴다. hideSummary(form) 로 숨긴다. */
(() => {
  function summaryOf(form) {
    return form.querySelector(".cherrie-form-layout__summary");
  }

  function focusField(id) {
    const f = document.getElementById(id);
    if (!f) return false;
    f.scrollIntoView({ block: "center", behavior: Cherrie.motion.reduced() ? "auto" : "smooth" });
    f.focus({ preventScroll: true });
    return true;
  }

  function showSummary(form, errors) {
    const box = summaryOf(form);
    const list = box && box.querySelector(".cherrie-form-layout__errors");
    if (!box || !list) return;
    list.textContent = "";
    /* 요약은 칸이 화면에 놓인 순서(문서 순서)로 적는다. 검사 함수가 칸을 어떤 순서로 돌았든 위에서 아래로 읽고 고친다.
       문서에 없는 칸은 맨 뒤에 둔다. 쪽 검사 「오류 요약 순서」가 잰다 */
    const at = er => document.getElementById(er.id);
    errors = errors.slice().sort((a, b) => {
      const x = at(a), y = at(b);
      if (!x || !y) return (x ? 0 : 1) - (y ? 0 : 1);
      return x === y ? 0 : x.compareDocumentPosition(y) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
    });
    errors.forEach(er => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = `#${er.id}`;
      a.textContent = er.message;
      li.appendChild(a);
      list.appendChild(li);
    });
    const title = box.querySelector(".cherrie-alert__title");
    if (title) title.textContent = `입력을 확인해 주세요. 오류가 ${errors.length}개 있습니다`;
    box.hidden = false;
    box.focus();
  }

  function hideSummary(form) {
    const box = summaryOf(form);
    if (box) box.hidden = true;
  }

  Cherrie.register("form-layout", form => {
    function onClick(e) {
      const a = e.target.closest && e.target.closest(".cherrie-form-layout__errors a[href^='#']");
      if (!a || !form.contains(a)) return;
      if (focusField(a.getAttribute("href").slice(1))) e.preventDefault();
    }
    form.addEventListener("click", onClick);
    return function cleanup() { form.removeEventListener("click", onClick); };
  });

  Cherrie.formLayout = { focusField, showSummary, hideSummary };
})();
