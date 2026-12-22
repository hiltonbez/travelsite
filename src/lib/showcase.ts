// What each bigger package adds, shown on its own sample site: the slide that demonstrates it (an id on that design's
// home deck). The sample's badge (src/site-kit/demo-badge.tsx) lists these and names the feature when its slide is on
// screen; the Work page (src/landing/browse.tsx) links to them. Every package, Move to Tribe included, already has the
// AI concierge, enquiry forms into Tribe and live supplier pricing, so those are not listed.
import type { PackageId } from "@/pricing/data";

export type Feature = { label: string; what: string; slide: string };

export const SHOWCASE: Partial<Record<PackageId, { home: string; features: Feature[] }>> = {
  pro: { home: "/designs/living-map", features: [
    { label: "Group trips with seat limits", what: "Clients choose seats on set departures; when one is full, the next date.", slide: "seats" },
    { label: "WhatsApp and email updates", what: "Quote ready, seats held, deposit due, documents, sent to the client.", slide: "loop" },
    { label: "Lead reminders", what: "The consultant is nudged when a quote goes quiet.", slide: "loop" },
  ] },
  platform: { home: "/designs/atlas", features: [
    { label: "Your own dashboard and reports", what: "Enquiries, conversion, booked value and consultants.", slide: "dashboard" },
    { label: "Workflow automation", what: "Lead to quote to booking, set up once.", slide: "flow" },
    { label: "Three live supplier feeds", what: "Live packages and rates from three suppliers.", slide: "feeds" },
    { label: "Group trips with seat limits", what: "Set departures that stop selling when full.", slide: "groups" },
  ] },
  enterprise: { home: "/designs/enterprise", features: [
    { label: "Online deposits", what: "The client accepts the quote and pays by card, EFT or QR.", slide: "pay" },
    { label: "Client login", what: "Quotes, payments, messages and documents in one account.", slide: "account" },
    { label: "CRM sync and automation", what: "Every enquiry flows into TribeTravel and HubSpot, Zoho or Salesforce.", slide: "automation" },
    { label: "An installable app", what: "The site on the client's phone, with trip alerts.", slide: "app" },
    { label: "The agency's dashboard", what: "What the office sees behind the site.", slide: "agency" },
    { label: "Blog and travel news", what: "A journal, written in TribeTravel and sent as a newsletter.", slide: "journal" },
  ] },
};
