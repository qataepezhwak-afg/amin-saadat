import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { splitPayment } from "./market";
import { useContent } from "./content";

export type CartItem = { productId: string; qty: number };
export type Tx = { id: string; date: string; kind: "خرید" | "شارژ"; shopId?: string; amount: number; fee: number; status: "تکمیل" | "در انتظار" };

type Ctx = {
  cart: CartItem[]; txs: Tx[]; balance: number;
  add: (id: string) => void; setQty: (id: string, q: number) => void;
  topUp: (n: number) => void; checkout: () => string | null;
};
const C = createContext<Ctx | null>(null);
const KEY = "bazarcha-v1";

export function StoreProvider({ children }: { children: ReactNode }) {
  const {products}=useContent();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [txs, setTxs] = useState<Tx[]>([]);
  const [balance, setBalance] = useState(10000);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const raw = localStorage.getItem(KEY);
    if (raw) { const d = JSON.parse(raw); setCart(d.cart ?? []); setTxs(d.txs ?? []); setBalance(d.balance ?? 10000); }
    setReady(true);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem(KEY, JSON.stringify({ cart, txs, balance })); }, [cart, txs, balance, ready]);

  const add = (id: string) => setCart((c) => c.some((i) => i.productId === id) ? c.map((i) => i.productId === id ? { ...i, qty: i.qty + 1 } : i) : [...c, { productId: id, qty: 1 }]);
  const setQty = (id: string, q: number) => setCart((c) => q <= 0 ? c.filter((i) => i.productId !== id) : c.map((i) => i.productId === id ? { ...i, qty: q } : i));
  const topUp = (n: number) => { setBalance((b) => b + n); setTxs((t) => [{ id: crypto.randomUUID(), date: new Date().toISOString(), kind: "شارژ", amount: n, fee: 0, status: "تکمیل" }, ...t]); };
  const checkout = () => {
    const byShop = new Map<string, number>();
    for (const i of cart) { const p = products.find((x) => x.id === i.productId); if (p) byShop.set(p.shopId, (byShop.get(p.shopId) ?? 0) + p.price * i.qty); }
    const total = [...byShop.values()].reduce((a, b) => a + b, 0);
    if (total > balance) return "موجودی کیف پول کافی نیست";
    const now = new Date().toISOString();
    const newTx: Tx[] = [...byShop].map(([shopId, amount]) => ({ id: crypto.randomUUID(), date: now, kind: "خرید", shopId, amount, fee: splitPayment(amount).fee, status: "تکمیل" }));
    setBalance((b) => b - total); setTxs((t) => [...newTx, ...t]); setCart([]);
    return null;
  };
  return <C.Provider value={{ cart, txs, balance, add, setQty, topUp, checkout }}>{children}</C.Provider>;
}
export const useStore = () => { const c = useContext(C); if (!c) throw new Error("no store"); return c; };
