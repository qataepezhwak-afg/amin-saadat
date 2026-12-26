import { createFileRoute, redirect } from "@tanstack/react-router";

// Old published path: the market now lives under /bazarcha.
export const Route = createFileRoute("/shops/$shopId")({
  beforeLoad: ({ params }) => {
    throw redirect({ to: "/bazarcha/shops/$shopId", params: { shopId: params.shopId }, statusCode: 301 });
  },
});
