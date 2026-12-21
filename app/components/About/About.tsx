import { BiLogoGmail } from "react-icons/bi";
import { BsFillTelephoneFill } from "react-icons/bs";

const About = () => {
  return (
    <section id="about">
      <div className="container mx-auto px-8 py-20 grid lg:grid-cols-2 gap-16 items-center">
        {/* Content */}
        <div className="text-white">
          <h2 className="text-4xl font-medium border-l-8 px-3 mb-8 border-primary">
            About
          </h2>
          <p className="text-2xl mb-5">
            I am a{" "}
            <span className="text-primary">Full Stack Developer</span>
          </p>
          <p className="leading-8 text-gray-300">
            Full Stack Developer with experience building production web
            applications using TypeScript, Next.js, Node.js, NestJS, PostgreSQL
            and Prisma. I enjoy transforming ideas into high-performance products
            with clean architecture, modern UI, and great user experience.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-4 my-8">
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
              <h3 className="text-primary text-2xl font-bold">10+</h3>
              <p className="text-sm text-gray-300">Projects</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
              <h3 className="text-primary text-2xl font-bold">2+</h3>
              <p className="text-sm text-gray-300">Years</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center flex items-center justify-center">
              <h3 className="text-primary text-sm font-bold leading-tight">
                <span className="whitespace-nowrap">TypeScript /</span> NestJS
              </h3>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center flex items-center justify-center">
              <h3 className="text-primary text-sm font-bold leading-tight">PostgreSQL</h3>
            </div>
          </div>

          {/* CV Button */}
          <a
            href="./Sayed Mohamed Sayed - Full Stack Developer.pdf"
            download
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-primary text-white font-medium hover:scale-105 transition-all duration-300 mb-8"
          >
            Download CV
          </a>

          {/* Contact Cards */}
          <div className="flex items-stretch gap-3 md:gap-4">
            <div className="bg-white/5 border border-white/10 rounded-2xl px-3 py-4 md:p-5 hover:border-primary transition-all duration-300 flex flex-1 min-w-0 flex-col items-center gap-3">
              <BsFillTelephoneFill className="text-xl text-primary" />
              <h3 className="font-medium">Phone</h3>
              <p className="text-center text-gray-300 text-[12px] sm:text-sm md:text-base whitespace-nowrap">+20 110 212 8186</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl px-2 py-4 md:p-5 hover:border-primary transition-all duration-300 flex shrink-0 flex-col items-center gap-3">
              <BiLogoGmail className="text-2xl text-primary" />
              <h3 className="font-medium">Email</h3>
              <p className="text-center text-gray-300 tracking-tighter whitespace-nowrap text-[9px] sm:text-[10px] md:text-[11px] lg:text-[12px]">sayedmohamedsayed026@gmail.com</p>
            </div>
          </div>
        </div>

        {/* Photo slot: fixed square frame at every width. Variant B: the photo
            stays whole and dissolves into the section, a tight radial mask plus
            a bottom fade, with a light behind him and a soft shadow. */}
        <div data-about-photo className="relative w-full aspect-square">
          <div className="pointer-events-none absolute inset-0 blur-2xl bg-[radial-gradient(ellipse_56%_52%_at_50%_34%,rgba(255,255,255,0.22),rgba(187,64,92,0.20)_44%,transparent_74%)]" />
          <img
            src="/about-photo.jpg"
            alt="Sayed Mohamed"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-[50%_18%] drop-shadow-[0_18px_40px_rgba(0,0,0,0.75)] [mask-image:radial-gradient(ellipse_54%_60%_at_50%_40%,#000_30%,rgba(0,0,0,0.6)_58%,transparent_84%),linear-gradient(to_bottom,#000_64%,transparent_94%)] [-webkit-mask-image:radial-gradient(ellipse_54%_60%_at_50%_40%,#000_30%,rgba(0,0,0,0.6)_58%,transparent_84%),linear-gradient(to_bottom,#000_64%,transparent_94%)] [mask-composite:intersect] [-webkit-mask-composite:source-in]"
          />
        </div>
      </div>
    </section>
  );
};

export default About;
