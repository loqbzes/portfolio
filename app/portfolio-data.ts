export type Project = {
  period: string;
  title: string;
  category?: string;
  storeLink?: { label: string; url: string };
  work: string[];
  result?: string;
  stack: string[];
  caseStudy?: {
    background?: string;
    metrics?: { label: string; value: string }[];
    engineering?: string[];
    problemLabel?: string;
    problem: string[];
    ownership: string[];
    flow?: string[];
    flowTitles?: string[];
    flowLabel?: string;
    guardrails?: string[];
    operations?: string[];
    outcomes: string[];
    outcomesLabel?: string;
    showHighlight?: boolean;
  };
};

export const projects: Project[] = [
  {
    period: '2020.06 — 2026.07',
    title: '세무 정보 스크래핑 서비스 개발·리뉴얼',
    work: [
      'Windows EC2에서 운영하던 세무 스크래핑 워커를 Linux·ECS Fargate로 이전하고 분할 작업을 통합',
    ],
    stack: ['Python 3.12', 'Celery', 'Pydantic', 'ElastiCache for Redis', 'ECS Fargate', 'Docker', 'Terraform', 'GitHub Actions', 'Flower', 'CloudWatch', 'Sentry'],
    caseStudy: {
      metrics: [
        { label: '기존 · 분할 수집 중 오전 작업만', value: '최소 4시간' },
        { label: '전환 후 · 통합 수집 전체', value: '약 1시간 30분' },
        { label: '최대 동시 실행 작업 수', value: '8건 → 40건' },
      ],
      background:
        '2020년부터 Windows 기반 세무 스크래핑·신고 서비스를 개발하고 운영했습니다. 인포텍의 Linux 모듈을 사용할 수 있게 되면서 2024년부터 실행 환경과 배포 방식을 개편했습니다.',
      engineering: [
        '세목별 신고·스크래핑 기능을 개발하고 여러 AWS Lambda 프로젝트에 분산된 후처리 로직을 유지보수',
        '함수마다 딕셔너리에 키를 추가해 입력값을 추적하기 어려웠던 코드를 세목별 Pydantic 요청·응답 모델로 정리',
        '기존 Celery Task 상속 구조를 개선해 공통 클래스에서 실행 순서, 기본 설정, 로깅과 실패 시 재처리를 관리',
        '하위 클래스에서 세목·신고처별 입력값 구성, 모듈 실행 절차와 후속 태스크 또는 결과 보고 API를 결정',
        '예상 밖의 응답 형식은 Sentry로 추적해 Pydantic 검증 함수에서 변환하고 일부 사례를 회귀 테스트에 추가',
      ],
      problem: [
        'Windows EC2 2대에서 대당 4건씩 처리했습니다. 신고 기간의 부하에 맞춰 서버를 상시 운영하기에는 비용 부담이 컸습니다.',
        '홈택스 이용 시간에 맞춰 자정과 오전에 나눠 수집하면서 자료별 기준 시점이 달라졌습니다.',
        '수집이 근무 시간까지 이어지면 같은 인증서를 쓰는 고객의 홈택스 세션이 끊겨 업무에 지장이 생겼습니다.',
      ],
      ownership: [
        'PM 및 웹 백엔드·프론트엔드 개발자와 필요한 자료를 수집할 수 있는지 검토했습니다. 태스크 이름과 입력 규격을 정의하고 웹 백엔드 개발자가 설계한 성공·실패 콜백 API를 연동했습니다. Linux 워커 개발부터 Terraform 인프라 구축과 배포 자동화까지 전담하고 팀원과 GitHub PR을 리뷰했습니다.',
      ],
      flowLabel: '실행 환경 전환과 작업 처리',
      flowTitles: [
        '기존 서비스와 분리해 단계적으로 이전',
        '웹 백엔드와 워커 간 데이터 전달',
        '실측한 CPU 사용률로 동시 실행 수 결정',
        '성공·실패 경로 검증과 배포 자동화',
      ],
      flow: [
        'Python 3.6 기반 Windows 서비스를 유지하면서 Python 3.12와 인포텍 Linux 모듈(.so)을 Docker 이미지로 구성했습니다. 세무 일정에 맞춰 약 1년간 기능을 옮겼습니다.',
        '웹 백엔드가 ElastiCache for Redis로 보낸 태스크의 입력값을 워커에서 Pydantic 모델로 복원했습니다. 상태와 결과는 Celery Result Backend에 저장하고 성공·실패 여부는 콜백 API로 전달했습니다.',
        '워커가 인포텍 모듈을 직접 실행해 CPU 부하가 컸습니다. Celery prefork로 5건을 동시에 처리할 때 CPU 사용률이 80%를 넘어 워커당 동시 실행 수를 5로 정했습니다. 부하에 따라 Fargate 태스크를 평시 1개에서 최대 8개로 확장했습니다.',
        '실제 응답의 개인정보를 테스트용 값으로 바꿔 외부 모듈의 응답을 재현하고 주요 함수의 인자와 호출 횟수를 검증했습니다. GitHub Actions로 staging 대상 PR 테스트와 이미지 빌드·ECR 업로드·ECS 배포를 자동화했습니다.',
      ],
      operations: [
        'Flower로 워커와 태스크를 모니터링하고 Sentry의 Slack 알림과 CloudWatch 로그로 예외 추적',
        '콜백의 일시적 통신 오류에는 지수 백오프를 적용하고 중복 반영 위험이 있는 HTTP 500은 자동 재시도에서 제외',
        '재시도 후에도 실패하면 재실행 가능 여부를 확인하고, 결과만 누락된 건은 관리자 화면이나 복구 스크립트로 보정',
      ],
      outcomes: [
        '자정과 오전에 나눠 처리하던 부가세 자료 수집을 통합해 고객의 업무 시작 전에 모두 마쳤습니다.',
        'Windows 전용 작업을 제외한 모든 스크래핑을 Linux로 이전했습니다.',
        '세션 종료는 간헐적으로 발생했지만 수집을 출근 전에 끝내면서 관련 고객 불만이 더 이상 접수되지 않았습니다.',
      ],
    },
  },
  {
    period: '2026.03 — 2026.06',
    title: '내부 CS·운영 지원 AI 에이전트 개발',
    work: [
      'Slack 질의응답 수집, S3 적재, 에이전트용 API와 Slack 연동 기능 개발',
    ],
    stack: ['Python', 'Slack Bolt', 'Claude Agent SDK', 'S3', 'ECS', 'GitHub'],
    caseStudy: {
      problem: [
        '세무 실무와 사내 시스템을 모두 아는 개발자에게 문의가 집중돼 개발 업무가 자주 중단됐습니다.',
        '유사한 문의에도 과거 Slack 답변과 관련 코드를 매번 다시 찾아야 했습니다.',
      ],
      ownership: [
        'Slack 질의응답 수집부터 에이전트용 조회 API와 Slack 연동까지 애플리케이션 개발을 전담했습니다. 배포에는 기존 인프라와 CI/CD를 활용했습니다.',
      ],
      flow: [
        '전년도부터 쌓인 Slack 문의를 질문과 해결 방법으로 정리해 일별·월별 Markdown 파일로 S3에 저장',
        '담당자가 개발팀에 전달할 문의를 선택하거나 AI를 멘션하면 Slack Bolt로 해당 스레드 전체를 수신',
        '초기에는 최근 3개월과 전년 동월의 기록을 함께 읽어 같은 시기에 접수된 과거 문의도 답변에 활용',
        '이후 Claude Agent SDK로 에이전트가 질문에 따라 과거 답변, GitHub 소스 코드, 내부 조회 API를 선택해 같은 스레드에 답하도록 확장',
        'Slack 멘션으로 코드 수정을 명시적으로 요청하고 안전장치 조건을 충족한 경우에만 소스 코드를 수정해 별도 브랜치와 Draft PR을 생성',
      ],
      guardrails: [
        '기능 변경으로 판단되는 요청은 코드 수정을 거절',
        '수정 범위가 100줄을 초과하면 작업을 거절',
        '자동 반영하지 않고 Draft PR 생성까지만 수행하며 최종 리뷰는 개발자가 담당',
      ],
      outcomes: [
        '개발팀에 바로 전달되던 문의에 에이전트가 Slack 스레드에서 먼저 답변하는 방식으로 전환',
        '다른 사업부에서도 Slack 기반 업무 지원 에이전트 개발을 시작',
      ],
    },
  },
  {
    period: '2026.06 — 2026.07',
    title: 'Slack·카카오톡 상담 서비스 DB 설계 및 마이그레이션',
    work: [
      'Redis 기반 채팅 연동 정보를 PostgreSQL로 이전하고 채팅 메시지 적재·조회 기능 개발',
    ],
    stack: ['Python', 'PostgreSQL', 'Redis', 'SQLAlchemy'],
    caseStudy: {
      problemLabel: '개선 목표',
      problem: [
        'Redis에 저장하던 Slack·카카오톡 채팅 연동 정보를 관계형 데이터 모델로 재설계',
        '채팅 메시지를 저장하고 사용자별 연동 정보와 메시지를 조회할 수 있는 구조 마련',
      ],
      ownership: [
        '채팅 연동 정보의 DB 설계와 기존 Redis 데이터 마이그레이션, 채팅 메시지 적재 및 사용자별 조회 기능 개발을 담당했습니다.',
      ],
      flow: [
        'Redis에 저장된 채팅 연동 정보를 PostgreSQL의 관계형 데이터 모델로 재설계',
        '기존 Redis 데이터를 PostgreSQL로 마이그레이션한 뒤 상담 서비스를 재개',
        '채팅 메시지를 DB에 적재하도록 구현',
        'Slack·카카오톡 사용자별로 연동 정보와 메시지 데이터를 쿼리할 수 있도록 구성',
      ],
      outcomes: [
        '채팅 연동 정보를 PostgreSQL로 이전하고 Slack·카카오톡 사용자별 연동 정보·메시지 조회 기능 구현',
      ],
    },
  },
  {
    period: '2023.01 — 2026.07',
    title: '세무사랑 ERP API 연동',
    work: [
      'SmartA에서 수행하던 ERP 업무를 세무사랑 API 기반으로 이전',
    ],
    stack: ['Python 3.6 32-bit', 'CPython', 'C++ DLL API', 'Celery', 'Redis', 'Windows UI Automation', 'EC2 Windows Server'],
    caseStudy: {
      problem: [
        'SmartA에서 수행하던 ERP 업무를 세무사랑 환경으로 이전할 필요',
        '제공된 DLL을 로드할 수 있는 최신 Python 환경이 3.6 32-bit여서 기존 애플리케이션에서 직접 호출할 수 없는 제약',
        '데이터 조회·저장은 API로 가능했지만 일부 API는 실제 ERP 화면 실행이 필수',
      ],
      ownership: [
        'PM과 함께 필요한 API와 파라미터를 정의하고 세무사랑 측에 전달할 개발 요청서를 작성했습니다. DLL 호출 애플리케이션 개발과 기존 서비스 연동, UI 자동화를 전담했습니다.',
      ],
      flow: [
        'ERP 데이터 조회·저장 작업은 세무사랑 API로 처리하고 화면이 필요한 기능만 UI 자동화로 보완',
        'C++ DLL을 로드할 수 있는 Python 3.6 32-bit 전용 CPython 애플리케이션을 별도로 구성',
        '기존 애플리케이션에서 어댑터를 통해 DLL 호출 애플리케이션의 Celery 태스크를 요청',
        'DLL 호출 앱의 작업을 기존 앱의 큐와 분리해 Windows 로컬 Redis 큐와 Celery 워커에서 처리',
        '로그인 태스크 실행 후 필요한 경우 UI 자동화를 수행하고, 이어서 API 호출 태스크를 실행',
      ],
      outcomes: [
        'SmartA 업데이트 종료에 대응해 기존 ERP 업무 전체를 세무사랑 환경으로 이전',
      ],
    },
  },
  {
    period: '2025.08',
    title: '수임 정보 저장·조회 구조 개선 — DynamoDB에서 PostgreSQL로 전환',
    work: [
      '스크래핑 데이터 저장·조회 구조를 DynamoDB에서 PostgreSQL로 전환',
    ],
    stack: ['Python', 'Django', 'ORM', 'PostgreSQL', 'DynamoDB', 'AWS Lambda'],
    caseStudy: {
      problem: [
        '매일 DynamoDB를 전체 스캔해 수집 결과와 비교했습니다. 변경 시 기존 항목에 만료 표시를 남기고 새 항목을 추가해 비교 대상에 과거 이력까지 쌓였습니다.',
        '조회 요건에 따라 보조 인덱스를 추가해야 했고, 회사 정보 연동용 Lambda도 별도로 운영했습니다.',
      ],
      ownership: [
        '테이블·인덱스 비용과 조회 요건을 고려해 기존 Django 서비스의 PostgreSQL에 수임 정보를 통합했습니다. 기존 인프라와 배포 구성을 유지하면서 데이터 모델, 적재 로직과 조회 API를 구현했습니다.',
      ],
      flow: [
        '기존 이력의 일괄 이관 없이 배포 후 첫 전체 스크래핑부터 수집 결과를 PostgreSQL에 직접 적재',
        '사업자등록번호로 일치하는 회사를 찾아 수임 정보와 회사 테이블을 외래 키로 연결',
        'Django API에서 두 테이블을 조인해 회사별 홈택스·4대보험 수임 여부를 조회',
      ],
      outcomes: [
        '회사 정보와 수임 정보를 PostgreSQL에서 함께 조회해 별도 DynamoDB 테이블과 정기 실행 Lambda의 운영 비용을 절감',
      ],
    },
  },
  {
    period: '2017.04 — 2023.07',
    title: '더존 SmartA ERP 자동화 봇 개발',
    work: [
      '회사 설립 단계부터 각종 SmartA ERP 작업을 자동화하는 시스템 개발',
    ],
    stack: ['Python', 'Celery', 'Redis', 'EC2 Windows Server', 'S3', 'CloudWatch', 'Slack'],
    caseStudy: {
      problemLabel: '프로젝트 목표',
      problem: [
        '회사 설립 시점부터 각종 SmartA ERP 작업을 자동화하는 서비스 구축',
        '초기 손익 데이터 제공 서비스에서 시작해 회사 성장에 맞춰 자동화 대상 업무를 지속적으로 확대',
      ],
      ownership: [
        '재무정보 추출, 급여 입력, 세무 증명서 PDF 출력과 SmartA 데이터 수집을 자동화하는 봇의 개발·개선·운영을 전담했습니다.',
      ],
      outcomes: [
        '수임사의 손익 데이터를 제공하는 초기 서비스를 통해 고객 확보에 기여',
        '급여 입력 등 다양한 ERP 업무로 자동화 범위를 확대하며 회사의 서비스 확장에 기여',
        'SmartA 업데이트 종료에 맞춰 대상 업무 전체를 세무사랑 기반으로 이전',
      ],
    },
  },
  {
    period: '2026.09 — 2026.11',
    title: '겨울의 안쪽 / Inside Winter',
    category: '개인 프로젝트',
    storeLink: { label: '스토브에서 게임 보기', url: 'https://store.onstove.com/ko/games/106852' },
    work: [
      '덱빌딩과 이야기 선택을 결합한 PC 게임의 기획·규칙·스토리 방향 결정 및 플레이테스트·검수',
    ],
    stack: ['Godot', 'GDScript', 'Python', 'JSON', 'PowerShell', 'Codex'],
    caseStudy: {
      showHighlight: false,
      problemLabel: '프로젝트 목표',
      problem: [
        '덱빌딩과 이야기 선택을 결합한 1인용 미스터리 게임 개발',
        '덱 구성·카드 사용·선택 이력에 따라 달라지는 이야기 분기와 다중 엔딩 구현',
      ],
      ownership: [
        '덱빌딩 게임의 요구사항과 규칙, 스토리 방향을 정하고 개발 전반을 주도했습니다. Codex를 활용해 코드와 이미지·음악을 제작했으며, 기능별 동작 조건과 예외 상황을 구체화하고 직접 플레이하며 구현 결과를 검증했습니다.',
      ],
      flowLabel: '주요 기여',
      flowTitles: [
        '게임 규칙과 상태 변화 정의',
        '분기·카드 검수를 위한 디버그 기능 도입',
        '플레이어별 데이터 분리와 저장 정책 결정',
        '확장 기능과 배포 범위 결정',
        '실제 플레이에 기반한 성능·안정성 개선',
      ],
      flow: [
        '기본·특수 카드의 통합 덱, 뽑기·사용·버림·보존·제거 규칙과 선택 비용을 설계했습니다. 진행이 막히는 손패 조건과 튜토리얼의 무작위성도 고려해 동작 기준을 정했습니다.',
        '전체 이야기 경로 공개, 특정 분기로 이동, 원하는 카드 지급 기능을 요구하고 검수에 활용했습니다. 복잡한 조건으로 접근하기 어려운 장면과 카드 효과를 확인할 수 있도록 개선했습니다.',
        '단일 플레이어 구조를 로컬 프로필 방식으로 확장하고, 진행·책갈피·해금 기록·설정의 분리 범위를 정했습니다. 새 게임, 플레이어 전환, 저장 실패 시 기존 기록을 어떻게 유지할지도 구체화했습니다.',
        '이미지·음악 자산 분리와 모드·언어팩 지원 범위를 정하고, 기존 성능과 저장 호환성을 유지하도록 요구했습니다. 개발용 기능과 일반 실행판에 공개할 기능을 구분했습니다.',
        '분기 이동, 반복 플레이, 카드 사용, 저장 과정의 지연과 오류를 발견하고 재현 조건을 제시했습니다. 수정에 따른 기록 손상과 기능 회귀를 확인하도록 검증 범위를 정했습니다.',
      ],
      outcomesLabel: '출시',
      outcomes: [
        '2026년 11월에 개발을 마치고, 12월에 Windows 버전을 스토브에 출시했습니다.',
      ],
    },
  },
];

