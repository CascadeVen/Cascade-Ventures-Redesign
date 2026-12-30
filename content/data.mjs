// Editable content. Edit here, then run: node scripts/build-pages.mjs
// PRICING DATA. Fill in the null fields below as details are finalized; the page updates automatically.
//   price:     one-time setup/project price as text, e.g. "$X"        (null shows "Price to be confirmed")
//   pages:     pages or deliverables, e.g. "Up to N pages"             (null shows "Confirmed in your quote")
//   timeframe: delivery time, e.g. "N weeks from approval"            (null shows "Confirmed in your quote")
//   recommended: true highlights one package.
// PRICING (CAD). Edit here, then run: node scripts/build-pages.mjs
// Main offer for HVAC companies: a setup fee plus a monthly service. Ad spend is paid by the client directly to Google.
export const MAIN = {
  name: "HVAC Lead System",
  tagline: "More booked furnace and AC jobs from Google, for heating and cooling companies.",
  setup: "$1,500",
  monthly: "$1,497",
  founding: { monthly: "$997", setup: "$0", spots: 5, target: "$10,000", headline: "You don’t pay a cent until we’ve booked you $10,000 in HVAC work.", terms: "No setup fee. The $997 a month founding rate starts only once our leads have brought you $10,000 in booked work, then stays the same for 12 months. Conditions apply." },
  launch: "About 3 to 4 weeks",
  setupIncludes: [
    "Google Local Services Ads profile set up for heating and cooling services, and submitted for Google’s checks",
    "Google Business Profile clean-up: HVAC categories, services, service area, photos and hours",
    "A simple, high-converting landing website for your company, included: built to turn Google searches into calls, with click-to-call, a quote form, your reviews and service area",
    "Local SEO foundation: page titles, local wording for your service area, structured data and key directory listings",
    "Review requesting set up: your direct review link, a message for your techs to send, and a tap-or-scan card design",
    "Call and lead tracking from your ads and Google profile, so you can see where jobs come from (any call-tracking tool is billed to you directly)" ],
  monthlyIncludes: [
    "Local Services Ads managed: budget, service areas, lead quality, and disputing leads that are not your services",
    "New-review alerts with a suggested reply, so you can respond personally (automatic replies to positive reviews available as an option)",
    "Review requests sent to the customers you share with us after each job",
    "Google Business Profile posts, timed for furnace and AC season",
    "Landing website hosting, updates and small content changes as needed",
    "A monthly report: calls, leads, booked jobs where you share them, reviews and what we change next" ],
};
// Standalone offers, sold on their own or added to the HVAC Lead System.
export const OFFERS = [
  { id: "intake", name: "Online booking and intake", href: "/services/automation", setup: "$750", monthly: "$199", tagline: "Let homeowners book a service call online, any time, with the job details you need up front.",
    includes: ["A booking page on your website where customers pick a time from your real availability, 24/7", "Intake questions for each service: furnace or AC, the problem, the address, and the model and age of the unit", "Automatic email and text confirmations and reminders, to cut no-shows", "Links for customers to reschedule or cancel without calling", "Optional deposit or card on file at booking, through Stripe, Square or PayPal", "Bookings synced to your calendar, plus monthly upkeep of services, hours and questions"],
    note: "The booking tool’s own subscription, including text reminders on the plans that offer them, is billed to you directly by the provider." },
  { id: "website", name: "HVAC website", href: "/services/web-design", setup: "$997", monthly: null, tagline: "A professional website for your heating and cooling company, without the monthly service.",
    includes: ["Up to 5 mobile-first pages, such as Home, Furnaces, Air conditioning, About and Contact", "Quote request form and click-to-call on every page", "On-page SEO for your service area", "Analytics and Google Search Console set up", "2 rounds of revisions, launch in about 3 to 4 weeks"],
    note: "Optional hosting and care: $99 a month for hosting, updates and small content changes." },
];
export const ADDONS = [
  { name: "Additional landing page (e.g. a second service or area)", price: "$299" },
  { name: "Additional website page", price: "$150 each" },
  { name: "Printed review cards", price: "Quoted" },
  { name: "Logo and branding", price: "Quoted" },
];
// [[OWNER: confirm towns. This list was proposed, not confirmed. It appears on /about, /service-areas and in structured data.]]
export const SERVICE_AREA = ["Winnipeg", "West St. Paul", "East St. Paul", "Headingley", "Oak Bluff", "Ile des Chênes", "Lorette", "Stonewall", "Selkirk"];
export const MONTHLY = {
  billing: "Setup fees are billed before work begins. Monthly services are billed monthly, in advance, starting at launch. Founding guarantee clients pay no setup fee, and their monthly billing starts as set out in the guarantee terms.",
  cancellation: "Cancel any monthly service with 30 days’ written notice. There is no long-term contract, except a 3-month minimum for founding guarantee clients once billing starts. Your Google Business Profile and Local Services Ads account are set up in your name, so you keep them if you leave. Your landing page can be handed over to you, or kept online with hosting and care at $99 a month.",
};
export const CUSTOM = ["Online stores", "Businesses with several locations", "Custom integrations or advanced features", "Large content migrations"];
// example:true marks a concept layout. Real projects: { title, sector, summary, image:"/assets/x.webp", alt:"...", width, height }
// Case studies (case:true) render as full case-study sections; others render as compact cards.
export const PROJECTS = [
  { case: true, demo: true, title: "Northgate Heating & Cooling", tagline: "A high-converting HVAC landing page built to turn a no-heat search into a phone call or booked service visit.",
    concept: "A concept demonstration for a fictional Winnipeg heating and cooling company. Reviews, licence number, prices and other credentials are marked placeholders, and the booking form does not send anywhere.",
    url: "https://northgatehvacdemo.vercel.app",
    desktop: { src: "/assets/projects/northgate-desktop.webp", width: 1600, height: 716, alt: "Desktop view of the Northgate Heating & Cooling demo: headline Furnace out? Winnipeg heating repair, fast., orange Call now and white Book a service call buttons, three trust points and an illustration of a warm house in the snow" },
    mobile: null,
    flowTitle: "From Google search to booked visit", flowOrdered: true, flow: [
      { t: "Search", d: "A homeowner with no heat finds the page from Google." },
      { t: "Call or book", d: "Tap to call, or pick a service and a time online." },
      { t: "Job details", d: "Furnace or AC, the problem and the unit's age, before the visit." },
      { t: "Confirmed", d: "A time window is confirmed, with reminders in a real setup." } ],
    built: ["One-page, mobile-first landing site for a heating and cooling company", "Call now and Book online buttons in the header, hero and a sticky mobile bar", "Six service cards that each open booking with that service selected", "Three-step booking with intake questions and a choice of times", "Maintenance plan, service-area list and seven FAQs", "Gas safety notice wherever emergencies are mentioned"],
    features: ["No-heat emergency strip with a call button", "Upfront-pricing and how-a-visit-works steps", "Places marked for live Google reviews, licence and dealer badge", "Hidden from search engines so it never competes with real companies"] },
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
    desktop: { src: "/assets/projects/redwing-desktop.webp", alt: "Desktop view of the Redwing Sales demo recruiting site: large Redwing Sales headline with the line Rise early, stand tall, and finish strong, Start your application and See the numbers buttons, a red sun and crane illustration, and a sample results card labelled as test data", width: 1600, height: 773 },
    mobile: null,
    flowTitle: "The applicant journey", flowOrdered: true, flow: [
      { t: "Apply", d: "" }, { t: "Screening call", d: "" }, { t: "Interview", d: "" }, { t: "Training", d: "" }, { t: "Launch", d: "" } ],
    built: ["One-page site: Results, Team, The Edge, Process, Offices, Life and FAQ", "Office sections for Nanaimo, BC and Toronto, ON", "A five-step hiring process shown before the application", "A short application form with a confirmation message"],
    features: ["Application asks for name, email or phone, social handle, preferred office and season availability", "Required-field checks and a consent checkbox", "Hidden spam-trap field", "Apply now button in the header and on the hero"] },
  { demo: true, title: "Reviews and marketing showcase", summary: "Google review cards plus email and SMS marketing, Google rankings and SEO services.", image: "/assets/projects/reviews-showcase.webp", alt: "A tap-to-review sign on a wooden counter reading We would appreciate your Google review, with a five-star row, the Google logo and an NFC symbol", width: 1000, height: 1000, pos: "center 60%" },
];
// Add only real, permitted reviews: { quote, name, business }
// [[OWNER: add real client testimonial(s), with permission]] Shape: { quote: "...", name: "First name or full name", business: "Business name" }
export const REVIEWS = [];

