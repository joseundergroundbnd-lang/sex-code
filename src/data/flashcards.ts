export type FlashcardCategory =
  | 'Psicología de la atracción'
  | 'Seguridad y confianza'
  | 'Valor social'
  | 'Personalidad atractiva'
  | 'Presencia y lenguaje corporal'
  | 'Conversación'
  | 'Humor'
  | 'Conexión emocional'
  | 'Coqueteo'
  | 'Comunicación no verbal'
  | 'Citas'
  | 'Errores frecuentes'
  | 'Fortaleza mental'
  | 'Estilo de vida';

export type EpistemicSource =
  | 'Enseñanza del autor'
  | 'Interpretación de la coach'
  | 'Conocimiento complementario'
  | 'Hipótesis evolutiva (no ley universal)';

export interface Flashcard {
  id: string;
  category: FlashcardCategory;
  title: string;
  imageUrl: string;
  concept: string;
  explanation: string;
  practicalExample: string;
  doAction: string;
  avoidAction: string;
  memoryPhrase: string;
  sourceType: EpistemicSource;
  chapterRef: string;
}

export const FLASHCARD_CATEGORIES: FlashcardCategory[] = [
  'Psicología de la atracción',
  'Seguridad y confianza',
  'Valor social',
  'Personalidad atractiva',
  'Presencia y lenguaje corporal',
  'Conversación',
  'Humor',
  'Conexión emocional',
  'Coqueteo',
  'Comunicación no verbal',
  'Citas',
  'Errores frecuentes',
  'Fortaleza mental',
  'Estilo de vida',
];

const IMG_LOUNGE = '/src/assets/images/card_attraction_mood_1796473293050.jpg';
const IMG_PRESENCE = '/src/assets/images/card_presence_mood_1796473292364.jpg';
const IMG_STUDIO = '/src/assets/images/radio_studio_hero_1796473291642.jpg';
const IMG_WALK = '/src/assets/images/walk_mode_night_1796473293823.jpg';

