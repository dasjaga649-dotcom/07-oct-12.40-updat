const { GoogleGenerativeAI } = require("@google/generative-ai");

// ✅ Check if API key is loaded
if (!process.env.GEMINI_API_KEY) {
    console.error("❌ GEMINI_API_KEY missing from .env file!");
    process.exit(1);
} else {
    console.log("🔑 GEMINI_API_KEY Loaded Successfully ✅");
}

// ✅ Initialize Gemini Model
let model;
try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    console.log("✅ Gemini model loaded successfully!");
} catch (err) {
    console.error("❌ Failed to load Gemini model:", err.message);
}

// ✅ Main AI handler
async function handleVisaQuery(userMessage) {
    try {
        const msg = userMessage.toLowerCase();

        // 🔹 Basic intent detection
        if (msg.includes("apply for visa")) {
            return "Sure! Let's start your visa application. What's your full name?";
        }

        if (msg.includes("offline process")) {
            return "You can apply for this visa offline by visiting the nearest embassy or VFS center with all required documents.";
        }

        // 🔹 Gemini AI processing
        const prompt = `
You are an expert Visa Assistant AI.
Answer visa-related questions in detail (requirements, process, documents, etc.).
If user wants to apply, guide them step-by-step and auto-fill visa form data where applicable.
User: ${userMessage}
`;

        const result = await model.generateContent(prompt);
        const response = result.response.text();

        return response || "Sorry, I couldn’t get a proper response right now.";
    } catch (err) {
        console.error("❌ Gemini API error:", err);
        return "Sorry, I couldn't connect to the Visa AI service. Please verify your API key or try again later.";
    }
}

module.exports = { handleVisaQuery };
