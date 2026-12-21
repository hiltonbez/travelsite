import { createFileRoute } from "@tanstack/react-router";
import { VectorSite } from "@/designs/vector";
import studioCss from "@/designs/studio/studio.css?url";
import kitCss from "@/designs/vector/kit.css?url";
import vectorCss from "@/designs/vector/vector.css?url";

const description =
  "Vector, a corporate travel management website design: travel policy, duty of care and approvals, a meeting-led travel desk, meetings and events, global coverage, reporting and 24/7 support.";

export const Route = createFileRoute("/designs/vector")({
  head: () => ({
    meta: [
      { title: "Vector — Corporate travel website design by AiFundi" },
      { name: "description", content: description },
      { property: "og:title", content: "Vector — a corporate travel website design" },
      { property: "og:description", content: description },
    ],
    links: [
      // studio.css styles the shared kit pieces (AI chat dialog, live packages, consent); vector.css comes last.
      { rel: "stylesheet", href: studioCss },
      { rel: "stylesheet", href: kitCss },
      { rel: "stylesheet", href: vectorCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,500;1,6..96,400&family=Inter+Tight:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap",
      },
    ],
  }),
  component: VectorSite,
});
