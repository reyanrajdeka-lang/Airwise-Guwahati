import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import { getOpenAqPayload } from './src/data/guwahatiData.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

function createGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured in the server environment.');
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

function getFriendlyGeminiError(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  if (raw.includes('GEMINI_API_KEY is not configured')) {
    return {
      status: 500,
      message: 'AI assistant key is missing in Settings > Secrets.',
    };
  }
  if (raw.includes('PERMISSION_DENIED') || raw.includes('API_KEY_INVALID') || raw.includes('403') || raw.includes('400')) {
    return {
      status: 400,
      message: 'Please check your GEMINI_API_KEY in Settings > Secrets.',
    };
  }
  if (raw.includes('RESOURCE_EXHAUSTED') || raw.includes('429')) {
    return {
      status: 429,
      message: 'AI rate limit reached right now. Please try again in a few seconds.',
    };
  }
  return {
    status: 502,
    message: 'AirWise AI is temporarily unreachable. Please retry shortly.',
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // OpenAQ v3 structured Guwahati air quality endpoint
  app.get('/api/openaq/guwahati', (_req, res) => {
    const payload = getOpenAqPayload();
    res.json(payload);
  });

  // Personalized Gemini AI tips for the "What Should I Do Now?" card
  app.post('/api/ai/advice', async (req, res) => {
    try {
      const { profile, stationName, aqi, pm25, pm10, dominantSource } = req.body as {
        profile?: string;
        stationName?: string;
        aqi?: number;
        pm25?: number;
        pm10?: number;
        dominantSource?: string;
      };

      const ai = createGeminiClient();
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Generate 3 hyper-specific, practical air quality action tips for someone in Guwahati right now.
User health profile: ${profile || 'normal'}
Locality: ${stationName || 'Guwahati Central'}
Current AQI: ${aqi ?? 187} (Poor/Very Poor)
PM2.5: ${pm25 ?? 124} µg/m³, PM10: ${pm10 ?? 178} µg/m³
Main source: ${dominantSource || 'PM2.5 from Traffic & Dust'}
Weather: 21°C Evening Mist, 74% humidity, calm 4 km/h SE breeze.
Keep each tip crisp, grounded in Guwahati geography (GS Road, Pan Bazaar, Brahmaputra breeze, Jalukbari, Beltola), and immediately actionable tonight/tomorrow.`,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          systemInstruction:
            'You are AirWise Guwahati, an urban environmental health specialist. Return exactly 3 concise JSON tips with title (max 9 words), detail (max 24 words), and urgency (Priority, Timing, or Protection).',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                detail: { type: Type.STRING },
                urgency: { type: Type.STRING },
              },
              required: ['title', 'detail', 'urgency'],
            },
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '[]').trim());
      res.json({ tips: parsed });
    } catch (error) {
      const mapped = getFriendlyGeminiError(error);
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  // Floating "Ask AirWise" conversational assistant (Assamese/English/Hindi mix)
  app.post('/api/ai/chat', async (req, res) => {
    try {
      const { message, history, context } = req.body as {
        message?: string;
        history?: Array<{ role: 'user' | 'assistant'; content: string }>;
        context?: {
          profile?: string;
          selectedStation?: string;
          aqi?: number;
          pm25?: number;
        };
      };

      if (!message || !message.trim()) {
        res.status(400).json({ error: 'Please enter a question for AirWise.' });
        return;
      }

      const ai = createGeminiClient();
      const liveSnapshot = getOpenAqPayload();
      const hotspotSummary = liveSnapshot.hotspots
        .map((h) => `${h.name}: AQI ${h.aqi} (${h.status}, PM2.5 ${h.pm25})`)
        .join('; ');

      const conversationHistory = (history ?? [])
        .slice(-6)
        .map((m) => `${m.role === 'user' ? 'User' : 'AirWise'}: ${m.content}`)
        .join('\n');

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `${conversationHistory ? `Recent conversation:\n${conversationHistory}\n\n` : ''}User question: ${message.trim()}`,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          systemInstruction: `You are "Ask AirWise", a warm, friendly local urban air quality buddy for Guwahati, Assam.
Language & Tone:
- Answer in a natural, easy-to-read Assamese / English / Hindi mix (use warm phrases like "Nomoskar!", "Aaji", "olop beshi dust ase", "mask pindhi lobo", "bhai/baidew" gently alongside clear English/Hinglish so everyone in Guwahati feels at home). Match the user's language lean while keeping it super friendly and practical.
- Keep responses concise (3 to 5 sentences max or 3 tight bullet points), never preachy, no markdown code blocks.
Live Guwahati Data right now:
- City Composite AQI: ${liveSnapshot.composite.aqi} (${liveSnapshot.composite.status}), PM2.5: ${liveSnapshot.composite.pm25} µg/m³, Main cause: ${liveSnapshot.composite.mainPollutantText}
- Weather: ${liveSnapshot.composite.weather.tempC}°C, ${liveSnapshot.composite.weather.condition}, Humidity ${liveSnapshot.composite.weather.humidity}%, Wind ${liveSnapshot.composite.weather.windSpeedKmh} km/h ${liveSnapshot.composite.weather.windDir}
- 6 Hotspots: ${hotspotSummary}
- Best clean midday window tomorrow: 12:00 PM – 2:30 PM (AQI drops to ~108–114 with Brahmaputra breeze).
- User's active health profile: ${context?.profile || 'Normal'}, currently viewing: ${context?.selectedStation || 'Guwahati City'} (AQI ${context?.aqi ?? 187}).`,
        },
      });

      res.json({
        reply: response.text?.trim() || 'Nomoskar! Aaji Guwahati-t olop dhuli beshi ase, mask pindhi bahir olabo.',
      });
    } catch (error) {
      const mapped = getFriendlyGeminiError(error);
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AirWise Guwahati server listening on http://localhost:${PORT}`);
  });
}

startServer();
