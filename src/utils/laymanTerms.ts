/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SMHProduct } from "../data/products";

// A dictionary of highly specific clinical words to friendly everyday words
export const JARGON_GLOSSARY: Record<string, { term: string; explanation: string }> = {
  "immunosenescence": {
    term: "Aging of the immune system",
    explanation: "How our body's defense system naturally weakens and gets slower as we grow older."
  },
  "cellular gerontology": {
    term: "Cellular aging science",
    explanation: "The scientific study of why and how our body's microscopic cells get older and lose their energy."
  },
  "plasmacytoid dendritic cell": {
    term: "Commander immune cells",
    explanation: "The master control cells in your body that sound the alarm and train other immune cells to fight off viruses."
  },
  "oxidative stress": {
    term: "Cellular wear-and-tear",
    explanation: "Microscopic damage in your body caused by pollution, bad diet, and stress, which makes cells age faster."
  },
  "systemic inflammation": {
    term: "Full-body irritation",
    explanation: "A state where tissues, joints, and blood vessels are constantly irritated, causing soreness and slow healing."
  },
  "adaptogenic endocrine optimizer": {
    term: "Stress-calming hormone balancer",
    explanation: "Natural herbs that soothe your stress glands and help balance your energy, focus, and drive."
  },
  "HPA axis": {
    term: "Stress control center",
    explanation: "The communication highway between your brain and stress glands that manages how you handle tension."
  },
  "endothelial dysfunction": {
    term: "Stiff blood vessels",
    explanation: "When blood vessels become stiff and narrow, making it harder for oxygen-rich blood to travel through the body."
  },
  "hepatic lipolysis": {
    term: "Liver fat burning",
    explanation: "The biological process of breaking down and melting fat stored in your liver to turn it into clean energy."
  },
  "hepathic lipolysis": {
    term: "Liver fat burning",
    explanation: "The biological process of breaking down and melting fat stored in your liver to turn it into clean energy."
  },
  "sublingual absorption": {
    term: "Direct mouth absorption",
    explanation: "Absorbing nutrients instantly through the blood vessels in your mouth and under your tongue, bypassing slow digestion."
  },
  "chelation": {
    term: "Toxin magnet / cleansing",
    explanation: "The biological process where nutrients grab and bind onto toxic heavy metals to carry them safely out of your body."
  },
  "anaerobic environments": {
    term: "Low-oxygen states",
    explanation: "When cells don't get enough oxygen, making them sluggish, acidic, and prone to energy crashes."
  },
  "glycemic control": {
    term: "Blood sugar balance",
    explanation: "Maintaining steady sugar levels in your blood to prevent sudden low energy, crashes, and sugar cravings."
  },
  "postprandial spikes": {
    term: "Post-meal sugar crashes",
    explanation: "High jumps in blood sugar levels directly after eating, which lead to 'food comas' and damage collagen."
  },
  "Advanced Glycation End-products (AGEs)": {
    term: "Cellular aging compounds",
    explanation: "Sticky compounds formed when blood sugars damage proteins, causing skin wrinkles and stiff blood vessels."
  },
  "melanogenesis": {
    term: "Dark spot production",
    explanation: "The biological trigger that tells your skin to produce excess dark pigments, creating age spots and uneven skin tones."
  },
  "hyperosmolarity (increased salt concentration in tear films)": {
    term: "Salty dry-eye spots",
    explanation: "When your tears evaporate too quickly (like when staring at computer screens), leaving a dry, irritating salty film on the eyes."
  },
  "Digital Eye Strain": {
    term: "Screen eye-strain",
    explanation: "Tired, burning, and dry eyes caused from looking at laptops, phones, or monitors for several hours without breaks."
  },
  "osteoporosis": {
    term: "Weak, brittle bones",
    explanation: "A condition where bones lose their density, becoming fragile, brittle, and highly prone to fractures."
  },
  "myofascial relief": {
    term: "Deep muscle knot relief",
    explanation: "Releasing tight, stiff muscle tissues and knots that make active movements feel painful or restricted."
  },
  "NMDA receptor antagonist": {
    term: "Brain calm-down switch",
    explanation: "A compound (like magnesium) that blocks excitability signals in the brain to instantly calm down racing thoughts and relax muscles."
  },
  "phagocytotic / phagocytoid": {
    term: "Immune cell clean-up",
    explanation: "How your body's scavenger white blood cells engulf, eat, and clear out incoming viruses and cellular waste."
  },
  "transdermal delivery": {
    term: "Skin-absorption pathway",
    explanation: "Absorbing magnesium directly through the skin, letting it reach sore muscles instantly and bypassing the stomach."
  },
  "nocturnal restless legs": {
    term: "Night leg-shaking and cramps",
    explanation: "An uncomfortable twitchy or creepy-crawly feeling in your legs at night that makes it very hard to fall asleep."
  },
  "Delayed Onset Muscle Soreness (DOMS)": {
    term: "Post-workout muscle soreness",
    explanation: "The deep, tender muscle pain and stiffness you feel 1-2 days after an intense exercise session."
  },
  "acid mantle": {
    term: "Skin barrier shield",
    explanation: "An invisible, slightly acidic layer of oils on your skin that protects you from harmful bacteria and locks in moisture."
  }
};

