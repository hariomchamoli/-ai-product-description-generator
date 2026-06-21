"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Play, Star, Users, TrendingUp, Zap } from "lucide-react";

const stats = [
  { label: "Descriptions Generated", value: "10K+", icon: Sparkles },
  { label: "Happy Businesses", value: "500+", icon: Users },
  { label: "Tones Available", value: "3", icon: Star },
  { label: "Faster than Manual", value: "10×", icon: TrendingUp },
];

const floatingBadges = [
  { text: "✨ Premium Tone", color: "from-amber-400/20 to-orange-500/20 border-amber-500/30 text-amber-300", x: "-left-4", y: "top-1/4" },
  { text: "🌿 Traditional Tone", color: "from-emerald-400/20 to-teal-500/20 border-emerald-500/30 text-emerald-300", x: "-right-4", y: "top-1/3" },
  { text: "💪 Health-Focused", color: "from-blue-400/20 to-cyan-500/20 border-blue-500/30 text-blue-300", x: "-left-2", y: "bottom-1/4" },
];

export default function HeroSection() {
  const scrollToGenerator = () => {
    document.getElementById("generator")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,#0a0a0f_80%)] pointer-events-none" />

      <div className="container-custom relative z-10 py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-indigo-500/30 mb-8"
          >
            <div className="relative w-2 h-2">
              <span className="absolute inset-0 rounded-full bg-indigo-400 animate-ping opacity-75" />
              <span className="relative block w-2 h-2 rounded-full bg-indigo-400" />
            </div>
            <Zap size={12} className="text-indigo-400" />
            <span className="text-sm text-indigo-300 font-medium">
              Summer Internship Project · AI-Assisted Full Stack Dev
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-7xl font-black tracking-tight leading-[1.05] mb-6"
          >
            Generate{" "}
            <span className="gradient-text">AI-Powered</span>
            <br />
            Product Descriptions
            <br />
            <span className="text-4xl md:text-6xl text-slate-300">
              in Seconds
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Transform your food products into compelling e-commerce listings with
            premium, traditional & health-focused descriptions — powered by{" "}
            <span className="text-indigo-400 font-semibold">Google Gemini AI</span>.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <motion.button
              onClick={scrollToGenerator}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="btn-primary flex items-center gap-2.5 px-8 py-4 rounded-2xl text-base font-semibold relative overflow-hidden shadow-xl shadow-indigo-500/20"
            >
              <span className="relative z-10 flex items-center gap-2.5">
                <Sparkles size={18} />
                Start Generating Free
                <ArrowRight size={16} />
              </span>
            </motion.button>

            <motion.button
              onClick={() => document.getElementById("samples")?.scrollIntoView({ behavior: "smooth" })}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="btn-secondary flex items-center gap-2.5 px-8 py-4 rounded-2xl text-base font-semibold"
            >
              <Play size={16} className="text-indigo-400" />
              See Sample Outputs
            </motion.button>
          </motion.div>

          {/* Stats Row */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="glass rounded-2xl p-4 text-center group hover:border-indigo-500/30 transition-colors"
              >
                <div className="flex justify-center mb-2">
                  <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center group-hover:bg-indigo-500/20 transition-colors">
                    <stat.icon size={16} className="text-indigo-400" />
                  </div>
                </div>
                <div className="text-2xl font-black gradient-text">{stat.value}</div>
                <div className="text-xs text-slate-500 mt-0.5">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Floating tone badges (decorative) */}
        {floatingBadges.map((badge, i) => (
          <motion.div
            key={badge.text}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 + i * 0.2, duration: 0.5 }}
            className={`hidden lg:flex absolute ${badge.x} ${badge.y} items-center gap-2 px-4 py-2.5 rounded-full glass border ${badge.color} text-sm font-medium backdrop-blur-xl`}
            style={{ animationDelay: `${i * 2}s` }}
          >
            {badge.text}
          </motion.div>
        ))}
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-slate-500 uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-8 rounded-full border border-slate-600 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 bg-indigo-400 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
