import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client lazily or gracefully
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// API Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API: Generate AI Practice Questions for Elementary English (Present Continuous Tense / Grade 4)
app.post('/api/gemini/generate-practice', async (req, res) => {
  try {
    const ai = getGeminiClient();
    if (!ai) {
      return res.status(500).json({
        error: 'GEMINI_API_KEY is not configured on the server.',
      });
    }

    const topic = req.body.topic || 'Present Continuous Tense (is/am/are + verb-ing)';

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: `Generate 3 fun elementary school (Grade 4) English practice questions for Indonesian students learning "${topic}". 
The questions should focus on subject-verb agreement (am/is/are) and Present Continuous action verbs (-ing).
Return ONLY a valid JSON array matching the specified schema.`,
      config: {
        systemInstruction: `You are a friendly Grade 4 English teacher designing fun quiz questions for Indonesian elementary students.
Keep language simple, engaging, and age-appropriate. Provide hints referencing clear rules in Indonesian where relevant.`,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              question: { type: Type.STRING, description: 'Question text in English' },
              questionIndonesian: { type: Type.STRING, description: 'Indonesian translation/hint of the question' },
              type: { type: Type.STRING, description: 'One of: multiple_choice, fill_blank' },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '4 options for multiple choice (empty if fill_blank)',
              },
              correctAnswer: { type: Type.STRING, description: 'The exact correct answer' },
              explanation: { type: Type.STRING, description: 'Child-friendly explanation in Indonesian' },
              hint: { type: Type.STRING, description: 'Helpful hint for students' },
            },
            required: ['id', 'question', 'questionIndonesian', 'type', 'correctAnswer', 'explanation'],
          },
        },
      },
    });

    const jsonText = response.text ? response.text.trim() : '[]';
    const questions = JSON.parse(jsonText);

    return res.json({ success: true, questions });
  } catch (err: any) {
    console.error('Error generating AI practice:', err);
    return res.status(500).json({
      error: 'Failed to generate practice questions',
      details: err.message,
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Basic English 4 App running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
