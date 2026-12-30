// Builds every page from content/*.html partials into the project root.
// Usage: node scripts/build-pages.mjs   (then node scripts/update-csp.mjs)
import fs from "fs";
import { BUSINESS, CLIENT_WORK, TOWNS, MAIN, OFFERS, ADDONS, SERVICE_AREA, CUSTOM, PROJECTS, REVIEWS, FOUNDER, RESPONSE_TIME, MONTHLY } from "../content/data.mjs";
const BASE = "https://www.cascadeventures.ca", ORG = "Cascade Ventures";
const OGALT = "Cascade Ventures logo: a mountain, lake and waterfall mark, with the tagline Get Found. Get Chosen. Grow.";
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const ul = (a, c = "chk") => `<ul class="${c}">${a.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
const tbc = (t) => `<span class="tbc">${t}</span>`;
const money = (p, t = "Price to be confirmed") => (p.price ? `<b>${esc(p.price)}</b>${p.unit ? `<span> ${esc(p.unit)}</span>` : ""}` : `<b class="tbc">${t}</b>`);
const tier = (p, unit) => `<div class="ptier"><h3>${esc(p.name)}</h3><p class="price"><b>${esc(p.price)}</b>${unit ? `<span> ${unit}</span>` : ""}</p>${p.pages ? `<p class="pg">${esc(p.pages)}</p>` : ""}<ul class="chk">${p.includes.map((i) => `<li>${esc(i)}</li>`).join("")}</ul><p class="dl"><b>${p.time ? "Delivery:" : "Support:"}</b> ${esc(p.time || p.response)}</p><a class="btn ghost" href="/contact#package=${encodeURIComponent(p.name)}">Request a quote<span class="vh"> for ${esc(p.name)}</span></a></div>`;
const addonRows = () => `<ul class="prow">${ADDONS.map((a) => `<li><span>${esc(a.name)}</span><b>${esc(a.price)}</b></li>`).join("")}</ul>`;
const mcLine = (v, t = "Confirmed in your quote") => (v ? esc(v) : `<span class="tbc">${t}</span>`);
const mcItem = (s, addon) => `<article class="mci${addon ? " add" : ""}"><div class="mch"><h3>${esc(s.name)}</h3><span class="mcb">${addon ? "Add-on, priced separately" : "Included"}</span></div><h4>What you receive</h4>${Array.isArray(s.gets) ? ul(s.gets) : `<p>${esc(s.gets)}</p>`}<dl class="mcm"><div><dt>How often</dt><dd>${mcLine(s.frequency)}</dd></div><div><dt>Limits</dt><dd>${mcLine(s.limits)}</dd></div>${addon ? `<div><dt>Monthly price</dt><dd>${mcLine(s.price, "To be confirmed")}</dd></div>` : ""}</dl></article>`;
const mcBill = () => `<h3 class="csh">Billing</h3><p>${MONTHLY.billing ? esc(MONTHLY.billing) : "Billing details, such as when you are charged and how you pay, are confirmed in your written quote before you agree."}</p><h3 class="csh">Cancellation</h3><p>${MONTHLY.cancellation ? esc(MONTHLY.cancellation) : "Cancellation terms, including any notice period, are confirmed in writing before you agree. Monthly care is optional, so you are never required to take it with a project."}</p>`;
const founder = () => FOUNDER ? `<section><div class="wrap split fnd"><div>${FOUNDER.photo ? `<img class="fph" src="${esc(FOUNDER.photo)}" alt="${esc(FOUNDER.photoAlt || FOUNDER.name)}" width="640" height="800" loading="lazy">` : ""}</div><div><h2>Meet ${esc(FOUNDER.name)}.</h2>${FOUNDER.role ? `<p class="mute">${esc(FOUNDER.role)}</p>` : ""}${FOUNDER.bio.map((x) => `<p>${esc(x)}</p>`).join("")}</div></div></section>` : "";
const cs = (p) => {
  const img = (m, c) => `<img src="${esc(m.src)}" alt="${esc(m.alt)}" width="${m.width}" height="${m.height}" loading="lazy">`;
  const flow = p.flow.every((f) => f.d)
    ? `<ul class="csflow">${p.flow.map((f) => `<li><b>${esc(f.t)}</b><span>${esc(f.d)}</span></li>`).join("")}</ul>`
    : `<ol class="csflow seq">${p.flow.map((f) => `<li><b>${esc(f.t)}</b></li>`).join("")}</ol>`;
  return `<section class="cs${p.mobile ? " hasm" : ""}"><div class="wrap"><span class="badge">Concept demonstration · not a client project</span><h2>${esc(p.title)}</h2><p class="lead">${esc(p.tagline)}</p>
