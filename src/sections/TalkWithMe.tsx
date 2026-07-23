import { Mail, MessageCircle, Phone } from "lucide-react";
import { useState } from "react";
import SectionHeader from "../components/ui/SectionHeader";
import { siteConfig } from "../config/siteConfig";
import { buildWhatsAppLink } from "../utils/contact";

const options = ["Website", "Mobile App", "Hosting", "Backend", "Support", "Other"];

function TalkWithMe() {
  const [selected, setSelected] = useState("Website");

  return (
    <section id="talk" className="section section-padding talk-section">
      <SectionHeader
        eyebrow="Talk With Me"
        title="Let us build something useful"
        description="Select your requirement and contact me directly."
        center
      />

      <div className="talk-card">
        <div className="chat-box">
          <p>👋 What are you looking for?</p>

          <div className="chat-options">
            {options.map((option) => (
              <button
                key={option}
                type="button"
                className={selected === option ? "active" : ""}
                onClick={() => setSelected(option)}
              >
                {option}
              </button>
            ))}
          </div>

          <div className="selected-message">
            I want help with <strong>{selected}</strong>
          </div>
        </div>

        <div className="talk-actions">
          <a href={`mailto:${siteConfig.email}`}>
            <Mail size={19} /> Email
          </a>

          <a href={`tel:${siteConfig.phone}`}>
            <Phone size={19} /> Call
          </a>

          <a href={buildWhatsAppLink(selected)} target="_blank" rel="noreferrer">
            <MessageCircle size={19} /> WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

export default TalkWithMe;
