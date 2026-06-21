"use client";

import { motion } from "framer-motion";
import { Sparkles, Heart, ExternalLink, Globe, Mail, Zap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-12 mt-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/20 to-transparent pointer-events-none" />

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                <Sparkles size={18} className="text-white" />
              </div>
              <div>
                <span className="block text-sm font-bold gradient-text">
                  AI DescGen
                </span>
                <span className="block text-[10px] text-slate-400 uppercase tracking-wider">
                  Powered by Gemini
                </span>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Generate professional, SEO-friendly product descriptions for food
              businesses in seconds using advanced AI.
            </p>
            <div className="flex items-center gap-2 mt-4">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20">
                <Zap size={12} className="text-indigo-400" />
                <span className="text-xs text-indigo-400 font-medium">
                  Gemini 2.0 Flash
                </span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: "Home", href: "#hero" },
                { label: "Features", href: "#features" },
                { label: "Generator", href: "#generator" },
                { label: "Sample Outputs", href: "#samples" },
                { label: "History", href: "#history" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .querySelector(link.href)
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-slate-400 hover:text-indigo-400 text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Project Info */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
              Project Info
            </h4>
            <div className="space-y-2.5">
              <p className="text-slate-400 text-sm">
                <span className="text-slate-300 font-medium">Domain:</span>{" "}
                AI-Assisted Full Stack Web Development
              </p>
              <p className="text-slate-400 text-sm">
                <span className="text-slate-300 font-medium">Program:</span>{" "}
                Summer Internship 2024
              </p>
              <p className="text-slate-400 text-sm">
                <span className="text-slate-300 font-medium">Stack:</span>{" "}
                Next.js · PostgreSQL · Gemini AI
              </p>
            </div>

            <div className="flex items-center gap-3 mt-5">
              {[
                { icon: ExternalLink, href: "#", label: "GitHub" },
                { icon: Globe, href: "#", label: "LinkedIn" },
                {
                  icon: Mail,
                  href: "mailto:hello@example.com",
                  label: "Email",
                },
              ].map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-indigo-400 hover:border-indigo-500/30 transition-colors"
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="section-divider mb-6" />

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center">
          <p className="text-slate-500 text-xs">
            © {new Date().getFullYear()} AI DescGen · Summer Internship Project
          </p>
          <p className="text-slate-500 text-xs flex items-center gap-1.5">
            Built with{" "}
            <Heart size={12} className="text-pink-500 fill-pink-500" /> using
            Next.js & Gemini AI
          </p>
        </div>
      </div>
    </footer>
  );
}
