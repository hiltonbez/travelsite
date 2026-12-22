import { createFileRoute } from "@tanstack/react-router";
import { BookPage } from "@/designs/living-map";

export const Route = createFileRoute("/designs/living-map/book")({
  head: () => ({ meta: [{ title: `Plan your safari — Tamboti Safaris` }] }),
  component: BookPage,
});
