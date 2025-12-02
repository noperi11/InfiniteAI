import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import aiRouter from "./routes/ai";

dotenv.config();

const app = express();

app.use(express.json({ limit: "2mb" }));

// CORS harus paling atas
app.use(
  cors({
    origin: [
      "https://harmonious-klepon-298c18.netlify.app",
      "http://localhost:5173",
    ],
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true
  })
);

// Preflight handler
app.options("*", (req, res) => {
  res.header("Access-Control-Allow-Origin", req.headers.origin || "*");
  res.header("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type,Authorization");
  res.sendStatus(200);
});

// Routes
app.use("", aiRouter);
