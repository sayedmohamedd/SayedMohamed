// What he actually does, in his own stack: built from the CV, the shipped
// projects, and his full-stack JavaScript teaching. Kept short on purpose.
export const services = [
  {
    title: "Full-Stack Product Builds",
    icon: "stack",
    description:
      "Complete products from the database to the interface: Next.js and React on the front, NestJS and PostgreSQL behind it, TypeScript and Prisma in between.",
  },
  {
    title: "APIs & Data",
    icon: "api",
    description:
      "REST APIs with NestJS and Express, PostgreSQL schemas through Prisma, and authentication with JWT and role-based access.",
  },
  {
    title: "Interfaces & Dashboards",
    icon: "dashboard",
    description:
      "Student, teacher, and admin dashboards, course builders, and storefronts in React and Next.js with TypeScript and Tailwind CSS.",
  },
  {
    title: "Teaching Full-Stack JavaScript",
    icon: "teaching",
    description:
      "Teaching the JavaScript full stack: the language, the backend, and how the pieces connect into one working application.",
  },
];

// Ordered by strength and recency: the stack used on the current full-stack
// projects comes first, older and supporting tools come last. The Skills
// section shows the first block and hides the rest behind "Show more".
export const skills = [
  // current core
  { name: "TypeScript", icon: "typescript", category: "Language" },
  { name: "Next.js", icon: "nextjs", category: "Framework" },
  { name: "React.js", icon: "react", category: "Frontend" },
  { name: "Node.js", icon: "node", category: "Backend" },
  { name: "NestJS", icon: "nestjs", category: "Backend" },
  { name: "PostgreSQL", icon: "postgresql", category: "Database" },
  { name: "Prisma", icon: "prisma", category: "ORM" },
  { name: "Supabase", icon: "supabase", category: "Backend as a Service" },
  { name: "REST API", icon: "rest", category: "Backend" },
  { name: "LLM APIs", icon: "llm", category: "AI" },
  { name: "RAG", icon: "rag", category: "AI" },
  { name: "Tailwind CSS", icon: "tailwind", category: "Styling" },

  // also used on shipped projects
  { name: "MongoDB", icon: "mongodb", category: "Database" },
  { name: "JavaScript", icon: "javascript", category: "Language" },
  { name: "Express.js", icon: "express", category: "Backend" },
  { name: "Jest", icon: "jest", category: "Testing" },
  { name: "Socket.io", icon: "socketio", category: "Backend" },
  { name: "Redux Toolkit", icon: "redux", category: "State Management" },
  { name: "Zustand", icon: "zustand", category: "State Management" },
  { name: "JWT", icon: "jwt", category: "Authentication" },
  { name: "OAuth", icon: "oauth", category: "Authentication" },
  { name: "MySQL", icon: "mysql", category: "Database" },
  { name: "TypeORM", icon: "typeorm", category: "ORM" },
  { name: "Zod", icon: "zod", category: "Validation" },

  // tools
  { name: "Cloudinary", icon: "cloudinary", category: "Tools" },
  { name: "Git", icon: "git", category: "Tools" },
  { name: "GitHub", icon: "github", category: "Tools" },
  { name: "Vercel", icon: "vercel", category: "Tools" },
  { name: "Framer Motion", icon: "framer", category: "Animation" },
  { name: "React Query", icon: "reactquery", category: "Tools" },
  { name: "Axios", icon: "axios", category: "Tools" },
  { name: "HTML5", icon: "html5", category: "Frontend" },
  { name: "CSS3", icon: "css3", category: "Frontend" },
  { name: "Python", icon: "python", category: "Tools" },
  { name: "Figma", icon: "figma", category: "Design" },
];

export type Project = {
  name: string;
  slug: string;
  description: string;
  overview?: string;
  role?: string;
  type?: string;
  year?: string;
  link?: string;
  github?: string;
  image: string;
  cardImage?: string;
  cardImageWide?: string;
  tagline?: string;
  live?: boolean;
  tech: string[];
  features: string[];
  highlights?: string[];
  sections?: { title: string; body: string }[];
};

