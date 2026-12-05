export interface DailyChallenge {
  id: string;
  title: string;
  category: string;
  description: string;
  coachTip: string;
  xp: number;
}

export interface SimulatorScenario {
  id: string;
  title: string;
  personaName: string;
  setting: string;
  personaTraits: string;
  openingLine: string;
  goal: string;
  difficulty: 'Suave' | 'Intermedio' | 'Avanzado';
}

export const VALERIA_DAILY_MESSAGES: string[] = [
  'A ver, cariño, hoy vamos a enseñarte algo que deberías haber aprendido hace mucho tiempo: la calma seduce mucho más que las prisas.',
  'Escúchame bien. La seguridad no consiste en hacerte el importante, sino en sentirte cómodo siendo tú mismo.',
  'Te voy a contar algo desde el punto de vista de una mujer: cuando escuchas de verdad y sonríes sin ansiedad, ya vas por delante del noventa por ciento.',
  'No confundas amabilidad con atracción. Hoy practicamos a leer las señales con elegancia, humor y respeto.',
  'Ponte los auriculares, sal a caminar veinte minutos y deja que tu voz interior baje el volumen mientras sube tu presencia.',
  'Una conversación brillante no necesita frases de guion; necesita curiosidad real, un toque de picardía y cero postureo.',
  'Recuerda nuestro pacto nocturno: valor propio más calidez genuina. Ni frío ni complaciente; tú, en tu mejor versión.',
];

export const DAILY_CHALLENGES: DailyChallenge[] = [
  {
    id: 'chlg-01',
    title: 'Mirada cálida y saludo pausado',
    category: 'Presencia',
    description: 'Saluda hoy a tres personas cotidianas (cafetería, tienda, vecino) mirando a los ojos, sonriendo con calma y sin mirar el móvil.',
    coachTip: 'Baja los hombros y habla un 15% más despacio de lo habitual. Notarás cómo te devuelven la misma calma.',
    xp: 40,
  },
  {
    id: 'chlg-02',
    title: 'Una pregunta fuera del piloto automático',
    category: 'Conversación',
    description: 'Sustituye el típico "¿qué tal?" por una pregunta con chispa, como "¿qué ha sido lo mejor de tu semana hasta ahora?".',
    coachTip: 'Cuando te respondan, tira de un detalle de su historia en vez de cambiar rápido a hablar de ti.',
    xp: 45,
  },
  {
    id: 'chlg-03',
    title: 'Cumplido específico y sin interés oculto',
    category: 'Romance',
    description: 'Haz un cumplido sincero sobre un detalle real (estilo, humor, buena energía) a alguien hoy y sigue la charla con naturalidad.',
    coachTip: 'Lo concreto siempre suena auténtico. Di algo que solo podrías decirle a esa persona.',
    xp: 50,
  },
  {
    id: 'chlg-04',
    title: 'Veinte minutos de Modo Paseo',
    category: 'Estilo de vida',
    description: 'Sal a caminar al menos 20 minutos escuchando un episodio de Radio del Amor y elige una idea para aplicar hoy.',
    coachTip: 'Caminar con buena postura cambia tu estado emocional en menos de cinco minutos.',
    xp: 55,
  },
  {
    id: 'chlg-05',
    title: 'Pausa de dos segundos antes de responder',
    category: 'Voz y aplomo',
    description: 'En tu próxima conversación relevante, respira y espera un segundo tranquilo antes de contestar una pregunta importante.',
    coachTip: 'Ese segundo de pausa comunica seguridad y evita respuestas precipitadas.',
    xp: 40,
  },
  {
    id: 'chlg-06',
    title: 'Reencuadre sin ego',
    category: 'Fortaleza mental',
    description: 'Si hoy ocurre un pequeño contratiempo o alguien no está receptivo, sonríe, suelta la tensión y sigue tu día sin rumiarlo.',
    coachTip: 'Tu templanza cuando algo no sale como esperabas es el mejor entrenamiento de juego interno.',
    xp: 50,
  },
  {
    id: 'chlg-07',
    title: 'Historia de sesenta segundos',
    category: 'Conversación',
    description: 'Comparte una anécdota breve de tu semana destacando lo gracioso o sorprendente, no solo los datos.',
    coachTip: 'Termina dejando una puerta abierta: "¿A ti te ha pasado alguna vez algo así?".',
    xp: 45,
  },
  {
    id: 'chlg-08',
    title: 'Simulador con evaluación de Valeria',
    category: 'Práctica IA',
    description: 'Completa una conversación de práctica en el Simulador de Citas y revisa las recomendaciones de tu coach.',
    coachTip: 'No busques perfección; busca naturalidad, escucha y buen humor.',
    xp: 60,
  },
];

