import type { Metadata } from "next";
import { ReactNode } from "react";

export const metadata: Metadata = {
  title: "기부금 모금 및 활용실적",
  description:
    "예이린 사회적협동조합의 연간 기부금 모금액 및 활용실적과 결산서류를 공개합니다.",
  alternates: { canonical: "https://yeirin.com/disclosure" },
};

export default function DisclosureLayout({ children }: { children: ReactNode }) {
  return children;
}
