import { useCopy } from "@/lib/content";
import { contentOptions, useContent } from "@/lib/content";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { toast } from "sonner";
import { afn, num } from "@/lib/market";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/bazarcha/shops/$shopId")({
  loader: async ({ params, context }) => { const {content}=await context.queryClient.ensureQueryData(contentOptions()); const shop=content.shops.find(s=>s.id===params.shopId);if(!shop)throw notFound();return {shop}; },
  errorComponent: () => <p className="p-8">{"دکان بارگیری نشد. دوباره تلاش کنید."}</p>,
  notFoundComponent: () => <p className="p-8">{"دکان پیدا نشد."}</p>,
  head: ({ loaderData }) => ({ meta: [
    { title: `${loaderData?.shop.name ?? "دکان"} — بازارچه` },
    { name: "description", content: loaderData?.shop.about ?? "" },
    { property: "og:title", content: `${loaderData?.shop.name ?? "دکان"} — بازارچه` },
    { property: "og:description", content: loaderData?.shop.about ?? "" },
  ] }),
  component: ShopPage,
});

function ShopPage() {
 const t=useCopy();
  const {shops,products}=useContent();
  const {shopId}=Route.useParams();
  const shop=shops.find(s=>s.id===shopId);
  if(!shop)return <p className="p-8">{t("دکان پیدا نشد.")}</p>;
  const { add } = useStore();
  const items = products.filter((p) => p.shopId === shop.id);
  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <div className="hero-bg pattern flex items-center gap-6 rounded-3xl p-8 text-primary-foreground">
        <div className="text-7xl">{shop.emoji}</div>
        <div><h1 className="text-3xl font-black">{shop.name}</h1><p className="mt-2 opacity-90">{shop.about}</p><p className="mt-2 text-sm text-saffron">{t("★")} {num(shop.rating)} {t("·")} {shop.city}</p></div>
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((p) => (
          <div key={p.id} className="card-soft p-4">
            <div className="flex h-28 items-center justify-center rounded-xl bg-secondary text-5xl">{p.emoji}</div>
            <h3 className="mt-3 font-bold">{p.name}</h3>
            <p className="mt-1 font-bold text-primary">{afn(p.price)}</p>
            <button onClick={() => { add(p.id); toast.success("به سبد خرید اضافه شد"); }} className="mt-3 w-full rounded-full bg-accent py-2 text-sm font-bold text-accent-foreground hover:opacity-90">{t("افزودن به سبد")}</button>
          </div>
        ))}
      </div>
    </main>
  );
}
