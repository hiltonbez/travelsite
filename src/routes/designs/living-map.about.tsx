import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/designs/living-map";

export const Route = createFileRoute("/designs/living-map/about")({
  head: () => ({ meta: [{ title: `Conservation and guiding — Tamboti Safaris` }] }),
  component: AboutPage,
});
