import {GoogleGenAI} from '@google/genai';

interface ApiReq {
  method?: string;
  body?:
    | {
        chapterId?: string;
        mode?: 'original' | 'coach';
        text?: string;
      }
    | string;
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

function wrapPcmAsWav(pcmBuffer: Buffer, sampleRate = 24000, channels = 1, bitsPerSample = 16): Buffer {
  const byteRate = (sampleRate * channels * bitsPerSample) / 8;
  const blockAlign = (channels * bitsPerSample) / 8;
  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + pcmBuffer.length, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16); // PCM chunk size
  header.writeUInt16LE(1, 20); // AudioFormat = PCM
  header.writeUInt16LE(channels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write('data', 36);
  header.writeUInt32LE(pcmBuffer.length, 40);
  return Buffer.concat([header, pcmBuffer]);
}

function ensureWavBase64(dataBase64: string, mimeType?: string): {audioBase64: string; mimeType: string} {
  const rawBuf = Buffer.from(dataBase64, 'base64');
  // Already a valid RIFF/WAVE file (e.g. Gemini 3.8 TTS unary output)
  if (rawBuf.length >= 12 && rawBuf.subarray(0, 4).toString('ascii') === 'RIFF') {
    return {audioBase64: dataBase64, mimeType: 'audio/wav'};
  }
  // Gemini 2.5 preview TTS returns raw 16-bit LE PCM (e.g. audio/L16;codec=pcm;rate=24000)
  const rateMatch = mimeType?.match(/rate=(\d+)/i);
  const sampleRate = rateMatch ? Number(rateMatch[1]) || 24000 : 24000;
  const wavBuf = wrapPcmAsWav(rawBuf, sampleRate, 1, 16);
  return {audioBase64: wavBuf.toString('base64'), mimeType: 'audio/wav'};
}

function formatFriendlyError(err: unknown): string {
  const msg = err instanceof Error ? err.message : String(err || '');
  if (/API_KEY_INVALID|API key not valid|PERMISSION_DENIED|403/i.test(msg)) {
    return 'La variable GEMINI_API_KEY en Vercel no es válida o está restringida.';
  }
  if (/RESOURCE_EXHAUSTED|429|quota/i.test(msg)) {
    return 'Límite temporal de voz Gemini alcanzado. Espera unos segundos e inténtalo de nuevo.';
  }
  return 'No se pudo generar la narración de estudio ahora mismo.';
}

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

    const parsedBody =
      typeof req.body === 'string'
        ? (JSON.parse(req.body) as {chapterId?: string; mode?: 'original' | 'coach'; text?: string})
        : req.body || {};

    const {chapterId, mode, text} = parsedBody;

    if (!chapterId || !text || typeof text !== 'string' || text.trim().length < 15) {
      return res.status(400).json({error: 'Guion de capítulo inválido para sintetizar.'});
    }

    const safeMode = mode === 'coach' ? 'coach' : 'original';

    const stylePrompt =
      safeMode === 'coach'
        ? 'Mujer española nativa de Madrid (acento castellano peninsular auténtico de España, con pronunciación clara de la z y la c interdental, nunca latinoamericano). Locutora nocturna sensual de radio a medianoche: voz femenina grave, aterciopelada, íntima, muy sugerente y cercana al micrófono, ritmo lento y pausado, tono seductor, cálido y cómplice con leves respiraciones suaves.'
        : 'Narradora española nativa de Madrid (acento castellano peninsular auténtico de España, con pronunciación natural de c y z interdental, nunca latinoamericano). Voz femenina sensual, grave, sedosa y elegante de audiolibro nocturno, ritmo pausado, dicción cristalina y pausas expresivas sugerentes.';

    const rawText = text.trim().slice(0, 2600);
    const firstPeriodIdx = rawText.indexOf('. ');
    const scriptWithBreath =
      firstPeriodIdx > 10 && firstPeriodIdx < 160
        ? `${rawText.slice(0, firstPeriodIdx + 1)} <breath> ${rawText.slice(firstPeriodIdx + 2)}`
        : `<breath> ${rawText}`;

    const voiceName38 = safeMode === 'coach' ? 'Kore' : 'Zephyr';
    const voiceName25 = safeMode === 'coach' ? 'Kore' : 'Zephyr';

    // Public Gemini 2.5 preview TTS takes voice direction cleanly in the prompt text
    const promptFor25 =
      safeMode === 'coach'
        ? `Lee en español de España (acento auténtico de Madrid, nunca latinoamericano) con voz femenina sensual, grave, aterciopelada, íntima y cómplice de locutora de radio a medianoche, con ritmo pausado y cercano al micrófono:\n\n${rawText}`
        : `Lee en español de España (acento auténtico de Madrid, nunca latinoamericano) con voz femenina elegante, grave, sedosa y sugerente de audiolibro nocturno, con ritmo pausado:\n\n${rawText}`;

    let ttsResponse;
    let lastError: unknown = null;

    // 1. Flagship Gemini 3.8 TTS (AI Studio / v1beta)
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
              prebuiltVoiceConfig: {voiceName: voiceName38},
            },
          },
        },
      });
    } catch (err1) {
      lastError = err1;
      // 2. Gemini 3.8 Flash Lite TTS
      try {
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
      } catch (err2) {
        lastError = err2;
        // 3. Public Gemini API TTS (Vercel / standard aistudio.google.com/apikey)
        try {
          ttsResponse = await sharedTtsAi.models.generateContent({
            model: 'gemini-2.5-flash-preview-tts',
            contents: [{role: 'user', parts: [{text: promptFor25}]}],
            config: {
              responseModalities: ['AUDIO'],
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: {voiceName: voiceName25},
                },
              },
            },
          });
        } catch (err3) {
          lastError = err3;
          // 4. Secondary public Gemini 2.5 Pro TTS fallback
          ttsResponse = await sharedTtsAi.models.generateContent({
            model: 'gemini-2.5-pro-preview-tts',
            contents: [{role: 'user', parts: [{text: promptFor25}]}],
            config: {
              responseModalities: ['AUDIO'],
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: {voiceName: voiceName25},
                },
              },
            },
          });
        }
      }
    }

    const inlineData = ttsResponse?.candidates?.[0]?.content?.parts?.[0]?.inlineData;
    if (!inlineData?.data) {
      console.error('Vercel /api/tts/chapter missing inlineData, lastError:', lastError);
      return res.status(502).json({error: 'El sintetizador no devolvió audio para este episodio.'});
    }

    const normalized = ensureWavBase64(inlineData.data, inlineData.mimeType);

    return res.status(200).json({
      audioBase64: normalized.audioBase64,
      mimeType: normalized.mimeType,
      cached: false,
    });
  } catch (error) {
    console.error('Vercel /api/tts/chapter error:', error);
    return res.status(500).json({
      error: formatFriendlyError(error),
    });
  }
}
