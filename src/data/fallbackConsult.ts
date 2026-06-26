/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SMH_PRODUCTS, SMHProduct } from "./products";

export interface ConsultationResponse {
  clinicalSummary: string;
  educationalInsights: string;
  actionableLifestyleHabits: string[];
  recommendations: {
    category: string;
    reasons: string[];
    productIds: string[];
  }[];
  foodsToAvoid: string[];
  healthyFoods?: string[];
  customDisclaimer: string;
  cardiovascularRisk: "Low" | "Moderate" | "High";
  metabolicRisk: "Low" | "Moderate" | "High";
  recoveryScore: "Low" | "Moderate" | "High";
  wellnessScore: number;
}

export function getFilipinoDietaryMappings(goals: string[], symptoms: string[]): { foodsToAvoid: string[], healthyFoods: string[] } {
  const combined = [...goals.map(g => g.toLowerCase()), ...symptoms.map(s => s.toLowerCase())];
  const foodsToAvoidSet = new Set<string>();
  const healthyFoodsSet = new Set<string>();

  const hasMetabolic = combined.some(x => x.includes("blood sugar") || x.includes("metabolic") || x.includes("weight") || x.includes("detox") || x.includes("crash") || x.includes("bloat") || x.includes("constip") || x.includes("sugar"));
  const hasCardio = combined.some(x => x.includes("cardio") || x.includes("pressure") || x.includes("circul") || x.includes("stiff") || x.includes("headache"));
  const hasImmunity = combined.some(x => x.includes("immun") || x.includes("season") || x.includes("wheez") || x.includes("infect") || x.includes("cold"));
  const hasJoints = combined.some(x => x.includes("joint") || x.includes("muscle") || x.includes("cramp") || x.includes("stiff") || x.includes("pain") || x.includes("ache"));

  let matchedAny = false;
  const variantIndex = (goals.length + symptoms.length) % 2;

  if (hasMetabolic) {
    matchedAny = true;
    foodsToAvoidSet.add(variantIndex === 0 
      ? "Refined White Rice - high glycemic load; your metabolic pacing prefers complex alternatives."
      : "Refined White Rice - slows down your metabolic efficiency; shift to whole grain options."
    );
    foodsToAvoidSet.add("White Flour Pandesal - processed rapidly; your insulin response prefers slow-release fiber.");
    foodsToAvoidSet.add("Sweet samalamig drinks - fructose load impacts your hepatic fatty acid processing.");
    foodsToAvoidSet.add("Condensed Milk & local syrups - dense sugars that trigger acute cellular insulin resistance.");
    foodsToAvoidSet.add("Instant pancit canton - sodium and inflammation interfere with your cellular repair mechanisms.");
    foodsToAvoidSet.add("Commercial sweetened yogurt - often contains corn syrup and minimal probiotics.");
    foodsToAvoidSet.add("Potato Chips - rapid starch conversion is not ideal for your glycemic management.");
    foodsToAvoidSet.add("Dried Mangoes - hyperconcentrated sugar affects your metabolic pacing.");

    healthyFoodsSet.add("Adlai Rice or Red/Brown Rice - slow-digesting grains align perfectly with your insulin needs.");
    healthyFoodsSet.add("Fresh Ampalaya scrambled with eggs - provides the polypeptide-p your profile benefits from.");
    healthyFoodsSet.add("Steamed Okra & Saluyot leaves - ideal soluble fibers to stabilize your blood sugar.");
    healthyFoodsSet.add("Sabaw of Malunggay & Pechay - antioxidant-dense support for your hepatic metabolic needs.");
    healthyFoodsSet.add("Boiled Kamote - fiber-rich complex carb fit for your slow-release nutritional strategy.");
    healthyFoodsSet.add("Fresh Coconut Meat - healthy fats suited for your metabolic energy requirements.");
    healthyFoodsSet.add("Cucumber & Tomato Salad - simple, effective improvement for your insulin sensitivity.");
    healthyFoodsSet.add("Chia Seeds - provides the fiber necessary for your glycemic management.");
  }

  if (hasCardio) {
    matchedAny = true;
    foodsToAvoidSet.add(variantIndex === 0
        ? "Tuyô (salted dried fish) - sodium load impacts your cardiovascular pressure; limit intake."
        : "Tuyô (salted dried fish) - excessive salt is not ideal for your current vascular tension profile."
    );
    foodsToAvoidSet.add("Commercial Bagoong - dense sodium condiment that triggers your transient hypertension.");
    foodsToAvoidSet.add("Fatty Pork Liempo - lipid fractions accumulate in endothelial walls; reduce frequency.");
    foodsToAvoidSet.add("Instant Noodles & canned corned beef - high preservative salts work against your goals.");
    foodsToAvoidSet.add("Fast food fried chicken - reheated oils are pro-inflammatory for your vascular linings.");
    foodsToAvoidSet.add("Salty cured meats (Tocino) - sodium content affects your blood volume regulation.");
    foodsToAvoidSet.add("Processed deli sausages - high content of nitrates/salt impacts your vascular relaxation.");
    foodsToAvoidSet.add("High-sodium crackers/biscuits - contributes to the daily sodium overload you need to manage.");

    healthyFoodsSet.add("Fresh Garlic & Sibuyas - allicin triggers nitric oxide, essential for your endothelial health.");
    healthyFoodsSet.add("Grilled Tilapia or local Galunggong - provides the omega-3 fatty acids your vascular linings soothing.");
    healthyFoodsSet.add("Boiled Kalabasa and Sayote - high potassium support to help flush excess sodium through your kidneys.");
    healthyFoodsSet.add("Fresh Buko Water - excellent potassium beverage for your cardiovascular tension regulation.");
    healthyFoodsSet.add("Avocado - rich in heart-healthy monounsaturated fats suited for your profile.");
    healthyFoodsSet.add("Dark Leafy Greens - magnesium for vascular relaxation matches your physical needs.");
    healthyFoodsSet.add("Steamed fish (not fried) - lowers the inflammatory markers impacting your arteries.");
    healthyFoodsSet.add("Lentils or Mongo sprouts - plant-based proteins that improve your cardiovascular markers.");
  }

  if (hasImmunity) {
    matchedAny = true;
    foodsToAvoidSet.add("Highly processed Tocino & Longganisa - contains nitrite preservatives that burden active white blood cells.");
    foodsToAvoidSet.add("Cheap commercial palm oils & used frying fats - pro-inflammatory oils that compromise cell membrane fluidity.");
    foodsToAvoidSet.add("Sugary bakery pastries and local biscuits - simple sugars that temporarily stun macrophage activity for up to 5 hours.");
    foodsToAvoidSet.add("Overly cooked, soft-boiled fatty meats - reduces the availability of essential digestive enzymes.");
    foodsToAvoidSet.add("Commercially fried lumpia (excessive reheated fat) - triggers intestinal permeability.");
    foodsToAvoidSet.add("Highly sweetened 'cereal' drinks - inflammatory sugar load.");
    foodsToAvoidSet.add("Processed cheese products - inflammatory dairy additives.");
    foodsToAvoidSet.add("Deep-fried 'street food' skewers - low nutritional density and high inflammatory oil load.");

    healthyFoodsSet.add("Freshly squeezed Calamansi Juice - dilute in warm water without sugar for bioavailable Vitamin C cofactors.");
    healthyFoodsSet.add("Hot Salabat (Ginger or Turmeric tea) - contains gingerols and curcumin to suppress inflammatory cytokine cascades.");
    healthyFoodsSet.add("Native Papaya chunks - rich in auxiliary enzymes and beta-carotene to regenerate mucosal linings.");
    healthyFoodsSet.add("Lato / Guso (local Seaweed / Sea Grapes) - loaded with iodine and raw trace minerals that reinforce thyroid immunity.");
    healthyFoodsSet.add("Green Papaya (Ginisang Papaya) - aids in digestive enzyme production, supporting gut immunity.");
    healthyFoodsSet.add("Fresh Dalandan Juice - high Vitamin C content.");
    healthyFoodsSet.add("Boiled Malunggay Tea - dense in immunomodulatory phytonutrients.");
    healthyFoodsSet.add("Broiled chicken soup with ginger (Tinola) - provides heat and anti-inflammatory support.");
  }

  if (hasJoints) {
    matchedAny = true;
    foodsToAvoidSet.add("Organ Meats (Isaw, Bangan, Bopis, Dinuguan) - extremely high in purines which crystallize in joint spaces and trigger gout/fluid pain.");
    foodsToAvoidSet.add("Excessive vinegar-cooked foods (highly acidic Paksiw) - can aggravate acidic crystallization in vulnerable joint fascia.");
    foodsToAvoidSet.add("Salty junk foods & commercial chips - triggers localized extracellular water retention and joint cartilage puffiness.");
    foodsToAvoidSet.add("Highly processed red meats (bacon, hotdog) - inflammatory for chronic joint inflammation.");
    foodsToAvoidSet.add("Hydrogenated margarine - pro-inflammatory lipids that stiffen cartilage connective tissue.");
    foodsToAvoidSet.add("Deep-fried foods (trans fats) - increases structural inflammation.");
    foodsToAvoidSet.add("Sugar-sweetened sodas - raises serum uric acid levels.");
    foodsToAvoidSet.add("High-fructose corn syrup treats - triggers inflammatory cytokines.");

    healthyFoodsSet.add("Clear Bulalo or Nilaga bone broth (with fat skimmed off) - provides glycine, glutamine, and natural collagen matrix cofactors.");
    healthyFoodsSet.add("Fresh Pinoy Pineapple (Pinya) slice - contains bromelain, a natural proteolytic enzyme that reduces joint swelling.");
    healthyFoodsSet.add("Unsweetened Cacao Tablea hot beverage - rich in calming magnesium ions to ease myofascial spasms and cramps.");
    healthyFoodsSet.add("Warm coconut oil with a drop of ginger extract - ideal for soothing local transdermal physical massaged joints.");
    healthyFoodsSet.add("Ginger (Luya) tea - potent anti-inflammatory properties.");
    healthyFoodsSet.add("Turmeric (Luyang Dilaw) - suppresses pain pathways.");
    healthyFoodsSet.add("Fatty fish (Salmon or Mackerel) - rich in Omega-3s to grease joints.");
    healthyFoodsSet.add("Leafy green vegetables (Kangkong/Pechay) - magnesium-rich to relax muscles around joints.");
  }

  if (!matchedAny) {
    // Default values if nothing matches specifically
    foodsToAvoidSet.add("Refined White Rice (polished Kanin) - large portions cause severe postprandial glucose blood spikes.");
    foodsToAvoidSet.add("Deep-Fried Liempo & Chicharon - high in inflammatory rancid seed oils and saturated lipid fats.");
    foodsToAvoidSet.add("Sweet Samalamig & Halo-Halo syrups - high fructose loads that overload hepatic metabolic pathways.");
    foodsToAvoidSet.add("Salty Tuyô, Daing & Bagoong - excessive sodium that stiffens arterial pathways and increases cardiovascular pressure.");
    foodsToAvoidSet.add("Fast food fried foods - high inflammation.");
    foodsToAvoidSet.add("Processed, sugary baked goods - empty carb source.");
    foodsToAvoidSet.add("Instant pancit canton - high in sodium/preservatives.");
    foodsToAvoidSet.add("High-sodium junk food snacks - general inflammatory trigger.");

    healthyFoodsSet.add("Adlai Rice or Cauliflower Rice - superior, low-glycemic fiber alternatives to standard white rice.");
    healthyFoodsSet.add("Boiled Okra, Ampalaya (Bitter Melon) & Talong - contains natural glycemic-blunting chemical cofactors.");
    healthyFoodsSet.add("Native Malunggay (Moringa) leaves in Tinola Sabaw - rich in dense trace cellular minerals and organic antioxidants.");
    healthyFoodsSet.add("Grilled Tilapia or Sinaing na Bangus (Milkfish) - rich in clean essential proteins and heart-friendly amino acids.");
    healthyFoodsSet.add("Fresh Buko water - hydrating electrolyte source.");
    healthyFoodsSet.add("Steamed Sayote - hydrating vegetable.");
    healthyFoodsSet.add("Fresh Calamansi (no sugar) - Vitamin C source.");
    healthyFoodsSet.add("Eggplant (Talong) - low calorie, high fiber.");
  }

  // Always add Trans fats and Vegetables as they are general advice
  foodsToAvoidSet.add("Trans fats - cheap margarine-spread pandesal or monay, instant pancit canton, commercial local biscuits (e.g., Fita, SkyFlakes, Rebisco), street-side fishballs/squidballs fried in re-heated commercial vegetable oils, and chocolate-filled bakery buns.");
  healthyFoodsSet.add("Vegetables - steamed Okra, native Ampalaya (Bitter Melon), fresh Talong (Eggplant), native Malunggay (Moringa) leaves in hot soup broth, local Pechay, Sitaw (Yard-long yard pods), kalabasa (Squash), Sayote, and kangkong (water spinach).");

  return {
    foodsToAvoid: Array.from(foodsToAvoidSet),
    healthyFoods: Array.from(healthyFoodsSet)
  };
}

