/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { SMH_PRODUCTS } from "../data/products";
import { Search, ClipboardList, Thermometer, ShieldCheck, Leaf } from "lucide-react";
import { motion } from "motion/react";

interface SymptomCheckerProps {
  onOpenDetails: (productId: string) => void;
}

interface SymptomPreset {
  name: string;
  category: "Cardiovascular" | "Respiratory" | "Nervous" | "Digestive" | "Skeletal" | "Muscular" | "Immune" | "Endocrine" | "Integumentary" | "Urinary" | "Reproductive";
  recommendedProductIds: string[];
  remedyAction: string;
  chemicalInsight: string;
}

const SYMPTOM_PRESETS: SymptomPreset[] = [
  // CARDIOVASCULAR (6 items)
  {
    name: "Heart Flutter, Cold Extremities or Vascular Resistance",
    category: "Cardiovascular",
    recommendedProductIds: ["power-mg-plus", "kape-natin"],
    remedyAction: "Supplement ionic magnesium and avoid refined sodium to balance vascular resistance.",
    chemicalInsight: "Chronic lack of intracellular magnesium raises extracellular calcium, triggering mild vasospasms, cold hands/feet, and cardiac flutters."
  },
  {
    name: "Peripheral Vasospasm & Icy Limb Sensation",
    category: "Cardiovascular",
    recommendedProductIds: ["nitric-boost", "power-mg-plus"],
    remedyAction: "Integrate oral nitric oxide precursors with bioavailable magnesium to restore peripheral circulation.",
    chemicalInsight: "Micro-capillary restriction arises from endothelial dysfunction and calcium loading inside vascular walls, causing cold hands and feet."
  },
  {
    name: "Positional Lightheadedness & Vascular Inelasticity",
    category: "Cardiovascular",
    recommendedProductIds: ["nitric-boost", "mira-kol-powder"],
    remedyAction: "Hydrate immediately with cellular trace minerals and arginine-based vaso-dilators to buffer rapid blood pressure changes.",
    chemicalInsight: "Compromised arterial compliance slows baroreceptor response times when transitioning from sitting to standing postures."
  },
  {
    name: "Arterial Calcification Risk & Poor Mineral Bonding",
    category: "Cardiovascular",
    recommendedProductIds: ["power-mg-plus", "mgvitmin"],
    remedyAction: "Utilize organic magnesium cofactors and vitamin D3 matrix to ensure calcium is routed to skeletal structures instead of vessels.",
    chemicalInsight: "Insufficient mineral chaperones allow unbonded calcium to crystalize within arterial tissues, promoting vascular hardening."
  },
  {
    name: "Sluggish Circulation & Cold Muscle Beds",
    category: "Cardiovascular",
    recommendedProductIds: ["mg-ginger-oil", "nitric-boost"],
    remedyAction: "Apply thermogenic transdermal gingerols and increase systemic nitric-oxide outputs to expand capillaries.",
    chemicalInsight: "Sluggish systemic blood flow deprives muscle fibers of radiant oxidative heating, inducing full-body thermal discomfort."
  },
  {
    name: "Circulatory Gravity Pull & Lower Limb Heavy Sensation",
    category: "Cardiovascular",
    recommendedProductIds: ["mg-iyashi-oil", "nitric-boost"],
    remedyAction: "Massage calf structures upwards using lipid-carrier magnesium oil while consuming systemic vascular support.",
    chemicalInsight: "Gravitational fluid stagnation in lower limbs indicates venous insufficiency, which can be mitigated via improved vascular tone."
  },

  // RESPIRATORY (6 items)
  {
    name: "Bronchial Wheezing, Congestion or Airways Tension",
    category: "Respiratory",
    recommendedProductIds: ["mg-rub", "mg-iyashi-oil"],
    remedyAction: "Incorporate transdermal magnesium rub protocols on upper thoracic areas to physically promote bronchus dilation.",
    chemicalInsight: "Magnesium ions act as natural calcium channel blockers in smooth bronchial tissues, physically relieving airway tension."
  },
  {
    name: "Intercostal Bronchial Spasms & Airway Hyperexcitability",
    category: "Respiratory",
    recommendedProductIds: ["mg-iyashi-spray", "power-mg-plus"],
    remedyAction: "Employ transdermal magnesium spray on thoracic skin alongside systemic muscle relaxants.",
    chemicalInsight: "Bronchial smooth muscles constrict when calcium influx goes unopposed by magnesium ions, reducing airflow volumes."
  },
  {
    name: "Dry Bronchial Cough & Friction Sensations",
    category: "Respiratory",
    recommendedProductIds: ["mg-iyashi-spray", "vit-plus-vitamin-c-plus"],
    remedyAction: "Apply vaporized cooling botanicals topically to throat and supplement with alkaline ascorbates.",
    chemicalInsight: "Epithelial cell irritation in respiratory paths triggers hypersensitive cough-reflex arcs, giving rise to persistent coughs."
  },
  {
    name: "Sinus Congestion & Thick Mucoprotein Accumulations",
    category: "Respiratory",
    recommendedProductIds: ["ginger-rub", "vit-plus-vitamin-c-plus"],
    remedyAction: "Rub thermogenic negative ion formulas onto upper lung regions and maximize white blood cell activators.",
    chemicalInsight: "Thick mucoprotein cross-linking clogs respiratory sinus passages, reducing cellular oxygenation during recovery."
  },
  {
    name: "Diaphragm Muscle Tension & Shallow Breathing",
    category: "Respiratory",
    recommendedProductIds: ["mg-iyashi-oil", "power-mg-plus"],
    remedyAction: "Massage transdermal magnesium oil onto intercostal zones to calm deep diaphragmatic loops.",
    chemicalInsight: "Structural breathing limitations occur when muscle cramps affect accessory breathing muscles due to localized mineral imbalances."
  },
  {
    name: "Dry Throat Membranes & Pathological Vulnerability",
    category: "Respiratory",
    recommendedProductIds: ["mg-iyashi-spray", "vit-plus-vitamin-c-plus"],
    remedyAction: "Deploy botanical cooling sprays to coat throat membranes while taking antiviral zinc helpers.",
    chemicalInsight: "Depleted secretory IgA antibodies weaken the body's primary respiratory and oral pathogen barriers."
  },

  // NERVOUS (6 items)
  {
    name: "Insomnia, Restless Legs or Nervous System Hyperactivity",
    category: "Nervous",
    recommendedProductIds: ["power-mg-plus", "mg-iyashi-oil", "mg-rub"],
    remedyAction: "Engage in magnesium transdermal oil calf sweeps on 30-minute bedtime intervals to down-regulate nervous system alerts.",
    chemicalInsight: "Nocturnal neuromuscular irritation is typically caused by extracellular calcium overload, signaling an urgent requirement for ionic magnesium cofactor stabilization."
  },
  {
    name: "Sleep-Onset Hyperactivity & Excessive Motor Alerts",
    category: "Nervous",
    recommendedProductIds: ["power-mg-plus", "mg-iyashi-oil"],
    remedyAction: "Administer organic magnesium before bed to act as a natural NMDA receptor block in neurons.",
    chemicalInsight: "Excess glutamate triggers neuronal hyper-excitation, preventing the transition into deep slow-wave restful sleep cycles."
  },
  {
    name: "Synaptic Signal Lag & Poor Morning Energy",
    category: "Nervous",
    recommendedProductIds: ["kape-natin", "mira-kol-powder"],
    remedyAction: "Drink adaptogenic non-acidic functional beverages paired with bio-electric conducting minerals.",
    chemicalInsight: "Poor cellular conductivity and elevated morning cortisol dampens signal transmissions across cerebral synapses."
  },
  {
    name: "Orbital Muscle Excitability & Screen Light Stiff Eye",
    category: "Nervous",
    recommendedProductIds: ["midas-drops", "power-mg-plus"],
    remedyAction: "Use mineralized electrolyte drops to replenish corneal surfaces while calming the orbital muscle motor nerves.",
    chemicalInsight: "Flickering monitor blue-light over-stimulates the optic nerve pathway, exhausting localized magnesium caches in eye muscles."
  },
  {
    name: "Sensory Processing Fatigue & Memory Overload",
    category: "Nervous",
    recommendedProductIds: ["green-power", "mira-kol-powder"],
    remedyAction: "Cleanse heavy metals with cellular green chelators to maximize metabolic bio-electricity.",
    chemicalInsight: "Heavy metal residues block receptor sites in the brain, dragging down cognitive processing speeds."
  },
  {
    name: "Anxious Adrenaline Jitters & Sympathetic DOMS Tension",
    category: "Nervous",
    recommendedProductIds: ["power-mg-plus", "kape-natin"],
    remedyAction: "Avoid harsh chemical energy drinks. Switch to adaptogenic herbs and magnesium complexes.",
    chemicalInsight: "High stress depletes central catecholamine levels, leaving nerves hypersensitive to adrenaline bursts."
  },

  // DIGESTIVE (6 items)
  {
    name: "Post-Meal Acid Bloating, Reflux or Slow Indigestion",
    category: "Digestive",
    recommendedProductIds: ["ketoklenz", "carbo-x", "kape-natin"],
    remedyAction: "Utilize non-acidic gut-alkalizing dietary prebiotics and take carbohydrate action-blockers before heavy food ingestion.",
    chemicalInsight: "Sluggish digestive motility and postprandial blood sugar spikes trigger gut microbial distress, creating high inflammatory gases, reflux, and bloating."
  },
  {
    name: "Hyper-Acidic Gastric Reflux & Esophageal Burn",
    category: "Digestive",
    recommendedProductIds: ["kape-natin", "ketoklenz"],
    remedyAction: "Switch to highly alkalizing moringa-barley beverage mixes to neutralize hyper-acidic digestive secretions.",
    chemicalInsight: "Lower esophageal sphincter weakness is aggravated by severe systemic acidity and artificial dietary irritants."
  },
  {
    name: "Irregular Intestinal Motions & Retained Dry Stools",
    category: "Digestive",
    recommendedProductIds: ["ketoklenz", "green-power"],
    remedyAction: "Employ gentle colon-sweeping prebiotics alongside chlorophyll liver purifiers to restore natural bowel motility.",
    chemicalInsight: "Inadequate prebiotic fiber reduces fecal water weight and paralyses beneficial gut-lining mucosal cells."
  },
  {
    name: "Carbohydrate Intolerance & Sluggish Gut Processing",
    category: "Digestive",
    recommendedProductIds: ["carbo-x", "ketoklenz"],
    remedyAction: "Ingress glucose interceptors prior to heavy carbohydrate intakes to slow down starch conversion.",
    chemicalInsight: "Sudden glucose gluts draw fluid into gut loops, stressing pancreatic endocrine functions and triggering severe tiredness."
  },
  {
    name: "Gastrointestinal Electrolyte Loss & Low Cellular Uptake",
    category: "Digestive",
    recommendedProductIds: ["mira-kol-powder", "green-power"],
    remedyAction: "Recharge gastrointestinal bio-electric circuits with cell-conductive ionic micro-nutrients.",
    chemicalInsight: "Damaged microvilli lack the bio-electric charge gradient required for active transport of vital food nutrients."
  },
  {
    name: "Microbiome Exhaustion & Unstable Gas Fermentations",
    category: "Digestive",
    recommendedProductIds: ["ketoklenz", "mgvitmin"],
    remedyAction: "Sustain stomach defense barriers with liquid mineral cofactors and prebiotic cacao blends.",
    chemicalInsight: "Destruction of helpful gut microbiome populations shifts metabolic balance towards toxic, gas-producing strains."
  },

  // SKELETAL (6 items)
  {
    name: "Limb Bone Demineralization Risk & Matrix Leaking",
    category: "Skeletal",
    recommendedProductIds: ["power-mg-plus", "mira-kol-powder"],
    remedyAction: "Supply complete magnesium-calcium-zinc-D3 matrices to support osteoblast bone-building mechanisms.",
    chemicalInsight: "Inadequate mineral intake forces osteoclast cells to dissolve structural skeletal bones to normalize blood pH values."
  },
  {
    name: "Synovial Calcification, Joint Crepitus & Bone Grinding",
    category: "Skeletal",
    recommendedProductIds: ["mg-ginger-oil", "mgvitmin"],
    remedyAction: "Apply thermogenic transdermal minerals and drink liquid calcium carriers with D3 factors.",
    chemicalInsight: "Epithelial or soft tissues gather calcium salts when bone calcium binders are deficient, causing noisy grinding joints."
  },
  {
    name: "Systemic Bone Density Stress & Carbonate Leaking",
    category: "Skeletal",
    recommendedProductIds: ["mira-kol-powder", "mgvitmin"],
    remedyAction: "Incorporate trace mineral solutions and calcium cofactors directly into daily hydration protocols.",
    chemicalInsight: "Chronic systemic acidity robs bone matrices of alkaline carbonate buffers to counteract metabolic waste."
  },
  {
    name: "Joint Cartilage Wear & Low Synovial Fluid Levels",
    category: "Skeletal",
    recommendedProductIds: ["mg-iyashi-oil", "saikou-white"],
    remedyAction: "Apply deep transdermal oils and internal marine collagens to preserve tissue lubrication.",
    chemicalInsight: "Dehydrated joint cartilage layers experience high friction wear, promoting progressive structural erosion."
  },
  {
    name: "Slow Bone Repair & Weak Osteoid Collagen Build",
    category: "Skeletal",
    recommendedProductIds: ["vit-plus-vitamin-c-plus", "mgvitmin"],
    remedyAction: "Take alkaline non-acidic ascorbates with trace minerals to boost swift skeletal collagen repairs.",
    chemicalInsight: "Bone healing processes require a dense supply of ascorbic acid to synthesize the initial collagen osteoid template."
  },
  {
    name: "Bone Cortex Soreness & Periosteum Nerve Friction",
    category: "Skeletal",
    recommendedProductIds: ["power-mg-plus", "mg-iyashi-oil"],
    remedyAction: "Calm the periosteum nerve sheaths using highly absorbable transdermal oil massaged onto painful bony landmarks.",
    chemicalInsight: "Mineral starvation in the skeletal outer bone lining raises local inflammatory bone pain signals at night."
  },

  // MUSCULAR (6 items)
  {
    name: "Severe Muscle Cramps, Twitches or Skeletal Spasms",
    category: "Muscular",
    recommendedProductIds: ["power-mg-plus", "mg-iyashi-oil", "mg-rub"],
    remedyAction: "Administer transdermal magnesium chloride to target spasming muscle fiber endpoints immediately.",
    chemicalInsight: "Sustained actin-myosin contraction loops cannot relax due to a physical deficiency in muscular magnesium ions."
  },
  {
    name: "Severe Calolateral Cramping & Calf Muscle Tension",
    category: "Muscular",
    recommendedProductIds: ["mg-iyashi-oil", "power-mg-plus"],
    remedyAction: "Saturate muscles with external magnesium chloride oil and take oral calming minerals.",
    chemicalInsight: "Nocturnal neuromuscular irritation is typically caused by extracellular calcium overload, signaling an urgent requirement for ionic magnesium cofactor stabilization."
  },
  {
    name: "Myofascial Nodes & Deep Shoulder Posture Rigidness",
    category: "Muscular",
    recommendedProductIds: ["ginger-rub", "mg-ginger-oil"],
    remedyAction: "Employ thermogenic rubbing balms combined with negative ions to unblock rigid muscular fascia.",
    chemicalInsight: "Postural stress pools toxic lactic wastes and micro-crystalline calcium deposits inside muscle fibers."
  },
  {
    name: "Lactic Acid Clutter & Post-Workout Sore Limbs",
    category: "Muscular",
    recommendedProductIds: ["oxyrub", "nitric-boost"],
    remedyAction: "Breathe oxygen into cells with transdermal oxygenating balms and increase vasodilating blood flow.",
    chemicalInsight: "Anaerobic glycolysis generates high lactic acid and cellular oxygen debt, leading to post-exercise soreness and structural fatigue."
  },
  {
    name: "Abdominal Motor Cramps & Chronic Intercostal Spasms",
    category: "Muscular",
    recommendedProductIds: ["mg-rub", "power-mg-plus"],
    remedyAction: "Apply specialized magnesium balms externally to abdominal muscles to calm spasming fibers.",
    chemicalInsight: "Excessive muscular exertion without mineral replenishment creates microtears and persistent involuntary contractions."
  },
  {
    name: "Rigid Back Core Guarding & Lower Lumbar Muscle Hardness",
    category: "Muscular",
    recommendedProductIds: ["mg-ginger-oil", "ginger-rub"],
    remedyAction: "Incorporate thermal ginger rub protocols to trigger deep local heat and expand underlying blood vessels.",
    chemicalInsight: "Reduced localized vascular delivery locks muscles in a protective, stiff defensive guarding state."
  },

  // IMMUNE (6 items)
  {
    name: "Frequent Viral Vulnerability or Immune Defense Fatigue",
    category: "Immune",
    recommendedProductIds: ["vit-plus-vitamin-c-plus", "immuking"],
    remedyAction: "Take high-potency alkaline ascorbates in synergy with plasmacytoid dendritic cell (pDC) bioactive activators.",
    chemicalInsight: "Innate immune performance requires targeted micro-nutrient drivers. Activating pDCs triggers systemic natural defense cascade mechanisms."
  },
  {
    name: "Frequent Respiratory Sneezing & Cold Flare Attacks",
    category: "Immune",
    recommendedProductIds: ["vit-plus-vitamin-c-plus", "immuking"],
    remedyAction: "Sustain long-acting viral walls with alkaline ascorbates, zinc, and dendritic cell activators.",
    chemicalInsight: "Slow immune response times allow viral particles to invade healthy host cells before white blood defenses deploy."
  },
  {
    name: "Lymph Stagnation & Delayed Soft Tissue Filtering",
    category: "Immune",
    recommendedProductIds: ["green-power", "ginger-rub"],
    remedyAction: "Surgically flush metabolic waste with heavy metal green chelators and thermogenic skin friction rubs.",
    chemicalInsight: "Lymph fluid lacks an active pump, relying on muscular movement and vascular warmth to flush out toxic wastes."
  },
  {
    name: "Chronic Pathology Stress & Low Phagocytic Activity",
    category: "Immune",
    recommendedProductIds: ["mgvitmin", "immuking"],
    remedyAction: "Flush the body with high-ORAC superfoods and master antioxidants to squelch active inflammation.",
    chemicalInsight: "Unchecked free radicals cause ongoing cellular oxidation, dragging down baseline immunological health."
  },
  {
    name: "Immunological Flare Attacks & Dermal Mast-Cell Hypersensitivity",
    category: "Immune",
    recommendedProductIds: ["mag-ion-soap", "vit-plus-vitamin-c-plus"],
    remedyAction: "Wash inflamed skin with gentle, hypoallergenic colloidal oatmeal minerals and take core ascorbates.",
    chemicalInsight: "Compromised outer skin barriers flag immunological alarms, triggering hives, eczema, and localized rashes."
  },
  {
    name: "Slow Post-Viral Recovery & Cell Senescence Exhaustion",
    category: "Immune",
    recommendedProductIds: ["immuking", "power-mg-plus"],
    remedyAction: "Activate dendritic cells using LC-Plasma strains together with mitochondrial-energy minerals.",
    chemicalInsight: "Immunosenescence and mitochondrial exhaustion leave cells vulnerable and tired after defending the body."
  },

  // ENDOCRINE (6 items)
  {
    name: "Chronic Fatigue, Severe Burnout or Adrenal Sluggishness",
    category: "Endocrine",
    recommendedProductIds: ["kape-natin", "green-power", "mira-kol-powder"],
    remedyAction: "Adopt clinical nutrient-dense functional drinks and regulate diurnal cortisol rhythms with adaptogenic herbs.",
    chemicalInsight: "Adrenal burnout occurs when cells operate without raw mineral trace elements like potassium and manganese, hindering ATP production in the mitochondria."
  },
  {
    name: "HPA Stress Overload & Adrenal Precursor Depletion",
    category: "Endocrine",
    recommendedProductIds: ["kape-natin", "immuking"],
    remedyAction: "Balance stress coping mechanisms using adaptogenic herbs like Gotu Kola and Ginseng instead of harsh synthetics.",
    chemicalInsight: "Chronic physical/mental stress exhausts adrenal steroid reserves, crashing body energy levels and driving up stress."
  },
  {
    name: "Sluggish Metabolic Warmth & Thyroid Support Deficit",
    category: "Endocrine",
    recommendedProductIds: ["intimaxx", "green-power"],
    remedyAction: "Incorporate kelp-based iodine sources and adaptogenic endocrine stabilizers to support vital thyroid roles.",
    chemicalInsight: "Iodine shortages and chronic cortisol overload down-regulate active thyroid hormone conversions to lock metabolism."
  },
  {
    name: "Postprandial Glycemic Spikes & High Insulin Resistance",
    category: "Endocrine",
    recommendedProductIds: ["carbo-x", "ketoklenz"],
    remedyAction: "Consume natural glucose blockers (VegCaviar) before meals to interfere with carbohydrate enzymes.",
    chemicalInsight: "Insulin resistance reduces metabolic efficiency, turning blood sugars straight into visceral waist fat deposits."
  },
  {
    name: "Cortisol Melatonin Misalignments & Night Pineal Fatigue",
    category: "Endocrine",
    recommendedProductIds: ["mira-kol-powder", "kape-natin"],
    remedyAction: "Supply vital trace elements to raise cellular ATP reserves without tax-loading adrenaline.",
    chemicalInsight: "Mitochondrial starvation blocks neuro-hormonal synthesis, leaving brain operations dangerously low on energy."
  },
  {
    name: "Estrogen Progesterone Swings & Hot Flash Shocks",
    category: "Endocrine",
    recommendedProductIds: ["intimaxx", "power-mg-plus"],
    remedyAction: "Take stress-modulating adaptogens to assist standard hormonal balancing functions.",
    chemicalInsight: "Elevated physiological cortisol steals steroid raw precursors, inducing endocrine swings and temperature issues."
  },

  // INTEGUMENTARY (6 items)
  {
    name: "Integumentary Breakouts, Skin Dullness or Blemishes",
    category: "Integumentary",
    recommendedProductIds: ["saikou-white", "kojic-charcoal-soap", "mag-ion-soap"],
    remedyAction: "Perform daily charcoal-based dermal purification combined with internal hepatic glutathione protection.",
    chemicalInsight: "Sebum oxidation and sluggish liver detoxification trigger tyrosinase overexpression, leading to hyperpigmentation, blemishes, and cellular skin aging."
  },
  {
    name: "Epidermal Melasma Stains & Tyrosinase Hyperactivation",
    category: "Integumentary",
    recommendedProductIds: ["saikou-white", "kojic-charcoal-soap"],
    remedyAction: "Inhibit pigment enzyme production using kojic acid externally and clinical white tomato and glutathione internally.",
    chemicalInsight: "Dermal cells increase melanin production in response to systemic liver toxins and unprotected ultraviolet sun exposure."
  },
  {
    name: "Dry Eczema Itchiness & Skin Lipid Barrier Weakness",
    category: "Integumentary",
    recommendedProductIds: ["mag-ion-soap", "mg-rub"],
    remedyAction: "Bathe with hypoallergenic colloidal oatmeal bars and apply protective transdermal salves to lock in hydration.",
    chemicalInsight: "A breakdown in structural skin ceramide synthesis allows moisture to escape, welcoming external irritants."
  },
  {
    name: "High Sebum Oxidation & Inflamed Clogged Pores",
    category: "Integumentary",
    recommendedProductIds: ["kojic-charcoal-soap", "saikou-white"],
    remedyAction: "Use activated charcoal soap to vacuum pollutants out of pores, paired with liver-clearing cellular protectants.",
    chemicalInsight: "High androgen loads or bad liver clearing forces lipid waste through skin pores, feeding bacterial acne."
  },
  {
    name: "Advanced Photo-Aging Lines & Fast Collagen Degradation",
    category: "Integumentary",
    recommendedProductIds: ["saikou-white", "mgvitmin"],
    remedyAction: "Take internal marine collagen peptides and master antioxidants to slow oxidative aging.",
    chemicalInsight: "Free radical cascades degrade systemic collagen and elastin structures, causing loose and wrinkled skin."
  },
  {
    name: "Dry Scaling Scalp & Prurigo Red Flakes",
    category: "Integumentary",
    recommendedProductIds: ["mg-iyashi-oil", "mag-ion-soap"],
    remedyAction: "Massage argan-rich external oils into the scalp while protecting dermal flora with organic soaps.",
    chemicalInsight: "High skin pH changes alter scalp microflora, triggering yeast overgrowth and dry skin sloughing."
  },

  // URINARY (6 items)
  {
    name: "Somatic Fluid Retention or Urinary Sluggishness",
    category: "Urinary",
    recommendedProductIds: ["ketoklenz", "carbo-x"],
    remedyAction: "Engage botanical kidney-flushing cellular detoxifiers and restrict excess sodium intake.",
    chemicalInsight: "Sluggish renal micro-circulation causes a build-up of cellular water weight, triggering swollen lower limbs, ankles, and somatic toxin accumulation."
  },
  {
    name: "Urinary Track Acidity & Mucosal Path Burnings",
    category: "Urinary",
    recommendedProductIds: ["green-power", "vit-plus-vitamin-c-plus"],
    remedyAction: "Sustain an alkaline urinary pH level with organic juices and non-acidic calcium-sodium ascorbates.",
    chemicalInsight: "Highly acidic body fluids encourage bacterial irritation along urinary mucosal paths."
  },
  {
    name: "Renal Micro-Filter Heavy Mud & Foaming Glomerular Stress",
    category: "Urinary",
    recommendedProductIds: ["green-power", "mira-kol-powder"],
    remedyAction: "Flush the system with chlorophyll copper chelators and pure mineral waters.",
    chemicalInsight: "Heavy metals and environmental chemical toxins damage the micro-capillary filters of the kidneys."
  },
  {
    name: "Fluid Osmolarity Stagnation & Pelvic Congestion Swellings",
    category: "Urinary",
    recommendedProductIds: ["ketoklenz", "mira-kol-powder"],
    remedyAction: "Flush structural toxins using nutrient-dense prebiotic beverages to balance tissue osmolarity.",
    chemicalInsight: "Slow hepatic and urinary elimination loops trap metabolic fluids within deep pelvic compartments."
  },
  {
    name: "Nighttime Bladder Hyperactivity & Spasming Urinary Urges",
    category: "Urinary",
    recommendedProductIds: ["power-mg-plus", "mira-kol-powder"],
    remedyAction: "Use neuromodulating minerals to stabilize overactive bladder muscle movements at night.",
    chemicalInsight: "Low intracellular magnesium levels irritate bladder smooth tissues, initiating untimely urination signals."
  },
  {
    name: "Trace Electrolyte Urinary Flushing & Chronic Demineralization",
    category: "Urinary",
    recommendedProductIds: ["mira-kol-powder", "mgvitmin"],
    remedyAction: "Replenish essential electrolytes to prevent systemic mineral loss during urination.",
    chemicalInsight: "Poor kidney absorption functions discard critical trace minerals, causing chronic body tiredness."
  },

  {
    name: "High Blood Pressure & Vascular Hypertension",
    category: "Cardiovascular",
    recommendedProductIds: ["nitric-boost", "power-mg-plus"],
    remedyAction: "Incorporate natural vasodilating agents to support healthy arterial tension and blood flow.",
    chemicalInsight: "Chronic high pressure strains the arterial endothelium, necessitating magnesium-based relaxation of vascular smooth muscle cells."
  },
  {
    name: "Brain Fog, Poor Cognitive Recall or Memory Lapses",
    category: "Nervous",
    recommendedProductIds: ["kape-natin", "power-mg-plus", "mira-kol-powder"],
    remedyAction: "Boost cerebral oxygenation and neural conductivity using mineral cofactors.",
    chemicalInsight: "Cerebral energy gaps due to mitochondrial fatigue or electrolyte instability directly manifest as impaired memory consolidation."
  },
  {
    name: "High Stress, Mental Burnout or Emotional Tension",
    category: "Nervous",
    recommendedProductIds: ["power-mg-plus", "kape-natin"],
    remedyAction: "Supply the HPA axis with essential adaptogenic magnesium to normalize acute neural stress response.",
    chemicalInsight: "Hyper-activation of sympathetic pathways accelerates neural nutrient depletion, requiring immediate cofactor replenishment."
  },
  {
    name: "Frequent Constipation & Slow Colonic Transit",
    category: "Digestive",
    recommendedProductIds: ["ketoklenz", "green-power"],
    remedyAction: "Support healthy bowel motility with natural prebiotic transit stimulants.",
    chemicalInsight: "Inadequate peristaltic signaling, often driven by magnesium deficiency in the smooth muscular gut lining, retards necessary waste removal."
  },
  {
    name: "Frequent Headaches & Migraine-Like Tension",
    category: "Nervous",
    recommendedProductIds: ["mg-ginger-oil", "ginger-rub", "power-mg-plus"],
    remedyAction: "Apply soothing ginger-rub to temples and alleviate systemic cranial vasomotor spasms.",
    chemicalInsight: "Cranial vessel dilation and vasomotor instability often stem from magnesium/mineral imbalances affecting neuronal smooth muscle excitability."
  },
  {
    name: "Poor Circulation & Cold Hands and Feet",
    category: "Cardiovascular",
    recommendedProductIds: ["nitric-boost", "mg-ginger-oil"],
    remedyAction: "Promote thermogenic circulation through localized ginger application and systemic vasodilators.",
    chemicalInsight: "Deficient capillary perfusion and vascular resistance cause localized thermal coldness in peripheral extremities."
  },
  {
    name: "Pelvic Stagnation & Low Nitric Blood Delivery",
    category: "Reproductive",
    recommendedProductIds: ["nitric-boost", "intimaxx"],
    remedyAction: "Boost vascular dilation using arginine nitric-oxide precursors to maximize pelvic circulation.",
    chemicalInsight: "Endothelial dysfunction and blood vessel narrowing decrease erectile capacity and cellular physical response."
  },
  {
    name: "Gamete Mitochondrial Lag & Low Energetics Reserves",
    category: "Reproductive",
    recommendedProductIds: ["kape-natin", "mira-kol-powder"],
    remedyAction: "Utilize functional beverages packed with Gotu Kola and bioavailable minerals to raise systemic stamina.",
    chemicalInsight: "Sperm and egg cell mitochondrial operations require constant supplies of active manganese and copper cofactors."
  },
  {
    name: "Somatic Hot Flash Spikes & Ovarian Transition Friction",
    category: "Reproductive",
    recommendedProductIds: ["intimaxx", "power-mg-plus"],
    remedyAction: "Integrate iodine thyroid helpers and calming magnesium to stabilize somatic hot flashes.",
    chemicalInsight: "Rapid estrogen drops destabilize the brain's thermostat controls, triggering sudden night sweating outbursts."
  },
  {
    name: "Gamete DNA Free-Radical Attack Risk",
    category: "Reproductive",
    recommendedProductIds: ["immuking", "saikou-white"],
    remedyAction: "Armor cellular DNA with master glutathione shields and resveratrol antioxidants.",
    chemicalInsight: "Oxidative stress attacks germ cell DNA, impairing hormonal health and tissue vitality."
  },
  {
    name: "Sympathetic Pelvic Spasms & Stress Congestion Locks",
    category: "Reproductive",
    recommendedProductIds: ["power-mg-plus", "mg-iyashi-oil"],
    remedyAction: "Relax deep pelvic fascia layers by massaging transdermal magnesium oil onto lower back and abdomen zones.",
    chemicalInsight: "Overactive sympathetic nerve signals trigger tight muscle grids across reproductive pelvic zones."
  }
];

