import { createFileRoute } from "@tanstack/react-router";
import { MaisonSite } from "@/designs/maison";
import maisonCss from "@/designs/maison/maison.css?url";

export const Route = createFileRoute("/designs/maison")({
  head: () => ({
    meta: [
      { title: "Maison — Private travel atelier · AiFundi web design sample" },
      {
        name: "description",
        content:
          "Maison, a luxury travel website design by AiFundi: an ivory, fashion-editorial slide deck with a rail film, a private collection, a concierge-style planner and a discreet AI concierge.",
      },
    ],
    links: [
      { rel: "stylesheet", href: maisonCss },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,500;1,6..96,400&family=Jost:wght@300;400;500&display=swap",
      },
    ],
  }),
  component: MaisonSite,
});
