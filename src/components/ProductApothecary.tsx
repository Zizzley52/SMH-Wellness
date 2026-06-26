/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useRef, useEffect, useLayoutEffect } from "react";
import { SMH_PRODUCTS, SMHProduct } from "../data/products";
import { ProductCard } from "./ProductCard";
import { Search, Leaf, AlertCircle, ShoppingBag, X, CheckCircle2, ChevronRight, HelpCircle, Printer, Copy, Check, FileText, Twitter, Facebook, Linkedin, Share2 } from "lucide-react";
import { getProductImage } from "../utils/productImages";
import { motion } from "motion/react";

interface ProductApothecaryProps {
  onSelectProduct: (product: SMHProduct) => void;
  selectedProduct: SMHProduct | null;
  onCloseDetails: () => void;
}

const CATEGORIES = [
  "All",
  "The Pinnacle of Cellular Longevity",
  "Advanced Functional Beverages",
  "Advanced Oral Therapeutics & Supplements",
  "Transdermal Therapeutics & Botanical Oils",
  "Dermal Healing Rubs & Soaps"
];

export function ProductApothecary({
  onSelectProduct,
  selectedProduct,
  onCloseDetails
}: ProductApothecaryProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [copiedText, setCopiedText] = useState(false);
  const topAnchorRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (topAnchorRef.current) {
      topAnchorRef.current.scrollTop = 0;
    }
  }, [selectedProduct]);

  const filteredProducts = useMemo(() => {
    return SMH_PRODUCTS.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            product.tagline.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            product.healthOverview.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            product.scientificSynergy.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesCategory = activeCategory === "All" || product.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, activeCategory]);

  return (
    <div className="space-y-6">
      {/* Search and Category Filter Deck */}
      <div className="glass-panel rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-dominant/5 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center relative z-10">
          <div className="flex items-center gap-4">
            <div>
              <h3 className="text-lg font-bold font-display uppercase tracking-wider text-neutral-100 flex items-center gap-2">
                <Leaf className="w-5 h-5 text-brand-highlight" /> The SMH Wellness Products
              </h3>
              <p className="text-xs text-neutral-400 mt-1 max-w-xl">
                Select or filter clinical solutions containing natural botanicals and synergistic cellular therapies.
              </p>
            </div>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
            <input
              type="text"
              placeholder="Search by ingredient, name, category..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full bg-neutral-950/80 border border-neutral-850 rounded-xl pl-9 pr-4 py-2 text-xs text-neutral-200 placeholder-neutral-600 focus:outline-none focus:border-brand-highlight/60 transition-all font-mono"
            />
          </div>
        </div>

        {/* Categories Bar */}
        <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-neutral-800/40 text-[10px] relative z-10">
          {CATEGORIES.map(cat => {
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full border text-[9px] font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  activeCategory === cat
                    ? "bg-brand-dominant border-brand-dominant text-white shadow-sm"
                    : "bg-neutral-950/40 border-neutral-800/50 text-neutral-400 hover:text-neutral-250 hover:border-neutral-700"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid rendering */}
      <motion.div 
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.06
            }
          }
        }}
        initial="hidden"
        animate="visible"
        key={activeCategory + searchTerm}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {filteredProducts.map((product) => (
          <motion.div
            key={product.id}
            variants={{
              hidden: { opacity: 0, scale: 0.96, y: 18 },
              visible: { 
                opacity: 1, 
                scale: 1, 
                y: 0,
                transition: {
                  type: "spring",
                  stiffness: 90,
                  damping: 14
                }
              }
            }}
          >
            <ProductCard
              product={product}
              onOpenDetails={onSelectProduct}
            />
          </motion.div>
        ))}

        {filteredProducts.length === 0 && (
          <div className="glass-panel border border-neutral-800 rounded-2xl p-12 text-center col-span-3">
            <p className="text-xs text-neutral-400 font-mono">
              No products match your custom metrics or searches. Re-try with a broader search.
            </p>
          </div>
        )}
      </motion.div>

      {/* Expanded Details Modal Overlay */}
      {selectedProduct && (() => {
        const displayProduct = selectedProduct;

        const copyDossierText = () => {
          const title = `CLINICAL DETAILED INFORMATION: ${displayProduct.name}`;
          const line = "=========================================================";
          const content = `
${title}
${line}
Category: ${displayProduct.category}
Specifications: ${displayProduct.specs}
Tagline: "${displayProduct.tagline}"

EXCLUSIVE HEALTH FORMULATION SUMMARY:
${displayProduct.healthOverview}

CORE ACTIVE INGREDIENTS & BIO-SYNERGY:
${displayProduct.scientificSynergy.map(s => `- ${s}`).join("\n")}

PREVENTATIVE INDICATIONS:
${displayProduct.preventativeSupport.map(s => `- ${s}`).join("\n")}

SUPPORTIVE BENEFITS:
${displayProduct.supportiveBenefits.map(s => `- ${s}`).join("\n")}

RECOMMENDED INTAKE:
${displayProduct.requiredIntake}

SUGGESTED COMBINATIONS:
${displayProduct.suggestedCombinations.map(c => `- With ${c.name}: ${c.reason}`).join("\n")}
`;
          navigator.clipboard.writeText(content.trim());
          setCopiedText(true);
          setTimeout(() => setCopiedText(false), 2000);
        };

        const downloadDossierAsWord = () => {
          const title = `CLINICAL DETAILED INFORMATION: ${displayProduct.name}`;
          const line = "=========================================================";
          const content = `
${title}
${line}
Category: ${displayProduct.category}
Specifications: ${displayProduct.specs}
Tagline: "${displayProduct.tagline}"

EXCLUSIVE HEALTH FORMULATION SUMMARY:
${displayProduct.healthOverview}

CORE ACTIVE INGREDIENTS & BIO-SYNERGY:
${displayProduct.scientificSynergy.map(s => `- ${s}`).join("\n")}

PREVENTATIVE INDICATIONS:
${displayProduct.preventativeSupport.map(s => `- ${s}`).join("\n")}

SUPPORTIVE BENEFITS:
${displayProduct.supportiveBenefits.map(s => `- ${s}`).join("\n")}

RECOMMENDED INTAKE:
${displayProduct.requiredIntake}

SUGGESTED COMBINATIONS:
${displayProduct.suggestedCombinations.map(c => `- With ${c.name}: ${c.reason}`).join("\n")}

---------------------------------------------------------
COMPLIANT FORMULATION SUPPLEMENT NOTICE:
No Approved Therapeutic Claims. This formulation acts as a supporting lifestyle supplement and is not medically approved to diagnose, treat, or cure clinical diseases.
`;
          const blob = new Blob([content.trim()], { type: "application/msword;charset=utf-8" });
          const url = URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = url;
          link.download = `${displayProduct.id}_clinical_detailed_information.doc`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          URL.revokeObjectURL(url);
        };

        const handlePrint = () => {
          window.print();
        };

        return (
          <div className="fixed inset-0 z-50 bg-neutral-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-neutral-950 border border-neutral-800/80 rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200">
              {/* Modal header compliance disclaimers */}
              <div className="bg-charcoal-medium/95 px-6 py-5 border-b border-neutral-800/80 flex items-center justify-between">
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-brand-highlight font-extrabold">
                    {displayProduct.category}
                  </span>
                  <h3 className="font-display text-lg font-black uppercase tracking-wider text-neutral-100 mt-1">
                    {displayProduct.name}
                  </h3>
                </div>
                <button
                  onClick={onCloseDetails}
                  className="p-1 px-2.5 rounded hover:bg-neutral-800 text-neutral-400 hover:text-neutral-100 font-mono text-sm cursor-pointer transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal body */}
              <div ref={topAnchorRef} className="p-6 md:p-8 space-y-6 max-h-[70vh] overflow-y-auto text-xs md:text-sm">
                
                {/* Image and Primary details Beside each other on md/lg screens */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                  
                  {/* Left Column: Actual Product Image */}
                  <div className="space-y-4">
                    <div className="relative w-full h-64 md:h-76 rounded-2xl overflow-hidden bg-neutral-950 border border-neutral-800/80 group shadow-lg">
                      <div className="absolute inset-0 bg-gradient-to-tr from-brand-dominant/40 via-transparent to-brand-highlight/25 mix-blend-color z-10" />
                      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent/30 to-black/30 z-10" />
                      <img
                        src={getProductImage(displayProduct.id)}
                        alt={displayProduct.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      
                      {/* Visual gradient accent stripe across bottom of the image frame */}
                      <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-brand-dominant to-brand-highlight z-20" />
                      
                      <div className="absolute bottom-4 left-4 right-4 z-20 flex justify-between items-end gap-2 flex-wrap">
                        <div className="bg-neutral-950/95 backdrop-blur-md px-3 py-1.5 rounded-xl border border-neutral-800/80">
                          <span className="text-[8px] uppercase font-mono tracking-widest text-brand-highlight font-extrabold block">Product Image Profile</span>
                          <span className="text-[9px] text-neutral-300 font-bold font-mono uppercase mt-0.5 block">{displayProduct.specs}</span>
                        </div>
                      </div>
                    </div>
                    
                  </div>

                  {/* Right Column: Key description, tagline, sharing deck */}
                  <div className="space-y-4">
                    <div className="p-4 bg-brand-highlight/5 border border-brand-highlight/15 rounded-xl">
                      <span className="font-mono text-[8.5px] uppercase text-brand-highlight font-extrabold tracking-widest block mb-1">
                        Primary Clinician Spec Tagline
                      </span>
                      <p className="font-sans font-medium italic text-sm md:text-md text-neutral-150 leading-relaxed">
                        "{displayProduct.tagline}"
                      </p>
                    </div>

                    {/* Detailed Information Action & Sharing Deck */}
                    <div className="p-4 bg-neutral-950/60 border border-neutral-800/80 rounded-2xl space-y-3 shadow-md">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-neutral-900 pb-2.5">
                        <span className="font-mono text-[8.5px] uppercase text-neutral-400 font-extrabold tracking-widest block">
                          Utility & Sharing Deck
                        </span>
                        <div className="flex items-center gap-1.5 text-[8px] font-mono font-bold uppercase tracking-wider">
                          <span className="text-brand-highlight px-1.5 py-0.5 bg-brand-highlight/10 border border-brand-highlight/20 rounded-md">DIGITAL ATTESTED</span>
                        </div>
                      </div>
                      
                      <div className="flex flex-col gap-3">
                        {/* Utility Operations Buttons */}
                        <div className="flex flex-wrap gap-1.5">
                          <button
                            type="button"
                            onClick={copyDossierText}
                            className="px-2.5 py-1.5 bg-neutral-900 hover:bg-neutral-850 border border-neutral-800 hover:border-neutral-700 rounded-lg text-neutral-200 font-mono text-[9px] uppercase font-bold flex items-center gap-1.5 transition-all cursor-pointer select-none"
                          >
                            {copiedText ? (
                              <>
                                <Check className="w-3 h-3 text-emerald-400" /> Copied!
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3 text-neutral-400" /> Copy Text
                              </>
                            )}
                          </button>
                          
                          <button
                            type="button"
                            onClick={downloadDossierAsWord}
                            className="px-2.5 py-1.5 bg-neutral-900 hover:bg-neutral-850 border border-neutral-800 hover:border-neutral-700 rounded-lg text-neutral-200 font-mono text-[9px] uppercase font-bold flex items-center gap-1.5 transition-all cursor-pointer select-none"
                          >
                            <FileText className="w-3 h-3 text-neutral-400" /> Save Word
                          </button>
                          
                          <button
                            type="button"
                            onClick={handlePrint}
                            className="px-2.5 py-1.5 bg-neutral-900 hover:bg-neutral-850 border border-neutral-800 hover:border-neutral-700 rounded-lg text-neutral-200 font-mono text-[9px] uppercase font-bold flex items-center gap-1.5 transition-all cursor-pointer select-none"
                          >
                            <Printer className="w-3 h-3 text-neutral-400" /> Print
                          </button>
                        </div>
                        
                        {/* Social Media Sharing Panel */}
                        <div className="flex items-center gap-1.5 pt-1.5 border-t border-neutral-900/60">
                          <span className="font-mono text-[8px] text-neutral-400 uppercase tracking-wider font-extrabold mr-1">Share:</span>
                          
                          <a
                            href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                              `View the clinical detailed information of ${displayProduct.name} on SMH Wellness: "${displayProduct.tagline}"`
                            )}&url=${encodeURIComponent(displayProduct.purchaseUrl)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 bg-neutral-900 hover:bg-neutral-850 border border-neutral-800 hover:border-brand-highlight/50 rounded-lg text-neutral-400 hover:text-brand-highlight transition-all"
                            title="Share on X"
                          >
                            <Twitter className="w-3 h-3" />
                          </a>
                          
                          <a
                            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(displayProduct.purchaseUrl)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 bg-neutral-900 hover:bg-neutral-850 border border-neutral-800 hover:border-brand-highlight/50 rounded-lg text-neutral-400 hover:text-brand-highlight transition-all"
                            title="Share on Facebook"
                          >
                            <Facebook className="w-3 h-3" />
                          </a>
                          
                          <a
                            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(displayProduct.purchaseUrl)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 bg-neutral-900 hover:bg-neutral-850 border border-neutral-800 hover:border-brand-highlight/50 rounded-lg text-neutral-400 hover:text-brand-highlight transition-all"
                            title="Share on LinkedIn"
                          >
                            <Linkedin className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                    {/* Bottle specifications & usage guidance (full-width) */}
                    <div className="flex gap-4 p-4 bg-neutral-950/70 border border-neutral-850 rounded-xl font-mono text-[10px] w-full items-center">
                      <span className="text-neutral-500 uppercase font-bold text-[8px]">Specs: <span className="text-neutral-200">{displayProduct.specs}</span></span>
                      <span className="text-neutral-500 uppercase font-bold text-[8px]">Ages: <span className="text-neutral-200">{displayProduct.recommendedAges}</span></span>
                      <span className="text-neutral-500 uppercase font-bold text-[8px]">Intake: <span className="text-neutral-200">{displayProduct.requiredIntake}</span></span>
                      <span className="text-neutral-500 uppercase font-bold text-[8px]">Target: <span className="text-neutral-200">{displayProduct.targetDemographics}</span></span>
                    </div>

                {/* Health Overview detailing */}
                <div className="space-y-4">
                  <div className="space-y-2 text-xs md:text-sm">
                    <span className="font-mono text-[9px] uppercase font-bold tracking-wider text-neutral-400 block pb-1 border-b border-neutral-800/50">
                      Exclusive Health Formulation Summary
                    </span>
                    <p className="text-neutral-300 leading-relaxed text-xs">
                      {displayProduct.healthOverview}
                    </p>
                  </div>

                  {displayProduct.deepMarketInsight && (
                    <div className="space-y-2 text-xs md:text-sm">
                      <span className="font-mono text-[9px] uppercase font-bold tracking-wider text-neutral-400 block pb-1 border-b border-neutral-800/50">
                        Deep Market Insight
                      </span>
                      <p className="text-neutral-350 leading-relaxed text-xs font-serif italic bg-neutral-950/20 p-3 rounded-xl border border-neutral-900/30">
                        "{displayProduct.deepMarketInsight}"
                      </p>
                    </div>
                  )}

                  {displayProduct.formulationSynergy && (
                    <div className="space-y-2 text-xs md:text-sm">
                      <span className="font-mono text-[9px] uppercase font-bold tracking-wider text-brand-highlight block pb-1 border-b border-neutral-800/50">
                        Formulation Synergy Matrix
                      </span>
                      <p className="text-neutral-300 leading-relaxed text-xs bg-neutral-950/30 p-3 rounded-xl border border-neutral-900/50">
                        {displayProduct.formulationSynergy}
                      </p>
                    </div>
                  )}

                  {displayProduct.beyondTheCore && (
                    <div className="space-y-2 text-xs md:text-sm">
                      <span className="font-mono text-[9px] uppercase font-bold tracking-wider text-neutral-400 block pb-1 border-b border-neutral-800/50">
                        Beyond the Core: Premium Broad-Spectrum Benefits
                      </span>
                      <p className="text-neutral-300 leading-relaxed text-xs bg-neutral-950/25 p-3 rounded-xl border border-neutral-900/40">
                        {displayProduct.beyondTheCore}
                      </p>
                    </div>
                  )}

                  {displayProduct.supportiveBenefits && displayProduct.supportiveBenefits.length > 0 && (
                    <div className="space-y-2 text-xs md:text-sm">
                      <span className="font-mono text-[9px] uppercase font-bold tracking-wider text-neutral-400 block pb-1 border-b border-neutral-800/50">
                        Supportive Benefits
                      </span>
                      <ul className="list-disc list-inside text-neutral-300 leading-relaxed text-xs space-y-1">
                        {displayProduct.supportiveBenefits.map((benefit, idx) => (
                          <li key={idx}>{benefit}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {displayProduct.clinicalInsights && displayProduct.clinicalInsights.length > 0 && (
                    <div className="space-y-3">
                      <span className="font-mono text-[9px] uppercase font-bold tracking-wider text-neutral-400 block pb-1 border-b border-neutral-800/50">
                        Clinical Insights & Affiliated Studies
                      </span>
                      <div className="space-y-2">
                        {displayProduct.clinicalInsights.map((insight, idx) => (
                          <div key={idx} className="bg-neutral-950/40 p-3 rounded-xl border border-neutral-900 text-xs text-neutral-300 leading-relaxed">
                            <span className="font-bold text-brand-highlight uppercase block text-[9.5px] font-mono mb-1">
                              {insight.split(":")[0]}:
                            </span>
                            <span>{insight.split(":").slice(1).join(":") || ""}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Scientific synergies details */}
                <div className="space-y-3">
                  <span className="font-mono text-[9px] uppercase font-bold tracking-wider text-brand-highlight block pb-1 border-b border-neutral-850">
                    Core Actives & Bio-Synergy
                  </span>
                  <div className="space-y-2">
                    {displayProduct.scientificSynergy.map((syn, idx) => (
                      <div key={idx} className="flex gap-2.5 items-start text-xs text-neutral-300 bg-neutral-950/40 p-3 rounded-xl border border-neutral-900">
                        <ChevronRight className="w-4 h-4 text-brand-highlight shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-neutral-110 font-bold">{syn.split(":")[0]}:</strong>
                          <span className="text-neutral-350 leading-relaxed ml-1">{syn.split(":")[1] || ""}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Preventative diagnostic supports */}
                <div className="space-y-3">
                  <span className="font-mono text-[9px] uppercase font-bold tracking-wider text-neutral-400 block pb-1 border-b border-neutral-800">
                    Preventative Indications
                  </span>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-neutral-400">
                    {displayProduct.preventativeSupport.map((sup, idx) => (
                      <li key={idx} className="flex gap-2 items-start bg-neutral-950/30 p-2.5 rounded-xl border border-neutral-900/40">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{sup}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Product Synergistic Combination Stacks */}
                <div className="space-y-3">
                  <span className="font-mono text-[9px] uppercase font-bold tracking-wider text-brand-highlight block pb-1 border-b border-neutral-800">
                    Synergistic Clinical Combinations
                  </span>
                  <div className="grid grid-cols-1 gap-3 text-xs font-sans">
                     {displayProduct.suggestedCombinations.map((combo, idx) => {
                      const cleanName = combo.name.toLowerCase().replace(/[^a-z0-9]/g, '');
                      // Search inside SMH_PRODUCTS for a matching item
                      const associatedProduct = SMH_PRODUCTS.find(p => {
                        const pNorm = p.name.toLowerCase().replace(/[^a-z0-9]/g, '');
                        const pIdNorm = p.id.toLowerCase().replace(/[^a-z0-9]/g, '');
                        return pNorm === cleanName || 
                               pIdNorm === cleanName || 
                               pNorm.includes(cleanName) || 
                               cleanName.includes(pNorm);
                      });

                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => associatedProduct && onSelectProduct(associatedProduct)}
                          disabled={!associatedProduct}
                          className={`p-4 rounded-xl text-left border transition-all duration-300 flex items-center gap-4 group w-full ${
                            associatedProduct 
                              ? "bg-neutral-950/70 border-neutral-800 hover:border-brand-highlight hover:bg-neutral-900 cursor-pointer shadow-sm hover:shadow-brand-highlight/10" 
                              : "bg-neutral-950/30 border-neutral-900/60 opacity-65 cursor-default font-sans text-neutral-500"
                          }`}
                        >
                          {associatedProduct && (
                             <img 
                                src={getProductImage(associatedProduct.id)} 
                                alt={associatedProduct.name}
                                className="w-20 h-20 rounded-lg object-cover"
                             />
                          )}
                          <div className="flex flex-col flex-1">
                              <div className="flex items-center justify-between w-full">
                                <span className="font-bold text-neutral-200 group-hover:text-brand-highlight uppercase tracking-tight text-[11px] transition-colors">
                                  With {combo.name}
                                </span>
                                {associatedProduct && (
                                  <span className="font-mono text-[8px] bg-brand-highlight/10 text-brand-highlight px-1.5 py-0.5 rounded border border-brand-highlight/25 uppercase font-bold tracking-wider group-hover:bg-brand-highlight group-hover:text-neutral-950 transition-all">
                                    VIEW
                                  </span>
                                )}
                              </div>
                              <p className="text-[11px] text-neutral-400 group-hover:text-neutral-300 leading-relaxed font-serif italic mt-1 transition-colors">
                                "{combo.reason}"
                              </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Bottom absolute compliance banner */}
                <div className="p-4 bg-yellow-950/5 border border-yellow-800/30 rounded-xl leading-normal text-xs text-neutral-400 space-y-2">
                  <div className="flex gap-2 items-start text-xs">
                    <AlertCircle className="w-5 h-5 text-brand-highlight shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-neutral-300 uppercase tracking-wider block text-[10px] mb-0.5">
                        Compliant Formulation Supplement Notice
                      </strong>
                      <p className="text-[11px] leading-relaxed">
                        No Approved Therapeutic Claims. This formulation acts as a supporting lifestyle supplement and is not medically approved to diagnose, treat, or cure clinical diseases.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal footer buy controls */}
              <div className="bg-charcoal-medium px-6 py-4 border-t border-neutral-800 flex justify-between items-center gap-4 text-xs">
                <span className="font-mono text-neutral-500 text-[10px]" />
                <div className="flex gap-3">
                  <button
                    onClick={onCloseDetails}
                    className="px-4 py-2 border border-neutral-700 hover:border-neutral-500 hover:text-neutral-200 text-neutral-450 rounded-lg font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer"
                  >
                    Close
                  </button>
                  <a
                    href={displayProduct.purchaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    referrerPolicy="no-referrer"
                    className="px-6 py-2 bg-brand-highlight hover:bg-brand-highlight-dark text-neutral-950 font-black rounded-lg uppercase tracking-wider flex items-center gap-1.5 transition-all duration-300 cursor-pointer shadow-md shadow-brand-highlight/25"
                  >
                    <ShoppingBag className="w-4 h-4" /> Buy Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
