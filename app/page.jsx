// components
import About from "./components/About/About";
import Experience from "./components/Experience/Experience";
import Services from "./components/Services/Services";
import Skills from "./components/Skills/Skills";
import Projects from "./components/Projects/Projects";
import Contact from "./components/ContactForm/Contact";
import Header from "./components/Header/Header";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <Header />
      <Projects />
      <About />
      <Experience />
      <Skills />
      <Services />
      <Contact />
    </>
  );
}
