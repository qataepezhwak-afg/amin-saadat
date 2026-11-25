import { expect, it } from "vitest";
import { splitPayment } from "@/lib/market";
it("keeps 5% commission and pays the rest to the shop", () => {
  expect(splitPayment(1000)).toEqual({ fee: 50, shopShare: 950 });
});
