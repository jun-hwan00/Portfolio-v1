export interface Skill {
  title: string;
  description: string;
  icons: string[];
  iconLayout: "main-with-badges" | "row";
}

export const skills: Skill[] = [
  {
    title: "확장 가능한 프론트엔드 구조 설계",
    description: "확장성 관련 설명이 들어갈 자리입니다.",
    icons: ["/icons/react.svg", "/icons/javascript.svg", "/icons/typescript.svg", "/icons/nextjs.svg"],
    iconLayout: "main-with-badges",
  },
  {
    title: "수치로 증명하는 성능 개선",
    description: "성능/수치 관련 설명이 들어갈 자리입니다.",
    icons: [],
    iconLayout: "row",
  },
  {
    title: "직군 간 협업과 커뮤니케이션",
    description: "협업 관련 설명이 들어갈 자리입니다.",
    icons: ["/icons/github.svg", "/icons/jira.svg", "/icons/slack.svg"],
    iconLayout: "row",
  },
];
