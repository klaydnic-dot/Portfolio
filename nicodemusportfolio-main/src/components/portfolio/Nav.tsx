import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-4 inset-x-0 z-50 flex justify-center px-4"
    >
      <nav className="flex items-center gap-2 sm:gap-6 rounded-full border border-border bg-background/60 backdrop-blur-xl px-3 sm:px-5 py-2 shadow-elegant">
        <Link to="/" className="font-display font-bold text-sm sm:text-base px-2">
          <span className="text-gradient">JCN</span>
        </Link>
        <div className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5 rounded-full hover:bg-surface-elevated"
            >
              {l.label}
            </a>
          ))}
        </div>
        <a
          href="/files/Nicodemus_CV.pdf"
          target="_blank"
          rel="noreferrer"
          className="text-xs sm:text-sm font-medium bg-gradient-primary text-primary-foreground px-3 sm:px-4 py-1.5 rounded-full hover:shadow-glow transition-shadow"
        >
          Resume
        </a>
      </nav>
    </motion.header>
  );
}
