import { useCopy } from "@/lib/content";
import { useContent } from "@/lib/content";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { afn, kabulDateTime } from "@/lib/market";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/bazarcha/wallet")({
  head: () => ({ meta: [
    { title: "کیف پول و معاملات — بازارچه" }, { name: "description", content: "موجودی، شارژ کیف پول و تاریخچه معاملات مالی." },
    { property: "og:title", content: "کیف پول و معاملات — بازارچه" }, { property: "og:description", content: "مدیریت معاملات مالی شما." },
  ] }),
  component: Wallet,
});

function Wallet() {
 const t=useCopy();
  const {shops}=useContent();
  const { balance, txs, topUp } = useStore();
  const [amt, setAmt] = useState("");
  const spent = txs.filter((t) => t.kind === "خرید").reduce((a, t) => a + t.amount, 0);
  const fees = txs.reduce((a, t) => a + t.fee, 0);
  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-3xl font-black">{t("کیف پول و معاملات")}</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="hero-bg pattern rounded-2xl p-5 text-primary-foreground"><p className="text-sm opacity-80">{t("موجودی")}</p><p className="mt-2 text-3xl font-black">{afn(balance)}</p></div>
        <div className="card-soft p-5"><p className="text-sm text-muted-foreground">{t("مجموع خریدها")}</p><p className="mt-2 text-2xl font-black">{afn(spent)}</p></div>
        <div className="card-soft p-5"><p className="text-sm text-muted-foreground">{t("کمیسیون پرداخت‌شده به بازار")}</p><p className="mt-2 text-2xl font-black">{afn(fees)}</p></div>
      </div>
      <form className="card-soft mt-6 flex flex-wrap gap-3 p-5" onSubmit={(e) => { e.preventDefault(); const n = Number(amt); if (n > 0) { topUp(n); setAmt(""); toast.success("کیف پول شارژ شد"); } }}>
        <input value={amt} onChange={(e) => setAmt(e.target.value.replace(/\D/g, ""))} placeholder="مبلغ به افغانی" className="flex-1 rounded-full border border-input bg-background px-4 py-2" />
        <button className="rounded-full bg-accent px-6 py-2 font-bold text-accent-foreground">{t("شارژ کیف پول")}</button>
      </form>
      <div className="card-soft mt-6 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-secondary text-right"><tr>{["تاریخ (کابل)", "نوع", "دکان", "مبلغ", "سهم دکان", "وضعیت"].map((h) => <th key={h} className="p-3">{h}</th>)}</tr></thead>
          <tbody>
            {txs.length === 0 && <tr><td colSpan={6} className="p-6 text-center text-muted-foreground">{t("هنوز معامله‌ای ثبت نشده است.")}</td></tr>}
            {txs.map((t) => (
              <tr key={t.id} className="border-t border-border">
                <td className="p-3">{kabulDateTime(t.date)}</td>
                <td className="p-3">{t.kind}</td>
                <td className="p-3">{shops.find((s) => s.id === t.shopId)?.name ?? "—"}</td>
                <td className={`p-3 font-bold ${t.kind === "شارژ" ? "text-success" : "text-destructive"}`}>{t.kind === "شارژ" ? "+" : "−"}{afn(t.amount)}</td>
                <td className="p-3">{t.kind === "خرید" ? afn(t.amount - t.fee) : "—"}</td>
                <td className="p-3"><span className="rounded-full bg-secondary px-2 py-0.5">{t.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
