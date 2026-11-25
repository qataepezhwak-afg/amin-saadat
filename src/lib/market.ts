export type Shop = { id: string; name: string; city: string; category: string; emoji: string; rating: number; about: string };
export type Product = { id: string; shopId: string; name: string; price: number; emoji: string };

export const shops: Shop[] = [
  { id: "zafaran", name: "زعفران هرات", city: "هرات", category: "خوراکه", emoji: "🌸", rating: 4.9, about: "زعفران درجه یک و ادویه‌جات اصیل هرات" },
  { id: "qalin", name: "قالین‌فروشی آریانا", city: "کابل", category: "صنایع دستی", emoji: "🧶", rating: 4.8, about: "قالین‌های دست‌باف ترکمنی و بلوچی" },
  { id: "mewa", name: "میوه خشک پنجشیر", city: "پنجشیر", category: "خوراکه", emoji: "🥜", rating: 4.7, about: "توت، کشمش، بادام و جلغوزه تازه" },
  { id: "lapis", name: "لاجورد بدخشان", city: "بدخشان", category: "زیورات", emoji: "💎", rating: 4.9, about: "زیورات نقره با سنگ لاجورد اصل" },
  { id: "digital", name: "تکنو کابل", city: "کابل", category: "برقی", emoji: "📱", rating: 4.5, about: "موبایل، لوازم جانبی و برقی خانگی" },
  { id: "chapan", name: "خیاطی چپن", city: "مزار شریف", category: "پوشاک", emoji: "🧥", rating: 4.6, about: "چپن، پیراهن تنبان و لباس محلی" },
];

export const products: Product[] = [
  { id: "p1", shopId: "zafaran", name: "زعفران ۱۰ گرامی", price: 1800, emoji: "🌸" },
  { id: "p2", shopId: "zafaran", name: "هیل سبز ۲۵۰ گرام", price: 650, emoji: "🌿" },
  { id: "p3", shopId: "qalin", name: "قالین ترکمنی ۲×۳", price: 45000, emoji: "🧶" },
  { id: "p4", shopId: "qalin", name: "گلیم دست‌باف", price: 9500, emoji: "🟥" },
  { id: "p5", shopId: "mewa", name: "توت خشک ۱ کیلو", price: 420, emoji: "🫐" },
  { id: "p6", shopId: "mewa", name: "جلغوزه ۵۰۰ گرام", price: 2600, emoji: "🌰" },
  { id: "p7", shopId: "lapis", name: "انگشتر نقره لاجورد", price: 3200, emoji: "💍" },
  { id: "p8", shopId: "lapis", name: "گردن‌بند لاجورد", price: 5400, emoji: "📿" },
  { id: "p9", shopId: "digital", name: "هدفون بی‌سیم", price: 2100, emoji: "🎧" },
  { id: "p10", shopId: "digital", name: "پاوربانک ۲۰۰۰۰", price: 1450, emoji: "🔋" },
  { id: "p11", shopId: "chapan", name: "چپن ابریشمی", price: 7800, emoji: "🧥" },
  { id: "p12", shopId: "chapan", name: "پیراهن تنبان", price: 2400, emoji: "👘" },
];

export const TZ = "Asia/Kabul";
export const afn = (n: number) => new Intl.NumberFormat("fa-AF").format(n) + " ؋";
export const num = (n: number) => new Intl.NumberFormat("fa-AF").format(n);
export const kabulDate = (d: Date | string) =>
  new Intl.DateTimeFormat("fa-AF", { calendar: "persian", timeZone: TZ, year: "numeric", month: "long", day: "numeric" }).format(new Date(d));
export const kabulDateTime = (d: Date | string) =>
  new Intl.DateTimeFormat("fa-AF", { calendar: "persian", timeZone: TZ, year: "numeric", month: "long", day: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date(d));

/** Marketplace commission kept from every sale; the rest goes to the shop. */
export const COMMISSION_RATE = 0.05;
export function splitPayment(total: number) {
  const fee = Math.round(total * COMMISSION_RATE);
  return { fee, shopShare: total - fee };
}
