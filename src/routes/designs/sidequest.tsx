import { createFileRoute } from "@tanstack/react-router";
import { SidequestSite } from "@/designs/sidequest";
import sidequestCss from "@/designs/sidequest/sidequest.css?url";

const description =
  "Sidequest: first big trips for 18 to 30s. A quest log for every city, a budget receipt you can edit, fold-out routes and small-group crews.";

export const Route = createFileRoute("/designs/sidequest")({
  head: () => ({
    meta: [
      { title: "Sidequest — first big trips, 18–30 · AiFundi web design" },
      { name: "description", content: description },
      { property: "og:title", content: "Sidequest — a youth travel website by AiFundi" },
      { property: "og:description", content: description },
    ],
    links: [
      { rel: "stylesheet", href: sidequestCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Familjen+Grotesk:wght@400;500;600;700&family=Fragment+Mono&family=Instrument+Serif:ital@0;1&display=swap",
      },
    ],
  }),
  component: SidequestSite,
});
