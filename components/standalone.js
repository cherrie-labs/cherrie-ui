/* 미리보기를 그대로 열 때(파일로 열거나, 샘플 사이트가 iframe 으로 넣을 때) 토큰·컴포넌트 스타일과 스크립트를 불러온다.
   디자인 시스템 페이지와 캡처 도구처럼 스스로 넣는 곳에서는 이미 Armatura 나 토큰이 있으므로 아무것도 하지 않는다.
   각 preview.html 의 <head> 바로 뒤에 <script src="../standalone.js"></script> 로 둔다. */
if (!window.Armatura && !getComputedStyle(document.documentElement).getPropertyValue("--bg").trim()) {
  document.write(
    '<link rel="stylesheet" href="../../tokens.css">' +
    '<link rel="stylesheet" href="../bundle.css">' +
    '<style>html{background:var(--bg);color:var(--text)}</style>' +
    '<script src="../bundle.js"><\/script>'
  );
}
