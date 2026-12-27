import { useCopy } from "@/lib/content";
import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import { afn, kabulDateTime, num } from "@/lib/market";

export const Route = createFileRoute("/bazarcha")({
  component: BazarchaLayout,
});

function BazarchaLayout() {
 const t=useCopy();
  const { cart, balance } = useStore();
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(t);
  }, []);
  const count = cart.reduce((a, b) => a + b.qty, 0);
  const link = "rounded-full px-3 py-1.5 text-sm font-medium text-foreground/80 hover:bg-card";
  const active = { className: "bg-card text-primary shadow-xs" };
  return (
    <>
      <div className="border-b border-border bg-secondary">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-3 gap-y-2 px-4 py-2">
          <span className="text-lg font-black text-primary">{t("بازارچه")}<span className="text-accent">{t(".")}</span></span>
          <nav aria-label="بازارچه" className="flex flex-wrap gap-1">
            <Link to="/bazarcha" className={link} activeProps={active} activeOptions={{ exact: true }}>{t("دکان‌ها")}</Link>
            <Link to="/bazarcha/wallet" className={link} activeProps={active}>{t("کیف پول و معاملات")}</Link>
            <Link to="/bazarcha/cart" className={link} activeProps={active}>{t("سبد خرید (")}{num(count)}{t(")")}</Link>
          </nav>
          <div className="ms-auto flex flex-wrap items-center gap-3 text-sm">
            <span className="text-muted-foreground">{now ? `کابل · ${kabulDateTime(now)}` : ""}</span>
            <span className="rounded-full bg-primary px-3 py-1 font-bold text-primary-foreground">{afn(balance)}</span>
          </div>
        </div>
      </div>
      <Outlet />
    </>
  );
}
