"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Copy, Check } from "lucide-react";
import toast from "react-hot-toast";
import { TONE_CONFIG, type Tone } from "@/types";

const sampleProducts = [
  {
    name: "Rajasthani Chakki Atta",
    category: "Cereals & Grains",
    outputs: {
      premium: `Crafted from the finest stone-ground wheat sourced directly from the fertile fields of Rajasthan, our Chakki Atta is the hallmark of artisanal flour excellence. Each grain is meticulously processed through traditional stone chakki mills, preserving the natural bran, germ, and essential nutrients that modern roller mills strip away. The result is a silky, off-white flour with a subtly nutty aroma that transforms into impossibly soft rotis, perfectly puffed phulkas, and golden paranthas. Enriched with natural fibre and zero artificial additives, this flour earns its premium position on your kitchen shelf. Experience the gold standard of whole wheat flour — where tradition meets uncompromising quality.`,
      traditional: `For generations, our family has followed the time-honoured tradition of grinding whole wheat on stone chakkis — and that sacred ritual lives on in every packet of our Chakki Atta. Sourced from trusted farmers in the heartland of Rajasthan, this is the same flour your grandmothers used to make soft, wholesome rotis that brought the family together. The slow stone-grinding process retains the wheat's natural oils, resulting in flour that smells like home and tastes like love. Free from bleaching agents and artificial preservatives, our Chakki Atta is the purest connection to your roots. Make every mealtime a celebration of heritage.`,
      health: `Our Rajasthani Chakki Atta is your daily dose of fibre, vitamins, and mineral goodness — naturally preserved through stone-grinding at low temperatures. Unlike roller-milled flours, our cold-pressed chakki process retains the wheat bran and germ, delivering 3g of dietary fibre per roti. Rich in B vitamins, iron, and magnesium, it supports digestive health, sustained energy levels, and better blood sugar regulation. With a low glycemic index compared to refined flour, it's the smart choice for health-conscious families, diabetics, and fitness enthusiasts. No preservatives, no bleaching agents — just pure, wholesome nutrition in every bite.`,
    },
  },
  {
    name: "Mango Pickle (Aam ka Achar)",
    category: "Pickles & Preserves",
    outputs: {
      premium: `Born from the sun-kissed Alphonso and Totapuri mangoes of Maharashtra, our Mango Pickle is a premium culinary treasure that elevates every meal from ordinary to extraordinary. Hand-cut raw mango pieces are slow-marinated for 21 days in cold-pressed mustard oil and an exclusive blend of 14 aromatic spices — including black cardamom, nigella seeds, and fenugreek. The result is an intensely flavoured, gloriously tangy pickle with a perfect balance of heat and earthiness that connoisseurs recognise as truly exceptional. No artificial colours, no synthetic vinegar — just pure, unadulterated Indianness in a jar. Your dining table deserves nothing less.`,
      traditional: `This is not just a pickle — it is a memory in a jar. Our Aam ka Achar follows the exact recipe passed down through four generations of our family in Maharashtra, using raw Alphonso mangoes handpicked at the peak of summer. Mixed with fragrant mustard oil, turmeric, red chilli, and a grandmother's secret masala blend, this pickle is slow-cured under the summer sun for authentic depth of flavour. The same recipe our ancestors made in large ceramic barnis still guides every batch we prepare today. Open a jar and be transported to a Sunday afternoon lunch at home — every flavour tells a story.`,
      health: `Fermented the traditional way without artificial preservatives, our Mango Pickle is a gut-friendly condiment packed with beneficial probiotics and digestive enzymes. The raw mango base provides a natural source of Vitamin C and antioxidants, while the turmeric and fenugreek in the spice blend offer anti-inflammatory and blood-sugar-balancing benefits. Cold-pressed mustard oil adds heart-healthy omega-3 fatty acids and powerful antibacterial compounds. We never use artificial colours, synthetic flavours, or chemical preservatives — making this a clean, wholesome addition to your balanced diet. Enjoy mindfully — one spoonful at a time.`,
    },
  },
  {
    name: "Kaju Katli Gift Box",
    category: "Sweets & Mithai",
    outputs: {
      premium: `Presenting our flagship Kaju Katli Gift Box — a testament to the art of Indian confectionery at its most exquisite. Each diamond-shaped piece is crafted from premium grade-A Goa cashews, delicately blended with pure desi ghee and single-origin saffron imported from Kashmir. The texture is flawlessly smooth — neither too dry nor too sticky — a benchmark that our master halwais have perfected over 30 years. Presented in a handcrafted gold-foil box with satin lining, this is the ultimate festive gift that communicates luxury, thoughtfulness, and impeccable taste. For moments that deserve only the finest — this is it.`,
      traditional: `There is a reason Kaju Katli has graced Indian festival tables for centuries — and our version honours that tradition with unwavering respect. Using the same open-flame cooking method our ancestors trusted, we blend premium cashews with pure sugarcane sugar and fragrant rosewater, cooked in traditional iron kadais by experienced hands. No shortcuts, no machinery — just patient craftsmanship that ensures each piece has that characteristic melt-in-the-mouth texture and delicate sweetness. Packaged in our signature festive box adorned with traditional motifs, our Kaju Katli is a gift that says: I care enough to give you the very best of tradition.`,
      health: `Our Kaju Katli offers a guilt-conscious indulgence for the health-aware sweet lover. Cashews are powerhouses of healthy monounsaturated fats, magnesium, zinc, and plant-based protein — making this sweet genuinely nourishing when consumed in moderation. We use minimally processed sugarcane sugar with no corn syrup or artificial sweeteners, and pure desi ghee instead of hydrogenated fats. Each piece provides a sustained energy release without the sharp sugar spike of most commercial sweets. At just 35–40 calories per piece, you can enjoy 2–3 pieces as a satisfying, protein-rich treat without derailing your wellness goals.`,
    },
  },
];