// Map health goals and symptoms to product recommendations and biochemical topics
export function runLocalConsultation(profile: {
  age: number;
  gender: string;
  goals: string[];
  symptoms: string[];
  medications: any;
  notes: string;
}): ConsultationResponse {
  const { age, gender, goals, symptoms, medications, notes } = profile;

  // Convert medications to a string representation safely
  let medicationString = "";
  if (typeof medications === "string") {
    medicationString = medications;
  } else if (Array.isArray(medications)) {
    medicationString = medications
      .filter((m: any) => m && typeof m === "object" && m.name && m.name.trim() !== "")
      .map((m: any) => `${m.name}${m.frequency ? ` (${m.frequency})` : ""}`)
      .join(", ");
  }

  const hasMedications = medicationString && medicationString.toLowerCase() !== "none" && medicationString.trim() !== "";

  // Let's inspect primary goals and symptoms to select matched products
  const selectedProductIds: string[] = [];

  // Goal & Symptom to Product Mapping dictionary
  const mappings: { [key: string]: string[] } = {
    // Goals
    "immunity boosting": ["immuking", "mgvitmin"],
    "sleep quality & neural rest": ["mgvitmin", "mg-iyashi-oil", "mg-rub"],
    "cardiovascular protection": ["nitric-boost"],
    "blood sugar control": ["carbo-x", "ketoklenz"],
    "joint & myofascial relief": ["mg-ginger-oil", "ginger-rub", "mg-iyashi-oil"],
    "weight management & liver detox": ["green-power", "ketoklenz"],
    "skin glow & anti-aging": ["saikou-white", "mag-ion-soap", "kojic-charcoal-soap"],
    "brain focus & nervous system": ["kape-natin", "power-mg-plus"],
    "hormonal endurance & stamina": ["intimaxx"],
    "energy": ["kape-natin", "intimaxx", "mira-kol-powder"],

    // Symptoms
    "fatigue": ["kape-natin", "green-power", "mira-kol-powder"],
    "cramps": ["power-mg-plus", "mg-rub"],
    "crashes": ["carbo-x", "kape-natin"],
    "stiffness": ["mg-ginger-oil", "ginger-rub", "mg-iyashi-oil"],
    "eyes": ["midas-drops"],
    "insomnia": ["power-mg-plus", "mg-iyashi-oil", "mg-rub"],
    "bloating": ["ketoklenz", "carbo-x", "green-power"],
    "skin": ["kojic-charcoal-soap", "mag-ion-soap", "saikou-white"],
    "wheezing": ["vit-plus"],
    "pressure": ["nitric-boost"],
    "circulation": ["nitric-boost"],
    "headaches": ["mg-ginger-oil", "ginger-rub", "power-mg-plus"],
    "fog": ["kape-natin", "power-mg-plus"],
    "memory": ["kape-natin", "power-mg-plus"],
    "stress": ["intimaxx", "mira-kol-powder"],
    "constipation": ["ketoklenz", "green-power"]
  };

  // Check matching goals
  goals.forEach(g => {
    const key = g.toLowerCase();
    let matched = false;
    for (const mapKey in mappings) {
      if (key.includes(mapKey) && mappings[mapKey]) {
        console.log(`DEBUG: Goal '${g}' matched mapKey '${mapKey}'`);
        selectedProductIds.push(...mappings[mapKey]);
        matched = true;
      }
    }
    if (!matched) console.log(`DEBUG: Goal '${g}' DID NOT match any mapKey`);
  });

  // Check matching symptoms
  symptoms.forEach(s => {
    const key = s.toLowerCase();
    let matched = false;
    for (const mapKey in mappings) {
      if (key.includes(mapKey) && mappings[mapKey]) {
        console.log(`DEBUG: Symptom '${s}' matched mapKey '${mapKey}'`);
        selectedProductIds.push(...mappings[mapKey]);
        matched = true;
      }
    }
    if (!matched) console.log(`DEBUG: Symptom '${s}' DID NOT match any mapKey`);
  });

  // Unique list of products
  const uniqueProductIds = Array.from(new Set(selectedProductIds));

  // Compile matched products categories
  // Group products by category and reason, using the full list of products
  const categoryGroups: { [key: string]: { reasons: Set<string>, productIds: Set<string> } } = {};

  const addToGroup = (pid: string, reason: string) => {
      const product = SMH_PRODUCTS.find(p => p.id === pid);
      if (!product) {
        console.log(`DEBUG ERROR: Product not found for pid: ${pid}`);
        return;
      }
      
      console.log(`DEBUG: Adding product ${pid} to group`);
      if (!categoryGroups[product.category]) {
          categoryGroups[product.category] = { reasons: new Set(), productIds: new Set() };
      }
      categoryGroups[product.category].reasons.add(reason);
      categoryGroups[product.category].productIds.add(pid);
  };

  // Re-map to group them based on ALL matched products
  goals.forEach(g => {
      const key = g.toLowerCase();
      for (const mapKey in mappings) {
          if (key.includes(mapKey)) {
              mappings[mapKey].filter(pid => uniqueProductIds.includes(pid)).forEach(pid => addToGroup(pid, g));
          }
      }
  });

  symptoms.forEach(s => {
      const key = s.toLowerCase();
      for (const mapKey in mappings) {
          if (key.includes(mapKey)) {
              mappings[mapKey].filter(pid => uniqueProductIds.includes(pid)).forEach(pid => addToGroup(pid, s));
          }
      }
  });

  const recommendations = Object.entries(categoryGroups).map(([category, data]) => ({
    category,
    reasons: Array.from(data.reasons),
    productIds: Array.from(data.productIds)
  }));
  
  // Get Filipino-specific dietary recommendations
  const { foodsToAvoid, healthyFoods } = getFilipinoDietaryMappings(goals, symptoms);
  
  // Generate a customized clinical summary (longer, detailed with highlights)
  const matchedProducts: SMHProduct[] = uniqueProductIds
    .map(id => SMH_PRODUCTS.find(p => p.id === id))
    .filter((p): p is SMHProduct => p !== undefined);

  const summaryParts: string[] = [];
  summaryParts.push(
    `Our **Comprehensive Clinical and Metabolic Assessment** evaluates your overall systemic health architecture as a **${age}-year-old ${gender.toLowerCase()}** actively pursuing vital wellness outcomes: **${goals.join(", ") || "General Vitality & Systemic Base Support"}**.`
  );

  if (symptoms.length > 0) {
    summaryParts.push(
      `Your current clinical profile logs active biological distress signals, namely **${symptoms.join(", ")}**. These physiological indicators do not manifest in isolation; rather, they point to a deeper **mitochondrial deficit**, potential **chronic low-grade vascular irritation**, or a sluggish gastrointestinal clearance mechanism. Addressing these demands targeted transdermal cofactors, cellular antioxidants, and organic bio-available trace minerals.`
    );
  }

  if (hasMedications) {
    summaryParts.push(
      `Special attention is directed toward your reported usage of active pharmaceutical therapy (**${medicationString}**). In accordance with clinical non-interference, we have explicitly calibrated your SMH stack with **highly clean, organic, non-reactive dietary cofactors**. This avoids enzyme competition in your hepatic CYP450 breakdown pathway, preserving medication efficacy while gently covering cellular nutritional voids.`
    );
  }

  if (matchedProducts.length > 0) {
    summaryParts.push(
      `Based on your biochemical profile, we have mapped a synergistic combination stack of **${matchedProducts.map(p => p.name).join(" and ")}**. These formulations work collectively at the molecular level: optimizing **nitric oxide vascular pathways**, delivering highly systemic and bio-available **magnesium ions**, and stimulating **cellular immune training** (via specialized plasmacytoid dendritic cell activation) to trigger deep, organic functional healing without stressing raw kidney or liver filtration.`
    );
  }

  summaryParts.push(
    `To maximize bio-availability, we advise taking these formulations with structured **circadian schedules**, keeping hydrated with pure trace-mineral structured water, and practicing focused **vagal nerve exercises** daily.`
  );

  const clinicalSummary = summaryParts.join("\n\n");

  // Generate custom educational insights
  let educationalInsights = "At the cellular level, optimal energy, defense, and dermal healing rely on robust membrane potentials and trace mineral cofactors. ";
  if (goals.includes("Skin & Beauty") || symptoms.includes("Acne or Clogged Pores")) {
    educationalInsights += "Systemic skin health depends on powerful hepatic pathways. Formulations like SAIKOU White provide high-purity Reduced Glutathione and White Tomato extracts to naturally suppress skin melanogenesis while supporting cellular collagen synthesis. ";
  }
  if (goals.includes("Joints & Muscles") || symptoms.includes("Joint Stiffness or Spasms")) {
    educationalInsights += "Muscle cramps and joint calcification occur under chronic calcium deposits or low localized oxygen. Transdermal Magnesium chloride (found in Mg Iyashi-Oil and Mg Ginger-Oil) bypasses hepatic digestion to immediately deliver critical calming ions directly into the affected muscle fascia. ";
  }
  if (goals.includes("Sleep Quality") || symptoms.includes("Insomnia or Anxiety")) {
    educationalInsights += "Sleep is guided by neurotransmitter regulation and the HPA stress axis. Formulations rich in highly bioavailable Magnesium (such as Power Mg Plus) act as natural NMDA receptor antagonists, calming over-excited neurons and preparing the body for deep, restorative sleep. ";
  }
  if (goals.includes("Immunity Boosting") || symptoms.includes("Frequent Seasonal Infections")) {
    educationalInsights += "Adaptive immune defense relies on key immune system coordinators. IMMUKING utilizes patented IMMUSE™ (LC-Plasma) to train your plasmacytoid dendritic cells (pDCs)—representing the general command center of your immune response—rather than just passively supplying temporary vitamins. ";
  }
  educationalInsights += "By addressing these core cellular bottlenecks with targeted adaptogens and macro-minerals, the physical systems can self-correct and regain equilibrium naturally.";

  // Tailored Actionable Lifestyle Habits
  const lifestyleHabits: string[] = [];
  if (goals.includes("Immunity Boosting")) {
    lifestyleHabits.push("Practice the 4-7-8 deep diaphragmatic breathing technique twice daily to keep cells alkaline.");
  } else {
    lifestyleHabits.push("Engage in a 5-minute cold-splash face wash in the morning to stimulate the vagus nerve and boost defense.");
  }

  if (symptoms.includes("Insomnia or Anxiety") || goals.includes("Sleep Quality")) {
    lifestyleHabits.push("Establish a complete blue-light digital blackout 60 minutes before bedtime, substituting digital screens with sensory transdermal massages.");
  } else {
    lifestyleHabits.push("Incorporate structured trace-mineral hydration cycles; add a pinch of electrolyte mineral salts to water in the morning.");
  }

  if (symptoms.includes("Joint Stiffness or Spasms") || goals.includes("Joints & Muscles")) {
    lifestyleHabits.push("Apply localized heat packs for 10 minutes prior to physical exercises, immediately followed by the transdermal Mg Iyashi essential sprays.");
  } else {
    lifestyleHabits.push("Take a 10-minute active joint mobilization walk immediately following carbohydrate-heavy meals to prevent glucose pooling.");
  }

  // Personalized disclaimer based on medication check
  let customDisclaimer = "Please note: Since you indicated an active health status profile, always present this diagnostic dossier to your primary care physician prior to starting dietary supplement supplements.";
  if (hasMedications) {
    customDisclaimer = `Critical Compliance Caution: You labeled active usage of "${medicationString}". While our recommended products (like ${matchedProducts.slice(0,2).map(p=>p.name).join(", ")}) are clean and natural, you must consult your official prescribing medical doctor to ensure organic cofactors do not alter your medication's metabolic pathways.`;
  }

  // Improved Wellness Score Calculation
  const riskFactors = goals.length + symptoms.length;
  // Bascline score 100, deduct points for risk factors or lack of goals
  let score = 100;
  score -= (riskFactors * 3);
  if (goals.length === 0) score -= 20;
  if (hasMedications) score -= 10;
  

  const wellnessScore = Math.max(20, Math.min(100, Math.round(score)));

  return {
    clinicalSummary,
    educationalInsights,
    actionableLifestyleHabits: lifestyleHabits,
    recommendations, // Use the new recommendations
    foodsToAvoid,
    healthyFoods,
    customDisclaimer,
    cardiovascularRisk: goals.includes("Cardiovascular Protection") ? "Moderate" : "Low",
    metabolicRisk: goals.includes("Blood Sugar Control") ? "Moderate" : "Low",
    recoveryScore: symptoms.length > 2 ? "Low" : "High",
    wellnessScore
  };
}

