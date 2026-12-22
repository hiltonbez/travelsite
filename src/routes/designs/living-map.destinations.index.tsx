import { createFileRoute } from "@tanstack/react-router";
import { DestinationsPage } from "@/designs/living-map";

export const Route = createFileRoute("/designs/living-map/destinations/")({
  head: () => ({ meta: [{ title: `Regions — Tamboti Safaris` }] }),
  component: DestinationsPage,
});
