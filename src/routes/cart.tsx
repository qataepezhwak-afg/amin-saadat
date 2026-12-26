import { createFileRoute, redirect } from "@tanstack/react-router";

// Old published path: the market now lives under /bazarcha.
export const Route = createFileRoute("/cart")({
  beforeLoad: () => { throw redirect({ to: "/bazarcha/cart", statusCode: 301 }); },
});
