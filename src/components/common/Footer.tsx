"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronUp } from "lucide-react";

// 로고 파일마다 여백이 달라 height로 보이는 크기를 맞춤
const reportAgencies = [
  {
    name: "보건복지부",
    href: "https://www.mohw.go.kr/",
    src: "/images/보건복지부.png",
    width: 117,
    height: 30,
  },
  {
    name: "국세청",
    href: "https://www.nts.go.kr/",
    src: "/images/국세청.png",
    width: 88,
    height: 36,
  },
];

// 로고 안쪽·테두리의 흰색이 크림 배경에서 도드라지지 않게 배경색과 섞음
const govLogoClass = "mix-blend-multiply";

export default function Footer() {
  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-yeirin-cream py-10">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        {/* 상단: 기관 정보 · 바로가기 */}
        <div className="flex items-start justify-between gap-6">
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center">
              <Image
                src="/images/logo/yeirin-logo.png"
                alt="예이린"
                width={100}
                height={36}
                className="h-9 w-auto object-contain"
              />
            </Link>

            {/* Contact Info */}
            <div className="text-sm text-gray-600 space-y-1">
              <p>부산광역시 동구 중앙대로 270 강남빌딩 305호</p>
              <p>대표전화 010-7977-7054</p>
              <p>대표이메일 contact@yeirin.com</p>
              <p>사업자번호 340-82-00603</p>
            </div>
          </div>

          <button
            onClick={scrollToTop}
            className="flex-shrink-0 p-2 hover:bg-gray-200 rounded-full transition-colors"
            aria-label="맨 위로 이동"
          >
            <ChevronUp size={24} className="text-gray-700" />
          </button>
        </div>

        {/* 중단: 기관 로고 */}
        <div className="mt-8 flex flex-col gap-5 border-t border-black/10 pt-6 md:flex-row md:items-end md:justify-between">
          {/* 공익위반사항 제보 기관 (공익법인 지정 요건) */}
          <nav aria-label="공익위반사항 제보 기관">
            <p className="mb-1 text-sm font-medium text-gray-700">
              공익위반사항 제보
            </p>
            <div className="-ml-3 flex items-center gap-1">
              {reportAgencies.map((agency) => (
                <Link
                  key={agency.name}
                  href={agency.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="새 창"
                  className="flex h-11 items-center transition-opacity hover:opacity-70"
                >
                  <Image
                    src={agency.src}
                    alt={`${agency.name} 홈페이지 바로가기(새 창)`}
                    width={agency.width}
                    height={agency.height}
                    className={govLogoClass}
                  />
                </Link>
              ))}
            </div>
          </nav>

          <div className="-ml-3 flex items-center gap-3 md:ml-0">
            <Link
              href="https://www.msit.go.kr/index.do"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 items-center transition-opacity hover:opacity-70"
            >
              <Image
                src="/images/과학기술정보통신부.png"
                alt="과학기술정보통신부"
                width={157}
                height={30}
                className={govLogoClass}
              />
            </Link>
            <Link
              href="https://b-impact.yeirin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="B-IMPACT"
              className="transition-opacity hover:opacity-70"
            >
              <Image
                src="/images/b-impact.png"
                alt="B-IMPACT"
                width={36}
                height={42}
                className="h-9 w-auto object-contain"
              />
            </Link>
            <Link
              href="https://www.instagram.com/yeirin_official/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="인스타그램"
              className="transition-opacity hover:opacity-70"
            >
              <Image
                src="/images/인스타그램.svg"
                alt="인스타그램"
                width={36}
                height={36}
                className="h-9 w-9 object-contain"
              />
            </Link>
          </div>
        </div>

        {/* 하단: 약관 · 저작권 */}
        <div className="mt-6 flex flex-col gap-2 text-sm md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <span className="text-gray-400 cursor-default">이용약관</span>
            <span className="text-gray-400 cursor-default">
              개인정보처리방침
            </span>
            <Link
              href="https://hr.yeirin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-yeirin-orange transition-colors"
            >
              인재채용
            </Link>
          </div>
          <p className="text-gray-500">© 2023 Yeirin All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
