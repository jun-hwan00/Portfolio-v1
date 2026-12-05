export interface CodeSnippet {
  language: string;
  filename?: string;
  code: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface SlideImage {
  src: string;
  caption: string;
  width: number;
  height: number;
  /** browser: 웹 화면 틀, phone: 모바일 화면 틀, plain: 틀 없음 */
  frame?: "browser" | "phone" | "plain";
  /** 강조 표시 영역 (이미지 기준 %) */
  highlight?: { x: number; y: number; w: number; h: number };
}

export interface OverviewSlide {
  type: "overview";
  summary: string;
  role: string;
  team: string;
  stack: string[];
  metrics?: ProjectMetric[];
  badge?: string;
  image?: SlideImage;
}

export interface DetailsSlide {
  type: "details";
  category: string;
  heading: string;
  summary?: string;
  details: string[];
  images?: SlideImage[];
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
  images?: SlideImage[];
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
        badge: "경희대학교 공식 서비스 · pertineo.khu.ac.kr",
        image: {
          src: "/projects/pertineo/landing-hero.png",
          caption: "<메인 랜딩 페이지>",
          width: 1167,
          height: 717,
        },
      },
      {
        type: "details",
        category: "서비스 소개",
        heading: "주요 구현",
        summary:
          "경희대학교 미래인재센터와 함께 만든 교내 공식 취업 역량 분석 서비스입니다. 학생이 자기소개서를 입력하면 AI가 학습 수준 · 직무 적합성 · 수행 역량의 3D 역량 지표로 분석해 리포트를 제공합니다. 학생들을 더 효율적으로 돕고 싶다는 센터의 고민을 듣고 서비스를 제안해, 기획과 팀 구성부터 개발 · 운영까지 참여했습니다.",
        details: [
          "랜딩 페이지 · 이메일 인증 플로우 · 세션 상태 관리 · AI 파싱 API 연동 · 분석 결과 리포트 구현",
          "인증 → 기업 → 이력 → 자소서 4단계 입력 화면을 공용 레이아웃 템플릿으로 설계",
          "세션 · 리포트 존재 여부에 따른 3단계 라우팅 분기로 불필요한 재인증 없이 이어서 사용",
          "sessionStorage 기반 인증 상태 복원으로 재진입 시 인증 오류 해결, 인증 완료 전환율 약 47% → 61.7%",
          "반응형: 학생들의 사용 환경에 맞춰 모바일 · 태블릿 · 노트북 3가지 화면으로 구성",
        ],
        images: [
          {
            src: "/projects/pertineo/analyzing.png",
            caption: "자기소개서 분석 진행 화면",
            width: 1607,
            height: 815,
          },
          {
            src: "/projects/pertineo/report.png",
            caption: "분석 결과 리포트: 경쟁력과 3D 역량 평가",
            width: 1600,
            height: 1116,
          },
        ],
      },
      {
        type: "details",
        category: "핵심 설계",
        heading: "유연한 대처와 빠른 개선을 위한 구조 설계",
        summary:
          "4단계 입력 화면이 같은 화면 틀을 공유하고 입력 폼만 다르다는 점에 주목했습니다. 운영 중 요구가 들어와도 다른 화면에 영향 없이 반영할 수 있도록, 공통 관심사와 단계별 관심사를 분리해 설계했습니다.",
        details: [
          "설계 목표: 잦은 요구사항 변경에 빠르게 대응하고, 화면마다 같은 요소를 따로 고치다 생기는 불일치를 막는 구조",
          "레이아웃과 단계 분리: 헤더 · 제목 · 단계 이동 탭과 세션별 이동 제어는 공용 레이아웃(InputPageLayout)이 한 곳에서 책임지고, 인증 · 기업 · 이력 · 자소서 각 단계는 자기 입력 폼만 구현해 끼워 넣음",
          "폴더 구조 개편: PLAZA에서 FSD로 확인한 '역할별 분리' 원칙을 화면 단위로 확장해, 페이지 · 레이아웃 · 컴포넌트 단위로 나누고 수정 범위를 예측할 수 있게 정리",
          "효과: 서비스 운영 중 발생하는 추가 기능 요구와 UI 수정 요청을 해당 단계 폼이나 공용 레이아웃 한 곳에서 처리해, 다른 화면에 영향 없이 빠르게 반영",
        ],
        images: [
          {
            src: "/projects/pertineo/input-step.png",
            caption:
              "입력 화면: 제목 · 단계 탭 · 세션 타이머는 공용 레이아웃, 아래 폼만 단계별로 교체",
            width: 1100,
            height: 823,
          },
        ],
        codeSnippet: {
          language: "jsx",
          filename: "InputPageLayout.jsx",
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
        type: "case",
        category: "트러블슈팅",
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
          filename: "HeroContent.jsx",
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
        type: "details",
        category: "운영 · 개선",
        heading: "데이터와 피드백으로 개선한 운영",
        summary:
          "GA4 · Google Search Console을 직접 연동해 사용 흐름을 수집하고, 학생 피드백과 데이터를 근거로 기능을 더하고 고쳤습니다.",
        details: [
          "장애 대응: 서버 문제로 서비스를 정상 제공할 수 없게 되자, 기능 코드는 그대로 둔 채 라우팅 진입점만 점검 페이지로 전환하는 핫픽스를 당일 배포하고, 기존 라우팅을 보존해 두어 정상화 후 즉시 복구 · 조치 완료 공지 팝업으로 안내 (2026.01.27 → 02.02)",
          "예시 리포트: 긴 자소서 입력 때문에 학생들이 시작부터 망설이는 것을 보고, 결과를 먼저 볼 수 있는 예시 리포트를 제안 · 구현 → 랜딩 페이지에서 가장 많이 눌린 버튼 (클릭 600회 이상)",
          "일괄 입력 개선: 처리 중 진행 UI와 형식 오류 안내를 더해 기다림과 실패 상황의 불편 해소",
          "인증 오류 개선 후 GA4로 전후 비교: 인증 완료 전환율 약 47% → 61.7%",
          "운영 성과(GA4): 누적 이용자 700명 이상 · 페이지 조회 1.7천 회 이상 · 평균 참여 시간 5분 30초 이상",
        ],
        images: [
          {
            src: "/projects/pertineo/landing.png",
            caption: "랜딩 화면: 예시 리포트 버튼 (클릭 600회 이상)",
            width: 1660,
            height: 821,
            highlight: { x: 33.6, y: 74.0, w: 11.0, h: 9.5 },
          },
          {
            src: "/projects/pertineo/example-report.png",
            caption: "예시 리포트 모달",
            width: 1248,
            height: 708,
          },
          {
            src: "/projects/pertineo/bulk-input.png",
            caption: "일괄 입력 모달",
            width: 1052,
            height: 711,
          },
        ],
      },
    ],
  },
  {
    slug: "plaza",
    title: "PLAZA",
    company: "SWYP 팀 프로젝트",
    period: "2025.07 - 2025.12",
    repoUrl: "https://github.com/jun-hwan00/Plaza",
    slides: [
      {
        type: "overview",
        summary:
          "모임 구성원들의 출발지와 선호 장소 유형을 입력하면, 동선상 합리적인 중간 지역과 장소 코스를 추천해 주는 서비스입니다.",
        role: "프론트엔드 개발 · 구조 설계 (모임 생성 플로우, 지도 코스 편집, 공유)",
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
        image: {
          src: "/projects/plaza/poster.png",
          caption: "PLAZA 서비스 소개",
          width: 1600,
          height: 900,
          frame: "plain",
        },
      },
      {
        type: "details",
        category: "서비스 소개",
        heading: "주요 구현",
        summary:
          "모임 구성원들의 출발지와 선호 장소 유형을 입력하면, 동선상 합리적인 중간 지역과 장소 코스를 추천해 주는 서비스입니다. PM · BE · FE · 디자이너가 함께한 팀에서 기획부터 배포까지 참여하며 프론트엔드 개발과 구조 설계를 맡았습니다.",
        details: [
          "6단계 모임 생성 플로우(이름 · 목적 · 요일 · 시간대 · 장소 유형과 순서 · 출발지)를 FSD 구조와 공용 단계 폼 레이아웃으로 설계",
          "react-naver-maps와 dnd-kit 기반 지도 코스 편집: 추천 장소를 지도에서 바로 코스에 추가하고 드래그로 순서 정렬",
          "코스 장소는 순번 핀, 나머지는 원형 마커로 구분하고, 드래그 핸들을 분리해 클릭과 드래그 동작 충돌 방지",
          "TanStack Query 기반으로 추천 요청(useMutation)과 상세 조회(useQuery)를 나누고, 다중 장소 상세는 Promise.all로 병렬 조회해 응답 대기 시간 단축",
          "서버 재조회 폴백 쿼리로 카카오톡 공유 링크 진입 시 빈 화면 문제 해결",
          "카카오톡 커스텀 템플릿 공유 연동",
        ],
        images: [
          {
            src: "/projects/plaza/result.png",
            caption: "추천 결과",
            width: 378,
            height: 651,
            frame: "phone",
          },
          {
            src: "/projects/plaza/course-map.png",
            caption: "지도 코스 편집",
            width: 383,
            height: 656,
            frame: "phone",
          },
        ],
      },
      {
        type: "details",
        category: "핵심 설계",
        heading: "FSD 계층과 공용 단계 폼 레이아웃",
        details: [
          "FSD(Feature-Sliced Design)로 pages · widgets · features · shared 계층을 나눠, 기능이 늘어도 서로 얽히지 않도록 설계",
          "화면 틀과 이전 · 다음 버튼은 공용 StepFormLayout이 담당하고, 각 단계 페이지는 제목 · 이동 핸들러 · 입력 폼만 전달",
          "다음 버튼 활성화 조건(isNextDisabled)도 단계마다 한 줄로 선언해, 단계를 추가하거나 순서를 바꿔도 레이아웃은 그대로 재사용",
        ],
        images: [
          {
            src: "/projects/plaza/step-name.png",
            caption: "모임 이름",
            width: 464,
            height: 786,
            frame: "phone",
          },
          {
            src: "/projects/plaza/step-purpose.png",
            caption: "모임 목적",
            width: 461,
            height: 799,
            frame: "phone",
          },
          {
            src: "/projects/plaza/step-day.png",
            caption: "요일",
            width: 461,
            height: 798,
            frame: "phone",
          },
          {
            src: "/projects/plaza/step-time.png",
            caption: "시간대",
            width: 457,
            height: 801,
            frame: "phone",
          },
          {
            src: "/projects/plaza/step-place-order.png",
            caption: "장소 유형 · 순서",
            width: 463,
            height: 797,
            frame: "phone",
          },
          {
            src: "/projects/plaza/step-departure.png",
            caption: "출발지",
            width: 462,
            height: 797,
            frame: "phone",
          },
        ],
        codeSnippet: {
          language: "tsx",
          filename: "step1_1.tsx",
          code: `// 각 단계는 제목 · 이동 핸들러 · 입력 폼만 전달하고
// 화면 틀과 이전 · 다음 버튼은 StepFormLayout이 담당
<StepFormLayout
  title="모임 이름은 무엇인가요?"
  subtitle="모임 이름을 입력해주세요"
  onNext={handleNext}
  onPrev={handlePrev}
  isNextDisabled={groupName.trim() === ""}
>
  <GroupNameForm
    groupName={groupName}
    onGroupNameChange={setGroupName}
  />
</StepFormLayout>`,
        },
      },
      {
        type: "case",
        category: "트러블슈팅",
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
        images: [
          {
            src: "/projects/plaza/share.png",
            caption: "공유 버튼으로 전달되는 결과 화면",
            width: 307,
            height: 536,
            frame: "phone",
            highlight: { x: 9.5, y: 85.5, w: 81, h: 10 },
          },
        ],
        codeSnippet: {
          language: "tsx",
          filename: "step3.tsx",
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
        category: "트러블슈팅",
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
        images: [
          {
            src: "/projects/plaza/step-departure.png",
            caption: "여러 출발지 입력 화면",
            width: 462,
            height: 797,
            frame: "phone",
          },
        ],
      },
    ],
  },
];
