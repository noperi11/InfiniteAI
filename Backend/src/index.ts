import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import aiRouter from "./routes/ai";

dotenv.config();

const app = express();

app.use(express.json({ limit: "2mb" }));
app.use(
  cors({
    origin:
      "https://cheerful-sundae-baa713.netlify.app", // dev frontend
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type","Authorization"],
    credentials: true
  })
);
app.options("*",cors());
app.use("", aiRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));