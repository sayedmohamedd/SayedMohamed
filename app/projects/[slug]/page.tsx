import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BsArrowLeft,
  BsArrowRight,
  BsArrowUpRight,
  BsGithub,
  BsWhatsapp,
} from "react-icons/bs";

import { projects, media } from "@/app/utlis/data";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project?.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = await params;

  const project = projects.find((project) => project?.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found | Sayed Mohamed",
    };
  }

  return {
    title: `${project?.name} | Sayed Mohamed`,
    description: project?.description,
  };
}

const ProjectDetails = async ({ params }: { params: { slug: string } }) => {
  const { slug } = await params;

  const projectIndex = projects.findIndex((project) => project?.slug === slug);
  const project = projects[projectIndex];

  if (!project) {
    notFound();
  }

  const nextProject = projects[(projectIndex + 1) % projects.length];

  return (
    <main className="min-h-screen bg-dark text-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-dark/90 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-5 py-4 flex items-center justify-between">
          <Link href="/" className="text-xl font-semibold">
            Sayed<span className="ml-1.5 text-primary">Mo</span>
          </Link>

          <div className="flex items-center gap-4">
            <Link
              href="/#projects"
              className="flex items-center gap-2 text-gray-300 hover:text-primary transition-colors"
            >
              <BsArrowLeft />
              <span className="hidden sm:inline">Back to Projects</span>
            </Link>

            <a
              href={media.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 hover:border-primary hover:text-primary transition-all"
            >
              <BsWhatsapp />
              Let's Work Together
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="container mx-auto px-5 py-12 md:py-20">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Content */}
          <div>
            <p className="text-sm text-gray-500 mb-4">
              <Link href="/#projects" className="hover:text-primary">
                Projects
              </Link>
              <span className="mx-2">/</span>
              <span className="text-gray-400">{project?.name}</span>
            </p>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              {project?.name}
            </h1>

            <p className="text-gray-300 text-lg leading-8 max-w-2xl">
              {project?.description}
            </p>

            {/* Meta */}
            <div className="flex flex-wrap gap-2 mt-6">
              {project?.role && (
                <span className="px-3 py-1.5 rounded-full text-sm bg-primary/10 border border-primary/30 text-primary">
                  {project?.role}
                </span>
              )}
              {project?.type && (
                <span className="px-3 py-1.5 rounded-full text-sm bg-white/5 border border-white/10 text-gray-300">
                  {project?.type}
                </span>
              )}
              {project?.year && (
                <span className="px-3 py-1.5 rounded-full text-sm bg-white/5 border border-white/10 text-gray-300">
                  {project?.year}
                </span>
              )}
            </div>

            {/* Tech */}
            <div className="flex flex-wrap gap-2 mt-4">
              {project?.tech?.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-full text-sm bg-white/5 border border-white/10 text-gray-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-3 mt-8">
              {project?.link && (
                <a
                  href={project?.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-3 rounded-xl bg-primary text-white font-medium hover:scale-105 transition-all duration-300"
                >
                  Visit Live
                  <BsArrowUpRight />
                </a>
              )}

              {project?.github && (
                <a
                  href={project?.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-3 rounded-xl border border-white/10 bg-white/5 hover:border-primary hover:text-primary transition-all duration-300"
                >
                  <BsGithub />
                  View Source
                </a>
              )}
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-primary/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5">
              <img
                src={project?.image}
                alt={project?.name}
                className="w-full aspect-video object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Overview + info */}
      <section className="container mx-auto px-5 py-12 md:py-20">
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* Main Overview */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl md:text-4xl font-medium border-l-8 px-3 mb-8 border-primary">
              Project Overview
            </h2>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8">
              <p className="text-gray-300 leading-8">{project?.description}</p>

              {project?.overview && (
                <p className="text-gray-300 leading-8 mt-5">
                  {project?.overview}
                </p>
              )}
            </div>
          </div>

          {/* Project Info */}
          <div className="lg:sticky lg:top-24">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h3 className="text-xl font-semibold mb-6">Project Info</h3>

              <div className="space-y-5">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Project</p>
                  <p className="text-gray-200">{project?.name}</p>
                </div>

                {project?.role && (
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Role</p>
                    <p className="text-gray-200">{project?.role}</p>
                  </div>
                )}

                <div>
                  <p className="text-sm text-gray-500 mb-1">Technology</p>
                  <p className="text-gray-200">{project?.tech?.join(", ")}</p>
                </div>

                {project?.type && (
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Type</p>
                    <p className="text-gray-200">{project?.type}</p>
                  </div>
                )}

                {project?.year && (
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Year</p>
                    <p className="text-gray-200">{project?.year}</p>
                  </div>
                )}

                {project?.link && (
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Live</p>
                    <a
                      href={project?.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-primary hover:underline break-all"
                    >
                      {project?.link?.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                      <BsArrowUpRight className="shrink-0" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What I built */}
      {(project?.highlights?.length ?? 0) > 0 && (
        <section className="container mx-auto px-5 py-12 md:py-20">
          <h2 className="text-3xl md:text-4xl font-medium border-l-8 px-3 mb-10 border-primary">
            What I Built
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {project?.highlights?.map((highlight, index) => (
              <div
                key={index}
                className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:border-primary"
              >
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary" />

                <p className="text-gray-300 leading-7">{highlight}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Inside the build */}
      {(project?.sections?.length ?? 0) > 0 && (
        <section className="container mx-auto px-5 py-12 md:py-20">
          <h2 className="text-3xl md:text-4xl font-medium border-l-8 px-3 mb-10 border-primary">
            Inside the Build
          </h2>

          <div className="space-y-5">
            {project?.sections?.map((section, index) => (
              <div
                key={section.title}
                className="grid md:grid-cols-3 gap-4 md:gap-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8 transition-all duration-300 hover:border-primary"
              >
                <div className="flex items-start gap-3">
                  <span className="text-sm font-semibold text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-lg font-semibold text-white">
                    {section.title}
                  </h3>
                </div>

                <p className="md:col-span-2 text-gray-300 leading-8">
                  {section.body}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Features */}
      {(project?.features?.length ?? 0) > 0 && (
        <section className="container mx-auto px-5 py-12 md:py-20">
          <h2 className="text-3xl md:text-4xl font-medium border-l-8 px-3 mb-10 border-primary">
            Key Features
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {project?.features.map((feature, index) => (
              <div
                key={index}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:border-primary hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/10"
              >
                <div className="w-10 h-10 mb-4 flex items-center justify-center rounded-xl bg-primary/10 text-primary font-semibold group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <h3 className="text-lg font-semibold text-white">{feature}</h3>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Large Project Image */}
      <section className="container mx-auto px-5 py-12 md:py-20">
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5">
          <img
            src={project?.image}
            alt={`${project?.name} preview`}
            className="w-full object-cover"
            loading="lazy"
          />
        </div>
      </section>

      {/* Next project */}
      <section className="container mx-auto px-5 pb-12 md:pb-20">
        <Link
          href={`/projects/${nextProject?.slug}`}
          className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8 transition-all duration-300 hover:border-primary"
        >
          <div>
            <p className="text-sm text-gray-500 mb-1">Next project</p>
            <p className="text-xl md:text-2xl font-semibold group-hover:text-primary transition-colors">
              {nextProject?.name}
            </p>
          </div>

          <BsArrowRight className="text-2xl text-gray-400 group-hover:text-primary group-hover:translate-x-1 transition-all" />
        </Link>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-5 py-12 md:py-20">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 md:p-12 text-center">
          <div className="absolute inset-0 bg-primary/5 pointer-events-none" />

          <div className="relative">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Have a project in mind?
            </h2>

            <p className="text-gray-400 max-w-xl mx-auto leading-7">
              Let's build something fast, scalable, and well-designed together.
            </p>

            <div className="flex flex-wrap justify-center gap-3 mt-7">
              <a
                href={media.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-medium hover:scale-105 transition-all duration-300"
              >
                Let's Work Together
                <BsWhatsapp />
              </a>

              <Link
                href="/#projects"
                className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 hover:border-primary hover:text-primary transition-all duration-300"
              >
                <BsArrowLeft />
                More Projects
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ProjectDetails;