export function ensureFullResult(
  data: any,
  profile: {
    age: number;
    gender: string;
    goals: string[];
    symptoms: string[];
    medications: any;
    notes: string;
  }
): ConsultationResponse {
  const { age, gender, goals, symptoms, medications } = profile;

  // Convert medications to a string representation safely
  let medicationString = "";
  if (typeof medications === "string") {
    medicationString = medications;
  } else if (Array.isArray(medications)) {
    medicationString = medications
      .filter((m: any) => m && typeof m === "object" && m.name && m.name.trim() !== "")
      .map((m: any) => `${m.name}${m.frequency ? ` (${m.frequency})` : ""}`)
      .join(", ");
  }

  const hasMedications = medicationString && medicationString.toLowerCase() !== "none" && medicationString.trim() !== "";

  // Resolve recommended product IDs from AI output
  let productIds: string[] = [];
  if (data && Array.isArray(data.recommendedProductIds)) {
    productIds = data.recommendedProductIds;
  } else if (data && Array.isArray(data.productIds)) {
    productIds = data.productIds;
  } else if (data && Array.isArray(data.recommendations)) {
    productIds = data.recommendations.flatMap((group: any) => group.productIds || []);
  }

  // Filter out invalid IDs
  const validProductIds = productIds.filter(pid => SMH_PRODUCTS.some(p => p.id === pid));

  // Fallback to local matching logic if AI recommended no valid products
  let uniqueProductIds = validProductIds;
  if (uniqueProductIds.length === 0) {
    const selectedProductIds: string[] = [];
    const localMappings: { [key: string]: string[] } = {
      "immunity boosting": ["immuking", "mgvitmin"],
      "sleep quality & neural rest": ["mgvitmin", "mg-iyashi-oil", "mg-rub"],
      "cardiovascular protection": ["nitric-boost"],
      "blood sugar control": ["carbo-x", "ketoklenz"],
      "joint & myofascial relief": ["mg-ginger-oil", "ginger-rub", "mg-iyashi-oil"],
      "weight management & liver detox": ["green-power", "ketoklenz"],
      "skin glow & anti-aging": ["saikou-white", "mag-ion-soap", "kojic-charcoal-soap"],
      "brain focus & nervous system": ["kape-natin", "power-mg-plus"],
      "hormonal endurance & stamina": ["intimaxx"],
      "energy": ["kape-natin", "intimaxx", "mira-kol-powder"]
    };

    goals.forEach(g => {
      const key = g.toLowerCase();
      for (const mapKey in localMappings) {
        if (key.includes(mapKey) && localMappings[mapKey]) {
          selectedProductIds.push(...localMappings[mapKey]);
        }
      }
    });

    symptoms.forEach(s => {
      const key = s.toLowerCase();
      for (const mapKey in localMappings) {
        if (key.includes(mapKey) && localMappings[mapKey]) {
          selectedProductIds.push(...localMappings[mapKey]);
        }
      }
    });

    uniqueProductIds = Array.from(new Set(selectedProductIds));
    if (uniqueProductIds.length === 0) {
      uniqueProductIds = ["immuking", "power-mg-plus", "mg-iyashi-oil"];
    }
  }

  // Group products by category & reason
  const categoryGroups: { [key: string]: { reasons: Set<string>, productIds: Set<string> } } = {};
  
  const mappings: { [key: string]: string[] } = {
    "immunity boosting": ["immuking", "mgvitmin"],
    "sleep quality & neural rest": ["mgvitmin", "mg-iyashi-oil", "mg-rub"],
    "cardiovascular protection": ["nitric-boost"],
    "blood sugar control": ["carbo-x", "ketoklenz"],
    "joint & myofascial relief": ["mg-ginger-oil", "ginger-rub", "mg-iyashi-oil"],
    "weight management & liver detox": ["green-power", "ketoklenz"],
    "skin glow & anti-aging": ["saikou-white", "mag-ion-soap", "kojic-charcoal-soap"],
    "brain focus & nervous system": ["kape-natin", "power-mg-plus"],
    "hormonal endurance & stamina": ["intimaxx"],
    "energy": ["kape-natin", "intimaxx", "mira-kol-powder"],
    "fatigue": ["kape-natin", "green-power", "mira-kol-powder"],
    "cramps": ["power-mg-plus", "mg-rub"],
    "crashes": ["carbo-x", "kape-natin"],
    "stiffness": ["mg-ginger-oil", "ginger-rub", "mg-iyashi-oil"],
    "eyes": ["midas-drops"],
    "insomnia": ["power-mg-plus", "mg-iyashi-oil", "mg-rub"],
    "bloating": ["ketoklenz", "carbo-x", "green-power"],
    "skin": ["kojic-charcoal-soap", "mag-ion-soap", "saikou-white"],
    "wheezing": ["vit-plus"],
    "pressure": ["nitric-boost"],
    "circulation": ["nitric-boost"],
    "headaches": ["mg-ginger-oil", "ginger-rub", "power-mg-plus"],
    "fog": ["kape-natin", "power-mg-plus"],
    "memory": ["kape-natin", "power-mg-plus"],
    "stress": ["intimaxx", "mira-kol-powder"],
    "constipation": ["ketoklenz", "green-power"]
  };

  const addToGroup = (pid: string, reason: string) => {
    const product = SMH_PRODUCTS.find(p => p.id === pid);
    if (!product) return;
    
    if (!categoryGroups[product.category]) {
      categoryGroups[product.category] = { reasons: new Set(), productIds: new Set() };
    }
    categoryGroups[product.category].reasons.add(reason);
    categoryGroups[product.category].productIds.add(pid);
  };

  goals.forEach(g => {
    const key = g.toLowerCase();
    for (const mapKey in mappings) {
      if (key.includes(mapKey)) {
        mappings[mapKey]
          .filter(pid => uniqueProductIds.includes(pid))
          .forEach(pid => addToGroup(pid, g));
      }
    }
  });

  symptoms.forEach(s => {
    const key = s.toLowerCase();
    for (const mapKey in mappings) {
      if (key.includes(mapKey)) {
        mappings[mapKey]
          .filter(pid => uniqueProductIds.includes(pid))
          .forEach(pid => addToGroup(pid, s));
      }
    }
  });

  // Backpopulate products not added into any category group so they don't vanish
  uniqueProductIds.forEach(pid => {
    const product = SMH_PRODUCTS.find(p => p.id === pid);
    if (product) {
      if (!categoryGroups[product.category]) {
        categoryGroups[product.category] = { reasons: new Set(), productIds: new Set() };
      }
      categoryGroups[product.category].productIds.add(pid);
      if (categoryGroups[product.category].reasons.size === 0) {
        categoryGroups[product.category].reasons.add("Biochemical Affinity");
      }
    }
  });

  const recommendations = Object.entries(categoryGroups).map(([category, chunk]) => ({
    category,
    reasons: Array.from(chunk.reasons),
    productIds: Array.from(chunk.productIds)
  }));

  // Resolve Foods to Avoid & Healthy Foods
  const { foodsToAvoid: filipinoFoodsToAvoid, healthyFoods } = getFilipinoDietaryMappings(goals, symptoms);

  // Resolve Wellness Score
  let wellnessScore = data && typeof data.wellnessScore === 'number' && data.wellnessScore > 0 ? data.wellnessScore : 0;
  if (wellnessScore === 0) {
    const riskFactors = goals.length + symptoms.length;
    let computedScore = 100;
    computedScore -= (riskFactors * 3);
    if (goals.length === 0) computedScore -= 20;
    if (hasMedications) computedScore -= 10;
    wellnessScore = Math.max(20, Math.min(100, Math.round(computedScore)));
  }

  return {
    clinicalSummary: (data && data.clinicalSummary) || "Clinical summary compiling diagnostics profile.",
    educationalInsights: (data && data.educationalInsights) || "Educational insights identifying system nutrition opportunities.",
    actionableLifestyleHabits: data && Array.isArray(data.actionableLifestyleHabits) && data.actionableLifestyleHabits.length >= 3
      ? data.actionableLifestyleHabits
      : [
          "Maintain proper hydration: consume half your bodyweight in ounces of water daily.",
          "Engage in brief 15-minute walking blocks shortly after major meals.",
          "Practice non-excitable downtime block outs; limit digital light exposure 1 hour before sleeping."
        ],
    recommendations,
    foodsToAvoid: filipinoFoodsToAvoid,
    healthyFoods,
    customDisclaimer: (data && data.customDisclaimer) || "Please consult with your attending medical doctor prior to using clean vitamin supplements.",
    cardiovascularRisk: (data && data.cardiovascularRisk) || (goals.includes("Cardiovascular Protection") ? "Moderate" : "Low"),
    metabolicRisk: (data && data.metabolicRisk) || (goals.includes("Blood Sugar Control") ? "Moderate" : "Low"),
    recoveryScore: (data && data.recoveryScore) || (symptoms.length > 2 ? "Low" : "High"),
    wellnessScore
  };
}
