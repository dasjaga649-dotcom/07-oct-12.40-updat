// ✅ Must be the first line
require("dotenv").config({ path: __dirname + "/.env" });

const express = require("express");
const visaRoutes = require("./src/routes/visa");

const app = express();

console.log("✅ Visa routes loaded successfully!");
app.use(express.json());

// Middleware to log incoming requests
app.use((req, res, next) => {
    console.log("➡️ Incoming Request:", req.method, req.url);
    next();
});

// Root route for health check
app.get("/", (req, res) => {
    res.json({ message: "Visa AI Chatbot backend is running!" });
});

// Visa route
app.use("/api/visa", visaRoutes);

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
    console.log(`✅ Server running on port ${PORT}`);
    console.log("📁 Loaded from:", __dirname);
    console.log("🔑 GEMINI_API_KEY:", process.env.GEMINI_API_KEY ? "Loaded ✅" : "Missing ❌");
});
