import { createFileRoute } from "@tanstack/react-router";
import { LivingMapHome } from "@/designs/living-map";

export const Route = createFileRoute("/designs/living-map/")({
  head: () => ({ meta: [{ title: `Tamboti Safaris: private and small-group safaris` }] }),
  component: LivingMapHome,
});
