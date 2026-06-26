/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { SMHProduct } from "../data/products";
import { ShoppingBag, Leaf, Check, Info, HelpCircle } from "lucide-react";
import { getProductImage } from "../utils/productImages";
import { LAYMAN_PRODUCT_MAP } from "../utils/laymanTerms";
import { motion, AnimatePresence } from "motion/react";

interface ProductCardProps {
  key?: string;
  product: SMHProduct;
  onOpenDetails?: (product: SMHProduct) => void;
}

export function ProductCard({ product, onOpenDetails }: ProductCardProps) {
  const [hoveredActiveIdx, setHoveredActiveIdx] = React.useState<number | null>(null);

  return (
    <div className="group relative glass-panel glass-panel-hover rounded-2xl overflow-hidden transition-all duration-300 flex flex-col justify-between h-full shadow-lg">
      {/* Product Image Frame with Dominant Gold/Green Color Gradient Vignette */}
      <div className="relative h-64 w-full overflow-hidden bg-neutral-950 aspect-square">
        {/* Subtle glowing color mesh gradient combining dominant green and highlight orange */}
        <div className="absolute inset-0 bg-gradient-to-tr from-brand-dominant/30 via-transparent to-brand-highlight/20 mix-blend-color z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-neutral-950 z-10" />
        
        <img
          src={getProductImage(product.id)}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
        />

        {/* Absolute category badge */}
        <div className="absolute top-3 left-3 right-3 z-20">
          <span className="font-mono text-[8px] uppercase tracking-wider text-neutral-100 bg-brand-dominant/90 border border-brand-dominant px-2.5 py-1 rounded-full shadow-md font-extrabold backdrop-blur-sm truncate block max-w-[80%]">
            {product.category}
          </span>
        </div>
      </div>

      {/* Product Content Block */}
      <div className="p-6 pt-2 flex-1 flex flex-col justify-between">
        <div>
          {/* Identity & Specs */}
          <div className="flex justify-between items-start gap-2 mt-1">
            <h4 className="font-display text-base font-black text-neutral-100 uppercase tracking-wider group-hover:text-brand-highlight transition-colors duration-250 leading-snug">
              {product.name}
            </h4>
            <span className="font-mono text-[9px] text-brand-dominant bg-neutral-950/80 border border-neutral-800/80 px-2.5 py-0.5 rounded-full shrink-0 font-bold">
              {product.specs.split("|")[0]}
            </span>
          </div>

          {/* Combined Color Gradient Accent Separator Line */}
          <div className="h-[2px] w-full bg-gradient-to-r from-brand-dominant to-brand-highlight my-3 opacity-80" />

          {/* Tagline */}
          <p className="font-sans font-medium text-xs italic text-neutral-300 pl-3 border-l-2 border-brand-highlight mb-3">
            "{product.tagline}"
          </p>

          {/* Brief Overview */}
          <p className="text-[11px] text-neutral-450 line-clamp-3 mb-4 leading-relaxed font-sans">
            {product.healthOverview}
          </p>
        </div>

        {/* Synergies Quickview */}
        <div className="space-y-1.5 mb-4">
          <span className="text-[8.5px] font-mono text-brand-highlight font-extrabold uppercase tracking-widest flex items-center gap-1">
            <Leaf className="w-3 h-3 text-brand-highlight" /> Core Bio-Actives
          </span>
          <div className="grid grid-cols-2 gap-1">
            {product.scientificSynergy.slice(0, 4).map((syn, idx) => {
              const cleaned = syn.split(":")[0];
              const isActive = hoveredActiveIdx === idx;
              return (
                <button
                  type="button"
                  key={idx}
                  onMouseEnter={() => setHoveredActiveIdx(idx)}
                  onMouseLeave={() => setHoveredActiveIdx(null)}
                  className={`text-[9.5px] font-mono px-2.5 py-1 rounded-lg border transition-all duration-200 flex items-center gap-1 cursor-pointer truncate ${
                    isActive 
                      ? "bg-brand-highlight/25 border-brand-highlight text-brand-highlight shadow-[0_0_12px_rgba(245,158,11,0.1)] font-bold scale-[1.02]"
                      : "bg-neutral-950/70 border-neutral-900/50 text-neutral-400 hover:border-neutral-750 hover:text-neutral-200"
                  }`}
                  aria-label={`View layman terms for ${cleaned}`}
                >
                  <span className="truncate">{cleaned}</span>
                  <HelpCircle className="w-2.5 h-2.5 opacity-60 text-brand-highlight shrink-0" />
                </button>
              );
            })}
          </div>

          <AnimatePresence>
            {hoveredActiveIdx !== null && (() => {
              const syn = product.scientificSynergy[hoveredActiveIdx];
              if (!syn) return null;
              const name = syn.split(":")[0];
              const laymanSynergies = LAYMAN_PRODUCT_MAP[product.id]?.scientificSynergy || [];
              const laymanItem = laymanSynergies.find(s => s.toLowerCase().startsWith(name.toLowerCase())) || syn;
              const explanation = laymanItem.split(":")[1]?.trim() || syn.split(":")[1]?.trim() || "Active bio-synergetic ingredient.";
              
              return (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="p-3.5 rounded-xl bg-neutral-950/95 border border-brand-highlight/35 text-[10.5px] leading-relaxed text-neutral-300 font-sans shadow-xl shadow-black/40 mt-2"
                >
                  <div className="flex justify-between items-center mb-1.5 pb-1 border-b border-neutral-900">
                    <span className="font-mono text-[8px] uppercase tracking-wider text-brand-highlight font-black">
                      {name}
                    </span>
                    <span className="text-[7px] text-neutral-500 font-mono tracking-wider font-extrabold border border-neutral-800 px-1 rounded uppercase">
                      Function
                    </span>
                  </div>
                  <p className="text-neutral-350 italic font-medium">
                    "{explanation}"
                  </p>
                </motion.div>
              );
            })()}
          </AnimatePresence>
        </div>
      </div>

      {/* Buy and Action triggers */}
      <div className="px-6 pb-6 pt-1">
        <div className="flex gap-2.5">
          <button
            onClick={() => onOpenDetails?.(product)}
            className="flex-1 py-2 px-3 rounded-xl bg-neutral-900 border border-neutral-805 text-neutral-300 hover:text-white hover:bg-neutral-850 hover:border-neutral-700 text-[10px] font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-1 cursor-pointer"
          >
            <Info className="w-3.5 h-3.5 text-neutral-400" /> Detailed Information
          </button>
          
          <a
            href={product.purchaseUrl}
            target="_blank"
            rel="noopener noreferrer"
            referrerPolicy="no-referrer"
            className="flex-1 py-2 px-3 rounded-xl bg-brand-highlight hover:bg-brand-highlight-dark text-neutral-950 text-[10px] font-black uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer shadow-md shadow-brand-highlight/10 hover:shadow-brand-highlight/20"
          >
            <ShoppingBag className="w-3.5 h-3.5" /> Buy Now
          </a>
        </div>
      </div>
    </div>
  );
}