export const SIMULATOR_SCENARIOS: SimulatorScenario[] = [
  {
    id: 'sim-cafe',
    title: 'Cafetería de especialidad al atardecer',
    personaName: 'Lucía',
    setting: 'Una cafetería tranquila en Madrid con luz cálida y música indie suave. Coincidís en la barra esperando vuestro pedido mientras ella hojea una novela.',
    personaTraits: 'Culta, simpática pero observadora, aprecia el humor sutil y detesta las frases clichés o los interrogatorios.',
    openingLine: 'Vaya, parece que hoy el barista se está tomando su tiempo con los cafés... ¿El tuyo también tarda una eternidad o solo me pasa a mí?',
    goal: 'Mantener una charla natural, usar humor ligero y leer si hay interés real en continuar.',
    difficulty: 'Suave',
  },
  {
    id: 'sim-date1',
    title: 'Primera cita en una terraza nocturna',
    personaName: 'Elena',
    setting: 'Primera cita real en una terraza con vistas y velas tenues. Lleváis diez minutos charlando tras pediros dos copas.',
    personaTraits: 'Segura de sí misma, divertida, con punto irónico juguetón. Valora la escucha auténtica y la congruencia.',
    openingLine: 'Bueno, reconozco que el sitio que has elegido tiene mucho encanto. A ver, confiesa: ¿vienes aquí con todas tus citas o has investigado un poco para impresionarme?',
    goal: 'Responder con aplomo y humor a una broma desafiante, combinar valor con calidez y profundizar la conversación.',
    difficulty: 'Intermedio',
  },
  {
    id: 'sim-gallery',
    title: 'Inauguración de fotografía contemporánea',
    personaName: 'Sofía',
    setting: 'Una pequeña galería de arte nocturna. Ambos observáis la misma fotografía en blanco y negro de una calle lluviosa.',
    personaTraits: 'Creativa, reflexiva, un poco reservada al principio hasta que percibe sensibilidad e ingenio genuino.',
    openingLine: 'Esta foto me tiene hipnotizada y ni siquiera sé si me transmite calma o melancolía. ¿Tú qué ves aquí?',
    goal: 'Conectar emocionalmente desde la imaginación y evitar caer en una charla puramente técnica o fría.',
    difficulty: 'Intermedio',
  },
  {
    id: 'sim-party',
    title: 'Cumpleaños de amigos en común',
    personaName: 'Carmen',
    setting: 'El balcón tranquilo de una fiesta en casa de unos amigos en común. Habéis salido a tomar el aire un momento.',
    personaTraits: 'Sociable, chispeante, directa y muy buena leyendo el lenguaje no verbal. Aprecia el liderazgo relajado y el respeto.',
    openingLine: 'Uf, qué alivio salir un minuto del ruido. Creo que eres el único amigo de Marcos al que todavía no me habían presentado... ¿de qué le conoces?',
    goal: 'Construir sintonía rápida, contar una historia breve con chispa y cerrar proponiendo un plan respetuoso si hay química.',
    difficulty: 'Avanzado',
  },
];

export const EVOLUTION_LEVELS = [
  {level: 1, title: 'Oyente Curioso', minXp: 0},
  {level: 2, title: 'Observador Atento', minXp: 150},
  {level: 3, title: 'Conversador Natural', minXp: 350},
  {level: 4, title: 'Presencia Serena', minXp: 600},
  {level: 5, title: 'Maestro del Calibraje', minXp: 900},
  {level: 6, title: 'Arquitecto del Carisma', minXp: 1300},
  {level: 7, title: 'Evolución Consciente', minXp: 1800},
];

export function getLevelForXp(xp: number) {
  let current = EVOLUTION_LEVELS[0];
  let next = EVOLUTION_LEVELS[1] || null;
  for (let i = 0; i < EVOLUTION_LEVELS.length; i++) {
    if (xp >= EVOLUTION_LEVELS[i].minXp) {
      current = EVOLUTION_LEVELS[i];
      next = EVOLUTION_LEVELS[i + 1] || null;
    }
  }
  const progressPct = next
    ? Math.min(100, Math.round(((xp - current.minXp) / (next.minXp - current.minXp)) * 100))
    : 100;
  return {current, next, progressPct};
}
