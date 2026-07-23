import SectionHeader from "../components/ui/SectionHeader";
import { timeline } from "../data/timeline";

function Experience() {
  return (
    <section id="experience" className="section section-padding soft-section">
      <SectionHeader
        eyebrow="Experience"
        title="Professional journey"
        center
      />

      <div className="timeline">
        {timeline.map((item, index) => (
          <div className="timeline-item" key={item.title}>
            <div className="timeline-number">{index + 1}</div>

            <div className="timeline-content card">
              <p>{item.subtitle}</p>
              <h3>{item.title}</h3>
              <span>{item.description}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;
