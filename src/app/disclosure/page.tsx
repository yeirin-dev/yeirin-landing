"use client";

import { useState } from "react";
import { ChevronDown, FileText } from "lucide-react";
import {
  disclosureData,
  type DisclosureCategory,
  type DisclosureFile,
  type DonationReport,
} from "@/data/disclosure";

type CategoryType = "all" | DisclosureCategory;

const CATEGORY_LABELS: Record<DisclosureCategory, string> = {
  donation: "기부금",
  settlement: "결산 공시",
};

const categories: { id: CategoryType; label: string }[] = [
  { id: "all", label: "전체" },
  { id: "donation", label: CATEGORY_LABELS.donation },
  { id: "settlement", label: CATEGORY_LABELS.settlement },
];

const won = (amount: number) => amount.toLocaleString("ko-KR");

const thClass = "py-3 px-2 font-medium text-gray-500";
const tdClass = "py-3 px-2 text-gray-700";
const amountClass = "text-right tabular-nums whitespace-nowrap";

function DonationDetail({ item }: { item: DonationReport }) {
  const used = item.usages.reduce((sum, usage) => sum + usage.amount, 0);
  const rows = [
    { label: "전년도 이월액", amount: item.carriedOver },
    { label: "당해 연도 모금액", amount: item.raised },
    { label: "당해 연도 사용액", amount: used },
  ];

  return (
    <>
      <p className="text-gray-700 leading-relaxed">
        예이린 사회적협동조합에 보내주신 후원에 감사드립니다. {item.year}년도(
        {item.year}.1.1.~{item.year}.12.31.) 기부금 모금액과 활용실적을 아래와
        같이 공개합니다.
      </p>

      <table className="mt-6 w-full text-sm md:text-base">
        <caption className="mb-2 text-left font-bold text-gray-900">
          기부금 수입과 지출 (단위: 원)
        </caption>
        <thead>
          <tr className="border-b border-gray-200">
            <th scope="col" className={`${thClass} text-left`}>구분</th>
            <th scope="col" className={`${thClass} text-right`}>금액</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-b border-gray-100">
              <td className={tdClass}>{row.label}</td>
              <td className={`${tdClass} ${amountClass}`}>{won(row.amount)}</td>
            </tr>
          ))}
          <tr className="border-b border-gray-200 font-bold">
            <td className="py-3 px-2 text-gray-900">다음 연도 이월액</td>
            <td className={`py-3 px-2 text-gray-900 ${amountClass}`}>
              {won(item.carriedOver + item.raised - used)}
            </td>
          </tr>
        </tbody>
      </table>

      {item.usages.length > 0 && (
        <table className="mt-8 w-full text-sm md:text-base">
          <caption className="mb-2 text-left font-bold text-gray-900">
            사용 내역 (단위: 원)
          </caption>
          <thead>
            <tr className="border-b border-gray-200">
              <th scope="col" className={`${thClass} text-left`}>사업명</th>
              <th scope="col" className={`${thClass} text-left`}>수혜 대상</th>
              <th scope="col" className={`${thClass} text-right`}>금액</th>
            </tr>
          </thead>
          <tbody>
            {item.usages.map((usage, index) => (
              <tr key={`${index}-${usage.project}`} className="border-b border-gray-100">
                <td className={tdClass}>{usage.project}</td>
                <td className={tdClass}>{usage.target}</td>
                <td className={`${tdClass} ${amountClass}`}>{won(usage.amount)}</td>
              </tr>
            ))}
            <tr className="border-b border-gray-200 font-bold">
              <td className="py-3 px-2 text-gray-900" colSpan={2}>합계</td>
              <td className={`py-3 px-2 text-gray-900 ${amountClass}`}>{won(used)}</td>
            </tr>
          </tbody>
        </table>
      )}
    </>
  );
}

function FileLinks({ files }: { files: DisclosureFile[] }) {
  if (files.length === 0) return null;
  return (
    <ul className="mt-6 space-y-2">
      {files.map((file) => (
        <li key={file.name}>
          <a
            href={file.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-gray-700 underline underline-offset-4 hover:text-yeirin-orange"
          >
            <FileText size={18} className="flex-shrink-0 text-yeirin-orange" />
            {file.name}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function DisclosurePage() {
  const [activeCategory, setActiveCategory] = useState<CategoryType>("all");

  const items = disclosureData.filter(
    (item) => activeCategory === "all" || item.category === activeCategory
  );

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-yeirin-cream to-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <p className="text-yeirin-orange font-medium mb-4">
            Health Care system for Your Child
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            기부금 모금 및 활용실적
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            보내주신 기부금을 어디에 얼마나 썼는지 매년 공개합니다
          </p>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="bg-white border-b py-6">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 flex gap-2">
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              aria-pressed={activeCategory === category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === category.id
                  ? "bg-yeirin-yellow text-gray-900"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </section>

      {/* 게시글 목록 (누르면 펼쳐짐) */}
      <section className="py-10 md:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
          {items.length === 0 ? (
            <p className="py-12 text-center text-gray-500">
              자료를 준비하고 있습니다.
            </p>
          ) : (
            <div className="border-t-2 border-gray-900">
              {items.map((item) => (
                <details key={item.id} className="group border-b border-gray-200">
                  <summary className="flex cursor-pointer list-none items-center gap-3 px-2 py-5 [&::-webkit-details-marker]:hidden">
                    <div className="flex flex-1 flex-col gap-1 md:flex-row md:items-center md:gap-6">
                      <span className="text-sm text-yeirin-orange font-medium md:w-20">
                        {CATEGORY_LABELS[item.category]}
                      </span>
                      <span className="flex-1 font-bold text-gray-900 group-hover:text-yeirin-orange transition-colors">
                        {item.title}
                      </span>
                      <span className="text-sm text-gray-400">{item.date}</span>
                    </div>
                    <ChevronDown
                      size={20}
                      className="flex-shrink-0 text-gray-400 transition-transform group-open:rotate-180"
                    />
                  </summary>
                  <div className="px-2 pb-10 pt-2">
                    {item.category === "donation" ? (
                      <DonationDetail item={item} />
                    ) : (
                      <p className="text-gray-700 leading-relaxed">
                        {item.description ??
                          `예이린 사회적협동조합의 ${item.year}년도 결산서류를 아래와 같이 공시합니다.`}
                      </p>
                    )}
                    <FileLinks files={item.files} />
                  </div>
                </details>
              ))}
            </div>
          )}
          <p className="mt-6 text-sm text-gray-500">
            문의: 대표전화 010-7977-7054 · contact@yeirin.com
          </p>
        </div>
      </section>
    </div>
  );
}
