/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  CheckCircle, 
  Circle, 
  Leaf, 
  Calendar, 
  RefreshCw, 
  Info, 
  Award, 
  Clock, 
  ClipboardCheck, 
  Pill,
  ArrowUpRight
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { SMH_PRODUCTS } from "../data/products";
import { getProductImage } from "../utils/productImages";
import { ConsultationResult, ConsultationProfile } from "../types";

interface DailySupplementChecklistProps {
  savedResult: ConsultationResult | null;
  savedProfile: ConsultationProfile | null;
  onOpenDetails?: (productId: string) => void;
}

export function DailySupplementChecklist({ 
  savedResult, 
  savedProfile,
  onOpenDetails 
}: DailySupplementChecklistProps) {
  // Get today's local date string for cache isolation (YYYY-MM-DD)
  const getTodayString = () => {
    const d = new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const todayKey = getTodayString();
  const [currentDate, setCurrentDate] = useState(todayKey);
  const [takenStatus, setTakenStatus] = useState<{ [productId: string]: boolean }>(() => {
    const saved = localStorage.getItem(`smh-taken-supps-${todayKey}`);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to load taken status", e);
      }
    }
    return {};
  });

  // Keep date checked to handle transition dynamically if calendar day changes
  useEffect(() => {
    const interval = setInterval(() => {
      const liveKey = getTodayString();
      if (liveKey !== currentDate) {
        setCurrentDate(liveKey);
        const saved = localStorage.getItem(`smh-taken-supps-${liveKey}`);
        setTakenStatus(saved ? JSON.parse(saved) : {});
      }
    }, 15000);
    return () => clearInterval(interval);
  }, [currentDate]);

  const recommendedIds = savedResult?.recommendations?.flatMap(g => g.productIds) || [];

  const handleToggleTaken = (productId: string) => {
    const updated = {
      ...takenStatus,
      [productId]: !takenStatus[productId]
    };
    setTakenStatus(updated);
    localStorage.setItem(`smh-taken-supps-${currentDate}`, JSON.stringify(updated));
  };

  const handleResetChecklist = () => {
    const cleared = {};
    setTakenStatus(cleared);
    localStorage.setItem(`smh-taken-supps-${currentDate}`, JSON.stringify(cleared));
  };

  // Resolve actual product objects
  const checkedProducts = recommendedIds.map(id => {
    const match = SMH_PRODUCTS.find(p => p.id === id);
    return {
      id,
      name: match?.name || id.replace(/-/g, " ").toUpperCase(),
      category: match?.category || "Supplement",
      specs: match?.specs || "Dosage per pack",
      requiredIntake: match?.requiredIntake || "1 daily",
      tagline: match?.tagline || "Cellular vital formula."
    };
  });

  const takenCount = checkedProducts.filter(p => takenStatus[p.id]).length;
  const totalCount = checkedProducts.length;
  const percentage = totalCount > 0 ? Math.round((takenCount / totalCount) * 100) : 0;

  // Nice readable display date string: "Thursday, May 28"
  const formattedDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric"
  });

  return (
    <div className="glass-panel rounded-2xl p-6 border border-brand-highlight/20 shadow-[0_8px_32px_rgba(16,185,129,0.05)] relative overflow-hidden flex flex-col">
      {/* Decorative ambient blurred orb */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-brand-highlight/5 rounded-full blur-2xl pointer-events-none" />

      <div className="flex items-center justify-between border-b border-neutral-900 pb-3.5 mb-4 relative z-10">
        <div className="space-y-0.5">
          <span className="font-mono text-[8.5px] uppercase font-black tracking-widest text-brand-highlight flex items-center gap-1.5 leading-none">
            <Clock className="w-3 h-3 text-brand-highlight animate-pulse" /> Daily Schedule Reminders
          </span>
          <h3 className="font-display text-base font-black uppercase tracking-tight text-neutral-100">
            Remedy Intake
          </h3>
        </div>
        {totalCount > 0 && (
          <button
            onClick={handleResetChecklist}
            className="p-1 px-2 border border-neutral-850 hover:border-brand-highlight/40 hover:bg-neutral-900 text-neutral-400 hover:text-brand-highlight rounded-lg text-[9px] font-mono uppercase tracking-wider transition-colors cursor-pointer"
            title="Reset taken checks for today"
          >
            Clear Checks
          </button>
        )}
      </div>

      {totalCount === 0 ? (
        <div className="py-6 text-center space-y-4 relative z-10">
          <div className="inline-flex p-3 rounded-full bg-neutral-950/65 border border-neutral-850 text-neutral-500">
            <ClipboardCheck className="w-6 h-6" />
          </div>
          <div className="space-y-1 max-w-xs mx-auto">
            <h4 className="text-xs font-bold uppercase text-neutral-200 tracking-wide">
              No Advice Formula Active
            </h4>
            <p className="text-[10px] text-neutral-500 leading-relaxed">
              Complete the virtual consultation on the left to build a customized bio-balanced dosage schedule dynamically!
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-5 relative z-10 select-none">
          {/* Calendar Display Banner */}
          <div className="flex items-center justify-between p-3 bg-neutral-950/75 border border-neutral-900/60 rounded-xl">
            <div className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-brand-highlight" />
              <span className="text-[11px] font-mono text-neutral-300 font-bold uppercase">{formattedDate}</span>
            </div>
            <span className="text-[9px] font-mono text-neutral-500 font-bold uppercase tracking-widest">
              Isolation sandbox
            </span>
          </div>

          {/* Combined Progress Ring + Bar Tracker */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-neutral-400">Biological Stack Compliance:</span>
              <span className="text-brand-highlight font-black">
                {takenCount} of {totalCount} Taken ({percentage}%)
              </span>
            </div>
            <div className="h-2 w-full bg-neutral-950 rounded-full overflow-hidden border border-neutral-900">
              <motion.div 
                className="h-full bg-gradient-to-r from-brand-dominant to-emerald-400 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${percentage}%` }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
            </div>
          </div>

          {/* Modular Intake check list */}
          <div className="space-y-3 pt-1">
            <span className="text-[8px] font-mono uppercase tracking-widest text-neutral-500 font-black block">
              Direct Medication / Supplement Co-factors checklist:
            </span>
            <div className="space-y-2">
              <AnimatePresence mode="popLayout">
              {checkedProducts.map((p) => {
                const isTaken = !!takenStatus[p.id];

                return (
                  <motion.div
                    key={p.id + isTaken}
                    layout
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className={`p-3 rounded-xl border transition-all duration-300 flex items-start gap-3 relative min-h-[140px] ${
                      isTaken 
                        ? "bg-brand-dominant/5 border-brand-dominant/30 shadow-[0_2px_12px_rgba(16,185,129,0.06)]"
                        : "bg-neutral-950/30 border-neutral-900/80"
                    }`}
                  >
                    {/* Big checkbox click trigger */}
                    <button
                      type="button"
                      onClick={() => handleToggleTaken(p.id)}
                      className="mt-0.5 focus:outline-none transition-transform active:scale-95 cursor-pointer shrink-0"
                    >
                      {isTaken ? (
                        <CheckCircle className="w-5 h-5 text-emerald-500 fill-emerald-500/10" />
                      ) : (
                        <Circle className="w-5 h-5 text-neutral-600 hover:text-brand-highlight" />
                      )}
                    </button>

                    {/* Product Image */}
                    <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-neutral-850 shadow-inner">
                      <img 
                        src={getProductImage(p.id)}
                        alt={p.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-1.5">
                        <span 
                          onClick={() => handleToggleTaken(p.id)}
                          className={`text-xs font-black uppercase tracking-wider block cursor-pointer select-none transition-colors truncate ${
                            isTaken ? "text-neutral-450 line-through decoration-brand-dominant/40" : "text-neutral-200"
                          }`}
                        >
                          {p.name}
                        </span>
                        
                        {onOpenDetails && (
                          <button
                            onClick={() => onOpenDetails(p.id)}
                            className="text-[8.5px] font-mono font-bold text-neutral-500 hover:text-brand-highlight flex items-center gap-0.5 hover:underline shrink-0"
                            title="See formulation mechanism details"
                          >
                            INFO <ArrowUpRight className="w-2.5 h-2.5" />
                          </button>
                        )}
                      </div>
                      
                      {/* Product Category */}
                      <span className="text-[8px] font-mono text-brand-highlight uppercase tracking-widest font-bold block mt-0.5">{p.category}</span>
                      
                      <span className={`text-[10px] block leading-relaxed font-sans font-medium mt-0.5 ${
                        isTaken ? "text-neutral-550" : "text-neutral-400"
                      }`}>
                        {p.tagline}
                      </span>

                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-[8px] font-mono uppercase px-1.5 py-0.5 rounded-md bg-neutral-950 border border-neutral-900 text-neutral-500">
                          {p.requiredIntake}
                        </span>
                        <span className="text-[8.5px] font-mono text-neutral-500 italic block">
                          {p.specs}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
              </AnimatePresence>
            </div>
          </div>

          {/* Daily Advice Compliant Tip Indicator */}
          {percentage === 100 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-3 bg-emerald-950/15 border border-emerald-900/40 rounded-xl text-center text-[10px] text-emerald-400 font-sans tracking-wide flex items-center justify-center gap-1.5"
            >
              <Award className="w-4 h-4 text-emerald-400 animate-bounce" /> Complete synergy active! Peak cellular protection enabled.
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
}
