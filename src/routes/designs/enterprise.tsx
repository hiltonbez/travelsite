import { Outlet, createFileRoute } from "@tanstack/react-router";
import { ENTERPRISE_FONTS } from "@/designs/enterprise";
import { designHead } from "@/designs/shared";

// The Enterprise design is a whole site: this route holds what its pages share (fonts, the installable app) and each
// page is a child route (enterprise.*.tsx). Each page is a full-screen deck with AiFundi's small DemoBadge instead of
// AiFundi's header (see designs/enterprise/layout.tsx).
export const Route = createFileRoute("/designs/enterprise")({
  head: () => {
    const h = designHead(
      "Enterprise",
      "The full TribeTravel website: live supplier packages with online booking, an AI concierge, automation, an agency dashboard and an installable app.",
      ENTERPRISE_FONTS,
    );
    // The installable app (public/designs/enterprise.webmanifest)
    return {
      meta: [...h.meta, { name: "theme-color", content: "#0C1016" }],
      links: [
        ...h.links,
        { rel: "manifest", href: "/designs/enterprise.webmanifest" },
        { rel: "apple-touch-icon", href: "/designs/app-icon-192.png" },
      ],
    };
  },
  component: () => <Outlet />,
});
