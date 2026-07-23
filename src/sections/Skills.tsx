import SectionHeader from "../components/ui/SectionHeader";
import { skillGroups } from "../data/skills";

function Skills() {
  return (
    <section id="skills" className="section section-padding">
      <SectionHeader
        eyebrow="Skills"
        title="Technology areas"
      />

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div className="skill-card card" key={group.title}>
            <h3>{group.title}</h3>

            <div className="skill-tags">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