export const FLASHCARDS: Flashcard[] = [
  // 1. Psicología de la atracción
  {
    id: 'fc-01',
    category: 'Psicología de la atracción',
    title: 'La ecuación VSR: Valor más Romance',
    imageUrl: IMG_LOUNGE,
    concept: 'La atracción duradera combina admiración personal (Valor) con calidez afectiva (Romance).',
    explanation:
      'Mostrar solo seguridad sin cercanía te vuelve distante; ofrecer solo halagos sin criterio te vuelve complaciente. El equilibrio entre ambos crea química real.',
    practicalExample:
      'Mantienes tus planes y criterio con serenidad, pero cuando quedáis escuchas con atención plena y recuerdas lo que le ilusiona.',
    doAction: 'Combina autonomía tranquila con gestos genuinos de atención hacia ella.',
    avoidAction: 'No te vuelvas frío para parecer interesante ni anules tu agenda para agradar.',
    memoryPhrase: 'Admiración sin calidez enfría; calidez sin criterio diluye.',
    sourceType: 'Enseñanza del autor',
    chapterRef: 'Cap. 5',
  },
  {
    id: 'fc-02',
    category: 'Psicología de la atracción',
    title: 'Amabilidad no equivale a atracción',
    imageUrl: IMG_STUDIO,
    concept: 'La educación y la simpatía son la base del respeto, no una prueba automática de interés romántico.',
    explanation:
      'Comprender la diferencia entre cortesía cotidiana y reciprocidad afectiva te ayuda a leer situaciones con madurez y evitar ilusiones o insistencias incómodas.',
    practicalExample:
      'Si una mujer te sonríe trabajando o responde con cortesía breve, disfrutas la amabilidad sin dar por hecho nada más.',
    doAction: 'Observa si hay reciprocidad activa: preguntas de vuelta, tiempo voluntario y entusiasmo compartido.',
    avoidAction: 'No confundas educación básica con invitación romántica ni insistas ante respuestas cerradas.',
    memoryPhrase: 'La cortesía abre la puerta; solo la reciprocidad invita a quedarse.',
    sourceType: 'Interpretación de la coach',
    chapterRef: 'Cap. 3 y 17',
  },

  // 2. Seguridad y confianza
  {
    id: 'fc-03',
    category: 'Seguridad y confianza',
    title: 'Seguridad silenciosa frente a ego ruidoso',
    imageUrl: IMG_PRESENCE,
    concept: 'La verdadera confianza se nota en lo cómodo que estás siendo tú mismo, no en presumir.',
    explanation:
      'Quien necesita enumerar logros o dominar cada conversación delata inseguridad. La seguridad auténtica es relajada, generosa y sabe reírse de sí misma.',
    practicalExample:
      'Ante un pequeño tropiezo en una cita, sonríes con naturalidad y sigues la charla sin ponerte rojo ni justificarte diez minutos.',
    doAction: 'Acepta tus imperfecciones con humor sereno y deja espacio para que ella brille.',
    avoidAction: 'No recites tu currículum ni interrumpas para demostrar que sabes más.',
    memoryPhrase: 'Quien de verdad vale no necesita anunciarlo a gritos.',
    sourceType: 'Interpretación de la coach',
    chapterRef: 'Cap. 5 y 14',
  },
  {
    id: 'fc-04',
    category: 'Seguridad y confianza',
    title: 'Aplomo ante preguntas desafiantes',
    imageUrl: IMG_LOUNGE,
    concept: 'Responder a una broma o prueba con calma demuestra estabilidad emocional.',
    explanation:
      'A veces alguien lanza un comentario irónico para ver cómo reaccionas bajo pequeña presión. Si mantienes la sonrisa y el humor sin enfadarte, generas confianza.',
    practicalExample:
      'Si te dice bromeando "¿Eso se lo dices a todas?", sonríes: "Solo los martes impares, hoy te ha tocado edición especial".',
    doAction: 'Recoge las bromas con cintura, ligereza y buena onda.',
    avoidAction: 'No te pongas a la defensiva ni confundas nunca un límite serio con una broma.',
    memoryPhrase: 'Tu calma ante la ironía habla más alto que mil explicaciones.',
    sourceType: 'Enseñanza del autor',
    chapterRef: 'Cap. 12',
  },

  // 3. Valor social
  {
    id: 'fc-05',
    category: 'Valor social',
    title: 'Aporta buena energía al grupo entero',
    imageUrl: IMG_LOUNGE,
    concept: 'El valor social real consiste en hacer que las personas a tu alrededor se sientan mejor.',
    explanation:
      'Cuando entras en un grupo integrando a todos, recordando nombres y sumando conversación amena, proyectas madurez y prueba social orgánica.',
    practicalExample:
      'Al conocer a un grupo de amigas en un cumpleaños, saludas a todas por igual e incluyes a la persona que estaba más callada.',
    doAction: 'Trata con la misma calidez a camareros, amigos y desconocidos.',
    avoidAction: 'No ignores al resto del grupo ni compitas por ser el centro de atención.',
    memoryPhrase: 'Quien suma energía a la sala siempre es bienvenido.',
    sourceType: 'Enseñanza del autor',
    chapterRef: 'Cap. 10 y 19',
  },
  {
    id: 'fc-06',
    category: 'Valor social',
    title: 'Selectividad genuina sin arrogancia',
    imageUrl: IMG_PRESENCE,
    concept: 'Elegir con quién conectas según afinidad real eleva tu criterio y autenticidad.',
    explanation:
      'Interesarte por descubrir si realmente encajáis —valores, humor, conversación— transforma la cita de un examen unilateral en un encuentro entre iguales.',
    practicalExample:
      'Le preguntas qué le apasiona de verdad en lugar de asentir automáticamente a todo lo que dice.',
    doAction: 'Evalúa con cariño si tú también te sientes a gusto y estimulado en la charla.',
    avoidAction: 'No pongas a nadie en un pedestal ni finjas gustos que no tienes.',
    memoryPhrase: 'Elegir con criterio es respetar tu tiempo y el suyo.',
    sourceType: 'Enseñanza del autor',
    chapterRef: 'Cap. 2 y 22',
  },

  // 4. Personalidad atractiva
  {
    id: 'fc-07',
    category: 'Personalidad atractiva',
    title: 'Congruencia: una sola persona',
    imageUrl: IMG_PRESENCE,
    concept: 'Tus palabras, tu tono y tus actos cuentan la misma historia.',
    explanation:
      'La incongruencia genera desconfianza instantánea. Cuando tus opiniones, humor y decisiones nacen de quién eres de verdad, proyectas magnetismo natural.',
    practicalExample:
      'Si no te gusta un tipo de música, lo dices con una sonrisa en vez de fingir entusiasmo para agradar.',
    doAction: 'Expresa tus gustos y límites con amabilidad y naturalidad.',
    avoidAction: 'No cambies de opinión cada cinco minutos buscando aprobación.',
    memoryPhrase: 'Mejor una opinión amable y propia que diez halagos vacíos.',
    sourceType: 'Enseñanza del autor',
    chapterRef: 'Cap. 9 y 12',
  },
  {
    id: 'fc-08',
    category: 'Personalidad atractiva',
    title: 'Diferenciación atractiva',
    imageUrl: IMG_STUDIO,
    concept: 'Tener intereses propios y perspectiva personal te saca del molde predecible.',
    explanation:
      'No se trata de llevar la contraria por sistema, sino de aportar miradas frescas, anécdotas vividas y curiosidad auténtica por el mundo.',
    practicalExample:
      'En lugar del típico "¿qué tal la semana?", preguntas cuál fue el mejor momento inesperado de sus últimos días.',
    doAction: 'Comparte pasiones reales y haz preguntas que despierten imaginación.',
    avoidAction: 'No te escondas detrás de frases genéricas que cualquiera podría repetir.',
    memoryPhrase: 'Lo auténtico siempre destaca en un mar de respuestas automáticas.',
    sourceType: 'Enseñanza del autor',
    chapterRef: 'Cap. 14',
  },

  // 5. Presencia y lenguaje corporal
  {
    id: 'fc-09',
    category: 'Presencia y lenguaje corporal',
    title: 'Postura abierta y ritmo pausado',
    imageUrl: IMG_PRESENCE,
    concept: 'Moverte sin prisas y abrir los hombros comunica serenidad antes de hablar.',
    explanation:
      'Los gestos acelerados, encorvarse o juguetear con el vaso delatan tensión. Ocupar tu espacio con calma y soltura tranquiliza también a tu interlocutora.',
    practicalExample:
      'Al sentarte en una cafetería, apoyas la espalda relajada, dejas el móvil guardado y escuchas sin balancearte nervioso.',
    doAction: 'Respira hacia el abdomen y reduce un 15% la velocidad de tus gestos.',
    avoidAction: 'No cruces los brazos de forma rígida ni mires el reloj o el teléfono.',
    memoryPhrase: 'La calma en tu cuerpo calma la conversación.',
    sourceType: 'Enseñanza del autor',
    chapterRef: 'Cap. 18',
  },
  {
    id: 'fc-10',
    category: 'Presencia y lenguaje corporal',
    title: 'Voz grave, clara y con pausas',
    imageUrl: IMG_STUDIO,
    concept: 'Una voz proyectada desde el diafragma y con pausas crea magnetismo auditivo.',
    explanation:
      'Hablar atropelladamente por miedo a perder el turno resta peso a tus palabras. Una pausa breve antes de responder da elegancia y presencia.',
    practicalExample:
      'Antes de contestar una pregunta personal, sonríes un segundo, respiras y respondes en un tono cálido y claro.',
    doAction: 'Articula el final de las frases sin bajar el volumen con timidez.',
    avoidAction: 'No rellenes cada segundo de silencio con muletillas por incomodidad.',
    memoryPhrase: 'El silencio bien sostenido vale tanto como la mejor frase.',
    sourceType: 'Conocimiento complementario',
    chapterRef: 'Cap. 18',
  },

  // 6. Conversación
  {
    id: 'fc-11',
    category: 'Conversación',
    title: 'Adiós al modo entrevista',
    imageUrl: IMG_LOUNGE,
    concept: 'Alterna preguntas curiosas con observaciones, impresiones personales y pequeñas historias.',
    explanation:
      'Encadenar preguntas cerradas ("¿dónde trabajas?", "¿cuántos años tienes?") agota la magia. Comentar lo que te sugiere su respuesta hace que la charla baile.',
    practicalExample:
      'Si dice que es arquitecta, en vez de preguntar horarios comentas: "Entonces seguro que entras en un bar y lo primero que miras es la luz y el techo".',
    doAction: 'Escucha un detalle de su frase y tira de ese hilo con humor o curiosidad.',
    avoidAction: 'No dispares cinco preguntas seguidas sin aportar nada tuyo.',
    memoryPhrase: 'Una buena charla es un baile, no un interrogatorio.',
    sourceType: 'Interpretación de la coach',
    chapterRef: 'Cap. 4 y 24',
  },
  {
    id: 'fc-12',
    category: 'Conversación',
    title: 'Historias con relevancia emocional',
    imageUrl: IMG_STUDIO,
    concept: 'Cuenta qué sentiste y qué aprendiste, no solo una cronología de hechos.',
    explanation:
      'Los datos informan; las emociones conectan. Describir la sorpresa, la risa o el giro humano de una anécdota involucra a quien te escucha.',
    practicalExample:
      'En lugar de resumir "fui a Lisboa y llovió", cuentas cómo acabasteis descubriendo una tasca escondida con fado en directo por culpa de un chaparrón.',
    doAction: 'Usa imágenes sensoriales breves y deja espacio para que ella comparta la suya.',
    avoidAction: 'No te extiendas en monólogos interminables sin comprobar si disfruta el relato.',
    memoryPhrase: 'Los datos se olvidan; la sensación que dejas permanece.',
    sourceType: 'Enseñanza del autor',
    chapterRef: 'Cap. 15 y 24',
  },

  // 7. Humor
  {
    id: 'fc-13',
    category: 'Humor',
    title: 'Humor ligero sin autodegradación',
    imageUrl: IMG_LOUNGE,
    concept: 'Reírse de la situación une; humillarse a uno mismo para caer bien resta atractivo.',
    explanation:
      'Hay una diferencia enorme entre reírte con naturalidad de un despiste puntual y describirte constantemente como un desastre buscando compasión.',
    practicalExample:
      'Si te equivocas al pronunciar un plato de la carta, dices con chispa: "Claramente mi francés necesita unas vacaciones urgentes".',
    doAction: 'Utiliza humor observacional y exageración amable sobre situaciones cotidianas.',
    avoidAction: 'No hagas chistes hirientes sobre otros ni te menosprecies de forma crónica.',
    memoryPhrase: 'El mejor humor eleva el ambiente sin rebajar a nadie.',
    sourceType: 'Enseñanza del autor',
    chapterRef: 'Cap. 16',
  },
  {
    id: 'fc-14',
    category: 'Humor',
    title: 'Chulifresco divertido bien calibrado',
    imageUrl: IMG_STUDIO,
    concept: 'Combinar confianza lúdica con una sonrisa cálida crea tensión agradable.',
    explanation:
      'Una pequeña broma cómplice rompe la formalidad excesiva siempre que se note cariño y juego limpio, nunca superioridad ni sarcasmo frío.',
    practicalExample:
      'Cuando te cuenta que es muy competitiva al parchís, respondes sonriendo: "Perfecto, ya sé que contigo tendré que vigilar el tablero".',
    doAction: 'Acompaña siempre la picardía con mirada cálida y sonrisa clara.',
    avoidAction: 'No insistas con bromas si notas que el tema es sensible para ella.',
    memoryPhrase: 'Picardía con calidez enamora; sarcasmo sin cariño aleja.',
    sourceType: 'Enseñanza del autor',
    chapterRef: 'Cap. 14',
  },

  // 8. Conexión emocional
  {
    id: 'fc-15',
    category: 'Conexión emocional',
    title: 'Escucha activa: pon los focos en ella',
    imageUrl: IMG_LOUNGE,
    concept: 'Escuchar para comprender —y no solo para esperar tu turno— genera una cercanía extraordinaria.',
    explanation:
      'Pocas personas escuchan hoy sin distraerse. Recordar algo que mencionó media hora antes demuestra presencia real y respeto.',
    practicalExample:
      'Retomas una historia que quedó a medias: "Oye, me quedé intrigado con cómo terminó aquel viaje tuyo a Asturias".',
    doAction: 'Haz preguntas abiertas sobre cómo vivió algo y valida su perspectiva.',
    avoidAction: 'No secuestres cada historia suya para contar una tuya más grande.',
    memoryPhrase: 'Hacer que alguien se sienta realmente visto es el mayor romanticismo.',
    sourceType: 'Enseñanza del autor',
    chapterRef: 'Cap. 15 y 23',
  },
  {
    id: 'fc-16',
    category: 'Conexión emocional',
    title: 'Vulnerabilidad medida y auténtica',
    imageUrl: IMG_WALK,
    concept: 'Compartir retos reales con serenidad crea confianza profunda sin dramatismo.',
    explanation:
      'Mostrarte humano y honesto —sin convertir la primera cita en terapia— permite que la otra persona baje la guardia y se muestre tal como es.',
    practicalExample:
      'Compartes algo que antes te costaba y cómo aprendiste a disfrutarlo, manteniendo un tono constructivo.',
    doAction: 'Dosifica tu apertura emocional al compás de la confianza mutua.',
    avoidAction: 'No descargues resentimientos de relaciones pasadas en las primeras citas.',
    memoryPhrase: 'La fortaleza real incluye la valentía de ser honesto.',
    sourceType: 'Conocimiento complementario',
    chapterRef: 'Cap. 23',
  },

  // 9. Coqueteo
  {
    id: 'fc-17',
    category: 'Coqueteo',
    title: 'Cumplidos específicos y originales',
    imageUrl: IMG_LOUNGE,
    concept: 'Halagar un detalle único de su forma de ser impacta diez veces más que un cliché.',
    explanation:
      'Un cumplido sincero sobre su risa, su criterio o su energía demuestra observación fina y se siente honesto, no reciclado.',
    practicalExample:
      '"Me encanta cómo te cambia la expresión cuando hablas de fotografía; contagias entusiasmo".',
    doAction: 'Di el cumplido con naturalidad y continúa la charla sin esperar recompensa inmediata.',
    avoidAction: 'No lances halagos exagerados cada cinco minutos ni comentes el físico de forma invasiva.',
    memoryPhrase: 'Un cumplido concreto y sincero vale por cien frases hechas.',
    sourceType: 'Enseñanza del autor',
    chapterRef: 'Cap. 15',
  },
  {
    id: 'fc-18',
    category: 'Coqueteo',
    title: 'Contraste y ritmo en la chispa',
    imageUrl: IMG_STUDIO,
    concept: 'Alternar momentos de risa con segundos de calma y mirada cómplice despierta tensión sana.',
    explanation:
      'El coqueteo elegante respira: no todo es broma incesante ni todo es solemnidad. Saber cambiar el ritmo crea momentos memorables.',
    practicalExample:
      'Tras una carcajada compartida, sostienes un segundo más la mirada con una media sonrisa tranquila antes de cambiar de tema.',
    doAction: 'Acompaña el coqueteo con respeto atento a su respuesta corporal.',
    avoidAction: 'No fuerces insinuaciones cuando el ambiente todavía es frío o puramente formal.',
    memoryPhrase: 'La chispa vive en el contraste entre el juego y la calma.',
    sourceType: 'Enseñanza del autor',
    chapterRef: 'Cap. 16',
  },

  // 10. Comunicación no verbal
  {
    id: 'fc-19',
    category: 'Comunicación no verbal',
    title: 'Mirada cálida en triángulo',
    imageUrl: IMG_PRESENCE,
    concept: 'Sostener el contacto visual con suavidad transmite presencia e interés genuino.',
    explanation:
      'Evitar la mirada proyecta inseguridad; clavar los ojos sin parpadear incomoda. Una mirada relajada acompañada de una sonrisa sutil comunica calidez.',
    practicalExample:
      'Mientras habla, la miras con interés tranquilo y asientes de forma natural sin distraerte con el entorno.',
    doAction: 'Relaja los párpados y sonríe con los ojos cuando algo te haga gracia.',
    avoidAction: 'No escanees la habitación mientras ella te cuenta algo importante.',
    memoryPhrase: 'Tus ojos dicen si realmente estás ahí antes que tus palabras.',
    sourceType: 'Conocimiento complementario',
    chapterRef: 'Cap. 18',
  },
  {
    id: 'fc-20',
    category: 'Comunicación no verbal',
    title: 'Leer señales en conjunto (Calibraje)',
    imageUrl: IMG_WALK,
    concept: 'Un gesto aislado no prueba nada; observa patrones coherentes de comodidad y apertura.',
    explanation:
      'Inclinarse hacia ti, orientar los pies hacia la conversación y sonreír con soltura suelen indicar comodidad; tensarse o mirar salidas pide dar espacio.',
    practicalExample:
      'Si notas que da un pequeño paso atrás en un sitio ruidoso, ajustas tu distancia de inmediato para que esté cómoda.',
    doAction: 'Prioriza siempre su comodidad visible y ajusta tu distancia con tacto.',
    avoidAction: 'No sobreanalices un gesto aislado ni ignores señales claras de distancia.',
    memoryPhrase: 'Calibrar es escuchar lo que el cuerpo dice sin obligarlo a gritar.',
    sourceType: 'Enseñanza del autor',
    chapterRef: 'Cap. 17',
  },

  // 11. Citas
  {
    id: 'fc-21',
    category: 'Citas',
    title: 'Propón planes con intención y flexibilidad',
    imageUrl: IMG_WALK,
    concept: 'Liderar una propuesta concreta ahorra indecisión mientras respetas sus preferencias.',
    explanation:
      'El clásico "¿qué te apetece hacer?" sin propuesta carga toda la decisión en la otra persona. Sugerir un plan claro con opción abierta resulta cómodo y atractivo.',
    practicalExample:
      '"El jueves abren una terraza genial cerca del río, ¿te apetece tomar algo allí sobre las ocho o prefieres otro plan?"',
    doAction: 'Elige lugares donde se pueda conversar a gusto y pasear si fluye bien.',
    avoidAction: 'No improvises sin rumbo ni impongas horarios sin preguntar su disponibilidad.',
    memoryPhrase: 'Proponer con claridad y escuchar su sí es liderazgo elegante.',
    sourceType: 'Interpretación de la coach',
    chapterRef: 'Cap. 21',
  },
  {
    id: 'fc-22',
    category: 'Citas',
    title: 'Citas con movimiento y experiencia compartida',
    imageUrl: IMG_LOUNGE,
    concept: 'Cambiar de escenario o compartir una actividad ligera rompe la rigidez inicial.',
    explanation:
      'Caminar lado a lado o visitar un rincón curioso reduce la presión del cara a cara fijo y genera temas de conversación espontáneos.',
    practicalExample:
      'Un café de especialidad seguido de un paseo corto por una librería o mirador nocturno.',
    doAction: 'Termina la cita en un punto alto de buena energía, dejando ganas de repetir.',
    avoidAction: 'No alargues artificialmente una cita cuando ambos ya estáis cansados.',
    memoryPhrase: 'Un buen recuerdo compartido vale más que una cena eterna.',
    sourceType: 'Enseñanza del autor',
    chapterRef: 'Cap. 21 y 23',
  },

  // 12. Errores frecuentes
  {
    id: 'fc-23',
    category: 'Errores frecuentes',
    title: 'Evitar la ansiedad por mensaje',
    imageUrl: IMG_STUDIO,
    concept: 'El móvil complementa la vida real; no es un termómetro instantáneo de afecto.',
    explanation:
      'Enviar múltiples mensajes seguidos cuando alguien tarda en responder transmite escasez y presión. La paciencia serena preserva la buena vibra.',
    practicalExample:
      'Mandaste un mensaje ligero y no responde en unas horas: sigues con tu tarde con normalidad sin reclamar atención.',
    doAction: 'Usa los mensajes con brevedad, humor y para acordar encuentros en persona.',
    avoidAction: 'No escribas reproches por tardar en contestar ni vigiles la última conexión.',
    memoryPhrase: 'El silencio entre mensajes también forma parte de la confianza.',
    sourceType: 'Interpretación de la coach',
    chapterRef: 'Cap. 13 y 24',
  },
  {
    id: 'fc-24',
    category: 'Errores frecuentes',
    title: 'Huir de la caricatura rígida',
    imageUrl: IMG_PRESENCE,
    concept: 'Imitar frialdad artificial para "parecer seguro" bloquea la conexión real.',
    explanation:
      'Al estudiar dinámicas sociales, un fallo común es sobreactuar indiferencia o recitar frases aprendidas sin naturalidad. La calidez sincera nunca debilita tu valor.',
    practicalExample:
      'Si te apetece decirle que te lo has pasado genial al despedirte, lo dices con una sonrisa honesta y sin miedo.',
    doAction: 'Integra las ideas poco a poco hasta que suenen completamente a ti.',
    avoidAction: 'No juegues a hacerte el inaccesible para provocar celos o inseguridad.',
    memoryPhrase: 'La técnica solo sirve cuando desaparece y quedas tú.',
    sourceType: 'Enseñanza del autor',
    chapterRef: 'Cap. 13',
  },

  // 13. Fortaleza mental
  {
    id: 'fc-25',
    category: 'Fortaleza mental',
    title: 'Artista en la acción, científico al revisar',
    imageUrl: IMG_PRESENCE,
    concept: 'Disfruta presente durante el encuentro; analiza con calma solo después.',
    explanation:
      'Autoevaluarte mientras conversas mata tu espontaneidad. Separa el momento de vivir del momento de aprender para crecer sin ansiedad.',
    practicalExample:
      'Durante la cita sueltas cualquier guion; al día siguiente anotas una cosa que hiciste genial y una que ajustarás.',
    doAction: 'Enfócate en curiosear sobre la otra persona en lugar de vigilarte a ti mismo.',
    avoidAction: 'No te castigues por un silencio incómodo; todos los tenemos.',
    memoryPhrase: 'Siente cuando actúas, reflexiona cuando descansas.',
    sourceType: 'Enseñanza del autor',
    chapterRef: 'Cap. 20',
  },
  {
    id: 'fc-26',
    category: 'Fortaleza mental',
    title: 'Rechazo como desajuste, no como sentencia',
    imageUrl: IMG_WALK,
    concept: 'Que alguien no sienta chispa contigo habla de compatibilidad, no de tu valor humano.',
    explanation:
      'Igual que a ti no te atrae todo el mundo, es sano y normal no encajar con todas las personas. Aceptar un "no" con elegancia fortalece tu autoestima.',
    practicalExample:
      'Si rechaza una invitación con educación, respondes: "Sin problema, gracias por decírmelo claro. ¡Que tengas una gran semana!"',
    doAction: 'Despídete siempre con elegancia y gratitud por la claridad.',
    avoidAction: 'No insistas, no pidas explicaciones incómodas ni reacciones con orgullo herido.',
    memoryPhrase: 'Un no elegante te acerca a un sí verdaderamente entusiasta.',
    sourceType: 'Conocimiento complementario',
    chapterRef: 'Cap. 7 y 20',
  },

  // 14. Estilo de vida
  {
    id: 'fc-27',
    category: 'Estilo de vida',
    title: 'Construye una vida que te encante habitar',
    imageUrl: IMG_WALK,
    concept: 'Tus hábitos, amigos y proyectos son la base silenciosa de tu atractivo.',
    explanation:
      'Cuando cuidas tu salud, cultivas amistades leales y dedicas tiempo a pasiones reales, llegas a cada cita desde la abundancia y no desde el vacío.',
    practicalExample:
      'Mantienes tus entrenamientos, cenas con amigos y proyectos creativos tengas o no pareja.',
    doAction: 'Agenda cada semana al menos una actividad nueva que te ilusione por sí misma.',
    avoidAction: 'No conviertas buscar pareja en tu único proyecto vital.',
    memoryPhrase: 'Una vida plena atrae sin esfuerzo lo que la escasez persigue.',
    sourceType: 'Enseñanza del autor',
    chapterRef: 'Cap. 21',
  },
  {
    id: 'fc-28',
    category: 'Estilo de vida',
    title: 'Hipótesis evolutivas con mente crítica',
    imageUrl: IMG_STUDIO,
    concept: 'Usa las ideas evolutivas como disparadores de reflexión, nunca como etiquetas rígidas.',
    explanation:
      'La biología y la cultura interactúan de formas complejas. Mantener criterio abierto te permite aprovechar lo útil del libro respetando la individualidad de cada persona.',
    practicalExample:
      'En lugar de asumir lo que "todas las mujeres quieren", escuchas con curiosidad qué valora concretamente la mujer con la que hablas.',
    doAction: 'Combina las claves generales de comunicación con observación real de cada persona.',
    avoidAction: 'No reduzcas a nadie a estereotipos automáticos.',
    memoryPhrase: 'Los mapas orientan; la persona delante de ti siempre es el territorio.',
    sourceType: 'Hipótesis evolutiva (no ley universal)',
    chapterRef: 'Cap. 2 y 3',
  },
];
