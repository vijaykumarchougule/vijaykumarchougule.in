import {
  ArrowRight,
  BadgeCheck,
  Code2,
  Download,
  Mail,
  MapPin,
  MessageCircle,
  Sparkles
} from "lucide-react";
import { motion } from "framer-motion";
import VijayPhoto from "../assets/images/vijay-profile.jpg";
import { siteConfig } from "../config/siteConfig";
import Button from "../components/ui/Button";

function Hero() {
  return (
    <section id="home" className="hero section-padding">
      <motion.div
        className="hero-photo-wrap"
        initial={{ opacity: 0, y: 50, rotate: -4 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ duration: 0.85 }}
      >
        <div className="photo-card">
          <div className="photo-bg-shape shape-one"></div>
          <div className="photo-bg-shape shape-two"></div>

          <img src={VijayPhoto} alt="Vijaykumar Chougule" className="profile-photo" />

          <div className="photo-badge badge-top">
            <BadgeCheck size={18} />
            Senior Engineer
          </div>

          <div className="photo-badge badge-bottom">
            <Code2 size={18} />
            React • Python • Java • PHP • Spring Boot
          </div>
        </div>
      </motion.div>

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 45 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.1 }}
      >
        <div className="availability">
          <span></span>
          #OPENTOWORK
        </div>

        <p className="eyebrow">Hello, I am</p>

        <h1>
          Vijaykumar <br />
          <span>Chougule</span>
        </h1>

        <h2>{siteConfig.headline}</h2>

        <p className="hero-description">
          I build clean, professional and business-ready digital solutions:
          websites, React applications, PHP backend, hosting setup, technical support
          and soon mobile apps. This is my real personal website and professional identity.
        </p>

        <div className="hero-actions">
          <Button href="#talk">
            Talk With Me <ArrowRight size={18} />
          </Button>

          <Button href={siteConfig.resumePath} variant="secondary">
            <Download size={18} /> Resume
          </Button>
        </div>

        <div className="hero-meta">
          <span><MapPin size={17} /> {siteConfig.location}</span>
          <span><Mail size={17} /> {siteConfig.email}</span>
        </div>

        <div className="quick-cards">
          <div>
            <Sparkles size={20} />
            <strong>Websites</strong>
            <p>Premium business sites</p>
          </div>

          <div>
            <MessageCircle size={20} />
            <strong>Support</strong>
            <p>Reliable technical help</p>
          </div>

          <div>
            <Code2 size={20} />
            <strong>Backend</strong>
            <p> Java, Python, PHP and APIs</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;
