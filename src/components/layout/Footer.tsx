import { Mail } from "lucide-react";
import { siteConfig } from "../../config/siteConfig";

function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>

      <div className="footer-links">
        <a href={`mailto:${siteConfig.email}`} aria-label="Email">
          <Mail size={18} />
        </a>
        <a href={siteConfig.githubUrl} target="_blank" rel="noreferrer">GitHub</a>
        <a href={siteConfig.linkedinUrl} target="_blank" rel="noreferrer">LinkedIn</a>
      </div>
    </footer>
  );
}

export default Footer;
