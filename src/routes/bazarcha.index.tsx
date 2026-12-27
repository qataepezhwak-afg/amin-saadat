import { useCopy } from "@/lib/content";
import { useContent } from "@/lib/content";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { num } from "@/lib/market";

export const Route = createFileRoute("/bazarcha/")({
  head: () => ({ meta: [
    { title: "بازارچه — بازار آنلاین دکان‌های افغانستان" },
    { name: "description", content: "دکان‌های سراسر افغانستان را پیدا کنید، خرید کنید و معاملات خود را مدیریت کنید." },
    { property: "og:title", content: "بازارچه — بازار آنلاین افغانستان" },
    { property: "og:description", content: "وصل کردن دکان‌ها با مردم و مدیریت معاملات مالی." },
  ] }),
  component: Index,
});

function Index() {
 const t=useCopy();
  const {shops}=useContent();
  const cats = ["همه", ...new Set(shops.map((s) => s.category))];
  const [cat, setCat] = useState("همه");
  const list = shops.filter((s) => cat === "همه" || s.category === cat);
  return (
    <main className="mx-auto max-w-6xl px-4 pb-16">
      <section className="hero-bg pattern mt-6 rounded-3xl px-8 py-14 text-primary-foreground">
        <h1 className="text-4xl font-black leading-tight md:text-5xl">{t("از دکان‌های افغانستان")}<br />{t("مستقیم خرید کنید")}</h1>
        <p className="mt-4 max-w-xl text-lg opacity-90">{t("بازارچه دکان‌داران را با مردم وصل می‌کند و تمام پرداخت‌ها را با کیف پول امن و شفاف مدیریت می‌کند.")}</p>
        <div className="mt-6 flex gap-6 text-sm"><span><b className="text-2xl text-saffron">{num(shops.length)}</b> {t("دکان")}</span><span><b className="text-2xl text-saffron">{num(34)}</b> {t("ولایت")}</span></div>
      </section>
      <div className="mt-8 flex flex-wrap gap-2">
        {cats.map((c) => <button key={c} onClick={() => setCat(c)} className={`rounded-full border border-border px-4 py-1.5 text-sm ${cat === c ? "bg-primary text-primary-foreground" : "bg-card"}`}>{c}</button>)}
      </div>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((s) => (
          <Link key={s.id} to="/bazarcha/shops/$shopId" params={{ shopId: s.id }} className="card-soft group p-5 transition hover:-translate-y-1">
            <div className="flex h-28 items-center justify-center rounded-xl bg-secondary text-6xl">{s.emoji}</div>
            <div className="mt-4 flex items-center justify-between"><h3 className="text-lg font-bold">{s.name}</h3><span className="text-sm text-saffron">{t("★")} {num(s.rating)}</span></div>
            <p className="mt-1 text-sm text-muted-foreground">{s.about}</p>
            <p className="mt-3 text-xs text-primary">{s.city} {t("·")} {s.category}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
