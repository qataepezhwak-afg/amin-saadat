import { createFileRoute, notFound } from "@tanstack/react-router";
import { toast } from "sonner";
import { shops, products, afn, num } from "@/lib/market";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/bazarcha/shops/$shopId")({
  loader: ({ params }) => { const shop = shops.find((s) => s.id === params.shopId); if (!shop) throw notFound(); return { shop }; },
  head: ({ loaderData }) => ({ meta: [
    { title: `${loaderData?.shop.name ?? "دکان"} — بازارچه` },
    { name: "description", content: loaderData?.shop.about ?? "" },
    { property: "og:title", content: `${loaderData?.shop.name ?? "دکان"} — بازارچه` },
    { property: "og:description", content: loaderData?.shop.about ?? "" },
  ] }),
  component: ShopPage,
});

function ShopPage() {
  const { shop } = Route.useLoaderData();
  const { add } = useStore();
  const items = products.filter((p) => p.shopId === shop.id);
  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <div className="hero-bg pattern flex items-center gap-6 rounded-3xl p-8 text-primary-foreground">
        <div className="text-7xl">{shop.emoji}</div>
        <div><h1 className="text-3xl font-black">{shop.name}</h1><p className="mt-2 opacity-90">{shop.about}</p><p className="mt-2 text-sm text-saffron">★ {num(shop.rating)} · {shop.city}</p></div>
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((p) => (
          <div key={p.id} className="card-soft p-4">
            <div className="flex h-28 items-center justify-center rounded-xl bg-secondary text-5xl">{p.emoji}</div>
            <h3 className="mt-3 font-bold">{p.name}</h3>
            <p className="mt-1 font-bold text-primary">{afn(p.price)}</p>
            <button onClick={() => { add(p.id); toast.success("به سبد خرید اضافه شد"); }} className="mt-3 w-full rounded-full bg-accent py-2 text-sm font-bold text-accent-foreground hover:opacity-90">افزودن به سبد</button>
          </div>
        ))}
      </div>
    </main>
  );
}
