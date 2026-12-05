import {GoogleGenAI} from '@google/genai';

interface ApiReq {
  method?: string;
  body?: {
    chapterId?: string;
    mode?: 'original' | 'coach';
    text?: string;
  };
}

interface ApiRes {
  status: (code: number) => ApiRes;
  json: (body: unknown) => void;
}

const sharedTtsAi =
  process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY'
    ? new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        apiVersion: 'v1beta',
        httpOptions: {headers: {'User-Agent': 'aistudio-build'}},
      })
    : null;

export default async function handler(req: ApiReq, res: ApiRes) {
  if (req.method !== 'POST') {
    return res.status(405).json({error: 'Method not allowed'});
  }

  try {
    if (!sharedTtsAi) {
      return res.status(503).json({
        error: 'Configura la variable GEMINI_API_KEY en Vercel para activar la voz neuronal de Valeria.',
      });
    }

    const {chapterId, mode, text} = req.body || {};

    if (!chapterId || !text || typeof text !== 'string' || text.trim().length < 20) {
      return res.status(400).json({error: 'Guion de capítulo inválido para sintetizar.'});
    }

    const safeMode = mode === 'coach' ? 'coach' : 'original';

    const stylePrompt =
      safeMode === 'coach'
        ? 'Mujer española nativa de Madrid (acento castellano peninsular auténtico de España, con pronunciación clara de la z y la c interdental, nunca latinoamericano). Locutora nocturna sensual de radio a medianoche: voz femenina grave, aterciopelada, íntima, muy sugerente y cercana al micrófono, ritmo lento y pausado, tono seductor, cálido y cómplice con leves respiraciones suaves.'
        : 'Narradora española nativa de Madrid (acento castellano peninsular auténtico de España, con pronunciación natural de c y z interdental, nunca latinoamericano). Voz femenina sensual, grave, sedosa y elegante de audiolibro nocturno, ritmo pausado, dicción cristalina y pausas expresivas sugerentes.';

    const rawText = text.trim().slice(0, 2800);
    const firstPeriodIdx = rawText.indexOf('. ');
    const scriptWithBreath =
      firstPeriodIdx > 10 && firstPeriodIdx < 160
        ? `${rawText.slice(0, firstPeriodIdx + 1)} <breath> ${rawText.slice(firstPeriodIdx + 2)}`
        : `<breath> ${rawText}`;

    const voiceName = safeMode === 'coach' ? 'Kore' : 'Zephyr';

    let ttsResponse;
    try {
      ttsResponse = await sharedTtsAi.models.generateContent({
        model: 'gemini-3.8-flash-tts',
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: scriptWithBreath,
                speechMetadata: {style: stylePrompt},
              } as unknown as {text: string},
            ],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: {voiceName},
            },
          },
        },
      });
    } catch {
      ttsResponse = await sharedTtsAi.models.generateContent({
        model: 'gemini-3.8-flash-lite-tts',
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: rawText,
                speechMetadata: {style: stylePrompt},
              } as unknown as {text: string},
            ],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: {voiceName: 'Kore'},
            },
          },
        },
      });
    }

    const inlineData = ttsResponse.candidates?.[0]?.content?.parts?.[0]?.inlineData;
    if (!inlineData?.data) {
      return res.status(502).json({error: 'El sintetizador no devolvió audio para este episodio.'});
    }

    return res.status(200).json({
      audioBase64: inlineData.data,
      mimeType: inlineData.mimeType || 'audio/wav',
      cached: false,
    });
  } catch (error) {
    console.error('Vercel /api/tts/chapter error:', error);
    return res.status(500).json({
      error: 'No se pudo generar la narración de estudio ahora mismo.',
    });
  }
}
