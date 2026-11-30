import React from "react";
import { createRoot } from "react-dom/client";
import {
ArrowRight,
BadgeCheck,
ChevronRight,
Layers3,
Mail,
Package,
Phone,
Sparkles,
} from "lucide-react";
import "./styles.css";

const caseStudies = [
{
title: "Front-End Developer",
type: "Front-End",
summary:
"A web and app portfolio interface shaped around clear layout, reusable components, responsive behavior, simple user flows alongside with the functions.",
impact: "Built with React",
color: "case-frontend",
target: "#front-end-developer",
cta: "View front-end developer",
},
{
title: "Graphic Design System",
type: "Graphic Design",
summary:
"A structured visual system across packaging, campaign assets, and production-ready artwork with consistent brand logic.",
impact: "Built for visual clarity",
color: "case-design",
target: "#packaging-system",
cta: "View graphic design system",
},
{
title: "3D System",
type: "3D",
summary:
"Presentation-ready product mockups and spatial visuals that help packaging concepts feel tangible before production.",
impact: "Visualized for approval",
color: "case-3d",
target: "#three-d-system",
cta: "View 3D system",
},
];

const tools = [
"Adobe Suite",
"Figma",
"Visual Studio Code",
"Blender 3D",
"React",
"Professional Camera (DSLR/Mirrorless)",
];

const certificate = {
title: "HTML, CSS, JavaScript, React",
provider: "Udemy / YouAccel Training, Blue Digital Media",
status: "Completed",
};

const experience = [
{
company: "Ticket To The Moon",
duration: "5 years",
role: "Visual & Graphic Design Manager",
note:
"A long-term creative chapter covering brand, media, packaging, visual and website management.",
},
{
company: "Bali Safari Indonesia",
duration: "2 years",
role: "Graphic Designer",
note:
"Built professional foundations in visual communication, campaign assets, and production-ready design.",
},
{
company: "BOLD Studio Team",
duration: "3 years",
role: "Front-End Web Developer",
note:
"Built front-end foundations through responsive layouts, interface systems, React components, and client-ready website experiences.",
},
];

const packagingGallery = [
{
title: "2nd Tree product",
type: "Packaging",
src: "/packaging/second-tree-dieline.webp",
},
{
title: "Hanging Chair product",
type: "Packaging Box",
src: "/packaging/hanging-chair-dieline.webp",
},
{
title: "Retractable keychain product",
type: "Accessory packaging",
src: "/packaging/keychain-dieline.webp",
},
{
title: "Corporate T-shirt",
type: "Banderole packaging",
src: "/packaging/tshirt-dieline.webp",
},
{
title: "Product catalog",
type: "Catalog",
src: "/magazine/DSC00648.webp",
layout: "photo",
},
{
title: "Custom layout with proper margin setup",
type: "Layout system",
src: "/magazine/DSC00660.webp",
layout: "photo",
},
/*
{
title: "Attachable sticker using recycled material",
type: "Sticker",
src: "/design/DSC00172.webp",
layout: "photo",
},
*/
{
title: "Design implementation across physical media",
type: "Woven label",
src: "/design/DSC00196.webp",
layout: "photo",
},
{
title: "Editorial design for restaurants and cafés",
type: "Menu Book",
src: "/design/Namcha_menu book (3D).webp",
layout: "photo",
},
{
title: "Professional layout made in Adobe InDesign",
type: "Margin, Column, Gutter, Leading, Kerning",
src: "/magazine/Ala Carte Menu.webp",
layout: "indesign-spread",
},
{
title: "Marketing activation",
type: "Die Cut",
src: "/design/Dice Box.webp",
},
{
title: "Corporate vehicle rebranding",
type: "Cutting Sticker",
src: "/design/Mitsubishi Colt L300 ( brand mockup ).webp",
},
{
title: "Promotional media for events and campaigns",
type: "Banner",
src: "/design/Hyena (3D material)-01.webp",
},
{
title: "A popular marketing and promotional material",
type: "Flyer",
src: "/design/Resto_fyler (3D).webp",
layout: "photo",
},
{
title: "An effective marketing and sales tool",
type: "Poster",
src: "/design/KJJ (3D).webp",
layout: "photo",
},
{
title: "Photography assets for multiple media applications",
type: "Photoshoot",
src: "/design/WhatsApp Image 2024-05-01 at 10.47.17.webp",
layout: "photo",
},
{
title: "Photography assets for multiple media applications",
type: "Photoshoot",
src: "/design/WhatsApp Image 2024-05-01 at 10.47.15.webp",
layout: "photo",
},
{
title: "Photography assets for multiple media applications",
type: "Photoshoot",
src: "/design/TICKET TO THE MOON_TMPROMAT06_STUDIO_2.webp",
layout: "photo",
},
{
title: "Photography assets for multiple media applications",
type: "Photoshoot",
src: "/design/DSC00224.webp",
layout: "photo",
},
{
title: "Photography assets for multiple media applications",
type: "Photoshoot",
src: "/design/Namcha-2 copy.webp",
layout: "photo",
},
{
title: "Photography assets for multiple media applications",
type: "Photoshoot",
src: "/design/IMG_3430.webp",
layout: "photo",
},
{
title: "Social media content adapted for multiple platform formats",
type: "Social Media Content (16:9)",
src: "/design/Screenshot 2026-07-24 at 17.11.16.webp",
layout: "photo",
},
{
title: "Social media content adapted for multiple platform formats",
type: "Social Media Content (16:9)",
src: "/design/Screenshot 2026-07-24 at 17.07.35.webp",
layout: "photo",
},
{
title: "A motion design for multiple platform formats",
type: "Social Media Content (9:16)",
src: "/design/HW.webp",
layout: "photo",
},
{
title: "A motion design for multiple platform formats",
type: "Social Media Content (9:16)",
src: "/design/Diwali.webp",
layout: "photo",
},
];

