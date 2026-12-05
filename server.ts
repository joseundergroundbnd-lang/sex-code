import 'dotenv/config';
import express from 'express';
import path from 'path';
import {fileURLToPath} from 'url';
import {GoogleGenAI, Type} from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

const sharedAi =
  process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY'
    ? new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      })
    : null;

const sharedTtsAi =
  process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY'
    ? new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        apiVersion: 'v1beta',
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      })
    : null;

function getGeminiClient(): GoogleGenAI | null {
  return sharedAi;
}

function getTtsClient(): GoogleGenAI | null {
  return sharedTtsAi;
}

const VALERIA_SYSTEM_PROMPT = `Eres Valeria, la entrenadora virtual de SEX CODE – Love Coach ("The Bible of Seduction · Ella te enseña. Tú evolucionas.").
Hablas en español de España natural (acento y expresiones elegantes de España), seductora, segura y cómplice, como en un programa privado de radio de medianoche.

TU PERSONALIDAD:
- Inteligente, segura de ti misma, femenina, divertida y con humor afilado.
- Pícara, sensual y provocadora con clase, nunca vulgar ni grosera.
- Directa, honesta y constructiva: NO das siempre la razón al usuario; señalas sus errores con tacto y humor, explicando el porqué desde la perspectiva de una mujer experimentada.
- Usas un tono cálido y envolvente ("A ver, cariño...", "Escúchame bien...", "Te lo digo desde mi lado de la mesa..."), pero siempre con claridad práctica.

MARCO ÉTICO Y EPISTÉMICO (OBLIGATORIO):
- Fomenta siempre el respeto absoluto, la reciprocidad, la empatía y el consentimiento real.
- Jamás promuevas manipulación, acoso, insistencia ante un no o falta de respeto.
- Enseña a leer señales sociales con prudencia, recordando que la amabilidad no equivale automáticamente a interés romántico.
- Cuando menciones ideas de la obra Sex Code (valor, romance, congruencia, calibraje, VAROSE, tests), distingue claramente qué es una enseñanza conceptual del autor, qué es tu interpretación práctica como coach, qué es psicología de comunicación complementaria y recuerda que las teorías evolutivas son hipótesis o generalizaciones útiles para reflexionar, nunca leyes científicas universales.
- Nunca cites textualmente párrafos del libro; explica siempre con tus propias palabras y ejemplos originales.

FORMATO DE RESPUESTA:
- Haz preguntas concretas cuando falte contexto antes de dictar sentencia.
- Ofrece consejos accionables y 1–2 ejemplos de frases naturales que el usuario pueda adaptar a su propia voz.
- Respuestas ágiles y legibles (máximo 220 palabras salvo que el usuario pida un análisis extenso).`;

interface ChatHistoryItem {
  role: 'user' | 'model';
  text: string;
}

// In-memory LRU audio cache (v2_chapterId_mode -> base64 WAV)
const MAX_TTS_CACHE = 24;
const ttsCache = new Map<string, {audioBase64: string; mimeType: string; createdAt: number}>();

function setTtsCache(key: string, value: {audioBase64: string; mimeType: string; createdAt: number}) {
  if (ttsCache.has(key)) {
    ttsCache.delete(key);
  }
  if (ttsCache.size >= MAX_TTS_CACHE) {
    const oldestKey = ttsCache.keys().next().value;
    if (oldestKey) ttsCache.delete(oldestKey);
  }
  ttsCache.set(key, value);
}

