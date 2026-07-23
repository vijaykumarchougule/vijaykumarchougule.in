import { BookOpen, Menu, X } from "lucide-react";
import { useState } from "react";
import { siteConfig } from "../../config/siteConfig";

const navItems = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Skills", href: "/#skills" },
  { label: "Work", href: "/#projects" },
  { label: "Talk", href: "/#talk" },
];

function Navbar() {
  const [open, setOpen] = useState(false);

  const isJavaBookPage =
    window.location.pathname.startsWith("/java-book");

  const closeMenu = () => {
    setOpen(false);
  };

  return (
    <header className="navbar">
      <a className="brand" href="/#home" onClick={closeMenu}>
        <span>VJ</span>
        {siteConfig.name}
      </a>

      <button
        className="menu-btn"
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label="Toggle navigation menu"
        aria-expanded={open}
      >
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>

      <nav className={open ? "nav-links open" : "nav-links"}>
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={closeMenu}
          >
            {item.label}
          </a>
        ))}

        <a
          href="/java-book"
          onClick={closeMenu}
          aria-current={isJavaBookPage ? "page" : undefined}
          className={
            isJavaBookPage
              ? "nav-book-link active"
              : "nav-book-link"
          }
        >
          <BookOpen size={17} aria-hidden="true" />
          Java Book
        </a>
      </nav>
    </header>
  );
}

export default Navbar;