export const skills = [
  ['Backend', 'Python, Django, Flask, SQLAlchemy, Pydantic, REST API'],
  ['Data', 'PostgreSQL, RDS, DynamoDB, S3, Data Modeling'],
  ['Async / Messaging', 'Celery, Redis, SQS'],
  ['AWS', 'ECS Fargate, EC2, Lambda, ElastiCache, CloudWatch'],
  ['Infra / CI', 'Docker, Terraform, GitHub Actions, Linux, Windows Server'],
  ['Integration', 'Web Scraping, C++ DLL API, Google API, Slack, KakaoTalk, Claude Agent SDK'],
];


export const profile = {
  name: '이동호',
  role: 'Python Backend Developer',
  intro: '9년간 Python으로 세무 업무를 자동화하고 웹 백엔드를 개발했습니다. 스크래핑 워커를 Linux와 ECS Fargate로 이전해 고객의 업무 시작 전에 부가세 자료 수집을 마쳤습니다.',
  target: 'Python Backend',
  period: '2017.04 — 2026.07',
  specialties: '웹 백엔드 · 비동기 처리 · 데이터 수집',
  company: '혜움랩스',
  position: 'Python 개발자 · 정규직',
  education: '세종대학교 경영학과',
  educationPeriod: '2006.03 — 2013.06',
  educationStatus: '졸업',
  email: 'loqbzes@gmail.com',
  phone: '+82 10-3272-8012',
  phoneHref: 'tel:+821032728012',
  siteUrl: 'https://dongho-lee-portfolio.loqbzes.chatgpt.site',
};

export const careerHighlights = [
  'Celery·Redis 기반 세무 스크래핑 워커의 최대 동시 실행 수를 8건에서 40건으로 확대',
  'PM·웹 개발자와 수집 요건 검토, 태스크 입력 규격 정의 및 성공·실패 콜백 API 연동',
  'Pydantic으로 세목별 데이터 검증, 성공·실패 경로별 태스크 테스트 및 GitHub PR 리뷰',
  'Docker·Terraform·GitHub Actions로 ECS Fargate 인프라 구축 및 배포 자동화',
  'Django·Flask API 개발 및 수임·상담 데이터의 PostgreSQL 전환',
  'Windows 전용 C++ DLL 연동과 UI 자동화로 세무사랑 ERP 업무 이전',
  'Slack 상담 이력과 소스 코드, 내부 API를 활용하는 CS·운영 지원 AI 에이전트 개발',
];

export const portfolio = { profile, projects, skills, careerHighlights };
export type Portfolio = typeof portfolio;

