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
    history?: string[];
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
    period: '2026.03 — 2026.06',
    title: '내부 CS·운영 지원 AI 에이전트 개발',
    work: [
      'Slack 질의응답 수집, S3 적재, 에이전트용 API와 Slack 연동 기능 개발',
    ],
    stack: ['Python', 'Slack Bolt', 'Claude Agent SDK', 'S3', 'ECS', 'GitHub'],
    caseStudy: {
      problem: [
        '복잡한 세무 도메인과 내부 시스템으로 인한 CS·운영 담당자의 학습 기간 장기화',
        '문의마다 개발자가 관련 코드와 과거 응답 기록을 직접 찾아야 하는 구조',
        '실무 판단이 필요한 문의에 개발자가 답변하기 어려운 상황 발생',
      ],
      ownership: [
        '애플리케이션 개발 전 과정을 단독으로 담당했습니다. 배포에는 기존 프로젝트에 구성되어 있던 인프라와 CI/CD를 활용했습니다.',
      ],
      flow: [
        '개발진에 전달할 CS를 담당자가 선택하거나 스레드에서 AI를 멘션하면 Slack Bolt가 이벤트와 전체 스레드 내용을 수신',
        'Claude Agent SDK가 에이전트를 실행하고, 질문에 따라 필요한 정보원을 도구로 자율 선택',
        '일별·월별로 수집해 S3에 Markdown으로 저장한 과거 질의응답, 주요 소스 코드, 내부 시스템 조회 API를 사용',
        '조회 결과를 같은 Slack 스레드에 바로 응답',
        'Slack 멘션으로 코드 수정을 명시적으로 요청하고 안전장치 조건을 충족한 경우에만 소스 코드를 수정해 별도 브랜치와 Draft PR을 생성',
      ],
      guardrails: [
        '기능 변경으로 판단되는 요청은 코드 수정을 거절',
        '수정 범위가 100줄을 초과하면 작업을 거절',
        '자동 반영하지 않고 Draft PR 생성까지만 수행하며 최종 리뷰는 개발자가 담당',
      ],
      outcomes: [
        '개발자에게 바로 전달되던 CS 문의가 AI 응답을 먼저 거치는 흐름으로 전환',
        'CS·운영 담당자의 긍정적인 사용 반응',
        '다른 사업부의 Slack 기반 AI 에이전트 개발로 확산',
      ],
    },
  },
  {
    period: '2020.06 — 2026.07',
    title: '세무 정보 스크래핑 서비스 개발·리뉴얼',
    work: [
      'Windows 기반 스크래핑 서비스를 Linux·ECS 기반으로 리뉴얼',
    ],
    stack: ['Python', 'Celery', 'ElastiCache for Redis', 'ECS', 'ECR', 'Docker', 'Terraform', 'GitHub Actions', 'CloudWatch', 'Sentry'],
    caseStudy: {
      background:
        '2020년부터 Windows 기반 서비스의 개발·운영을 담당했으며, 2024년부터 Linux·ECS 기반 리뉴얼을 진행했습니다.',
      history: [
        '세무 일정에 따라 필요한 스크래핑·신고 서비스를 개발하고 운영',
        '여러 Lambda 프로젝트에 분산돼 있던 스크래핑 후처리 기능과 실행 흐름을 파악해 유지보수',
        '추상 태스크 기반 구조를 도입해 공통 실행 흐름과 세목별 고유 로직을 분리하고 신고·스크래핑 정보를 모델링',
      ],
      problem: [
        'Windows 기반 실행 환경으로 인한 오토 스케일링 제약',
        '긴 개별 스크래핑 처리 시간과 제한된 동시 처리량',
        '작업을 여러 구간으로 나누는 우회 방식을 적용해도 추가 처리가 불가능한 용량 한계',
      ],
      ownership: [
        '리뉴얼 프로젝트 생성부터 Linux 스크래핑 코드, Celery·Redis 작업 처리, Docker·ECS·오토 스케일링, Terraform 인프라와 CI/CD 구축까지 전 과정을 직접 담당했습니다.',
      ],
      flow: [
        '스크래핑 코드를 Linux 환경에서 실행하도록 변경해 개별 작업의 처리 시간을 단축',
        '스크래핑 요청을 Celery 태스크로 발행하고 ECS Task에서 실행되는 Celery 워커가 처리',
        'ElastiCache for Redis를 Celery 브로커로 사용하고 Celery Result Backend에 작업 결과와 상태를 저장',
        'ECS Task의 CPU 사용량을 기준으로 실행 Task 수를 자동 조정해 동시 처리량을 확대',
        'staging 브랜치 대상 PR에서 테스트를 실행하고, GitHub Actions에서 Docker 이미지 빌드·ECR 업로드·ECS 배포를 수행',
      ],
      operations: [
        'Celery Flower로 워커와 태스크 상태 확인',
        'CloudWatch Logs로 실행 로그 수집',
        'Sentry로 예외 수집과 오류 상황 추적',
        '실패한 작업은 운영자가 수동 실행하거나 사용자가 직접 재시도',
      ],
      outcomes: [
        'Linux 전환과 동시 처리량 확대를 함께 적용해 부가세 자료 스크래핑 시간을 약 4시간에서 1시간 30분으로 단축',
        '세무 일정에 맞춰 약 1년간 기능을 단계적으로 이전',
        'Windows가 반드시 필요한 일부 작업을 제외한 모든 스크래핑을 신규 환경으로 전환',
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
        'PM과 함께 필요한 API와 파라미터를 산출해 세무사랑 측에 전달할 개발 요청 문서를 작성했으며, DLL 호출 애플리케이션부터 기존 시스템 연동과 UI 자동화까지 모든 개발을 직접 담당했습니다.',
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
        '당시 수임 정보 서비스의 DynamoDB 테이블·인덱스 운영 비용 부담',
        '새로운 조회 요구사항에 대응할 때 별도 인덱스 구성과 추가 개발이 필요했던 데이터 구조',
        'DynamoDB 데이터와 회사 정보를 연결하기 위한 예약 Lambda 태스크 운영',
      ],
      ownership: [
        '기존 Django 프로젝트에서 PostgreSQL 데이터 모델, 스크래핑 결과 적재 로직과 API를 직접 구현했습니다. 기존 인프라와 배포 구성은 변경하지 않았습니다.',
      ],
      flow: [
        '매일 수행되는 전체 스크래핑의 결과를 PostgreSQL에 직접 적재',
        '사업자등록번호가 일치하는 스크래핑 데이터와 기존 회사 데이터를 Foreign Key로 연결',
        '별도 데이터 마이그레이션 없이 신규 구조 적용 후 다음 전체 스크래핑부터 PostgreSQL 데이터로 전환',
        'Django API 안에서 SQL 쿼리로 회사와 스크래핑 데이터를 연결해 홈택스·4대보험 수임 여부를 확인',
      ],
      outcomes: [
        'DynamoDB 테이블과 회사 정보 연동용 예약 Lambda를 제거해 비용과 처리 단계 축소',
        '수임 여부 확인 흐름을 Django 백엔드 내부의 관계형 조회로 단순화',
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
        '재무정보 추출, 급여 데이터 입력, 세무 증명서 PDF 출력과 SmartA 데이터 스크래핑을 포함해 프로젝트의 개발·개선·운영 전반을 단독으로 담당했습니다.',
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
  ['Backend', 'Python, Django, Flask, SQLAlchemy, ORM, REST API'],
  ['Data', 'PostgreSQL, RDS, DynamoDB, S3, Data Modeling'],
  ['Async / Messaging', 'Celery, Redis, SQS'],
  ['AWS', 'ECS, EC2, Lambda, CloudWatch'],
  ['Infra / CI', 'Docker, Terraform, GitHub Actions, Linux, Windows Server'],
  ['Integration', 'Web Scraping, C++ DLL API, Google API, Slack, KakaoTalk, AI Agent'],
];


export const profile = {
  name: '이동호',
  role: 'Python Backend Developer',
  intro: '9년 동안 Python으로 웹 백엔드, 비동기 작업 시스템과 데이터 수집 서비스를 개발했습니다. Django·Flask API부터 Celery 작업 처리, AWS 인프라, 세무 신고·ERP 연동과 내부 운영용 AI 에이전트까지 담당했습니다.',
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
  'Django·Flask 기반 웹 백엔드, 데이터 모델과 API 개발',
  'Celery·Redis 기반 비동기 작업 시스템 개발 및 장기 운영',
  '수집·상담 데이터 모델링, 저장 구조 개선 및 Redis→PostgreSQL 마이그레이션',
  'AWS Lambda 서버리스 애플리케이션과 외부 서비스 연동 기능 개발',
  'ECS·Docker·Terraform을 사용한 Linux 기반 스크래핑 서비스 리뉴얼',
  'CloudWatch·Slack을 사용한 실행 상태, 로그, 오류 모니터링 구성',
  'CS·운영 데이터를 활용한 내부 지원 AI 에이전트 개발',
];

export const portfolio = { profile, projects, skills, careerHighlights };
export type Portfolio = typeof portfolio;