// Layman simplification map for products.
// This provides friendly layman equivalents of key texts.
export const LAYMAN_PRODUCT_MAP: Record<string, Partial<SMHProduct>> = {
  "immuking": {
    category: "Cell Defense & Healthy Aging",
    tagline: "Train your immune system to stay resilient and feel young.",
    healthOverview: "IMMUKING helps your body's immune cells stay active and sharp as you get older. By blending advanced Japanese cell science with Swiss botanical research, it works like a personal trainer for your natural defense network, helping repair minor cellular wear-and-tear so you wake up feeling refreshed.",
    scientificSynergy: [
      "IMMUSE™ (LC-Plasma): An award-winning natural ingredient from Japan that teaches your key immune cells to sound the alarm against seasonal germs.",
      "Everyday Defense Blend: A powerful mix of premium antioxidants (Glutathione, CoQ10, Resveratrol) to protect your organs from stress.",
      "Vitality Apple Cells: Safe plant stem cells that protect your skin and body from sun damage and feeling run-down."
    ],
    preventativeSupport: [
      "Helps prevent frequent seasonal sniffles, runny noses, and sudden low-energy down days.",
      "Protects body systems and tissues from early signs of wear-and-tear.",
      "Supports an active body in soothing minor redness, swelling, and physical fatigue."
    ],
    supportiveBenefits: [
      "Keeps your immune defenses highly responsive and ready.",
      "Keeps your cells energized and helps delay biological signs of aging.",
      "Neutralizes everyday cell damage caused by pollution and stress.",
      "Encourages healthy blood circulation and keeps your heart strong."
    ],
    targetDemographics: "Adults seeking a stronger immune system, healthy anti-aging support, and overall cellular renewal."
  },
  "kape-natin": {
    category: "Superfood Restoratives & Coffee Mixes",
    tagline: "Wake Up Your Brain, Keep Your Energy Clean.",
    healthOverview: "An advanced, stomach-friendly morning brew. We've entirely rebuilt your daily coffee by removing the sudden acid crashes, racing heart rates, and caffeine jitters. Using natural adaptogens and health herbs, it delivers clean, steady focus and sharp memory while neutralizing digestive acidity.",
    scientificSynergy: [
      "Mind & Focus Blend: Natural Gotu Kola, Ginseng, and Tongkat Ali herbs to enhance concentration and clear away brain fog.",
      "Fruit Antioxidant Shield: Acai Berry, Mangosteen, and Goji Berries to support your baseline immune defense.",
      "Super Mushrooms & Algae: Active nutrients to safeguard your cell vitality.",
      "Stomach-Calming Greens: Barley, Wheatgrass, and Moringa to eliminate coffee's harsh natural acid and stop acid reflux."
    ],
    preventativeSupport: [
      "Helps prevent daily morning slump, heavy head, and afternoon brain fog.",
      "Soothes stomach lining from bloating, acid reflux, or irritation from regular coffees.",
      "Supports bones, joint health, and day-to-day immune resilience."
    ],
    supportiveBenefits: [
      "Supports sharp memory, quick thinking, and laser focus.",
      "Combats sudden caffeine spikes or coffee jitters, providing clean energy.",
      "Protects skin and joints from the wear-and-tear of stressful schedules.",
      "Strengthens heart health and builds natural immune barriers."
    ],
    targetDemographics: "Daily coffee lovers seeking zero-acid fatigue relief, professionals, students, and active adults."
  },
  "ketoklenz": {
    category: "Wellness & Slimming Cocoa",
    tagline: "Burn Fat, Cleanse Your Gut & Stay in Control.",
    healthOverview: "KetoKlenz is a decadent, premium chocolate drink with a dual action: it supports fat burning in the liver and gently cleanses your gut. Loaded with healthy prebiotic fiber for easy digestion, and MCT fats from coconuts to supply your brain with clean energy while stopping unhealthy sugar cravings.",
    scientificSynergy: [
      "Metabolic Boost & Carb Blockers: Garcinia, Coconut MCT Oil, and White Kidney Bean to help burn fat and balance carb absorption.",
      "Gut-Brain Balance: Comforting Prebiotics, soothing Aloe Vera, and Algae to nourish your digestive system."
    ],
    preventativeSupport: [
      "Helps prevent bloating, heavy stomach feelings, and backed-up digestion.",
      "Assists in keeping your metabolism active and promotes healthy, regular bowel habits."
    ],
    supportiveBenefits: [
      "Helps manage weight and reduces sudden, unhealthy sugar cravings.",
      "Supports gentle and natural digestive cleansing and waste removal.",
      "Creates a healthy feeling of fullness to curb late-night snacking.",
      "Balances your gut bacteria to keep your stomach flat and happy."
    ],
    targetDemographics: "Anyone on keto or low-carb diets, individuals struggling with frequent bloating, irregular bowel movements, or sweet cravings."
  },
  "mgvitmin": {
    category: "Superfood Liquid Wellness",
    tagline: "Cool Down Pain, Power Up Your Immune Shield.",
    healthOverview: "An advanced, natural liquid shield against sore joints and body irritation. Because it's a liquid, it absorbs instantly in your mouth and throat, bypassing slow digestion. It packs easy-to-absorb minerals and deep-colored wild berries to ease soreness in your joints, blood vessels, and tissues.",
    scientificSynergy: [
      "Deep-Color Antidotes: Wild Acai Berry, Acerola, and purple corn antioxidants to cool body soreness and inflammation.",
      "Structural Calcium-Magnesium Booster: Multi-source minerals paired with Vitamin D3 to guide bone building and feed muscles."
    ],
    preventativeSupport: [
      "Helps prevent chronic stiffness in fingers, knees, and back, as well as seasonal airway sniffles.",
      "Protects blood vessels and joints from long-term wear-and-tear and cellular stress."
    ],
    supportiveBenefits: [
      "Modulates full-body inflammation and reduces everyday joint pain.",
      "Enhances bone density, teeth strength, and posture support.",
      "Maintains highly active and rapid immune defense cells.",
      "Soothes tired, achy back and shoulder muscles, speeding up recovery after long days."
    ],
    targetDemographics: "Families seeking a delicious daily vitamin boost, individuals with joint stiffness, sore muscles, or low calcium."
  },
  "green-power": {
    category: "Alkalizing Super Greens",
    tagline: "Flush Out Daily Toxins, Refresh Your Body's Oxygen.",
    healthOverview: "The ultimate greens cleanse. Modern life exposes us to environmental pollutants, processed foods, and mineral depletion, making us feel sluggish and heavy. Green Power acts as an organic magnet, attracting chemical impurities and flushing them out, while infusing your tissues with highly refreshing oxygen.",
    scientificSynergy: [
      "Natural Cleansing Agents: Concentrated Algae (Chlorella, Spirulina) and organic Barley Grass to pull out body impurities.",
      "Body Healers: Rare Ashitaba and mineral-rich Moringa to repair stressed tissues.",
      "Metabolic Boosters: Premium Matcha and Green Tea extracts to support clean calorie burning."
    ],
    preventativeSupport: [
      "Helps prevent body acidity, sour stomach, and low tissue oxygen (which causes heavy limbs).",
      "Shields cells from invisible everyday urban smog, water impurities, and chemical waste.",
      "Nourishes the liver to prevent sluggish detox and slow mornings."
    ],
    supportiveBenefits: [
      "Cleanses cells, supports liver health, and filters out heavy metal toxins.",
      "Helps your body maintain a healthy, balanced alkaline and highly refreshed state.",
      "Supports healthy digestion, daily bowel movements, and calorie burning."
    ],
    targetDemographics: "Busy city-dwellers seeking an internal reset, fitness fans needing clean energy, and anyone who struggles to eat enough fresh green vegetables."
  },
  "intimaxx": {
    category: "Adaptogenic Performance Brew",
    tagline: "Restore Your Natural Drive, Beat Stress Fatigue.",
    healthOverview: "The ultimate hormone balancer for natural vitality, drive, and stamina. High daily stress spikes cortisol (the body's emergency hormone), which literally steals your physical energy, drains your mood, and exhausts your vitality. Intimaxx calms your stress glands, restoring biological balance, stamina, and natural focus.",
    scientificSynergy: [
      "Energy & Vitality Roots: Natural Maca root, Ginseng, and Ginger to stimulate blood flow and warm up the body.",
      "Hormonal Balancers: Natural Soybean and mineral Seaweed extract (rich in iodine) to support healthy thyroid and adrenal glands."
    ],
    preventativeSupport: [
      "Helps prevent burnout, exhaustion, and chronic adrenal stress.",
      "Protects hormones from declining due to high-pressure work schedules.",
      "Combats cold extremities (cold hands and feet) and poor blood flow."
    ],
    supportiveBenefits: [
      "Enhances natural mood, stamina, and biological drive in both men and women.",
      "Keeps physical energy and mental focus steady across long workdays.",
      "Promotes positive mood, lower anxiety levels, and balanced stress coping.",
      "Warms up body circulation so blood travels quickly to fingers and toes."
    ],
    targetDemographics: "Professionals experiencing burnout or heavy stress, athletes seeking physical endurance, and couples wanting to boost intimacy."
  },
  "nitric-boost": {
    category: "Vascular Circulation Booster",
    tagline: "Keep Your Blood Flowing Cleanly & Boost Your Energy.",
    healthOverview: "Designed to keep your arteries flexible, smooth, and wide, just like when you were young. As we age, blood vessels can become stiff, restricting blood flow and raising blood pressure. Nitric Boost supplies the specific building blocks your body needs to expand your blood vessels, improving focus, physical energy, and healthy blood flow.",
    scientificSynergy: [
      "Blood Vessel Expanders: Natural L-Citrulline and L-Arginine amino acids to safely relax and widen blood vessels.",
      "Circulatory Shields: Pure Glutathione and Vitamin C to protect your blood pathways from oxidative wear-and-tear."
    ],
    preventativeSupport: [
      "Helps prevent cold limbs, swollen legs, and poor blood circulation.",
      "Committed to supporting healthy blood pressure and protecting arteries from stiffening.",
      "Combats rapid fatigue during exercise, sports, or romantic intimacy."
    ],
    supportiveBenefits: [
      "Promotes wide, relaxed blood vessels and boosts oxygen-rich blood flow to the brain and muscles.",
      "Saves your heart from working too hard, keeping your overall pulse stable.",
      "Gives your muscles extreme stamina and dramatically speeds up recovery after physical tasks.",
      "Flushes out waste products from the liver for fresher, clearer skin."
    ],
    targetDemographics: "Athletes, individuals monitoring blood pressure, anyone wanting to boost core circulation, stamina, or cardiovascular wellness."
  },
  "carbo-x": {
    category: "Glycemic Shield & Carb Buffer",
    tagline: "Balance Your Sugar Absorption, Powered by VegCaviar™.",
    healthOverview: "Unbalanced sugar spikes from white rice, bread, or pastas cause massive energy crashes (like 'food comas') and accelerate wrinkles by damaging your skin's collagen. Carbo-X acts as an invisible shield before meals, slowing down how fast sugars are absorbed, keeping your energy steady, and helping prevent waistline fat storage.",
    scientificSynergy: [
      "The Carbohydrate Interceptor: Patented VegCaviar™ (from a rare plant) that blocks the body's starch-digesting enzymes.",
      "Microbiome Anchor: Soothing inulin fiber that wraps carbs into a gel, slowing down sugar absorption in the gut.",
      "Tissue Preserver: Clean Marine Collagen to protect your muscles, satisfy your appetite, and stop sweet cravings."
    ],
    preventativeSupport: [
      "Helps prevent heavy, lazy post-meal food comas and sudden afternoon crashes.",
      "Protects blood sugar spikes, soothing insulin resistance, and stubborn belly-fat locking."
    ],
    supportiveBenefits: [
      "Keeps blood sugar smooth and stable after carbohydrate-rich meals.",
      "Assists in keeping you full for hours to stop snack cravings.",
      "Supports healthy weight management by preventing extra sugar from turning into fat.",
      "Nourishes beneficial gut bacteria and maintains smooth, regular digestion."
    ],
    targetDemographics: "Individuals managing blood sugar, pre-diabetics, low-carb/keto dieters wanting a cheat-meal filter, or anyone struggling with deep belly fat."
  },
  "saikou-white": {
    category: "Radiant Skin & Glutathione Shield",
    tagline: "Brighten Your Complexion, Heal Your Skin from Within.",
    healthOverview: "True skin beauty starts deep below the surface, not on the outside. Dark circles, age spots, acne spots, and dull skin are signs of toxin build-up in your body and over-stimulated color signals. SAIKOU White works at the cellular level and supports the liver to naturally fade spots, even out skin tone, and restore a luminous glow.",
    scientificSynergy: [
      "Brilliant Skin Agents: Premium Reduced Glutathione and White Tomato extracts to naturally calm dark spot signals.",
      "Skin Repair Foundation: Hydrolyzed Marine Collagen, Vitamin C, Niacinamide (Vitamin B3), and Alpha Lipoic Acid to lock in smooth skin elastic fibers."
    ],
    preventativeSupport: [
      "Helps prevent early fine lines, dry wrinkles, and dark spots caused by sun exposure and computer screens.",
      "Heals skin tissue to prevent permanent acne scarring, dark circles, and dry patches."
    ],
    supportiveBenefits: [
      "Brightens and evens out full-body skin complexion from inside out.",
      "Acts as an 'internal sun shield' to secure your skin from environmental damage.",
      "Assists the liver in daily self-cleansing (high glutathione pathway).",
      "Promotes fresh collagen building to keep your skin bouncy and firm."
    ],
    targetDemographics: "Anyone wanting full-body skin brightening, age-spot clearance, scar reduction, or strong antioxidant liver support."
  },
  "midas-drops": {
    category: "Electrolyte Hydrating Eye Drops",
    tagline: "Soothe Screen Eye-Strain, Restore Fresh Hydration.",
    healthOverview: "A soothing, dry-eye solution designed specifically for our screen-filled lives. Staring at computers or phones dramatically reduces our blink rates, making tears evaporate and leaving a salty, dry, irritating film on the eye surface. Midas Drops provide natural organic mineral electrolytes to mimic your eyes' natural tear fluids, wiping away fatigue.",
    scientificSynergy: [
      "Natural Tear Complex: Potassium, Calicium, and Magnesium mineral ions perfectly balanced to restore natural eye moisture.",
      "Antibacterial Corneal Shield: Safe Zinc Gluconate to protect the delicate outer eye surface from smoke, dust, and dry screen-glare."
    ],
    preventativeSupport: [
      "Helps prevent Computer Vision Syndrome (burning, blurry, and tired eyes after computer use).",
      "Protects the eyes from redness, extreme dryness, and grittiness caused by dry winds, AC units, or city dust."
    ],
    supportiveBenefits: [
      "Provides instant, comforting relief to chronic dry eyes and red eye irritation.",
      "Keeps eyes deeply hydrated, shiny, and clear across long screen sessions.",
      "Safely washes out allergens, pollen, sand, and dust.",
      "Vast reduction in optical strain and visual tiredness."
    ],
    targetDemographics: "Office workers, students, programmer, night drivers, contact lens wearers, and anyone with dry, red, or tired-feeling eyes."
  },
  "vit-plus-vitamin-c-plus": {
    category: "Non-Acidic Vitamin C & Zinc",
    tagline: "Build a Strong Shield Against Seasonal Colds.",
    healthOverview: "The ultimate non-acidic Vitamin C capsule. Regular Vitamin C is highly acidic (pure ascorbic acid), which easily irritates sensitive stomachs and is quickly flushed out by the body in urine. VIT Plus blends stomach-friendly, alkaline Vitamin C with immune-boosting Zinc and organic botanicals for 100% absorption and 24-hour cellular protection.",
    scientificSynergy: [
      "Stomach-Friendly C: Multi-source mineral alkaline ascorbates that cause zero stomach acid or heartburn.",
      "Immune Cell Boosters: Zinc Sulfate, active Beta-Glucans, and Algae to feed and strengthen your white blood cells."
    ],
    preventativeSupport: [
      "Provides premium, daily defense against runny noses, seasonal colds, and viral sniffles.",
      "Speeds up the recovery process when your system is feeling heavy, cold, or weak.",
      "Perfect for people who want Vitamin C but experience heartburn from regular citrus drinks or pills."
    ],
    supportiveBenefits: [
      "Maintains a highly vigilant, natural immune defense network.",
      "Protects cells from pollution, dry air, and everyday environmental stress.",
      "Supports healthy airways, throat comfort, and lung breathing capacity.",
      "Accelerates skin healing, muscle repair, and collagen building without upsetting stomach acid."
    ],
    targetDemographics: "People with sensitive stomachs prone to acid reflux, healthcare workers, and families wanting robust cold/flu protection."
  },
  "power-mg-plus": {
    category: "Deep Relaxation Magnesium",
    tagline: "Calm Red-Alert Racing Thoughts, Sleep Soundly.",
    healthOverview: "Magnesium deficiency is a silent, creeping issue that causes chronic stress, insomnia, painful muscle twitches, and stiff legs at night. Power Mg Plus delivers a highly absorbable organic magnesium matrix designed to easily cross into your brain and muscles, instantly turning off racing thoughts and relaxing tight nerve fibers.",
    scientificSynergy: [
      "Deep Calm & Bone Matrix: Bioavailable Magnesium paired with Calcium, Zinc, Vitamin D3, and B-Vitamins to nourish bones and feed nerves.",
      "Nervous System Calmer: Gentle magnesium acts as a brake on high brain-excitability signals, signaling your body that it is safe to sleep."
    ],
    preventativeSupport: [
      "Helps prevent persistent night leg-cramps, toe spasms, and racing night-time thoughts.",
      "Supports bone mineral density, slowing down premature bone thinning (osteoporosis)."
    ],
    supportiveBenefits: [
      "Guides your brain out of high-stress 'fight-or-flight' states and into clean relaxation.",
      "Supports dense, strong bones and healthy, clean teeth.",
      "Encourages deep, uninterrupted, and highly regenerative deep-sleep cycles.",
      "Completely relaxes stiff, sore, or recovery-stalled muscles."
    ],
    targetDemographics: "Anyone experiencing poor sleep, racing thoughts, muscle cramps, body spasms, back tightness, or high stress."
  },
  "mira-kol-powder": {
    category: "Cell-Electricity Mineral Powder",
    tagline: "Restore Your Body's Natural Electrical Mineral Balance.",
    healthOverview: "Your body relies on electricity to send nerve signals and move muscles, which requires essential minerals. However, modern depleted farm soils leave our diets lacking in trace minerals, causing chronic tiredness, weak muscles, and dry skin. Mira-kol Powder delivers trace minerals to recharge your cellular battery instantly.",
    scientificSynergy: [
      "Macro Minerals: Essential Potassium, Calcium, Magnesium, and Sodium to keep cells hydrated.",
      "Trace Mineral Co-Factors: Organic Iron, Zinc, Manganese, and Copper to support healthy enzyme reactions and natural energy."
    ],
    preventativeSupport: [
      "Helps prevent deep cellular dehydration, dry skin cracks, and chronic fatigue.",
      "Supports the body when dealing with heavy muscle weakness or nervous exhaustion."
    ],
    supportiveBenefits: [
      "Maintains proper electric signals across nerves and muscles.",
      "Supports clean, sustainable energy production within your cells without caffeine.",
      "Aids in carrying oxygen through the blood, supporting healthy body pH levels."
    ],
    targetDemographics: "Individuals with ongoing tiredness, low physical power, dry skin, muscle twitches, or athletes looking for clean recovery."
  },
  "mg-iyashi-spray": {
    category: "Soothing Mint & Magnesium Spray",
    tagline: "Instant Cooling Relief for Tight Airways and Muscles.",
    healthOverview: "Standard supplement pills take hours to digest. This refreshing transdermal spray delivers soothing active magnesium and cooling essential oils directly through your skin. Perfect for massaging onto your chest to clear breathing congestion, or spraying onto tight muscles for immediate cooling focus.",
    scientificSynergy: [
      "Transdermal Magnesium Calmers: Ionic magnesium that absorbs through skin pores to quickly relax local tissues.",
      "Botanical Clearers: Concentrated Peppermint, Lemongrass, and Eucalyptus oils that open nose airways and cool hot skin."
    ],
    preventativeSupport: [
      "Helps cushion airways against seasonal irritations, dust, or cold weather triggers.",
      "Soothes chest tightness, dry coughs, and seasonal nasal blockage."
    ],
    supportiveBenefits: [
      "Delivers rapid, refreshing cooling to hot, tense, and sore muscle areas.",
      "Promotes deep, open, and comfortable respiratory breathing.",
      "Helps comfort ticklish, dry throats and provides a clearing, fresh breeze."
    ],
    targetDemographics: "People with sinus congestion, chest stuffiness, throat tickles, air irritations, or tense, hot muscles."
  },
  "mg-iyashi-oil": {
    category: "Deep Relief Magnesium Oil",
    tagline: "Warm Away Chronic Pain, Wake Up Completely Relaxed.",
    healthOverview: "Bypass oral pain pills that can irritate your stomach lining. Mg Iyashi-Oil provides a pure, transdermal skin massage alternative, delivering pure magnesium chloride directly into tight muscle knots, sore joints, and aching backs. Using pure natural oils, it penetrates deep into muscle tissues to melt away stress.",
    scientificSynergy: [
      "Skin-Absorbed Magnesium & Vitamin D3: Delivers calming mineral ions directly to sore joints and tense nerves.",
      "Dermal Nourishment: Virgin Coconut Oil, Argan Oil, and Aloe Vera to hydrate skin and lock in moisture.",
      "Deep Herb Remediation: Cold-pressed Nigella Sativa (Black Seed Oil) to reduce localized throbbing, heating up blood flow."
    ],
    preventativeSupport: [
      "Helps prevent severe insomnia, night muscle spasms, and morning stiffness.",
      "Protects knee and shoulder structures from nagging joint wear-and-tear and stiffness."
    ],
    supportiveBenefits: [
      "Soothes deep muscular tension and releases stubborn shoulder/neck knots.",
      "Saves dry skin, boosting hydration and sealing the skin's protective lipid barrier.",
      "Helps soothe localized joint puffiness, throbbing, and knee soreness.",
      "Shifts your body into calm rest for a deeper, pain-free sleep."
    ],
    targetDemographics: "Those with sore knees or backs, muscle knots, desk-worker neck fatigue, or chronic sleep-disrupting body pain."
  },
  "mg-ginger-oil": {
    category: "Warming Ginger & Magnesium Oil",
    tagline: "Break Up Joint Stiffness with Targeted Warming Heat.",
    healthOverview: "Cold, stiff, or calcified joints lack healthy blood flow, making it hard to flush out localized waste. Mg Ginger-Oil is a specialized warming therapy that combines hot ginger extract (gingerol) and transdermal magnesium to dilate local blood vessels, melt muscle knots, and bring soothing circulation back to stiff joints.",
    scientificSynergy: [
      "Gingerol Actives: Natural gingerol compounds that heat the skin, bringing blood circulation to cold joints.",
      "Absorbable Minerals: Magnesium Chloride, Black Seed Oil, and Vitamin E to soothe tissues and protect the skin."
    ],
    preventativeSupport: [
      "Helps prevent intense morning stiffness, cold weather aches, and stiff knee locking.",
      "Perfect for rubbing into temples and neck to soothe throbbing head pressure and migraines."
    ],
    supportiveBenefits: [
      "Brings deep, warming relief to stiff joint capsules for easier range of motion.",
      "Helps dissolve stubborn, deep muscle knots and neck trigger points.",
      "Warms and comforts the stomach, easing digestion when massaged on the belly."
    ],
    targetDemographics: "Seniors with stiff morning joints, individuals with cold arches, and anyone with persistent head tension or muscle cramps."
  },
  "ginger-rub": {
    category: "Warming Ginger Muscle Balm",
    tagline: "Melt Away Stiffness, Warm Your Muscles in Minutes.",
    healthOverview: "An advanced, herbal massage balm that far outclasses standard cheap, greasy petroleum rubs. Combining natural ginger, cooling menthol, and eucalyptus oils, it penetrates deeply into tight muscle tissues/fascia to release stiff posture knots, improve blood circulation, and open up raw airways.",
    scientificSynergy: [
      "Warming Ginger & Menthol: Triggers a soothing 'hot-and-cold' response that quickly intercepts and quietens pain signals.",
      "Airway Herbs: Eucalyptus and peppermint vapors that provide relaxing aromatherapy chest clearances."
    ],
    preventativeSupport: [
      "Helps prevent heavy neck fatigue from sitting at desks, and sports muscle strains.",
      "Protects your chest and nose from cold-weather sniffing and stuffiness."
    ],
    supportiveBenefits: [
      "Increases warm blood flow to target areas for rapid tissue recovery.",
      "Soothes daily muscle soreness across the lower back, neck, and shoulders.",
      "Provides extremely long-lasting, deep comfort for chronic stiffness."
    ],
    targetDemographics: "Desk workers with tight shoulders, computer posture fatigue, athletes, and anyone wanting relief from chest stuffiness or headaches."
  },
  "mg-rub": {
    category: "Soothing Muscle & Skin Rescue Balm",
    tagline: "Calm Twitchy Night Legs and Protect Irritated Skin.",
    healthOverview: "A gentle, rescue salve for both twitchy muscles and irritated dry skin. Formulated with skin-absorbed magnesium, it instantly stops misfiring nerves that cause uncomfortable night leg cramps, restless toes, or twitching. Combined with localized skin herbs, it seals and protects dry, red, or itchy skin patches.",
    scientificSynergy: [
      "Apothecary Zinc & Magnesium: Relaxes muscle contractions on contact and restores normal skin moisture.",
      "Local Herb Remedies: Antibacterial Guava and brightening Calamansi extract to clear blemishes and soothe skin scratches."
    ],
    preventativeSupport: [
      "Helps prevent uncomfortable night leg twitches and Restless Leg Syndrome.",
      "Protects dry skin cracks, cuts, bug bites, scratch marks, and dry eczema spots."
    ],
    supportiveBenefits: [
      "Quietens twitchy leg muscles, ankles, and feet before bed.",
      "Restores dry skin, creating a moist, healthy outer skin barrier.",
      "Quietens skin rashes, itchiness, bug bite stinging, and red irritation."
    ],
    targetDemographics: "People struggling to sleep due to restless legs, children with muscle growing pains, or anyone with dry, itchy, or eczema-prone skin."
  },
  "oxyrub": {
    category: "Sports Recovery Oxygen Balm",
    tagline: "Breathe Fresh Oxygen Directly Into Sore, Exhausted Muscles.",
    healthOverview: "Intense exercises trap acids in your muscles (like lactic acid), causing sore muscles and tight limbs. OXYRUB delivers localized stabilized oxygen and minerals through the skin directly to exhausted muscle fibers, stimulating circulation, breaking down trapped lactic acid, and speeding up body recovery.",
    scientificSynergy: [
      "Skin-Absorbed Oxygenation: Stabilized fresh liquid oxygen complexes to refresh worked tissues.",
      "Vascular Coolers: Peppermint and wintergreen essential oils that widen local vessels and cool down burning muscles."
    ],
    preventativeSupport: [
      "Helps prevent severe post-run muscle pulling, joint strains, and heavy muscular fatigue.",
      "Significantly reduces recovery times after heavy lifting, intense runs, or workouts."
    ],
    supportiveBenefits: [
      "Refreshes exhausted muscle fibers with cellular oxygen.",
      "Rapidly breaks down post-exercise lactic acid to end muscle soreness.",
      "Delivers a cool, refreshing, grease-free feel that absorbs instantly."
    ],
    targetDemographics: "Gym lovers, weekend runners, athletes, or anyone seeking to end body soreness and speed up muscle healing."
  },
  "mag-ion-soap": {
    category: "Moisturizing Mineral Skin Soap",
    tagline: "Cleanse Without Stripping, Feed Your Skin's Moisture.",
    healthOverview: "Cheap, regular soaps strip your skin of its protective oils, leaving you dry, itchy, and sensitive. Mag-Ion completely rethinks your daily bath. It infuses high-purity Magnesium, colloidal Oatmeal, and Guava into a creamy, hypoallergenic lather that comforts irritated eczema, clears germs, and feeds your skin's natural moisture barrier.",
    scientificSynergy: [
      "Barrier Repair: Soothing Magnesium, soothing colloidal Oatmeal, and antibacterial Guava extract to lock in moisture.",
      "Antioxidant Vitamins: Rich Dragon Fruit extracts packed with Vitamin C and E to plump and smooth dry skin."
    ],
    preventativeSupport: [
      "Helps prevent dry, flaky skin as well as chronic hydration loss.",
      "Protects skin from painful eczema flare-ups, redness, and contact rashes.",
      "Soothes extremely dry, cracked heels, elbows, and dry hands."
    ],
    supportiveBenefits: [
      "Gently washes skin without stripping away your body's essential protective oils.",
      "Noticeably calms itchy, red skin irritation and dry inflammation.",
      "Retains high moisture, leaving skin incredibly soft, hydrated, and protected.",
      "Feeds the healthy skin barrier to guard against seasonal dry-skin irritation."
    ],
    targetDemographics: "People with sensitive skin, baby skin, eczema, psoriasis, red dry skin rashes, or extreme winter dryness."
  },
  "kojic-charcoal-soap": {
    category: "Brightening Charcoal Beauty Soap",
    tagline: "Draw Out Impurities Like a Magnet, Glow Flawlessly.",
    healthOverview: "Daily air pollution, dirt, and oil clog skin pores, causing acne and dullness. This 4-in-1 premium beauty block uses Activated Charcoal to draw out deep dirt, Kojic Acid from natural mushrooms to gently fade dark spots and sun patches, and active Marine Collagen to keep your skin plump, soft, and moist.",
    scientificSynergy: [
      "Charcoal Impurity Magnet: Charcoal micro-particles that latch onto deep trapped oil, dirt, and pollution to wash them away.",
      "Natural Brighteners: Pure Kojic Acid to fade acne dark spots and brighten uneven skin complexions.",
      "Elastic Collagen: Fine Marine Collagen to keep skin bouncy, soft, and hydrated so it never feels tight after washing."
    ],
    preventativeSupport: [
      "Helps prevent dark patches, sun spots, and uneven skin tones on face or body.",
      "Checks blemishes, helping prevent oily acne breakouts and clogged blackheads."
    ],
    supportiveBenefits: [
      "Deeply cleanses pores, removing toxic heavy metals and town smog.",
      "Gently lightens acne scars, dark spots, and old blemish marks.",
      "Maintains hydration so skin remains bouncy, smooth, and beautifully glowing."
    ],
    targetDemographics: "Anyone suffering from oily skin, acne breakouts, blackheads, dark spots, sun blemishes, or dull uneven skin tones."
  }
};

