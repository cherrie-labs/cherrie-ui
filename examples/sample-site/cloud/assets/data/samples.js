/* 서비스 쪽 값: 배포 기능 목록, 배포 흐름 다섯 단계, CLI·설정 파일 예제 코드.
   주소·토큰·번호는 예시다(ttium.example, 시험 토큰 TEST_…). */
(() => {
  const FEATURES = [
    { icon: "git-pull-request", title: "풀 리퀘스트마다 미리보기", desc: "풀 리퀘스트를 열면 그 가지만 빌드해 따로 주소를 띄웁니다. 검토 댓글에 주소가 붙습니다." },
    { icon: "arrow-counter-clockwise", title: "누르기 한 번 되돌리기", desc: "지난 배포 30개를 그대로 보관합니다. 다시 빌드하지 않고 바로 앞 배포로 돌아갑니다." },
    { icon: "check-circle", title: "운영 반영 승인", desc: "운영 환경은 정한 사람이 승인해야 반영합니다. 누가 언제 승인했는지 남습니다." },
    { icon: "clock", title: "예약 배포", desc: "행사 시작 같은 시각을 정해 두면 그 시각에 운영으로 반영합니다." },
    { icon: "stack", title: "빌드 캐시", desc: "의존성과 바뀌지 않은 파일은 캐시에서 꺼냅니다. 평균 빌드가 48초입니다." },
    { icon: "globe-hemisphere-east", title: "두 리전 동시 반영", desc: "서울과 도쿄에 같은 배포를 띄우고, 한쪽이 멈추면 다른 쪽이 받습니다." }
  ];

  /* 배포 흐름: 단계마다 띄움이 하는 일과 남기는 기록 */
  const FLOW = [
    { title: "푸시", desc: "저장소 연결", body: "연결한 저장소의 가지에 푸시하면 띄움이 커밋을 받아 배포를 하나 만듭니다. 설정 파일(ttium.toml)이 있으면 그 값을 씁니다.",
      code: '{ "deploy": "dpl_7f3a21", "commit": "8e2752b", "branch": "feature/paging", "state": "queued" }' },
    { title: "빌드", desc: "평균 48초", body: "설정 파일의 build 명령을 돌립니다. 의존성은 캐시에서 꺼내고, 빌드 로그는 줄마다 로그 화면에 흘려 보냅니다.",
      code: '{ "deploy": "dpl_7f3a21", "state": "building", "cache": "hit", "elapsedSec": 31 }' },
    { title: "미리보기", desc: "가지마다 주소", body: "빌드가 끝나면 가지 이름으로 주소를 띄우고 풀 리퀘스트에 댓글로 붙입니다. 미리보기는 운영 데이터베이스에 붙지 않습니다.",
      code: '{ "deploy": "dpl_7f3a21", "state": "ready", "url": "https://feature-paging.shop-front.ttium.example" }' },
    { title: "승인", desc: "운영 반영 전", body: "운영 환경에 승인 규칙이 있으면 정한 사람에게 알림이 갑니다. 승인하면 다음 단계로, 거절하면 미리보기로 남습니다.",
      code: '{ "deploy": "dpl_7f3a21", "state": "approved", "approvedBy": "운영 당번" }' },
    { title: "운영 반영", desc: "멈춤 없이 바꾸기", body: "새 배포를 띄운 뒤 상태 검사를 통과하면 요청을 옮깁니다. 검사에 실패하면 반영하지 않고 바로 앞 배포를 그대로 둡니다.",
      code: '{ "deploy": "dpl_7f3a21", "state": "live", "env": "production", "regions": ["seoul", "tokyo"] }' }
  ];

  const CODE = [
    { id: "cli", label: "CLI", lang: "bash", file: "터미널", code:
`# 설치하고 로그인
npm install -g @ttium/cli
ttium login

# 지금 폴더를 프로젝트에 연결하고 미리보기로 배포
ttium link shop-front
ttium deploy

# 확인이 끝나면 운영으로
ttium deploy --prod

# 문제가 생기면 바로 앞 배포로
ttium rollback` },
    { id: "config", label: "설정 파일", lang: "toml", langLabel: "TOML", file: "ttium.toml", code:
`[build]
command = "npm run build"
output = "dist"
node = "20"

[deploy]
regions = ["seoul", "tokyo"]
health_check = "/healthz"

[deploy.production]
require_approval = true
approvers = ["운영 당번"]

[[cron]]
path = "/jobs/settle"
schedule = "0 3 * * *"` },
    { id: "ci", label: "CI", lang: "yaml", langLabel: "YAML", file: ".ci/deploy.yml", code:
`on:
  push:
    branches: [main]

jobs:
  deploy:
    steps:
      - uses: checkout
      - run: npm ci && npm test
      - run: npx @ttium/cli deploy --prod --token $TTIUM_TOKEN` },
    { id: "node", label: "Node.js", lang: "javascript", file: "deploy.js", code:
`import { Ttium } from "@ttium/sdk";

const ttium = new Ttium({ token: process.env.TTIUM_TOKEN });

const deploy = await ttium.deploys.create({
  project: "shop-front",
  ref: "main",
  target: "production",
});

console.log(deploy.id, deploy.url);` },
    { id: "curl", label: "curl", lang: "bash", code:
`curl -X POST https://api.ttium.example/v1/deploys \\
  -H "Authorization: Bearer TEST_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{ "project": "shop-front", "ref": "main", "target": "production" }'` }
  ];

  window.SampleService = { features: FEATURES, flow: FLOW, code: CODE };
})();
