import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import Header from "@/components/Header";
import SectionNav from "@/components/SectionNav";
import TopBar from "@/components/TopBar";
import { LanguageProvider } from "@/lib/LanguageContext";
import "./globals.css";

const pretendard = localFont({
  src: "../node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2",
  variable: "--font-pretendard",
  weight: "45 920",
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "장준환 | 웹 서비스 개발자 포트폴리오",
  description: "기획부터 개발, 운영까지 서비스의 흐름을 함께하는 개발자 장준환의 포트폴리오입니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${pretendard.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white font-sans text-neutral-900">
        <LanguageProvider>
          <Header />
          <SectionNav />
          <TopBar />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
