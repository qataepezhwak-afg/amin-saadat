import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Building2, Construction, HardHat, Handshake, ShoppingBag, Truck } from "lucide-react";
import logo from "@/assets/as-group-logo.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "خدمات لوژستیکی امین سعادت | تجارت، لوژستیک، ساختمان و سرک‌سازی" },
    { name: "description", content: "خدمات لوژستیکی امین سعادت؛ آدرس مطمئن و محبوب برای تجارت، لوژستیک، ساختمان و سرک‌سازی، و مبتکر بازارچه و کارآگاه." },
    { property: "og:title", content: "خدمات لوژستیکی امین سعادت | Amin Saadat Logistic Services" },
    { property: "og:description", content: "تجارت، لوژستیک، ساختمان و سرک‌سازی — به‌علاوه بازارچه و کارآگاه." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: Home,
});

const services = [
  { icon: Handshake, title: "تجارت", text: "تهیه، خرید و فروش اجناس و وصل کردن تولیدکننده‌گان با بازار." },
  { icon: Truck, title: "لوژستیک", text: "انتقال و رساندن اموال به‌صورت مصئون و به‌موقع." },
  { icon: Building2, title: "ساختمان", text: "اعمار ساختمان‌های رهایشی، تجارتی و عامه از تهداب تا تکمیل." },
  { icon: Construction, title: "سرک‌سازی", text: "ساخت، قیرریزی و ترمیم سرک‌ها و راه‌های مواصلاتی." },
];

function Home() {
  return (
    <main className="pb-16">
      <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 md:grid-cols-2 md:py-16">
        <div>
          <p className="text-sm font-bold text-accent" dir="ltr" style={{ textAlign: "right" }}>AS Group · Amin Saadat Logistic Services</p>
          <h1 className="mt-3 text-4xl font-black leading-tight text-primary md:text-5xl">خدمات لوژستیکی امین سعادت</h1>
          <p className="mt-4 max-w-xl text-lg leading-8 text-foreground/80">
            آدرس مطمئن و محبوب برای <b className="text-accent">تجارت، لوژستیک، ساختمان و سرک‌سازی</b>.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#services" className="rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground hover:opacity-90">خدمات ما</a>
            <Link to="/bazarcha" className="rounded-full border border-primary px-6 py-3 font-bold text-primary hover:bg-secondary">بازارچه</Link>
            <Link to="/karagah" className="rounded-full border border-accent px-6 py-3 font-bold text-accent hover:bg-secondary">کارآگاه</Link>
          </div>
        </div>
        <div className="card-soft flex items-center justify-center p-6 md:p-10">
          <img src={logo.url} alt="لوگوی AS Group — Amin Saadat Logistic Services" width={1484} height={1060} fetchPriority="high" className="h-auto w-full max-w-md" />
        </div>
      </section>

      <section id="services" className="mx-auto max-w-6xl scroll-mt-24 px-4">
        <h2 className="text-2xl font-black md:text-3xl">خدمات اصلی ما</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <article key={s.title} className="card-soft p-6">
              <div className="flex size-12 items-center justify-center rounded-xl bg-secondary text-primary"><s.icon className="size-6" aria-hidden /></div>
              <h3 className="mt-4 text-xl font-black">{s.title}</h3>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">{s.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-14 max-w-6xl px-4">
        <h2 className="text-2xl font-black md:text-3xl">ابتکارهای امین سعادت</h2>
        <p className="mt-2 text-muted-foreground">در کنار خدمات اصلی، دو سکوی آنلاین برای مردم افغانستان راه‌اندازی کرده‌ایم.</p>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <Link to="/bazarcha" className="hero-bg pattern group rounded-3xl p-8 text-primary-foreground transition hover:-translate-y-1">
            <ShoppingBag className="size-10" aria-hidden />
            <h3 className="mt-4 text-3xl font-black">بازارچه</h3>
            <p className="mt-2 leading-7 opacity-90">بازار آنلاین که دکان‌ها را با مردم وصل می‌کند و معاملات مالی را با کیف پول شفاف مدیریت می‌کند.</p>
            <span className="mt-5 inline-flex items-center gap-2 font-bold">رفتن به بازارچه <ArrowLeft className="size-4" aria-hidden /></span>
          </Link>
          <Link to="/karagah" className="card-soft group p-8 transition hover:-translate-y-1">
            <HardHat className="size-10 text-accent" aria-hidden />
            <h3 className="mt-4 text-3xl font-black text-accent">کارآگاه</h3>
            <p className="mt-2 leading-7 text-muted-foreground">یک آدرس برای پیدا کردن، استخدام و امتیازدهی کارگران، انجنیران و مدیران.</p>
            <span className="mt-5 inline-flex items-center gap-2 font-bold text-accent">رفتن به کارآگاه <ArrowLeft className="size-4" aria-hidden /></span>
          </Link>
        </div>
      </section>

      <footer className="mx-auto mt-16 max-w-6xl border-t border-border px-4 pt-6 text-center text-sm text-muted-foreground">
        <p className="font-bold text-primary">خدمات لوژستیکی امین سعادت</p>
        <p className="mt-1" dir="ltr">Amin Saadat Logistic Services — Trade, Construction and Road Building</p>
      </footer>
    </main>
  );
}
