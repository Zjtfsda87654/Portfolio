import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Client Projects", href: "#client-projects" },
  { label: "Company Projects", href: "#company-projects" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="container-page">
        <div
          className={`glass flex items-center justify-between rounded-2xl px-4 transition-all duration-300 ${
            scrolled ? "py-2" : "py-3"
          }`}
        >
          <a
            href="#home"
            className="font-[var(--font-display)] font-semibold text-sm sm:text-base tracking-tight"
          >
            <span className="text-[var(--color-ink)]">Zohaib</span>
            <span className="text-[var(--color-cyan)]">.dev</span>
          </a>

          <nav className="hidden lg:flex items-center gap-6 font-mono text-[13px] text-[var(--color-ink-dim)]">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-[var(--color-cyan)]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            onClick={() => setOpen((o) => !o)}
            className="lg:hidden p-2 text-[var(--color-ink)]"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="container-page mt-2 lg:hidden"
          >
            <nav className="glass flex flex-col rounded-2xl p-2 font-mono text-sm text-[var(--color-ink-dim)]">
              {LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-2.5 transition-colors hover:bg-[var(--color-surface-2)] hover:text-[var(--color-cyan)]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
