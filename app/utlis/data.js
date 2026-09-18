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

export const projects = [
  {
    name: "EduCore",
    slug: "educore",
    description:
      "A full-stack e-learning marketplace built from scratch where students can discover and enroll in courses, instructors can create and manage complete learning content, and administrators can manage the entire platform. The platform includes JWT authentication with role-based access control, course creation and approval workflows, sections and lessons, video content, quizzes, assignments, learning progress tracking, reviews, payments, enrollments, instructor wallets, transactions, refunds, withdrawals, and administrative dashboards. Built with Next.js 16, NestJS, PostgreSQL, Prisma ORM, Tailwind CSS, and Zustand.",
    link: "https://educore-platform-client.vercel.app/",
    github: "https://github.com/sayedmohamedd/educore-platform",
    image: "./projects/educore.png",
    tech: [
      "Next.js",
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Tailwind CSS",
      "Zustand",
    ],
  },
  {
    name: "Video Editor Portfolio",
    slug: "video-editor-portfolio",
    description:
      "A cinematic portfolio website and custom content management system built for a video editor and creative professional. The public website showcases video projects, services, featured work, and an immersive video-first hero experience, while the private dashboard provides full content management for works, services, and website content. Includes Supabase authentication, PostgreSQL data management, Cloudinary video uploads, signed media uploads, CRUD operations, project statistics, featured works, service management, and a custom HUD-inspired admin interface. Built with Next.js, TypeScript, Supabase, Cloudinary, Tailwind CSS, and Lucide.",
    link: "https://yasser-alpha.vercel.app/",
    github: "https://github.com/sayedmohamedd/yasser_portfolio",
    image: "./projects/video-editor-portfolio.png",
    tech: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Cloudinary",
      "Tailwind CSS",
      "Lucide",
    ],
  },
  {
    name: "Mountain Matrix",
    slug: "mountian-matrix",
    description:
      "Designed and developed a sleek, conversion-focused landing page for Mountain Matrix, a company that provides high-quality leads and appointment setting for roofing, solar, and home improvement businesses. Built with Next.js 15, Tailwind CSS v4, and Framer Motion, delivering excellent performance and a premium user experience.",
    link: "https://mountains-matrix-s.vercel.app/",
    github: "https://github.com/sayedmohamedd/mountain-matrix",
    image: "./projects/mountain-matrix.png",
    tech: ["Next.js", "Tailwind.css", "Framer Motion"],
  },
  {
    name: "INT",
    slug: "int",
    description:
      "Startup Programming Company Website with Technologies (Next.js, Tailwind.css, Framer Motion, React Query)",
    tech: ["Next.js", "Tailwind.css", "Framer Motion", "React Query"],
    image: "./projects/int.png",
    link: "https://int-firm.com/",
    github: "https://github.com/sayedmohamedd/int",
  },
  {
    name: "Mashro3",
    slug: "mashro3",
    description:
      "A complete online store built with React.js and Redux. Features include shopping cart management, product filtering & search, product details, offers section, and a responsive UI using Tailwind CSS.",
    link: "https://mashro3.vercel.app/",
    image: "./projects/e-commerce.png",
    github: "https://github.com/sayedmohamedd/mashro3",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
  },
  {
    name: "Angular Dashbaord",
    slug: "angular-dashboard",
    description:
      "A modern Angular dashboard with real-time data visualization and interactive components.",
    link: "https://angular-task-xi-two.vercel.app",
    image: "./projects/angular-dashboard.jpg",
    github: "https://github.com/sayedmohamedd/angular-task",
    tech: ["Angular", "TypeScript", "Tailwind CSS"],
  },
  {
    name: "Social App",
    slug: "social-media",
    description:
      "Responsive Front End Social with pure technologies (HTML, CSS, JavaScript)",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "./projects/social.png",
    link: "https://sayedmohamedd.github.io/social",
    github: "https://github.com/sayedmuhammedd/social",
  },
  {
    name: "Quiz App",
    slug: "quiz-app",
    description:
      "Simple Quiz App with Result Table with MERN Stack Technologies",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    image: "./projects/quiz-app.jpeg",
    link: "https://simple-quiz-application.vercel.app/",
    github: "https://github.com/sayedmohamedd/quiz-app",
  },
  {
    name: "TEDx",
    slug: "tedx",
    description:
      "TEDx Banisuef Event Website 2022 with pure technologies (HTML, CSS, JavaScript)",
    image: "./projects/tedx.png",
    tech: ["HTML", "CSS", "JavaScript"],
    link: "https://sayedmohamedd.github.io/TEDx/",
    github: "https://github.com/sayedmohamedd/TEDx",
  },
  {
    name: "Portfolio",
    slug: "portfolio",
    description:
      "old Portfolio to show the difference and progress with Technologies (React.js, Pure CSS)",
    image: "./projects/portfolio.png",
    tech: ["React.js", "CSS"],
    link: "https://sayedmohamedd.github.io/Portfolio/",
    github: "https://github.com/sayedmohamedd/Portfolio",
  },
  {
    name: "MERN Social App",
    slug: "mern-social-app",
    description: "Full Stack Social App with MERN Technologies",
    image: "./projects/mern-social-app.png",
    link: "https://full-stack-social-app.vercel.app/",
    github: "https://github.com/sayedmohamedd/mern-social-app",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
  },
  {
    name: "Sarab E-Commerce",
    slug: "sarab-e-commerce",
    description:
      "Shopify E-Commerce Website with Shopify Liquid, HTML, CSS, JavaScript, and Shopify API",
    link: "https://sarabegypt.myshopify.com/",
    github: "https://github.com/sayedmohamedd/sarab",
    image: "./projects/sarab.PNG" || "./projects/sarab.png",
    tech: ["Shopify Liquid", "HTML", "CSS", "JavaScript", "Shopify API"],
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