<div class="csvis"><div class="frame csd"><div class="bar"><i></i><i></i><i></i></div>${img(p.desktop)}</div>${p.mobile ? `<div class="csm"><div class="phone">${img(p.mobile)}</div></div>` : ""}</div>
<div class="csact">${p.url ? `<a class="btn" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">View the live demo<span class="vh"> of ${esc(p.title)} (opens in a new tab)</span> ↗</a>` : ""}<a class="btn ghost" href="/contact">Request a similar project</a></div>
<h3 class="csh">${esc(p.flowTitle)}</h3>${flow}
<div class="cscols"><div><h3 class="csh">Concept</h3><p>${esc(p.concept)}</p></div><div><h3 class="csh">What was built</h3>${ul(p.built)}</div><div><h3 class="csh">Features</h3>${ul(p.features)}</div></div></div></section>`;
};
const proj = (p) => `<article class="frame lift"><div class="bar"><i></i><i></i><i></i></div>${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.alt || "")}" width="${p.width || 600}" height="${p.height || 400}" loading="lazy" style="width:100%;height:auto;aspect-ratio:2/1;object-fit:cover;object-position:${p.pos || "center"};display:block">` : `<div class="body" aria-hidden="true" style="min-height:9rem"><b class="h"></b><b></b><b class="s"></b></div>`}<div class="cap">${p.example ? `<span class="badge">Example layout · not a client project</span>` : p.demo ? `<span class="badge">Concept demo · not a client project</span>` : ""}<h2 class="sm">${esc(p.title)}</h2><p>${esc(p.summary)}</p>${p.url ? `<p><a class="btn ghost" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">View demo<span class="vh"> of ${esc(p.title)} (opens in a new tab)</span></a></p>` : ""}</div></article>`;
const rev = (r) => `<figure class="rev lift"><blockquote>${esc(r.quote)}</blockquote><figcaption>${esc(r.name)}, ${esc(r.business)}</figcaption></figure>`;
const real = PROJECTS.some((p) => !p.example && !p.demo);
const hasDemo = PROJECTS.some((p) => p.demo);
const pjNote = real ? "" : hasDemo ? `<div class="note">These are concept demos we built to show what is possible. They are not commissioned client work. Real client projects will appear here once each client has approved how they are shown.</div>` : `<div class="note">Our portfolio is being developed. The layouts below are concept demonstrations of how projects will be presented. They are not commissioned client work. Real projects will appear here once the client has approved how they are shown.</div>`;

