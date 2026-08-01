export interface Experience {
  period: string;
  company: string;
  role: string;
  stack: string[];
  details: string[];
  current?: boolean;
}

export const experience: Experience[] = [
  {
    period: "2025.04 - 현재",
    company: "회사명 1",
    role: "직무 / 부서",
    stack: [],
    details: ["주요 업무 내용이 들어갈 자리입니다."],
    current: true,
  },
  {
    period: "2024 - 2025.04",
    company: "회사명 2",
    role: "직무 / 부서",
    stack: [],
    details: ["주요 업무 내용이 들어갈 자리입니다."],
  },
  {
    period: "2022 - 2023",
    company: "회사명 3",
    role: "직무 / 부서",
    stack: [],
    details: ["주요 업무 내용이 들어갈 자리입니다."],
  },
];