/**
 * Helper to dynamically simplify products when the user switches terminology mode
 */
export function getTranslatedProduct(product: SMHProduct, mode: "layman" | "clinical"): SMHProduct {
  if (mode === "clinical") {
    return product;
  }
  
  const sim = LAYMAN_PRODUCT_MAP[product.id];
  if (!sim) {
    return product;
  }
  
  return {
    ...product,
    category: sim.category || product.category,
    tagline: sim.tagline || product.tagline,
    healthOverview: sim.healthOverview || product.healthOverview,
    scientificSynergy: sim.scientificSynergy || product.scientificSynergy,
    preventativeSupport: sim.preventativeSupport || product.preventativeSupport,
    supportiveBenefits: sim.supportiveBenefits || product.supportiveBenefits,
    targetDemographics: sim.targetDemographics || product.targetDemographics
  };
}

/**
 * Simple list of layman translations for symptom presets in SymptomChecker
 */
export const LAYMAN_SYMPTOMS_MAP: Record<string, { name: string; action: string; insight: string }> = {
  "Chronic Fatigue or Sluggish Mind": {
    name: "Low Energy & Brain Fog",
    action: "Have a mineral-rich breakfast, drink water earlier, and reduce sugary energy drinks or commercial coffee crashes.",
    insight: "Your body needs minerals like Potassium, Magnesium, and Copper to convert food into natural cell energy without crashing or overloading your nervous system."
  },
  "Insomnia, RLS, or Night Muscle Cramping": {
    name: "Trouble Sleeping & Night Muscle Cramps",
    action: "Gently massage magnesium oil or cream onto your calves and feet 30 minutes before bedtime.",
    insight: "Muscle twitches and cramps at night usually mean your muscles lack key calming minerals, making your nerves misfire and pull your muscles tight while you sleep."
  },
  "Post-Meal Bloating & Severe Acidity": {
    name: "Stomach Bloating & Acid Reflux",
    action: "Add digestive prebiotics to your morning routine and take natural carb buffers before carbohydrate-heavy meals.",
    insight: "Blood sugar jumps after heavy carb meals stress your gut health, fermenting food, causing uncomfortable gas, bloating, acid reflux, and heavy stomach fat."
  },
  "Severe Joint Stiffness or Posture Post-work Fatigue": {
    name: "Stiff Joints & Sore Back",
    action: "Massage warming ginger oils or herbal rubs into your stiff knees and shoulders to boost blood flow.",
    insight: "When joints are cold and inactive, blood flow drops, letting wastes build up in tissues. Warming ginger and relaxing magnesium flood the area with blood to loosen tight muscle knots."
  },
  "Digital Eye Fatigue & Screen Corneal Strain": {
    name: "Dry, Strained Eyes from Screens",
    action: "Use organic, mineral tear eye drops every 3 hours when working on computers or phones.",
    insight: "Staring at screens makes us blink way less often. This dries up our tears, leaving dry, salty spots on the eyes that burn, itch, and cause blurry fatigue."
  },
  "Skin Hyperpigmentation & Acne Breakouts": {
    name: "Skin Breakouts & Dark Spots",
    action: "Wash your face with activated charcoal soap and take antioxidant capsule support like Glutathione.",
    insight: "Skin blemishes, scars, and dark spots happen when the liver gets overworked or skin tissues trigger extra coloring to protect itself from sun stress."
  },
  "Seasonal Viral Weakness or Sneezing": {
    name: "Catching Colds & Sniffling Easily",
    action: "Drink stomach-friendly, alkaline Vitamin C combined with Zinc and active immune plants.",
    insight: "Regular vitamin tablets wash out of your body almost instantly. Long-acting immune protection requires ingredients that train and feed your key white blood cells."
  }
};

/**
 * Dynamically parses a block of text and replaces clinical terms with layman-friendly terms and inline definitions
 */
export function translateClinicalText(text: string, mode: "layman" | "clinical"): string {
  if (mode === "clinical" || !text) return text;
  
  let resultText = text;
  
  // Sort terms by length descending to match larger composite terms first
  const clinicalTerms = Object.keys(JARGON_GLOSSARY).sort((a, b) => b.length - a.length);
  
  for (const termKey of clinicalTerms) {
    const translation = JARGON_GLOSSARY[termKey];
    if (!translation) continue;
    
    try {
      // Case-insensitive regex match with word boundaries or loose matches
      const escaped = termKey.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
      const regex = new RegExp(`\\b${escaped}\\b`, "gi");
      
      // Replace with: "layman term [meaning]"
      resultText = resultText.replace(regex, `${translation.term} (i.e. ${translation.explanation.toLowerCase().replace(/\.$/, "")})`);
    } catch {
      // In case regex fails, do standard split/join
      resultText = resultText.split(termKey).join(translation.term);
    }
  }
  
  return resultText;
}

