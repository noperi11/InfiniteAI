import express, { Request, Response } from "express";
import dotenv from "dotenv";
import axios from "axios";
import { randomUUID } from "crypto";
import cors from "cors";

dotenv.config();

const router = express.Router();

// --- CORS ---
router.use(
  cors({
    origin: [
      "https://cheerful-sundae-baa713.netlify.app",
      "http://localhost:5173",
    ],
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
  })
);

// --- URL internal N8N ---
const INTERNAL_WEBHOOK_URL =
  "https://n8n-senopati39.deployaja.id/webhook/286614a9-a01b-4ef4-9cbe-5055c1efb290/chat";

// --- POST /api/ai/chat ---
router.post("/chat", async (req: Request, res: Response) => {
  try {
    const { message } = req.body;
    let { sessionId } = req.body;

    // validation
    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "Message is required" });
    }

    // generate new session ID if missing
    if (!sessionId) {
      sessionId = randomUUID();
    }

    // payload ke n8n
    const payload = {
      sessionId,
      action: "sendMessage",
      chatInput: message,
    };

    // 🔥 Kirim ke internal AI (n8n)
    try {
      const internalRes = await axios.post(INTERNAL_WEBHOOK_URL, payload);
const data = internalRes.data as any;

      // mendukung berbagai format output dari n8n

const output =
  data.output ||
  data.reply ||
  data.message ||
  "No response";

      return res.json({ sessionId, output });
    } catch (err) {
      console.error("Internal AI error:", err);
      return res.status(500).json({ error: "Internal AI failed" });
    }
  } catch (err: any) {
    console.error("Chat API Error:", err.message || err);
    return res.status(500).json({
      error: "Failed to process AI request",
    });
  }
});

export default router;