const threeDGallery = [
{
title: "Booth concept",
type: "Booth mockup",
src: "/three-d/milklab-booth-02.webp",
},
{
title: "Shop in mall concept",
type: "Shop mockup",
src: "/three-d/sanur-shop.webp",
},
{
title: "Exhibition booth concept",
type: "Exhibition booth mockup",
src: "/three-d/exhibition-booth-side.webp",
},
{
title: "Display concept",
type: "Display mockup",
src: "/three-d/display-stand.webp",
},
];

const webProjectGallery = [
{
title: "BOLD Studio Team website",
type: "Website Agency",
src: "/web-project/BOLD Studio ft. DYFS App.webp",
note: "A company brand website with adjustable navigation options.",
/* href: "https://boldstudio.online",
linkLabel: "Visit live site", */
},
{
title: "DYFS Tracker App",
type: "Android app",
src: "/app/WhatsApp Image 2026-07-07 at 16.15.10.webp",
note: "Built with Kotlin as an Android app that connects with a physical tracking device.",
layout: "app-preview",
},
{
title: "House Café Order System",
type: "POS Web App",
src: "/web-project/POS App.webp",
note: "A responsive point-of-sale interface for café operations, featuring menu browsing, category filtering, order management.",
/* href: "https://ticketothemoon.com",
linkLabel: "Visit live site", */
},
{
title: "Task Master",
type: "Corporate Web App",
src: "/app/Task Master Web App.webp",
note: "A task management web app developed for internal company use (company branding has been blurred because of confidentiality reason).",
},
{
title: "TTTM product campaign layout",
type: "Interface concept",
src: "/web-project/Screenshot%202026-07-06%20at%2013.11.12.png",
note: "Campaign concept exploring brand imagery, layout structure, and responsive visual composition.",
href: "https://ticketothemoon.com",
linkLabel: "Visit live site",
},
{
title: "Nic Nic website",
type: "Snack shop website",
src: "/web-project/Nic Nic.png",
note: "A product website based on the client's brand guidelines, product storytelling, and mobile-friendly sections.",
href: "https://nicnic.id",
linkLabel: "Visit live site",
},
{
title: "King Wijaya Elektronik website",
type: "Electronics shop website",
src: "/web-project/Screenshot%202026-07-06%20at%2014.52.31.png",
note: "A online store website that provide a direct order form.",
href: "https://kingwijayaelektronik.id",
linkLabel: "Visit live site",
},
];

