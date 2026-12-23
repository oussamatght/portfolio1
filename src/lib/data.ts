import type { GlyphName } from "@/components/Glyph";

export const CV_PATH = "/Oussama-Taright-CV.pdf";
export const CV_FR_PATH = "/Oussama-Taright-CV-FR.pdf";

export const profile = {
  name: "Oussama Taright",
  email: "oussamatght6@gmail.com",
  github: "https://github.com/oussamatght",
  linkedin: "https://www.linkedin.com/in/taright-oussama",
  instagram: "https://instagram.com/oussama_soul_",
  firstPortfolio: "https://portfolio-mauve-iota-15.vercel.app/",
};

export const nav = [
  { label: "Home", href: "#home" },
  { label: "Expertise", href: "#expertise" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

export const places = ["Micro Club USTHB", "Royal School", "Mastech Academy", "GDG Hackathon"];

export const principles = [
  { title: "Clean architecture", text: "Clear layers and data models, so the next feature is easy to add." },
  { title: "Scalable systems", text: "APIs, auth and real-time features designed to grow with their users." },
  { title: "Practical solutions", text: "The simplest thing that solves the problem, then shipped to real people." },
];

export const techA = ["React", "Next.js", "TypeScript", "React Native", "Node.js", "Express.js", "MongoDB", "PostgreSQL", "Tailwind CSS"];
export const techB = ["Expo", "Socket.io", "NestJS", "Strapi", "Redis", "Docker", "Python", "C / C++", "n8n"];

export const expertise = [
  {
    title: "Web platforms",
    tag: "Next.js + Node.js",
    text: "Full-stack web apps from database to interface: dashboards, maps, communities and learning platforms.",
    link: { label: "See ChoufPrice DZ", href: "https://chouf-price-dz-platform-kg67.vercel.app/" },
    stats: [
      { value: "58", unit: "wilayas", label: "Covered by ChoufPrice DZ" },
      { value: "300+", unit: "products", label: "Tracked on the price map" },
    ],
  },
  {
    title: "Mobile apps",
    tag: "React Native + Expo",
    text: "One codebase for Android and iOS, with real-time tracking, payments and notifications, taken all the way to the stores.",
    link: { label: "Get WASSLA", href: "https://play.google.com/store/apps/details?id=com.wassla.dz.app" },
    stats: [
      { value: "2", unit: "stores", label: "WASSLA on Google Play and App Store" },
      { value: "3", unit: "roles", label: "Customer, seller and driver" },
    ],
  },
  {
    title: "Teaching & mentoring",
    tag: "Workshops + training",
    text: "Hands-on courses in front-end, back-end, React, Node.js, databases, Python and C++, built around real projects.",
    link: { label: "Open the React slides", href: "https://slides-53io.vercel.app/" },
    stats: [
      { value: "3", unit: "places", label: "Micro Club, Royal School, Mastech" },
      { value: "5", unit: "decks", label: "Interactive slides, free online" },
    ],
  },
];

export const skills: { name: string; glyph: GlyphName; text: string; items: string[] }[] = [
  { name: "Frontend", glyph: "window", text: "Responsive, polished interfaces, including Arabic and right-to-left layouts.", items: ["React.js", "Next.js", "TypeScript", "Tailwind CSS"] },
  { name: "Backend", glyph: "server", text: "REST APIs, business logic, authentication and real-time events.", items: ["Node.js, Express.js, NestJS", "Strapi", "JWT, Clerk, session management", "Socket.io"] },
  { name: "Databases", glyph: "database", text: "Data models that match the product, from documents to relations.", items: ["MongoDB", "PostgreSQL", "MySQL", "Redis"] },
  { name: "Mobile", glyph: "phone", text: "Cross-platform apps, from offline-first tools to live marketplaces.", items: ["React Native", "Expo and EAS Build", "SQLite", "Firebase"] },
  { name: "Languages", glyph: "code", text: "What I write daily, and what I teach.", items: ["JavaScript (ES6+)", "TypeScript", "Python", "C / C++"] },
  { name: "AI & DevOps", glyph: "bot", text: "What I am learning now and already using in side projects.", items: ["LLMs, RAG and AI agents", "n8n automation", "Docker, Linux, AWS", "Git, Render, Netlify, Vercel"] },
];

export const experience: { role: string; org: string; period: string; glyph: GlyphName; points: string[] }[] = [
  {
    role: "Full-Stack Developer", org: "Freelance", period: "2025 – 2026", glyph: "code",
    points: [
      "Developed WASSLA, a production mobile app published on Google Play and the App Store.",
      "Built the backend APIs with Node.js and Express.js, and designed the MongoDB data models.",
      "Delivered the full system end to end, from development to deployment.",
    ],
  },
  {
    role: "Full-Stack Instructor & Mentor", org: "Micro Club, USTHB", period: "2025 – Present", glyph: "people",
    points: [
      "Deliver training sessions in full-stack web development.",
      "Mentor students in React.js, Next.js, Node.js, Express.js and MongoDB.",
      "Guide learners through building real web applications.",
    ],
  },
  {
    role: "Instructor", org: "Royal School", period: "2025 – Present", glyph: "book",
    points: [
      "Teach C++, Python, web development and Microsoft Office.",
      "Cover front-end, back-end, React, Next.js, Node.js and databases.",
      "Supervise practical projects and workshops.",
    ],
  },
  {
    role: "Full-Stack Web Instructor", org: "Mastech Academy", period: "2025 – 2026", glyph: "window",
    points: [
      "Taught front-end, back-end, React, Node.js and databases.",
      "Supervised student projects and practical workshops.",
    ],
  },
];

export type Project = {
  id: string; name: string; title: string; stat: string; statLabel: string; tags: string[]; year: string; type: string;
  glyph: GlyphName; image: string; phone?: boolean; back?: string;
  primary: { label: string; href: string }; secondary?: { label: string; href: string };
};

export const projects: Project[] = [
  {
    id: "wassla", name: "WASSLA", title: "Marketplace & delivery app, live on both stores", stat: "2", statLabel: "App stores: Google Play and App Store",
    tags: ["React Native", "Node.js", "Socket.io"], year: "2026", type: "Mobile app", glyph: "box",
    image: "/projects/wassla.webp", phone: true, back: "/projects/wassla-2.webp",
    primary: { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.wassla.dz.app" },
    secondary: { label: "App Store", href: "https://apps.apple.com/us/app/wassla-app/id6782409544" },
  },
  {
    id: "wassla-web", name: "WASSLA Web", title: "Public website and parts catalogue for WASSLA", stat: "3D", statLabel: "Brand story that plays as you scroll",
    tags: ["Next.js", "Three.js", "Playwright"], year: "2026", type: "Website", glyph: "globe", image: "/projects/wassla-web.webp",
    primary: { label: "Visit site", href: "https://wassla-landing-page.vercel.app/" },
    secondary: { label: "Code", href: "https://github.com/oussamatght/wassla-landing-page" },
  },
  {
    id: "code-souls", name: "Code Souls", title: "Learn front-end by playing, with stages and boss battles", stat: "1st", statLabel: "Place, GDG Hackathon",
    tags: ["Next.js", "TypeScript", "JWT"], year: "2025", type: "Learning game", glyph: "sword", image: "/projects/code-souls.webp",
    primary: { label: "Play it", href: "https://code-souls-frontend-dmhx.vercel.app/" },
    secondary: { label: "Code", href: "https://github.com/oussamatght/Code-Souls-FRONTEND-" },
  },
  {
    id: "orbit", name: "Orbit", title: "Offline planner for tasks, habits, focus and notes", stat: "3", statLabel: "Languages: English, French and Arabic",
    tags: ["React Native", "SQLite", "Zustand"], year: "2026", type: "Android app", glyph: "planet", image: "/projects/orbit.webp", phone: true,
    primary: { label: "Get the APK", href: "https://github.com/oussamatght/orbit-planner/releases/latest" },
    secondary: { label: "Code", href: "https://github.com/oussamatght/orbit-planner" },
  },
  {
    id: "choufprice", name: "ChoufPrice DZ", title: "Community price tracking for all of Algeria", stat: "58", statLabel: "Wilayas on one live price map",
    tags: ["Next.js", "Leaflet", "Zod"], year: "2025", type: "Web platform", glyph: "tag", image: "/projects/choufprice.webp",
    primary: { label: "Visit site", href: "https://chouf-price-dz-platform-kg67.vercel.app/" },
    secondary: { label: "Code", href: "https://github.com/oussamatght/ChoufPrice-DZ-Platform" },
  },
  {
    id: "usthb-hub", name: "USTHB Hub", title: "Free study platform for USTHB courses, in French and Arabic", stat: "6", statLabel: "Interactive networking labs, plus mock exams",
    tags: ["JavaScript", "Bilingual", "RTL"], year: "2026", type: "Learning platform", glyph: "cap", image: "/projects/usthb-hub.webp",
    primary: { label: "Visit site", href: "https://usthb-learning-hub.vercel.app/" },
    secondary: { label: "Code", href: "https://github.com/oussamatght/usthb-learning-hub" },
  },
  {
    id: "gcl-hub", name: "GCL Hub", title: "Events, clubs and an AI assistant for GDG communities", stat: "Best", statLabel: "Development team, GDG competition",
    tags: ["Next.js", "shadcn/ui", "Crew AI"], year: "2025", type: "Web platform", glyph: "people", image: "/projects/gcl-hub.webp",
    primary: { label: "Visit site", href: "https://club-student-hub.vercel.app/" },
    secondary: { label: "Code", href: "https://github.com/oussamatght/club-student-hub" },
  },
  {
    id: "sakinah", name: "Sakinah", title: "Arabic-first Quran and prayer app that works offline", stat: "0", statLabel: "Ads and accounts. Free and open source",
    tags: ["Expo", "SQLite", "RTL"], year: "2026", type: "Mobile app", glyph: "moon", image: "/projects/sakinah.webp", phone: true,
    primary: { label: "Visit site", href: "https://sakinah-plugin-website.vercel.app/" },
    secondary: { label: "Code", href: "https://github.com/oussamatght/Sakinah-App" },
  },
  {
    id: "ai-agent", name: "AI Agent", title: "A personal AI assistant with live chat and history", stat: "Live", statLabel: "Chat streamed over WebSocket",
    tags: ["Next.js", "MongoDB", "AI"], year: "2025", type: "AI product", glyph: "bot", image: "/projects/ai-agent.webp",
    primary: { label: "Try it", href: "https://oussama-ai-agent.onrender.com/" },
    secondary: { label: "Code", href: "https://github.com/oussamatght/oussama-ai-agent-frontend" },
  },
  {
    id: "portfolio-v1", name: "Portfolio v1", title: "My first portfolio, a Linux desktop you can explore", stat: "OS", statLabel: "Boot screen, terminal and file manager",
    tags: ["React", "TypeScript", "Vite"], year: "2026", type: "Portfolio", glyph: "terminal", image: "/projects/portfolio-v1.webp",
    primary: { label: "Visit site", href: "https://portfolio-mauve-iota-15.vercel.app/" },
    secondary: { label: "Code", href: "https://github.com/oussamatght/portfolio" },
  },
];

export const teamWork: { title: string; org: string; year?: string; glyph: GlyphName; text: string; tags: string[]; note: string; link?: { label: string; href: string } }[] = [
  {
    title: "HR Event Platform", org: "Micro Club USTHB", year: "2026", glyph: "calendar",
    text: "The club's staff tool for running events, from registration to check-in. I built the events and phases backend, the email-sending screens and the API documentation, in a team of 8 contributors.",
    tags: ["NestJS", "PostgreSQL", "TanStack", "Swagger"], note: "4 merged pull requests",
    link: { label: "See my work", href: "https://github.com/MicroClub-USTHB/HR-Events/pulls?q=is%3Apr+author%3Aoussamatght" },
  },
  {
    title: "External Relations Platform", org: "GDG Algiers", glyph: "people",
    text: "An internal platform that helps the GDG Algiers team manage its partners and events. I helped build the front end.",
    tags: ["Next.js", "TypeScript", "TanStack Query"], note: "Private repository",
  },
];

export const moreWork = [
  {
    title: "NextLevel, an e-commerce platform", year: "2025", image: "/projects/nextlevel.webp", tags: ["Next.js", "Strapi", "Stripe"],
    text: "Cart, secure Stripe checkout, order history and a Strapi admin panel, with Clerk for sign-in.", href: "https://nextlevel-3-1v3a.onrender.com/",
  },
  {
    title: "Web development slides", year: "2026", image: "/projects/slides.webp", tags: ["Education", "React"],
    text: "Interactive decks for HTML, CSS, JavaScript, React and how the internet works, used in my workshops.", href: "https://slides-53io.vercel.app/",
  },
  {
    title: "Prayer times for Algeria", year: "2024", image: "/projects/praytimes.webp", tags: ["JavaScript", "API"],
    text: "Arabic and English web app with a live clock, next-prayer countdown and city selector.", href: "https://praytimes-ztwn.vercel.app/",
  },
];

export const journey = [
  { mark: "2023", title: "Foundations", text: "Started my computer science degree at USTHB in Algiers, and began building for the web." },
  { mark: "2025", title: "Hackathons", text: "Won 1st place at the GDG Hackathon with Code Souls, and Best Development Team with GCL Hub." },
  { mark: "2025", title: "Teaching", text: "Became an instructor and mentor, helping students go from first line of code to real web apps." },
  { mark: "2026", title: "Production", text: "Shipped WASSLA to Google Play and the App Store, and released Sakinah as open source." },
  { mark: "Now", title: "What's next", text: "Going deeper into Docker, AWS and AI agents while finishing my degree, and open to new projects." },
];
