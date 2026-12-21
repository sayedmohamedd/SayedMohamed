import Link from "next/link";

const Project = ({ project, featured = false }) => {
  const image = project?.cardImage || project?.image;
  const wideImage = project?.cardImageWide;

  return (
    <div
      className={`group relative flex w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 shadow-xl ${
        featured ? "lg:col-span-3" : ""
      }`}
    >
      {/* Image */}
      <div
        className={`relative w-full overflow-hidden ${
          featured ? "aspect-[16/10] lg:aspect-[12/5]" : "aspect-[16/10]"
        }`}
      >
        <img
          src={image}
          alt={project?.name}
          loading="lazy"
          className={`absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105 ${
            featured && wideImage ? "lg:hidden" : ""
          }`}
        />

        {/* Wide crop for the featured card, only where the card is full width */}
        {featured && wideImage && (
          <img
            src={wideImage}
            alt={project?.name}
            loading="lazy"
            className="absolute inset-0 hidden h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105 lg:block"
          />
        )}

        {/* Featured Badge */}
        {featured && (
          <div className="absolute top-4 left-4 z-10 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">
            Featured Project
          </div>
        )}

        {/* Live Badge */}
        {project?.live && (
          <div className="absolute top-4 right-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Live
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-bold text-white">{project?.name}</h3>

        {(project?.role || project?.year) && (
          <p className="mt-1 text-xs font-medium text-gray-400">
            {[project?.role, project?.year].filter(Boolean).join(" · ")}
          </p>
        )}

        <p className="mt-2 line-clamp-2 min-h-[2.5rem] text-sm leading-5 text-gray-300">
          {project?.tagline || project?.description}
        </p>

        {/* Tech Stack */}
        <div className="mt-3 flex flex-wrap gap-2">
          {project?.tech?.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/10 bg-white/10 px-2.5 py-1 text-[11px] text-gray-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="mt-4 flex gap-3 transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100">
          {project?.live && (
            <a
              href={project?.link}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-primary px-4 py-2 font-medium text-white transition hover:scale-105"
            >
              Visit Live
            </a>
          )}
          <Link
            href={`/projects/${project?.slug}`}
            className="rounded-lg border border-white/20 bg-white/10 px-4 py-2 transition hover:bg-white/20"
          >
            Case Study
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Project;