const systemShowcases = [
{
id: "front-end-developer",
eyebrow: "Front-End Developer",
heading: "From HTML, CSS, Javascript, React.js, into the Node.js and PostgreSQL.",
body:
"Building intuitive, responsive, and user-friendly web interfaces, with experience developing full-stack applications using React.js, Node.js, and PostgreSQL.",
cover: {
type: "video",
src: "/web-project/DYFS for porto web.mp4",
label: "BOLD Studio website preview video",
},
gallery: webProjectGallery,
},
{
id: "packaging-system",
eyebrow: "Graphic Design System",
heading: "Graphic design systems across packaging, magazine layouts, dielines, and product mockups, including photography and videography work.",
body:
"A compact system view showing how layout, production artwork, structural dielines, product labels, and presentation visuals work together across print and packaging formats, from raw footage to final post-production.",
cover: {
type: "image",
src: "/packaging/lifestyle-cover.webp",
alt: "Lifestyle portrait holding finished Ticket To The Moon packaging",
},
gallery: packagingGallery,
},
{
id: "three-d-system",
eyebrow: "3D System",
heading: "Presentation-ready mockups shaped for product review and visual clarity.",
body:
"A simple system view for showing dimensional thinking, product form, proportions, and visual decisions before final production assets are ready.",
cover: {
type: "video",
src: "/three-d/dyfs-print-motion.mp4",
label: "3D printing motion study video",
},
gallery: threeDGallery,
},
];

const categoryPages = [
{
slug: "web",
navLabel: "Web",
eyebrow: "Web Portfolio",
heading: "Responsive web and app experiences.",
body: "A focused selection of web and app work shaped around clear structure, practical functionality, and responsive interface systems.",
focus: "Front-end web development with React, JavaScript, responsive layout, and product-focused interface work. Combining functional development with user-centered UI/UX design, Figma prototyping, and structured wireframing to create intuitive digital experiences.",
visual: {
src: "/web-project/Old computer.png",
alt: "Custom computer case featuring Denny Berlin's portrait",
},
showcaseId: "front-end-developer",
},
{
slug: "graphic-design",
navLabel: "Graphic Design",
eyebrow: "Graphic Design Portfolio",
heading: "Graphic design for a visual purposes.",
body: "A focused selection of packaging, campaign, layout, photography, and print work built with deliberate visual systems.",
focus: "Graphic design across packaging, editorial layouts, campaign media, photography, and production-ready artwork.",
visual: {
src: "/web-project/Old computer.png",
alt: "Custom computer case featuring Denny Berlin's portrait",
},
showcaseId: "packaging-system",
},
{
slug: "three-d",
navLabel: "3D",
eyebrow: "3D Portfolio",
heading: "3D mockups for variant uses.",
body: "A focused selection of dimensional work for product presentation, booth concepts, and spatial design decisions.",
focus: "3D visualisation for product concepts, retail environments, display systems, and presentation-ready mockups.",
visual: {
src: "/web-project/Old computer.png",
alt: "Custom computer case featuring Denny Berlin's portrait",
},
showcaseId: "three-d-system",
},
];

function getCurrentCategory() {
const path = window.location.pathname.replace(/\/+$/, "");
return categoryPages.find((category) => path === `/${category.slug}`) || categoryPages[0];
}

// Shared edges are drawn once to preserve the weight of the supplied patterns.
const hexagonPatterns = [
"M249 42 353 102 353 222 249 282 145 222 145 102Z M145 222 41 282 41 402 145 462 249 402 249 282 M353 222 457 282 457 402 353 462 249 402",
"M249 42 353 102 353 222 249 282 145 222 145 102Z M145 222 41 282 41 402 145 462 249 402 249 282",
"M249 42 353 102 353 222 249 282 145 222 145 102Z M353 222 457 282 457 402 353 462 249 402 249 282",
"M249 132 353 192 353 312 249 372 145 312 145 192Z",
];

function HexagonRain() {
return (
<div className="hexagon-rain" aria-hidden="true">
{Array.from({ length: 32 }, (_, index) => (
<svg
key={index}
className="hexagon-drop"
viewBox="0 0 499 504"
focusable="false"
style={{
"--rain-left": `${(index * 37) % 100}%`,
"--rain-size": `${64 + (index % 4) * 24}px`,
"--rain-duration": `${30 + (index % 5) * 7}s`,
"--rain-delay": `${-((index * 13) % 53)}s`,
"--rain-drift": `${(index % 3 - 1) * 35}px`,
}}
>
<path d={hexagonPatterns[index % hexagonPatterns.length]} />
</svg>
))}
</div>
);
}

