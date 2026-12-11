/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/headless/dom/facts.js. 다시 만들기: node scripts/build_packages.mjs */
export function eventFacts(e, target) {
  const out = {};
  if (target && (target.type === "checkbox" || target.type === "radio")) out.checked = !!target.checked;
  if (e && e.type === "paste" && e.clipboardData) out.text = e.clipboardData.getData("text") || "";
  if (e && e.type === "paste" && target) {
    try {
      if (typeof target.selectionStart === "number") out.selection = [target.selectionStart, target.selectionEnd];
    } catch {
    }
  }
  const list = e && e.type === "drop" && e.dataTransfer ? e.dataTransfer.files : target && target.type === "file" ? target.files : null;
  if (list) out.files = Array.from(list);
  if (e && e.type === "submit") out.noValidate = !!(e.submitter && e.submitter.formNoValidate);
  return out;
}
