export const services = [
  {
    title: "Frontend Development",
    description:
      "Modern, responsive, and interactive web applications using React.js, Next.js, TypeScript, Tailwind CSS, Redux Toolkit, Zustand, and Framer Motion, with a strong focus on performance, responsive design, accessibility, and clean UI.",
  },
  {
    title: "Backend Development",
    description:
      "Scalable backend applications and RESTful APIs using Node.js, Express.js, NestJS, Prisma, PostgreSQL, MongoDB, and MySQL, with authentication, authorization, validation, error handling, and database integration.",
  },
  {
    title: "Full Stack Web Development",
    description:
      "Complete full-stack web applications using modern frontend and backend technologies, including Next.js, React.js, Node.js, NestJS, PostgreSQL, MongoDB, Prisma, and REST APIs.",
  },
  {
    title: "E-Commerce Development",
    description:
      "Custom e-commerce applications with product management, search and filtering, shopping carts, authentication, orders, payments, and responsive user experiences.",
  },
  {
    title: "Shopify Development",
    description:
      "Custom Shopify storefronts and e-commerce experiences using Shopify Liquid, HTML, CSS, JavaScript, and Shopify APIs.",
  },
  {
    title: "API & Third-Party Integration",
    description:
      "Integration of REST APIs and third-party services such as payment gateways, Cloudinary, email services, authentication providers, and real-time communication using Socket.io.",
  },
];

export const skills = [
  // Frontend
  {
    name: "HTML5",
    icon: "🌐",
    category: "Frontend",
  },
  {
    name: "CSS3",
    icon: "🎨",
    category: "Frontend",
  },
  {
    name: "JavaScript",
    icon: "⚡",
    category: "Frontend",
  },
  {
    name: "TypeScript",
    icon: "🔷",
    category: "Frontend",
  },
  {
    name: "React.js",
    icon: "⚛",
    category: "Frontend",
  },

  // Frameworks
  {
    name: "Next.js",
    icon: "▲",
    category: "Framework",
  },
  {
    name: "NestJS",
    icon: "🐱",
    category: "Framework",
  },

  // State Management
  {
    name: "Redux Toolkit",
    icon: "🛠",
    category: "State Management",
  },
  {
    name: "Zustand",
    icon: "🐻",
    category: "State Management",
  },

  // Styling & UI
  {
    name: "Tailwind CSS",
    icon: "💨",
    category: "Styling",
  },
  {
    name: "Framer Motion",
    icon: "🎬",
    category: "Animation",
  },

  // Backend
  {
    name: "Node.js",
    icon: "🟢",
    category: "Backend",
  },
  {
    name: "Express.js",
    icon: "🚀",
    category: "Backend",
  },
  {
    name: "REST API",
    icon: "🔌",
    category: "Backend",
  },
  {
    name: "Socket.io",
    icon: "🔄",
    category: "Backend",
  },

  // Authentication
  {
    name: "JWT",
    icon: "🔐",
    category: "Authentication",
  },
  {
    name: "OAuth",
    icon: "🔑",
    category: "Authentication",
  },

  // Database
  {
    name: "MongoDB",
    icon: "🍃",
    category: "Database",
  },
  {
    name: "PostgreSQL",
    icon: "🐘",
    category: "Database",
  },
  {
    name: "MySQL",
    icon: "🗄",
    category: "Database",
  },
  {
    name: "Prisma",
    icon: "◼",
    category: "Database",
  },

  // API & Data Fetching
  {
    name: "Axios",
    icon: "📡",
    category: "Tools",
  },
  {
    name: "React Query",
    icon: "🔄",
    category: "Tools",
  },

  // Cloud & Services
  {
    name: "Cloudinary",
    icon: "☁️",
    category: "Tools",
  },

  // Tools
  {
    name: "Git",
    icon: "📦",
    category: "Tools",
  },
  {
    name: "GitHub",
    icon: "🐙",
    category: "Tools",
  },
  {
    name: "Vercel",
    icon: "▲",
    category: "Tools",
  },
  {
    name: "Python",
    icon: "🐍",
    category: "Tools",
  },

  // Design
  {
    name: "Figma",
    icon: "🎯",
    category: "Design",
  },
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
  tech: string[];
  features: string[];
};

