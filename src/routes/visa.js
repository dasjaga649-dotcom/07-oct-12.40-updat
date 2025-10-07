const express = require("express");
const router = express.Router();
const { handleVisaQuery } = require("../services/aiService");

router.post("/", async (req, res) => {
  try {
    const { userMessage } = req.body;

    if (!userMessage) {
      return res.status(400).json({ error: "userMessage is required" });
    }

    const aiResponse = await handleVisaQuery(userMessage);
    res.json({ reply: aiResponse });
  } catch (err) {
    console.error("Visa API Error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

module.exports = router;
