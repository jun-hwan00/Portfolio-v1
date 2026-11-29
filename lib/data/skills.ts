export interface SkillEvidence {
  text: string;
  highlight?: string;
  tag: string;
}

export interface Skill {
  label: string;
  title: string;
  description: string;
  evidence: SkillEvidence[];
  icons: string[];
  iconLayout: "main-with-badges" | "row";
}

export const skills: Skill[] = [
  {
    label: "DEVELOPMENT",
    title: "요구사항을 동작하는 기능으로",
    description:
      "화면 구현부터 API 연동, 상태 관리까지 서비스 기능을 끝까지 구현합니다.",
    evidence: [
      { text: "이메일 인증·세션·AI 파싱 API 연동", tag: "PERTINEO" },
      { text: "지도 코스 편집과 다중 장소 병렬 조회", tag: "PLAZA" },
      { text: "SQLD 보유, 관계형 DB 이해", highlight: "SQLD", tag: "자격증" },
    ],
    icons: [
      "/icons/react.svg",
      "/icons/typescript.svg",
      "/icons/zustand.svg",
      "/icons/nextjs.svg",
    ],
    iconLayout: "main-with-badges",
  },
  {
    label: "OPERATION",
    title: "실사용 데이터로 운영하고 개선",
    description:
      "실제 사용자가 있는 서비스를 운영하며 문제를 찾고 고칩니다.",
    evidence: [
      {
        text: "학교 공식 서비스 운영, 누적 이용자 700명 이상",
        highlight: "700명 이상",
        tag: "PERTINEO",
      },
      {
        text: "세션 충돌 해결로 인증 완료 전환율 61.7%",
        highlight: "61.7%",
        tag: "PERTINEO",
      },
      {
        text: "GA4·Search Console로 사용 데이터 수집 및 피드백 반영",
        tag: "PERTINEO",
      },
    ],
    icons: ["/icons/google-analytics.svg", "/icons/google.svg"],
    iconLayout: "row",
  },
  {
    label: "COLLABORATION",
    title: "현업과 함께 정의하고 만듭니다",
    description:
      "현업 부서, 다른 직군과 소통하며 요구사항을 기능으로 옮깁니다.",
    evidence: [
      {
        text: "미래인재센터·교수님 회의로 교칙 기준에 맞춘 리뉴얼",
        tag: "PERTINEO",
      },
      {
        text: "PM·BE·FE·디자이너 협업, 최우수상 수상",
        highlight: "최우수상",
        tag: "SWYP",
      },
      {
        text: "Claude API 교육 수료, AI 코딩 도구 활용",
        highlight: "Claude API",
        tag: "Anthropic",
      },
    ],
    icons: ["/icons/github.svg", "/icons/jira.svg", "/icons/slack.svg"],
    iconLayout: "row",
  },
];
