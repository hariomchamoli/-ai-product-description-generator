"use client";

import { motion } from "framer-motion";
import {
  Sparkles, Zap, Copy, RefreshCw, BarChart3,
  Shield, Globe, Download, History, Palette, Search, Clock
} from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "AI-Powered Generation",
    description: "Google Gemini 2.0 Flash generates professional, human-quality product descriptions that convert browsers into buyers.",
    gradient: "from-indigo-500 to-purple-600",
    glow: "shadow-indigo-500/20",
    badge: "Core Feature",
  },
  {
    icon: Palette,
    title: "3 Distinct Tones",
    description: "Premium, Traditional & Health-Focused descriptions tailored for different customer personas and platforms.",
    gradient: "from-amber-400 to-orange-500",
    glow: "shadow-amber-500/20",
    badge: "Unique",
  },
  {
    icon: Search,
    title: "SEO Optimized",
    description: "AI naturally embeds high-value keywords for better product discoverability on Google Shopping, Amazon & Flipkart.",
    gradient: "from-emerald-400 to-teal-500",
    glow: "shadow-emerald-500/20",
    badge: "Marketing",
  },
  {
    icon: Zap,
    title: "Instant Generation",
    description: "All 3 tones generated in parallel — get complete, ready-to-use descriptions in under 5 seconds.",
    gradient: "from-yellow-400 to-amber-500",
    glow: "shadow-yellow-500/20",
    badge: "Speed",
  },
  {
    icon: Copy,
    title: "One-Click Copy",
    description: "Copy any description instantly with a single click. Paste directly into Shopify, Amazon Seller Central, or Meesho.",
    gradient: "from-pink-500 to-rose-600",
    glow: "shadow-pink-500/20",
    badge: "Ease of Use",
  },
  {
    icon: RefreshCw,
    title: "Regenerate Anytime",
    description: "Not satisfied? Regenerate with the same product details to get a fresh take with different phrasing and style.",
    gradient: "from-blue-500 to-cyan-600",
    glow: "shadow-blue-500/20",
    badge: "Flexible",
  },
  {
    icon: History,
    title: "Generation History",
    description: "All your past generations are saved automatically. Revisit, compare, and reuse descriptions anytime.",
    gradient: "from-violet-500 to-purple-600",
    glow: "shadow-violet-500/20",
    badge: "Productivity",
  },
  {
    icon: Download,
    title: "Export as PDF",
    description: "Download your product descriptions as professionally formatted PDF documents for presentations or records.",
    gradient: "from-teal-400 to-green-500",
    glow: "shadow-teal-500/20",
    badge: "Export",
  },
  {
    icon: BarChart3,
    title: "Analytics Dashboard",
    description: "Track total generations, saved descriptions, popular categories, and usage trends in real-time.",
    gradient: "from-orange-400 to-red-500",
    glow: "shadow-orange-500/20",
    badge: "Insights",
  },
  {
    icon: Globe,
    title: "India-Focused Copy",
    description: "AI is trained to write for the Indian food market — authentic terminology, local flavors, regional appeal.",
    gradient: "from-indigo-400 to-blue-500",
    glow: "shadow-indigo-500/20",
    badge: "Localized",
  },
  {
    icon: Shield,
    title: "Data Privacy",
    description: "Your product data is stored securely in PostgreSQL. No data is shared with third parties.",
    gradient: "from-slate-400 to-slate-600",
    glow: "shadow-slate-500/20",
    badge: "Security",
  },
  {
    icon: Clock,
    title: "Save Hours Daily",
    description: "Writing one description manually takes 30–60 minutes. With AI DescGen, it takes 5 seconds. Scale your catalog faster.",
    gradient: "from-cyan-400 to-blue-500",
    glow: "shadow-cyan-500/20",
    badge: "ROI",
  },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

export default function FeaturesSection() {
  return (
    <section id="features" className="relative py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/10 to-transparent pointer-events-none" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-indigo-500/20 mb-6">
            <Sparkles size={14} className="text-indigo-400" />
            <span className="text-sm text-indigo-300 font-medium">Everything You Need</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
            Packed with{" "}
            <span className="gradient-text">Powerful Features</span>
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed">
            Built specifically for food processing businesses looking to scale
            their e-commerce presence without hiring copywriters.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={cardVariants}
              whileHover={{ y: -6, scale: 1.02 }}
              className="glass rounded-2xl p-5 group cursor-default relative overflow-hidden card-glow"
            >
              {/* Hover glow background */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-2xl`}
              />

              {/* Icon */}
              <div
                className={`relative w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center shadow-lg ${feature.glow} mb-4 group-hover:scale-110 transition-transform duration-300`}
              >
                <feature.icon size={22} className="text-white" />
              </div>

              {/* Badge */}
              <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-md mb-2">
                {feature.badge}
              </span>

              {/* Content */}
              <h3 className="text-sm font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
