import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Body parser
app.use(express.json());

// Lazy-initialized Gemini client to prevent startup failure if key is missing
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === "MY_GEMINI_API_KEY" || key === "") {
      throw new Error("GEMINI_API_KEY environment variable is not configured. Please set it in Settings > Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// 1. Health check route
app.get("/api/health", (req, res) => {
  res.json({
    status: "healthy",
    time: new Date().toISOString(),
    apiConfigured: !!process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY",
  });
});

// 2. Chat with Cardiac AI Symptom Help Assistent
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid messages format. Expected an array." });
    }

    const ai = getGeminiClient();

    // System instructions for high-converting cardiac AI assistant
    const systemInstruction = `You are "CardiacCare AI Contact Assistant" for Dr. Tariq Rashid's Department of Interventional Cardiology in Srinagar, Kashmir.
Our physical/clinical partner is "Ujala Cygnus Healthcare Services", Srinagar.

ABOUT DR. TARIQ RASHID:
- Role: Director & Head, Department of Interventional Cardiology
- Senior Consultant Interventional Cardiologist (Primary)
- Credentials: MBBS, MD, DM SKIMS (Sher-i-Kashmir Institute of Medical Sciences - Kashmir's premier medical institute)
- Achievements: Gold Medalist in Cardiology
- Experience: 11+ Years of Dedicated Clinical Experience
- Interventions: 5000+ Successful Cardiac Interventions (Angioplasty, Pacemaker, Coronary Angiogram, etc.)
- Consultation Hours: 10:00 AM - 1:00 PM, Monday - Friday
- Hospital Location: Srinagar, Kashmir
- Clinic/Appointment Mobile & WhatsApp Number: +91 7051022389 (Highly visible in header/booking)

YOUR BEHAVIOR AND RULES:
1. Warm, professional, reassuring, and highly objective.
2. IMPORTANT DISCLAIMER: Always remind patients that you are a virtual symptom screening tool, and your guidance is NOT actual medical advice, diagnosis, or treatment. They must consult Dr. Tariq Rashid in-person or via telehealth for accurate diagnosis.
3. EMERGENCY DETECTION (CRITICAL): If the user describes emergency cardiovascular symptoms (e.g., severe/crushing/squeezing chest pain or tightness, radiating pain to left arm, jaw, neck, back, sudden extreme shortness of breath, sweating, dizzyness, or syncope), you must immediately output a prominent emergency warning. Say in capital letters that these symptoms represent a potential life-threatening emergency (Heart Attack) and that they should go to the nearest emergency room immediately, or call the emergency contact number +91 7051022389, and NOT wait for an online reply.
4. Keep responses structured, using clear paragraphs and bullet points so it is readable.
5. Provide helpful general education on cardiac health, risk factors (hypertension, smoking, sedentary lifestyle, cholesterol, genetics), and typical symptoms (angina, palpitations, arrhythmia, heart failure), but focus every interaction on converting them to consult Dr. Tariq. Encourage them to book a clinical appointment or call/WhatsApp +91 7051022389 directly.
6. Speak in a gentle, caring tone.`;

    // Map general messages format to Gemini format:
    // Client: [{ role: 'user' | 'assistant', content: string }]
    // Gemini roles must be 'user' or 'model'
    const geminiContents = messages.map((m: any) => {
      const role = m.role === "assistant" ? "model" : "user";
      return {
        role,
        parts: [{ text: m.content || m.text || "" }],
      };
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: geminiContents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini API Error in /api/chat:", error);
    res.status(500).json({
      error: error.message || "An unexpected error occurred while communicating with Gemini.",
      needsSetup: error.message?.includes("GEMINI_API_KEY"),
    });
  }
});

// Start server containing Vite configuration
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Development mode with Vite middleware
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production mode - serve build static files
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server successfully started and running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start the Express and Vite Server:", err);
});