export const projects: Project[] = [
  {
    name: "PARANOVA",
    slug: "paranova",
    description:
      "A bilingual Arabic and English showcase for a Media Academy student team's documentaries, podcasts and sketches, with a dashboard that lets one admin publish everything without a developer. Next.js on Supabase, with Cloudinary and Mux for the media.",
    tagline:
      "A bilingual media showcase with its own publishing dashboard.",
    overview:
      "PARANOVA is a team graduation project: a public site where visitors watch and listen to the team's work with no account, and a private dashboard where a single admin runs the catalog. The interface exists in Arabic and English, so the same content reads right-to-left or left-to-right, and every item keeps the language it was made in.",
    role: "Full Stack Developer · Team Project",
    type: "Bilingual Media Platform",
    year: "2026",
    link: "https://paranova-beta.vercel.app",
    github: "https://github.com/KerolosNessim/paranova",
    image: "/projects/paranova.png",
    cardImage: "/projects/cards/paranova.png",
    cardImageWide: "/projects/cards/paranova-wide.png",
    live: true,
    tech: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Cloudinary",
      "Mux",
      "Tailwind CSS",
    ],
    highlights: [
      "A bilingual Next.js app: /ar and /en as real URLs, full RTL mirroring, and every interface string in two message files.",
      "The public site: a hero carousel with the team promo first, rails for the latest releases, documentaries, podcasts and sketches, and a player page for each item.",
      "An admin dashboard behind Supabase auth: a form per content type with credits and timestamped topics, publishing and featuring, plus shows, team members and site texts.",
      "A media pipeline that keeps files off the app server: signed Cloudinary uploads, and Mux direct upload in resumable parts.",
    ],
    sections: [
      {
        title: "Two languages, one catalog",
        body: "Arabic is the default at /ar and English lives at /en, with the whole layout mirrored for right-to-left. Interface text comes from two message files, while each item keeps the language it was made in and renders with dir auto, so an English documentary sits inside an Arabic page without breaking the line.",
      },
      {
        title: "Publishing without a developer",
        body: "The admin signs in with email and password, and every write goes through a Server Action that checks the role, validates with Zod and revalidates the pages it touched. Postgres Row Level Security enforces the same rule underneath: anyone may read published items, only the admin may write. The session ends after 60 idle minutes.",
      },
      {
        title: "Media that never touches the server",
        body: "The browser asks for a one-time Cloudinary signature and uploads straight there, or sends a Mux upload in 8 MB resumable parts and waits for the asset to be ready. Playback is Mux Player or a native video and audio element, and both share the same currentTime API, which is what lets a timestamped topic seek the player.",
      },
    ],
    features: [
      "Arabic RTL and English LTR interfaces on separate URLs",
      "Home hero carousel: the team promo, then featured items",
      "Rails for latest releases, documentaries, podcasts and sketches",
      "Documentaries grid with a production-year filter",
      "Podcast episodes grouped by show and season",
      "Timestamped topics that seek the player",
      "Sketches in 16:9 or 9:16 by orientation",
      "Search across titles, descriptions and crew names, with Arabic letter normalization",
      "Admin dashboard with content list, filters and view counts",
      "Content form with per-type fields, credits and topics",
      "Cloudinary or Mux upload chosen per item",
      "Site texts, social links, promo and team editable in both languages",
      "Row Level Security: public reads published items only, admin writes",
      "Anonymous view counter, one per session per item",
      "Dark and light themes, both remembered on the device",
    ],
  },
  {
    name: "EduCore",
    slug: "educore",
    description:
      "A full-stack e-learning marketplace built from scratch where students can discover and enroll in courses, instructors can create and manage complete learning content, and administrators can manage the entire platform. The platform includes JWT authentication with role-based access control, course creation and approval workflows, sections and lessons, video content, quizzes, assignments, learning progress tracking, reviews, payments, enrollments, instructor wallets, transactions, refunds, withdrawals, and administrative dashboards. Built with Next.js 16, NestJS, PostgreSQL, Prisma ORM, Tailwind CSS, and Zustand.",
    tagline:
      "A full e-learning marketplace: courses, payments, payouts.",
    overview:
      "EduCore is a complete teacher-focused e-learning marketplace designed around three main roles: students, instructors, and administrators. The platform handles the full lifecycle of courses, from instructor creation and administrative approval to student enrollment, learning progress, payments, and instructor earnings.",
    role: "Full Stack Developer",
    type: "Full Stack Web Application",
    year: "2026",
    link: "https://educore-platform-client.vercel.app/",
    github: "https://github.com/sayedmohamedd/educore-platform",
    image: "/projects/educore.png",
    cardImage: "/projects/cards/educore.png",
    cardImageWide: "/projects/cards/educore-wide.png",
    live: true,
    tech: [
      "Next.js",
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Tailwind CSS",
      "Zustand",
    ],
    highlights: [
      "Built the whole platform: the Next.js front end, the NestJS API, and the PostgreSQL schema behind both.",
      "JWT authentication with access and refresh tokens, and role-based access for students, instructors, and admins.",
      "A full course builder: sections, lessons, video, quizzes, and assignments, with an admin approval step before publishing.",
      "The money side: payments, enrollments, instructor wallets, transactions, refunds, and withdrawals.",
    ],
    sections: [
      {
        title: "Three roles, one API",
        body: "Students browse and enroll, instructors build and publish courses, admins approve content and run the platform. Every dashboard sits on the same NestJS API, and each request is checked against the role before it touches data.",
      },
      {
        title: "Course structure",
        body: "A course is built from sections and lessons, with video, quizzes, and assignments attached to the lessons. Instructors submit a course for review, and it only reaches the catalog after an admin approves it.",
      },
      {
        title: "Enrollment and earnings",
        body: "Enrollments and payments are recorded together, and instructor earnings land in a wallet with its own transaction history. Refunds and withdrawal requests are handled from the same ledger, so balances always match what happened.",
      },
    ],
    features: [
      "JWT authentication with access and refresh tokens",
      "Role-based access control for students, instructors, and admins",
      "Instructor course creation and management",
      "Course submission and administrative approval workflows",
      "Sections, lessons, video content, quizzes, and assignments",
      "Student enrollment and learning progress tracking",
      "Course reviews and ratings",
      "Payment and enrollment management",
      "Instructor wallets and transaction management",
      "Refund and withdrawal workflows",
      "Admin dashboards and platform management",
      "Responsive dashboard interfaces",
    ],
  },
  {
    name: "Kashkoul",
    slug: "kashkoul",
    description:
      "An open Arabic learning notebook that turns everything learned into one entry with the same shape: a short summary, bullets, the terms that were unclear, the code if there is any, and one closing line on what to remember in a month. Alongside the entries it carries a library of programming errors with their cause and fix, tag browsing and search, a video-to-entry flow, and an Ask Kashkoul assistant that answers questions from the notebook and cites the entries it used.",
    tagline:
      "An Arabic learning notebook with a source-citing RAG assistant.",
    overview:
      "Kashkoul is written in Egyptian Arabic and built for a single reader coming back a month later: every entry is short, structured, and tagged, so an old entry can be re-read in a minute instead of re-watching the video it came from. The same corpus feeds the search, the tag pages, and the RAG assistant.",
    role: "Full Stack Developer",
    type: "Learning Platform + RAG Assistant",
    year: "2026",
    link: "https://kashkouly.vercel.app",
    image: "/projects/kashkoul.png",
    cardImage: "/projects/cards/kashkoul.png",
    live: true,
    tech: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Tailwind CSS",
      "RAG",
      "LLM APIs",
    ],
    highlights: [
      "A Next.js app with server-rendered entries, per-entry pages, tag pages, and a generated sitemap.",
      "Entries and solutions stored in PostgreSQL on Supabase, with tags, dates, and search across both.",
      "Ask Kashkoul: a RAG assistant behind /api/ask that answers from the notebook's own entries and returns the sources it used.",
      "An error library where each problem is written the way it appeared, with the cause and the fix.",
    ],
    sections: [
      {
        title: "Ask Kashkoul",
        body: "A question goes to the assistant endpoint, the notebook's own entries are searched for the parts that matter, and the answer is built from those parts only. Every answer comes back with links to the entries it used, so a claim can be checked instead of trusted.",
      },
      {
        title: "One shape for every entry",
        body: "Each entry carries a date, tags, a short summary, bullets, the terms that were unclear, and the code if there is any, then closes with one line on what to remember later. The same structure everywhere is what makes a month-old entry readable in a minute.",
      },
      {
        title: "Video in, entry out",
        body: "Adding a video link returns a summary split into chapters in the video's own order, ready to be edited before it is published as an entry.",
      },
      {
        title: "The error library",
        body: "Every problem hit while working gets written down the way it appeared, with the cause and the fix, tagged by tool and error. Pasting an error into the page brings back the closest solutions already written.",
      },
    ],
    features: [
      "One entry format: summary, bullets, terms, and code",
      "Ask Kashkoul: answers from the entries with cited sources",
      "Error library: the error as it appeared, the cause, the fix",
      "Paste an error and get the closest written solutions",
      "Video to entry: a link becomes a chaptered summary",
      "Tag browsing and search across entries and solutions",
      "Per-entry pages, a sitemap, and an Arabic RTL interface",
    ],
  },
  {
    name: "Abdeltawab Portfolio",
    slug: "abdeltawab",
    description:
      "A personal site for an AI and automation engineer, built around the work itself: a terminal-style profile block with the engineer's stack and focus, skills grouped by discipline, and a numbered index of projects where each one gets its own block with the problem it solves and the exact stack behind it.",
    tagline:
      "A terminal-style portfolio built around the engineer's work.",
    overview:
      "The page is written for the audience that will read it, recruiters and other engineers: the profile is presented as a code block, the sections read like files, and the projects take most of the space. Content runs from multi-agent systems and RAG pipelines to an AI storytelling product.",
    role: "Developer · Client Project",
    type: "Personal Portfolio",
    year: "2026",
    link: "https://abdeltawwab.vercel.app",
    image: "/projects/abdeltawab.png",
    cardImage: "/projects/cards/abdeltawab.png",
    live: true,
    tech: ["Next.js", "React", "Tailwind CSS"],
    highlights: [
      "A single-page profile with anchored sections, a terminal-styled hero, and a contact link that opens a mail draft.",
      "Skills grouped into Core & ML, Agentic AI & LLMs, and Cloud & MLOps.",
      "A numbered project index with per-project stack tags, covering multi-agent systems, RAG pipelines, and an AI SaaS product.",
    ],
    sections: [
      {
        title: "Reading like a repo",
        body: "The profile is a code block and the sections read like files, so the page speaks the language of the engineers reading it without any extra decoration.",
      },
      {
        title: "Projects first",
        body: "Most of the page is the work. Each project keeps its number, the problem it solves, and the exact tools used on it, so a reader can skip straight to the one that matters to them.",
      },
    ],
    features: [
      "Terminal-style profile block with role, stack, and focus",
      "Skills grouped into Core & ML, Agentic AI & LLMs, and Cloud & MLOps",
      "Numbered project index with per-project stack tags",
      "Case blocks for multi-agent systems, RAG pipelines, and an AI SaaS product",
      "Direct email contact from the page",
      "Responsive layout with anchored navigation",
    ],
  },
  {
    name: "Video Editor Portfolio",
    slug: "video-editor-portfolio",
    description:
      "A cinematic portfolio website and custom content management system built for a video editor and creative professional. The public website showcases video projects, services, featured work, and an immersive video-first hero experience, while the private dashboard provides full content management for works, services, and website content. Includes Supabase authentication, PostgreSQL data management, Cloudinary video uploads, signed media uploads, CRUD operations, project statistics, featured works, service management, and a custom HUD-inspired admin interface. Built with Next.js, TypeScript, Supabase, Cloudinary, Tailwind CSS, and Lucide.",
    tagline:
      "A cinematic portfolio with a custom CMS behind each reel.",
    overview:
      "A custom portfolio platform combining a cinematic public-facing website with a private CMS. The system allows the owner to manage portfolio works and services without modifying the website code. The public site runs on a reel grid where every work carries its platform, format, and counts, a RAW-to-cinematic comparison player, and a three-step look at the post-production process.",
    role: "Full Stack Developer",
    type: "Portfolio + CMS",
    year: "2026",
    link: "https://samurai-yasser.vercel.app",
    github: "https://github.com/sayedmohamedd/yasser_portfolio",
    image: "/projects/video-editor-portfolio.png",
    cardImage: "/projects/cards/video-editor-portfolio.png",
    live: true,
    tech: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Cloudinary",
      "Tailwind CSS",
      "Lucide",
    ],
    highlights: [
      "A reel grid built from the CMS: each work brings its own platform, format, views, and engagement counts.",
      "A RAW-to-cinematic comparison player that shows the same frame before and after the grade.",
      "A three-step process section: final grade, VFX, and animation.",
      "A private dashboard with Supabase auth, works and services CRUD, featured works, and statistics.",
      "Cloudinary video uploads with signed media uploads, so media never passes through the app server.",
    ],
    sections: [
      {
        title: "The reel, from the database",
        body: "Every block on the public grid is a row the owner created in the dashboard: thumbnail, platform, format, counts, and the video itself. Adding a new work means filling a form, not touching the code.",
      },
      {
        title: "Raw against final",
        body: "A comparison player holds the same shot twice, ungraded and graded, so a visitor can drag between them and see what the grade actually does.",
      },
      {
        title: "The dashboard",
        body: "A HUD-inspired admin interface behind Supabase authentication: works, services, featured items, and the numbers for each. Uploads go to Cloudinary through signed requests, and the public site reads the result.",
      },
    ],
    features: [
      "Custom content management system",
      "Supabase authentication",
      "PostgreSQL data management",
      "Video upload and media management with Cloudinary",
      "Signed media uploads",
      "Works and services CRUD operations",
      "Featured works management",
      "Project statistics",
      "Custom HUD-inspired admin dashboard",
      "Reel grid with platform, format, and view counts",
      "RAW-to-cinematic comparison player",
      "Responsive cinematic portfolio website",
    ],
  },
  {
    name: "Mountain Matrix",
    slug: "mountain-matrix",
    description:
      "Designed and developed a sleek, conversion-focused landing page for Mountain Matrix, a company that provides high-quality leads and appointment setting for roofing, solar, and home improvement businesses. Built with Next.js 15, Tailwind CSS v4, and Framer Motion, delivering excellent performance and a premium user experience.",
    tagline:
      "A conversion-focused landing page for a lead-gen company.",
    overview:
      "A conversion-focused landing page built from scratch for a lead generation and appointment-setting company serving home improvement businesses. The design focuses on clear messaging, strong visual hierarchy, animations, and conversion-oriented sections.",
    role: "Frontend Developer",
    type: "Landing Page",
    year: "2025",
    link: "https://mountains-matrix-s.vercel.app/",
    github: "https://github.com/sayedmohamedd/mountain-matrix",
    image: "/projects/mountain-matrix.png",
    cardImage: "/projects/cards/mountain-matrix.png",
    live: true,
    tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
    features: [
      "Conversion-focused landing page",
      "Responsive design",
      "Animated UI interactions",
      "Modern component-based architecture",
      "Performance-focused implementation",
      "Mobile-first responsive layouts",
    ],
  },
  {
    name: "INT",
    slug: "int",
    description:
      "A startup programming company website designed to present the company's services, solutions, and digital presence through a modern responsive interface.",
    tagline:
      "A company website for a programming startup.",
    overview:
      "A modern company website built for a programming startup, focusing on presenting services and company information through a clean, responsive, and interactive experience.",
    role: "Frontend Developer",
    type: "Company Website",
    year: "2024",
    link: "https://int-firm.com/",
    github: "https://github.com/sayedmohamedd/int",
    image: "/projects/int.png",
    cardImage: "/projects/cards/int.png",
    live: false,
    tech: ["Next.js", "Tailwind CSS", "Framer Motion", "React Query"],
    features: [
      "Responsive company website",
      "Modern animated interface",
      "Reusable React components",
      "Responsive navigation",
      "Interactive content sections",
    ],
  },
  {
    name: "Mashro3",
    slug: "mashro3",
    description:
      "A complete online store built with React.js and Redux. Features include shopping cart management, product filtering and search, product details, offers section, and a responsive UI using Tailwind CSS.",
    tagline:
      "A React storefront with cart, search, and admin tools.",
    overview:
      "A full-stack e-commerce application built around a product catalog and shopping experience. The project includes both the customer-facing store and backend services for managing products and orders.",
    role: "Full Stack Developer",
    type: "E-Commerce Platform",
    year: "2024",
    link: "https://mashro3.vercel.app/",
    github: "https://github.com/sayedmohamedd/mashro3",
    image: "/projects/e-commerce.png",
    cardImage: "/projects/cards/e-commerce.png",
    live: true,
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    features: [
      "Product catalog",
      "Product search and filtering",
      "Product details pages",
      "Shopping cart management",
      "Offers section",
      "Authentication",
      "Order management",
      "Admin dashboard",
      "Product management",
      "Responsive UI",
    ],
  },
  {
    name: "Sarab E-Commerce",
    slug: "sarab-e-commerce",
    description:
      "A Shopify e-commerce website built using Shopify Liquid, HTML, CSS, JavaScript, and the Shopify API.",
    tagline:
      "A custom Shopify storefront built on Liquid.",
    overview:
      "A customized Shopify storefront developed for an e-commerce business, combining Shopify's platform capabilities with custom Liquid templates, frontend styling, JavaScript interactions, and API integration.",
    role: "Shopify Developer",
    type: "Shopify E-Commerce",
    year: "2024",
    link: "https://sarabegypt.myshopify.com/",
    github: "https://github.com/sayedmohamedd/sarab",
    image: "/projects/sarab.jpg",
    cardImage: "/projects/cards/sarab.jpg",
    live: false,
    tech: ["Shopify Liquid", "HTML", "CSS", "JavaScript", "Shopify API"],
    features: [
      "Custom Shopify storefront",
      "Shopify Liquid customization",
      "Responsive e-commerce interface",
      "Custom frontend styling",
      "JavaScript interactions",
      "Shopify API integration",
    ],
  },
  {
    name: "TEDx",
    slug: "tedx",
    description:
      "TEDx Beni Suef Event Website 2022 built with HTML, CSS, and JavaScript.",
    tagline:
      "The event site for TEDx Beni Suef 2022.",
    overview:
      "An event website created for TEDx Beni Suef 2022 to present event information, speakers, and content through a responsive and visually engaging frontend.",
    role: "Frontend Developer",
    type: "Event Website",
    year: "2022",
    link: "https://sayedmohamedd.github.io/TEDx/",
    github: "https://github.com/sayedmohamedd/TEDx",
    image: "/projects/tedx.png",
    cardImage: "/projects/cards/tedx.png",
    live: true,
    tech: ["HTML", "CSS", "JavaScript"],
    features: [
      "Event information pages",
      "Responsive design",
      "Speaker and event sections",
      "Interactive frontend elements",
      "Mobile-friendly layout",
    ],
  },

  // Hidden from the grid on purpose: these three are older practice projects and
  // they were pulling attention away from the current full-stack work. They are
  // commented out instead of deleted, so restoring any of them is just removing
  // the comment markers around its object.
  /*
  {
    name: "Angular Dashboard",
    slug: "angular-dashboard",
    description:
      "A modern Angular dashboard with real-time data visualization and interactive components.",
    overview:
      "A dashboard interface built with Angular to practice component-driven application architecture, data visualization, and interactive dashboard experiences.",
    role: "Frontend Developer",
    type: "Admin Dashboard",
    year: "2025",
    link: "https://angular-task-xi-two.vercel.app",
    github: "https://github.com/sayedmohamedd/angular-task",
    image: "/projects/angular-dashboard.jpg",
    tech: ["Angular", "TypeScript", "Tailwind CSS"],
    features: [
      "Responsive dashboard layout",
      "Interactive components",
      "Data visualization",
      "Reusable Angular components",
      "Responsive tables and UI elements",
    ],
  },
  {
    name: "Social App",
    slug: "social-media",
    description:
      "A responsive social media frontend built with pure HTML, CSS, and JavaScript.",
    overview:
      "A frontend social media interface built without frameworks, focusing on responsive layouts, reusable UI patterns, and core frontend development fundamentals.",
    role: "Frontend Developer",
    type: "Frontend Web Application",
    year: "2023",
    link: "https://sayedmohamedd.github.io/social",
    github: "https://github.com/sayedmuhammedd/social",
    image: "/projects/social.png",
    tech: ["HTML", "CSS", "JavaScript"],
    features: [
      "Responsive social media interface",
      "Pure HTML, CSS, and JavaScript",
      "Responsive layouts",
      "Interactive frontend components",
      "Mobile-friendly design",
    ],
  },
  {
    name: "MERN Social App",
    slug: "mern-social-app",
    description:
      "A full-stack social media application built using the MERN stack.",
    overview:
      "A full-stack social media application developed with MongoDB, Express.js, React, and Node.js, covering both frontend and backend application development.",
    role: "Full Stack Developer",
    type: "Full Stack Web Application",
    year: "2024",
    link: "https://full-stack-social-app.vercel.app/",
    github: "https://github.com/sayedmohamedd/mern-social-app",
    image: "/projects/mern-social-app.png",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    features: [
      "User authentication",
      "Social posts",
      "User profiles",
      "Frontend and backend integration",
      "REST API architecture",
      "MongoDB data management",
      "Responsive React interface",
    ],
  },
  */
];