export default function SamplesSection() {
  const [activeProduct, setActiveProduct] = useState(0);
  const [activeTone, setActiveTone] = useState<Tone>("premium");
  const [copied, setCopied] = useState(false);

  const currentProduct = sampleProducts[activeProduct];
  const currentText = currentProduct.outputs[activeTone];

  const handleCopy = async () => {
    await navigator.clipboard.writeText(currentText);
    setCopied(true);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="samples" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/10 to-transparent pointer-events-none" />

      <div className="container-custom relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-purple-500/20 mb-6">
            <Sparkles size={14} className="text-purple-400" />
            <span className="text-sm text-purple-300 font-medium">Live Samples</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
            See AI in{" "}
            <span className="gradient-text">Action</span>
          </h2>
          <p className="text-slate-400 text-lg">
            Real AI-generated descriptions for actual Indian food products. Switch
            between tones and products to explore the output quality.
          </p>
        </motion.div>

        {/* Product Selector */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {sampleProducts.map((p, i) => (
            <motion.button
              key={p.name}
              onClick={() => setActiveProduct(i)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-200 ${
                activeProduct === i
                  ? "bg-indigo-500/20 border-indigo-500/40 text-indigo-300"
                  : "glass border-white/10 text-slate-400 hover:border-white/20 hover:text-white"
              }`}
            >
              {p.name}
            </motion.button>
          ))}
        </div>

        {/* Main Sample Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="glass rounded-3xl overflow-hidden">
            {/* Product Header */}
            <div className="p-6 border-b border-white/10 flex items-center justify-between flex-wrap gap-4">
              <div>
                <h3 className="text-lg font-bold text-white">{currentProduct.name}</h3>
                <span className="text-sm text-indigo-400 font-medium">{currentProduct.category}</span>
              </div>
              <span className="text-xs text-slate-500 bg-white/5 px-3 py-1.5 rounded-lg">
                Sample Output — Not from your session
              </span>
            </div>

            {/* Tone Tabs */}
            <div className="p-4 border-b border-white/10">
              <div className="flex gap-2 p-1 glass rounded-2xl">
                {(["premium", "traditional", "health"] as Tone[]).map((t) => {
                  const cfg = TONE_CONFIG[t];
                  return (
                    <motion.button
                      key={t}
                      onClick={() => setActiveTone(t)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                        activeTone === t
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
            </div>

            {/* Text Content */}
            <div className="p-6 md:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeProduct}-${activeTone}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-slate-200 text-base leading-relaxed">
                    {currentText}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs text-slate-500">
                      {currentText.split(" ").length} words · {currentText.length} characters
                    </span>
                    <motion.button
                      onClick={handleCopy}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                        copied
                          ? "bg-emerald-500/20 border border-emerald-500/40 text-emerald-400"
                          : "btn-primary relative overflow-hidden"
                      }`}
                    >
                      <span className="relative z-10 flex items-center gap-1.5">
                        {copied ? <Check size={14} /> : <Copy size={14} />}
                        {copied ? "Copied!" : "Copy"}
                      </span>
                    </motion.button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <p className="text-slate-400 mb-4">Ready to generate descriptions for your own products?</p>
          <motion.button
            onClick={() => document.getElementById("generator")?.scrollIntoView({ behavior: "smooth" })}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="btn-primary inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl text-base font-semibold relative overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2.5">
              <Sparkles size={18} />
              Try It Now — Free
            </span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