// Founder introduction for the About page. Leave null to hide the section (nothing placeholder is shown).
// Fill in with real, approved details only: { name: "", role: "", photo: "/assets/founder.webp", photoAlt: "", bio: ["paragraph", "paragraph"] }
export const FOUNDER = null;

// Optional: set a confirmed reply-time promise, e.g. "We aim to reply within 2 business days." Leave null until confirmed.
export const RESPONSE_TIME = null;

// BUSINESS DETAILS (NAP) used in structured data and the footer.
// Phone and email were supplied by the owner. Address is not published.
// [[OWNER: confirm NAP details. Add a street address only if you want it public (a home-based, service-area business can leave it out).]]
export const BUSINESS = { name: "Cascade Ventures", phone: "204-384-8825", phoneIntl: "+1-204-384-8825", email: "cascadeventures.ca@gmail.com", address: null };

// CLIENT WORK (real case studies). Renders a "Client work" section above the concept demos on /projects once an entry exists.
// [[OWNER: add real client case studies, each approved by the client]]
// Shape: { client: "Business name", sector: "Barber", problem: "...", built: ["...", "..."], result: "...",
//          testimonial: { quote: "...", name: "...", role: "Owner" } or null, url: "https://..." or null,
//          image: { src: "/assets/projects/x.webp", alt: "...", width: 1200, height: 750 } or null }
export const CLIENT_WORK = [];

