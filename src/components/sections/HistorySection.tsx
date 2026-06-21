"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  History, RefreshCw, Bookmark, BookmarkCheck, Trash2, ChevronDown, ChevronUp,
  Search, Filter
} from "lucide-react";
import toast from "react-hot-toast";
import type { GenerationRecord, Tone } from "@/types";
import { TONE_CONFIG } from "@/types";
import { format } from "date-fns";

export default function HistorySection() {
  const [records, setRecords] = useState<GenerationRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);
  const [search, setSearch] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const fetchHistory = useCallback(async () => {
    setLoading(true);
    try {
      const url = `/api/history?limit=20${savedOnly ? "&saved=true" : ""}`;
      const res = await fetch(url);
      const json = await res.json();
      if (json.success) {
        setRecords(json.data);
      }
    } catch {
      toast.error("Failed to load history");
    } finally {
      setLoading(false);
    }
  }, [savedOnly]);

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  const handleToggleSave = async (id: string, current: boolean) => {
    try {
      const res = await fetch(`/api/history/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isSaved: !current }),
      });
      const data = await res.json();
      if (data.success) {
        setRecords((prev) =>
          prev.map((r) => (r.id === id ? { ...r, isSaved: !current } : r))
        );
        toast.success(!current ? "Saved!" : "Removed from saved");
      }
    } catch {
      toast.error("Action failed");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this generation?")) return;
    try {
      const res = await fetch(`/api/history/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        setRecords((prev) => prev.filter((r) => r.id !== id));
        toast.success("Deleted");
      }
    } catch {
      toast.error("Delete failed");
    }
  };

  const filtered = records.filter(
    (r) =>
      r.productName.toLowerCase().includes(search.toLowerCase()) ||
      r.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section id="history" className="relative py-28 overflow-hidden">
      <div className="container-custom relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <History size={20} className="text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Generation History</h2>
              <p className="text-sm text-slate-400">Your past AI-generated descriptions</p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {/* Filter Toggle */}
            <motion.button
              onClick={() => setSavedOnly((p) => !p)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border transition-all ${
                savedOnly
                  ? "bg-amber-500/20 border-amber-500/40 text-amber-400"
                  : "glass border-white/10 text-slate-400"
              }`}
            >
              <Filter size={14} />
              {savedOnly ? "Saved Only" : "All"}
            </motion.button>

            {/* Refresh */}
            <motion.button
              onClick={fetchHistory}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold glass border border-white/10 text-slate-400"
            >
              <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
              Refresh
            </motion.button>
          </div>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="relative mb-6"
        >
          <Search
            size={16}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none"
          />
          <input
            type="text"
            placeholder="Search by product name or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field w-full pl-11 pr-4 py-3 rounded-xl text-sm"
          />
        </motion.div>

        {/* Records List */}
        {loading ? (
          <div className="space-y-3">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="glass rounded-2xl h-20 shimmer" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass rounded-2xl p-12 text-center"
          >
            <History size={40} className="text-slate-600 mx-auto mb-4" />
            <h3 className="text-slate-400 font-medium mb-1">No records found</h3>
            <p className="text-slate-500 text-sm">
              {search
                ? "Try a different search term"
                : savedOnly
                ? "You haven't saved any descriptions yet"
                : "Generate your first description above!"}
            </p>
          </motion.div>
        ) : (
          <div className="space-y-3">
            <AnimatePresence>
              {filtered.map((record, i) => {
                const toneCfg = TONE_CONFIG[record.tone as Tone] ?? TONE_CONFIG.premium;
                const isExpanded = expandedId === record.id;
                const outputs = record.generatedOutputs as unknown as Record<string, string>;
                const previewText = outputs[record.tone] ?? Object.values(outputs)[0] ?? "";

                return (
                  <motion.div
                    key={record.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ delay: i * 0.05 }}
                    className="glass rounded-2xl overflow-hidden"
                  >
                    {/* Record Header */}
                    <div className="p-4 flex items-start gap-3">
                      {/* Tone Indicator */}
                      <div
                        className={`w-10 h-10 rounded-xl bg-gradient-to-br ${toneCfg.color} flex items-center justify-center text-lg flex-shrink-0`}
                      >
                        {toneCfg.emoji}
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <span className="font-semibold text-white text-sm">
                            {record.productName}
                          </span>
                          <span className="text-xs bg-white/5 text-slate-400 px-2 py-0.5 rounded-md">
                            {record.category}
                          </span>
                          {record.isSaved && (
                            <span className="text-xs bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded-md">
                              Saved
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 line-clamp-2">
                          {previewText.slice(0, 140)}…
                        </p>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-1.5 flex-shrink-0">
                        <span className="text-xs text-slate-600 hidden sm:block mr-2">
                          {format(new Date(record.createdAt), "dd MMM, HH:mm")}
                        </span>

                        <motion.button
                          onClick={() => handleToggleSave(record.id, record.isSaved)}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                            record.isSaved
                              ? "text-amber-400 bg-amber-500/10"
                              : "text-slate-500 hover:text-amber-400 hover:bg-amber-500/10"
                          }`}
                        >
                          {record.isSaved ? <BookmarkCheck size={15} /> : <Bookmark size={15} />}
                        </motion.button>

                        <motion.button
                          onClick={() => handleDelete(record.id)}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                        >
                          <Trash2 size={15} />
                        </motion.button>

                        <motion.button
                          onClick={() => setExpandedId(isExpanded ? null : record.id)}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-indigo-400 hover:bg-indigo-500/10 transition-colors"
                        >
                          {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                        </motion.button>
                      </div>
                    </div>

                    {/* Expanded View */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden border-t border-white/10"
                        >
                          <div className="p-4 space-y-4">
                            {(["premium", "traditional", "health"] as Tone[]).map((t) => {
                              const tcfg = TONE_CONFIG[t];
                              const tText = outputs[t] ?? "";
                              if (!tText) return null;
                              return (
                                <div key={t} className="space-y-2">
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm">{tcfg.emoji}</span>
                                    <span className={`text-xs font-bold uppercase tracking-wider ${tcfg.text}`}>
                                      {tcfg.label}
                                    </span>
                                  </div>
                                  <p className="text-sm text-slate-300 leading-relaxed pl-5">
                                    {tText}
                                  </p>
                                </div>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
