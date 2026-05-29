/**
 * Format number as Indonesian Rupiah
 */
export function formatRupiah(amount: number | bigint): string {
  const num = typeof amount === "bigint" ? Number(amount) : amount;
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(num);
}

/**
 * Format timestamp (nanoseconds from ICP) or milliseconds to locale date string
 */
export function formatDate(timestamp: number | bigint): string {
  const ms =
    typeof timestamp === "bigint"
      ? Number(timestamp / BigInt(1_000_000))
      : timestamp > 1e12
        ? timestamp / 1_000_000
        : timestamp * 1000;
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(ms));
}

/**
 * Format timestamp to short date
 */
export function formatDateShort(timestamp: number | bigint): string {
  const ms =
    typeof timestamp === "bigint"
      ? Number(timestamp / BigInt(1_000_000))
      : timestamp > 1e12
        ? timestamp / 1_000_000
        : timestamp * 1000;
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date(ms));
}

/**
 * Format timestamp to datetime with time
 */
export function formatDateTime(timestamp: number | bigint): string {
  const ms =
    typeof timestamp === "bigint"
      ? Number(timestamp / BigInt(1_000_000))
      : timestamp > 1e12
        ? timestamp / 1_000_000
        : timestamp * 1000;
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  }).format(new Date(ms));
}

/**
 * Convert text to URL-friendly slug
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export interface CreditCalculationResult {
  monthly: number;
  total: number;
  totalInterest: number;
  adminFee: number;
  insurance: number;
  provision: number;
  principal: number;
  dp: number;
}

/**
 * Calculate credit simulation
 * @param otr - OTR price in Rupiah
 * @param dp - Down payment in Rupiah
 * @param tenorMonths - Tenor in months
 * @param interestRatePerYear - Annual interest rate (e.g. 6.5 for 6.5%)
 * @param adminFee - Admin fee in Rupiah
 * @param insuranceRate - Insurance rate as percentage
 * @param provisionRate - Provision rate as percentage
 */
export function calculateCredit(
  otr: number,
  dp: number,
  tenorMonths: number,
  interestRatePerYear: number,
  adminFee: number,
  insuranceRate: number,
  provisionRate: number,
): CreditCalculationResult {
  const principal = otr - dp;
  const monthlyRate = interestRatePerYear / 100 / 12;
  const insurance = (otr * insuranceRate) / 100;
  const provision = (otr * provisionRate) / 100;

  let monthly: number;
  if (monthlyRate === 0) {
    monthly = principal / tenorMonths;
  } else {
    monthly =
      (principal * monthlyRate * (1 + monthlyRate) ** tenorMonths) /
      ((1 + monthlyRate) ** tenorMonths - 1);
  }

  const total = monthly * tenorMonths + adminFee + insurance + provision;
  const totalInterest = total - principal - adminFee - insurance - provision;

  return {
    monthly: Math.round(monthly),
    total: Math.round(total),
    totalInterest: Math.round(totalInterest),
    adminFee,
    insurance: Math.round(insurance),
    provision: Math.round(provision),
    principal: Math.round(principal),
    dp,
  };
}

/**
 * Estimate reading time in minutes from HTML content
 */
export function readingTime(htmlContent: string): number {
  const text = htmlContent
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const words = text.split(" ").filter((w) => w.length > 0).length;
  const wpm = 200;
  return Math.max(1, Math.ceil(words / wpm));
}

/**
 * Truncate text to given length with ellipsis
 */
export function truncate(text: string, maxLen: number): string {
  if (text.length <= maxLen) return text;
  return `${text.slice(0, maxLen).trimEnd()}...`;
}

/**
 * Format number compact (1000 → 1K)
 */
export function formatCompact(num: number | bigint): string {
  const n = typeof num === "bigint" ? Number(num) : num;
  return new Intl.NumberFormat("id-ID", { notation: "compact" }).format(n);
}
