function formatRupiah(amount) {
  const num = typeof amount === "bigint" ? Number(amount) : amount;
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(num);
}
function formatDate(timestamp) {
  const ms = typeof timestamp === "bigint" ? Number(timestamp / BigInt(1e6)) : timestamp > 1e12 ? timestamp / 1e6 : timestamp * 1e3;
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(new Date(ms));
}
function formatDateTime(timestamp) {
  const ms = typeof timestamp === "bigint" ? Number(timestamp / BigInt(1e6)) : timestamp > 1e12 ? timestamp / 1e6 : timestamp * 1e3;
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta"
  }).format(new Date(ms));
}
function slugify(text) {
  return text.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
function calculateCredit(otr, dp, tenorMonths, interestRatePerYear, adminFee, insuranceRate, provisionRate) {
  const principal = otr - dp;
  const monthlyRate = interestRatePerYear / 100 / 12;
  const insurance = otr * insuranceRate / 100;
  const provision = otr * provisionRate / 100;
  let monthly;
  if (monthlyRate === 0) {
    monthly = principal / tenorMonths;
  } else {
    monthly = principal * monthlyRate * (1 + monthlyRate) ** tenorMonths / ((1 + monthlyRate) ** tenorMonths - 1);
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
    dp
  };
}
function readingTime(htmlContent) {
  const text = htmlContent.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  const words = text.split(" ").filter((w) => w.length > 0).length;
  const wpm = 200;
  return Math.max(1, Math.ceil(words / wpm));
}
function formatCompact(num) {
  const n = typeof num === "bigint" ? Number(num) : num;
  return new Intl.NumberFormat("id-ID", { notation: "compact" }).format(n);
}
export {
  formatDate as a,
  formatRupiah as b,
  calculateCredit as c,
  formatDateTime as d,
  formatCompact as f,
  readingTime as r,
  slugify as s
};
