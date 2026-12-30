"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const navItems = [
  { name: "예이린 소개", href: "/about" },
  { name: "협력 기관", href: "/partners" },
  { name: "사업 안내", href: "/activities" },
  { name: "소식", href: "/news" },
  { name: "정보공개", href: "/disclosure" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [language, setLanguage] = useState<"KOR" | "ENG">("KOR");
  const [isDonationNoticeOpen, setIsDonationNoticeOpen] = useState(false);

  // 후원 안내 창: Esc로 닫기
  useEffect(() => {
    if (!isDonationNoticeOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsDonationNoticeOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isDonationNoticeOpen]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <Image
                src="/images/logo/yeirin-logo.png"
                alt="예이린"
                width={120}
                height={40}
                className="h-10 w-auto object-contain"
                priority
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-gray-700 hover:text-yeirin-orange transition-colors font-medium"
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Right Section */}
            <div className="hidden md:flex items-center gap-4">
              {/* Language Selector */}
              <div className="flex items-center text-sm text-gray-500">
                <button
                  onClick={() => setLanguage("KOR")}
                  className={`px-1 ${language === "KOR" ? "text-gray-900 font-semibold" : ""}`}
                >
                  KOR
                </button>
                <span className="mx-1">|</span>
                <button
                  onClick={() => setLanguage("ENG")}
                  className={`px-1 ${language === "ENG" ? "text-gray-900 font-semibold" : ""}`}
                >
                  ENG
                </button>
              </div>

              {/* CTA Button */}
              <button
                type="button"
                onClick={() => setIsDonationNoticeOpen(true)}
                className="bg-yeirin-yellow hover:bg-yeirin-orange text-gray-900 hover:text-white px-6 py-2 rounded-full font-medium transition-colors"
              >
                후원하기
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2"
              aria-label="메뉴 열기"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t">
              <nav className="flex flex-col gap-4">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="text-gray-700 hover:text-yeirin-orange transition-colors font-medium py-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="flex items-center gap-4 py-2">
                  <div className="flex items-center text-sm text-gray-500">
                    <button
                      onClick={() => setLanguage("KOR")}
                      className={`px-1 ${language === "KOR" ? "text-gray-900 font-semibold" : ""}`}
                    >
                      KOR
                    </button>
                    <span className="mx-1">|</span>
                    <button
                      onClick={() => setLanguage("ENG")}
                      className={`px-1 ${language === "ENG" ? "text-gray-900 font-semibold" : ""}`}
                    >
                      ENG
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  className="bg-yeirin-yellow hover:bg-yeirin-orange text-gray-900 hover:text-white px-6 py-2 rounded-full font-medium transition-colors text-center"
                  onClick={() => {
                    setIsMenuOpen(false);
                    setIsDonationNoticeOpen(true);
                  }}
                >
                  후원하기
                </button>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* 후원 준비중 안내 (후원 홈페이지가 열리면 버튼을 새 주소로 연결) */}
      {isDonationNoticeOpen && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 p-4"
          onClick={() => setIsDonationNoticeOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="donation-notice-title"
            className="w-full max-w-[360px] rounded-2xl bg-white p-8 text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2
              id="donation-notice-title"
              className="text-xl font-bold text-gray-900"
            >
              준비중입니다
            </h2>
            <p className="mt-3 text-gray-600 leading-relaxed">
              더 나은 후원 안내를 위해
              <br />
              후원 홈페이지를 준비하고 있습니다.
            </p>
            <button
              type="button"
              autoFocus
              onClick={() => setIsDonationNoticeOpen(false)}
              className="mt-6 w-full rounded-full bg-yeirin-yellow py-3 font-semibold text-gray-900 transition-colors hover:bg-yeirin-orange hover:text-white"
            >
              확인
            </button>
          </div>
        </div>
      )}
    </>
  );
}
