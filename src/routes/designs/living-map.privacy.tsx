import { createFileRoute } from "@tanstack/react-router";
import { PrivacyPage } from "@/designs/living-map";

export const Route = createFileRoute("/designs/living-map/privacy")({
  head: () => ({ meta: [{ title: `Privacy — Tamboti Safaris` }] }),
  component: PrivacyPage,
});
