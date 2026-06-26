/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { ConsultationFlow } from "./components/ConsultationFlow";
import { SymptomChecker } from "./components/SymptomChecker";
import { ProductApothecary } from "./components/ProductApothecary";
import { ConsultationProfile, ConsultationResult } from "./types";
import { SMH_PRODUCTS, SMHProduct } from "./data/products";
import { ShieldCheck, Calendar, Info, Heart, Award, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [activeTab, setActiveTab] = useState<"consult" | "symptoms" | "apothecary">("consult");

  // Load persistent consultation records
  const [profile, setProfile] = useState<ConsultationProfile | null>(() => {
    const saved = localStorage.getItem("smh-personal-profile");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to load profile", e);
      }
    }
    return null;
  });

  const [result, setResult] = useState<ConsultationResult | null>(() => {
    const saved = localStorage.getItem("smh-personal-result");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to load result", e);
      }
    }
    return null;
  });

  const [selectedProduct, setSelectedProduct] = useState<SMHProduct | null>(null);

  // Trigger diagnostic details expanded drawer
  const handleOpenProductDetails = (productIdOrProduct: string | SMHProduct) => {
    if (typeof productIdOrProduct === "string") {
      const match = SMH_PRODUCTS.find(p => p.id === productIdOrProduct);
      if (match) {
        setSelectedProduct(match);
      }
    } else {
      setSelectedProduct(productIdOrProduct);
    }
    setActiveTab("apothecary");
  };

  const handleConsultationCompleted = (newResult: ConsultationResult, newProfile: ConsultationProfile) => {
    setProfile(newProfile);
    setResult(newResult);
    localStorage.setItem("smh-personal-profile", JSON.stringify(newProfile));
    localStorage.setItem("smh-personal-result", JSON.stringify(newResult));
  };

  const handleClearConsultation = () => {
    setProfile(null);
    setResult(null);
    localStorage.removeItem("smh-personal-profile");
    localStorage.removeItem("smh-personal-result");
  };

  const recommendedIds = result ? result.recommendedProductIds : [];

  return (
    <div className="min-h-screen flex flex-col justify-between selection:bg-brand-highlight selection:text-neutral-950 font-sans">
      {/* Dynamic branding header with glassmorphism terminology toggler */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onOpenDetails={handleOpenProductDetails}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-6 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Dynamic content wrapper based on active nav tab */}
            {activeTab === "consult" && (
              <ConsultationFlow
                onConsultationCompleted={handleConsultationCompleted}
                savedProfile={profile}
                savedResult={result}
                onClear={handleClearConsultation}
                onOpenDetails={handleOpenProductDetails}
              />
            )}

            {activeTab === "symptoms" && (
              <SymptomChecker 
                onOpenDetails={handleOpenProductDetails} 
              />
            )}

            {activeTab === "apothecary" && (
              <ProductApothecary
                onSelectProduct={setSelectedProduct}
                selectedProduct={selectedProduct}
                onCloseDetails={() => setSelectedProduct(null)}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer layout containing standard mandatory medical and natural supplement limits warnings */}
      <footer className="glass-panel border-t border-neutral-800/60 py-10 mt-12 text-center text-xs text-neutral-500">
        <div className="max-w-4xl mx-auto px-6 space-y-6">
          {/* Badge links and partners */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-[10px] font-mono uppercase tracking-widest text-neutral-400">
            <span className="flex items-center gap-1.5 border border-neutral-800/80 px-3 py-1 bg-neutral-950/80 rounded-lg">
              <Award className="w-3.5 h-3.5 text-brand-highlight" /> SMH Official Detailed Product Information Portal
            </span>
            <a
              href="https://smh-wellness.com/"
              target="_blank"
              rel="noopener noreferrer"
              referrerPolicy="no-referrer"
              className="flex items-center gap-1 border border-neutral-800/80 px-3 py-1 bg-neutral-950/80 rounded-lg hover:border-brand-highlight hover:text-brand-highlight transition-all"
            >
              smh-wellness.com <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="space-y-3 max-w-3xl mx-auto text-neutral-400">
            <p className="font-mono text-[9px] uppercase tracking-widest text-brand-highlight font-bold">
              Standard Compliance & Medical Disclaimer Registry
            </p>
            <p className="leading-relaxed text-[11px]">
              Every analysis, report statement, and cofactor stack presented by the SMH Wellness portal acts strictly as general nutritional and dietary support education. These statements or product recommendations do not constitute official clinical medical advice, diagnostics, or prescriptions, and do not replace active consultation with a certified doctor/physician under standard regulatory codes.
            </p>
            <p className="leading-relaxed text-[11px]">
              <strong className="text-neutral-300">Natural Supplement Disclaimer:</strong> There are no approved therapeutic claims for items, ingredients, and formulations cataloged. Always seek medical guidance from a prescribing wellness physician prior to modifying supplement practices.
            </p>
          </div>

          <div className="pt-6 border-t border-neutral-900/60 text-[10px] text-neutral-500 font-mono">
            &copy; {new Date().getFullYear()} SMH WELLNESS. Your Way To Wellness All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
