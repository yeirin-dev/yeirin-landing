export type DisclosureCategory = "donation" | "settlement";

export interface DisclosureFile {
  name: string; // 화면에 보이는 이름
  url: string; // 예) /files/disclosure/2025_결산서_예이린사회적협동조합.pdf
}

interface DisclosureBase {
  id: string; // 예) donation-2025
  year: number; // 사업연도
  title: string;
  date: string; // 게시일 (YYYY.MM.DD)
  files: DisclosureFile[];
}

// 기부금 모금액 및 활용실적 (금액 단위: 원)
export interface DonationReport extends DisclosureBase {
  category: "donation";
  carriedOver: number; // 전년도 이월액
  raised: number; // 당해 연도 모금액
  usages: { project: string; target: string; amount: number }[]; // 사용 내역
}

// 결산서류 공시
export interface SettlementReport extends DisclosureBase {
  category: "settlement";
  description?: string;
}

export type DisclosureItem = DonationReport | SettlementReport;

/*
 * 글 추가 방법: 아래 양식을 복사해 disclosureData 맨 위에 붙여 넣기 (최신 글이 위)
 * - 금액은 쉼표 없이 숫자만 (단위: 원)
 * - 사용액 합계와 다음 연도 이월액은 화면에서 자동 계산 (이월액 + 모금액 - 사용액)
 *   → 명세서·결산서 금액과 같은지 꼭 대조
 * - 실적이 없는 해도 생략하지 않고 raised: 0, usages: [] 로 게시
 * - PDF는 public/files/disclosure/ 에 넣기 (개인정보는 가린 파일로)
 *
 * 기부금:
 * {
 *   id: "donation-2025",
 *   category: "donation",
 *   year: 2025,
 *   title: "2025년도 연간 기부금 모금액 및 활용실적 공개",
 *   date: "YYYY.MM.DD",
 *   carriedOver: 0,
 *   raised: 0,
 *   usages: [{ project: "사업명", target: "수혜 대상", amount: 0 }],
 *   files: [
 *     {
 *       name: "연간 기부금 모금액 및 활용실적 명세서(PDF)",
 *       url: "/files/disclosure/파일명.pdf",
 *     },
 *   ],
 * },
 *
 * 결산:
 * {
 *   id: "settlement-2025",
 *   category: "settlement",
 *   year: 2025,
 *   title: "2025년도 결산서류 공시",
 *   date: "YYYY.MM.DD",
 *   files: [{ name: "재무상태표(PDF)", url: "/files/disclosure/파일명.pdf" }],
 * },
 */
export const disclosureData: DisclosureItem[] = [];
