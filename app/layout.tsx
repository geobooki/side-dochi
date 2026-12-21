import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "도치곁",
  description: "오늘의 흔적 하나만 남겨요.",
  icons: { icon: "/icon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}

