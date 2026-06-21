"use client";

import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import {
  BarChart3, Sparkles, Bookmark, Tag, FileText, Clock
} from "lucide-react";
import type { AnalyticsData } from "@/types";
import { TONE_CONFIG, type Tone } from "@/types";
import { format } from "date-fns";

export default function AnalyticsSection() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchAnalytics = useCallback(async () => {
    try {
      const res = await fetch("/api/analytics");
      const json = await res.json();
      if (json.success) setData(json.data);
    } catch {
      // Silently fail — analytics are non-critical
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAnalytics();
  }, [fetchAnalytics]);

  const statCards = data
    ? [
        {
          label: "Total Generations",
          value: data.totalGenerations.toLocaleString(),
          icon: Sparkles,
          color: "from-indigo-500 to-purple-600",
          glow: "shadow-indigo-500/20",
          bg: "bg-indigo-500/10",
        },
        {
          label: "Saved Descriptions",
          value: data.totalSaved.toLocaleString(),
          icon: Bookmark,
          color: "from-amber-400 to-orange-500",
          glow: "shadow-amber-500/20",
          bg: "bg-amber-500/10",
        },
        {
          label: "Top Category",
          value: data.topCategory,
          icon: Tag,
          color: "from-emerald-400 to-teal-500",
          glow: "shadow-emerald-500/20",
          bg: "bg-emerald-500/10",
          small: true,
        },
        {
          label: "Avg Description Length",
          value: `${Math.round(data.avgCharCount / 3)} chars`,
          icon: FileText,
          color: "from-blue-400 to-cyan-500",
          glow: "shadow-blue-500/20",
          bg: "bg-blue-500/10",
        },
      ]
    : [];

  return (
    <section id="analytics" className="relative py-20 overflow-hidden">
      <div className="container-custom relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-8"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
            <BarChart3 size={20} className="text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Analytics Dashboard</h2>
            <p className="text-sm text-slate-400">Real-time usage statistics</p>
          </div>
        </motion.div>

        {loading ? (
          // Skeleton
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="glass rounded-2xl p-5 h-28 shimmer" />
            ))}
          </div>
        ) : (
          <>
            {/* Stat Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {statCards.map((card, i) => (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass rounded-2xl p-5 group hover:border-white/20 transition-colors"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-9 h-9 rounded-xl ${card.bg} flex items-center justify-center`}>
                      <card.icon size={16} className="text-slate-300" />
                    </div>
                  </div>
                  <div
                    className={`text-xl font-black gradient-text mb-0.5 ${
                      card.small ? "text-base leading-tight" : ""
                    }`}
                  >
                    {card.value}
                  </div>
                  <div className="text-xs text-slate-500">{card.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Recent Generations */}
            {data && data.recentGenerations.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="glass rounded-2xl overflow-hidden"
              >
                <div className="p-5 border-b border-white/10 flex items-center gap-2">
                  <Clock size={16} className="text-indigo-400" />
                  <h3 className="font-semibold text-white text-sm">Recent Generations</h3>
                </div>
                <div className="divide-y divide-white/5">
                  {data.recentGenerations.map((gen) => {
                    const toneCfg = TONE_CONFIG[gen.tone as Tone] ?? TONE_CONFIG.premium;
                    const outputs = gen.generatedOutputs as unknown as Record<string, string>;
                    const previewText = outputs[gen.tone] ?? Object.values(outputs)[0] ?? "";
                    return (
                      <div
                        key={gen.id}
                        className="p-4 flex items-start gap-3 hover:bg-white/3 transition-colors"
                      >
                        <div
                          className={`w-8 h-8 rounded-lg bg-gradient-to-br ${toneCfg.color} flex items-center justify-center text-sm flex-shrink-0 mt-0.5`}
                        >
                          {toneCfg.emoji}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                            <span className="text-sm font-semibold text-white truncate">
                              {gen.productName}
                            </span>
                            <span className="text-xs text-slate-500 bg-white/5 px-2 py-0.5 rounded-md">
                              {gen.category}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 line-clamp-2">
                            {previewText.slice(0, 120)}…
                          </p>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <div className="text-xs text-slate-500">
                            {format(new Date(gen.createdAt), "dd MMM")}
                          </div>
                          <div className="text-xs text-slate-600">
                            {format(new Date(gen.createdAt), "HH:mm")}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {data && data.recentGenerations.length === 0 && (
              <div className="glass rounded-2xl p-8 text-center">
                <Sparkles size={32} className="text-slate-600 mx-auto mb-3" />
                <p className="text-slate-500 text-sm">No generations yet. Try the generator above!</p>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