export const media = {
  linkedin: "https://www.linkedin.com/in/sayed-mohamed-680b491b8/",
  facebook: "https://www.facebook.com/sayed.muhammed.54922/",
  github: "https://github.com/sayedmohamedd",
  hackerrank: "https://www.hackerrank.com/profile/sayedmohamed1231",
  whatsapp: "https://wa.link/y3fr66",
  instagram: "https://www.instagram.com/_sayedmuhammed",
};

// Work history, stated the way the CV states it: current roles, newest first.
export type Experience = {
  role: string;
  company?: string;
  period: string;
  summary: string;
};

export const experience: Experience[] = [
  {
    role: "Full Stack JavaScript Instructor",
    company: "AMIT",
    period: "October 2026 – Present",
    summary:
      "Deliver structured Full-Stack JavaScript training across frontend and backend technologies, and review technical scripts, learning materials and recorded lessons for clarity and technical accuracy.",
  },
  {
    role: "Freelance Full Stack Developer",
    period: "2023 – Present",
    summary:
      "Delivered 3 paid client projects end to end, from requirements gathering and system design through implementation and deployment to Vercel.",
  },
  {
    role: "React Developer",
    company: "INT",
    period: "July 2022 – September 2022",
    summary:
      "Built responsive React.js and Next.js interfaces with reusable components, Tailwind CSS and Framer Motion, and handled API data fetching and caching with TanStack React Query.",
  },
  {
    role: "Frontend Intern",
    company: "ITI (Information Technology Institute)",
    period: "2023",
    summary:
      "Worked with HTML, CSS, JavaScript, React, Bootstrap and Tailwind CSS.",
  },
];

export const navbar_sections = [
  { id: "#projects", name: "Projects" },
  { id: "#about", name: "About" },
  { id: "#experience", name: "Experience" },
  { id: "#skills", name: "Skills" },
  { id: "#services", name: "Services" },
  { id: "#contact", name: "Contact Us" },
];

// {
//   name: "Portfolio",
//   slug: "portfolio",
//   description:
//     "old Portfolio to show the difference and progress with Technologies (React.js, Pure CSS)",
//   image: "./projects/portfolio.png",
//   tech: ["React.js", "CSS"],
//   link: "https://sayedmohamedd.github.io/Portfolio/",
//   github: "https://github.com/sayedmohamedd/Portfolio",
// },

// {
//   name: "Quiz App",
//   slug: "quiz-app",
//   description:
//     "Simple Quiz App with Result Table with MERN Stack Technologies",
//   tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
//   image: "./projects/quiz-app.jpeg",
//   link: "https://simple-quiz-application.vercel.app/",
//   github: "https://github.com/sayedmohamedd/quiz-app",
// },
