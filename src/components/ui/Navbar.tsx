"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Menu, X, Sun, Moon, Zap } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

interface NavbarProps {
  activeSection?: string;
  onNavigate?: (section: string) => void;
}

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "Features", href: "#features" },
  { label: "Generator", href: "#generator" },
  { label: "History", href: "#history" },
];

export default function Navbar({ activeSection }: NavbarProps) {
  const { isDark, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "glass border-b border-white/10 shadow-lg shadow-black/20"
            : "bg-transparent"
        }`}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#hero");
              }}
              className="flex items-center gap-2.5 group"
              whileHover={{ scale: 1.02 }}
            >
              <div className="relative">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                  <Sparkles size={18} className="text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                  <Zap size={8} className="text-white" />
                </div>
              </div>
              <div className="leading-none">
                <span className="block text-sm font-bold gradient-text">
                  AI DescGen
                </span>
                <span
                  className={`block text-[10px] font-medium tracking-wider uppercase ${
                    isDark ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  Powered by Gemini
                </span>
              </div>
            </motion.a>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeSection === link.href.slice(1)
                      ? "text-indigo-400"
                      : isDark
                        ? "text-slate-300 hover:text-white"
                        : "text-slate-600 hover:text-slate-900"
                  }`}
                  whileHover={{ scale: 1.02 }}
                >
                  {activeSection === link.href.slice(1) && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-lg bg-indigo-500/10 border border-indigo-500/20"
                    />
                  )}
                  <span className="relative">{link.label}</span>
                </motion.a>
              ))}
            </div>

            {/* Right Side */}
            <div className="flex items-center gap-2">
              {/* Theme Toggle */}
              <motion.button
                onClick={toggleTheme}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${
                  isDark
                    ? "bg-white/5 hover:bg-white/10 text-slate-300"
                    : "bg-black/5 hover:bg-black/10 text-slate-600"
                }`}
                aria-label="Toggle theme"
              >
                <AnimatePresence mode="wait">
                  <motion.span
                    key={isDark ? "moon" : "sun"}
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {isDark ? <Sun size={16} /> : <Moon size={16} />}
                  </motion.span>
                </AnimatePresence>
              </motion.button>

              {/* CTA Button */}
              <motion.a
                href="#generator"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick("#generator");
                }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="hidden sm:flex btn-primary items-center gap-2 px-4 py-2 rounded-xl text-sm relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-1.5">
                  <Sparkles size={14} />
                  Try Free
                </span>
              </motion.a>

              {/* Mobile Menu Toggle */}
              <motion.button
                onClick={() => setMobileOpen((o) => !o)}
                whileTap={{ scale: 0.9 }}
                className={`md:hidden w-9 h-9 rounded-lg flex items-center justify-center ${
                  isDark
                    ? "bg-white/5 text-slate-300"
                    : "bg-black/5 text-slate-600"
                }`}
              >
                {mobileOpen ? <X size={18} /> : <Menu size={18} />}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-16 left-0 right-0 z-40 glass border-b border-white/10 py-4 md:hidden"
          >
            <div className="container-custom flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    isDark
                      ? "text-slate-300 hover:text-white hover:bg-white/5"
                      : "text-slate-600 hover:text-slate-900 hover:bg-black/5"
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#generator"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick("#generator");
                  setMobileOpen(false);
                }}
                className="btn-primary mt-2 flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-1.5">
                  <Sparkles size={14} />
                  Start Generating
                </span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
