/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Lazy initialize Gemini client safely to prevent crashes if key is omitted
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// REST api route for Health Advisor Consultations
app.get("/api/logo-proxy", async (req, res) => {
  try {
    const url = "https://smh-wellness.com/wp-content/uploads/2025/12/SMH-Icon.png";
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch logo: ${response.statusText}`);
    }
    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const contentType = response.headers.get("content-type") || "image/png";
    
    res.setHeader("Content-Type", contentType);
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.send(buffer);
  } catch (error: any) {
    console.error("Logo proxy error:", error);
    res.status(500).json({ error: "Failed to load logo source" });
  }
});

app.post("/api/consult", async (req, res) => {
  const { age, gender, goals, notes, symptoms, medications } = req.body;

  const client = getGeminiClient();

  if (!client) {
    return res.json({
      fallback: true,
      message: "No active API key set in Secrets panel. Activating ultra-private offline advisor system."
    });
  }

  try {
    const goalsList = Array.isArray(goals) ? goals.join(", ") : goals || "General wellness";
    const symptomsList = Array.isArray(symptoms) ? symptoms.join(", ") : symptoms || "None logged";

    const systemPrompt = `You are SMH Health Adviser, an advanced, highly specialized, empathetic clinical wellness consultant.
You act like a caring clinical doctor, providing detailed educational analysis, lifestyle adjustments, and targeted product advice based ONLY on the SMH Wellness product line.
Strictly observe these guidelines:
1. You must NEVER provide direct medical diagnoses, prescriptions, or replace a doctor's advice.
2. ALWAYS provide deep, chemical, biological, and lifestyle-focused context behind the symptoms and goals.
3. Align user symptoms and goals with the SMH products. Pick at least 2 to 3 products that form a synergistic "stack" or combination and explain exactly why.
4. Format your final output strictly as a clean, parseable JSON object matching the requested schema. No conversational preamble before or after the JSON.
5. In your recommendations, list ONLY valid IDs from this list:
   [immuking, kape-natin, ketoklenz, mgvitmin, green-power, intimaxx, nitric-boost, carbo-x, saikou-white, midas-drops, vit-plus, power-mg-plus, mira-kol-powder, mg-iyashi-spray, mg-iyashi-oil, mg-ginger-oil, ginger-rub, mg-rub, oxyrub, mag-ion-soap, kojic-charcoal-soap]
`;

    const userPrompt = `Please evaluate this patient profile and return recommendations:
- Age: ${age}
- Gender: ${gender}
- Key Health Goals: ${goalsList}
- Logged Symptoms: ${symptomsList}
- Current Medications: ${medications || "None"}
- Specific Notes / Life Context: ${notes || "None provided"}

Response MUST be a single JSON object with this exact typescript schema:
{
  "clinicalSummary": string; // A detailed, authoritative, yet warm paragraph summarizing their symptoms, physical organs or systems affected (e.g. endocrine, cardiovascular, dermal barrier), and biochemical context.
  "educationalInsights": string; // Extensive scientific description of why these cellular, transdermal, or mineral deficits occur and how specific supplement compounds (like IMMUSE, transdermal magnesium, glutathione) help.
  "actionableLifestyleHabits": string[]; // Exactly 3 highly specific lifestyle advice items tailored to them (e.g. customized physical activities, hydration cycles, sleep protocols, specific breathing methods).
  "recommendedProductIds": string[]; // Array of matching product IDs from the authorized list (select 2 to 4).
  "customDisclaimer": string; // A personalized, clinical-sounding warning specifically addressing their goals, medications inputs, reminding them to advise their physician before starting supplements.
}
`;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        temperature: 0.2,
      }
    });

    const textOutput = response.text;
    if (!textOutput) {
      throw new Error("Empty response from AI model.");
    }

    const parsedData = JSON.parse(textOutput.trim());
    return res.json({ fallback: false, data: parsedData });

  } catch (error: any) {
    console.error("Gemini Consultation Error:", error);
    return res.json({
      fallback: true,
      error: error.message || "Failed to contact advisor engine. Activating offline rule matcher."
    });
  }
});

// Bootstrapping function to handle top-level async starts cleanly under CommonJS exports
async function startServer() {
  // Serve frontend assets
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Universal working root locator
    const distPath = path.join(path.resolve(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(typeof PORT === 'string' ? parseInt(PORT) : PORT, "0.0.0.0", () => {
    console.log(`SMH Wellness Adviser Server running on port ${PORT}`);
  });
}

// Fire the bootstrapper
startServer();
