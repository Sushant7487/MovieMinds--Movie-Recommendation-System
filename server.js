import express from "express";
import axios from "axios";
import cors from "cors";
import { GEMINI_KEY } from "./src/utils/constants.js"; // Ensure this path is correct
import dotenv from "dotenv";
dotenv.config(); 

const app = express();
const PORT = 5000; // Ensure this matches your frontend
const GEMINI_API_KEY = process.env.REACT_APP_GEMINI_KEY; // Replace with actual key
console.log(process.env.REACT_APP_GEMINI_KEY);


// Middleware
app.use(cors());
app.use(express.json());

// API Endpoint for Gemini Movie Recommendations
app.post("/api/gemini", async (req, res) => {
  console.log("🔥 Received request body:", req.body); // Debugging request body

  const { query } = req.body;
  if (!query) {
    console.log("❌ Missing query in request");
    return res.status(400).json({ error: "Query is required" });
  }

  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`;

  const requestData = {
    contents: [{
      parts: [{
        text: `Suggest 5 movies for: "${query}". Only return movie names in comma-separated format.`
      }]
    }]
  };

  try {
    console.log("🔄 Sending request to Gemini API...");

    const response = await axios.post(apiUrl, requestData, {
      headers: { "Content-Type": "application/json" },
    });

    console.log("✅ Response from Gemini:", response.data); // Log full response

    if (!response.data || !response.data.candidates) {
      throw new Error("Invalid response from Gemini API");
    }

    const moviesText = response.data.candidates[0]?.content?.parts[0]?.text || "";
    const moviesArray = moviesText.split(", ").map((movie) => movie.trim());

    res.json({ movies: moviesArray });
  } catch (error) {
    console.error("🔥 Error in /api/gemini:", error.response ? error.response.data : error.message);
    res.status(500).json({ error: "Failed to fetch recommendations", details: error.response ? error.response.data : error.message });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});