function App() {
const category = getCurrentCategory();
const showcase = systemShowcases.find((item) => item.id === category.showcaseId);

return (
<main>
<HexagonRain />

<header className="site-nav">
{/* <a className="site-brand" href="/web/">Denny Berlin<span>Portfolio</span></a> */}
<nav className="category-nav" aria-label="Portfolio categories">
{categoryPages.map((item) => (
<a
className={item.slug === category.slug ? "active" : ""}
href={`/${item.slug}/`}
key={item.slug}
aria-current={item.slug === category.slug ? "page" : undefined}
>
{item.navLabel}
</a>
))}
</nav>
</header>

<section className="hero" id="top">
<div className="hero-copy">
<p className="eyebrow">{category.eyebrow}</p>
<h1>{category.heading}</h1>
<p className="hero-text">{category.body}</p>
<div className="hero-actions">
<a className="primary-action" href="#work">
View Work <ArrowRight size={18} />
</a>
<a className="secondary-action" href="#contact">
Contact Me
</a>
</div>
</div>

<div className="hero-visual" aria-label={category.visual.alt}>
<div className="category-visual">
<img className="category-art" src={category.visual.src} alt={category.visual.alt} />
</div>
</div>
</section>

<section className="positioning">
<div>
<Sparkles size={24} />
<h2>Category Focus</h2>
</div>
<p><strong>{category.focus}</strong></p>
</section>

<section className="work-section" id="work">
<section className="packaging-showcase category-showcase" id={showcase.id}>
<div className="packaging-intro">
<p className="eyebrow">{showcase.eyebrow}</p>
<h2>{showcase.heading}</h2>
<p>{showcase.body}</p>
</div>

<div className="packaging-media packaging-media-large">
{showcase.cover.type === "video" ? (
<video
src={showcase.cover.src}
aria-label={showcase.cover.label}
controls
muted
loop
playsInline
preload="metadata"
/>
) : (
<img src={showcase.cover.src} alt={showcase.cover.alt} />
)}
</div>

<div className="packaging-grid">
{showcase.gallery.map((item) => (
<figure className={`packaging-item ${item.layout || ""}`} key={`${showcase.id}-${item.title}-${item.src}`}>
<img src={item.src} alt={`${item.title} ${item.type}`} loading="lazy" />
<figcaption>
<span>{item.type}</span>
<strong>{item.title}</strong>
{item.note ? <p>{item.note}</p> : null}
{item.href ? (
<a className="project-link" href={item.href} target="_blank" rel="noreferrer">
{item.linkLabel || "Open project"} <ArrowRight size={14} />
</a>
) : null}
</figcaption>
</figure>
))}
</div>
</section>
</section>

<section className="skills-section" id="skills">
<div className="tool-panel">
<div className="tool-panel-head">
<Layers3 size={22} />
<h3>Tools</h3>
</div>
<div className="tool-tags">
{tools.map((tool) => (
<span key={tool}>{tool}</span>
))}
</div>
</div>
<div className="certificate-card">
<div className="certificate-head">
<BadgeCheck size={22} />
<h3>Verified Certificate</h3>
</div>
<div className="certificate-tags">
<span>{certificate.title}</span>
<span>{certificate.provider}</span>
<span>{certificate.status}</span>
</div>
</div>
</section>

<section className="timeline-section">
<p className="eyebrow">Career Direction</p>
<h2>From visual design foundations to creative leadership to front-end developer.</h2>
<div className="experience-list">
{experience.map((item) => (
<article className="experience-card" key={item.company}>
<div>
<span>{item.duration}</span>
<h3>{item.company}</h3>
</div>
<div>
<strong>{item.role}</strong>
<p>{item.note}</p>
</div>
</article>
))}
</div>
</section>

<section className="contact-section" id="contact">
<div>
<p className="eyebrow">Next Role</p>
<h2>Available for visual design, web and app project roles.</h2>
</div>
<div className="contact-actions">
<a className="mail-action" href="mailto:dennyberlin@proton.me">
<Mail size={18} />
dennyberlin@proton.me
</a>
<a className="phone-action" href="https://wa.me/6281236975583?text=Hello Denny! I would like to discuss about your application.">
<Phone size={18} />
+6281236975583
</a>
</div>
</section>
</main>
);
}

createRoot(document.getElementById("root")).render(<App />);