export function SymptomChecker({ onOpenDetails }: SymptomCheckerProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState<string>("All");

  // Keep a randomized preset list stable on mount/session
  const [shuffledPresets] = useState(() => {
    return [...SYMPTOM_PRESETS].sort(() => Math.random() - 0.5);
  });

  const filteredPresetSymptoms = shuffledPresets.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.remedyAction.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === "All" || item.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Search Header Banner */}
      <div className="glass-panel rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-dominant/5 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center relative z-10">
          <div>
            <h3 className="text-lg font-bold font-display uppercase tracking-wider text-neutral-100 flex items-center gap-2">
              <ClipboardList className="w-5 h-5 text-brand-highlight" /> Generic Symptoms Diagnostic
            </h3>
            <p className="text-xs text-neutral-400 mt-1 max-w-xl">
              Select or search instant discomfort profiles to compile targeted dietary recommendations and educational insights.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center w-full md:w-auto relative z-20">
            {/* Search Input bar */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
              <input
                type="text"
                placeholder="Search fatigue, cramps, bloating..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full bg-neutral-950/80 border border-neutral-800/80 rounded-xl pl-9 pr-4 py-2 text-xs text-neutral-200 placeholder-neutral-600 focus:outline-none focus:border-brand-highlight/60 transition-all font-mono"
              />
            </div>
          </div>
        </div>

        {/* Filter badging items */}
        <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-neutral-800/50 text-xs relative z-10">
          {["All", "Cardiovascular", "Respiratory", "Nervous", "Digestive", "Skeletal", "Muscular", "Immune", "Endocrine", "Integumentary", "Urinary", "Reproductive"].map(cat => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-4 py-2 rounded-full border text-[10px] sm:text-xs font-black uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                filterCategory === cat
                  ? "bg-brand-highlight border-brand-highlight text-neutral-950 shadow-md"
                  : "bg-neutral-950/40 border-neutral-800/50 text-neutral-400 hover:text-brand-highlight hover:border-brand-highlight/60 hover:bg-neutral-950/80"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main Symptoms Cards Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredPresetSymptoms.map((symptom, idx) => {
          return (
            <motion.div
              key={symptom.name}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="glass-panel glass-panel-hover rounded-2xl p-6 space-y-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start gap-4">
                  <h4 className="text-sm sm:text-base font-black text-brand-highlight uppercase tracking-wider flex items-center gap-2 leading-snug">
                    <Thermometer className="w-5 h-5 text-brand-highlight shrink-0 animate-pulse" /> {symptom.name}
                  </h4>
                  <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-neutral-950/60 border border-neutral-800/80 text-brand-dominant font-bold uppercase shrink-0">
                    {symptom.category}
                  </span>
                </div>

                <div className="space-y-1.5 mt-4 pt-4 border-t border-neutral-800/30">
                  <span className="font-mono text-[10px] uppercase text-brand-highlight font-bold tracking-wider block">
                    Biochemical Action Insight:
                  </span>
                  <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-sans font-medium">
                    {symptom.chemicalInsight}
                  </p>
                </div>

                <div className="space-y-1.5 mt-4">
                  <span className="font-mono text-[10px] uppercase text-neutral-400 font-bold tracking-wider block">
                    Recommended Lifestyle Action:
                  </span>
                  <p className="text-xs sm:text-sm text-neutral-350 leading-relaxed font-sans">
                    {symptom.remedyAction}
                  </p>
                </div>
              </div>

              {/* Match Products Block */}
              <div className="mt-5 pt-4 border-t border-neutral-800/30 space-y-3">
                <span className="font-mono text-[9px] uppercase font-bold tracking-widest text-neutral-400 block">
                  Cofactor SMH Formulations Stack
                </span>
                
                <div className="flex flex-wrap gap-2">
                  {symptom.recommendedProductIds.map(prodId => {
                    const matchedProd = SMH_PRODUCTS.find(p => p.id === prodId);
                    if (!matchedProd) return null;
                    return (
                      <button
                        key={prodId}
                        onClick={() => onOpenDetails(prodId)}
                        className="py-1.5 px-3.5 rounded-lg bg-neutral-950/80 border border-neutral-800 hover:border-brand-highlight/60 text-xs font-bold text-neutral-300 hover:text-brand-highlight uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer"
                      >
                        <Leaf className="w-3.5 h-3.5 text-brand-highlight" /> {matchedProd.name}
                      </button>
                    );
                  })}
                </div>
                
                {/* Product disclaimer display */}
                <div className="p-2.5 bg-neutral-950/60 border border-neutral-905 rounded-xl text-[10px] text-neutral-500 leading-normal flex gap-1.5 items-start font-mono">
                  <ShieldCheck className="w-3.5 h-3.5 text-brand-highlight shrink-0 mt-0.5" />
                  <span>
                    No approved therapeutic claims. Insights displayed do not substitute consultation with your professional care advisor.
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}

        {filteredPresetSymptoms.length === 0 && (
          <div className="glass-panel border border-neutral-800 rounded-2xl p-12 text-center col-span-2">
            <p className="text-xs text-neutral-400 font-mono">
              No matching symptoms found. Type different key words or try broad tags above.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
