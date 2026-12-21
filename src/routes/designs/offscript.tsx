import { createFileRoute } from "@tanstack/react-router";
import { OffscriptSite } from "@/designs/offscript";
import offscriptCss from "@/designs/offscript/offscript.css?url";

const description =
  "Offscript: friends' trips and small-group travel for 18 to 30s. A destination line-up, a route builder with honest budgets, set-list itineraries and small-group departures.";

export const Route = createFileRoute("/designs/offscript")({
  head: () => ({
    meta: [
      { title: "Offscript — friends' trips & small groups, 18–30 · AiFundi web design" },
      { name: "description", content: description },
      { property: "og:title", content: "Offscript — a youth travel website by AiFundi" },
      { property: "og:description", content: description },
    ],
    links: [
      { rel: "stylesheet", href: offscriptCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700&family=Big+Shoulders+Display:wght@600;700;800&family=JetBrains+Mono:wght@400&display=swap",
      },
    ],
  }),
  component: OffscriptSite,
});
