import { createFileRoute } from "@tanstack/react-router";
import { LittleBigSite } from "@/designs/little-big";
import littleBigCss from "@/designs/little-big/little-big.css?url";

const description =
  "Little / Big: family holidays planned by parents. An age-aware planner, real example days, live supplier prices and a site that reads differently for grown-ups and kids.";

export const Route = createFileRoute("/designs/little-big")({
  head: () => ({
    meta: [
      { title: "Little / Big — family holidays, planned by parents · AiFundi web design" },
      { name: "description", content: description },
      { property: "og:title", content: "Little / Big — a family travel website by AiFundi" },
      { property: "og:description", content: description },
    ],
    links: [
      { rel: "stylesheet", href: littleBigCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600&family=Fraunces:ital,opsz,wght,SOFT,WONK@0,9..144,300..600,0..100,0..1;1,9..144,300..600,0..100,0..1&display=swap",
      },
    ],
  }),
  component: LittleBigSite,
});
