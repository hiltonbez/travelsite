import { createFileRoute } from "@tanstack/react-router";
import { DeparturesPage } from "@/designs/living-map";

export const Route = createFileRoute("/designs/living-map/departures")({
  head: () => ({ meta: [{ title: `Small-group departures — Tamboti Safaris` }] }),
  component: DeparturesPage,
});
