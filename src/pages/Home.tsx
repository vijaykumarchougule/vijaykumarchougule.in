import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Hero from "../sections/Hero";
import About from "../sections/About";
import Services from "../sections/Services";
import Skills from "../sections/Skills";
import Experience from "../sections/Experience";
import Projects from "../sections/Projects";
import TalkWithMe from "../sections/TalkWithMe";
import Contact from "../sections/Contact";

function Home() {
  return (
    <div className="site-wrapper">
      <Navbar />

      <main>
        <Hero />
        <About />
        <Services />
        <Skills />
        <Experience />
        <Projects />
        <TalkWithMe />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default Home;
