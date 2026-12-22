import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/designs/living-map";

export const Route = createFileRoute("/designs/living-map/contact")({
  head: () => ({ meta: [{ title: `Contact — Tamboti Safaris` }] }),
  component: ContactPage,
});