// TOWN PAGES. One entry = one page at /service-areas/<slug>. Each must have content specific to that town, not a swapped name.
// [[OWNER: confirm towns before adding more town pages]]
export const TOWNS = [
  { slug: "winnipeg", name: "Winnipeg",
    title: "HVAC Marketing in Winnipeg, MB | Cascade Ventures",
    desc: "Local Services Ads, Google profiles and reviews for Winnipeg heating and cooling companies competing with the big brands for furnace and AC calls.",
    h1: "Google marketing for Winnipeg heating and cooling companies.",
    lead: "Winnipeg is Manitoba’s capital and largest city, so when a furnace quits, a homeowner sees plenty of HVAC companies on Google. We help independent companies win those calls against the big brands.",
    landscape: [
      ["Winter makes it urgent", "When the heat goes out in a Winnipeg winter, people search and call fast, often from a phone, and often the first trusted name they see. Being at the top of Google in that moment matters more than anything else."],
      ["Big brands dominate the reviews", "The largest Winnipeg HVAC companies have thousands of Google reviews. A smaller company with great work and fewer reviews can still lose the call, unless it keeps reviews coming steadily."],
      ["People search by area of the city", "Homeowners often look for help close to where they live. A Google profile with an accurate service area across the city helps the right people find you."] ],
    work: [
      "Everything can be handled by video call, phone and email, so there is no need to travel or meet in person.",
      "You get a written quote and a scoped plan before any work begins.",
      "We start with a free visibility audit that shows how you appear for furnace and AC searches today." ],
    figure: "<figure class=\"ill\"><img src=\"/assets/gbp-profile.webp\" width=\"1200\" height=\"900\" alt=\"Illustration: a complete Google Business Profile for a fictional Winnipeg HVAC company, with reviews, hours, service area and a recent post\" loading=\"lazy\" decoding=\"async\"><figcaption>Illustration with a fictional company.</figcaption></figure>",
    meetNote: "<p>Setup is usually done together over a video call, where we walk through your accounts and details with you. No office visit needed.</p>",
    focus: [["/services/local-services-ads", "Local Services Ads", "The top of Google for furnace and AC searches, paid per lead."], ["/services/review-cards", "Review management", "Steady, honest reviews to close the gap with the big brands."], ["/services/automation", "Online booking and intake", "Let homeowners book a service call at 10 pm instead of calling a competitor in the morning."]],
    faqs: [
      ["Do you only work with HVAC companies?", "Yes. Focusing on heating and cooling means we know the searches, the seasons and the questions homeowners ask."],
      ["Can my Google profile show that I serve the whole city?", "Yes. If you go to customers rather than having them come to you, Google lets you set a service area and hide your street address. We set this up to match how you actually work."],
      ["How do I know whether my company is hard to find?", "Request a <a href=\"/visibility-audit\">free visibility audit</a>. A person reviews how you show up for furnace and AC searches in Winnipeg and sends a written summary with three priorities."] ] },
];
