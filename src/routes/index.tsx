import { useCopy } from "@/lib/content";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Building2, Construction, HardHat, Handshake, ShoppingBag, Truck } from "lucide-react";
import { useContent } from "@/lib/content";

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


function Home() {
 const t=useCopy();
  const {site,home}=useContent();
  const icons=[Handshake,Truck,Building2,Construction];
  return (
    <main className="pb-16">
      <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 md:grid-cols-2 md:py-16">
        <div>
          <p className="text-sm font-bold text-accent" dir="ltr" style={{ textAlign: "right" }}>{t("AS Group ·")} {site.englishName}</p>
          <h1 className="mt-3 text-4xl font-black leading-tight text-primary md:text-5xl">{home.title}</h1>
          <p className="mt-4 max-w-xl text-lg leading-8 text-foreground/80">
            {home.intro}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#services" className="rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground hover:opacity-90">{t("خدمات ما")}</a>
            <Link to="/bazarcha" className="rounded-full border border-primary px-6 py-3 font-bold text-primary hover:bg-secondary">{t("بازارچه")}</Link>
            <Link to="/karagah" className="rounded-full border border-accent px-6 py-3 font-bold text-accent hover:bg-secondary">{t("کارآگاه")}</Link>
          </div>
        </div>
        <div className="card-soft flex items-center justify-center p-6 md:p-10">
          <img src={site.logo} alt="لوگوی AS Group — Amin Saadat Logistic Services" width={1484} height={1060} fetchPriority="high" className="h-auto w-full max-w-md" />
        </div>
      </section>

      {home.showServices && <section id="services" className="mx-auto max-w-6xl scroll-mt-24 px-4">
        <h2 className="text-2xl font-black md:text-3xl">{home.servicesTitle}</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {home.services.map((s,i) => { const Icon=icons[i%icons.length] ?? Handshake; return (
            <article key={s.title} className="card-soft p-6">
              <div className="flex size-12 items-center justify-center rounded-xl bg-secondary text-primary"><Icon className="size-6" aria-hidden /></div>
              <h3 className="mt-4 text-xl font-black">{s.title}</h3>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">{s.text}</p>
            </article>
          );})}
        </div>
      </section>}

      {home.showInitiatives && <section className="mx-auto mt-14 max-w-6xl px-4">
        <h2 className="text-2xl font-black md:text-3xl">{home.initiativesTitle}</h2>
        <p className="mt-2 text-muted-foreground">{home.initiativesIntro}</p>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <Link to="/bazarcha" className="hero-bg pattern group rounded-3xl p-8 text-primary-foreground transition hover:-translate-y-1">
            <ShoppingBag className="size-10" aria-hidden />
            <h3 className="mt-4 text-3xl font-black">{t("بازارچه")}</h3>
            <p className="mt-2 leading-7 opacity-90">{home.marketDescription}</p>
            <span className="mt-5 inline-flex items-center gap-2 font-bold">{t("رفتن به بازارچه")} <ArrowLeft className="size-4" aria-hidden /></span>
          </Link>
          <Link to="/karagah" className="card-soft group p-8 transition hover:-translate-y-1">
            <HardHat className="size-10 text-accent" aria-hidden />
            <h3 className="mt-4 text-3xl font-black text-accent">{t("کارآگاه")}</h3>
            <p className="mt-2 leading-7 text-muted-foreground">{home.workersDescription}</p>
            <span className="mt-5 inline-flex items-center gap-2 font-bold text-accent">{t("رفتن به کارآگاه")} <ArrowLeft className="size-4" aria-hidden /></span>
          </Link>
        </div>
      </section>}

      {home.showContact && <section className="mx-auto mt-14 max-w-6xl px-4"><div className="card-soft p-8"><h2 className="text-2xl font-black">{t("تماس با ما")}</h2><div className="mt-5 grid gap-4 sm:grid-cols-3"><a className="text-primary break-all" dir="ltr" href={`tel:${site.phone.replace(/\s/g,"")}`}>{site.phone}</a><a className="text-primary break-all" dir="ltr" href={`mailto:${site.email}`}>{site.email}</a><p>{site.address}</p></div></div></section>}

      <footer className="mx-auto mt-16 max-w-6xl border-t border-border px-4 pt-6 text-center text-sm text-muted-foreground">
        <p className="font-bold text-primary">{site.name}</p>
        <p className="mt-1" dir="ltr">{site.englishName} {t("— Trade, Construction and Road Building")}</p>
      </footer>
    </main>
  );
}
