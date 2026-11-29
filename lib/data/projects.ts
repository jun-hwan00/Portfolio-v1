export interface CodeSnippet {
  language: string;
  code: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface OverviewSlide {
  type: "overview";
  summary: string;
  role: string;
  team: string;
  stack: string[];
  metrics?: ProjectMetric[];
  badge?: string;
  image?: string;
}

export interface DetailsSlide {
  type: "details";
  category: string;
  heading: string;
  details: string[];
  image?: string;
  codeSnippet?: CodeSnippet;
}

export interface CaseSlide {
  type: "case";
  category: string;
  heading: string;
  problem: string;
  approach: string[];
  solution: string;
  result: string;
  codeSnippet?: CodeSnippet;
}

export type ProjectSlideData = OverviewSlide | DetailsSlide | CaseSlide;

export interface Project {
  slug: string;
  title: string;
  company: string;
  period: string;
  liveUrl?: string;
  repoUrl?: string;
  slides: ProjectSlideData[];
}

export const projects: Project[] = [
  {
    slug: "pertineo",
    title: "PERTINEO",
    company: "경희대학교 미래인재센터",
    period: "2025.09 - 2026.07",
    liveUrl: "https://pertineo.khu.ac.kr/",
    repoUrl: "https://github.com/jun-hwan00/Pertineo",
    slides: [
      {
        type: "overview",
        summary:
          "경희대학교 미래인재센터와 함께 만든 교내 공식 취업 역량 분석 서비스입니다. 자기소개서를 AI로 분석해 학습 수준·직무 적합성·수행 역량의 3D 역량 지표로 평가합니다.",
        role: "프론트엔드 개발 + 기획 전반 (미래인재센터 학부연구생)",
        team: "FE · BE · AI · 디자이너 + 미래인재센터 · 지도교수",
        stack: [
          "React 19",
          "TypeScript",
          "Zustand",
          "TanStack Query",
          "Tailwind CSS",
          "GA4",
          "Search Console",
        ],
        metrics: [
          { value: "700+", label: "누적 이용자" },
          { value: "1.7천+", label: "페이지 조회" },
          { value: "61.7%", label: "인증 완료 전환율" },
        ],
        badge: "학교 공식 서비스 · pertineo.khu.ac.kr",
      },
      {
        type: "details",
        category: "기획",
        heading: "센터와 함께 처음부터 만든 서비스",
        details: [
          "학생 개개인을 더 효율적으로 돕고 싶다는 미래인재센터의 고민을 듣고 서비스를 제안해 시작",
          "기획 · 팀 구성부터 개발, 운영, 유지보수까지 전 과정에 참여",
          "지도교수의 3D 역량 지표(X 학습 수준 · Y 직무 적합성 · Z 수행 역량)를 서비스 흐름에 반영",
          "센터 · 교수님과 회의하며 교칙과 개인정보 기준에 맞춰 여러 차례 리뉴얼",
          "학생 → 교수님 → 개발팀으로 이어지는 피드백 경로를 통해 운영 중 개선을 반복",
          "Notion · Figma · Jira로 요구사항과 작업을 정리하고, Jira 이슈 단위로 브랜치와 PR 관리",
        ],
      },
      {
        type: "case",
        category: "운영 · 트러블슈팅",
        heading: "편의성과 개인정보 기준 사이에서 찾은 세션 복원",
        problem:
          "센터 학생 사용자 그룹 테스트에서, 이메일 인증 후 페이지를 벗어났다 돌아오면 오류가 나 인증을 다시 진행할 수 없다는 피드백이 나옴. 서버에는 인증 정보 발급 이력이 남아 있는데 화면은 인증 상태를 잃어, 재요청이 중복 발급으로 처리되는 것이 원인",
        approach: [
          "서버 세션 정책 변경 → 영향 범위가 커서 제외",
          "인증 정보를 브라우저에 오래 저장 → 학교 개인정보 기준에 어긋나 제외",
          "탭을 닫으면 사라지는 sessionStorage에 최소 정보만 기록 → 선택",
        ],
        solution:
          "인증 완료 시 인증 이메일과 세션 시작 시각만 기록하고, 재진입 시 세션 · 리포트 여부에 따라 3가지 경로로 분기. 30분이 지나면 클라이언트 데이터를 모두 삭제하고, 연장 버튼으로 세션 연장 API 호출",
        result: "GA4 전후 비교 결과 인증 완료 전환율 약 47% → 61.7%",
        codeSnippet: {
          language: "jsx",
          code: `// 인증 완료 시: 탭을 닫으면 사라지는 sessionStorage에 최소 정보만 기록
sessionStorage.setItem("verifiedEmail", email);

// 재진입 시: 세션 · 리포트 여부에 따라 알맞은 화면으로 안내
const handleStart = () => {
  const isSessionActive = !!sessionStorage.getItem(SESSION_STORAGE_KEY);
  const hasReport = !!sessionStorage.getItem(ANALYSIS_REPORT_KEY);

  if (isSessionActive && hasReport) {
    sessionStorage.setItem("showReportModal", "true");
    navigate("/input-page/auth");
  } else {
    navigate(isSessionActive ? "/input-page/company" : "/input-page/auth");
  }
};`,
        },
      },
      {
        type: "case",
        category: "개발 · 구조 설계",
        heading: "운영 중 요구에 빠르게 대응하는 입력 화면 템플릿",
        problem:
          "인증 · 기업 · 이력 · 자소서 4개 입력 단계마다 헤더, 제목, 단계 이동 탭이 반복되어, 화면을 추가하거나 수정할 때마다 같은 작업이 반복됨",
        approach: [
          "화면마다 따로 구현 → 수정할 곳이 계속 늘어남",
          "전부 하나의 컴포넌트로 통합 → 단계별 입력 기능을 담기 어려움",
          "공통 영역만 레이아웃으로 묶고 각 단계는 입력 폼만 담당 → 선택 (PLAZA의 FSD 경험 적용)",
        ],
        solution:
          "기존 폴더 구조를 페이지 · 레이아웃 · 컴포넌트 단위로 개편하고, 헤더 · 제목 · 단계 이동 탭과 세션별 이동 제어를 공용 레이아웃이 맡도록 템플릿화",
        result:
          "운영 중 들어온 일괄 입력 요청에 기존 화면을 건드리지 않고 모달 · 모바일 대응 · 파싱 API 연동을 빠르게 추가, 이후 피드백(진행 안내, 형식 오류 안내)도 바로 반영",
        codeSnippet: {
          language: "jsx",
          code: `// 공통 영역은 레이아웃이, 각 단계는 입력 폼만 담당
function InputPageLayout({ children }) {
  return (
    <div>
      <Header />
      <TitleSection />   {/* 공통 제목 */}
      <NavigationBar />  {/* 단계 이동 탭 + 세션별 이동 제어 */}
      {children}         {/* 단계별 입력 폼 */}
    </div>
  );
}

// 새 단계 추가: 입력 폼만 만들어 끼워 넣기
<InputPageLayout>
  <SelfIntroSection />
</InputPageLayout>`,
        },
      },
      {
        type: "details",
        category: "개발 · 사용자 경험",
        heading: "피드백과 제안으로 더한 기능",
        details: [
          "예시 리포트: 긴 자소서 입력 전에 결과를 먼저 볼 수 있도록 제안 · 구현, 사용 중이던 입력 데이터는 store에 백업 후 복원",
          "일괄 입력: 자소서 전체를 붙여넣으면 AI가 문항과 답변을 나눠 채우는 기능의 모달 UI · 파싱 API 연동 · 처리 중 안내 · 형식 오류 처리 담당",
          "반응형: 학생들의 사용 환경에 맞춰 모바일 · 태블릿 · 노트북 3가지 화면으로 구성",
          "세션 · 리포트 여부에 따른 3단계 라우팅으로 불필요한 재인증 없이 이어서 사용",
        ],
      },
      {
        type: "details",
        category: "운영",
        heading: "서비스를 지키는 운영",
        details: [
          "GA4 · Google Search Console을 직접 연동해 사용 흐름과 검색 유입을 수집하고 개선 전후를 비교",
          "학교 서버 문제로 서비스가 중단되었을 때 점검 페이지로 전환하고, 복구 후 조치 완료 공지 팝업으로 안내",
          "개인정보 보호: 30분 세션 만료 타이머, 만료 시 클라이언트 데이터 일괄 삭제, 연장 API로 사용 중 세션 유지",
          "오픈 전 센터 학생 사용자 그룹으로 사전 테스트를 진행해 실제 사용 흐름의 문제를 먼저 발견",
        ],
      },
    ],
  },
  {
    slug: "plaza",
    title: "PLAZA",
    company: "SWYP 웹 10기 팀 프로젝트",
    period: "2025.07 - 2025.12",
    repoUrl: "https://github.com/jun-hwan00/Plaza",
    slides: [
      {
        type: "overview",
        summary:
          "모임 구성원들의 출발지와 선호 장소 유형을 입력하면, 동선상 합리적인 중간 지역과 장소 코스를 추천해 주는 서비스입니다.",
        role: "프론트엔드 개발 (전체 커밋 73개 중 58개)",
        team: "PM · BE · FE · 디자이너",
        stack: [
          "React 18",
          "TypeScript",
          "Vite",
          "Zustand",
          "TanStack Query",
          "dnd-kit",
          "Naver Maps",
        ],
        metrics: [
          { value: "최우수상", label: "SWYP 웹 10기" },
          { value: "58 / 73", label: "본인 커밋" },
          { value: "6단계", label: "모임 생성 플로우" },
        ],
        badge: "SWYP 웹 10기 최우수상",
      },
      {
        type: "details",
        category: "개발",
        heading: "주요 구현",
        details: [
          "FSD(Feature-Sliced Design) 구조로 공용 UI · 기능 · 위젯 · 페이지 계층을 나눠 기능이 늘어도 서로 얽히지 않도록 설계",
          "6단계 모임 생성 폼을 공용 StepFormLayout과 단계 이동 로직 위에 조립하듯 구성",
          "네이버 지도 위에 코스 장소는 순번 핀, 나머지는 원형 마커로 구분하고, 마커에서 바로 코스에 추가",
          "dnd-kit으로 장소 우선순위 드래그 정렬, 드래그 핸들을 분리해 클릭과 드래그 동작 충돌 방지",
          "추천 요청은 useMutation, 상세 조회는 useQuery로 나누고, 여러 장소 상세는 Promise.all로 병렬 조회",
          "카카오톡 커스텀 템플릿 공유 연동",
        ],
      },
      {
        type: "case",
        category: "문제 해결",
        heading: "공유 링크로 들어오면 결과 화면이 비어 보이는 문제",
        problem:
          "결과 화면이 이전 페이지에서 넘겨받은 location.state로만 그려져, 카카오톡 공유 링크로 바로 들어오거나 새로고침하면 데이터가 없어 빈 화면이 뜸",
        approach: [
          "공유 기능은 state 없이 들어오는 경우를 전제로 하는데, 화면은 state가 항상 있다고 가정한 것이 원인",
          "URL에 담긴 모임 ID만 있으면 서버에서 다시 받아올 수 있도록 설계",
        ],
        solution:
          "모임 ID로 서버에서 다시 조회하는 useMeetingDetail 쿼리를 추가하고, state가 있으면 그대로, 없으면 쿼리 결과로 대체",
        result:
          "공유 링크로 처음 들어오든 새로고침하든 같은 결과 화면을 볼 수 있게 됨",
        codeSnippet: {
          language: "tsx",
          code: `const [searchParams] = useSearchParams();
const meetingId = Number(searchParams.get("id")) || null;

// 공유 링크로 들어와도 모임 ID로 서버에서 다시 조회
const { data: meetingDetailData } = useMeetingDetail(meetingId);

// state가 있으면 그대로, 없으면 서버 데이터로 대체
const finalAllRecommendedRegions =
  meetingDetailData?.regions || location.state?.allRecommendedRegions;`,
        },
      },
      {
        type: "case",
        category: "문제 해결",
        heading: "다중 출발지 입력 시 커서가 튀는 문제",
        problem:
          "출발지를 여러 개 추가 · 삭제하며 입력할 때 커서 위치가 튀거나 입력 중인 글자가 사라짐",
        approach: [
          "처음에는 입력할 때마다 스토어를 바로 갱신 → 리렌더마다 입력값이 구조화된 주소로 다시 조합되는 것이 원인",
          "화면에 보이는 값과 스토어에 저장되는 값을 분리하기로 결정",
        ],
        solution:
          "입력 중에는 로컬 상태만 바뀌고, 항목을 추가 · 삭제할 때만 스토어와 동기화. 주소 검증은 입력 시점이 아니라 '다음' 버튼을 누를 때 한 번만 수행",
        result: "커서 튐과 글자 손실 없이 여러 출발지를 자연스럽게 입력",
      },
    ],
  },
];