const rows = (a) => `<ul class="prow">${a.map(([n, p]) => `<li><span>${n}</span><b>${p}</b></li>`).join("")}</ul>`;
const li = (a) => a.map((i) => `<li>${esc(i)}</li>`).join("");
const mainCard = () => { const f = MAIN.founding; return `<div class="main-pkg"><div class="mp-head"><span class="badge">Founding guarantee: ${f.spots} spots</span><h3>${esc(MAIN.name)}</h3><p>${esc(MAIN.tagline)}</p><div class="mp-price"><p class="price"><b>$0</b><span> until ${esc(f.target)} in booked work</span></p><p class="price"><b>${esc(f.monthly)}</b><span> / month after</span></p></div><p class="was">Regular price ${esc(MAIN.monthly)} a month and ${esc(MAIN.setup)} setup.</p><p class="fine2">${esc(f.terms)} <a href="/guarantee">Read the guarantee terms</a>. Launch in ${esc(MAIN.launch.toLowerCase())} once we have your details. Ad spend is paid directly to Google.</p><a class="btn" href="/contact#package=${encodeURIComponent(MAIN.name)}">Claim a founding spot<span class="vh"> for the ${esc(MAIN.name)}</span></a></div><div class="mp-lists"><div><h4>Setup includes</h4><ul class="chk">${li(MAIN.setupIncludes)}</ul></div><div><h4>Every month</h4><ul class="chk">${li(MAIN.monthlyIncludes)}</ul></div></div></div>`; };
const offerCard = (o) => `<div class="offer" id="${o.id}"><img src="/assets/${o.id === "intake" ? "booking" : "hvac-website"}.webp" width="1200" height="900" alt="" loading="lazy" decoding="async"><h3>${esc(o.name)}</h3><p>${esc(o.tagline)}</p><p class="price"><b>${esc(o.setup)}</b><span> ${o.monthly ? "setup" : "one-time"}</span>${o.monthly ? ` <b>${esc(o.monthly)}</b><span> / month</span>` : ""}</p><ul class="chk">${li(o.includes)}</ul><p class="fine2">${esc(o.note)}</p><div class="btns"><a class="btn ghost" href="/contact#package=${encodeURIComponent(o.name)}">Request a quote<span class="vh"> for ${esc(o.name)}</span></a><a class="btn ghost" href="${o.href}">Learn more<span class="vh"> about ${esc(o.name)}</span></a></div></div>`;
const offers = () => `<div class="offers">${OFFERS.map(offerCard).join("")}</div>`;
const mainRows = () => rows([[`${esc(MAIN.name)}, founding guarantee`, `$0<small class="wrap"> until ${esc(MAIN.founding.target)} in booked work, then ${esc(MAIN.founding.monthly)} / month</small>`], [`${esc(MAIN.name)}, regular rate`, `${esc(MAIN.monthly)}<small> / month + ${esc(MAIN.setup)} setup</small>`]]);
const offerRows = (id) => { const o = OFFERS.find((x) => x.id === id); return rows([[esc(o.name), `${esc(o.setup)}<small>${o.monthly ? " setup + " + esc(o.monthly) + " / month" : " one-time"}</small>`]]); };
const testimonials = () => REVIEWS.length ? `<section class="alt" id="clients"><div class="wrap"><h2>What clients say.</h2><div class="revs">${REVIEWS.map(rev).join("")}</div></div></section>` : "";
const clientWork = () => CLIENT_WORK.length ? `<section id="client-work"><div class="wrap"><h2>Client work.</h2>${CLIENT_WORK.map((c) => `<article class="cw">${c.image ? `<img src="${esc(c.image.src)}" alt="${esc(c.image.alt)}" width="${c.image.width}" height="${c.image.height}" loading="lazy">` : ""}<div><h3>${esc(c.client)}</h3>${c.sector ? `<p class="mute">${esc(c.sector)}</p>` : ""}<h4>The problem</h4><p>${esc(c.problem)}</p><h4>What we built</h4>${ul(c.built)}<h4>The result</h4><p>${esc(c.result)}</p>${c.testimonial ? `<blockquote class="cwq">${esc(c.testimonial.quote)}<footer>${esc(c.testimonial.name)}${c.testimonial.role ? ", " + esc(c.testimonial.role) : ""}</footer></blockquote>` : ""}${c.url ? `<p><a href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">Visit the site<span class="vh"> for ${esc(c.client)} (opens in a new tab)</span> ↗</a></p>` : ""}</div></article>`).join("")}</div></section>` : "";
const faqs = (a) => `<div class="faqs">${a.map(([q, x]) => `<details class="faq"><summary>${q}</summary><p>${x}</p></details>`).join("")}</div>`;
const townBody = (t) => `<section><div class="wrap"><span class="eyebrow">Service area</span><h1>${esc(t.h1)}</h1><p class="lead">${esc(t.lead)}</p><div class="btns"><a class="btn" href="/contact">Request a quote</a><a class="btn ghost" href="/visibility-audit">Get a free visibility audit</a></div></div></section>
<section><div class="wrap"><h2>What it is like to win customers online in ${esc(t.name)}.</h2><ul class="diff three">${t.landscape.map(([h, p]) => `<li><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join("")}</ul></div></section>
<section class="alt"><div class="wrap split"><div><h2>How we work with ${esc(t.name)} HVAC companies.</h2>${t.figure || ""}</div><div><ul class="chk">${t.work.map((w) => `<li>${esc(w)}</li>`).join("")}</ul>${t.meetNote || ""}</div></div></section>
<section><div class="wrap"><h2>Where ${esc(t.name)} businesses usually start.</h2><div class="svhub">${t.focus.map(([h, n, p]) => `<a class="svcard" href="${h}"><h3>${esc(n)}</h3><p>${esc(p)}</p><span class="go">${esc(n)} →</span></a>`).join("")}</div><p><a href="/pricing">See starting prices</a></p></div></section>
<section class="alt"><div class="wrap"><h2>Questions from ${esc(t.name)} businesses.</h2>${faqs(t.faqs)}</div></section>
<!--TESTIMONIALS-->
<section class="band"><div class="wrap"><h2>Tell us about your ${esc(t.name)} business.</h2><p>Answer two quick questions and leave your email. A person reads every request.</p><div class="btns"><a class="btn" href="/contact">Request a quote</a><a class="btn ghost" href="/service-areas">All service areas</a></div></div></section>`;

const P = (path, partial, title, desc, o = {}) => ({ path, partial, title, desc, ...o });
const PAGES = [
  P("/", "home", "HVAC Marketing Agency: More Booked Jobs | Cascade", "HVAC marketing for heating and cooling companies: Google Local Services Ads, Google Business Profile, HVAC SEO and reviews. Based in Winnipeg, working anywhere.", { home: true }),
  P("/services", "services", "HVAC Lead Generation Services | Cascade Ventures", "Local Services Ads, Google Business Profile, HVAC SEO and review management for heating and cooling companies, plus online booking and HVAC websites.", { crumbs: [["Services"]] }),
  P("/services/web-design", "services/web-design", "HVAC Website Design | Cascade Ventures", "Mobile-first websites for heating and cooling companies: up to 5 pages, click-to-call and a quote form, for $997 CAD one-time. No monthly fee required.", { crumbs: [["Services", "/services"], ["HVAC websites"]], service: ["HVAC website design", "Mobile-first website design for heating and cooling companies, with click-to-call, quote forms and on-page SEO."] }),
  P("/services/automation", "services/automation", "Online Booking for HVAC Companies | Cascade Ventures", "Online booking for HVAC companies: 24/7 booking, intake questions, email and text reminders, rescheduling links and optional deposits at booking.", { crumbs: [["Services", "/services"], ["Online booking"]], service: ["Online booking and intake for HVAC companies", "Online booking with intake questions, email and text reminders, rescheduling links and optional deposits for heating and cooling companies."] }),
  P("/services/local-services-ads", "services/local-services-ads", "Local Services Ads Management for HVAC | Cascade", "Google Local Services Ads setup and monthly management for heating and cooling companies. Pay per lead, with ad spend paid directly to Google.", { crumbs: [["Services", "/services"], ["Local Services Ads"]], service: ["Google Local Services Ads management", "Setup and monthly management of Google Local Services Ads for heating and cooling companies."] }),
  P("/services/local-seo", "services/local-seo", "HVAC SEO Services: Local SEO & Google Profile | Cascade", "HVAC SEO for heating and cooling companies: Google Business Profile, HVAC categories, service areas, listings and regular posts. No ranking guarantees.", { crumbs: [["Services", "/services"], ["Local SEO"]], service: ["Local SEO for HVAC companies", "Local SEO, Google Business Profile setup and ongoing visibility work for heating and cooling companies."] }),
  P("/services/review-cards", "services/review-cards", "Google Review Management for HVAC | Cascade Ventures", "Google review requests, reply help or optional automatic replies, and tap-or-scan review cards for HVAC companies, following Google's policies.", { crumbs: [["Services", "/services"], ["Review management"]], service: ["Google review management for HVAC companies", "Review requesting, help replying to Google reviews and tap-or-scan review cards for heating and cooling companies."] }),
  P("/service-areas", "service-areas", "Where We Work: HVAC Companies Anywhere | Cascade", "Cascade Ventures is based in Winnipeg and works with heating and cooling companies anywhere, by video call, phone and email. See how we work and where.", { crumbs: [["Service areas"]] }),
  ...TOWNS.map((t) => P("/service-areas/" + t.slug, null, t.title, t.desc, { crumbs: [["Service areas", "/service-areas"], [t.name]], body: townBody(t), town: t.name })),
  P("/pricing", "pricing", "HVAC Lead System Pricing | Cascade Ventures", "HVAC Lead System pricing: pay nothing until we book you $10,000 in work, then $997 a month. Local Services Ads, Google profile, SEO, a landing page and reviews.", { crumbs: [["Pricing"]] }),
  P("/visibility-audit", "visibility-audit", "Free HVAC Marketing Audit | Cascade Ventures", "Free marketing audit for HVAC companies: your website, Google profile, reviews and Local Services Ads readiness, with three written priorities.", { crumbs: [["Free Visibility Audit"]] }),
  P("/projects", "projects", "HVAC Website & Landing Page Demos | Cascade Ventures", "Concept demos by Cascade Ventures: a high-converting landing page for a fictional HVAC company, a barber booking site and a recruiting site.", { crumbs: [["Projects"]] }),
  P("/why-cascade", "why-cascade", "Why Work With Cascade Ventures? | HVAC Marketing", "A small, hands-on HVAC marketing company: published prices, written quotes, honest reporting on calls and leads, and no ranking guarantees.", { crumbs: [["Why Cascade Ventures"]] }),
  P("/about", "about", "About Cascade Ventures | HVAC Marketing Agency", "A small, hands-on HVAC marketing company based in Winnipeg, helping heating and cooling companies anywhere get more booked jobs from Google.", { crumbs: [["About"]] }),
  P("/guarantee", "guarantee", "Pay Nothing Until $10,000 in HVAC Jobs | Cascade", "Our founding guarantee for HVAC companies: no setup fee and no monthly fee until our leads book you $10,000 in work. Plain-language terms and conditions.", { crumbs: [["Pricing", "/pricing"], ["Founding guarantee"]] }),
  P("/contact", "contact", "Contact & Quote Request | Cascade Ventures", "Request a quote from Cascade Ventures in two quick steps. Tell us what you need and we will follow up. Working with HVAC companies wherever they are.", { crumbs: [["Contact"]] }),
  P("/privacy", "privacy", "Privacy Policy (Draft) | Cascade Ventures", "Draft privacy policy for Cascade Ventures, explaining what information this website collects and how it is used.", { crumbs: [["Privacy Policy"]], noindex: true }),
  P("/terms", "terms", "Website Terms and Conditions (Draft) | Cascade Ventures", "Draft website terms and conditions for Cascade Ventures, including the notice that search results are not guaranteed.", { crumbs: [["Terms and Conditions"]], noindex: true }),
  P("/refunds", "refunds", "Refund and Cancellation Policy (Draft) | Cascade Ventures", "Draft refund and cancellation policy template for Cascade Ventures. Terms are yet to be confirmed.", { crumbs: [["Refund and Cancellation Policy"]], noindex: true }),
];
const NAV = [["/services", "Services"], ["/pricing", "Pricing"], ["/guarantee", "$10K guarantee"], ["/projects", "Projects"], ["/about", "About"], ["/visibility-audit", "Free Audit"]];
const FOOT = [["/services", "Services"], ["/service-areas", "Service areas"], ["/service-areas/winnipeg", "Winnipeg"], ["/pricing", "Pricing"], ["/services/local-services-ads", "Local Services Ads"], ["/visibility-audit", "Free Audit"], ["/projects", "Projects"], ["/why-cascade", "Why Cascade"], ["/about", "About"], ["/contact", "Contact"]];
const url = (p) => BASE + (p === "/" ? "/" : p);

function jsonld(pg) {
  const g = [];
  g.push({ "@type": "ProfessionalService", "@id": BASE + "/#business", name: BUSINESS.name, url: BASE + "/", logo: BASE + "/assets/logo-512.png", image: BASE + "/assets/og-image.png", email: BUSINESS.email, telephone: BUSINESS.phoneIntl, ...(BUSINESS.address ? { address: BUSINESS.address } : {}), areaServed: [...SERVICE_AREA.map((c) => ({ "@type": "City", name: c + ", MB" })), { "@type": "Country", name: "Canada" }, { "@type": "Country", name: "United States" }], priceRange: "$$", description: "Google Local Services Ads, Google Business Profile, HVAC SEO, review management and websites for heating and cooling companies. Based in Winnipeg, working anywhere." });
  if (pg.home) {
    g.push({ "@type": "WebSite", "@id": BASE + "/#website", name: ORG, url: BASE + "/", publisher: { "@id": BASE + "/#business" } });
  }
  if (pg.crumbs) {
    const items = [["Home", "/"], ...pg.crumbs.map((c) => [c[0], c[1] || pg.path])];
    g.push({ "@type": "BreadcrumbList", itemListElement: items.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c[0], item: url(c[1]) })) });
  }
  if (pg.service) g.push({ "@type": "Service", name: pg.service[0], serviceType: pg.service[0], description: pg.service[1], url: url(pg.path), provider: { "@id": BASE + "/#business" }, areaServed: [{ "@type": "Country", name: "Canada" }, { "@type": "Country", name: "United States" }] });
  return g.length ? `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": g })}</script>\n` : "";
}
function crumbs(pg) {
  if (!pg.crumbs) return "";
  const items = [["Home", "/"], ...pg.crumbs];
  return `<div class="wrap crumbs-wrap"><nav class="crumbs" aria-label="Breadcrumb"><ol>${items.map((c, i) => (i === items.length - 1 ? `<li aria-current="page">${esc(c[0])}</li>` : `<li><a href="${c[1]}">${esc(c[0])}</a></li>`)).join("")}</ol></nav></div>\n`;
}
function heroMedia() {
  const has = (f) => fs.existsSync("assets/" + f);
  const vid = has("hero.mp4") || has("hero.webm");
  const img = ["hero.webp", "hero.jpg"].find(has);
  if (!vid && !img) return "";
  const alt = process.env.HERO_ALT || "";
  if (vid) {
    const poster = img ? ` poster="/assets/${img}"` : "";
    const src = (has("hero.webm") ? '<source src="/assets/hero.webm" type="video/webm">' : "") + (has("hero.mp4") ? '<source src="/assets/hero.mp4" type="video/mp4">' : "");
    return `<figure class="hero-media"><video autoplay muted loop playsinline preload="metadata"${poster} aria-hidden="true">${src}</video></figure>`;
  }
  return `<figure class="hero-media"><img src="/assets/${img}" alt="${alt}" width="900" height="1100" fetchpriority="high"></figure>`;
}
const HM = heroMedia();
function page(pg, body) {
  const u = url(pg.path), t = esc(pg.title), d = esc(pg.desc);
  const nav = NAV.map(([h, l]) => `<li><a href="${h}"${h === pg.path ? ' aria-current="page"' : h !== "/" && pg.path.startsWith(h + "/") ? ' aria-current="true"' : ""}>${l}</a></li>`).join("");
  const foot = FOOT.map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join("");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${t}</title>
<meta name="description" content="${d}">
<meta name="robots" content="${pg.noindex ? "noindex, follow" : "index, follow"}">
<link rel="canonical" href="${u}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${ORG}">
<meta property="og:locale" content="en_CA">
<meta property="og:title" content="${t}">
<meta property="og:description" content="${d}">
<meta property="og:url" content="${u}">
<meta property="og:image" content="${BASE}/assets/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(OGALT)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${t}">
<meta name="twitter:description" content="${d}">
<meta name="twitter:image" content="${BASE}/assets/og-image.png">
<meta name="twitter:image:alt" content="${esc(OGALT)}">
<meta name="theme-color" content="#0B1B3F">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600&amp;family=Bricolage+Grotesque:opsz,wght@12..96,300;12..96,500;12..96,600;12..96,700&amp;family=Inter:wght@400;500;600&amp;display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/site.css">
${jsonld(pg)}</head>
<body${pg.path === "/" ? ' class="home"' : ""}>
<a class="skip" href="#main">Skip to content</a>
<div class="consent" id="consent" role="region" aria-label="Analytics choice" hidden><p>We would like to use analytics to understand how the site is used. Nothing loads unless you accept.</p><button class="btn" id="c-yes" type="button">Accept analytics</button><button class="btn ghost" id="c-no" type="button">Decline</button></div>
<header class="top"><div class="wrap">
<a class="logo" href="/" aria-label="Cascade Ventures home"><i aria-hidden="true"></i><b style="font-weight:inherit">Cascade <span>Ventures</span></b></a>
<button class="menu" aria-expanded="false" aria-controls="nl">Menu</button>
<nav aria-label="Main"><ul id="nl">
${nav}<li><a class="btn" href="/contact">Get a quote</a></li>
</ul></nav></div></header>
<main id="main" tabindex="-1">
${crumbs(pg)}${body}
</main>
<footer><div class="wrap"><div><a class="logo" href="/" aria-label="Cascade Ventures home"><i aria-hidden="true"></i><b style="font-weight:inherit">Cascade <span>Ventures</span></b></a><p class="tag">Get Found. Get Chosen. Grow.</p><p class="nap">${esc(BUSINESS.name)}<br><a href="tel:${BUSINESS.phoneIntl.replace(/-/g, "")}">${esc(BUSINESS.phone)}</a><br><a href="mailto:${esc(BUSINESS.email)}">${esc(BUSINESS.email)}</a><br>Based in Winnipeg<br>Working with HVAC companies anywhere</p></div>
<ul class="cols">${foot}</ul>
<p class="legal">© <span id="yr">2026</span> Cascade Ventures. <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a> · <a href="/refunds">Refunds</a> (drafts pending legal review)</p></div></footer>
${["/contact", "/visibility-audit"].includes(pg.path) ? "" : '<div class="mbar" id="mbar" aria-label="Quick contact"><a class="btn" href="/contact">Request a quote</a><a class="btn ghost" href="tel:+12043848825">Call 204-384-8825</a></div>'}
<script src="/assets/site.js" defer></script>
</body>
</html>
`;
}
const ICONS = {
  browser: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
  pin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  refresh: '<path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v4h-4"/>',
  trend: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  shield: '<path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  doc: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/>',
  bolt: '<path d="M13 3 5 13h6l-1 8 8-10h-6z"/>',
  server: '<rect x="4" y="4" width="16" height="6" rx="1.5"/><rect x="4" y="14" width="16" height="6" rx="1.5"/><path d="M8 7h.01M8 17h.01"/>',
  code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  store: '<path d="M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0A2.7 2.7 0 0 0 20 9M10 20v-5h4v5"/>',
};
const icon = (k) => `<span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICONS[k]}</svg></span>`;
const min = (h) => h.replace(/<!--[\s\S]*?-->/g, "").replace(/\n\s*/g, "");
let n = 0;
for (const pg of PAGES) {
  let b = pg.body || fs.readFileSync(`content/${pg.partial}.html`, "utf8");
  b = b.replace("<!--HERO-->", HM);
  if (!b.includes('class="hero"')) {
    const m = b.match(/^<section(?![^>]*class=)([^>]*)>([\s\S]*?)<\/section>/);
    const V = { "/services": "px1", "/pricing": "px4", "/monthly-care": "px5", "/projects": "px5 flip", "/why-cascade": "px1 flip", "/about": "px3", "/contact": "px2", "/visibility-audit": "px4", "/privacy": "px1", "/terms": "px3", "/refunds": "px2" };
    const v = V[pg.path] || "px1";
    if (m && !m[2].includes("<form")) b = b.replace("<section", `<section class="pagehead ${v}"`);
    else if (pg.path !== "/") b = `<div class="strip ${v}" aria-hidden="true"></div>\n` + b;
  }
  if (HM) b = b.replace('class="wrap grid"', 'class="wrap grid hasmedia"');
  b = b.replace(/\{\{icon:(\w+)\}\}/g, (m, k) => icon(k));
  b = b.replace("<!--MAIN-->", mainCard()).replace("<!--OFFERS-->", offers()).replace("<!--INTAKEROW-->", offerRows("intake")).replace("<!--SITEROW-->", offerRows("website")).replace("<!--ADDONS-->", addonRows()).replace("<!--AREA-->", SERVICE_AREA.join(", ")).replace("<!--MAINROWS-->", mainRows()).replace("<!--TESTIMONIALS-->", testimonials()).replace("<!--CLIENTWORK-->", clientWork()).replace("<!--TOWNLINKS-->", TOWNS.map((t) => `<li><a href="/service-areas/${t.slug}">${esc(t.name)}</a></li>`).join("")).replace("<!--MCBILL-->", mcBill()).replace("<!--PNOTE-->", "").replace("<!--CUSTOM-->", CUSTOM.map((i) => `<li>${esc(i)}</li>`).join("")).replace("<!--FOUNDER-->", founder()).replace("<!--RESPONSE-->", RESPONSE_TIME ? `<li>${esc(RESPONSE_TIME)}</li>` : "").replace("<!--CASES-->", PROJECTS.filter((p) => p.case).map(cs).join("")).replace("<!--PROJECTS-->", PROJECTS.filter((p) => !p.case).map(proj).join("")).replace("<!--PJNOTE-->", pjNote).replace("<!--REVIEWSEC-->", REVIEWS.length ? `<section id="clients"><div class="wrap"><h2>What clients say.</h2>${REVIEWS.map(rev).join("")}</div></section>` : "");
  b = b.replace(/<!--\/?EMPTY-->/g, "");
  const out = pg.path === "/" ? "index.html" : pg.path.slice(1) + ".html"; if (out.includes("/")) fs.mkdirSync(out.slice(0, out.lastIndexOf("/")), { recursive: true }); fs.writeFileSync(out, min(page(pg, b))); n++;
}
fs.writeFileSync("404.html", min(page({ path: "/404", noindex: true, title: "Page Not Found | Cascade Ventures", desc: "The page you were looking for could not be found." }, `<section><div class="wrap"><span class="eyebrow">404</span><h1>We couldn’t find that page.</h1><p>The link may be out of date. Try one of these instead.</p><div class="btns"><a class="btn" href="/">Go to the homepage</a><a class="btn ghost" href="/contact">Contact us</a></div></div></section>`)));
const day = new Date().toISOString().slice(0, 10);
fs.writeFileSync("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${PAGES.filter((p) => !p.noindex).map((p) => `  <url><loc>${url(p.path)}</loc><lastmod>${day}</lastmod></url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync("robots.txt", `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${BASE}/sitemap.xml\n`);
console.log(`Built ${n} pages + 404.html, sitemap.xml (${PAGES.filter((p) => !p.noindex).length} URLs), robots.txt`);

// List open [[OWNER: ...]] placeholders. They live only in source files and are stripped from the built pages.
const open = [];
const scan = (dir) => { for (const f of fs.readdirSync(dir, { withFileTypes: true })) { const p = dir + "/" + f.name; if (f.isDirectory()) scan(p); else if (/\.(html|mjs)$/.test(f.name)) fs.readFileSync(p, "utf8").split("\n").forEach((l, i) => { for (const m of l.matchAll(/\[\[OWNER:[^\]]*\]\]/g)) open.push(`${p}:${i + 1}  ${m[0]}`); }); } };
scan("content");
if (open.length) console.log(`\nOpen owner placeholders (${open.length}):\n` + open.join("\n"));
const leaked = fs.readdirSync(".", { recursive: true }).filter((f) => String(f).endsWith(".html") && !String(f).startsWith("content") && fs.readFileSync(String(f), "utf8").includes("[[OWNER"));
if (leaked.length) { console.error("ERROR: placeholder text reached built pages: " + leaked.join(", ")); process.exit(1); }
