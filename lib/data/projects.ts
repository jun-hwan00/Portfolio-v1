export interface Project {
  title: string;
  company: string;
  period: string;
  summary: string;
  details: string;
}

export const projects: Project[] = [
  {
    title: "프로젝트 제목 1",
    company: "회사명 1",
    period: "2025",
    summary: "프로젝트 요약이 들어갈 자리입니다.",
    details: "프로젝트 상세 설명이 들어갈 자리입니다.",
  },
  {
    title: "프로젝트 제목 2",
    company: "회사명 1",
    period: "2025",
    summary: "프로젝트 요약이 들어갈 자리입니다.",
    details: "프로젝트 상세 설명이 들어갈 자리입니다.",
  },
  {
    title: "프로젝트 제목 3",
    company: "회사명 2",
    period: "2024",
    summary: "프로젝트 요약이 들어갈 자리입니다.",
    details: "프로젝트 상세 설명이 들어갈 자리입니다.",
  },
];
