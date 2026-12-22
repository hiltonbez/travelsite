import { createFileRoute } from "@tanstack/react-router";
import { ReviewsPage } from "@/designs/living-map";

export const Route = createFileRoute("/designs/living-map/reviews")({
  head: () => ({ meta: [{ title: `Guest stories — Tamboti Safaris` }] }),
  component: ReviewsPage,
});
