"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { EDITORIAL_EASE } from "@/lib/motion";
import { personalData } from "@/data/personal";
import { ProfileSocialLinks } from "@/components/ui/ProfileSocialLinks";

const NAV_ITEMS = [
  { id: "about", label: "ABOUT" },
  { id: "work", label: "WORK" },
  { id: "certificates", label: "EXPERIENCE" },
  { id: "contact", label: "CONTACT" },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const activeSection = useActiveSection([
    "hero",
    "about",
    "work",
    "certificates",
    "contact",
  ]);
  const reducedMotion = useReducedMotionSafe();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    if (!isHome) return;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <>
      <motion.header
        initial={reducedMotion ? false : { y: -18, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.75, delay: 0.9, ease: EDITORIAL_EASE }}
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled
            ? "border-b border-[#8f9bc0]/15 bg-[#040814]/80 backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1380px] items-center justify-between px-6 sm:px-10 lg:px-14">
          {/* Editorial Monograph Identity */}
          <Link
            href="/"
            className="group inline-flex items-center gap-3 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#22d3ee]"
            aria-label="Gauri Gotmare Home"
          >
            <span className="flex h-7 w-7 items-center justify-center border border-[#d4af37]/45 font-serif-editorial text-xs tracking-wider text-[#f2f5ff] transition-colors duration-300 group-hover:border-[#22d3ee]">
              {personalData.initials}
            </span>
            <span className="hidden text-[11px] font-medium uppercase tracking-[0.26em] text-[#8f9bc0] transition-colors duration-300 group-hover:text-[#f2f5ff] sm:inline">
              {personalData.displayName}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-10 md:flex"
          >
            {NAV_ITEMS.map((item, idx) => {
              const isActive = isHome && activeSection === item.id;
              return (
                <motion.div
                  key={item.id}
                  initial={reducedMotion ? false : { opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 1.0 + idx * 0.08,
                    ease: EDITORIAL_EASE,
                  }}
                >
                  {isHome ? (
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className={`group relative py-2 text-[11px] font-medium uppercase tracking-[0.26em] transition-colors duration-300 focus:outline-none focus-visible:text-[#22d3ee] ${
                        isActive
                          ? "text-[#f2f5ff]"
                          : "text-[#8f9bc0] hover:text-[#f2f5ff]"
                      }`}
                    >
                      {item.label}
                      <span
                        className={`absolute inset-x-0 -bottom-0.5 h-[1px] origin-left bg-gradient-to-r from-[#22d3ee] via-[#e84393] to-[#d4af37] transition-transform duration-300 ${
                          isActive
                            ? "scale-x-100"
                            : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </a>
                  ) : (
                    <Link
                      href={`/#${item.id}`}
                      className="group relative py-2 text-[11px] font-medium uppercase tracking-[0.26em] text-[#8f9bc0] transition-colors duration-300 hover:text-[#f2f5ff]"
                    >
                      {item.label}
                      <span className="absolute inset-x-0 -bottom-0.5 h-[1px] origin-left scale-x-0 bg-gradient-to-r from-[#22d3ee] via-[#e84393] to-[#d4af37] transition-transform duration-300 group-hover:scale-x-100" />
                    </Link>
                  )}
                </motion.div>
              );
            })}

            <div className="ml-2 border-l border-[#8f9bc0]/20 pl-6">
              <ProfileSocialLinks variant="icon" />
            </div>
          </nav>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#8f9bc0]/25 text-[#f2f5ff] transition-colors hover:border-[#22d3ee] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Fullscreen Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-nav-drawer"
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-[#040814]/98 px-8 pb-12 pt-28 backdrop-blur-xl md:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-7">
              {NAV_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={reducedMotion ? false : { opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.08 + idx * 0.07,
                    ease: EDITORIAL_EASE,
                  }}
                >
                  {isHome ? (
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className="flex items-baseline gap-4 border-b border-[#8f9bc0]/15 pb-4"
                    >
                      <span className="font-mono-micro text-xs text-[#d4af37]">
                        0{idx + 1}
                      </span>
                      <span className="font-serif-editorial text-4xl font-light tracking-wide text-[#f2f5ff]">
                        {item.label}
                      </span>
                    </a>
                  ) : (
                    <Link
                      href={`/#${item.id}`}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-baseline gap-4 border-b border-[#8f9bc0]/15 pb-4"
                    >
                      <span className="font-mono-micro text-xs text-[#d4af37]">
                        0{idx + 1}
                      </span>
                      <span className="font-serif-editorial text-4xl font-light tracking-wide text-[#f2f5ff]">
                        {item.label}
                      </span>
                    </Link>
                  )}
                </motion.div>
              ))}
            </nav>

            <div className="space-y-5 border-t border-[#8f9bc0]/15 pt-6 text-xs text-[#8f9bc0]">
              <ProfileSocialLinks variant="editorial" />
              <div>
                <p className="uppercase tracking-[0.2em] text-[#d4af37]">
                  {personalData.contact.location}
                </p>
                <p className="mt-2">{personalData.contact.email}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
