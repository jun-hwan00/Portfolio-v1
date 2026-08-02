export interface CodeSnippet {
  language: string;
  code: string;
}

export interface OverviewSlide {
  type: "overview";
  summary: string;
  image?: string;
}

export interface DetailsSlide {
  type: "details";
  heading: string;
  details: string[];
  image?: string;
  codeSnippet?: CodeSnippet;
}

export interface CodeSlide {
  type: "code";
  heading: string;
  description?: string;
  codeSnippet: CodeSnippet;
}

export type ProjectSlideData = OverviewSlide | DetailsSlide | CodeSlide;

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
    company: "경희대학교",
    period: "2025.09 - 2026.07",
    liveUrl: "https://pertineo.khu.ac.kr/",
    repoUrl: "https://github.com/jun-hwan00/Pertineo",
    slides: [
      {
        type: "overview",
        summary:
          "경희대학교 미래인재센터와 협업한 교내 공식 취업 역량 분석 서비스 (누적 이용자 700+ · 조회수 1.7천)",
      },
      {
        type: "details",
        heading: "문제 해결 과정",
        details: [
          "세션·리포트 존재 여부에 따른 3단계 라우팅 분기로 불필요한 재인증 없이 UX 개선",
          "이미 활성화된 세션과의 충돌 방지를 위해 sessionStorage 기반 인증 상태 복원 구현",
          "교내 사용자 개인정보 보호를 위한 30분 만료 타이머 + 클라이언트 데이터 일괄 삭제 처리",
          "교내 실사용자 피드백 기반 개선 반영 — 세션 충돌 해결(인증 완료 전환율 61.7%), 일괄 입력 로딩 UX 개선",
        ],
      },
      {
        type: "code",
        heading: "핵심 코드",
        codeSnippet: { language: "tsx", code: "" },
      },
    ],
  },
  {
    slug: "plaza",
    title: "PLAZA",
    company: "팀 프로젝트 (SWYP 웹 10기)",
    period: "2025.07 - 2025.12",
    repoUrl: "https://github.com/jun-hwan00/Plaza",
    slides: [
      {
        type: "overview",
        summary:
          "모임 구성원들의 출발지와 장소 유형을 입력하면 최적의 중간 지점과 장소·코스를 추천해주는 서비스",
      },
      {
        type: "details",
        heading: "문제 해결 과정",
        details: [
          "react-naver-maps와 dnd-kit 기반 지도 코스 편집 기능 구현 — 추천 장소를 지도에서 바로 코스에 추가/드래그 정렬 가능하도록 UX 개선",
          "서버 재조회 폴백 쿼리를 통해 카카오톡 공유 링크로 결과 화면에 직접 진입 시 location.state 소실로 빈 화면이 뜨는 문제점 차단",
          "TanStack Query 기반으로 다중 장소 상세 조회를 병렬 처리(Promise.all)하여 순차 호출 대비 응답 대기 시간 단축",
        ],
        codeSnippet: { language: "tsx", code: "" },
      },
    ],
  },
];
