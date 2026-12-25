"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Events", href: "#events" },
  { label: "Schedule", href: "#schedule" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [isMobileMenuOpen]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-[#241A5A]/90 backdrop-blur-xl shadow-lg shadow-black/20 border-b border-[#F2C66D]/10"
            : "bg-transparent"
        }`}
      >
        <div className="w-full px-4 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <button
              onClick={scrollToTop}
              className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-[#F2C66D]/50 rounded-lg px-2 py-1"
              aria-label="Go to top"
            >
              <Image
                src="/images/lords-college-logo.png"
                alt="Lords Universal College"
                width={40}
                height={40}
                className="h-10 w-10 opacity-70 group-hover:opacity-90 transition-opacity"
                priority
              />
              <span className="text-slate-300 group-hover:text-[#F2C66D] transition-colors text-base font-semibold font-[family-name:var(--font-subheading)] hidden sm:block">
                Lords Universal College
              </span>
            </button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8 ml-auto">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="relative px-2 py-2 text-base font-semibold text-slate-300 hover:text-[#F2C66D] transition-colors duration-300 group font-[family-name:var(--font-subheading)]"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-gradient-to-r from-[#F2C66D] to-[#B0568F] transition-all duration-300 group-hover:w-3/4" />
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-slate-300 hover:text-[#F2C66D] transition-colors focus:outline-none focus:ring-2 focus:ring-[#F2C66D]/50 rounded-lg"
              style={{ marginRight: '8px' }}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-[#100C2E]/95 backdrop-blur-xl z-40 md:hidden"
            />

            {/* Menu Content */}
            <div className="fixed inset-0 z-40 md:hidden flex flex-col items-center justify-center h-full gap-2">
              <div className="flex items-center gap-3 mb-6">
                <Image
                  src="/images/lords-college-logo.png"
                  alt="Lords Universal College"
                  width={40}
                  height={40}
                  className="h-10 w-10 opacity-60"
                />
                <span className="text-slate-300 text-base font-semibold font-[family-name:var(--font-subheading)] opacity-60">
                  Lords Universal College
                </span>
              </div>
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ 
                    opacity: isMobileMenuOpen ? 1 : 0,
                    y: isMobileMenuOpen ? 0 : 20
                  }}
                  transition={{
                    duration: 0.3,
                    delay: isMobileMenuOpen ? i * 0.06 : 0
                  }}
                  onClick={() => handleNavClick(link.href)}
                  className="text-2xl font-semibold text-slate-200 hover:text-[#F2C66D] transition-all duration-300 py-2 tracking-wider font-[family-name:var(--font-subheading)]"
                >
                  {link.label}
                </motion.button>
              ))}
            </div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
