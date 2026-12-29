"use client";
// hooks
import { useEffect, useState } from "react";
import { useRef } from "react";
import { track } from "@vercel/analytics";

// Icons
import { AiOutlineUnorderedList, AiOutlineClose } from "react-icons/ai";
import { navbar_sections } from "../utlis/data";

const CV_PATH = "/Sayed Mohamed Sayed - Full-Stack Developer.pdf";

const Nav = () => {
  const [openDrawer, setOpenDrawer] = useState(false);
  const navBar = useRef(null);

  const [navTag, setNavTag] = useState("#about");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY >= 200) {
        navBar.current?.classList.remove("-translate-y-full");
      } else {
        navBar.current?.classList.add("-translate-y-full");
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // close the drawer with Escape and lock the page behind it
  useEffect(() => {
    if (!openDrawer) return;

    const handleKey = (event) => {
      if (event.key === "Escape") setOpenDrawer(false);
    };

    const previousOverflow = document.body.style.overflow;
    const previousPadding = document.body.style.paddingRight;
    // lock the page without letting the scrollbar disappear, otherwise the
    // whole layout shifts sideways the moment the drawer opens
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPadding;
      window.removeEventListener("keydown", handleKey);
    };
  }, [openDrawer]);

  const closeDrawer = () => setOpenDrawer(false);

  return (
    <>
      <nav
        className={`fixed top-0 z-20 -translate-y-full w-full duration-150 ease-in opacity-90 bg-dark`}
        ref={navBar}
      >
        <div className="container relative mx-auto flex justify-between items-center px-5 py-1 h-full text-white">
          <div>
            <h1 className="text-center text-xl font-semibold">
              <a href="#home">
                Sayed<span className="text-primary"> Mohamed</span>
              </a>
            </h1>
            <p className="text-lg">Full Stack Developer</p>
          </div>

          <nav
            aria-label="Primary navigation"
            className="hidden shrink-0 items-center gap-3 md:flex lg:gap-4"
          >
            {["#projects", "#about", "#experience", "#skills", "#services", "#contact"].map((href) => {
              const section = navbar_sections.find((el) => el.id === href);
              if (!section) return null;

              return (
                <a
                  key={href}
                  href={href}
                  className="whitespace-nowrap text-xs font-medium text-gray-200 transition-colors hover:text-primary lg:text-sm"
                >
                  {href === "#contact" ? "Contact" : section.name}
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={openDrawer}
            aria-controls="side-drawer"
            onClick={() => setOpenDrawer(true)}
            className="flex items-center gap-2 rounded-xl border border-white/15 px-3 py-2 text-white transition-all duration-300 hover:border-primary hover:text-primary md:hidden"
          >
            <AiOutlineUnorderedList className="text-2xl" />
            <span className="hidden sm:inline text-sm font-medium">Menu</span>
          </button>
        </div>
      </nav>

      {/* backdrop */}
      <div
        onClick={closeDrawer}
        aria-hidden="true"
        className={`fixed inset-0 z-[55] bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          openDrawer ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* side drawer */}
      <aside
        id="side-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className={`fixed top-0 right-0 z-[60] flex h-full w-[86vw] max-w-sm flex-col bg-dark text-white shadow-2xl shadow-black/50 border-l border-white/10 transition-transform duration-300 ease-out ${
          openDrawer ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <div>
            <p className="text-xl font-semibold">
              Sayed<span className="text-primary"> Mohamed</span>
            </p>
            <p className="text-sm text-gray-400">Full Stack Developer</p>
          </div>

          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={closeDrawer}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 transition-all duration-300 hover:border-primary hover:text-primary"
          >
            <AiOutlineClose className="text-xl" />
          </button>
        </div>

        <ul className="flex flex-1 flex-col gap-1 overflow-y-auto px-4 py-6">
          {navbar_sections.map((el, index) => (
            <li key={el.id}>
              <a
                href={el.id}
                onClick={() => {
                  setNavTag(el.id);
                  closeDrawer();
                }}
                className={`group flex items-center gap-4 rounded-xl px-3 py-3 text-lg font-medium transition-all duration-200 hover:bg-white/5 hover:text-primary ${
                  navTag === el.id ? "text-primary" : "text-gray-200"
                }`}
              >
                <span className="text-xs font-semibold tracking-widest text-primary/70">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {el.name}
              </a>
            </li>
          ))}
        </ul>

        <div className="border-t border-white/10 p-4">
          <a
            onClick={() => track("Resume Download")}
            href={CV_PATH}
            download
            className="btn w-full"
          >
            Resume
          </a>
        </div>
      </aside>
    </>
  );
};

export default Nav;
