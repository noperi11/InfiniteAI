import express from "express";
import cors from "cors";
import aiRouter from "../src/routes/ai";

const app = express();

app.use(express.json({ limit: "2mb" }));

app.use(
  cors({
    origin: [
      "https://harmonious-klepon-298c18.netlify.app",
      "http://localhost:5173"
    ],
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true
  })
);

// Preflight
app.options("*", (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", req.headers.origin || "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  return res.status(200).end();
});

app.use("/", aiRouter);

// 🚀 WAJIB: Ekspor sebagai handler serverless, bukan listen()
export default app;


