export type Level = "کارگر" | "متخصص" | "مدیر";
export interface Worker {
  id: number; name: string; job: string; level: Level; city: string;
  years: number; rating: number; reviews: number; phone: string; bio: string;
}
export const levels: Level[] = ["کارگر", "متخصص", "مدیر"];
export const cities = ["کابل", "هرات", "مزارشریف", "قندهار", "جلال‌آباد", "بامیان"];
export const workers: Worker[] = [
  { id: 1, name: "احمد رحیمی", job: "بنّا", level: "کارگر", city: "کابل", years: 12, rating: 4.7, reviews: 38, phone: "0700123456", bio: "ساخت دیوار، تهداب و کارهای سمنتی." },
  { id: 2, name: "محمد نبی", job: "برق‌کار", level: "کارگر", city: "هرات", years: 8, rating: 4.5, reviews: 21, phone: "0799234567", bio: "سیم‌کشی خانه و نصب سولر." },
  { id: 3, name: "گل‌آغا", job: "نجار", level: "کارگر", city: "مزارشریف", years: 15, rating: 4.9, reviews: 54, phone: "0788345678", bio: "دروازه، کلکین و الماری چوبی." },
  { id: 4, name: "فریده احمدی", job: "خیاط", level: "کارگر", city: "کابل", years: 10, rating: 4.8, reviews: 46, phone: "0777456789", bio: "دوخت لباس زنانه و محلی." },
  { id: 5, name: "انجنیر سهراب کریمی", job: "انجنیر ساختمان", level: "متخصص", city: "کابل", years: 9, rating: 4.6, reviews: 17, phone: "0700567890", bio: "نقشه‌کشی و نظارت پروژه‌های رهایشی." },
  { id: 6, name: "مریم صدیقی", job: "انجنیر نرم‌افزار", level: "متخصص", city: "هرات", years: 6, rating: 4.9, reviews: 23, phone: "0799678901", bio: "ساخت ویب‌سایت و اپلیکیشن." },
  { id: 7, name: "انجنیر جاوید نوری", job: "انجنیر برق", level: "متخصص", city: "جلال‌آباد", years: 7, rating: 4.4, reviews: 12, phone: "0788789012", bio: "طراحی شبکه برق و سیستم سولر." },
  { id: 8, name: "عبدالله حکیمی", job: "مدیر پروژه", level: "مدیر", city: "کابل", years: 14, rating: 4.7, reviews: 19, phone: "0777890123", bio: "مدیریت پروژه‌های ساختمانی و انکشافی." },
  { id: 9, name: "زهرا حسینی", job: "مدیر مالی", level: "مدیر", city: "بامیان", years: 11, rating: 4.8, reviews: 15, phone: "0700901234", bio: "حسابداری، بودجه و گزارش‌دهی مالی." },
  { id: 10, name: "شیرآغا", job: "رنگمال", level: "کارگر", city: "قندهار", years: 6, rating: 4.3, reviews: 29, phone: "0799012345", bio: "رنگ داخل و بیرون خانه." },
];
