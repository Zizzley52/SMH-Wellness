/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ConsultationProfile, ConsultationResult } from "../types";
import { runLocalConsultation, ensureFullResult, getFilipinoDietaryMappings } from "../data/fallbackConsult";
import { DailySupplementChecklist } from "./DailySupplementChecklist";
import { SMH_PRODUCTS } from "../data/products";
import { 
  Stethoscope, 
  Check, 
  AlertTriangle, 
  Leaf, 
  Heart, 
  Activity, 
  ArrowRight, 
  RefreshCw, 
  ShieldCheck, 
  User, 
  Dna, 
  Pill, 
  ClipboardCheck, 
  BookOpen,
  ArrowUpRight,
  Share2,
  FileDown,
  Trash2,
  Copy
} from "lucide-react";
import { motion } from "motion/react";
import { getProductImage } from "../utils/productImages";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';


const AVAILABLE_GOALS = [
  "Immunity Boosting",
  "Sleep Quality & Neural Rest",
  "Cardiovascular Protection",
  "Blood Sugar Control",
  "Joint & Myofascial Relief",
  "Weight Management & Liver Detox",
  "Skin Glow & Anti-Aging",
  "Brain Focus & Nervous System",
  "Hormonal Endurance & Stamina"
];

const COMMON_SYMPTOMS = [
  "Chronic Fatigue",
  "Muscle Cramps & Twitching",
  "Post-Meal Energy Crashes",
  "Joint Stiffness & Cold Aches",
  "Digital Eye Strain & Red Eyes",
  "Insomnia & Anxiety",
  "Bloating & Slow Digestion",
  "Skin breakouts & Dark Spots",
  "Wheezing or Nasal Congestion",
  "High Blood Pressure",
  "Poor Circulation",
  "Cold Hands and Feet",
  "Frequent Headaches",
  "Brain Fog",
  "Poor Memory",
  "High Stress",
  "Frequent Constipation"
];

const UNDERLYING_CONDITIONS = ["Hypertension", "Diabetic", "Asthma", "Allergies", "Thyroid Issues"];

const InfoTooltip = ({ content }: { content: string }) => (
  <span className="group relative inline-block">
    <span className="text-[10px] text-neutral-600 font-black cursor-help border border-neutral-700/50 rounded-full w-3.5 h-3.5 flex items-center justify-center">?</span>
    <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden w-48 group-hover:block bg-neutral-800 text-white text-[10px] p-2 rounded shadow-xl text-center font-normal z-50">
      {content}
    </span>
  </span>
);

const TourGuide = ({ onComplete }: { onComplete: () => void }) => (
  <div className="fixed inset-0 bg-neutral-950/80 z-50 flex items-center justify-center p-4">
    <div className="bg-neutral-900 border border-brand-highlight p-6 rounded-2xl max-w-sm space-y-4 shadow-2xl">
      <h3 className="text-lg font-black text-white">Welcome to SMH Wellness!</h3>
      <p className="text-sm text-neutral-300">This assessment will analyze your biological profile to generate personalized insights.</p>
      <button onClick={onComplete} className="w-full py-2 bg-brand-highlight text-neutral-950 font-bold rounded-xl text-xs uppercase">Get Started</button>
    </div>
  </div>
);

