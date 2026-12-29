import { experience } from "@/app/utlis/data";

const Experience = () => {
  return (
    <section id="experience">
      <div className="container mx-auto px-5 py-20">
        <h2 className="text-4xl font-medium border-l-8 px-3 mb-12 border-primary text-white">
          Experience
        </h2>

        <div className="grid grid-cols-1 gap-6">
          {experience.map((job) => (
            <div
              key={job.role}
              className="
                rounded-2xl
                border
                border-white/10
                bg-white/5
                backdrop-blur-md
                p-6
                transition-all
                duration-300
                hover:border-primary
              "
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <h3 className="text-xl font-semibold text-white">
                  {job.role}
                  {job.company && (
                    <span className="text-primary"> · {job.company}</span>
                  )}
                </h3>
                <p className="whitespace-nowrap text-sm font-medium text-gray-300">
                  {job.period}
                </p>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-gray-300">
                {job.summary}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
