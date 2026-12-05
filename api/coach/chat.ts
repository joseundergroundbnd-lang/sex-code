import {GoogleGenAI} from '@google/genai';

interface ChatHistoryItem {
  role: 'user' | 'model';
  text: string;
}

interface ApiReq {
  method?: string;
  body?:
    | {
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
      }
    | string;
}

interface ApiRes {
  status: (code: number) => ApiRes;
  json: (body: unknown) => void;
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
- Cuando menciones ideas de la obra Sex Code, distingue claramente qué es una enseñanza conceptual del autor, qué es tu interpretación como coach y recuerda que las teorías evolutivas son hipótesis para reflexionar, nunca leyes científicas universales.
- Nunca cites textualmente párrafos del libro; explica siempre con tus propias palabras y ejemplos originales.

FORMATO DE RESPUESTA:
- Haz preguntas concretas cuando falte contexto antes de dictar sentencia.
- Ofrece consejos accionables y 1–2 ejemplos de frases naturales que el usuario pueda adaptar a su propia voz.
- Respuestas ágiles y legibles (máximo 220 palabras salvo que el usuario pida un análisis extenso).`;

const sharedAi =
  process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY'
    ? new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {headers: {'User-Agent': 'aistudio-build'}},
      })
    : null;

const CHAT_MODELS = ['gemini-4-hydrogen', 'gemini-2.5-flash', 'gemini-2.5-flash-lite'] as const;

export default async function handler(req: ApiReq, res: ApiRes) {
  if (req.method !== 'POST') {
    return res.status(405).json({error: 'Method not allowed'});
  }

  try {
    if (!sharedAi) {
      return res.status(503).json({
        error: 'Configura la variable GEMINI_API_KEY en Vercel para activar a Valeria.',
      });
    }

    const parsedBody =
      typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};

    const {mode, message, history, scenario} = parsedBody as {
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
- Reacciona de forma creíble a lo que diga el usuario.
- No des explicaciones de coach durante la simulación.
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

    let response;
    let lastError: unknown = null;
    for (const model of CHAT_MODELS) {
      try {
        response = await sharedAi.models.generateContent({
          model,
          contents,
          config: {systemInstruction},
        });
        if (response.text?.trim()) break;
      } catch (err) {
        lastError = err;
      }
    }

    const reply = response?.text?.trim();
    if (!reply) {
      console.error('Vercel /api/coach/chat all models failed:', lastError);
      return res.status(502).json({error: 'No se recibió respuesta del modelo. Inténtalo de nuevo.'});
    }

    return res.status(200).json({reply});
  } catch (error) {
    console.error('Vercel /api/coach/chat error:', error);
    return res.status(500).json({
      error: 'No pudimos conectar con Valeria en este momento. Inténtalo de nuevo en unos segundos.',
    });
  }
}
