import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";

import { StoreProvider, useStore } from "@/lib/store";

const wrapper = ({ children }: { children: React.ReactNode }) => <StoreProvider>{children}</StoreProvider>;

beforeEach(() => localStorage.clear());

describe("checkout", () => {
  it("blocks a payment when the wallet balance is too low", () => {
    const { result } = renderHook(() => useStore(), { wrapper });

    act(() => result.current.add("p3")); // قالین ترکمنی ۴۵٬۰۰۰ ؋ > ۱۰٬۰۰۰ ؋ موجودی

    let err: string | null | undefined;
    act(() => { err = result.current.checkout(); });

    expect(err).toBe("موجودی کیف پول کافی نیست");
    expect(result.current.balance).toBe(10000);
    expect(result.current.txs).toHaveLength(0);
  });

  it("records one transaction per shop and keeps 5% for the market", () => {
    const { result } = renderHook(() => useStore(), { wrapper });

    act(() => {
      result.current.add("p1"); // زعفران هرات — ۱۸۰۰ ؋
      result.current.add("p7"); // لاجورد بدخشان — ۳۲۰۰ ؋
    });

    let err: string | null | undefined;
    act(() => { err = result.current.checkout(); });

    expect(err).toBeNull();

    const byShop = Object.fromEntries(result.current.txs.map((t) => [t.shopId, t]));
    expect(Object.keys(byShop)).toEqual(["zafaran", "lapis"]);
    expect(byShop.zafaran).toMatchObject({ amount: 1800, fee: 90, kind: "خرید", status: "تکمیل" });
    expect(byShop.lapis).toMatchObject({ amount: 3200, fee: 160, kind: "خرید", status: "تکمیل" });
    expect(result.current.balance).toBe(5000);
    expect(result.current.cart).toHaveLength(0);
  });

  it("adds money to the wallet and lists the top-up", () => {
    const { result } = renderHook(() => useStore(), { wrapper });

    act(() => result.current.topUp(2500));

    expect(result.current.balance).toBe(12500);
    expect(result.current.txs).toHaveLength(1);
    expect(result.current.txs[0]).toMatchObject({ kind: "شارژ", amount: 2500, fee: 0 });
  });
});
