import { createFileRoute } from "@tanstack/react-router";
import { AifundiHeader } from "@/landing/header";
import { designHead } from "@/designs/shared";
import { PricingPage } from "@/pricing/page";
import { PRICING_FONTS } from "@/pricing/theme";

// AiFundi Web Studio's Packages & pricing page: the feature matrix, the quote builder and the request form.
export const Route = createFileRoute("/packages")({
  head: () => {
    const h = designHead("Packages & pricing", "Website packages from AiFundi Web Studio: what each includes, once-off and monthly prices for businesses and TribeTravel agencies, and a quote builder.", PRICING_FONTS);
    return { ...h, meta: [{ title: "Packages and pricing — AiFundi Web Studio" }, ...h.meta.slice(1)] };
  },
  component: () => (
    <>
      <AifundiHeader current="/packages" sticky />
      <PricingPage />
    </>
  ),
});
