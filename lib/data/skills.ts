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
      { text: "FSD 구조 설계와 공용 레이아웃 템플릿화", tag: "PLAZA · PERTINEO" },
    ],
    icons: [
      "/icons/react.svg",
      "/icons/typescript.svg",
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
        text: "인증 오류 해결로 인증 완료 전환율 47% → 61.7%",
        highlight: "61.7%",
        tag: "PERTINEO",
      },
    ],
    icons: ["/icons/google-analytics.svg", "/icons/google.svg"],
    iconLayout: "row",
  },
  {
    label: "COLLABORATION",
    title: "함께 정의하고 만듭니다",
    description:
      "현업 부서, 다른 직군과 소통하며 요구사항을 기능으로 옮깁니다.",
    evidence: [
      {
        text: "센터에 서비스를 제안하고, 요구사항을 Notion·Jira로 문서화",
        tag: "PERTINEO",
      },
      {
        text: "주 단위 스크럼으로 진행 상황을 기록하고 작업을 구조화",
        tag: "PLAZA",
      },
    ],
    icons: ["/icons/github.svg", "/icons/jira.svg", "/icons/slack.svg"],
    iconLayout: "row",
  },
];