const WellnessRadarChart = ({ result }: { result: ConsultationResult }) => {
  const data = [
    { subject: 'Cardio', A: result.cardiovascularRisk === 'Low' ? 100 : result.cardiovascularRisk === 'Moderate' ? 50 : 0 },
    { subject: 'Meta', A: result.metabolicRisk === 'Low' ? 100 : result.metabolicRisk === 'Moderate' ? 50 : 0 },
    { subject: 'Recover', A: result.recoveryScore === 'High' ? 100 : result.recoveryScore === 'Moderate' ? 50 : 0 },
  ];

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
          <PolarGrid stroke="#404040" />
          <PolarAngleAxis dataKey="subject" tick={{ fill: '#a3a3a3', fontSize: 10 }} />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
          <Radar name="Health" dataKey="A" stroke="#eb9115" fill="#eb9115" fillOpacity={0.6} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

function renderHighlightedText(text: string) {
  if (!text) return null;
  // split by ** to find highlights
  const parts = text.split(/\*\*([^*]+)\*\*/g);
  return (
    <>
      {parts.map((part, index) => {
        if (index % 2 === 1) {
          return (
            <strong 
              key={index} 
              className="text-[#eb9115] font-black tracking-normal px-1 py-0.5 rounded bg-[#eb9115]/10 border border-[#eb9115]/20"
            >
              {part}
            </strong>
          );
        }
        return part;
      })}
    </>
  );
}


interface ConsultationFlowProps {
  onConsultationCompleted: (result: ConsultationResult, profile: ConsultationProfile) => void;
  savedProfile: ConsultationProfile | null;
  savedResult: ConsultationResult | null;
  onClear: () => void;
  onOpenDetails: (productId: string) => void;
}

export function ConsultationFlow({
  onConsultationCompleted,
  savedProfile,
  savedResult,
  onClear,
  onOpenDetails
}: ConsultationFlowProps) {
  const [profile, setProfile] = useState<ConsultationProfile>({
    name: savedProfile?.name || "",
    age: savedProfile?.age || 35,
    gender: savedProfile?.gender || "Male",
    weightKg: savedProfile?.weightKg || 70,
    heightFt: savedProfile?.heightFt || 5,
    heightIn: savedProfile?.heightIn || 8,
    goals: savedProfile?.goals || [],
    symptoms: savedProfile?.symptoms || [],
    otherSymptoms: savedProfile?.otherSymptoms || "",
    medications: savedProfile?.medications || [{ name: "", frequency: "" }],
    underlyingConditions: savedProfile?.underlyingConditions || [],
    otherConditions: savedProfile?.otherConditions || "",
    lifestyleDetails: savedProfile?.lifestyleDetails || [],
    bloodPressure: savedProfile?.bloodPressure || "",
    notes: savedProfile?.notes || ""
  });

  React.useEffect(() => {
    if (savedProfile) {
      setProfile(savedProfile);
    } else {
      setProfile({
        name: "",
        age: 35,
        gender: "Male",
        weightKg: 70,
        heightFt: 5,
        heightIn: 8,
        goals: [],
        symptoms: [],
        otherSymptoms: "",
        medications: [{ name: "", frequency: "" }],
        underlyingConditions: [],
        otherConditions: "",
        lifestyleDetails: [],
        bloodPressure: "",
        notes: ""
      });
    }
  }, [savedProfile]);

  const [loading, setLoading] = useState(false);
  const [loadingStage, setLoadingStage] = useState("");
  const [copied, setCopied] = useState(false);
  const [showTour, setShowTour] = useState(() => !localStorage.getItem("smh_tour_completed"));
  const [showAllHealthy, setShowAllHealthy] = useState(false);
  const [showAllAvoid, setShowAllAvoid] = useState(false);

  React.useEffect(() => {
    setShowAllHealthy(false);
    setShowAllAvoid(false);
  }, [savedResult]);

  const completeTour = () => {
    localStorage.setItem("smh_tour_completed", "true");
    setShowTour(false);
  };

  // Dynamically compute the freshest foodsToAvoid and healthyFoods to guarantee active examples are always shown
  const liveDietary = savedProfile
    ? getFilipinoDietaryMappings(savedProfile.goals || [], savedProfile.symptoms || [])
    : { foodsToAvoid: [], healthyFoods: [] };

  const result = savedResult ? {
    ...savedResult,
    clinicalSummary: typeof savedResult.clinicalSummary === "string" ? savedResult.clinicalSummary : "",
    educationalInsights: typeof savedResult.educationalInsights === "string" ? savedResult.educationalInsights : "",
    actionableLifestyleHabits: Array.isArray(savedResult.actionableLifestyleHabits) 
      ? savedResult.actionableLifestyleHabits.filter((h: any) => typeof h === "string") 
      : [],
    recommendations: (() => {
      const rawRecs = savedResult.recommendations;
      if (!Array.isArray(rawRecs)) return [];
      return rawRecs.map((rec: any) => {
        if (typeof rec === "string") {
          return {
            category: "General Support",
            reasons: ["Biochemical Affinity"],
            productIds: [rec]
          };
        }
        if (rec && typeof rec === "object") {
          return {
            category: typeof rec.category === "string" ? rec.category : "Targeted Support",
            reasons: Array.isArray(rec.reasons) ? rec.reasons.filter((r: any) => typeof r === "string") : ["Clinical Profile Match"],
            productIds: Array.isArray(rec.productIds) ? rec.productIds.filter((id: any) => typeof id === "string") : []
          };
        }
        return null;
      }).filter((item): item is { category: string; reasons: string[]; productIds: string[] } => item !== null);
    })(),
    foodsToAvoid: liveDietary.foodsToAvoid,
    healthyFoods: liveDietary.healthyFoods,
    wellnessScore: typeof savedResult.wellnessScore === "number" ? savedResult.wellnessScore : 0,
    cardiovascularRisk: (savedResult.cardiovascularRisk === "High" || savedResult.cardiovascularRisk === "Moderate" || savedResult.cardiovascularRisk === "Low") 
      ? savedResult.cardiovascularRisk 
      : "Low",
    metabolicRisk: (savedResult.metabolicRisk === "High" || savedResult.metabolicRisk === "Moderate" || savedResult.metabolicRisk === "Low") 
      ? savedResult.metabolicRisk 
      : "Low",
    recoveryScore: (savedResult.recoveryScore === "High" || savedResult.recoveryScore === "Moderate" || savedResult.recoveryScore === "Low") 
      ? savedResult.recoveryScore 
      : "High",
    customDisclaimer: typeof savedResult.customDisclaimer === "string" ? savedResult.customDisclaimer : "Please consult a healthcare professional."
  } : null;

  const recommendedProductIds = result?.recommendations
    ?.flatMap(g => g && Array.isArray(g.productIds) ? g.productIds : [])
    ?.filter((id): id is string => typeof id === "string" && id !== "") ?? [];

  const handleExportPDF = () => {
    if (!result || !savedProfile) return;

    const logoUrl = "/api/logo-proxy";
    const img = new Image();
    img.crossOrigin = "anonymous";

    let hasResponded = false;
    const triggerDownload = (imgElement: HTMLImageElement | null) => {
      if (hasResponded) return;
      hasResponded = true;
      generatePdfWithImage(imgElement);
    };

    // Timeout fallback of 1500ms in case the image fails to resolve or is rate limited
    const timeoutId = setTimeout(() => {
      triggerDownload(null);
    }, 1500);

    img.onload = () => {
      clearTimeout(timeoutId);
      triggerDownload(img);
    };

    img.onerror = () => {
      clearTimeout(timeoutId);
      triggerDownload(null);
    };

    img.src = logoUrl;
  };

  const generatePdfWithImage = (imgElement: HTMLImageElement | null) => {
    if (!result || !savedProfile) return;

    const doc = new jsPDF();
    let y = 35;

    const checkPage = (heightNeeded: number) => {
      if (y + heightNeeded > 275) {
        doc.addPage();
        // Add minimal header to continuation pages
        doc.setFillColor(24, 24, 27);
        doc.rect(0, 0, 210, 15, "F");
        
        doc.setFillColor(235, 145, 21); // Accent strip
        doc.rect(0, 14, 210, 1, "F");

        doc.setFont("helvetica", "bold");
        doc.setFontSize(8);
        doc.setTextColor(180, 180, 180);
        doc.text("SMH Wellness Assessment & Lifestyle Report (Continued)", 14, 9);
        y = 25;
      }
    };

    // Header Banner
    doc.setFillColor(24, 24, 27); // near black
    doc.rect(0, 0, 210, 30, "F");
    
    // Accent strip
    doc.setFillColor(235, 145, 21); // brand-highlight orange
    doc.rect(0, 28, 210, 2, "F");

    // Add Logo
    const logoX = 14;
    const logoY = 5;
    const logoSize = 18;
    let textStartX = 14;
    let hasLogo = false;

    if (imgElement) {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = imgElement.naturalWidth || 200;
        canvas.height = imgElement.naturalHeight || 200;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.drawImage(imgElement, 0, 0);
          const dataUrl = canvas.toDataURL("image/png");
          doc.addImage(dataUrl, "PNG", logoX, logoY, logoSize, logoSize);
          hasLogo = true;
          textStartX = logoX + logoSize + 4; // x = 36
        }
      } catch (e) {
        console.warn("Could not draw logo dynamically due to sandboxed CORS constraints; rendering vector badge instead.", e);
      }
    }

    if (!hasLogo) {
      // Elegant vector orange circle badge fallback
      doc.setFillColor(235, 145, 21);
      doc.circle(23, 14, 9, "F");
      
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8);
      doc.setTextColor(255, 255, 255);
      doc.text("SMH", 23, 17, { align: "center" });
      textStartX = 36;
    }

    const titleText = "SMH - W.E.L.L.N.E.S.S. ";
    const subtitleText = "PERSONAL WELLNESS & SUPPLEMENT ASSESSMENT REPORT";

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.text(titleText, textStartX, 13.5);

    const titleWidth = doc.getTextWidth(titleText);

    doc.setFont("helvetica", "italic");
    doc.setFontSize(8.5);
    doc.setTextColor(215, 215, 215);
    doc.text(subtitleText, textStartX + titleWidth, 13.5);
    
    doc.setFontSize(7.5);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(170, 170, 170);
    doc.text("Wellness Evaluation for Lifestyle & Longevity through Nutrition, Education, Suplementation & Support", textStartX, 18.5);

    // Clickable Top Right Link to the Website
    doc.setFontSize(9);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(235, 145, 21); // brand orange accent
    doc.text("smh-wellness.com", 196, 14, { align: "right" });
    // Click area bounding box for link overlay
    doc.link(160, 9, 36, 7, { url: "https://smh-wellness.com" });

    y = 42;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(24, 24, 27);
    doc.text("MEMBER DATA & SUMMARY", 14, y);
    
    // Draw horizontal line below title
    doc.setDrawColor(210, 210, 210);
    doc.line(14, y + 2, 196, y + 2);
    y += 8;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.setTextColor(60, 60, 60);
    
    // Multi-column client meta
    doc.setFont("helvetica", "bold");
    doc.text("Name:", 14, y);
    doc.setFont("helvetica", "normal");
    doc.text(`${savedProfile.name || "Client"}`, 30, y);

    doc.setFont("helvetica", "bold");
    doc.text("Age:", 100, y);
    doc.setFont("helvetica", "normal");
    doc.text(`${savedProfile.age} yrs`, 112, y);

    doc.setFont("helvetica", "bold");
    doc.text("Gender:", 150, y);
    doc.setFont("helvetica", "normal");
    doc.text(`${savedProfile.gender}`, 168, y);
    
    y += 6;
    doc.setFont("helvetica", "bold");
    doc.text("Weight:", 14, y);
    doc.setFont("helvetica", "normal");
    doc.text(`${savedProfile.weightKg} kg`, 30, y);

    doc.setFont("helvetica", "bold");
    doc.text("Height:", 100, y);
    doc.setFont("helvetica", "normal");
    doc.text(`${savedProfile.heightFt}' ${savedProfile.heightIn}"`, 115, y);

    doc.setFont("helvetica", "bold");
    doc.text("Wellness Score:", 150, y);
    doc.setFont("helvetica", "normal");
    doc.text(`${result.wellnessScore ?? 0} / 100`, 180, y);

    y += 6;
    doc.setFont("helvetica", "bold");
    doc.text("Date:", 14, y);
    doc.setFont("helvetica", "normal");
    const formattedDate = new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
    doc.text(formattedDate, 30, y);

    y += 10;

    checkPage(25);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(24, 24, 27);
    doc.text("REPORTED LOGS & TARGET GOALS", 14, y);
    doc.line(14, y + 2, 196, y + 2);
    y += 8;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.text("Core Objectives:", 14, y);
    doc.setFont("helvetica", "normal");
    const goalsList = savedProfile.goals.map(g => g.toUpperCase()).join(", ");
    const wrappedGoals = doc.splitTextToSize(goalsList, 130);
    doc.text(wrappedGoals, 48, y);
    y += (wrappedGoals.length * 4.5) + 2;

    checkPage(12);
    doc.setFont("helvetica", "bold");
    doc.text("Active Symptoms Checked:", 14, y);
    doc.setFont("helvetica", "normal");
    const symptomsList = savedProfile.symptoms.length > 0 ? savedProfile.symptoms.join(", ") : "None reported";
    const wrappedSymptoms = doc.splitTextToSize(symptomsList, 130);
    doc.text(wrappedSymptoms, 58, y);
    y += (wrappedSymptoms.length * 4.5) + 6;

    checkPage(35);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(24, 24, 27);
    doc.text("WELLNESS AND LIFESTYLE INSIGHT", 14, y);
    doc.line(14, y + 2, 196, y + 2);
    y += 8;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(50, 50, 50);
    const summaryLines = doc.splitTextToSize(result.clinicalSummary, 180);
    doc.text(summaryLines, 14, y);
    y += (summaryLines.length * 4.5) + 6;

    checkPage(30);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(24, 24, 27);
    doc.text("BIOMARKER RISK LEVELS", 14, y);
    doc.line(14, y + 2, 196, y + 2);
    y += 8;

    doc.setFillColor(248, 250, 252);
    doc.rect(14, y, 182, 18, "F");
    doc.setDrawColor(226, 232, 240);
    doc.rect(14, y, 182, 18, "S");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(100, 110, 125);
    doc.text("CARDIOVASCULAR RISK", 20, y + 6);
    doc.text("METABOLIC RISK", 80, y + 6);
    doc.text("RECOVERY CAPACITY", 140, y + 6);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    
    // Cardio Risk Level Color
    const cr = result.cardiovascularRisk;
    if (cr === "High") doc.setTextColor(220, 38, 38);
    else if (cr === "Moderate") doc.setTextColor(217, 119, 6);
    else doc.setTextColor(16, 185, 129);
    doc.text(cr, 20, y + 13);

    // Metabolic Risk Level Color
    const mr = result.metabolicRisk;
    if (mr === "High") doc.setTextColor(220, 38, 38);
    else if (mr === "Moderate") doc.setTextColor(217, 119, 6);
    else doc.setTextColor(16, 185, 129);
    doc.text(mr, 80, y + 13);

    // Recovery Score Color
    const rs = result.recoveryScore;
    if (rs === "Low") doc.setTextColor(220, 38, 38);
    else if (rs === "Moderate") doc.setTextColor(217, 119, 6);
    else doc.setTextColor(16, 185, 129);
    doc.text(rs, 140, y + 13);

    y += 24;

    checkPage(40);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(24, 24, 27);
    doc.text("RECOMMENDED SUPPLEMENT RECOVERY STACK", 14, y);
    doc.line(14, y + 2, 196, y + 2);
    y += 6;

    const tableRows = recommendedProductIds.map(id => {
      const product = SMH_PRODUCTS.find(p => p.id === id);
      return [
        product?.name || id,
        product?.requiredIntake || "1 daily",
        product?.tagline || "",
        product?.healthOverview || "Clinical Support"
      ];
    });

    autoTable(doc, {
      startY: y,
      head: [['Supplement Name', 'Intake Frequency', 'Target Action', 'Cellular Mode of Action & Rationale']],
      body: tableRows,
      theme: 'grid',
      headStyles: {
        fillColor: [24, 24, 27],
        textColor: [255, 255, 255],
        fontSize: 8.5,
        fontStyle: 'bold'
      },
      styles: {
        fontSize: 7.5,
        cellPadding: 3,
        valign: 'middle'
      },
      columnStyles: {
        0: { cellWidth: 35, fontStyle: 'bold' },
        1: { cellWidth: 35 },
        2: { cellWidth: 35 },
        3: { cellWidth: 77 }
      },
      didDrawPage: (data) => {
        y = data.cursor ? data.cursor.y + 10 : y + 30;
      }
    });

    checkPage(35);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(24, 24, 27);
    doc.text("DIETARY RECOMMENDATIONS & COFACTORS", 14, y);
    doc.line(14, y + 2, 196, y + 2);
    y += 8;

    // Side-by-side columnar display for Healthy Foods and Foods to Avoid
    let leftY = y;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(16, 185, 129); // green
    doc.text("RECOMMENDED HEALTHY FOODS", 14, leftY);
    leftY += 6;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(60, 60, 60);
    
    (result.healthyFoods || []).forEach(f => {
      const parts = f.split(" - ");
      const title = parts[0];
      const details = parts.slice(1).join(" - ");
      const text = `• ${title}: ${details}`;
      const wrapped = doc.splitTextToSize(text, 85);
      doc.text(wrapped, 14, leftY);
      leftY += (wrapped.length * 4) + 2.5;
    });

    let rightY = y;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(220, 38, 38); // red
    doc.text("FOODS TO AVOID", 110, rightY);
    rightY += 6;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(60, 60, 60);

    (result.foodsToAvoid || []).forEach(f => {
      const parts = f.split(" - ");
      const title = parts[0];
      const details = parts.slice(1).join(" - ");
      const text = `• ${title}: ${details}`;
      const wrapped = doc.splitTextToSize(text, 85);
      doc.text(wrapped, 110, rightY);
      rightY += (wrapped.length * 4) + 2.5;
    });

    y = Math.max(leftY, rightY) + 6;

    checkPage(25);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(24, 24, 27);
    doc.text("TARGETED LIFESTYLE OUTLINE", 14, y);
    doc.line(14, y + 2, 196, y + 2);
    y += 8;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(60, 60, 60);
    result.actionableLifestyleHabits.forEach((habit, idx) => {
      const wrapped = doc.splitTextToSize(`${idx + 1}. ${habit}`, 180);
      doc.text(wrapped, 14, y);
      y += (wrapped.length * 4) + 2.5;
    });

    const disclaimerLines = doc.splitTextToSize(result.customDisclaimer || "No approved therapeutic claims. These statements or products do not replace medical advice.", 174);
    const boxHeight = Math.max(18, 10 + (disclaimerLines.length * 3.5));

    y += 4;
    // Force the safety notice and disclaimer to go onto page 2 (or a later page) if we are still on page 1
    if (doc.getNumberOfPages() === 1) {
      doc.addPage();
      doc.setFillColor(24, 24, 27);
      doc.rect(0, 0, 210, 15, "F");
      
      doc.setFillColor(235, 145, 21); // Accent strip
      doc.rect(0, 14, 210, 1, "F");

      doc.setFont("helvetica", "bold");
      doc.setFontSize(8);
      doc.setTextColor(180, 180, 180);
      doc.text("SMH Wellness Assessment & Lifestyle Report (Continued)", 14, 9);
      y = 25;
    } else {
      // If we are already on page 2 or later, see if it fits, otherwise add page 3 which is the last resort
      if (y + boxHeight + 5 > 275) {
        doc.addPage();
        doc.setFillColor(24, 24, 27);
        doc.rect(0, 0, 210, 15, "F");
        
        doc.setFillColor(235, 145, 21); // Accent strip
        doc.rect(0, 14, 210, 1, "F");

        doc.setFont("helvetica", "bold");
        doc.setFontSize(8);
        doc.setTextColor(180, 180, 180);
        doc.text("SMH Wellness Assessment & Lifestyle Report (Continued)", 14, 9);
        y = 25;
      }
    }
    
    doc.setFillColor(254, 242, 242); // light red
    doc.rect(14, y, 182, boxHeight, "F");
    doc.setDrawColor(248, 113, 113);
    doc.rect(14, y, 182, boxHeight, "S");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.5);
    doc.setTextColor(185, 28, 28);
    doc.text("IMPORTANT SAFETY NOTICE & DISCLAIMER:", 18, y + 5);
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7);
    doc.setTextColor(127, 29, 29);
    doc.text(disclaimerLines, 18, y + 9);

    const now = new Date();
    const dateStr = now.toISOString().split('T')[0];
    const rawName = savedProfile.name || "Member";
    const cleanName = rawName.trim().replace(/[^a-zA-Z0-9_\-]/g, "_");
    const docFilename = `SMH_FLOW_Wellness_Report_${cleanName}_${dateStr}.pdf`;
    doc.save(docFilename);
  };

  const handleCopyReport = () => {
    if (!result || !savedProfile) return;

    const formattedProducts = recommendedProductIds
      .map(id => `- ${id.replace(/-/g, " ").toUpperCase()}`)
      .join("\n");

    const formattedHealthyFoods = (result.healthyFoods || [])
      .map(f => `- ${f}`)
      .join("\n");

    const formattedToAvoid = (result.foodsToAvoid || [])
      .map(f => `- ${f}`)
      .join("\n");

    const textToCopy = `SMH ADVISOR: CLINICAL DETAILED INFORMATION REPORT
-----------------------------------------
NAME: ${savedProfile.name || "Client"}
AGE: ${savedProfile.age} | GENDER: ${savedProfile.gender}
WEIGHT: ${savedProfile.weightKg} kg | HEIGHT: ${savedProfile.heightFt}' ${savedProfile.heightIn}"

CORE GOALS:
${savedProfile.goals.map(g => `- ${g}`).join("\n")}

LOGGED SYMPTOMS:
${savedProfile.symptoms.map(s => `- ${s}`).join("\n")}

CLINICAL SYSTEM INTERPRETATION:
"${result.clinicalSummary}"

RECOMMENDED BIOLOGICAL PRODUCT STACK:
${formattedProducts}

RECOMMENDED HEALTHY FOODS (FILIPINO DIET):
${formattedHealthyFoods}

FOODS TO AVOID (FILIPINO DIET):
${formattedToAvoid}

BIOCHEMICAL METHOD OF ACTION:
${result.educationalInsights}

DISCLAIMER / DRUG COFACTORS NOTICE:
${result.customDisclaimer}

-----------------------------------------
This report was generated using the SMH Clinical Wellness Portal. It does not replace the consultation of a specialized personal doctor or clinical physician.
`;

    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }).catch(err => {
      console.error("Failed to copy to clipboard", err);
    });
  };

  const handleGoalToggle = (goal: string) => {
    setProfile(prev => ({
      ...prev,
      goals: prev.goals.includes(goal)
        ? prev.goals.filter(g => g !== goal)
        : [...prev.goals, goal]
    }));
  };

  const handleSymptomToggle = (symptom: string) => {
    setProfile(prev => ({
      ...prev,
      symptoms: prev.symptoms.includes(symptom)
        ? prev.symptoms.filter(s => s !== symptom)
        : [...prev.symptoms, symptom]
    }));
  };

  const executeConsultation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (profile.goals.length === 0) {
      alert("Please select at least one core health goal to target your advisory detailed information.");
      return;
    }

    setLoading(true);
    
    // Simulate interactive clinical evaluation stages
    const stages = [
      "Analyzing biological profile metrics...",
      "Mapping physical system nodes...",
      "Sensing cellular mineral deficiencies...",
      "Aligning optimal supplement cofactors...",
      "Checking pharmacodynamic safety locks..."
    ];

    for (let i = 0; i < stages.length; i++) {
      setLoadingStage(stages[i]);
      await new Promise(res => setTimeout(res, 750));
    }

    try {
      const response = await fetch("/api/consult", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile)
      });
      const resData = await response.json();

      if (resData.fallback || !resData.data) {
        const localResult = runLocalConsultation(profile);
        onConsultationCompleted({ ...localResult, isFallback: true }, profile);
      } else {
        const fullResult = ensureFullResult(resData.data, profile);
        onConsultationCompleted({ ...fullResult, isFallback: false }, profile);
      }
    } catch (err) {
      console.warn("API route unavailable. Booting local clinical advisor.", err);
      const localResult = runLocalConsultation(profile);
      onConsultationCompleted({ ...localResult, isFallback: true }, profile);
    } finally {
      setLoading(false);
    }
  };

  // If loading, show the medical adviser analyzing process
  if (loading) {
    return (
      <div className="glass-panel rounded-2xl p-12 text-center flex flex-col items-center justify-center space-y-6 max-w-2xl mx-auto my-12 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-brand-dominant/5 rounded-full blur-3xl" />
        <div className="relative flex items-center justify-center w-20 h-20 z-10">
          <div className="absolute inset-0 rounded-full border-4 border-brand-highlight/10 border-t-brand-highlight animate-spin" />
          <Heart className="w-10 h-10 text-emerald-400 animate-pulse" />
        </div>
        <div className="relative z-10">
          <h3 className="font-display text-xl font-bold uppercase tracking-wider text-neutral-100">
            Evaluating Biological Profile
          </h3>
          <p className="text-xs text-brand-highlight font-mono uppercase tracking-wider mt-1 animate-pulse font-bold">
            SMH Wellness diagnostics active
          </p>
        </div>
        <p className="text-xs text-neutral-350 bg-neutral-950/80 border border-neutral-900 px-6 py-3.5 rounded-xl max-w-sm mt-4 font-sans font-medium relative z-10 leading-relaxed">
          "{loadingStage}"
        </p>
      </div>
    );
  }

  // If a result already exists, render the beautiful report page
  if (result && savedProfile) {
    
    return (
      <div className="space-y-6">
        {showTour && <TourGuide onComplete={completeTour} />}

        {/* Detailed Information Header Certificate */}
        <div className="glass-panel rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-brand-highlight/5 to-transparent pointer-events-none" />
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative z-10">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-mono text-[9px] uppercase tracking-wider text-brand-dominant font-bold">
                  Personal Wellness Detailed Information Issued
                </span>
              </div>
              <h2 className="text-xl font-bold font-display text-neutral-100 uppercase tracking-tight">
                Wellness Profile: {savedProfile.name || "Client"}
              </h2>
              <p className="text-xs text-neutral-400 font-mono mt-1">
                Age: {savedProfile.age} | Gender: {savedProfile.gender} | Weight: {savedProfile.weightKg} kg | Height: {savedProfile.heightFt}' {savedProfile.heightIn}"
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 items-center w-full md:w-auto">
              <button
                onClick={handleCopyReport}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  copied 
                    ? "bg-emerald-950/40 border border-emerald-500/60 text-emerald-300"
                    : "bg-neutral-900/60 border border-neutral-800 hover:border-brand-dominant/60 text-neutral-250 hover:text-white"
                }`}
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-450" /> Results Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-brand-highlight" /> Copy Results
                  </>
                )}
              </button>
              <button
                onClick={handleExportPDF}
                className="flex items-center gap-1.5 px-4 py-2 bg-neutral-900/60 border border-brand-highlight/30 hover:border-brand-highlight/60 text-brand-highlight rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
              >
                <FileDown className="w-3.5 h-3.5" /> Export PDF
              </button>
              <button
                onClick={onClear}
                className="flex items-center gap-1.5 px-4 py-2 bg-neutral-900/60 border border-neutral-800 hover:border-brand-highlight/60 text-neutral-200 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5 text-brand-highlight" /> Re-Consult Profile
              </button>
            </div>
          </div>
        </div>

        {/* SMH Wellness Score Card */}
        <div className="p-6 glass-panel rounded-2xl flex items-center justify-between shadow-xl">
          <div className="flex flex-col">
            <p className="text-[10px] text-brand-highlight font-bold uppercase tracking-widest">SMH Wellness Score</p>
            <p className="text-4xl font-black text-neutral-100">
              {result.wellnessScore ?? 0} <span className="text-lg font-normal text-neutral-600">/ 100</span>
            </p>
          </div>
          <div className="text-right">
            <p className="text-[10px] text-neutral-500 font-bold uppercase tracking-widest">Status</p>
            <p className={`text-lg font-black ${(result.wellnessScore ?? 0) >= 92 ? 'text-emerald-400' : (result.wellnessScore ?? 0) >= 75 ? 'text-emerald-500' : (result.wellnessScore ?? 0) >= 50 ? 'text-amber-500' : 'text-red-500'}`}>
              {(result.wellnessScore ?? 0) >= 92 ? "Excellent" : (result.wellnessScore ?? 0) >= 75 ? "Good" : (result.wellnessScore ?? 0) >= 50 ? "Needs Improvement" : "High Priority"}
            </p>
          </div>
        </div>

        {/* Diagnostic Core Body Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Detailed clinical results feedback columns */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* CARD 1: Clinical Biosynthesis Summary */}
            <div className="glass-panel rounded-2xl p-6 space-y-5 border border-brand-dominant/10 shadow-[0_4px_30px_rgba(16,185,129,0.03)] selection:bg-brand-dominant/20">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-neutral-850 pb-3.5">
                <h3 className="font-display text-sm font-black uppercase tracking-wider text-brand-dominant flex items-center gap-2.5">
                  <Stethoscope className="w-4.5 h-4.5 text-brand-dominant" /> Wellness and Lifestyle Insight
                </h3>
                <button
                  onClick={handleCopyReport}
                  className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    copied 
                      ? "bg-emerald-950/40 border border-emerald-500/60 text-emerald-300 animate-pulse"
                      : "bg-neutral-900/65 border border-neutral-800 hover:border-brand-dominant/55 text-neutral-300 hover:text-white"
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-450" /> Results Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3 text-brand-dominant" /> Copy Results
                    </>
                  )}
                </button>
              </div>
              
              <div className="p-5 bg-neutral-950/70 border border-neutral-900 rounded-xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-[3px] h-full bg-emerald-500" />
                <div className="text-xs text-neutral-200 leading-relaxed font-serif pl-2 space-y-3 whitespace-pre-wrap">
                  {result.clinicalSummary.split('\n\n').map((paragraph, pIdx) => (
                    <p key={pIdx}>{renderHighlightedText(paragraph)}</p>
                  ))}
                </div>
              </div>
            </div>

            {/* CARD 1.5: Risk Assessment Overview */}
            <div className="glass-panel rounded-2xl p-6 space-y-4 border border-neutral-800 shadow-[0_4px_30px_rgba(0,0,0,0.1)]">
              <h3 className="font-display text-sm font-black uppercase tracking-wider text-neutral-200 border-b border-neutral-850 pb-3.5 flex items-center gap-2.5">
                <Activity className="w-4.5 h-4.5 text-brand-highlight" /> Risk Assessment Overview
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 bg-neutral-950/70 border border-neutral-900 rounded-xl text-center">
                      <p className="text-[10px] text-neutral-500 font-bold uppercase flex items-center justify-center gap-1">Cardiovascular Risk <InfoTooltip content="Estimates likelihood of heart conditions based on age, lifestyle goals, and profile indicators." /></p>
                      <p className={`text-lg font-black ${result.cardiovascularRisk === 'High' ? 'text-red-400' : result.cardiovascularRisk === 'Moderate' ? 'text-amber-400' : 'text-emerald-400'}`}>{result.cardiovascularRisk}</p>
                  </div>
                  <div className="p-4 bg-neutral-950/70 border border-neutral-900 rounded-xl text-center">
                      <p className="text-[10px] text-neutral-500 font-bold uppercase flex items-center justify-center gap-1">Metabolic Risk <InfoTooltip content="Estimates your susceptibility to blood sugar concerns and metabolic health challenges based on profile goals." /></p>
                      <p className={`text-lg font-black ${result.metabolicRisk === 'High' ? 'text-red-400' : result.metabolicRisk === 'Moderate' ? 'text-amber-400' : 'text-emerald-400'}`}>{result.metabolicRisk}</p>
                  </div>
                  <div className="p-4 bg-neutral-950/70 border border-neutral-900 rounded-xl text-center">
                      <p className="text-[10px] text-neutral-500 font-bold uppercase flex items-center justify-center gap-1">Recovery Score <InfoTooltip content="Estimates your body's efficiency in recovering from stress based on symptom markers and lifestyle indicators." /></p>
                      <p className={`text-lg font-black ${result.recoveryScore === 'Low' ? 'text-red-400' : result.recoveryScore === 'Moderate' ? 'text-amber-400' : 'text-emerald-400'}`}>{result.recoveryScore}</p>
                  </div>
              </div>

              {/* Dynamic explanations for the scores */}
              <div className="mt-4 p-4 bg-neutral-950/50 border border-neutral-900/60 rounded-xl space-y-3">
                <p className="font-mono text-[9px] uppercase tracking-wider text-brand-highlight font-bold">
                  Clinical Assessment Rationale
                </p>
                <div className="space-y-2 text-xs text-neutral-300 leading-relaxed">
                  <div className="flex gap-2.5 items-start">
                    <span className="text-brand-highlight font-bold shrink-0 mt-0.5">•</span>
                    <span>
                      <strong className="text-neutral-100">Cardiovascular Risk ({result.cardiovascularRisk}):</strong> {result.cardiovascularRisk !== 'Low' ? "Flagged due to active cardiovascular protection goals, reported muscle or heart-vascular load markers, or relevant baseline indicators requiring defensive arterial support." : "Your profile exhibits positive cardiovascular base indicators with zero acute arterial stressors or active chest discomfort markers logged."}
                    </span>
                  </div>
                  <div className="flex gap-2.5 items-start">
                    <span className="text-brand-highlight font-bold shrink-0 mt-0.5">•</span>
                    <span>
                      <strong className="text-neutral-100">Metabolic Risk ({result.metabolicRisk}):</strong> {result.metabolicRisk !== 'Low' ? "Reflects logged goals focusing on glucose regulation/detoxing, or specific symptoms (such as digestive bloating or postprandial energy dips) that benefit from glycemic stabilization." : "Indicates steady glycemic balance and efficient glucose pathways, with minimal self-reported metabolic or inflammatory stresses."}
                    </span>
                  </div>
                  <div className="flex gap-2.5 items-start">
                    <span className="text-brand-highlight font-bold shrink-0 mt-0.5">•</span>
                    <span>
                      <strong className="text-neutral-100">Recovery Score ({result.recoveryScore}):</strong> {result.recoveryScore === 'Low' || result.recoveryScore === 'Moderate' ? `Determined by the persistent impact of ${savedProfile?.symptoms?.length || 0} active symptoms. This clinical count puts continuous load on your cellular repair systems, requiring targeted mineral restoration.` : "Suggests optimal adaptive capacity, with no major muscle spasms, sleep disruptions, or biochemical stress obstacles currently overloading your vital pathways."}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* CARD 2: Biochemical Mechanisms */}
            <div className="glass-panel rounded-2xl p-6 space-y-4">
              <h3 className="font-display text-sm font-black uppercase tracking-wider text-neutral-200 border-b border-neutral-850 pb-3.5 flex items-center gap-2.5">
                <BookOpen className="w-4.5 h-4.5 text-brand-highlight" /> Biochemical Educational Insights
              </h3>
              <div className="p-1">
                <p className="text-xs text-neutral-350 leading-relaxed font-sans font-medium whitespace-pre-wrap">
                  {result.educationalInsights}
                </p>
              </div>
            </div>

            {/* SECTION: Premium Supplement Recommendation */}
            <div className="glass-panel rounded-2xl p-6 space-y-6 border border-brand-highlight/20 shadow-[0_4px_30px_rgba(235,145,21,0.05)]">
              <h2 className="text-lg font-black uppercase tracking-wider text-neutral-100 border-b border-neutral-900 pb-2 mb-4">
                Premium Supplement Recommendation
              </h2>
              
              <div className="space-y-6">
                <span className="font-mono text-[10px] uppercase font-black tracking-widest text-brand-highlight block mb-1">
                  Supplement Recommendation
                </span>
                
                <h3 className="font-display text-base font-black uppercase tracking-tight text-neutral-100 mb-2 flex items-center gap-2">
                  <Leaf className="w-5 h-5 text-brand-highlight" /> Your Way to Wellness
                </h3>
                
                <p className="text-sm text-neutral-400 leading-relaxed">
                  These specific SMH products target your biomarker concerns in tandem, accelerating cellular recovery.
                </p>
                
                <div className="space-y-8 mt-6">
                  {(result.recommendations || []).map((group, groupIdx) => (
                    <div key={groupIdx} className="space-y-4">
                      <h4 className="font-bold text-neutral-100 text-lg tracking-tight border-b border-neutral-800 pb-2">{group.category}</h4>
                      
                      <div className="grid grid-cols-1 gap-6">
                        {group.productIds && group.productIds.length > 0 ? (
                           group.productIds.map(pid => {
                            const product = SMH_PRODUCTS.find(p => p.id === pid);
                            if (!product) {
                                console.log("DEBUG: CANNOT FIND PRODUCT", pid);
                                return <div key={pid} className="text-red-500 font-bold p-4 bg-red-500/10 rounded-xl">Missing product ID: {pid}</div>;
                            }
                            return (
                                <div key={product.id} className="bg-neutral-950/80 p-6 rounded-2xl border border-neutral-800 flex flex-col md:flex-row gap-6 hover:border-brand-highlight/30 transition-all">
                                  <div className="flex flex-col items-center md:items-start space-y-4 shrink-0">
                                    <img src={getProductImage(product.id)} alt={product.name} className="w-32 h-32 md:w-36 md:h-36 rounded-xl object-cover border border-neutral-700/60 shadow-lg" />
                                    <div className="flex flex-col gap-2 w-full animate-none">
                                      <button onClick={() => onOpenDetails(product.id)} className="w-full text-center px-4 py-2.5 bg-neutral-900 border border-neutral-800 hover:border-brand-highlight/40 hover:bg-neutral-850 text-neutral-200 text-xs font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer">
                                        View Detailed Info
                                      </button>
                                      <a href={product.purchaseUrl} target="_blank" rel="noopener noreferrer" className="w-full text-center px-4 py-3 bg-brand-highlight hover:bg-brand-highlight/90 text-neutral-950 text-xs font-bold uppercase tracking-wider rounded-xl transition-all block">
                                        BUY
                                      </a>
                                    </div>
                                  </div>
                                  
                                  <div className="flex-1 space-y-4">
                                    <div>
                                      <h4 className="text-2xl font-black text-neutral-100 tracking-tight font-display uppercase">{product.name}</h4>
                                      <p className="text-sm font-semibold text-brand-highlight tracking-wide">{product.tagline}</p>
                                      <p className="text-xs text-neutral-500 font-mono uppercase mt-1">{product.category}</p>
                                    </div>
                                    
                                    <div>
                                      <h5 className="text-[10px] text-neutral-450 uppercase font-bold tracking-widest mb-1.5 font-mono">Recommended Intake</h5>
                                      <p className="text-xs text-neutral-350 leading-relaxed font-sans font-medium bg-neutral-950 px-3.5 py-2.5 border border-neutral-900 rounded-lg">
                                        {product.requiredIntake}{product.id === 'ketoklenz' ? " (Maintenance: weeks, then 1 daily)" : ""}
                                      </p>
                                    </div>

                                    <div>
                                      <h5 className="text-[10px] text-neutral-450 uppercase font-bold tracking-widest mb-1.5 font-mono">Health Supplement Rationale</h5>
                                      <p className="text-xs text-neutral-350 leading-relaxed font-sans font-medium italic p-3.5 border-l-2 border-brand-highlight bg-brand-highlight/5 rounded-r-xl">
                                        "{product.healthOverview}"
                                      </p>
                                    </div>
                                  </div>
                                </div>
                            );
                            })
                        ) : (
                            <div className="text-neutral-500 p-4 bg-neutral-900 rounded-xl text-xs">No products currently mapped for this category.</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* CARD 3: Actionable Lifestyle Habits */}
            <div className="glass-panel rounded-2xl p-6 space-y-5">
              <h3 className="font-display text-sm font-black uppercase tracking-wider text-neutral-200 border-b border-neutral-850 pb-3.5 flex items-center gap-2.5">
                <Activity className="w-4.5 h-4.5 text-brand-highlight" /> Targeted Lifestyle Wellness
              </h3>
              <div className="grid grid-cols-1 gap-3">
                {result.actionableLifestyleHabits.map((habit, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.08 }}
                    className="flex gap-4 p-4 rounded-xl bg-neutral-950/40 border border-neutral-900/60 hover:border-neutral-800 transition-colors"
                  >
                    <span className="w-6 h-6 rounded-full bg-brand-dominant/10 text-brand-dominant border border-brand-dominant/35 flex items-center justify-center font-mono font-bold shrink-0 text-xs">
                      {idx + 1}
                    </span>
                    <p className="pt-0.5 text-xs leading-relaxed font-sans text-neutral-300">
                      {habit}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* NEW SECTION: Recommended Healthy Foods */}
            {result.healthyFoods && result.healthyFoods.length > 0 && (
              <div className="glass-panel rounded-2xl p-6 space-y-4 border border-emerald-900/30">
                <h3 className="font-display text-sm font-black uppercase tracking-wider text-emerald-400 border-b border-neutral-850 pb-3.5 flex items-center gap-2.5">
                  <span className="text-xl">🥗</span> Recommended Healthy Foods
                </h3>
                <div className="grid grid-cols-1 gap-3">
                  {result.healthyFoods.slice(0, showAllHealthy ? undefined : 5).map((food, i) => {
                    const parts = food.split(" - ");
                    const title = parts[0];
                    const details = parts.slice(1).join(" - ");
                    return (
                      <div key={i} className="flex gap-3 items-start p-3 bg-neutral-950/50 border border-neutral-900/50 rounded-xl hover:border-emerald-900/40 transition-colors">
                        <span className="text-emerald-400 font-bold text-sm shrink-0 mt-0.5">✓</span>
                        <div className="space-y-1 text-xs">
                          <p className="font-extrabold text-neutral-100">{title}</p>
                          {details && <p className="text-neutral-400 leading-relaxed">{details}</p>}
                        </div>
                      </div>
                    );
                  })}
                  {result.healthyFoods.length > 5 && (
                    <button 
                      onClick={() => setShowAllHealthy(!showAllHealthy)}
                      className="w-full text-center text-emerald-400 text-xs font-bold uppercase py-2 hover:bg-emerald-900/20 rounded-lg transition-colors"
                    >
                      {showAllHealthy ? "Show Less" : "Show More"}
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* NEW SECTION: Foods to Avoid */}
            {result.foodsToAvoid && result.foodsToAvoid.length > 0 && (
              <div className="glass-panel rounded-2xl p-6 space-y-4 border border-rose-900/30">
                <h3 className="font-display text-sm font-black uppercase tracking-wider text-rose-400 border-b border-neutral-850 pb-3.5 flex items-center gap-2.5">
                  <span className="text-xl">🚫</span> Foods to Avoid
                </h3>
                <div className="grid grid-cols-1 gap-3">
                  {result.foodsToAvoid.slice(0, showAllAvoid ? undefined : 5).map((food, i) => {
                    const parts = food.split(" - ");
                    const title = parts[0];
                    const details = parts.slice(1).join(" - ");
                    return (
                      <div key={i} className="flex gap-3 items-start p-3 bg-neutral-950/50 border border-neutral-900/50 rounded-xl hover:border-rose-900/40 transition-colors">
                        <span className="text-rose-400 font-bold text-sm shrink-0 mt-0.5">✕</span>
                        <div className="space-y-1 text-xs">
                          <p className="font-extrabold text-neutral-100">{title}</p>
                          {details && <p className="text-neutral-400 leading-relaxed">{details}</p>}
                        </div>
                      </div>
                    );
                  })}
                  {result.foodsToAvoid.length > 5 && (
                    <button 
                      onClick={() => setShowAllAvoid(!showAllAvoid)}
                      className="w-full text-center text-rose-400 text-xs font-bold uppercase py-2 hover:bg-rose-900/20 rounded-lg transition-colors"
                    >
                      {showAllAvoid ? "Show Less" : "Show More"}
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* CARD 4: General Health & Pharmacodynamic Safety Lock Warning */}
            <div className="p-5 rounded-2xl bg-red-950/10 border border-red-900/40 text-red-200 relative overflow-hidden">
              <div className="flex items-start gap-4">
                <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-widest font-extrabold text-red-450 block mb-1">
                    🔐 Safety Lock: Advisor Drug-Cofactor Disclaimer
                  </span>
                  <p className="text-xs leading-relaxed text-neutral-300 font-medium">
                    {result.customDisclaimer}
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Sider Recommended Products list */}
          <div className="space-y-6">
            <div className="glass-panel rounded-2xl p-6 border border-brand-highlight/15 shadow-[0_4px_30px_rgba(235,145,21,0.02)]">
              <span className="font-mono text-[8.5px] uppercase font-black tracking-widest text-brand-highlight block mb-1">
                Supplement Recommendation
              </span>
              <h3 className="font-display text-base font-black uppercase tracking-tight text-neutral-100 border-b border-neutral-850 pb-3.5 mb-4 flex items-center gap-2">
                <Leaf className="w-4.5 h-4.5 text-brand-highlight" /> Your Way to Wellness
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed mb-5">
                These specific SMH products target your biomarker concerns in tandem, accelerating cellular recovery.
              </p>

              {/* Fast links matching recommended list products */}
              <div className="space-y-3">
              {recommendedProductIds.map(productId => {
                  return (
                    <button
                      key={productId}
                      onClick={() => onOpenDetails(productId)}
                      className="w-full text-left p-4 rounded-xl bg-neutral-950/60 border border-neutral-900 hover:border-brand-highlight/40 hover:bg-neutral-950 transition-all flex items-center justify-between gap-3 group cursor-pointer"
                    >
                      <div className="min-w-0 flex-1">
                        <span className="font-mono text-[8.5px] text-neutral-500 uppercase tracking-widest block leading-none mb-1.5">
                          Product Stack Item
                        </span>
                        <span className="text-xs font-black text-neutral-150 uppercase tracking-wider group-hover:text-brand-highlight transition-colors block truncate">
                          {productId.replace(/-/g, " ")}
                        </span>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-neutral-500 group-hover:text-brand-highlight group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                    </button>
                  );
                })}
              </div>

              {/* Core health disclaimers strictly displayed */}
              <div className="mt-6 p-4 bg-neutral-950/80 border border-neutral-900 rounded-xl">
                <div className="flex gap-2.5 items-start">
                  <span className="w-2 h-2 rounded-full bg-orange-500 shrink-0 mt-1.5 animate-pulse" />
                  <p className="text-[10px] text-neutral-400 leading-relaxed font-sans">
                    <strong className="text-neutral-300 uppercase tracking-wider">Mandatory Medical Advice Notice:</strong> These suggestions do not take the place of real doctors or medical decisions. Please check with your healthcare team before beginning plans.
                  </p>
                </div>
              </div>
            </div>

            <DailySupplementChecklist 
              savedResult={result} 
              savedProfile={savedProfile} 
              onOpenDetails={onOpenDetails} 
            />
          </div>
        </div>
      </div>
    );
  }

  // Else, render the consultation questionnaire form
  return (
    <div className="space-y-6">
      
      {/* Progress Bar */}
      <div className="glass-panel p-4 rounded-2xl border border-neutral-900 bg-neutral-950/40">
        <div className="flex justify-between items-center mb-2">
            <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Consultation Progress</span>
            <span className="text-[10px] font-black text-brand-highlight">{Math.round(((() => {
                let completed = 0;
                if (profile.name.length > 2) completed++;
                if (profile.goals.length > 0) completed++;
                if (profile.symptoms.length > 0) completed++;
                if (profile.medications.length > 0 && profile.medications[0].name !== "") completed++;
                return (completed / 4) * 100;
            })()))}%</span>
        </div>
        <div className="w-full bg-neutral-900 h-2 rounded-full overflow-hidden">
        <motion.div
            className="h-full bg-brand-highlight rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${(() => {
                let completed = 0;
                if (profile.name.length > 2) completed++;
                if (profile.goals.length > 0) completed++;
                if (profile.symptoms.length > 0) completed++;
                if (profile.medications.length > 0 && profile.medications[0].name !== "") completed++;
                return (completed / 4) * 100;
            })()}%`}}
            transition={{ duration: 0.5 }}
        />
        </div>
      </div>
      
      {/* Intro section card */}
      <div className="glass-panel rounded-2xl p-6 md:p-8 relative overflow-hidden text-center mx-auto">
        <div className="absolute top-0 right-0 w-72 h-72 bg-brand-dominant/5 rounded-full blur-3xl pointer-events-none" />
        <div className="inline-flex p-3.5 rounded-full bg-brand-highlight/10 text-brand-highlight border border-brand-highlight/30 mb-4 animate-pulse">
          <Stethoscope className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-black font-display uppercase tracking-wider text-neutral-100">
          Wellness Assessment & Lifestyle Consultation
        </h2>        
        <p className="text-xs text-neutral-400 leading-relaxed mt-2.5 max-w-xl mx-auto">
          Wellness Evaluation for Lifestyle & Longevity through Nutrition, Education, Suplementation & Support. Evaluating your current diet, physical goals, and logged symptoms to engineer an SMH cellular longevity matrix. Always consult a Physician for professional medical advise.
        </p>
      </div>

      <form onSubmit={executeConsultation} className="space-y-6 relative z-10">
        
        {/* CARD SECTION 1: Demographic & Biological Metrics */}
        <div className="glass-panel p-6 md:p-8 rounded-2xl border border-neutral-905 bg-neutral-950/40 space-y-5 hover:border-neutral-800 transition-colors duration-300">
          <div className="flex items-center gap-3.5 border-b border-neutral-900 pb-3">
            <span className="w-8 h-8 rounded-full bg-brand-highlight/10 text-brand-highlight flex items-center justify-center font-mono text-sm font-black border border-brand-highlight/30 shrink-0">
              01
            </span>
            <h3 className="text-sm sm:text-base font-black text-brand-highlight uppercase tracking-wider flex items-center gap-2">
              <User className="w-5 h-5 text-brand-highlight shrink-0" /> Biological Profile Metrics
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="text-xs sm:text-[13px] font-bold text-neutral-250 uppercase tracking-wider block">
                Full Name
              </label>
              <input
                type="text"
                required
                placeholder="e.g., Jane Doe"
                value={profile.name}
                onChange={e => setProfile(p => ({ ...p, name: e.target.value }))}
                className="w-full bg-neutral-950/60 border border-neutral-800/80 px-4 py-3 rounded-xl text-sm sm:text-[15px] text-neutral-100 placeholder-neutral-600 focus:outline-none focus:border-brand-highlight focus:ring-1 focus:ring-brand-highlight/20 transition-all font-medium"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <label className="text-xs sm:text-[13px] font-bold text-neutral-250 uppercase tracking-wider block">
                  Age (years)
                </label>
                <div className="flex items-center bg-neutral-950/60 border border-neutral-800/80 rounded-xl overflow-hidden focus-within:border-brand-highlight focus-within:ring-1 focus-within:ring-brand-highlight/20 transition-all duration-300">
                  <button
                    type="button"
                    onClick={() => setProfile(p => ({ ...p, age: Math.max(1, p.age - 1) }))}
                    className="px-3.5 py-2.5 bg-neutral-900/40 hover:bg-neutral-800/60 text-neutral-450 hover:text-brand-highlight transition-all font-black text-base cursor-pointer select-none"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    required
                    min={1}
                    max={120}
                    value={profile.age}
                    onChange={e => setProfile(p => ({ ...p, age: parseInt(e.target.value) || 35 }))}
                    className="w-full bg-transparent border-none text-center py-2 text-sm sm:text-[15px] text-neutral-100 focus:outline-none font-mono font-bold [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  />
                  <button
                    type="button"
                    onClick={() => setProfile(p => ({ ...p, age: Math.min(120, p.age + 1) }))}
                    className="px-3.5 py-2.5 bg-neutral-900/40 hover:bg-neutral-800/60 text-neutral-450 hover:text-brand-highlight transition-all font-black text-base cursor-pointer select-none"
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs sm:text-[13px] font-bold text-neutral-250 uppercase tracking-wider block">
                  Gender
                </label>
                <select
                  value={profile.gender}
                  onChange={e => setProfile(p => ({ ...p, gender: e.target.value }))}
                  className="w-full bg-neutral-950/60 border border-neutral-800/80 px-3 py-3 rounded-xl text-sm sm:text-[15px] text-neutral-100 focus:outline-none focus:border-brand-highlight focus:ring-1 focus:ring-brand-highlight/20 transition-all font-medium cursor-pointer"
                >
                  <option value="male" className="bg-neutral-950 text-neutral-200">male</option>
                  <option value="female" className="bg-neutral-950 text-neutral-200">female</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <label className="text-xs sm:text-[13px] font-bold text-neutral-250 uppercase tracking-wider block">
                  Weight (kg)
                </label>
                <div className="flex items-center bg-neutral-950/60 border border-neutral-800/80 rounded-xl overflow-hidden focus-within:border-brand-highlight focus-within:ring-1 focus-within:ring-brand-highlight/20 transition-all duration-300">
                  <button
                    type="button"
                    onClick={() => setProfile(p => ({ ...p, weightKg: Math.max(10, p.weightKg - 1) }))}
                    className="px-3.5 py-2.5 bg-neutral-900/40 hover:bg-neutral-800/60 text-neutral-450 hover:text-brand-highlight transition-all font-black text-base cursor-pointer select-none"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    required
                    min={10}
                    max={250}
                    value={profile.weightKg}
                    onChange={e => setProfile(p => ({ ...p, weightKg: parseInt(e.target.value) || 70 }))}
                    className="w-full bg-transparent border-none text-center py-2 text-sm sm:text-[15px] text-neutral-100 focus:outline-none font-mono font-bold [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  />
                  <button
                    type="button"
                    onClick={() => setProfile(p => ({ ...p, weightKg: Math.min(250, p.weightKg + 1) }))}
                    className="px-3.5 py-2.5 bg-neutral-900/40 hover:bg-neutral-800/60 text-neutral-450 hover:text-brand-highlight transition-all font-black text-base cursor-pointer select-none"
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs sm:text-[13px] font-bold text-neutral-250 uppercase tracking-wider block">
                  Height (ft/in)
                </label>
                <div className="flex items-center gap-1">
                  <input
                    type="number"
                    required
                    min={3}
                    max={8}
                    placeholder="Ft"
                    value={profile.heightFt}
                    onChange={e => setProfile(p => ({ ...p, heightFt: parseInt(e.target.value) || 5 }))}
                    className="w-full bg-neutral-950/60 border border-neutral-800/80 px-3 py-2.5 rounded-xl text-sm sm:text-[15px] text-neutral-100 focus:outline-none focus:border-brand-highlight focus:ring-1 focus:ring-brand-highlight/20 transition-all font-mono font-bold"
                  />
                  <span className="text-neutral-500 font-bold">'</span>
                  <input
                    type="number"
                    required
                    min={0}
                    max={11}
                    placeholder="In"
                    value={profile.heightIn}
                    onChange={e => setProfile(p => ({ ...p, heightIn: parseInt(e.target.value) || 0 }))}
                    className="w-full bg-neutral-950/60 border border-neutral-800/80 px-3 py-2.5 rounded-xl text-sm sm:text-[15px] text-neutral-100 focus:outline-none focus:border-brand-highlight focus:ring-1 focus:ring-brand-highlight/20 transition-all font-mono font-bold"
                  />
                  <span className="text-neutral-500 font-bold">"</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Added BMI Display Block */}
          {(() => {
            const heightInches = (profile.heightFt * 12) + profile.heightIn;
            const heightMeters = heightInches * 0.0254;
            const bmi = heightMeters > 0 ? profile.weightKg / (heightMeters * heightMeters) : 0;
            const weightCategory = bmi < 18.5 ? "Underweight" : bmi < 25 ? "Normal" : bmi < 30 ? "Overweight" : "Obese";
            return bmi > 0 && (
              <div className="mt-6 space-y-6">
                <div className="p-4 rounded-xl bg-neutral-900 border border-neutral-800 grid grid-cols-3 gap-4">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider flex items-center gap-1">Calculated BMI <InfoTooltip content="BMI (Body Mass Index) is a screening tool based on height and weight to assess weight status, though it doesn't measure body fat directly." /></span>
                    <span className="text-xl font-black text-brand-highlight">{bmi.toFixed(1)}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">Category</span>
                    <span className="text-sm font-bold text-neutral-100 uppercase tracking-wider">{weightCategory}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider whitespace-nowrap">Blood Pressure (opt.)</span>
                    <input 
                      type="text" 
                      placeholder="e.g. 120/80" 
                      value={profile.bloodPressure || ""} 
                      onChange={e => setProfile(p => ({...p, bloodPressure: e.target.value}))} 
                      className="w-full bg-neutral-950/40 border border-neutral-800 px-2 py-1.5 rounded-lg text-xs mt-0.5 focus:border-brand-highlight focus:ring-1 focus:ring-brand-highlight/20 transition-all outline-none" 
                    />
                  </div>
                </div>
              </div>
            );
          })()}
        </div>

        {/* CARD SECTION 2: Target Bio-Objectives */}
        <div className="glass-panel p-6 md:p-8 rounded-2xl border border-neutral-905 bg-neutral-950/40 space-y-4 hover:border-neutral-800 transition-colors duration-300">
          <div className="flex items-center gap-3.5 border-b border-neutral-900 pb-3">
            <span className="w-8 h-8 rounded-full bg-brand-highlight/10 text-brand-highlight flex items-center justify-center font-mono text-sm font-black border border-brand-highlight/30 shrink-0">
              02
            </span>
            <h3 className="text-sm sm:text-base font-black text-brand-highlight uppercase tracking-wider flex items-center gap-2">
              <Dna className="w-5 h-5 text-brand-highlight shrink-0" /> Primary Target Objectives
            </h3>
          </div>
          
          <p className="text-xs text-neutral-450 font-medium">Select all targeted focus areas for customized cofactor design:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-1">
            {AVAILABLE_GOALS.map(goal => {
              const selected = profile.goals.includes(goal);
              return (
                <button
                  key={goal}
                  type="button"
                  onClick={() => handleGoalToggle(goal)}
                  className={`px-4 py-3 rounded-xl border text-[13px] md:text-sm text-left font-black flex items-center justify-between transition-all cursor-pointer shadow-sm ${
                    selected
                      ? "bg-brand-highlight/10 border-brand-highlight text-brand-highlight hover:bg-brand-highlight/15"
                      : "bg-neutral-950/40 border-neutral-900 hover:border-brand-highlight/40 hover:bg-brand-highlight/5 text-neutral-450 hover:text-brand-highlight"
                  }`}
                >
                  <span className="line-clamp-1">{goal}</span>
                  {selected && <Check className="w-4 h-4 text-brand-highlight shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* CARD SECTION 3: Clinical Discomfort & Symptom Log */}
        <div className="glass-panel p-6 md:p-8 rounded-2xl border border-neutral-905 bg-neutral-950/40 space-y-4 hover:border-neutral-800 transition-colors duration-300">
          <div className="flex items-center gap-3.5 border-b border-neutral-900 pb-3">
            <span className="w-8 h-8 rounded-full bg-brand-highlight/10 text-brand-highlight flex items-center justify-center font-mono text-sm font-black border border-brand-highlight/30 shrink-0">
              03
            </span>
            <h3 className="text-sm sm:text-base font-black text-brand-highlight uppercase tracking-wider flex items-center gap-2">
              <ClipboardCheck className="w-5 h-5 text-brand-highlight shrink-0" /> Wellness Status / Underlying
            </h3>
          </div>

          <p className="text-xs text-neutral-450 font-medium">Identify patterns (Optional):</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-1">
            {COMMON_SYMPTOMS.map(symptom => {
              const selected = profile.symptoms.includes(symptom);
              return (
                <button
                  key={symptom}
                  type="button"
                  onClick={() => handleSymptomToggle(symptom)}
                  className={`px-4 py-3 rounded-xl border text-[13px] md:text-sm text-left font-black flex items-center justify-between transition-all cursor-pointer shadow-sm ${
                    selected
                      ? "bg-brand-highlight/10 border-brand-highlight text-brand-highlight hover:bg-brand-highlight/15"
                      : "bg-neutral-950/40 border-neutral-900 hover:border-brand-highlight/40 hover:bg-brand-highlight/5 text-neutral-450 hover:text-brand-highlight"
                  }`}
                >
                  <span className="line-clamp-1">{symptom}</span>
                  {selected && <Check className="w-4 h-4 text-brand-highlight shrink-0" />}
                </button>
              );
            })}
          </div>
          <input
            type="text"
            placeholder="Other conditions / symptoms..."
            value={profile.otherSymptoms || ""}
            onChange={e => setProfile(p => ({ ...p, otherSymptoms: e.target.value }))}
            className="w-full bg-neutral-950/60 border border-neutral-800/80 px-4 py-3 rounded-xl text-sm sm:text-[15px] text-neutral-100 placeholder-neutral-605 focus:outline-none focus:border-brand-highlight focus:ring-1 focus:ring-brand-highlight/20 transition-all font-medium mt-2"
          />
        </div>

        {/* CARD SECTION 4: Medications Active Registry & Context */}
        <div className="glass-panel p-6 md:p-8 rounded-2xl border border-neutral-905 bg-neutral-950/40 space-y-4 hover:border-neutral-800 transition-colors duration-300">
          <div className="flex items-center gap-3.5 border-b border-neutral-900 pb-3">
            <span className="w-8 h-8 rounded-full bg-brand-highlight/10 text-brand-highlight flex items-center justify-center font-mono text-sm font-black border border-brand-highlight/30 shrink-0">
              04
            </span>
            <h3 className="text-sm sm:text-base font-black text-brand-highlight uppercase tracking-wider flex items-center gap-2">
              <Pill className="w-5 h-5 text-brand-highlight shrink-0" /> Pharmacovigilance & Active Registry
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-sans pt-2">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-1.5 mb-2">
                <label className="text-xs sm:text-[13px] font-bold text-neutral-250 uppercase tracking-wider block">
                  Current Medications or Active Prescriptions
                </label>
                <button
                  type="button"
                  onClick={() => setProfile(p => ({ ...p, medications: [...p.medications, { name: "", frequency: "" }] }))}
                  className="text-[10px] font-bold text-brand-highlight py-1 px-2 rounded-lg bg-brand-highlight/10 hover:bg-brand-highlight/20"
                >
                  + ADD
                </button>
              </div>
              <div className="space-y-2">
                {profile.medications.map((med, index) => (
                  <div key={index} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Med Name"
                      value={med.name}
                      onChange={e => {
                        const newMeds = [...profile.medications];
                        newMeds[index].name = e.target.value;
                        setProfile(p => ({ ...p, medications: newMeds }));
                      }}
                      className="w-full bg-neutral-950/60 border border-neutral-800/80 px-4 py-3 rounded-xl text-sm sm:text-[15px] text-neutral-100 placeholder-neutral-605 focus:outline-none focus:border-brand-highlight focus:ring-1 focus:ring-brand-highlight/20 transition-all font-medium"
                    />
                    <input
                      type="text"
                      placeholder="Freq"
                      value={med.frequency}
                      onChange={e => {
                        const newMeds = [...profile.medications];
                        newMeds[index].frequency = e.target.value;
                        setProfile(p => ({ ...p, medications: newMeds }));
                      }}
                      className="w-1/3 bg-neutral-950/60 border border-neutral-800/80 px-4 py-3 rounded-xl text-sm sm:text-[15px] text-neutral-100 placeholder-neutral-605 focus:outline-none focus:border-brand-highlight focus:ring-1 focus:ring-brand-highlight/20 transition-all font-medium"
                    />
                    <button
                      type="button"
                      onClick={() => setProfile(p => ({ ...p, medications: p.medications.filter((_, i) => i !== index) }))}
                      className="text-red-500 hover:text-red-400 p-2"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-neutral-500 font-medium">
                We verify compound cofactors against this statement to isolate severe Medical conflicts automatically.
              </p>
            </div>

            <div className="space-y-4">
              <label className="text-xs sm:text-[13px] font-bold text-neutral-250 uppercase tracking-wider block">
                Daily Habits & Health Insights
              </label>
              <div className="grid grid-cols-2 gap-3">
                  {['Sedentary', 'Lightly Active', 'Highly Active', 'Frequent Traveler'].map(opt => (
                      <button key={opt}
                        type="button"
                        onClick={() => setProfile(p => ({
                            ...p,
                            lifestyleDetails: p.lifestyleDetails.includes(opt)
                               ? p.lifestyleDetails.filter(l => l !== opt)
                               : [...p.lifestyleDetails, opt]
                        }))}
                        className={`p-3 rounded-xl border text-[11px] font-bold ${profile.lifestyleDetails.includes(opt) ? 'bg-brand-dominant/20 border-brand-dominant text-brand-dominant' : 'bg-neutral-950/40 border-neutral-900 text-neutral-400'}`}
                      >
                        {opt}
                      </button>
                  ))}
              </div>
              <textarea
                placeholder="Other details..."
                value={profile.notes}
                onChange={e => setProfile(p => ({ ...p, notes: e.target.value }))}
                rows={3}
                className="w-full bg-neutral-950/60 border border-neutral-800/80 px-4 py-3 rounded-xl text-sm sm:text-[15px] text-neutral-100 placeholder-neutral-605 focus:outline-none focus:border-brand-highlight focus:ring-1 focus:ring-brand-highlight/20 transition-all font-medium resize-none"
              />
            </div>
          </div>
        </div>

        {/* Trigger checkup button inside form footer */}
        <div className="glass-panel p-6 rounded-2xl border border-neutral-900 bg-neutral-950/70 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex gap-2.5 items-start text-[10px] text-neutral-500 max-w-lg text-left">
            <ShieldCheck className="w-5 h-5 text-brand-highlight shrink-0 mt-0.5" />
            <p className="font-medium font-sans leading-relaxed">
              By proceeding, you verify authorized registration to our sandboxed private terminal. All evaluation inputs, profile parameters, and diagnostic mappings are processed entirely inside your local device cache memory.
            </p>
          </div>

          <motion.button
            type="submit"
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-brand-dominant to-brand-highlight hover:brightness-110 text-neutral-950 font-black uppercase text-xs tracking-wider rounded-xl transition-all duration-350 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-brand-dominant/10 hover:shadow-brand-dominant/25 shrink-0"
          >
            Run Wellness Consultation <ArrowRight className="w-4.5 h-4.5 text-neutral-950" />
          </motion.button>
        </div>
      </form>
    </div>
  );
}