export const projects: Project[] = [
  {
    name: "EduCore",
    slug: "educore",
    description:
      "A full-stack e-learning marketplace built from scratch where students can discover and enroll in courses, instructors can create and manage complete learning content, and administrators can manage the entire platform. The platform includes JWT authentication with role-based access control, course creation and approval workflows, sections and lessons, video content, quizzes, assignments, learning progress tracking, reviews, payments, enrollments, instructor wallets, transactions, refunds, withdrawals, and administrative dashboards. Built with Next.js 16, NestJS, PostgreSQL, Prisma ORM, Tailwind CSS, and Zustand.",
    overview:
      "EduCore is a complete teacher-focused e-learning marketplace designed around three main roles: students, instructors, and administrators. The platform handles the full lifecycle of courses, from instructor creation and administrative approval to student enrollment, learning progress, payments, and instructor earnings.",
    role: "Full Stack Developer",
    type: "Full Stack Web Application",
    year: "2026",
    link: "https://educore-platform-client.vercel.app/",
    github: "https://github.com/sayedmohamedd/educore-platform",
    image: "/projects/educore.png",
    tech: [
      "Next.js",
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Tailwind CSS",
      "Zustand",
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
    name: "Video Editor Portfolio",
    slug: "video-editor-portfolio",
    description:
      "A cinematic portfolio website and custom content management system built for a video editor and creative professional. The public website showcases video projects, services, featured work, and an immersive video-first hero experience, while the private dashboard provides full content management for works, services, and website content. Includes Supabase authentication, PostgreSQL data management, Cloudinary video uploads, signed media uploads, CRUD operations, project statistics, featured works, service management, and a custom HUD-inspired admin interface. Built with Next.js, TypeScript, Supabase, Cloudinary, Tailwind CSS, and Lucide.",
    overview:
      "A custom portfolio platform combining a cinematic public-facing website with a private CMS. The system allows the owner to manage portfolio works and services without modifying the website code.",
    role: "Full Stack Developer",
    type: "Portfolio + CMS",
    year: "2026",
    link: "https://yasser-alpha.vercel.app/",
    github: "https://github.com/sayedmohamedd/yasser_portfolio",
    image: "/projects/video-editor-portfolio.png",
    tech: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Cloudinary",
      "Tailwind CSS",
      "Lucide",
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
      "Responsive cinematic portfolio website",
    ],
  },
  {
    name: "Mountain Matrix",
    slug: "mountain-matrix",
    description:
      "Designed and developed a sleek, conversion-focused landing page for Mountain Matrix, a company that provides high-quality leads and appointment setting for roofing, solar, and home improvement businesses. Built with Next.js 15, Tailwind CSS v4, and Framer Motion, delivering excellent performance and a premium user experience.",
    overview:
      "A conversion-focused landing page built from scratch for a lead generation and appointment-setting company serving home improvement businesses. The design focuses on clear messaging, strong visual hierarchy, animations, and conversion-oriented sections.",
    role: "Frontend Developer",
    type: "Landing Page",
    year: "2025",
    link: "https://mountains-matrix-s.vercel.app/",
    github: "https://github.com/sayedmohamedd/mountain-matrix",
    image: "/projects/mountain-matrix.png",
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
    overview:
      "A modern company website built for a programming startup, focusing on presenting services and company information through a clean, responsive, and interactive experience.",
    role: "Frontend Developer",
    type: "Company Website",
    year: "2024",
    link: "https://int-firm.com/",
    github: "https://github.com/sayedmohamedd/int",
    image: "/projects/int.png",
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
    overview:
      "A full-stack e-commerce application built around a product catalog and shopping experience. The project includes both the customer-facing store and backend services for managing products and orders.",
    role: "Full Stack Developer",
    type: "E-Commerce Platform",
    year: "2024",
    link: "https://mashro3.vercel.app/",
    github: "https://github.com/sayedmohamedd/mashro3",
    image: "/projects/e-commerce.png",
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
    overview:
      "A customized Shopify storefront developed for an e-commerce business, combining Shopify's platform capabilities with custom Liquid templates, frontend styling, JavaScript interactions, and API integration.",
    role: "Shopify Developer",
    type: "Shopify E-Commerce",
    year: "2024",
    link: "https://sarabegypt.myshopify.com/",
    github: "https://github.com/sayedmohamedd/sarab",
    image: "/projects/sarab.jpg",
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
    name: "TEDx",
    slug: "tedx",
    description:
      "TEDx Beni Suef Event Website 2022 built with HTML, CSS, and JavaScript.",
    overview:
      "An event website created for TEDx Beni Suef 2022 to present event information, speakers, and content through a responsive and visually engaging frontend.",
    role: "Frontend Developer",
    type: "Event Website",
    year: "2022",
    link: "https://sayedmohamedd.github.io/TEDx/",
    github: "https://github.com/sayedmohamedd/TEDx",
    image: "/projects/tedx.png",
    tech: ["HTML", "CSS", "JavaScript"],
    features: [
      "Event information pages",
      "Responsive design",
      "Speaker and event sections",
      "Interactive frontend elements",
      "Mobile-friendly layout",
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
];

export const media = {
  linkedin: "https://www.linkedin.com/in/sayed-mohamed-680b491b8/",
  facebook: "https://www.facebook.com/sayed.muhammed.54922/",
  github: "https://github.com/sayedmohamedd",
  hackerrank: "https://www.hackerrank.com/profile/sayedmohamed1231",
  whatsapp: "https://wa.link/y3fr66",
  instagram: "https://www.instagram.com/_sayedmuhammed",
};

export const navbar_sections = [
  { id: "#about", name: "About" },
  { id: "#services", name: "Services" },
  { id: "#projects", name: "Projects" },
  { id: "#skills", name: "Skills" },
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