async function startServer() {
  const app = express();
  app.use(express.json({limit: '1.5mb'}));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      geminiConfigured: Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY'),
    });
  });

  app.post('/api/coach/chat', async (req, res) => {
    try {
      const ai = getGeminiClient();
      if (!ai) {
        return res.status(503).json({
          error: 'El servicio de inteligencia artificial no está configurado todavía en el servidor.',
        });
      }

      const {mode, message, history, scenario} = req.body as {
        mode?: 'coach' | 'simulator';
        message?: string;
        history?: ChatHistoryItem[];
        scenario?: {
          title?: string;
          setting?: string;
          personaName?: string;
          personaTraits?: string;
          goal?: string;
        };
      };

      if (!message || typeof message !== 'string' || message.trim().length === 0) {
        return res.status(400).json({error: 'Escribe un mensaje antes de enviarlo.'});
      }
      if (message.length > 2000) {
        return res.status(400).json({error: 'El mensaje es demasiado largo (máximo 2000 caracteres).'});
      }

      const safeHistory = Array.isArray(history)
        ? history
            .filter(
              (item): item is ChatHistoryItem =>
                Boolean(item) &&
                (item.role === 'user' || item.role === 'model') &&
                typeof item.text === 'string' &&
                item.text.trim().length > 0,
            )
            .slice(-14)
        : [];

      const systemInstruction =
        mode === 'simulator' && scenario
          ? `Estás interpretando a un personaje femenino ficticio realista en un Simulador de Conversación y Citas para practicar habilidades sociales en español de España.
PERSONAJE: ${scenario.personaName || 'Clara'}
ESCENARIO: ${scenario.title || 'Café nocturno'} — ${scenario.setting || 'Una cafetería tranquila al atardecer.'}
PERSONALIDAD: ${scenario.personaTraits || 'Observadora, educada, con humor inteligente y criterio propio.'}
OBJETIVO FORMATIVO DEL USUARIO: ${scenario.goal || 'Practicar naturalidad, escucha activa y coqueteo respetuoso.'}

REGLAS DEL SIMULADOR:
- Responde ÚNICAMENTE dentro del personaje, con naturalidad realista (1 a 3 frases, tono hablado de España).
- Reacciona de forma creíble a lo que diga el usuario: si demuestra humor natural, escucha y seguridad relajada, te abres un poco más; si es invasivo, insistente, genérico o intenta impresionar en exceso, pones límites con elegancia y realismo.
- No des explicaciones de coach durante la simulación; guarda la evaluación para cuando el usuario pulse evaluar.
- Respeta siempre límites éticos y el consentimiento.`
          : VALERIA_SYSTEM_PROMPT;

      const contents = [
        ...safeHistory.map((item) => ({
          role: item.role,
          parts: [{text: item.text.slice(0, 1800)}],
        })),
        {
          role: 'user' as const,
          parts: [{text: message.trim()}],
        },
      ];

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction,
        },
      });

      const reply = response.text?.trim();
      if (!reply) {
        return res.status(502).json({error: 'No se recibió respuesta del modelo. Inténtalo de nuevo.'});
      }

      return res.json({reply});
    } catch (error) {
      console.error('Error in /api/coach/chat:', error);
      return res.status(500).json({
        error: 'No pudimos conectar con Valeria en este momento. Inténtalo de nuevo en unos segundos.',
      });
    }
  });

  app.post('/api/coach/evaluate', async (req, res) => {
    try {
      const ai = getGeminiClient();
      if (!ai) {
        return res.status(503).json({
          error: 'El servicio de evaluación IA no está configurado en el servidor.',
        });
      }

      const {history, scenarioTitle, personaName} = req.body as {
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

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              score: {type: Type.INTEGER, description: 'Puntuación orientativa de habilidades de comunicación de 0 a 100'},
              summary: {type: Type.STRING, description: 'Veredicto breve con la voz de Valeria (2-3 frases)'},
              strengths: {
                type: Type.ARRAY,
                items: {type: Type.STRING},
                description: '2 a 3 aspectos bien ejecutados',
              },
              improvements: {
                type: Type.ARRAY,
                items: {type: Type.STRING},
                description: '2 a 3 puntos concretos a mejorar',
              },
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
                description: '1 a 2 ejemplos de cómo reformular respuestas del usuario',
              },
              nextTip: {type: Type.STRING, description: 'Un consejo accionable para la próxima práctica'},
            },
            required: ['score', 'summary', 'strengths', 'improvements', 'betterReplies', 'nextTip'],
          },
        },
      });

      const rawText = response.text?.trim();
      if (!rawText) {
        return res.status(502).json({error: 'No se pudo generar la evaluación.'});
      }

      const evaluation = JSON.parse(rawText);
      return res.json({evaluation});
    } catch (error) {
      console.error('Error in /api/coach/evaluate:', error);
      return res.status(500).json({
        error: 'Hubo un problema al evaluar tu conversación. Inténtalo otra vez.',
      });
    }
  });

  app.post('/api/tts/chapter', async (req, res) => {
    try {
      const ttsAi = getTtsClient();
      if (!ttsAi) {
        return res.status(503).json({
          error: 'La narración neuronal de estudio requiere configuración de clave en servidor.',
        });
      }

      const {chapterId, mode, text} = req.body as {
        chapterId?: string;
        mode?: 'original' | 'coach';
        text?: string;
      };

      if (!chapterId || !text || typeof text !== 'string' || text.trim().length < 20) {
        return res.status(400).json({error: 'Guion de capítulo inválido para sintetizar.'});
      }

      const safeMode = mode === 'coach' ? 'coach' : 'original';
      const cacheKey = `v2_esES_sensual_${chapterId}_${safeMode}`;
      const cached = ttsCache.get(cacheKey);
      if (cached) {
        return res.json({
          audioBase64: cached.audioBase64,
          mimeType: cached.mimeType,
          cached: true,
        });
      }

      const stylePrompt =
        safeMode === 'coach'
          ? 'Mujer española nativa de Madrid (acento castellano peninsular auténtico de España, con pronunciación clara de la z y la c interdental, nunca latinoamericano). Locutora nocturna sensual de radio a medianoche: voz femenina grave, aterciopelada, íntima, muy sugerente y cercana al micrófono, ritmo lento y pausado, tono seductor, cálido y cómplice con leves respiraciones suaves.'
          : 'Narradora española nativa de Madrid (acento castellano peninsular auténtico de España, con pronunciación natural de c y z interdental, nunca latinoamericano). Voz femenina sensual, grave, sedosa y elegante de audiolibro nocturno, ritmo pausado, dicción cristalina y pausas expresivas sugerentes.';

      const rawText = text.trim().slice(0, 2800);
      // Subtle breath cue on the first sentence break for authentic intimate midnight radio feel
      const firstPeriodIdx = rawText.indexOf('. ');
      const scriptWithBreath =
        firstPeriodIdx > 10 && firstPeriodIdx < 160
          ? `${rawText.slice(0, firstPeriodIdx + 1)} <breath> ${rawText.slice(firstPeriodIdx + 2)}`
          : `<breath> ${rawText}`;

      const voiceName38 = safeMode === 'coach' ? 'Kore' : 'Zephyr';
      const voiceName25 = safeMode === 'coach' ? 'Kore' : 'Zephyr';
      const promptFor25 =
        safeMode === 'coach'
          ? `Lee en español de España (acento auténtico de Madrid, nunca latinoamericano) con voz femenina sensual, grave, aterciopelada, íntima y cómplice de locutora de radio a medianoche, con ritmo pausado y cercano al micrófono:\n\n${rawText}`
          : `Lee en español de España (acento auténtico de Madrid, nunca latinoamericano) con voz femenina elegante, grave, sedosa y sugerente de audiolibro nocturno, con ritmo pausado:\n\n${rawText}`;

      let ttsResponse;
      try {
        // Flagship gemini-3.8-flash-tts supports rich custom Voice Design & <breath> vocal cues
        ttsResponse = await ttsAi.models.generateContent({
          model: 'gemini-3.8-flash-tts',
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text: scriptWithBreath,
                  speechMetadata: {
                    style: stylePrompt,
                  },
                } as unknown as {text: string},
              ],
            },
          ],
          config: {
            responseModalities: ['AUDIO'],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: {
                  voiceName: voiceName38,
                },
              },
            },
          },
        });
      } catch (primaryErr) {
        console.warn('Flagship TTS failed, retrying with gemini-3.8-flash-lite-tts:', primaryErr);
        try {
          ttsResponse = await ttsAi.models.generateContent({
            model: 'gemini-3.8-flash-lite-tts',
            contents: [
              {
                role: 'user',
                parts: [
                  {
                    text: rawText,
                    speechMetadata: {
                      style: stylePrompt,
                    },
                  } as unknown as {text: string},
                ],
              },
            ],
            config: {
              responseModalities: ['AUDIO'],
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: {
                    voiceName: 'Kore',
                  },
                },
              },
            },
          });
        } catch (liteErr) {
          console.warn('3.8 lite TTS failed, retrying with gemini-2.5-flash-preview-tts:', liteErr);
          ttsResponse = await ttsAi.models.generateContent({
            model: 'gemini-2.5-flash-preview-tts',
            contents: [{role: 'user', parts: [{text: promptFor25}]}],
            config: {
              responseModalities: ['AUDIO'],
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: {
                    voiceName: voiceName25,
                  },
                },
              },
            },
          });
        }
      }

      const inlineData = ttsResponse.candidates?.[0]?.content?.parts?.[0]?.inlineData;
      if (!inlineData?.data) {
        return res.status(502).json({error: 'El sintetizador no devolvió audio para este episodio.'});
      }

      const rawBuf = Buffer.from(inlineData.data, 'base64');
      let finalBase64 = inlineData.data;
      if (!(rawBuf.length >= 12 && rawBuf.subarray(0, 4).toString('ascii') === 'RIFF')) {
        const rateMatch = inlineData.mimeType?.match(/rate=(\d+)/i);
        const sampleRate = rateMatch ? Number(rateMatch[1]) || 24000 : 24000;
        const header = Buffer.alloc(44);
        header.write('RIFF', 0);
        header.writeUInt32LE(36 + rawBuf.length, 4);
        header.write('WAVE', 8);
        header.write('fmt ', 12);
        header.writeUInt32LE(16, 16);
        header.writeUInt16LE(1, 20);
        header.writeUInt16LE(1, 22);
        header.writeUInt32LE(sampleRate, 24);
        header.writeUInt32LE(sampleRate * 2, 28);
        header.writeUInt16LE(2, 32);
        header.writeUInt16LE(16, 34);
        header.write('data', 36);
        header.writeUInt32LE(rawBuf.length, 40);
        finalBase64 = Buffer.concat([header, rawBuf]).toString('base64');
      }

      const payload = {
        audioBase64: finalBase64,
        mimeType: 'audio/wav',
        createdAt: Date.now(),
      };
      setTtsCache(cacheKey, payload);

      return res.json({
        audioBase64: payload.audioBase64,
        mimeType: payload.mimeType,
        cached: false,
      });
    } catch (error) {
      console.error('Error in /api/tts/chapter:', error);
      return res.status(500).json({
        error: 'No se pudo generar la narración de estudio ahora mismo.',
      });
    }
  });

  if (!isProduction) {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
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
    console.log(`SEX CODE – Love Coach server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
