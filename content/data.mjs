// Editable content. Edit here, then run: node scripts/build-pages.mjs
export const PACKAGES = [
  { name: "Website Launch", summary: "Website design and development.", price: null, includes: ["Custom, mobile-first design and development", "Quote and contact form", "On-page SEO basics: titles, descriptions, structure", "Analytics and Search Console setup", "Performance optimization"], optional: ["Redesign of an existing website", "Hosting and maintenance (see monthly care)"] },
  { name: "Local Visibility", summary: "Local SEO and Google visibility.", price: null, includes: ["Local keyword research", "On-page and technical SEO review", "Google Business Profile setup assistance and optimization", "Business directory and citation management", "Performance monitoring"], optional: ["Location-specific landing pages", "Review response strategy"] },
  { name: "Complete Digital Presence", summary: "Website, local search and reputation managed together.", price: null, includes: ["Everything in Website Launch and Local Visibility", "Conversion optimization", "Ongoing optimization and monitoring", "Review management strategy"], optional: [] },
];
export const CARE = { name: "Monthly care (optional)", summary: "Ongoing website maintenance and services.", price: null, unit: "per month", wide: true, includes: ["Website hosting", "Maintenance and updates", "Analytics and Search Console monitoring"], optional: ["Ongoing local SEO and Google profile work"] };
export const CUSTOM = ["Online stores or booking systems", "Businesses with several locations", "Custom integrations or advanced features", "Large content migrations"];
// example:true marks a concept layout. Real projects: { title, sector, summary, image:"/assets/x.webp", alt:"...", width, height }
export const PROJECTS = [
  { demo: true, title: "Redwing Sales", summary: "A premium recruiting-site design with working email forms.", url: "https://d2dsite.vercel.app", image: "/assets/projects/redwing-sales.webp", alt: "Homepage of the Redwing Sales demo site with a bold headline and a crane illustration", width: 1200, height: 578 },
  { demo: true, title: "The Corner Barber", summary: "A barber demo site with automated booking and scheduling that turns clicks into customers, plus an Instagram DM bot that replies to potential clients and routes them into the booking workflow.", url: "https://thecornerbarberdemo-ri3xcni3g-cascade-ventures.vercel.app", image: "/assets/projects/corner-barber.webp", alt: "Homepage of The Corner Barber demo site with a barber pole and razors logo and a Book an appointment button", width: 1200, height: 575 },
  { demo: true, title: "Reviews and marketing showcase", summary: "Google review cards plus email and SMS marketing, Google rankings and SEO services.", image: "/assets/projects/reviews-showcase.webp", alt: "A tap-to-review sign on a wooden counter reading We would appreciate your Google review, with a five-star row, the Google logo and an NFC symbol", width: 1000, height: 1000, pos: "center 60%" },
];
// Add only real, permitted reviews: { quote, name, business }
export const REVIEWS = [];
