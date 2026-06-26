/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import { 
  ShieldCheck, 
  Heart, 
  Stethoscope, 
  Leaf, 
  ClipboardList, 
  Package, 
  Search, 
  X, 
  ChevronRight, 
  ArrowUpRight 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  activeTab: "consult" | "symptoms" | "apothecary";
  setActiveTab: (tab: "consult" | "symptoms" | "apothecary") => void;
  onOpenDetails: (productId: string) => void;
}

const QUICK_SYMPTOM_PRESETS = [
  {
    name: "Chronic Fatigue or Sluggish Mind",
    category: "Energy/Sleep",
    recommendedProductIds: ["kape-natin", "green-power", "mira-kol-powder"],
    remedyAction: "Establish structured mineralized breakfast schedules. Limit toxic synthetic stimulants.",
    keywords: ["fatigue", "sluggish", "mind", "tired", "energy", "focus", "brain"]
  },
  {
    name: "Insomnia, RLS, or Night Muscle Cramping",
    category: "Energy/Sleep",
    recommendedProductIds: ["power-mg-plus", "mg-iyashi-oil", "mg-rub"],
    remedyAction: "Massage transdermal magnesium chloride onto calf sheets 30 minutes prior to bedtime.",
    keywords: ["sleep", "insomnia", "rls", "night", "muscle", "cramps", "cramping", "twitch"]
  },
  {
    name: "Post-Meal Bloating & Severe Acidity",
    category: "Digestive",
    recommendedProductIds: ["ketoklenz", "carbo-x", "kape-natin"],
    remedyAction: "Add prebiotics to your morning diet, and take carbohydrate bloc-inhibitors prior to high-fat meals.",
    keywords: ["acidity", "bloating", "stomach", "gas", "indigestion", "digestion", "meal"]
  },
  {
    name: "Severe Joint Stiffness or Posture Post-work Fatigue",
    category: "Muscular",
    recommendedProductIds: ["mg-ginger-oil", "ginger-rub", "mg-iyashi-oil"],
    remedyAction: "Rub specialized thermogenic ginger formulations into stiff joints to trigger vasodilation.",
    keywords: ["joints", "stiffness", "pain", "neck", "back", "posture", "muscle", "aches"]
  },
  {
    name: "Digital Eye Fatigue & Screen Corneal Strain",
    category: "Dermal/Ocular",
    recommendedProductIds: ["midas-drops"],
    remedyAction: "Incorporate specialized ionized electrolyte ocular drops on standard 3-hour schedules during computer use.",
    keywords: ["eye", "fatigue", "screen", "corneal", "strain", "dry", "eyes", "vision"]
  },
  {
    name: "Skin Hyperpigmentation & Acne Breakouts",
    category: "Dermal/Ocular",
    recommendedProductIds: ["saikou-white", "kojic-charcoal-soap", "mag-ion-soap"],
    remedyAction: "Cleanse face daily with activated charcoal soaps, followed by internal cellular glutathione shields.",
    keywords: ["skin", "hyperpigmentation", "acne", "breakouts", "pimples", "spots", "face", "beauty"]
  },
  {
    name: "Seasonal Viral Weakness or Sneezing",
    category: "Energy/Sleep",
    recommendedProductIds: ["vit-plus-vitamin-c-plus", "immuking"],
    remedyAction: "Drink non-acidic alkaline ascorbates in parallel with plasmacytoid dendritic cell (pDC) activators.",
    keywords: ["sneezing", "weakness", "viral", "flu", "immunity", "immune", "cough", "allergy"]
  }
];

