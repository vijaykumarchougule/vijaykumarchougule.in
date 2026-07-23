import { Award, BriefcaseBusiness, UserRound } from "lucide-react";
import SectionHeader from "../components/ui/SectionHeader";
import { siteConfig } from "../config/siteConfig";

function About() {
  return (
    <section id="about" className="section section-padding">
      <SectionHeader
        eyebrow="About Me"
        title="Real developer. Real support. Practical solutions."
        description="I focus on useful software, clean communication and long-term support."
      />

      <div className="about-layout">
        <div className="about-story card">
          <UserRound size={34} />
          <h3>Who I am</h3>
          <p>
            I am {siteConfig.name}, a Senior Software Engineer from India.
            I work on real-world development and support problems. I help people,
            businesses and brands go online with proper websites, backend setup,
            hosting and support.
          </p>
        </div>

        <div className="about-mini card">
          <BriefcaseBusiness size={32} />
          <h3>Freelance Work</h3>
          <p>Websites,Java, Python, PHP backend, hosting, domain setup, support and app development.</p>
        </div>

        <div className="about-mini card">
          <Award size={32} />
          <h3>Approach</h3>
          <p>Simple design, reliable code, clear communication and useful results.</p>
        </div>
      </div>

      <div className="stats-grid">
        <div><strong>Senior</strong><span>Software Engineer</span></div>
        <div><strong>React</strong><span>Frontend Development</span></div>
        <div><strong>Java • Python • PHP</strong><span>Backend Development</span></div>
        <div><strong>Cloud Hosting</strong><span>Hosting Support</span></div>
      </div>
    </section>
  );
}

export default About;
