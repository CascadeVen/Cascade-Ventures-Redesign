// Editable content. Edit here, then run: node scripts/build-pages.mjs
// PRICING DATA. Fill in the null fields below as details are finalized; the page updates automatically.
//   price:     one-time setup/project price as text, e.g. "$X"        (null shows "Price to be confirmed")
//   pages:     pages or deliverables, e.g. "Up to N pages"             (null shows "Confirmed in your quote")
//   timeframe: delivery time, e.g. "N weeks from approval"            (null shows "Confirmed in your quote")
//   recommended: true highlights one package.
// PRICING (CAD). Edit here, then run: node scripts/build-pages.mjs
// Websites are sized by page count; a trailing "+" means the final price depends on the project.
// Delivery times start once the client has supplied content and approvals.
export const PACKAGES = [
  { name: "Quick Start", price: "$499", pages: "1 page", time: "About 5 business days", includes: [
    "One mobile-first page with your services, contact details and a clear call to action",
    "Contact form that emails you each enquiry",
    "Basic on-page SEO: page title, description and headings",
    "Analytics and Google Search Console set up",
    "Live on your own domain, with help connecting it",
    "1 round of revisions"] },
  { name: "Starter", price: "$899", pages: "Up to 3 pages", time: "1 to 2 weeks", includes: [
    "Up to 3 mobile-first pages, such as Home, Services and Contact",
    "Contact form that emails you each enquiry",
    "On-page SEO on every page, with local wording for your area",
    "Analytics and Google Search Console set up",
    "Live on your own domain, with help connecting it",
    "2 rounds of revisions"] },
  { name: "Professional", price: "$1,499", pages: "Up to 5 pages", time: "2 to 3 weeks", includes: [
    "Up to 5 mobile-first pages",
    "One advanced form, such as a quote request with job details",
    "On-page SEO on every page, with local wording for your area",
    "Google-friendly page structure and local business details",
    "Analytics and Google Search Console set up",
    "2 rounds of revisions"] },
  { name: "Growth", price: "$2,299+", pages: "Up to 8 pages", time: "3 to 4 weeks", includes: [
    "Up to 8 mobile-first pages",
    "Online booking integration and one advanced form",
    "Google Business Profile setup",
    "Local SEO foundation",
    "Analytics and Google Search Console set up",
    "3 rounds of revisions"] },
];
// Monthly plans. Each plan builds on the one before it. A "small edit" is a change of about 30 minutes or less to an existing page. Unused edits do not roll over.
export const CARE_PLANS = [
  { name: "Essentials", price: "$39", response: "Replies within 3 business days", includes: [
    "Website hosting and security certificate",
    "Software and security updates",
    "Uptime monitoring",
    "Email support"] },
  { name: "Website Care", price: "$79", response: "Replies within 2 business days", includes: [
    "Everything in Essentials",
    "Up to 2 small content edits a month",
    "Monthly check that your forms and booking links work"] },
  { name: "Care Plus", price: "$129", response: "Replies within 1 business day", includes: [
    "Everything in Website Care",
    "Up to 5 small content edits a month",
    "Monthly summary of visitors and enquiries",
    "Quarterly performance check"] },
  { name: "Local Growth", price: "$349", response: "Replies within 1 business day", includes: [
    "Everything in Care Plus",
    "Google Business Profile upkeep, with 2 posts a month",
    "Review-request set up and upkeep",
    "Directory listing consistency checks",
    "Monthly visibility report with 3 recommended next steps"] },
];
export const ADDONS = [
  { name: "Google Business Profile setup", price: "$199" },
  { name: "Local SEO foundation", price: "$299" },
  { name: "Additional website page", price: "$125" },
  { name: "Booking integration", price: "$150" },
  { name: "Advanced form", price: "$100" },
  { name: "Landing page", price: "$199" },
];
export const CARE = { name: "Optional monthly care", summary: "Ongoing website maintenance and support.", price: null, unit: "per month" };
export const SERVICE_AREA = ["Winnipeg", "Steinbach", "Winkler", "Morden", "Altona", "Portage la Prairie", "Selkirk", "Niverville"];
export const MONTHLY = {
  billing: "Monthly care is billed monthly, in advance.",
  cancellation: "Cancel any time with 30 days’ written notice. There is no long-term contract, and monthly care is never required to buy a website.",
};
export const CUSTOM = ["Online stores", "Businesses with several locations", "Custom integrations or advanced features", "Large content migrations"];
// example:true marks a concept layout. Real projects: { title, sector, summary, image:"/assets/x.webp", alt:"...", width, height }
// Case studies (case:true) render as full case-study sections; others render as compact cards.
export const PROJECTS = [
  { case: true, demo: true, title: "The Corner Barber", tagline: "A complete booking system for a barber shop: website, online booking, Instagram replies and automated scheduling.",
    concept: "A concept demonstration of how a local barber could turn website visitors and Instagram messages into booked appointments.",
    url: "https://thecornerbarberdemo-ri3xcni3g-cascade-ventures.vercel.app",
    desktop: { src: "/assets/projects/barber-desktop.webp", alt: "Desktop view of The Corner Barber demo site: headline Barber services with a classic finish, a Book an appointment button and a barber pole and razors logo", width: 1600, height: 766 },
    mobile: { src: "/assets/projects/barber-mobile.webp", alt: "Phone view of the demo booking page opened from Instagram, listing haircut, beard trim and hair design services with prices and durations", width: 560, height: 1214 },
    flowTitle: "One connected system", flow: [
      { t: "Website", d: "Services, a starting price and a Book now button." },
      { t: "Appointment booking", d: "Customers choose a service and book online." },
      { t: "Instagram integration", d: "A DM bot replies to potential clients." },
      { t: "Booking automation", d: "People are routed into the schedule without back-and-forth messages." } ],
    built: ["Multi-page website: Home, About, Services, Gallery and Contact", "Online booking page listing services with prices and durations", "Instagram DM automation that answers potential clients and sends them to booking", "A booking workflow that takes someone from first click to a scheduled appointment"],
    features: ["Six services with a starting price shown", "Book now button in the site header", "Booking page opens straight from Instagram", "Text us button on the booking page"] },
  { case: true, demo: true, title: "Redwing Sales", tagline: "A recruiting site built around one goal: getting the right people to apply.",
    concept: "A concept demonstration of a seasonal sales-team recruiting site. Results, team profiles and figures on the demo are placeholders or labelled sample data.",
    url: "https://d2dsite.vercel.app",
    desktop: { src: "/assets/projects/redwing-desktop.webp", alt: "Desktop view of the Redwing Sales demo site: large Redwing Sales headline, a Start your application button, a crane illustration and a sample results card", width: 1600, height: 770 },
    mobile: null,
    flowTitle: "The applicant journey", flowOrdered: true, flow: [
      { t: "Apply", d: "" }, { t: "Screening call", d: "" }, { t: "Interview", d: "" }, { t: "Training", d: "" }, { t: "Launch", d: "" } ],
    built: ["One-page site: Results, Team, The Edge, Process, Offices, Life and FAQ", "Office sections for Nanaimo, BC and Toronto, ON", "A five-step hiring process shown before the application", "A short application form with a confirmation message"],
    features: ["Application asks for name, email or phone, social handle, preferred office and season availability", "Required-field checks and a consent checkbox", "Hidden spam-trap field", "Apply now button in the header and on the hero"] },
  { demo: true, title: "Reviews and marketing showcase", summary: "Google review cards plus email and SMS marketing, Google rankings and SEO services.", image: "/assets/projects/reviews-showcase.webp", alt: "A tap-to-review sign on a wooden counter reading We would appreciate your Google review, with a five-star row, the Google logo and an NFC symbol", width: 1000, height: 1000, pos: "center 60%" },
];
// Add only real, permitted reviews: { quote, name, business }
export const REVIEWS = [];

// Founder introduction for the About page. Leave null to hide the section (nothing placeholder is shown).
// Fill in with real, approved details only: { name: "", role: "", photo: "/assets/founder.webp", photoAlt: "", bio: ["paragraph", "paragraph"] }
export const FOUNDER = null;

// Optional: set a confirmed reply-time promise, e.g. "We aim to reply within 2 business days." Leave null until confirmed.
export const RESPONSE_TIME = null;
