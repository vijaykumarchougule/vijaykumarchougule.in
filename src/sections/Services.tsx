import { motion } from "framer-motion";
import SectionHeader from "../components/ui/SectionHeader";
import { services } from "../data/services";

function Services() {
  return (
    <section id="services" className="section section-padding soft-section">
      <SectionHeader
        eyebrow="Services"
        title="Freelance services I provide"
        description="Website, backend, hosting, app development and support services for real business needs."
        center
      />

      <div className="service-grid">
        {services.map((service, index) => (
          <motion.div
            className="service-card card"
            key={service.title}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.04 }}
            viewport={{ once: true }}
          >
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Services;
