"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";

const STORAGE_KEY = "popup-ad-dismissed";

type PopupPage = {
  src: string;
  width: number;
  height: number;
};

type PopupItem = {
  tab: string;
  imageSrc: string; // 첫 장 (포스터 1장짜리는 이것만)
  imageAlt: string;
  imageWidth?: number; // 이미지 원본 크기 (기본 794×1123 포스터). 긴 이미지는 팝업 안에서 세로 스크롤
  imageHeight?: number;
  morePages?: PopupPage[]; // 2장 이상이면 좌우로 넘겨 보기
  linkHref?: string;
  startDate?: string; // 이 날부터 노출 (YYYY-MM-DD, KST, 당일 포함)
  endDate?: string; // 이 날까지 노출 (YYYY-MM-DD, KST, 당일 포함)
  applyUntil?: string; // 이 날까지만 신청 링크 활성 (YYYY-MM-DD, KST, 당일 포함)
};

const POPUPS: PopupItem[] = [
  {
    tab: "2027 파견전문가 채용",
    imageSrc: "/popup-recruit-2027-1.png",
    imageAlt: "2027 플로비 스쿨 파견전문가 채용 공고",
    imageWidth: 1240,
    imageHeight: 5642,
    morePages: [{ src: "/popup-recruit-2027-2.png", width: 1240, height: 4531 }],
    linkHref: "https://hr.yeirin.com",
    endDate: "2027-01-08",
    applyUntil: "2027-01-08",
  },
  {
    tab: "11월 플로비 마켓",
    imageSrc: "/popup-november.png",
    imageAlt: "2026 플로비 마켓 초대 포스터",
    linkHref:
      "https://docs.google.com/forms/d/e/1FAIpQLSdDokWaZ7FU-qD0mWEWZVWCC42KdBE2UG7pmA70DiUDe-X9Mg/viewform",
    startDate: "2026-11-03",
    endDate: "2026-11-21",
    applyUntil: "2026-11-20",
  },
];

// 한국 시간 기준 오늘 날짜 (YYYY-MM-DD)
const todayKST = () =>
  new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Seoul" }).format(new Date());

export default function PopupAd() {
  const [visible, setVisible] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [popups, setPopups] = useState<PopupItem[]>([]);
  const [page, setPage] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);

  // 탭을 바꾸면 첫 장으로
  useEffect(() => {
    setPage(0);
    sliderRef.current?.scrollTo({ left: 0 });
  }, [activeTab]);

  const goToPage = (index: number) => {
    const el = sliderRef.current;
    if (!el) return;
    el.scrollTo({ left: el.clientWidth * index, behavior: "smooth" });
  };

  const handleSlide = () => {
    const el = sliderRef.current;
    if (!el) return;
    setPage(Math.round(el.scrollLeft / el.clientWidth));
  };

  useEffect(() => {
    const today = todayKST();
    const active = POPUPS.filter(
      (p) =>
        (!p.startDate || today >= p.startDate) &&
        (!p.endDate || today <= p.endDate)
    );
    if (active.length === 0) return; // 노출할 팝업 없으면 아예 안 띄움
    setPopups(active);
    const dismissed = localStorage.getItem(STORAGE_KEY);
    if (dismissed) {
      const dismissedDate = new Date(dismissed);
      const now = new Date();
      if (
        dismissedDate.getFullYear() === now.getFullYear() &&
        dismissedDate.getMonth() === now.getMonth() &&
        dismissedDate.getDate() === now.getDate()
      ) {
        return;
      }
    }
    setVisible(true);
  }, []);

  const handleClose = () => setVisible(false);

  const handleDismissToday = () => {
    localStorage.setItem(STORAGE_KEY, new Date().toISOString());
    setVisible(false);
  };

  if (!visible) return null;
  const current = popups[activeTab];
  const today = todayKST();
  const href =
    current.linkHref && (!current.applyUntil || today <= current.applyUntil)
      ? current.linkHref
      : undefined;
  const pages: PopupPage[] = [
    {
      src: current.imageSrc,
      width: current.imageWidth ?? 794,
      height: current.imageHeight ?? 1123,
    },
    ...(current.morePages ?? []),
  ];

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 p-4"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-[420px] max-h-[90vh] rounded-2xl overflow-hidden bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {popups.length > 1 && (
          <div className="flex border-b border-gray-200">
            {popups.map((popup, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                className={`flex-1 py-3 text-sm font-semibold transition-colors ${activeTab === index ? "text-gray-900 border-b-2 border-gray-900" : "text-gray-400 hover:text-gray-600"}`}
              >
                {popup.tab}
              </button>
            ))}
          </div>
        )}
        <div className="relative">
          <div
            ref={sliderRef}
            onScroll={handleSlide}
            className="flex overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {pages.map((p, index) => {
              const img = (
                <Image
                  src={p.src}
                  alt={`${current.imageAlt}${pages.length > 1 ? ` (${index + 1}/${pages.length})` : ""}`}
                  width={p.width}
                  height={p.height}
                  className="w-full h-auto"
                  priority={index === 0}
                />
              );
              return href ? (
                <a
                  key={p.src}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full shrink-0 snap-start overflow-y-auto max-h-[75vh]"
                >
                  {img}
                </a>
              ) : (
                <div
                  key={p.src}
                  className="block w-full shrink-0 snap-start overflow-y-auto max-h-[75vh]"
                >
                  {img}
                </div>
              );
            })}
          </div>
          {pages.length > 1 && (
            <>
              {page > 0 && (
                <button
                  onClick={() => goToPage(page - 1)}
                  aria-label="이전 장"
                  className="absolute left-2 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-xl text-white hover:bg-black/60"
                >
                  ‹
                </button>
              )}
              {page < pages.length - 1 && (
                <button
                  onClick={() => goToPage(page + 1)}
                  aria-label="다음 장"
                  className="absolute right-2 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-xl text-white hover:bg-black/60"
                >
                  ›
                </button>
              )}
              <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/50 px-3 py-1 text-xs font-semibold text-white">
                {page + 1} / {pages.length}
              </div>
            </>
          )}
        </div>
        <div className="flex border-t border-gray-200">
          <button
            onClick={handleDismissToday}
            className="flex-1 py-3 text-sm text-gray-500 hover:bg-gray-50 transition-colors"
          >
            오늘 하루 보지 않기
          </button>
          <div className="w-px bg-gray-200" />
          <button
            onClick={handleClose}
            className="flex-1 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
}
