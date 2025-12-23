import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json({ limit: "25mb" }));

const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbyGgtGBQATVHqz48CSTQlpHZxikW_tZkJ-3DYwEN-imhkpuINX2NrYL8d97lCaaTHTJ/exec";

app.post("/submit-mosque", async (req, res) => {
  try {
    const response = await fetch(SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body)
    });

    const text = await response.text();

    // 🔥 ALWAYS send JSON back to React
    res.setHeader("Content-Type", "application/json");
    res.send(JSON.stringify({
      success: true,
      message: "Submitted successfully",
      raw: text
    }));

  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
});

app.listen(3001, () => {
  console.log("✅ Proxy running on http://localhost:3001");
});
