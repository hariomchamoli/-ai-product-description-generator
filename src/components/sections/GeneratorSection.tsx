"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles, RefreshCw, ChevronDown, Package, FlaskConical,
  Weight, ListChecks, Tag, Wand2,
} from "lucide-react";
import toast from "react-hot-toast";
import type { ProductFormData, GeneratedOutputs, Tone } from "@/types";
import { PRODUCT_CATEGORIES, TONE_CONFIG } from "@/types";
import OutputCard from "@/components/ui/OutputCard";

const defaultForm: ProductFormData = {
  productName: "",
  ingredients: "",
  weight: "",
  features: "",
  category: "Snacks & Namkeens",
  tone: "premium",
};

interface GenerationResult {
  id: string;
  generatedOutputs: GeneratedOutputs;
  charCount: number;
}

export default function GeneratorSection() {
  const [form, setForm] = useState<ProductFormData>(defaultForm);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [activeTab, setActiveTab] = useState<Tone>("premium");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleGenerate = async () => {
    // Validate
    if (!form.productName.trim()) {
      toast.error("Please enter a product name");
      return;
    }
    if (!form.ingredients.trim()) {
      toast.error("Please enter the ingredients");
      return;
    }
    if (!form.weight.trim()) {
      toast.error("Please enter the weight / pack size");
      return;
    }
    if (!form.features.trim()) {
      toast.error("Please enter the key features");
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!data.success) {
        throw new Error(data.error || "Generation failed");
      }

      setResult(data.data);
      setActiveTab("premium");
      toast.success("🎉 Descriptions generated successfully!");

      // Scroll to output
      setTimeout(() => {
        document.getElementById("output-section")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 300);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Something went wrong";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleRegenerate = async () => {
    if (result) {
      await handleGenerate();
    }
  };

  return (
    <section id="generator" className="relative py-28 overflow-hidden">
      {/* Background orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-indigo-600/5 blur-3xl pointer-events-none" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-purple-500/20 mb-6">
            <Wand2 size={14} className="text-purple-400" />
            <span className="text-sm text-purple-300 font-medium">AI Generator</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
            Describe Your Product,{" "}
            <span className="gradient-text">We'll Do the Rest</span>
          </h2>
          <p className="text-slate-400 text-lg">
            Fill in your product details and let Gemini AI craft professional,
            SEO-optimized descriptions in 3 distinct tones.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="glass rounded-3xl p-6 md:p-8 mb-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Product Name */}
              <div>
                <label className="floating-label">
                  <Package size={12} className="inline mr-1.5 text-indigo-400" />
                  Product Name *
                </label>
                <input
                  name="productName"
                  value={form.productName}
                  onChange={handleChange}
                  placeholder="e.g. Gujarati Masala Mathri"
                  className="input-field w-full px-4 py-3 rounded-xl text-sm"
                />
              </div>

              {/* Weight */}
              <div>
                <label className="floating-label">
                  <Weight size={12} className="inline mr-1.5 text-indigo-400" />
                  Weight / Pack Size *
                </label>
                <input
                  name="weight"
                  value={form.weight}
                  onChange={handleChange}
                  placeholder="e.g. 200g, 500ml, Pack of 10"
                  className="input-field w-full px-4 py-3 rounded-xl text-sm"
                />
              </div>

              {/* Ingredients */}
              <div className="md:col-span-2">
                <label className="floating-label">
                  <FlaskConical size={12} className="inline mr-1.5 text-indigo-400" />
                  Ingredients *
                </label>
                <textarea
                  name="ingredients"
                  value={form.ingredients}
                  onChange={handleChange}
                  placeholder="e.g. Whole wheat flour, cumin seeds, ajwain, black pepper, refined oil, salt, asafoetida"
                  rows={3}
                  className="input-field w-full px-4 py-3 rounded-xl text-sm resize-none"
                />
              </div>

              {/* Key Features */}
              <div className="md:col-span-2">
                <label className="floating-label">
                  <ListChecks size={12} className="inline mr-1.5 text-indigo-400" />
                  Key Features *
                </label>
                <textarea
                  name="features"
                  value={form.features}
                  onChange={handleChange}
                  placeholder="e.g. No preservatives, handmade, crispy texture, traditional recipe, ideal for tea-time snacking"
                  rows={3}
                  className="input-field w-full px-4 py-3 rounded-xl text-sm resize-none"
                />
              </div>

              {/* Category */}
              <div>
                <label className="floating-label">
                  <Tag size={12} className="inline mr-1.5 text-indigo-400" />
                  Product Category *
                </label>
                <div className="relative">
                  <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    className="input-field w-full px-4 py-3 rounded-xl text-sm appearance-none cursor-pointer"
                  >
                    {PRODUCT_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat} className="bg-slate-900">
                        {cat}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={14}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                  />
                </div>
              </div>

              {/* Tone Selector */}
              <div>
                <label className="floating-label">
                  <Sparkles size={12} className="inline mr-1.5 text-indigo-400" />
                  Preferred Tone
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(["premium", "traditional", "health"] as Tone[]).map((t) => {
                    const cfg = TONE_CONFIG[t];
                    return (
                      <motion.button
                        key={t}
                        type="button"
                        onClick={() => setForm((p) => ({ ...p, tone: t }))}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className={`px-3 py-2.5 rounded-xl text-xs font-semibold border transition-all duration-200 text-center ${
                          form.tone === t
                            ? `${cfg.bg} ${cfg.border} ${cfg.text} shadow-lg`
                            : "bg-white/5 border-white/10 text-slate-400 hover:border-white/20"
                        }`}
                      >
                        <span className="block text-base mb-0.5">{cfg.emoji}</span>
                        {cfg.label}
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Generate Button */}
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <motion.button
                onClick={handleGenerate}
                disabled={loading}
                whileHover={!loading ? { scale: 1.02 } : {}}
                whileTap={!loading ? { scale: 0.98 } : {}}
                className="btn-primary flex-1 flex items-center justify-center gap-3 px-8 py-4 rounded-2xl text-base font-semibold relative overflow-hidden disabled:opacity-70 disabled:cursor-not-allowed"
              >
                <span className="relative z-10 flex items-center gap-2.5">
                  {loading ? (
                    <>
                      <RefreshCw size={18} className="animate-spin" />
                      Generating with Gemini AI...
                    </>
                  ) : (
                    <>
                      <Sparkles size={18} />
                      Generate All 3 Descriptions
                    </>
                  )}
                </span>
              </motion.button>

              {result && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  onClick={handleRegenerate}
                  disabled={loading}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-secondary flex items-center gap-2 px-6 py-4 rounded-2xl text-sm font-semibold"
                >
                  <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
                  Regenerate
                </motion.button>
              )}
            </div>

            {/* Loading animation */}
            <AnimatePresence>
              {loading && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4 overflow-hidden"
                >
                  <div className="flex items-center gap-3 p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
                    <div className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          className="w-2 h-2 rounded-full bg-indigo-400"
                          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                          transition={{
                            duration: 1.2,
                            repeat: Infinity,
                            delay: i * 0.2,
                          }}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-indigo-300">
                      Gemini AI is crafting premium descriptions in all 3 tones...
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Output Section */}
          <AnimatePresence>
            {result && (
              <motion.div
                id="output-section"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6 }}
              >
                <div className="mb-6 text-center">
                  <h3 className="text-xl font-bold text-white mb-1">
                    ✅ Your Descriptions are Ready!
                  </h3>
                  <p className="text-slate-400 text-sm">
                    Switch between tones to find the perfect description for your listing
                  </p>
                </div>

                {/* Tone Tabs */}
                <div className="flex gap-2 mb-4 p-1 glass rounded-2xl">
                  {(["premium", "traditional", "health"] as Tone[]).map((t) => {
                    const cfg = TONE_CONFIG[t];
                    return (
                      <motion.button
                        key={t}
                        onClick={() => setActiveTab(t)}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                          activeTab === t
                            ? `bg-gradient-to-r ${cfg.color} text-white shadow-lg`
                            : "text-slate-400 hover:text-white"
                        }`}
                      >
                        <span>{cfg.emoji}</span>
                        <span className="hidden sm:inline">{cfg.label}</span>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Output Card */}
                <AnimatePresence mode="wait">
                  <OutputCard
                    key={activeTab}
                    tone={activeTab}
                    text={result.generatedOutputs[activeTab]}
                    recordId={result.id}
                    productName={form.productName}
                    generatedOutputs={result.generatedOutputs}
                  />
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
