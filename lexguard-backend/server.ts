import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' })); // Allows for large contract texts

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY as string);

app.post('/api/analyze', async (req, res) => {
  const { contractText } = req.body;

  if (!contractText) {
    return res.status(400).json({ error: 'Please provide contract text.' });
  }

  try {
    // We use the flash model for fast, cost-effective text tasks
    const model = genAI.getGenerativeModel({ model: "gemma-3-27b-it" });

    // Our specialized legal prompt
    const prompt = `
      You are an expert legal assistant. Analyze the following contract text.
      Identify any predatory clauses, red flags, or unusual terms.
      Return the output STRICTLY as a JSON object with this format:
      {
        "languageDetected": "English/Hindi/Telugu",
        "redFlags": [
          {
            "clause": "Original text of the clause",
            "category": "e.g., Liability, Payment, Termination",
            "severity": "High/Medium/Low",
            "explanation": "Simple, everyday explanation of why this is bad.",
            "englishTranslation": "Translation of the clause if not in English"
          }
        ]
      }
      
      Contract Text:
      ${contractText}
    `;

    const result = await model.generateContent(prompt);
    let aiResponse = result.response.text();
    
    // Clean up the response in case Gemini wraps it in markdown code blocks
    aiResponse = aiResponse.replace(/```json/g, '').replace(/```/g, '');

    res.json(JSON.parse(aiResponse));

  } catch (error) {
    console.error("AI Analysis Failed:", error);
    res.status(500).json({ error: 'Failed to analyze the contract.' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`LexGuard Backend running on port ${PORT}`));