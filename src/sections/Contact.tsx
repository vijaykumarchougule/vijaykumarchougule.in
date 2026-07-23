import { Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";
import type { FormEvent } from "react";
import { siteConfig } from "../config/siteConfig";
import { sendContactForm } from "../utils/contact";

function Contact() {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setStatus("");

    const form = new FormData(event.currentTarget);

    const data = {
      name: String(form.get("name") || ""),
      email: String(form.get("email") || ""),
      phone: String(form.get("phone") || ""),
      service: String(form.get("service") || ""),
      message: String(form.get("message") || ""),
    };

    try {
      await sendContactForm(data);
      setStatus("Message sent successfully.");
      event.currentTarget.reset();
    } catch {
      setStatus("PHP backend not connected yet. Use Email or WhatsApp for now.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contact" className="section section-padding">
      <div className="contact-wrap">
        <div className="contact-info">
          <p className="eyebrow">Contact</p>
          <h2>Ready to start?</h2>
          <p>Send me your requirement for website, hosting, backend, support or app work.</p>

          <div className="contact-list">
            <a href={`mailto:${siteConfig.email}`}><Mail size={19} /> {siteConfig.email}</a>
            <a href={`tel:${siteConfig.phone}`}><Phone size={19} /> {siteConfig.phone}</a>
            <span><MapPin size={19} /> {siteConfig.location}</span>
          </div>
        </div>

        <form className="contact-form card" onSubmit={handleSubmit}>
          <input name="name" placeholder="Your name" required />
          <input name="email" type="email" placeholder="Your email" required />
          <input name="phone" placeholder="Phone number" />
          <select name="service" defaultValue="" required>
            <option value="" disabled>Select service</option>
            <option>Website Development</option>
            <option>PHP Backend</option>
            <option>Hosting Setup</option>
            <option>Support</option>
            <option>Mobile App</option>
            <option>Other</option>
          </select>
          <textarea name="message" rows={5} placeholder="Tell me your requirement" required />
          <button type="submit" disabled={loading}>
            <Send size={18} /> {loading ? "Sending..." : "Send Message"}
          </button>
          {status && <p className="form-status">{status}</p>}
        </form>
      </div>
    </section>
  );
}

export default Contact;
