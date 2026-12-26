import { createFileRoute, redirect } from "@tanstack/react-router";

// Old published path: the market now lives under /bazarcha.
export const Route = createFileRoute("/wallet")({
  beforeLoad: () => { throw redirect({ to: "/bazarcha/wallet", statusCode: 301 }); },
});
