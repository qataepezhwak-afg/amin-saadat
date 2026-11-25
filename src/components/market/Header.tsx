import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import { afn, kabulDateTime, num } from "@/lib/market";

export function Header() {
  const { cart, balance } = useStore();
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => { setNow(new Date()); const t = setInterval(() => setNow(new Date()), 30000); return () => clearInterval(t); }, []);
  const count = cart.reduce((a, b) => a + b.qty, 0);
  const link = "rounded-full px-4 py-2 text-sm font-medium text-foreground/80 hover:bg-secondary";
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-3">
        <Link to="/" className="text-2xl font-black text-primary">بازارچه<span className="text-accent">.</span></Link>
        <nav className="flex gap-1">
          <Link to="/" className={link} activeProps={{ className: "bg-secondary" }} activeOptions={{ exact: true }}>دکان‌ها</Link>
          <Link to="/wallet" className={link} activeProps={{ className: "bg-secondary" }}>کیف پول و معاملات</Link>
          <Link to="/cart" className={link} activeProps={{ className: "bg-secondary" }}>سبد خرید ({num(count)})</Link>
        </nav>
        <div className="ms-auto flex items-center gap-3 text-sm">
          <span className="text-muted-foreground">{now ? `کابل · ${kabulDateTime(now)}` : ""}</span>
          <span className="rounded-full bg-primary px-3 py-1.5 font-bold text-primary-foreground">{afn(balance)}</span>
        </div>
      </div>
    </header>
  );
}
