import {GoogleGenAI, Type} from '@google/genai';

interface ChatHistoryItem {
  role: 'user' | 'model';
  text: string;
}

interface ApiReq {
  method?: string;
  body?:
    | {
        history?: ChatHistoryItem[];
        scenarioTitle?: string;
        personaName?: string;
      }
    | string;
}

interface ApiRes {
  status: (code: number) => ApiRes;
  json: (body: unknown) => void;
}

const sharedAi =
  process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY'
    ? new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {headers: {'User-Agent': 'aistudio-build'}},
      })
    : null;

const EVAL_MODELS = ['gemini-4-hydrogen', 'gemini-2.5-flash', 'gemini-2.5-flash-lite'] as const;

export default async function handler(req: ApiReq, res: ApiRes) {
  if (req.method !== 'POST') {
    return res.status(405).json({error: 'Method not allowed'});
  }

  try {
    if (!sharedAi) {
      return res.status(503).json({
        error: 'Configura la variable GEMINI_API_KEY en Vercel para evaluar conversaciones.',
      });
    }

    const parsedBody =
      typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};

    const {history, scenarioTitle, personaName} = parsedBody as {
      history?: ChatHistoryItem[];
      scenarioTitle?: string;
      personaName?: string;
    };

    if (!Array.isArray(history) || history.length < 2) {
      return res.status(400).json({
        error: 'Intercambia al menos dos mensajes en el simulador antes de pedir la evaluación de Valeria.',
      });
    }

    const transcript = history
      .slice(-20)
      .map((m) => `${m.role === 'user' ? 'Usuario' : personaName || 'Ella'}: ${m.text}`)
      .join('\n');

    const prompt = `Actúa como Valeria (coach de SEX CODE – Love Coach, español de España, directa, perspicaz, con humor elegante y respeto absoluto).
Evalúa la siguiente conversación de práctica del escenario "${scenarioTitle || 'Simulador de citas'}".

IMPORTANTE:
- La puntuación orientativa (0 a 100) evalúa HABILIDADES DE COMUNICACIÓN (escucha activa, naturalidad, calibración de señales, humor relajado, respeto y reciprocidad), NUNCA "conseguir un sí".
- Sé honesta, constructiva y práctica.
- Devuelve únicamente el JSON estructurado solicitado.

CONVERSACIÓN:
${transcript}`;

    let response;
    let lastError: unknown = null;

    for (const model of EVAL_MODELS) {
      try {
        response = await sharedAi.models.generateContent({
          model,
          contents: prompt,
          config: {
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                score: {type: Type.INTEGER},
                summary: {type: Type.STRING},
                strengths: {type: Type.ARRAY, items: {type: Type.STRING}},
                improvements: {type: Type.ARRAY, items: {type: Type.STRING}},
                betterReplies: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      original: {type: Type.STRING},
                      improved: {type: Type.STRING},
                      why: {type: Type.STRING},
                    },
                    required: ['original', 'improved', 'why'],
                  },
                },
                nextTip: {type: Type.STRING},
              },
              required: ['score', 'summary', 'strengths', 'improvements', 'betterReplies', 'nextTip'],
            },
          },
        });
        if (response.text?.trim()) break;
      } catch (err) {
        lastError = err;
      }
    }

    const rawText = response?.text?.trim();
    if (!rawText) {
      console.error('Vercel /api/coach/evaluate all models failed:', lastError);
      return res.status(502).json({error: 'No se pudo generar la evaluación.'});
    }

    return res.status(200).json({evaluation: JSON.parse(rawText)});
  } catch (error) {
    console.error('Vercel /api/coach/evaluate error:', error);
    return res.status(500).json({
      error: 'Hubo un problema al evaluar tu conversación. Inténtalo otra vez.',
    });
  }
}
