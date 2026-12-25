import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();
app.use(express.json({ limit: '100mb' })); // Support large 300-page PDF uploads

const apiKey = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({
  apiKey: apiKey || 'dummy-key',
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

// API Routes
app.post('/api/ai-tutor', async (req, res) => {
  try {
    const { subject, question, chapterTitle, pdfBase64 } = req.body;
    if (!question) {
      return res.status(400).json({ error: 'Question is required' });
    }

    const systemInstruction = `You are an expert CBSE Class 11 Support Material Tutor and Academic Guide in India. 
You specialize in helping students master Class 11 official support materials for History, Political Science, Physical Education, Hindi, and Sanskrit. Answer accurately based on the official textbook and support material provided.`;

    let inputContent: any[] = [];
    if (pdfBase64) {
      // Clean base64 header if present
      const base64Data = pdfBase64.includes(',') ? pdfBase64.split(',')[1] : pdfBase64;
      inputContent.push({
        type: 'document',
        mime_type: 'application/pdf',
        data: base64Data
      });
    }

    inputContent.push({
      type: 'text',
      text: `Subject: ${subject || 'General'}
Chapter: ${chapterTitle || 'General'}
Student Question / Doubt: ${question}`
    });

    if (!apiKey) {
      return res.json({
        answer: `(Demo Mode - Add your GEMINI_API_KEY in Settings > Secrets to activate real AI tutoring with PDF document grounding)\n\nHere is a helpful response to your question on ${subject || 'Class 11'} (${chapterTitle || 'General'}): Based on the official CBSE Class 11 Support Material, make sure to revise core concepts and practice previous years' questions.`
      });
    }

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: inputContent,
      system_instruction: systemInstruction,
      generation_config: { thinking_level: 'low' },
      store: false,
    });

    res.json({ answer: interaction.output_text || 'No response generated.' });
  } catch (error: any) {
    console.error('Error in /api/ai-tutor:', error);
    res.status(500).json({ error: error.message || 'Failed to get AI response' });
  }
});

app.post('/api/generate-quiz', async (req, res) => {
  try {
    const { subject, chapterTitle, count = 5 } = req.body;

    const systemInstruction = `You are a CBSE Class 11 question paper setter. Generate ${count} multiple choice questions (MCQs) with 4 options each, the correct option index (0-3), and a brief explanation based on the official Class 11 support material for ${subject}, chapter "${chapterTitle}". Return valid JSON array.`;

    if (!apiKey) {
      return res.json({
        quiz: [
          {
            question: `Sample Question 1 for ${chapterTitle} (${subject})?`,
            options: ['Option A (Correct)', 'Option B', 'Option C', 'Option D'],
            correct: 0,
            explanation: 'This is the official support material explanation for Option A.'
          },
          {
            question: `Sample Question 2 for ${chapterTitle} (${subject})?`,
            options: ['Option A', 'Option B (Correct)', 'Option C', 'Option D'],
            correct: 1,
            explanation: 'This is the official support material explanation for Option B.'
          }
        ]
      });
    }

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: `Generate ${count} MCQs for ${subject}, chapter "${chapterTitle}".`,
      system_instruction: systemInstruction,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              question: { type: 'string' },
              options: { type: 'array', items: { type: 'string' } },
              correct: { type: 'integer' },
              explanation: { type: 'string' }
            },
            required: ['question', 'options', 'correct', 'explanation']
          }
        }
      },
      store: false,
    });

    const jsonStr = interaction.output_text?.trim() || '[]';
    const quiz = JSON.parse(jsonStr);
    res.json({ quiz });
  } catch (error: any) {
    console.error('Error in /api/generate-quiz:', error);
    res.status(500).json({ error: error.message || 'Failed to generate quiz' });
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
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  const PORT = Number(process.env.PORT || 3000);
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
