/* 잇다(가상의 일정 알림 라이브러리) 문서 사이트의 고정 사전.
   문서 트리, 버전, 검색 항목을 손으로 적는다. 실제 라이브러리가 아니다. */
(() => {
  /* 문서 트리. 묶음(group) 아래 쪽(page)과 절(anchor)이 있다.
     page 는 <div data-page> 값과 같고, 지금 쪽 표시는 이 값으로 고른다. */
  const TREE = [
    { id: "start", label: "시작하기", icon: "house", items: [
      { label: "설치와 첫 알림", href: "index.html", page: "index" },
      { label: "알림 권한 받기", href: "index.html#permission", page: "index", anchor: "permission" }
    ] },
    { id: "guide", label: "안내서", icon: "file-text", items: [
      { label: "반복 알림과 시간대", href: "guide.html", page: "guide" },
      { label: "전달 실패와 다시 보내기", href: "guide.html#retry", page: "guide", anchor: "retry" },
      { label: "테스트에서 시계 멈추기", href: "guide.html#testing", page: "guide", anchor: "testing" }
    ] },
    { id: "api", label: "API 참조", icon: "list-bullets", items: [
      { label: "함수 목록", href: "api.html", page: "api" },
      { label: "createReminder", href: "api.html#create-reminder", page: "api", anchor: "create-reminder", code: true },
      { label: "scheduleRecurringReminderWithTimezoneAwareness", href: "api.html#schedule-recurring", page: "api", anchor: "schedule-recurring", code: true },
      { label: "cancelReminder", href: "api.html#cancel-reminder", page: "api", anchor: "cancel-reminder", code: true },
      { label: "onDelivered", href: "api.html#on-delivered", page: "api", anchor: "on-delivered", code: true },
      { label: "configure", href: "api.html#configure", page: "api", anchor: "configure", code: true },
      { label: "setQuietHours", href: "api.html#set-quiet-hours", page: "api", anchor: "set-quiet-hours", code: true }
    ] },
    { id: "changelog", label: "변경 기록", icon: "clock", items: [
      { label: "버전별 변경", href: "changelog.html", page: "changelog" }
    ] }
  ];

  /* 쪽 순서. 이전·다음 쪽 링크와 경로(Breadcrumb)가 쓴다. */
  const PAGES = [
    { page: "index", title: "설치와 첫 알림", group: "시작하기", href: "index.html" },
    { page: "guide", title: "반복 알림과 시간대", group: "안내서", href: "guide.html" },
    { page: "api", title: "API 참조", group: "API 참조", href: "api.html" },
    { page: "changelog", title: "변경 기록", group: "변경 기록", href: "changelog.html" }
  ];

  /* 버전. 맨 앞이 최신이다. endOfSupport 가 있으면 지원이 끝난 버전이다. */
  const VERSIONS = [
    { id: "3.2", label: "3.2 (최신)" },
    { id: "3.1", label: "3.1" },
    { id: "3.0", label: "3.0" },
    { id: "2.4", label: "2.4", endOfSupport: "2026-06-30" }
  ];

  /* 검색 항목(명령 팔레트). href 는 쪽 주소와 절 앵커. */
  const SEARCH = [
    { id: "p-index", group: "쪽", name: "설치와 첫 알림", hint: "시작하기", icon: "house", href: "index.html", keywords: "install npm pnpm yarn 설치 시작" },
    { id: "p-guide", group: "쪽", name: "반복 알림과 시간대", hint: "안내서", icon: "file-text", href: "guide.html", keywords: "recurring timezone 반복 시간대 서머타임" },
    { id: "p-api", group: "쪽", name: "API 참조", hint: "함수 목록", icon: "list-bullets", href: "api.html", keywords: "api reference 함수" },
    { id: "p-changelog", group: "쪽", name: "변경 기록", hint: "버전별 변경", icon: "clock", href: "changelog.html", keywords: "changelog release 릴리스 버전" },
    { id: "s-permission", group: "절", name: "알림 권한 받기", hint: "설치와 첫 알림", icon: "file-text", href: "index.html#permission", keywords: "permission 권한 Notification" },
    { id: "s-first", group: "절", name: "첫 알림 보내기", hint: "설치와 첫 알림", icon: "file-text", href: "index.html#first", keywords: "first example 예제" },
    { id: "s-rule", group: "절", name: "반복 규칙 쓰기", hint: "반복 알림과 시간대", icon: "file-text", href: "guide.html#rule", keywords: "every weekly daily 매주 매일" },
    { id: "s-dst", group: "절", name: "시각이 없거나 두 번 오는 날", hint: "반복 알림과 시간대", icon: "file-text", href: "guide.html#dst", keywords: "dst daylight 서머타임 일광 절약" },
    { id: "s-states", group: "절", name: "알림의 상태", hint: "반복 알림과 시간대", icon: "file-text", href: "guide.html#states", keywords: "state 상태 lifecycle" },
    { id: "s-retry", group: "절", name: "전달 실패와 다시 보내기", hint: "반복 알림과 시간대", icon: "file-text", href: "guide.html#retry", keywords: "retry backoff 재시도 실패" },
    { id: "s-devpanel", group: "절", name: "개발 중에 예약 목록 보기", hint: "반복 알림과 시간대", icon: "file-text", href: "guide.html#devpanel", keywords: "devtools panel 개발 단축키" },
    { id: "s-testing", group: "절", name: "테스트에서 시계 멈추기", hint: "반복 알림과 시간대", icon: "file-text", href: "guide.html#testing", keywords: "test freezeClock 테스트" },
    { id: "a-create", group: "API", name: "createReminder", hint: "알림 하나를 예약합니다", icon: "list-bullets", href: "api.html#create-reminder", keywords: "예약 만들기" },
    { id: "a-recurring", group: "API", name: "scheduleRecurringReminderWithTimezoneAwareness", hint: "반복 알림을 예약합니다", icon: "list-bullets", href: "api.html#schedule-recurring", keywords: "반복 recurring 시간대" },
    { id: "a-cancel", group: "API", name: "cancelReminder", hint: "예약을 지웁니다", icon: "list-bullets", href: "api.html#cancel-reminder", keywords: "취소 삭제" },
    { id: "a-delivered", group: "API", name: "onDelivered", hint: "보낸 뒤 결과를 받습니다", icon: "list-bullets", href: "api.html#on-delivered", keywords: "이벤트 콜백 handler" },
    { id: "a-quiet", group: "API", name: "setQuietHours", hint: "더 이상 쓰지 않음", icon: "list-bullets", href: "api.html#set-quiet-hours", keywords: "조용한 시간 quiet deprecated" },
    { id: "a-configure", group: "API", name: "configure", hint: "전역 설정을 바꿉니다", icon: "list-bullets", href: "api.html#configure", keywords: "설정 quietHours" }
  ];

  window.DocsSite = { TREE, PAGES, VERSIONS, SEARCH, LATEST: VERSIONS[0].id };
})();
