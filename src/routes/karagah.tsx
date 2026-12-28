import { useCopy } from "@/lib/content";
import { useContent } from "@/lib/content";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { levels, cities, type Worker } from "@/data/workers";

export const Route = createFileRoute("/karagah")({
  head: () => ({
    meta: [
      { title: "کارآگاه | استخدام کارگر و متخصص در افغانستان" },
      { name: "description", content: "یک آدرس برای استخدام و امتیازدهی کارگران، انجنیران و مدیران در افغانستان." },
      { property: "og:title", content: "کارآگاه | استخدام کارگر و متخصص" },
      { property: "og:description", content: "یک آدرس برای استخدام و امتیازدهی کارگران در افغانستان." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Karagah,
});

const RATINGS_KEY = "karagah-ratings";
const HIRED_KEY = "karagah-hired";
const fa = (n: number | string) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]!);

function Stars({ value, onRate }: { value: number; onRate?: (n: number) => void }) {
  const t = useCopy();
  return (
    <div className="flex gap-0.5" dir="ltr">
      {[1, 2, 3, 4, 5].map((i) => (
        <button key={i} type="button" disabled={!onRate} onClick={() => onRate?.(i)}
          aria-label={`${i} ستاره`}
          className={`text-xl ${i <= Math.round(value) ? "text-saffron" : "text-border"} ${onRate ? "transition hover:scale-125" : ""}`}>{t("★")}</button>
      ))}
    </div>
  );
}

function Karagah() {
 const t=useCopy();
  const {workers}=useContent();
  const [q, setQ] = useState("");
  const [level, setLevel] = useState<string>("همه");
  const [city, setCity] = useState<string>("همه");
  const [mine, setMine] = useState<Record<number, number>>({});
  const [sel, setSel] = useState<Worker | null>(null);
  const [hired, setHired] = useState<number[]>([]);

  useEffect(() => {
    try {
      setMine(JSON.parse(localStorage.getItem(RATINGS_KEY) || "{}"));
      setHired(JSON.parse(localStorage.getItem(HIRED_KEY) || "[]"));
    } catch { /* ignore unreadable saved data */ }
  }, []);
  const rate = (id: number, n: number) => { const m = { ...mine, [id]: n }; setMine(m); localStorage.setItem(RATINGS_KEY, JSON.stringify(m)); };
  const hire = (id: number) => { const h = [...new Set([...hired, id])]; setHired(h); localStorage.setItem(HIRED_KEY, JSON.stringify(h)); };

  const score = (w: Worker) => { const m = mine[w.id]; return m ? (w.rating * w.reviews + m) / (w.reviews + 1) : w.rating; };
  const list = useMemo(() => workers.filter((w) =>
    (level === "همه" || w.level === level) && (city === "همه" || w.city === city) &&
    (w.name + w.job).includes(q.trim())), [q, level, city, workers]);

  const chip = (active: boolean) => `rounded-full border px-4 py-1.5 text-sm transition ${active ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:border-primary"}`;

  return (
    <div>
      <section className="hero-bg pattern text-primary-foreground">
        <div className="relative mx-auto max-w-6xl px-4 py-12">
          <h1 className="text-4xl font-black md:text-5xl">{t("کارآگاه")}</h1>
          <p className="mt-3 max-w-3xl text-lg leading-8 opacity-90">{t("یک آدرس برای همه مردم افغانستان — کارگر، انجنیر و مدیر مورد نیاز تان را پیدا، استخدام و امتیازدهی کنید.")}</p>
          <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="جستجو" placeholder="جستجو: نام یا مسلک (مثلاً نجار، انجنیر...)"
            className="mt-8 w-full rounded-xl bg-card px-5 py-4 text-foreground outline-hidden ring-saffron focus:ring-3 md:w-2/3" />
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-wrap items-center gap-2">
          {["همه", ...levels].map((l) => <button key={l} className={chip(level === l)} onClick={() => setLevel(l)}>{l === "همه" ? "همه سطوح" : l}</button>)}
          <Select value={city} onValueChange={setCity} dir="rtl">
            <SelectTrigger aria-label="شهر" className="h-9 w-40 rounded-full bg-card"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="همه">{t("همه شهرها")}</SelectItem>
              {cities.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">{fa(list.length)} {t("نفر پیدا شد")}</p>

        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((w) => (
            <article key={w.id} className="card-soft flex flex-col gap-3 p-5">
              <div className="flex items-center gap-3">
                <div className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-xl font-bold text-primary-foreground">{w.name.replace("انجنیر ", "")[0]}</div>
                <div className="min-w-0">
                  <h2 className="truncate font-bold">{w.name}</h2>
                  <p className="text-sm text-muted-foreground">{w.job} {t("·")} {w.city}</p>
                </div>
                <span className="ms-auto shrink-0 rounded-full bg-secondary px-2 py-1 text-xs">{w.level}</span>
              </div>
              <p className="text-sm">{w.bio}</p>
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <Stars value={score(w)} /> <span>{fa(score(w).toFixed(1))}</span>
                <span className="text-muted-foreground">{t("(")}{fa(w.reviews + (mine[w.id] ? 1 : 0))} {t("نظر) ·")} {fa(w.years)} {t("سال تجربه")}</span>
              </div>
              <button onClick={() => setSel(w)} className="mt-auto rounded-xl bg-accent py-2.5 font-bold text-accent-foreground hover:opacity-90">
                {hired.includes(w.id) ? "استخدام شده ✓ — امتیاز بدهید" : "استخدام"}
              </button>
            </article>
          ))}
        </div>
      </main>

      {sel && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-foreground/50 p-4" onClick={() => setSel(null)}>
          <div role="dialog" aria-modal="true" aria-label={sel.name} className="w-full max-w-md rounded-2xl bg-card p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-2xl font-bold">{sel.name}</h3>
            <p className="text-muted-foreground">{sel.job} {t("·")} {sel.city}</p>
            {hired.includes(sel.id) ? (
              <>
                <p className="mt-4">{t("شماره تماس:")} <a className="font-bold text-primary" href={`tel:${sel.phone}`} dir="ltr">{fa(sel.phone)}</a></p>
                <p className="mt-5 font-bold">{t("به این شخص امتیاز بدهید:")}</p>
                <Stars value={mine[sel.id] ?? 0} onRate={(n) => rate(sel.id, n)} />
                {mine[sel.id] && <p className="mt-2 text-sm text-accent">{t("تشکر! امتیاز شما ثبت شد.")}</p>}
              </>
            ) : (
              <button onClick={() => hire(sel.id)} className="mt-6 w-full rounded-xl bg-primary py-3 font-bold text-primary-foreground">{t("تأیید استخدام و دریافت شماره تماس")}</button>
            )}
            <button onClick={() => setSel(null)} className="mt-3 w-full py-2 text-muted-foreground">{t("بستن")}</button>
          </div>
        </div>
      )}
      <footer className="py-8 text-center text-sm text-muted-foreground">{t("کارآگاه — ابتکاری از خدمات لوژستیکی امین سعادت")}</footer>
    </div>
  );
}
