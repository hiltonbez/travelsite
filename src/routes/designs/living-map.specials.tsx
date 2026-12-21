import { createFileRoute } from "@tanstack/react-router";
import { SpecialsPage } from "@/designs/living-map";

export const Route = createFileRoute("/designs/living-map/specials")({
  head: () => ({ meta: [{ title: `Specials — Tamboti Safaris` }] }),
  component: SpecialsPage,
});