export function Header({ activeTab, setActiveTab, onOpenDetails }: HeaderProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPresets = useMemo(() => {
    if (!searchQuery.trim()) return QUICK_SYMPTOM_PRESETS;
    const cleanQuery = searchQuery.toLowerCase().trim();
    return QUICK_SYMPTOM_PRESETS.filter(item => {
      const matchName = item.name.toLowerCase().includes(cleanQuery);
      const matchCategory = item.category.toLowerCase().includes(cleanQuery);
      const matchAction = item.remedyAction.toLowerCase().includes(cleanQuery);
      const matchKeyword = item.keywords.some(tag => tag.includes(cleanQuery));
      return matchName || matchCategory || matchAction || matchKeyword;
    });
  }, [searchQuery]);

  const handleProductDeepLink = (productId: string) => {
    onOpenDetails(productId);
    setIsDrawerOpen(false);
  };

  return (
    <>
      <header className="border-b border-neutral-850/60 bg-charcoal-medium/80 sticky top-0 z-50 backdrop-blur-xl">
        {/* Absolute compliance banner for privacy and general advice warning */}
        <div className="bg-neutral-950/90 border-b border-neutral-900/60 text-neutral-400 py-1.5 px-4 text-center text-[10px] md:text-xs">
          <span className="inline-flex items-center gap-1.5 justify-center">
            <ShieldCheck className="w-3.5 h-3.5 text-brand-highlight" />
            <span className="font-semibold text-neutral-200 uppercase tracking-wider text-[9px]">YOUR WAY TO W.E.L.L.N.E.S.S - Wellness Evaluation for Lifestyle & Longevity through Nutrition, Education, Supplementation & Support</span>
          </span>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex h-20 items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img
                src="https://smh-wellness.com/wp-content/uploads/2025/12/SMG-Full-Horizontal-Orange-White.svg"
                alt="SMH Wellness Logo"
                className="h-12 w-auto"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="flex items-center gap-3">
              {/* Navigation Controls (Desktop) */}
              <nav className="sm:flex hidden items-center gap-1.5">
                <button
                  id="nav-consult"
                  onClick={() => setActiveTab("consult")}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[10px] font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                    activeTab === "consult"
                      ? "bg-gradient-to-r from-brand-dominant to-brand-dominant/80 text-white shadow-md border border-brand-highlight/20"
                      : "text-neutral-300 hover:bg-neutral-800/80 hover:text-neutral-100 border border-transparent"
                  }`}
                >
                  <Stethoscope className="w-3.5 h-3.5 text-brand-highlight" /> Health Assessment & Consultation
                </button>

                <button
                  id="nav-symptoms"
                  onClick={() => setActiveTab("symptoms")}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[10px] font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                    activeTab === "symptoms"
                      ? "bg-gradient-to-r from-brand-dominant to-brand-dominant/80 text-white shadow-md border border-brand-highlight/20"
                      : "text-neutral-300 hover:bg-neutral-800/80 hover:text-neutral-100 border border-transparent"
                  }`}
                >
                  <ClipboardList className="w-3.5 h-3.5 text-brand-highlight" /> General Symptoms Diagnostic
                </button>

                <button
                  id="nav-apothecary"
                  onClick={() => setActiveTab("apothecary")}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[10px] font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                    activeTab === "apothecary"
                      ? "bg-gradient-to-r from-brand-dominant to-brand-dominant/80 text-white shadow-md border border-brand-highlight/20"
                      : "text-neutral-300 hover:bg-neutral-800/80 hover:text-neutral-100 border border-transparent"
                  }`}
                >
                  <Package className="w-3.5 h-3.5 text-brand-highlight" /> Exclusive Wellness Products
                </button>
              </nav>
            </div>
          </div>

          {/* Small screen navigation drawer */}
          <div className="sm:hidden flex items-center justify-around py-3 border-t border-neutral-800/40">
            <button
              onClick={() => setActiveTab("consult")}
              className={`flex flex-col items-center gap-1 text-[8px] uppercase tracking-wider font-extrabold transition-all duration-200 ${
                activeTab === "consult" ? "text-brand-highlight scale-105 font-black" : "text-neutral-400"
              }`}
            >
              <Stethoscope className="w-4.5 h-4.5" />
              <span>Health Assessment & Consultation</span>
            </button>
            <button
              onClick={() => setActiveTab("symptoms")}
              className={`flex flex-col items-center gap-1 text-[8px] uppercase tracking-wider font-extrabold transition-all duration-200 ${
                activeTab === "symptoms" ? "text-brand-highlight scale-105 font-black" : "text-neutral-400"
              }`}
            >
              <ClipboardList className="w-4.5 h-4.5" />
              <span>General Symptoms Diagnostic</span>
            </button>
            <button
              onClick={() => setActiveTab("apothecary")}
              className={`flex flex-col items-center gap-1 text-[9px] uppercase tracking-wider font-extrabold transition-all duration-200 ${
                activeTab === "apothecary" ? "text-brand-highlight scale-105 font-black" : "text-neutral-400"
              }`}
            >
              <Package className="w-4.5 h-4.5" />
              <span>Exclusive Wellness Products</span>
            </button>
          </div>
        </div>
      </header>

      {/* Persistent Floating Action Button (FAB) at viewport bottom right */}
      <div className="fixed bottom-6 right-6 z-40">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            setIsDrawerOpen(true);
            setSearchQuery("");
          }}
          className="flex items-center gap-2 px-5 py-3.5 bg-gradient-to-tr from-neutral-900 to-charcoal-black hover:brightness-110 border border-brand-highlight/40 hover:border-brand-highlight/80 text-brand-highlight hover:text-white rounded-full text-xs font-black uppercase tracking-wider transition-all cursor-pointer shadow-lg shadow-brand-dominant/10 hover:shadow-brand-highlight/30 font-sans"
        >
          <Leaf className="w-4 h-4 text-brand-highlight animate-pulse" />
          <span>Quick Consult</span>
        </motion.button>
      </div>

      {/* Glassmorphic Sliding Drawer Overlay */}
      <AnimatePresence>
        {isDrawerOpen && (
          <>
            {/* Backdrop Layer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDrawerOpen(false)}
              className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm"
            />

            {/* Main Slide-out Container */}
            <motion.div
              initial={{ x: "100%", opacity: 0.8 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0.8 }}
              transition={{ type: "spring", stiffness: 220, damping: 26 }}
              className="fixed right-4 md:right-6 top-[24px] bottom-6 w-[calc(100%-2rem)] md:w-96 z-50 rounded-2xl bg-neutral-950/90 border border-neutral-850/80 backdrop-blur-2xl shadow-2xl flex flex-col overflow-hidden"
            >
              {/* Header Box */}
              <div className="p-4 border-b border-neutral-900 flex items-center justify-between">
                <div>
                  <h3 className="text-xs font-black uppercase tracking-widest text-neutral-100 flex items-center gap-1.5">
                    <Leaf className="w-4 h-4 text-brand-highlight animate-pulse" /> Quick Bio-Scanner
                  </h3>
                  <p className="text-[10px] text-neutral-450 mt-0.5">Instant metabolic remedy matcher</p>
                </div>
                <button
                  onClick={() => setIsDrawerOpen(false)}
                  className="p-1 px-1.5 rounded-lg border border-neutral-800 hover:border-red-400 text-neutral-400 hover:text-red-450 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* High-fidelity search entry */}
              <div className="p-4 border-b border-neutral-900/60 bg-neutral-950/20 space-y-3">
                <div className="relative">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search fatigue, cramps, bloating..."
                    className="w-full bg-neutral-950/50 border border-neutral-850 focus:border-brand-highlight/60 rounded-xl pl-9.5 pr-4 py-2 text-xs text-neutral-205 placeholder-neutral-600 focus:outline-none transition-all font-mono font-medium"
                  />
                  {searchQuery && (
                    <button 
                      onClick={() => setSearchQuery("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-550 hover:text-neutral-300 text-[10px] font-mono cursor-pointer"
                    >
                      CLEAR
                    </button>
                  )}
                </div>

                {/* Popular Clickable Keywords Helper Tags */}
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  <span className="text-[8px] font-mono uppercase text-neutral-500 font-extrabold pr-1 py-0.5">Try:</span>
                  {["Fatigue", "Cramps", "Bloating", "Eye strain", "Skin"].map((tag) => (
                    <button
                      key={tag}
                      onClick={() => setSearchQuery(tag)}
                      className="text-[8px] font-semibold bg-neutral-900/60 hover:bg-neutral-900 border border-neutral-850 hover:border-neutral-700 rounded-full px-2 py-0.5 text-neutral-400 hover:text-neutral-200 transition-colors cursor-pointer"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* Real-time search scroll body */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin select-none">
                {filteredPresets.length === 0 ? (
                  <div className="py-8 text-center space-y-2">
                    <p className="text-xs text-neutral-500 font-medium">No systemized matched diagnostic profiles found.</p>
                    <p className="text-[10px] text-neutral-600 bg-neutral-950/70 border border-neutral-900 px-4 py-2.5 rounded-xl max-w-xs mx-auto">
                      Try general holistic keywords like "sleep", "muscle stiffness", "cramps" or "immunity".
                    </p>
                  </div>
                ) : (
                  filteredPresets.map((item) => (
                    <div 
                      key={item.name}
                      className="p-3.5 bg-neutral-950/50 hover:bg-neutral-950 border border-neutral-900/80 hover:border-neutral-800 rounded-xl space-y-3 transition-all"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[8px] font-mono tracking-widest uppercase font-extrabold text-brand-highlight">
                            {item.category}
                          </span>
                        </div>
                        <h4 className="text-xs font-black text-neutral-200 uppercase tracking-wide">
                          {item.name}
                        </h4>
                      </div>

                      <div className="pl-1.5 border-l-2 border-brand-dominant/40">
                        <p className="text-[11px] leading-relaxed text-neutral-350 font-sans font-medium">
                          {item.remedyAction}
                        </p>
                      </div>

                      {/* Clickable Recommended Product Badges */}
                      <div className="space-y-1.5 pt-1">
                        <span className="text-[7.5px] font-mono uppercase tracking-widest text-neutral-500 font-bold block">
                          Formulation Synergies
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {item.recommendedProductIds.map((prodId) => (
                            <button
                              key={prodId}
                              onClick={() => handleProductDeepLink(prodId)}
                              className="text-[8px] font-bold bg-brand-dominant/10 hover:bg-brand-dominant/20 text-brand-dominant border border-brand-dominant/30 hover:border-brand-dominant/60 rounded px-2 py-1 flex items-center gap-1 transition-all cursor-pointer uppercase tracking-wider"
                            >
                              {prodId.replace(/-/g, " ")} <ArrowUpRight className="w-2.5 h-2.5 shrink-0" />
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Static Drawer Footer Notice */}
              <div className="p-3 bg-neutral-950 border-t border-neutral-900 text-center text-[9px] text-neutral-550 font-sans font-medium flex items-center justify-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-brand-highlight" /> No Approved Therapeutic Claims
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
