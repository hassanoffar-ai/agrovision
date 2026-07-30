import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Parse JSON bodies with a larger limit for base64 image uploads
app.use(express.json({ limit: "50mb" }));

// Lazy initializer for GoogleGenAI SDK to avoid crashing if GEMINI_API_KEY is missing
let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY mühit dəyişəni təyin edilməyib!");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// API Routes
// 1. Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", hasApiKey: !!process.env.GEMINI_API_KEY });
});

// 2. Chat endpoint
app.post("/api/gemini/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      res.status(400).json({ error: "Mesaj boş ola bilməz" });
      return;
    }

    const ai = getAiClient();
    
    // System instruction to guide the model's behavior as an expert agronomist
    const systemInstruction = 
      "Sən kənd təsərrüfatı, aqronomiya və bitki xəstəlikləri üzrə ağıllı virtual köməkçisən (AI Köməkçi). " +
      "İstifadəçilərə kənd təsərrüfatı, suvarmalar, gübrələr, torpaq və bitki müalicəsi barədə dəqiq, elmi, lakin asan " +
      "anlaşılan məsləhətlər verirsən. Sual hansı dildə verilibsə (Azərbaycan dili və ya Türk dili), cavabı da o dildə ver. " +
      "Tövsiyələrin çox praktiki və fermerlərin tətbiq edə biləcəyi şəkildə olsun.";

    // Call generateContent
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [
        { role: "user", parts: [{ text: `Sistem Təlimatı: ${systemInstruction}` }] },
        ...(history || []).map((msg: any) => ({
          role: msg.sender === "user" ? "user" : "model",
          parts: [{ text: msg.text }]
        })),
        { role: "user", parts: [{ text: message }] }
      ]
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini Chat Error:", error);
    res.status(500).json({ 
      error: error.message || "Gemini cavabı alarkən xəta baş verdi.",
      isMock: !process.env.GEMINI_API_KEY
    });
  }
});

// 3. Plant analysis endpoint
app.post("/api/gemini/analyze", async (req, res) => {
  try {
    const { imageBase64, mimeType } = req.body;
    if (!imageBase64) {
      res.status(400).json({ error: "Şəkil məlumatı tapılmadı" });
      return;
    }

    const ai = getAiClient();

    // Prompts Gemini with structured JSON output request
    const prompt = 
      "Analiz et və bu şəkildəki bitkini, həmçinin hər hansı bir xəstəliyin olub-olmadığını müəyyənləşdir. " +
      "Cavabı mütləq aşağıdakı JSON strukturunda və Azərbaycan dilində qaytar. Heç bir əlavə mətn və ya markdown yazma, yalnız JSON qaytar.\n" +
      "Tələb olunan JSON strukturu:\n" +
      "{\n" +
      '  "plantName": "Bitkinin adı (məs. Pomidor, Şirin Bibər, Kartof, Albalı, Üzüm və s.)",\n' +
      '  "diseaseName": "Xəstəliyin adı (məsələn: Sağlam, Mildiyo, Yarpaq ləkəsi, Kul külü və s. Əgər sağlamdırsa mütləq şəkildə \'Sağlam\' yaz)",\n' +
      '  "confidence": 94, (ehtimal faizi rəqəmlə, məs. 94),\n' +
      '  "cause": "Xəstəliyin yaranma səbəbi (rütubət, göbələk və s. Əgər sağlamdırsa, bitkinin inkişaf səbəbini yaz)",\n' +
      '  "riskLevel": "Düşük" və ya "Orta" və ya "Yüksək" və ya "Kritik",\n' +
      '  "treatment": "Xəstəliyin müalicə üsulları (bioloji və kimyəvi üsullar)",\n' +
      '  "fertilizerAdvice": "Bitki üçün tövsiyə edilən gübrələr",\n' +
      '  "irrigationAdvice": "Suvarma tövsiyələri"\n' +
      "}";

    const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, "");

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [
        {
          parts: [
            { text: prompt },
            {
              inlineData: {
                data: cleanBase64,
                mimeType: mimeType || "image/jpeg"
              }
            }
          ]
        }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            plantName: { type: Type.STRING },
            diseaseName: { type: Type.STRING },
            confidence: { type: Type.INTEGER },
            cause: { type: Type.STRING },
            riskLevel: { 
              type: Type.STRING,
              enum: ["Düşük", "Orta", "Yüksək", "Kritik"]
            },
            treatment: { type: Type.STRING },
            fertilizerAdvice: { type: Type.STRING },
            irrigationAdvice: { type: Type.STRING }
          },
          required: [
            "plantName", 
            "diseaseName", 
            "confidence", 
            "cause", 
            "riskLevel", 
            "treatment", 
            "fertilizerAdvice", 
            "irrigationAdvice"
          ]
        }
      }
    });

    const resultText = response.text || "{}";
    const resultJson = JSON.parse(resultText.trim());
    res.json(resultJson);
  } catch (error: any) {
    console.error("Gemini Analysis Error:", error);
    res.status(500).json({
      error: error.message || "Bitki analizi edilərkən xəta baş verdi.",
      isMock: !process.env.GEMINI_API_KEY
    });
  }
});

// Serve frontend assets
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // In development mode, integrate Vite as a middleware
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // In production mode, serve built files
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
