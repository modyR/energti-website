"use client";

import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import LangToggle from "./GoogleTranslate";
import { useLanguage } from "@/context/LanguageContext";

type NavbarProps = {
  logoUrl?: string;
  sc: Record<string, string>;
  scAr?: Record<string, string>;
};

export default function Navbar({ logoUrl, sc: scEn, scAr = {} }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState("home");
  const { t, isAr } = useLanguage();

  const sc = isAr ? scAr : scEn;

  // DB for EN, static for AR (or DB if scAr has it)
  const logo = logoUrl || "/logo1.png";
  const navLabels = {
    home: sc["nav.home"] || t.nav.home,
    about: sc["nav.about"] || t.nav.about,
    services: sc["nav.services"] || t.nav.services,
    testimonials: sc["nav.testimonials"] || t.nav.testimonials,
    projects: sc["nav.projects"] || t.nav.projects || "Projects",
    contact: sc["nav.contact"] || t.nav.contact,
    getQuote: sc["nav.get_quote"] || t.nav.getQuote,
  };

  const navLinks = [
    { label: navLabels.home,         href: "#home" },
    { label: navLabels.about,        href: "#about" },
    { label: navLabels.services,     href: "#services" },
    { label: navLabels.projects,     href: "/projects" },
    { label: navLabels.testimonials, href: "#testimonials" },
    { label: navLabels.contact,      href: "#contact" },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      const sections = ["home", "about", "services", "testimonials", "contact"];
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = (href: string) => {
    setMobileOpen(false);
    if (href.startsWith("#")) {
      const el = document.querySelector(href);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      } else if (window.location.pathname !== "/") {
        window.location.href = `/${href}`;
      }
    } else {
      window.location.href = href;
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-xl shadow-lg shadow-black/5 border-b border-gray-100"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between h-20 lg:h-28 ${isAr ? "flex-row-reverse" : ""}`}>

          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); handleClick("#home"); }}
            className="flex items-center group mt-3 lg:mt-4"
          >
            <div className="relative flex items-center justify-center">
              <img
                src={logo}
                alt="Energetica"
                className={`h-24 lg:h-28 w-auto object-contain transition-all duration-500 group-hover:scale-105 ${
                  !scrolled ? "brightness-0 invert drop-shadow-md opacity-90" : ""
                }`}
              />
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className={`hidden lg:flex items-center gap-1 ${isAr ? "flex-row-reverse" : ""}`}>
            {navLinks.map((link) => {
              const id = link.href.startsWith("#") ? link.href.replace("#", "") : link.href.replace("/", "");
              const isActive = active === id || (typeof window !== "undefined" && window.location.pathname === link.href);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleClick(link.href); }}
                  className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                    isActive
                      ? scrolled
                        ? "text-[#3C4BA1] bg-[#F0F3FA]"
                        : "text-white bg-white/10"
                      : scrolled
                      ? "text-gray-600 hover:text-[#3C4BA1] hover:bg-[#F0F3FA]"
                      : "text-white/80 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#3C4BA1] rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className={`hidden lg:flex items-center gap-3 ${isAr ? "flex-row-reverse" : ""}`}>
            <a
              href="tel:+9616610061"
              className={`flex items-center gap-2 text-sm font-medium transition-colors duration-200 ${
                scrolled ? "text-gray-600 hover:text-[#3C4BA1]" : "text-white/70 hover:text-white"
              }`}
            >
              <Phone size={15} />
              <span dir="ltr">+961 6 610061</span>
            </a>
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); handleClick("#contact"); }}
                className="bg-[#2c9b47] hover:bg-[#227a37] text-white px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 hover:shadow-lg hover:shadow-[#2c9b47]/30 hover:-translate-y-0.5"
              >
                {navLabels.getQuote}
              </a>
            <LangToggle scrolled={scrolled} />
          </div>

          {/* Mobile Toggle */}
          <div className="lg:hidden flex items-center gap-2">
            <LangToggle scrolled={scrolled} />
            <button
              className={`p-2 rounded-lg transition-colors ${
                scrolled ? "hover:bg-gray-100" : "hover:bg-white/10"
              }`}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? (
                <X size={22} className={scrolled ? "text-[#0f1629]" : "text-white"} />
              ) : (
                <Menu size={22} className={scrolled ? "text-[#0f1629]" : "text-white"} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white/98 backdrop-blur-xl border-t border-gray-100 shadow-2xl animate-fade-in">
          <nav className={`max-w-7xl mx-auto px-4 py-5 flex flex-col gap-1 ${isAr ? "items-end" : ""}`}>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleClick(link.href); }}
                className={`px-4 py-3 text-[#0f1629] hover:text-[#3C4BA1] hover:bg-[#F0F3FA] rounded-xl transition-colors text-sm font-medium w-full ${isAr ? "text-right" : ""}`}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 border-t border-gray-100 mt-2 flex flex-col gap-2">
              <a
                href="tel:+9616610061"
                className="flex items-center gap-2 px-4 py-3 text-gray-600 text-sm font-medium"
              >
                <Phone size={15} />
                <span dir="ltr">+961 6 610061</span>
              </a>
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); handleClick("#contact"); }}
                className="bg-[#2c9b47] hover:bg-[#227a37] text-white px-6 py-3.5 rounded-xl text-sm font-bold text-center transition-all"
              >
                {navLabels.getQuote}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
