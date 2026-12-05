export interface AcademyLesson {
  id: string;
  title: string;
  chapterOrigin: string;
  summary: string;
  example: string;
  exercise: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface AcademyLevel {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  coachIntro: string;
  lessons: AcademyLesson[];
  quiz: QuizQuestion[];
}

export const ACADEMY_LEVELS: AcademyLevel[] = [
  {
    id: 'lvl-1',
    number: 1,
    title: 'Conócete',
    subtitle: 'Identidad, juego interno y punto de partida honesto',
    coachIntro: 'Antes de conquistar a nadie, vamos a asegurarnos de que te gustas tú cuando te miras sin filtros.',
    lessons: [
      {
        id: 'les-1-1',
        title: 'Tu identidad real frente al personaje prestado',
        chapterOrigin: 'Cap. 1 y Cap. 9',
        summary: 'Define tus valores, intereses genuinos y fortalezas para comunicarte desde la congruencia.',
        example: 'Hablar con ilusión sobre tu afición a la cocina o al senderismo conecta mucho más que imitar gustos ajenos.',
        exercise: 'Escribe 3 temas de los que podrías hablar 20 minutos con brillo en los ojos y 3 valores no negociables en tu vida.',
      },
      {
        id: 'les-1-2',
        title: 'Desactivar el miedo exagerado al rechazo',
        chapterOrigin: 'Cap. 7 y Cap. 20',
        summary: 'Reencuadra el rechazo como información neutral de compatibilidad, nunca como un veredicto sobre tu valía.',
        example: 'Recibir un "gracias, hoy prefiero estar con mis amigas" y responder con una sonrisa tranquila demuestra enorme fortaleza.',
        exercise: 'Hoy inicia dos micro-conversaciones cordiales sin objetivo romántico (librería, café, ascensor) solo para soltar el cuerpo.',
      },
      {
        id: 'les-1-3',
        title: 'Artista en acción, científico al revisar',
        chapterOrigin: 'Cap. 20',
        summary: 'Aprende a estar 100% presente durante la interacción y dejar la autoevaluación para después.',
        example: 'Cuando te descubras vigilando tus palabras en una charla, devuelve tu atención a escuchar el tono de la otra persona.',
        exercise: 'Después de tu próxima conversación social, anota 2 aciertos y 1 ajuste concreto en menos de tres líneas.',
      },
    ],
    quiz: [
      {
        id: 'q-1-1',
        question: '¿Cuál es el error más frecuente al intentar construir una personalidad atractiva?',
        options: [
          'Fingir gustos y actitudes ajenas para obtener aprobación rápida',
          'Escuchar con interés genuino lo que cuenta la otra persona',
          'Mantener tus aficiones y amistades activas',
        ],
        correctIndex: 0,
        explanation: 'La incongruencia se percibe al instante; la atracción sostenible nace de una identidad auténtica.',
      },
      {
        id: 'q-1-2',
        question: '¿Qué significa la regla "artista en la acción, científico en la revisión"?',
        options: [
          'Recitar guiones memorizados mientras conversas',
          'Disfrutar presente en la charla y analizar aprendizajes solo después',
          'Evitar reflexionar sobre tus errores',
        ],
        correctIndex: 1,
        explanation: 'Evaluarte en tiempo real te vuelve rígido; la revisión serena posterior acelera tu evolución.',
      },
    ],
  },
  {
    id: 'lvl-2',
    number: 2,
    title: 'Comprende la Atracción',
    subtitle: 'Fórmula VSR, interruptores y criterio crítico',
    coachIntro: 'Vamos a desmontar mitos de película y entender qué enciende de verdad la química entre dos personas.',
    lessons: [
      {
        id: 'les-2-1',
        title: 'Equilibrar Valor y Romance (VSR)',
        chapterOrigin: 'Cap. 5',
        summary: 'Une la seguridad autónoma con la calidez emocional para evitar tanto la frialdad como la complacencia.',
        example: 'Mantienes tus compromisos personales, pero cuando quedáis estás presente, atento y cariñoso.',
        exercise: 'Identifica hacia qué polo tiendes más (¿exceso de complacencia o exceso de distancia?) y practica el polo opuesto esta semana.',
      },
      {
        id: 'les-2-2',
        title: 'Emoción frente a debate puramente lógico',
        chapterOrigin: 'Cap. 4 y Cap. 6',
        summary: 'La atracción nace en experiencias emocionales compartidas —risa, curiosidad, admiración— no en intentar convencer con argumentos.',
        example: 'En vez de debatir qué película es objetivamente mejor, compartes qué escena te puso la piel de gallina.',
        exercise: 'En tu próxima conversación, sustituye al menos dos preguntas informativas por una pregunta sobre sensaciones o recuerdos.',
      },
      {
        id: 'les-2-3',
        title: 'Amabilidad, filtros y límites reales',
        chapterOrigin: 'Cap. 3 y Cap. 12',
        summary: 'Distingue la cortesía habitual del interés recíproco y respeta siempre cualquier límite expresado.',
        example: 'Una sonrisa cordial puede ser simple educación; el interés real se confirma con continuidad, preguntas y ganas de quedar.',
        exercise: 'Observa en tu entorno social qué señales indican verdadera reciprocidad conversacional frente a cortesía breve.',
      },
    ],
    quiz: [
      {
        id: 'q-2-1',
        question: 'Según la ecuación VSR adaptada, ¿qué ocurre si solo muestras Romance sin Valor personal?',
        options: [
          'Se genera una atracción magnética instantánea',
          'Sueles caer en complacencia y perder la chispa de admiración',
          'La otra persona se siente intimidada',
        ],
        correctIndex: 1,
        explanation: 'La calidez necesita acompañarse de criterio propio, autonomía y autoestima para resultar atractiva.',
      },
      {
        id: 'q-2-2',
        question: 'Si una mujer expresa un límite claro o falta de interés, ¿cómo debes interpretarlo?',
        options: [
          'Como un test para insistir más fuerte',
          'Como un límite real que se respeta con elegancia al instante',
          'Como un fallo personal irreversible',
        ],
        correctIndex: 1,
        explanation: 'Un límite nunca es un juego; respetarlo con serenidad refleja madurez y ética.',
      },
    ],
  },
  {
    id: 'lvl-3',
    number: 3,
    title: 'Tu Presencia',
    subtitle: 'Cuerpo, voz nocturna, mirada y cuidado personal',
    coachIntro: 'Antes de abrir la boca ya estás diciendo muchísimo. Vamos a pulir cómo entras en una habitación.',
    lessons: [
      {
        id: 'les-3-1',
        title: 'Postura relajada y respiración profunda',
        chapterOrigin: 'Cap. 18',
        summary: 'Una postura abierta, hombros sueltos y ritmo tranquilo proyectan seguridad sin tensión.',
        example: 'Entrar en un local mirando alrededor con calma en lugar de correr hacia la esquina con el móvil en la mano.',
        exercise: 'Durante 3 minutos hoy, practica caminar un 10% más despacio con la mirada al horizonte y los hombros relajados.',
      },
      {
        id: 'les-3-2',
        title: 'Cadencia vocal y pausas expresivas',
        chapterOrigin: 'Cap. 18',
        summary: 'Modular el tono desde el abdomen y sostener pausas breves eleva tu carisma al hablar.',
        example: 'Grabar una nota de voz de 45 segundos hablando pausado y comparar la seguridad que transmite frente a hablar deprisa.',
        exercise: 'Lee en voz alta una ficha de El Código respirando al final de cada frase y sosteniendo 1 segundo de silencio.',
      },
      {
        id: 'les-3-3',
        title: 'Estilo coherente y primeros detalles',
        chapterOrigin: 'Cap. 10 y Cap. 18',
        summary: 'Higiene cuidada, prendas que te sienten bien y un aroma sutil refuerzan tu confianza interna.',
        example: 'Una camisa limpia de tu talla y calzado cuidado causan mejor impresión que ropa cara mal combinada.',
        exercise: 'Prepara hoy tu "conjunto seguro" para citas: cómodo, limpio y que te haga sentir a gusto nada más ponértelo.',
      },
    ],
    quiz: [
      {
        id: 'q-3-1',
        question: '¿Qué transmite hablar a mucha velocidad sin pausas durante una cita?',
        options: [
          'Dominio absoluto de la conversación',
          'Nerviosismo o miedo a perder la atención',
          'Misterio elegante',
        ],
        correctIndex: 1,
        explanation: 'Un ritmo ligeramente pausado y las pausas tranquilas proyectan aplomo y escucha.',
      },
      {
        id: 'q-3-2',
        question: '¿Cómo es un contacto visual atractivo y cómodo?',
        options: [
          'Fijo sin parpadear para imponer presencia',
          'Evitar mirar a los ojos para parecer discreto',
          'Cálido, relajado y acompañado de expresión natural',
        ],
        correctIndex: 2,
        explanation: 'La mirada serena y cálida comunica presencia real sin generar incomodidad.',
      },
    ],
  },
  {
    id: 'lvl-4',
    number: 4,
    title: 'Aprende a Conversar',
    subtitle: 'Fluidez, historias memorables y escucha activa',
    coachIntro: 'Se acabó quedarse en blanco o hacer entrevistas aburridas. Aquí aprendes a conversar con música.',
    lessons: [
      {
        id: 'les-4-1',
        title: 'Sustituir el interrogatorio por observaciones',
        chapterOrigin: 'Cap. 22 y Cap. 24',
        summary: 'Combina comentarios propios y curiosidad creativa para que la charla fluya en ambas direcciones.',
        example: 'En vez de "¿te gusta viajar?", pruebas: "Tienes pinta de preferir perderte por callejones antes que seguir un tour con bandera".',
        exercise: 'En tu próxima charla, convierte 3 preguntas cerradas en observaciones simpáticas o preguntas abiertas.',
      },
      {
        id: 'les-4-2',
        title: 'Contar historias con hilos múltiples',
        chapterOrigin: 'Cap. 24',
        summary: 'Narra anécdotas breves centradas en la emoción y deja puertas abiertas para que ella enlace con sus vivencias.',
        example: 'Mencionar un concierto improvisado y un café extraño en el mismo relato abre dos caminos naturales de conversación.',
        exercise: 'Prepara 2 historias breves de tu vida (menos de 60 segundos cada una) que muestren humor o curiosidad.',
      },
      {
        id: 'les-4-3',
        title: 'Escucha profunda y memoria de detalles',
        chapterOrigin: 'Cap. 15 y Cap. 23',
        summary: 'Escuchar con atención real y retomar detalles hace que la conversación se sienta única.',
        example: 'Al despedirte, le deseas suerte en la presentación importante que mencionó al principio de la tarde.',
        exercise: 'En tu próxima conversación, guarda el móvil fuera de la vista y recuerda al menos dos detalles concretos que mencione la otra persona.',
      },
    ],
    quiz: [
      {
        id: 'q-4-1',
        question: '¿Qué hace memorable una historia personal en una conversación?',
        options: [
          'Listar fechas, precios y logros con exactitud',
          'Transmitir la emoción vivida, el humor y dejar espacio para conversar',
          'Hablar durante diez minutos sin pausa',
        ],
        correctIndex: 1,
        explanation: 'Las emociones compartidas y el ritmo ágil generan conexión real.',
      },
      {
        id: 'q-4-2',
        question: '¿Cuál es una señal clara de buena escucha activa?',
        options: [
          'Pensar tu siguiente frase ingeniosa mientras ella habla',
          'Retomar con naturalidad un detalle que mencionó antes',
          'Cambiar rápidamente a una historia tuya mejor',
        ],
        correctIndex: 1,
        explanation: 'Recordar y retomar detalles demuestra presencia e interés genuino.',
      },
    ],
  },
  {
    id: 'lvl-5',
    number: 5,
    title: 'El Arte del Coqueteo',
    subtitle: 'Humor pícaro, tensión sana y cumplidos con alma',
    coachIntro: 'Pasar de caer bien a despertar mariposas es un arte sutil. Te enseño a jugar con elegancia.',
    lessons: [
      {
        id: 'les-5-1',
        title: 'Cumplidos de observación fina',
        chapterOrigin: 'Cap. 15',
        summary: 'Elogia rasgos concretos de su personalidad, gusto o energía con total naturalidad.',
        example: '"Tienes una forma muy divertida de fijarte en detalles que casi nadie ve".',
        exercise: 'Practica dar un cumplido honesto y específico (a una amiga, compañera o cita) sin esperar nada a cambio.',
      },
      {
        id: 'les-5-2',
        title: 'Juego ligero y contraste emocional',
        chapterOrigin: 'Cap. 14 y Cap. 16',
        summary: 'Alterna humor desenfadado con momentos de sinceridad serena para crear chispa.',
        example: 'Tras bromear sobre su gusto por el café descafeinado, sonríes más despacio y le preguntas qué le apasiona de verdad.',
        exercise: 'Entrena en el Simulador de Citas de la app una conversación alternando una broma ligera y una pregunta genuina.',
      },
      {
        id: 'les-5-3',
        title: 'Calibrar la respuesta en tiempo real',
        chapterOrigin: 'Cap. 17',
        summary: 'Avanza en complicidad únicamente al compás de su sonrisa, apertura y reciprocidad.',
        example: 'Si ella devuelve la broma y mantiene contacto visual cercano, el juego fluye; si se muestra reservada, bajas el ritmo con elegancia.',
        exercise: 'En cualquier charla social hoy, identifica 2 momentos para acelerar la broma y 1 momento para escuchar en silencio.',
      },
    ],
    quiz: [
      {
        id: 'q-5-1',
        question: '¿Qué diferencia el coqueteo elegante de la incomodidad?',
        options: [
          'Insistir hasta conseguir una reacción',
          'La ligereza, el humor cálido y calibrar siempre la reciprocidad',
          'Hacer cumplidos exagerados sobre el físico nada más empezar',
        ],
        correctIndex: 1,
        explanation: 'El coqueteo sano es un juego compartido donde ambas personas disfrutan y se sienten cómodas.',
      },
      {
        id: 'q-5-2',
        question: '¿Qué cumplido genera mayor conexión genuina?',
        options: [
          'Uno concreto sobre algo único que has observado en su conversación',
          'Una frase genérica sacada de internet',
          'Repetir el mismo halago cinco veces',
        ],
        correctIndex: 0,
        explanation: 'La especificidad demuestra atención real y hace que el halago se sienta auténtico.',
      },
    ],
  },
  {
    id: 'lvl-6',
    number: 6,
    title: 'Las Citas',
    subtitle: 'Diseño del encuentro, VAROSE práctico e intimidad respetuosa',
    coachIntro: 'Una gran cita no depende del presupuesto, sino de la atmósfera que sabes crear.',
    lessons: [
      {
        id: 'les-6-1',
        title: 'Proponer el encuentro con claridad y cero presión',
        chapterOrigin: 'Cap. 21 y Cap. 22',
        summary: 'Sugiere día, plan atractivo y espacio para que ella elija cómodamente.',
        example: '"Esta semana quiero probar una librería-café nueva en el centro. ¿Te apetece venir el jueves por la tarde?"',
        exercise: 'Diseña 3 ideas de primeras citas creativas y económicas en tu propia ciudad.',
      },
      {
        id: 'les-6-2',
        title: 'Crear confort y cercanía natural',
        chapterOrigin: 'Cap. 23',
        summary: 'Pasa de la chispa inicial a la calma compartida respetando siempre tiempos y consentimiento.',
        example: 'Un paseo tranquilo tras el café permite cercanía natural sin la barrera rígida de una mesa.',
        exercise: 'Revisa los 3 ingredientes que hacen que tú te sientas relajado en una cita y planifica incluirlos.',
      },
      {
        id: 'les-6-3',
        title: 'Comunicación elegante entre citas',
        chapterOrigin: 'Cap. 24',
        summary: 'Mantén la sintonía por mensaje con brevedad, humor y sin ansiedad por la inmediatez.',
        example: 'Al día siguiente, un guiño corto sobre algo gracioso de la cita vale mucho más que un chat interminable.',
        exercise: 'Antes de enviar un mensaje largo por nervios, recórtalo a la mitad y deja espacio a la respuesta.',
      },
    ],
    quiz: [
      {
        id: 'q-6-1',
        question: '¿Cuál es la mejor manera de invitar a una primera cita?',
        options: [
          'Preguntar vagamente "a ver cuándo nos vemos algún día"',
          'Proponer un plan concreto, ligero y flexible para que confirme con comodidad',
          'Planificar una cita de seis horas en la primera quedada',
        ],
        correctIndex: 1,
        explanation: 'Una propuesta clara y sin rigidez facilita un sí cómodo y proyecta iniciativa.',
      },
      {
        id: 'q-6-2',
        question: '¿Cuál es la regla innegociable en cualquier paso hacia mayor intimidad?',
        options: [
          'Acelerar para no perder el momento',
          'Reciprocidad clara, calma y consentimiento entusiasta',
          'Esperar que la otra persona adivine lo que quieres',
        ],
        correctIndex: 1,
        explanation: 'La confianza y el deseo crecen cuando ambas personas se sienten completamente respetadas y libres.',
      },
    ],
  },
  {
    id: 'lvl-7',
    number: 7,
    title: 'Domina tu Evolución',
    subtitle: 'Estilo de vida, ética social y crecimiento continuo',
    coachIntro: 'El objetivo final no es solo tener mejores citas; es convertirte en el hombre que admiras cada mañana.',
    lessons: [
      {
        id: 'les-7-1',
        title: 'Tu entorno y círculo social como motor',
        chapterOrigin: 'Cap. 19 y Cap. 21',
        summary: 'Rodéate de amistades leales, planes estimulantes y ambientes donde conocer gente afín sea orgánico.',
        example: 'Apuntarte a un club de fotografía, baile o montaña multiplica amistades reales y conversaciones sin esfuerzo.',
        exercise: 'Elige una actividad presencial grupal que te apasione y agenda tu primera asistencia este mes.',
      },
      {
        id: 'les-7-2',
        title: 'Código ético y huella positiva',
        chapterOrigin: 'Cap. 19',
        summary: 'Honestidad, discreción y respeto dejan una reputación impecable y relaciones más sanas.',
        example: 'Ser claro sobre lo que buscas desde el principio evita malentendidos y genera admiración real.',
        exercise: 'Redacta tu propio código personal de 3 principios irrenunciables en tus relaciones.',
      },
      {
        id: 'les-7-3',
        title: 'Hábito de mejora continua',
        chapterOrigin: 'Cap. 20 y Cap. 24',
        summary: 'Usa el audio en tus paseos, repasa tus fichas clave y celebra cada avance con humildad.',
        example: 'Dedicar 20 minutos de caminata tres veces por semana a escuchar un episodio y aplicar una sola idea.',
        exercise: 'Define tu meta personal de los próximos 30 días en la pestaña "Mi progreso".',
      },
    ],
    quiz: [
      {
        id: 'q-7-1',
        question: '¿Qué consolida a largo plazo todo lo aprendido en SEX CODE?',
        options: [
          'Memorizar frases nuevas cada fin de semana',
          'Un estilo de vida pleno, ética coherente y práctica constante',
          'Aislarse hasta sentirse completamente perfecto',
        ],
        correctIndex: 1,
        explanation: 'El verdadero atractivo es el reflejo natural de una vida cuidada, coherente y respetuosa.',
      },
      {
        id: 'q-7-2',
        question: '¿Por qué es importante ser honesto sobre tus intenciones y discreto?',
        options: [
          'Porque construye respeto propio, confianza mutua y relaciones sanas',
          'Solo para evitar discusiones',
          'No influye en cómo te perciben',
        ],
        correctIndex: 0,
        explanation: 'La integridad personal es el pilar invisible de toda confianza duradera.',
      },
    ],
  },
];
