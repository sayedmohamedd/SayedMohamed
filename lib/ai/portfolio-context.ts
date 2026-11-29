import { media, projects, services, skills } from "@/app/utlis/data";

export const VERIFIED_PROFILE = {
  name: "Sayed Mohamed",
  title: "Full Stack Developer (MERN Stack, Next.js, NestJS, Shopify)",
  experience: "2+ years",
  availability:
    "Currently available for job opportunities and freelance projects.",
  locationAndWorkPreferences:
    "Open to onsite and remote opportunities in Egypt and remote opportunities internationally.",
  summary:
    "Full Stack MERN Developer with experience building scalable web applications using React, Next.js, Node.js, Express, NestJS, PostgreSQL, Prisma, and MongoDB. Focused on performance, clean architecture, modern UI, and great user experience.",
  contact: {
    email: "sayedmohamedsayed026@gmail.com",
    phone: "+20 110 212 8186",
    whatsapp: media.whatsapp,
    linkedin: "https://www.linkedin.com/in/sayed-mohamed-680b491b8/",
    github: "https://github.com/sayedmohamedd",
    hackerrank: media.hackerrank,
    facebook: media.facebook,
    instagram: media.instagram,
    resumePath: "/Sayed Mohamed Sayed - Full Stack Developer.pdf",
  },
} as const;

/**
 * Formats the live portfolio data from `app/utlis/data.ts` and verified profile
 * details into a compact, structured reference string for the server-side prompt.
 */
export function buildPortfolioContext(): string {
  const skillsByCategory = skills.reduce<Record<string, string[]>>(
    (acc, skill) => {
      const category = skill.category || "Other";
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(skill.name);
      return acc;
    },
    {},
  );

  const formattedSkills = Object.entries(skillsByCategory)
    .map(([category, items]) => `- ${category}: ${items.join(", ")}`)
    .join("\n");

  const formattedServices = services
    .map((service) => `- ${service.title}: ${service.description}`)
    .join("\n");

  const formattedProjects = projects
    .map((project) => {
      const meta = [
        project.type,
        project.role,
        project.year,
      ]
        .filter(Boolean)
        .join(" | ");
      const links = [
        project.link ? `Live: ${project.link}` : null,
        project.github ? `GitHub: ${project.github}` : null,
      ]
        .filter(Boolean)
        .join(" | ");

      return [
        `- ${project.name}${meta ? ` (${meta})` : ""}`,
        `  Summary: ${project.overview || project.description}`,
        `  Tech: ${project.tech.join(", ")}`,
        `  Key Features: ${project.features.slice(0, 6).join("; ")}`,
        links ? `  Links: ${links}` : null,
      ]
        .filter(Boolean)
        .join("\n");
    })
    .join("\n\n");

  return `
=== PROFILE ===
Name: ${VERIFIED_PROFILE.name}
Title: ${VERIFIED_PROFILE.title}
Experience: ${VERIFIED_PROFILE.experience}
Availability: ${VERIFIED_PROFILE.availability}
Work Preferences: ${VERIFIED_PROFILE.locationAndWorkPreferences}
Summary: ${VERIFIED_PROFILE.summary}

=== CONTACT & LINKS ===
Email: ${VERIFIED_PROFILE.contact.email}
Phone / WhatsApp: ${VERIFIED_PROFILE.contact.phone} (${VERIFIED_PROFILE.contact.whatsapp})
LinkedIn: ${VERIFIED_PROFILE.contact.linkedin}
GitHub: ${VERIFIED_PROFILE.contact.github}
HackerRank: ${VERIFIED_PROFILE.contact.hackerrank}
CV / Resume: Available for download on the portfolio website (${VERIFIED_PROFILE.contact.resumePath})
Contact Form: Available in the Contact section (#contact) of the portfolio.

=== SERVICES ===
${formattedServices}

=== SKILLS ===
${formattedSkills}

=== PROJECTS (${projects.length} featured projects) ===
${formattedProjects}
`.trim();
}
