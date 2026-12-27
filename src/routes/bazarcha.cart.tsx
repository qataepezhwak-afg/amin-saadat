import { useCopy } from "@/lib/content";
import { useContent } from "@/lib/content";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { afn, num, splitPayment } from "@/lib/market";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/bazarcha/cart")({
  head: () => ({ meta: [
    { title: "سبد خرید — بازارچه" }, { name: "description", content: "سبد خرید و پرداخت از کیف پول." },
    { property: "og:title", content: "سبد خرید — بازارچه" }, { property: "og:description", content: "سبد خرید و پرداخت از کیف پول." },
  ] }),
  component: Cart,
});

function Cart() {
 const t=useCopy();
  const {products,shops}=useContent();
  const { cart, setQty, checkout, balance } = useStore();
  const nav = useNavigate();
  const rows = cart.map((i) => ({ ...i, p: products.find((p) => p.id === i.productId)! })).filter((r) => r.p);
  const total = rows.reduce((a, r) => a + r.p.price * r.qty, 0);
  const pay = () => { const err = checkout(); if (err) toast.error(err); else { toast.success("پرداخت موفقانه انجام شد"); nav({ to: "/bazarcha/wallet" }); } };
  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-3xl font-black">{t("سبد خرید")}</h1>
      {rows.length === 0 ? <p className="mt-6 text-muted-foreground">{t("سبد خرید شما خالی است.")}</p> : (
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div className="space-y-3 md:col-span-2">
            {rows.map((r) => (
              <div key={r.productId} className="card-soft flex items-center gap-4 p-4">
                <span className="text-4xl">{r.p.emoji}</span>
                <div className="flex-1"><p className="font-bold">{r.p.name}</p><p className="text-xs text-muted-foreground">{shops.find((s) => s.id === r.p.shopId)?.name}</p></div>
                <div className="flex items-center gap-2">
                  <button onClick={() => setQty(r.productId, r.qty + 1)} className="h-8 w-8 rounded-full bg-secondary">{t("+")}</button>
                  <span className="w-6 text-center">{num(r.qty)}</span>
                  <button onClick={() => setQty(r.productId, r.qty - 1)} className="h-8 w-8 rounded-full bg-secondary">{t("−")}</button>
                </div>
                <span className="w-28 text-left font-bold">{afn(r.p.price * r.qty)}</span>
              </div>
            ))}
          </div>
          <div className="card-soft h-fit space-y-3 p-5">
            <div className="flex justify-between"><span>{t("مجموع")}</span><b>{afn(total)}</b></div>
            <div className="flex justify-between text-sm text-muted-foreground"><span>{t("کمیسیون بازارچه (از سهم دکان)")}</span><span>{afn(splitPayment(total).fee)}</span></div>
            <div className="flex justify-between text-sm text-muted-foreground"><span>{t("موجودی کیف پول")}</span><span>{afn(balance)}</span></div>
            <button onClick={pay} className="w-full rounded-full bg-primary py-3 font-bold text-primary-foreground hover:opacity-90">{t("پرداخت از کیف پول")}</button>
          </div>
        </div>
      )}
    </main>
  );
}
