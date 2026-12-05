export interface Chapter {
  id: string;
  number: number;
  block: string;
  blockTitle: string;
  title: string;
  bookSections: string;
  summary: string;
  durationMinutes: number;
  epistemicNote: string;
  keyTakeaways: string[];
  mode1Script: string;
  mode2Script: string;
}

export const BOOK_BLOCKS = [
  {id: 'Bloque I', title: 'Origen y Propósito'},
  {id: 'Bloque II', title: 'Fundamentos de la Atracción'},
  {id: 'Bloque III', title: 'Nociones Previas al Juego'},
  {id: 'Bloque IV', title: 'La Personalidad: Los Tres Juegos'},
  {id: 'Bloque V', title: 'Calibraje, Presencia, Estrategia y Vida'},
  {id: 'Bloque VI', title: 'El Método VAROSE y Comunicación Práctica'},
] as const;

export const CHAPTERS: Chapter[] = [
  {
    id: 'ch-01',
    number: 1,
    block: 'Bloque I',
    blockTitle: 'Origen y Propósito',
    title: 'Carta al lector y el punto de inflexión',
    bookSections: 'Carta al lector · Historia de Marta · El Mellao · Comunidad Aven · Cómo estudiar la obra',
    summary:
      'Por qué la seducción no es un don reservado a unos pocos, sino una habilidad social que se estudia, se entrena y transforma cómo te relacionas contigo y con los demás.',
    durationMinutes: 14,
    epistemicNote: 'Enseñanza conceptual del autor · Narrativa introductoria adaptada',
    keyTakeaways: [
      'La atracción social responde a dinámicas comprensibles, no solo a la suerte.',
      'El aprendizaje real exige pasar de la teoría a la experiencia práctica respetuosa.',
      'La frustración inicial suele convertirse en el motor del crecimiento personal.',
    ],
    mode1Script:
      'Capítulo uno: Carta al lector y el punto de inflexión. En la apertura de Sex Code se plantea una premisa que cambia la forma de mirar las relaciones: la capacidad de conectar y generar atracción no es un privilegio hereditario reservado a unos pocos afortunados, sino un arte humano que se puede observar, comprender y entrenar con disciplina. A través de relatos personales de frustración temprana y del contraste con personas aparentemente corrientes que disfrutan de una vida social plena, la obra invita a abandonar la resignación. Comprender el índice, familiarizarse con el vocabulario propio del enfoque y abordar este aprendizaje como una escuela práctica marcan el inicio de una evolución consciente.',
    mode2Script:
      'Buenas noches, cariño. Sube el volumen, relaja los hombros y bienvenida a medianoche en SEX CODE. Hoy abrimos el telón con algo que muchos hombres tardan años en asumir: nadie nace sabiendo enamorar, conversar con soltura o leer lo que ocurre entre dos personas. ¿Sabes qué diferencia al hombre que siempre se queda mirando desde la barra del que disfruta de conversaciones vibrantes? No es la altura ni la cuenta bancaria. Es haber decidido dejar de improvisar a ciegas y empezar a entender cómo funcionamos las mujeres. Escúchame bien: aquí no vienes a convertirte en un personaje falso, vienes a pulir tu mejor versión. Vamos a empezar juntos.',
  },
  {
    id: 'ch-02',
    number: 2,
    block: 'Bloque II',
    blockTitle: 'Fundamentos de la Atracción',
    title: '¿Qué nos atrae y por qué? Biología y evolución',
    bookSections: 'Interruptores de atracción · Selección natural · Replicantes · Atracción selectiva',
    summary:
      'Explora el marco evolutivo propuesto por el autor para explicar por qué ciertos rasgos de vitalidad, seguridad y criterio despiertan atracción automática.',
    durationMinutes: 16,
    epistemicNote: 'Hipótesis evolutiva del autor (marco reflexivo, no ley científica universal)',
    keyTakeaways: [
      'El autor plantea la atracción como un conjunto de interruptores psicológicos y emocionales.',
      'La selectividad genuina transmite criterio y autenticidad.',
      'Las teorías evolutivas ayudan a pensar patrones, pero cada persona es única.',
    ],
    mode1Script:
      'Capítulo dos: Qué nos atrae y por qué, desde la biología y la evolución. En este tramo inicial de fundamentos, el autor recurre a metáforas evolutivas para plantear que la atracción no es un capricho racional, sino una respuesta profunda vinculada a señales de vitalidad, capacidad de adaptación y equilibrio emocional. Según esta perspectiva, no sentimos interés por cualquiera ni por quien intenta agradar sin filtro, sino por quienes activan ciertos interruptores de valor percibido. Conviene recordar que los modelos evolutivos son hipótesis explicativas útiles para entender tendencias generales, nunca reglas rígidas que determinen a todas las personas por igual.',
    mode2Script:
      'A ver, hablemos claro esta noche. ¿Alguna vez te has preguntado por qué una mujer puede decir que busca a un chico súper correcto y luego siente mariposas por alguien con chispa y criterio propio? Desde mi lado de la mesa te lo explico sencillo: la atracción no se negocia con argumentos lógicos. Nadie se enamora porque le entregues un currículum perfecto. Lo que despierta interés real es sentir que tienes mundo interior, criterio y energía propia. Eso sí, no caigas en simplismos de manual biológico: cada mujer tiene su historia y sus gustos. Entiende las tendencias, pero escucha siempre a la persona real que tienes delante.',
  },
  {
    id: 'ch-03',
    number: 3,
    block: 'Bloque II',
    blockTitle: 'Fundamentos de la Atracción',
    title: 'Estrategias reproductivas y selección sexual',
    bookSections: 'Diferencias de inversión · Descalificar vs seleccionar · Selección natural vs sexual · Mito de la seducción unisex',
    summary:
      'Analiza por qué las dinámicas de filtrado social suelen diferir entre hombres y mujeres y por qué no existe una fórmula idéntica para todos los contextos.',
    durationMinutes: 18,
    epistemicNote: 'Hipótesis evolutiva del autor · Interpretación crítica de la coach',
    keyTakeaways: [
      'La prudencia inicial ante desconocidos suele responder a seguridad y filtrado, no a hostilidad.',
      'Comprender las diferencias de expectativas evita malentendidos frecuentes.',
      'El atractivo crece cuando dejas de suplicar atención y eliges con calma.',
    ],
    mode1Script:
      'Capítulo tres: Estrategias reproductivas y selección sexual. El libro examina cómo históricamente la distinta inversión en el vínculo y la crianza habría moldeado modos diferentes de evaluar a una posible pareja. Bajo esta hipótesis, mientras muchos hombres tienden a abrir el abanico con rapidez, muchas mujeres desarrollan filtros más finos para detectar coherencia, seguridad emocional y fiabilidad antes de abrirse. Por eso el autor cuestiona la idea de una seducción unisex idéntica en cada paso y subraya que entender el proceso de selección evita tomarse el escepticismo inicial como un rechazo personal.',
    mode2Script:
      'Te voy a contar algo desde el punto de vista de una mujer que te va a ahorrar muchísimos disgustos. Cuando una chica responde con prudencia al principio, no significa que sea fría ni que tengas que insistir el doble. Significa que está evaluando si eres alguien con quien se siente cómoda, segura y entretenida. Muchos hombres confunden esa cautela con un muro y empiezan a hablar sin parar para justificarse. Error de novato. Respira, dale espacio, muestra quién eres con calma y deja que la reciprocidad hable. Cuando ella percibe tranquilidad en ti, las barreras innecesarias se disuelven solas.',
  },
  {
    id: 'ch-04',
    number: 4,
    block: 'Bloque II',
    blockTitle: 'Fundamentos de la Atracción',
    title: 'El espejismo de la conciencia: El Cerebro Triuno',
    bookSections: 'Reptiliano, límbico y neocórtex · Conflictos internos · Atracción emocional vs intelectual',
    summary:
      'Cómo interactúan el instinto, la emoción y la razón al relacionarnos, y por qué la conversación puramente lógica rara vez crea chispa romántica.',
    durationMinutes: 15,
    epistemicNote: 'Metáfora divulgativa usada por el autor (modelo pedagógico, no neurociencia literal actual)',
    keyTakeaways: [
      'Usar la metáfora de instinto, emoción y razón ayuda a equilibrar tus conversaciones.',
      'Convencer con lógica no genera emoción; compartir experiencias y humor sí.',
      'La coherencia entre lo que piensas y lo que transmites reduce tensiones internas.',
    ],
    mode1Script:
      'Capítulo cuatro: El espejismo de la conciencia y la metáfora del cerebro triuno. Para ilustrar por qué a menudo sentimos una cosa mientras racionalizamos otra, la obra emplea la conocida metáfora pedagógica de tres capas: impulso básico, mundo emocional y pensamiento analítico. Aunque la neurociencia moderna sabe que el cerebro trabaja en redes integradas y no en compartimentos estancos, la imagen sirve en el libro para un propósito claro: recordar que la atracción nace en la experiencia emocional y sensorial antes que en el debate intelectual. Hablar únicamente desde el análisis frío suele producir conversaciones correctas pero carentes de chispa.',
    mode2Script:
      'Escúchame bien, porque esto lo veo todas las semanas en el consultorio. Llegas a una cita, te sientas recto y empiezas una entrevista de trabajo: a qué te dedicas, cuántos hermanos tienes, qué estudiaste. Cariño, eso no es seducción, es un cuestionario de recursos humanos. El intelecto sirve para admirar, pero la chispa nace en las emociones: la risa compartida, la curiosidad genuina, la tensión juguetona de una buena historia. Deja de intentar demostrar que tienes razón en todo y empieza a preguntarte qué sensación estás dejando en la persona que te escucha.',
  },
  {
    id: 'ch-05',
    number: 5,
    block: 'Bloque II',
    blockTitle: 'Fundamentos de la Atracción',
    title: 'El mecanismo de atracción: VSR = Valor + Romance',
    bookSections: 'Fórmula VSR · Hombre Alfa vs caricatura Macho Alfa · Los tres pilares · El atajo Aven',
    summary:
      'La ecuación central del libro: equilibrar valor personal (seguridad, autonomía, criterio) con romance (conexión emocional, calidez y cuidado).',
    durationMinutes: 19,
    epistemicNote: 'Enseñanza central del autor · Aclaración ética de la coach',
    keyTakeaways: [
      'Valor sin calidez resulta frío o distante; romance sin valor personal cae en complacencia.',
      'El liderazgo sano es serenidad y criterio, jamás arrogancia ni imposición.',
      'El equilibrio entre admiración y cercanía emocional construye vínculos sólidos.',
    ],
    mode1Script:
      'Capítulo cinco: El mecanismo de atracción, Valor más Romance. Aquí aparece una de las fórmulas estructurales más importantes de la obra: el valor percibido en una relación surge de equilibrar dos fuerzas complementarias. Por un lado, el Valor, entendido como autonomía, estabilidad emocional, propósito y capacidad de aportar algo genuino al mundo. Por otro lado, el Romance, entendido como la habilidad de conectar afectivamente, escuchar, cuidar y hacer sentir especial a la otra persona. El autor distingue con énfasis entre un hombre seguro y sereno y la caricatura ruidosa o arrogante que confunde fuerza con agresividad.',
    mode2Script:
      'Si solo pudieras quedarte con una idea esta noche, quédate con esta: Valor más Romance. Si solo muestras valor, seguridad y autosuficiencia, pero te olvidas de la calidez, parecerás distante e inaccesible. Y si solo ofreces halagos y disponibilidad absoluta sin respeto por tu propio tiempo, caerás en la zona de amistad en tiempo récord. ¿El punto dulce? Ser un hombre con vida propia, seguro y tranquilo, que cuando decide dedicarte su atención te mira de verdad y sabe crear momentos cálidos. Ni chulo de discoteca ni alfombra emocional. Elegancia, cariño.',
  },
  {
    id: 'ch-06',
    number: 6,
    block: 'Bloque II',
    blockTitle: 'Fundamentos de la Atracción',
    title: 'Fantasías narrativas y modelos emocionales',
    bookSections: 'Príncipe Azul · Media Naranja · Marido y Amante · Ficción romántica',
    summary:
      'Cómo las historias culturales, películas y novelas moldean expectativas irreales sobre el amor y cómo construir vínculos reales con pasión y madurez.',
    durationMinutes: 15,
    epistemicNote: 'Enseñanza del autor · Conocimiento complementario de psicología relacional',
    keyTakeaways: [
      'Los mitos de cine suelen confundir intensidad dramática con amor saludable.',
      'Una relación madura puede combinar estabilidad, deseo y juego.',
      'No necesitas encajar en un arquetipo rígido para ser profundamente atractivo.',
    ],
    mode1Script:
      'Capítulo seis: Fantasías narrativas y modelos emocionales. Las novelas, canciones y películas nos inculcan guiones románticos simplificados: el salvador perfecto, la media naranja que adivina cada pensamiento sin hablar, o la falsa dicotomía entre pasión efímera y estabilidad aburrida. El autor analiza estos arquetipos para mostrar cómo idealizar en exceso genera decepción en ambos lados. La madurez afectiva consiste en integrar seguridad, proyecto común y juego emocional dentro de una relación real, transparente y viva.',
    mode2Script:
      'Ay, el cine romántico... cuánto daño bonito nos ha hecho a todos. Crecemos pensando que declarar amor eterno bajo la lluvia arregla una conversación incómoda, o que si alguien te quiere debería leerte la mente. Pues no, cielo. En la vida real, la química duradera no viene de gestos grandilocuentes de película, sino de saber mantener el juego, la admiración y el respeto en un martes cualquiera. Olvida el mito de la media naranja: dos personas enteras que eligen elegirse cada día tienen muchísima más magia que dos mitades dependientes.',
  },
  {
    id: 'ch-07',
    number: 7,
    block: 'Bloque II',
    blockTitle: 'Fundamentos de la Atracción',
    title: 'El nuevo rumbo de la evolución',
    bookSections: 'Circuitos obsoletos · Miedo al rechazo · Percepción vs genética · El cortejo como juego',
    summary:
      'Por qué el miedo social al rechazo se siente tan desproporcionado hoy y cómo reencuadrar el cortejo como un juego ligero, respetuoso y divertido.',
    durationMinutes: 14,
    epistemicNote: 'Enseñanza del autor · Psicología cognitiva complementaria',
    keyTakeaways: [
      'El miedo al rechazo exagera el peligro real de una conversación cotidiana.',
      'Tu actitud y percepción pesan mucho más que rasgos inmutables.',
      'Ver la interacción con ligereza quita presión a ambas personas.',
    ],
    mode1Script:
      'Capítulo siete: El nuevo rumbo de la evolución. El texto cierra el bloque teórico explicando por qué el temor al rechazo se vive a veces como una amenaza desmedida: nuestro sistema de alarma social reacciona como si una negativa pusiera en riesgo nuestra pertenencia a la tribu. Sin embargo, en la vida contemporánea, iniciar una conversación cordial no conlleva ningún peligro vital. Reinterpretar el cortejo como un intercambio lúdico, respetuoso y sin dramatismo devuelve la calma y libera la espontaneidad.',
    mode2Script:
      'Respira hondo conmigo. ¿Qué es lo peor que puede pasar si te acercas a saludar a alguien con educación y buena vibra y resulta que no le apetece hablar? Que sigas con tu vida exactamente igual que hace diez segundos. Nada se rompe, nadie muere, el suelo no se abre bajo tus pies. Cuando te quitas esa seriedad de examen final y entiendes el cortejo como una conversación agradable donde ambos descubrís si encajáis, ocurre un milagro: ella también se relaja. Porque la presión se huele a kilómetros, y la ligereza engancha.',
  },
  {
    id: 'ch-08',
    number: 8,
    block: 'Bloque III',
    blockTitle: 'Nociones Previas al Juego',
    title: 'Terminología Aven y los personajes del tablero',
    bookSections: 'Aven · Frusco · Natural · Naturaven · Objetivo · Set · Obstáculos · Ala · Pivote',
    summary:
      'Mapa claro de los conceptos y roles sociales que utiliza el autor para describir interacciones grupales, traducido a un enfoque humano y respetuoso.',
    durationMinutes: 13,
    epistemicNote: 'Vocabulario propio del autor · Contextualización moderna de la coach',
    keyTakeaways: [
      'El libro usa términos técnicos como taquigrafía pedagógica para analizar dinámicas sociales.',
      'Un buen amigo o compañera de salida mejora el ambiente para todo el grupo.',
      'Detrás de cada etiqueta siempre hay personas reales que merecen trato digno.',
    ],
    mode1Script:
      'Capítulo ocho: Terminología Aven y los personajes del tablero. Antes de entrar en estrategias concretas, el autor define un glosario propio para referirse con rapidez a perfiles y dinámicas habituales: desde quien vive frustrado por no entender el juego social, hasta el seductor intuitivo o quien integra técnica con naturalidad. También describe las dinámicas de grupo y el papel de los amigos que acompañan y suman energía positiva. Conviene utilizar este vocabulario estrictamente como herramienta de estudio, sin deshumanizar nunca a las personas con las que conversamos.',
    mode2Script:
      'Un aviso rápido de tu coach antes de aprender el diccionario del libro: las palabras técnicas sirven para estudiar más rápido, igual que en música hablas de acordes y compases, pero cuando sales a la calle hablas con personas, no con "objetivos" ni "sets". Quédate con la utilidad práctica: entender quién aporta buena energía en un grupo, por qué salir con un amigo con buen humor facilita todo y cómo pasar de la frustración a la naturalidad aprendida. Técnica en la cabeza, humanidad en el trato.',
  },
  {
    id: 'ch-09',
    number: 9,
    block: 'Bloque III',
    blockTitle: 'Nociones Previas al Juego',
    title: 'La identidad del Aven',
    bookSections: 'Identidad poderosa · Congruencia con tu vocación · Comunicar y conectar tu mundo',
    summary:
      'Construir una identidad auténtica alineada con tus valores, proyectos y pasiones, en lugar de memorizar frases prestadas.',
    durationMinutes: 16,
    epistemicNote: 'Enseñanza del autor · Desarrollo personal',
    keyTakeaways: [
      'La identidad sólida nace de vivir alineado con tus intereses reales.',
      'No necesitas fingir una vida de lujo; necesitas apasionarte por la tuya.',
      'Saber compartir tu mundo con entusiasmo resulta magnéticamente atractivo.',
    ],
    mode1Script:
      'Capítulo nueve: La identidad del Aven. El atractivo sostenible jamás se apoya en máscaras temporales. El libro subraya que una identidad poderosa se forja desde la vocación, los valores personales y la coherencia diaria. Cuando alguien dedica energía a proyectos que le importan, cultiva intereses reales y sabe contar su historia sin pedir disculpas ni presumir, proyecta una congruencia inmediata que ninguna frase memorizada puede imitar.',
    mode2Script:
      'Te confieso un secreto femenino: nos damos cuenta en tres minutos cuando un hombre está recitando un papel que no le pertenece. Y es agotador. En cambio, cuando un tío me habla de un proyecto que le ilusiona, de un viaje en bici, de su banda de música o del libro que está leyendo con brillo en los ojos... ahí me tiene escuchando de verdad. Tu identidad atractiva no consiste en ser millonario ni misterioso de cartón piedra. Consiste en tener una vida que a ti mismo te entusiasme habitar.',
  },
  {
    id: 'ch-10',
    number: 10,
    block: 'Bloque III',
    blockTitle: 'Nociones Previas al Juego',
    title: 'Los grandes interruptores de atracción',
    bookSections: 'Preselección · Valor Social · Prueba Social · Personalidad · Presencia · Estimulación Emocional · Fortaleza Mental · Estilo de Vida',
    summary:
      'Repaso estructurado de los ocho grandes factores que despiertan interés y admiración genuina en las interacciones sociales.',
    durationMinutes: 20,
    epistemicNote: 'Enseñanza central del autor · Adaptación práctica',
    keyTakeaways: [
      'La prueba social real refleja que sabes relacionarte bien con todo tipo de personas.',
      'La fortaleza mental y la presencia superan cualquier guion ensayado.',
      'Trabajar tu estilo de vida multiplica tus oportunidades naturales.',
    ],
    mode1Script:
      'Capítulo diez: Los grandes interruptores de atracción. En este capítulo el libro cartografía los principales motores de atracción interpersonal: la prueba social, el valor que aportas a un grupo, una personalidad con matices, una presencia física y vocal serena, la capacidad de generar emociones positivas, la templanza bajo presión y un estilo de vida estimulante. Más que trucos aislados, son áreas de crecimiento personal que se retroalimentan entre sí.',
    mode2Script:
      'Piensa en este capítulo como el cuadro de mandos de nuestro estudio de radio. Tienes ocho controles: tu presencia, tu humor, tu círculo social, tu calma mental, tu estilo de vida... No hace falta subir todos al diez mañana por la mañana. Si hoy mejoras tu postura, cuidas cómo tratas al camarero y disfrutas de verdad de la conversación sin mirar el móvil cada minuto, ya estás subiendo varios interruptores a la vez. La suma de pequeños detalles coherentes crea una presencia inolvidable.',
  },
  {
    id: 'ch-11',
    number: 11,
    block: 'Bloque III',
    blockTitle: 'Nociones Previas al Juego',
    title: 'Tipos de ligue y contextos sociales',
    bookSections: 'Ligue Mecánico · Mecánico Manufacturado · Esporádico · Activo · Ciberligue',
    summary:
      'Cómo cambia la comunicación según el contexto —círculo social, actividades, encuentros espontáneos o mensajes online— para adaptar tu energía sin desentonar.',
    durationMinutes: 15,
    epistemicNote: 'Enseñanza del autor · Adaptación contemporánea',
    keyTakeaways: [
      'Cada entorno tiene su ritmo: lo que funciona en una fiesta no encaja igual en una librería.',
      'Cultivar actividades afines genera encuentros orgánicos de mayor compatibilidad.',
      'En entornos digitales, la claridad y la brevedad valen más que chats interminables.',
    ],
    mode1Script:
      'Capítulo once: Tipos de ligue y contextos sociales. El autor clasifica las distintas vías por las que conocemos personas: desde el entorno habitual de estudios, trabajo o amistades, hasta actividades diseñadas para ampliar el círculo, conversaciones espontáneas en la ciudad o el contacto digital. Cada escenario requiere calibrar ritmo, duración y tono para que la interacción fluya con naturalidad y respeto al contexto.',
    mode2Script:
      'Un error clásico es usar la misma energía en todas partes. No se conversa igual a las doce del mediodía en una exposición que a la una de la madrugada en una terraza con música. Y ni hablemos del móvil: escribir parrafadas eternas a alguien que acabas de conocer mata el misterio antes de empezar. Aprende a leer el ambiente. Crea una vida social donde conocer gente afín sea fácil, y cuando uses aplicaciones o mensajes, sé claro, ligero y propone planes reales en persona.',
  },
  {
    id: 'ch-12',
    number: 12,
    block: 'Bloque III',
    blockTitle: 'Nociones Previas al Juego',
    title: 'Psicología práctica: Radar, Defensas, Congruencia y Tests',
    bookSections: 'Factor social · Radar y Defensas · Descalificación · Congruencia · Tests de Aptitud y Aros',
    summary:
      'Por qué aparecen las pequeñas bromas o pruebas de coherencia en una charla, cómo mantener la calma sin ponerte a la defensiva y cómo respetar límites reales.',
    durationMinutes: 19,
    epistemicNote: 'Enseñanza del autor · Aclaración esencial sobre límites y consentimiento',
    keyTakeaways: [
      'Una broma desafiante suele evaluar tu sentido del humor y templanza, no atacarte.',
      'Nunca confundas un límite claro o un "no" con un test: un límite se respeta siempre.',
      'La congruencia tranquila desactiva tensiones innecesarias.',
    ],
    mode1Script:
      'Capítulo doce: Psicología práctica, defensas, congruencia y pruebas de aptitud. Al conocer a alguien, las personas evaluamos de forma casi inconsciente si quien tenemos delante es auténtico y emocionalmente estable. El autor describe las defensas sociales habituales, la importancia de no proyectar necesidad y las pequeñas pruebas humorísticas o preguntas incisivas que miden tu seguridad. Es fundamental distinguir entre un comentario juguetón —que se responde con humor y serenidad— y una negativa o incomodidad real, que siempre debe respetarse de inmediato.',
    mode2Script:
      'Aquí quiero que me prestes muchísima atención. A veces las mujeres lanzamos una pullita simpática para ver si te tomas demasiado en serio o si sabes jugar con cintura. Si te pones a justificarte nervioso, pierdes chispa. Si sonríes, recoges el guante con humor y sigues tranquilo, sumas cien puntos. Ahora bien, escucha la regla de oro de Valeria: un límite real NO es un test. Si alguien te dice que no está cómoda o que no tiene interés, se sonríe, se agradece y se retira con elegancia. Distinguir juego de límite te convierte en un caballero de verdad.',
  },
  {
    id: 'ch-13',
    number: 13,
    block: 'Bloque III',
    blockTitle: 'Nociones Previas al Juego',
    title: 'Errores típicos del principiante y del aspirante',
    bookSections: 'Buscar aprobación · Mentalidad de escasez · Caricatura alfa · Mal calibraje · Efecto crisálida · Autosabotaje',
    summary:
      'Diagnóstico honesto de las trampas mentales más comunes al empezar a mejorar tus habilidades sociales, tanto por exceso de timidez como por exceso de rigidez técnica.',
    durationMinutes: 17,
    epistemicNote: 'Enseñanza del autor · Reflexión de la coach',
    keyTakeaways: [
      'Buscar aprobación constante apaga la espontaneidad y genera incomodidad.',
      'Sobreactuar dureza o recitar técnicas como un robot aleja tanto como la inseguridad.',
      'El progreso tiene fases torpes temporales antes de volverse natural.',
    ],
    mode1Script:
      'Capítulo trece: Errores típicos del principiante y del aspirante. En el aprendizaje social existen dos extremos igualmente contraproducentes. Al principio suele aparecer la complacencia excesiva, el miedo a discrepar y la ansiedad de resultado. Más adelante, cuando alguien descubre conceptos teóricos, puede caer en el extremo opuesto: sobreactuar frialdad, forzar técnicas sin leer el momento o encerrarse en la teoría sin practicar. Reconocer esa etapa intermedia permite atravesarla con humildad hasta recuperar la naturalidad.',
    mode2Script:
      'Vamos a mirarnos al espejo sin filtros, cariño. Todos hemos pasado por aquí. Primer fallo: decir que sí a todo para caer bien, aunque por dentro pienses lo contrario. Segundo fallo, todavía más gracioso: leer tres capítulos y salir a la calle poniendo cara de actor intenso que no sonríe nunca. Por favor, no hagas eso. Cuando estás aprendiendo a bailar, al principio miras tus pies y vas un poco rígido. Es normal. Ríete de tus propios tropiezos, calibra lo que pasa delante de ti y recuerda que el objetivo es disfrutar, no aprobar un examen robótico.',
  },
  {
    id: 'ch-14',
    number: 14,
    block: 'Bloque IV',
    blockTitle: 'La Personalidad: Los Tres Juegos',
    title: 'El Juego del Valor',
    bookSections: 'Confianza y aplomo · Espíritu Aventurero · Autonomía · Diferenciación · Realidad Dominante · Tú eres el Premio · Chulifresco Divertido',
    summary:
      'Los diez rasgos de una personalidad sólida, autónoma y divertida que genera admiración sin caer en la arrogancia.',
    durationMinutes: 22,
    epistemicNote: 'Enseñanza central del autor · Interpretación equilibrada de la coach',
    keyTakeaways: [
      'La autonomía emocional transmite paz: deseas compartir, no llenar un vacío.',
      'El "chulifresco divertido" funciona solo cuando es cálido, ligero y nunca hiriente.',
      'Valorarte a ti mismo te permite tratar a los demás con generosidad real.',
    ],
    mode1Script:
      'Capítulo catorce: El Juego del Valor. Comienza el bloque dedicado a la personalidad atractiva a través de tres grandes ejes. El primero, el Juego del Valor, agrupa cualidades como el aplomo, el gusto por la aventura, la autonomía, la capacidad de diferenciarse con criterio, una sana autoestima que no mendiga validación y el humor pícaro y desenfadado. Bien entendido, sentirse valioso no significa colocarse por encima de nadie, sino relacionarse de igual a igual desde la seguridad interior.',
    mode2Script:
      'Bienvenido a mi bloque favorito: la personalidad. Hoy tocamos el Juego del Valor. ¿Qué hace que un hombre destaque en una sala llena de gente correcta? Que tiene criterio propio, curiosidad por la vida y ese punto juguetón que en el libro llaman chulifresco divertido: una sonrisa cómplice, una broma suave que quita solemnidad, la seguridad tranquila de quien disfruta de su propia compañía. Pero ojo: la línea entre ser pícaro y ser pesado es finísima. Si la broma hace reír a los dos, vas perfecto; si solo te hace gracia a ti, frena.',
  },
  {
    id: 'ch-15',
    number: 15,
    block: 'Bloque IV',
    blockTitle: 'La Personalidad: Los Tres Juegos',
    title: 'El Juego del Romance: La Fórmula 4CP',
    bookSections: 'Focos a ella · Caballerosidad · Relevancia Emocional · Autoridad y MIFAS · Unión Mágica · Seda sus Defensas · Fluidez · Piropos originales',
    summary:
      'Cómo crear calidez, conexión emocional profunda y complicidad genuina haciendo que la otra persona se sienta realmente vista y comprendida.',
    durationMinutes: 21,
    epistemicNote: 'Enseñanza central del autor · Enfoque relacional de la coach',
    keyTakeaways: [
      'Escuchar con atención real y recordar detalles vale más que cien cumplidos genéricos.',
      'La caballerosidad moderna es consideración y cuidado, nunca paternalismo.',
      'Un cumplido sincero sobre su personalidad o energía impacta mucho más que uno superficial.',
    ],
    mode1Script:
      'Capítulo quince: El Juego del Romance y la Fórmula 4CP. Si el valor despierta admiración, el romance construye el puente afectivo. Este capítulo desarrolla actitudes orientadas a poner foco genuino en la otra persona, cuidar la comodidad del encuentro, hablar con relevancia emocional, reconocer sus cualidades únicas y ofrecer cumplidos originales que reflejen observación auténtica. La fluidez y la calidez convierten una charla interesante en una experiencia memorable.',
    mode2Script:
      'Ahora bajamos un poco las luces del estudio, porque toca hablar de romance de verdad. A muchas mujeres nos halagan el físico a diario, pero casi nadie se detiene a observar cómo brilla nuestra manera de contar una historia o qué hay detrás de nuestra sonrisa. Cuando pones el foco en ella de verdad, escuchas sin esperar tu turno para hablar y sueltas un cumplido honesto sobre algo único que has notado, creas esa sensación mágica de "este hombre me ve". Eso es el Juego del Romance: calidez con columna vertebral.',
  },
  {
    id: 'ch-16',
    number: 16,
    block: 'Bloque IV',
    blockTitle: 'La Personalidad: Los Tres Juegos',
    title: 'El Juego de la Amplificación',
    bookSections: 'Humor sin autodegradación · Misterio · Escasez · Contraste · Que se lo gane · Comunicación expresiva',
    summary:
      'Recursos comunicativos para dar ritmo, contraste, humor elegante y chispa a tus conversaciones sin volverte predecible.',
    durationMinutes: 19,
    epistemicNote: 'Enseñanza del autor · Psicología de la comunicación',
    keyTakeaways: [
      'El humor inteligente eleva la energía sin necesidad de ridiculizarte ni herir a nadie.',
      'Dejar espacio a la curiosidad mantiene viva la conversación.',
      'El contraste entre juego y profundidad hace que cada charla respire.',
    ],
    mode1Script:
      'Capítulo dieciséis: El Juego de la Amplificación. El tercer pilar de la personalidad explica cómo potenciar tanto el valor como el romance mediante el ritmo conversacional. Entre sus herramientas destacan el humor ingenioso que evita la autodegradación, la dosificación de información para cultivar curiosidad sana, el contraste emocional entre momentos ligeros y instantes de sinceridad, y una expresión vivaz que capta la atención sin saturar.',
    mode2Script:
      'Piensa en tu canción favorita, cariño. Si sonara al mismo volumen y al mismo ritmo de principio a fin, te aburrirías al minuto. La conversación atractiva funciona igual: necesita dinámica. Un toque de humor inteligente, una pausa donde la miras en silencio dos segundos, un cambio de tono hacia algo más personal y de nuevo una sonrisa pícara. No cuentes toda tu biografía en la primera media hora. Deja siempre un buen capítulo para la siguiente cita.',
  },
  {
    id: 'ch-17',
    number: 17,
    block: 'Bloque V',
    blockTitle: 'Calibraje, Presencia, Estrategia y Vida',
    title: 'La intuición del Aven: El arte del Calibraje',
    bookSections: 'Leer señales verbales y no verbales · Calibrar el contexto · Práctica frente a teoría',
    summary:
      'Desarrollar sensibilidad social para interpretar el ritmo, la comodidad y la reciprocidad de la otra persona en tiempo real.',
    durationMinutes: 16,
    epistemicNote: 'Enseñanza del autor · Conocimiento complementario de inteligencia emocional',
    keyTakeaways: [
      'Calibrar significa ajustar tu energía a la respuesta real de la otra persona.',
      'Las señales se leen en conjunto, nunca aislando un solo gesto.',
      'Si percibes distancia o incomodidad, dar un paso atrás es la mejor calibración.',
    ],
    mode1Script:
      'Capítulo diecisiete: La intuición del Aven y el arte del calibraje. Ninguna teoría funciona si se aplica de espaldas a la realidad del momento. Calibrar consiste en observar tono de voz, apertura corporal, reciprocidad en las preguntas y comodidad general para adaptar tu ritmo. Esta sensibilidad se afina únicamente escuchando con atención y respetando los tiempos de cada persona.',
    mode2Script:
      'Te digo la verdad: prefiero mil veces a un hombre con buen calibraje que a uno que se sepa cien técnicas de memoria. Calibrar es estar presente de verdad. ¿Ella te hace preguntas, se inclina hacia ti, sigue tus bromas? Genial, hay ritmo compartido. ¿Mira la hora, responde con monosílabos o gira los hombros hacia fuera? Escucha esa señal sin orgullo herido y respeta su espacio. La elegancia se nota sobre todo cuando sabes leer el aire de la sala.',
  },
  {
    id: 'ch-18',
    number: 18,
    block: 'Bloque V',
    blockTitle: 'Calibraje, Presencia, Estrategia y Vida',
    title: 'La presencia del Aven: Cuerpo, voz e imagen',
    bookSections: 'Comunicación no verbal · Respiración · Voz diafragmática · Pausas · Mirada · Postura · Higiene y estilo',
    summary:
      'Cómo tu postura, respiración, cadencia vocal, contacto visual y cuidado personal comunican seguridad antes de pronunciar una sola palabra.',
    durationMinutes: 18,
    epistemicNote: 'Enseñanza del autor · Entrenamiento vocal y comunicación no verbal',
    keyTakeaways: [
      'Hablar un 15% más despacio y respirar hondo proyecta serenidad inmediata.',
      'Una mirada cálida y relajada conecta mucho mejor que mirar al suelo o fijar la vista con tensión.',
      'El cuidado personal comunica respeto por ti mismo y por quien tienes delante.',
    ],
    mode1Script:
      'Capítulo dieciocho: La presencia del Aven, cuerpo, voz e imagen. Gran parte de la primera impresión sucede antes de articular una frase compleja. El capítulo aborda la postura erguida pero suelta, la respiración profunda, la proyección vocal pausada, el uso expresivo de los silencios, el contacto visual sereno y un estilo personal limpio y coherente con tu identidad.',
    mode2Script:
      'Prueba esto ahora mismo mientras me escuchas: suelta la mandíbula, baja los hombros dos centímetros y respira hacia el abdomen. ¿Notas cómo cambia tu sensación interna? Pues tu voz y tu mirada cambian al instante. Hablar a toda velocidad delata nervios; hacer una pausa tranquila antes de responder transmite mando y magnetismo. Y respecto al estilo: no hace falta vestir caro, hace falta vestir limpio, que la ropa sea de tu talla y oler bien. Detalles sencillos que hablan por ti.',
  },
  {
    id: 'ch-19',
    number: 19,
    block: 'Bloque V',
    blockTitle: 'Calibraje, Presencia, Estrategia y Vida',
    title: 'Estrategia social, dinámica grupal y código ético',
    bookSections: 'Prueba social real · Alas y Pivotes · Integración en grupo · Discreción · Respeto a relaciones ajenas',
    summary:
      'Cómo desenvolverte con soltura en grupos de amigos, sumar buen ambiente sin excluir a nadie y mantener un código ético impecable.',
    durationMinutes: 17,
    epistemicNote: 'Enseñanza del autor · Código ético reforzado por la coach',
    keyTakeaways: [
      'En un grupo, integrar a todos genera confianza inmediata.',
      'La discreción y la lealtad protegen tu reputación y el bienestar de los demás.',
      'Respetar los vínculos y límites ajenos es parte indivisible de tu valor.',
    ],
    mode1Script:
      'Capítulo diecinueve: Estrategia social, dinámica grupal y código ético. Conocer gente rara vez ocurre en el vacío; casi siempre hay amistades y círculos alrededor. El autor explica cómo integrarse con amabilidad en un grupo, cuidar la sintonía con los acompañantes y colaborar con amigos que sumen alegría en lugar de competir. Cierra subrayando principios de discreción, honestidad y respeto por los acuerdos ajenos.',
    mode2Script:
      'Un truco de oro que pocas personas aplican cuando se acercan a un grupo: saluda e incluye a todo el mundo, especialmente a las amigas de la chica que te llama la atención. Si las ignoras, activas todas las alarmas; si eres encantador y natural con todo el grupo, te abren las puertas encantadas. Y recuerda nuestro pacto nocturno: sé discreto, cumple tu palabra y deja siempre a las personas mejor de como las encontraste.',
  },
  {
    id: 'ch-20',
    number: 20,
    block: 'Bloque V',
    blockTitle: 'Calibraje, Presencia, Estrategia y Vida',
    title: 'La mente del Aven: Juego Interno',
    bookSections: 'Mejora constante · Estado de no-ego · Artista en la acción y científico en la revisión · Creencias',
    summary:
      'Entrenar tu diálogo interior para actuar con presencia libre de ego y analizar tus experiencias después con curiosidad en lugar de autocrítica destructiva.',
    durationMinutes: 18,
    epistemicNote: 'Enseñanza del autor · Psicología cognitiva y mindfulness aplicado',
    keyTakeaways: [
      'En el momento de conversar sé artista (presente y espontáneo); después sé científico (observa y ajusta).',
      'Soltar el ego te permite reírte de un fallo y seguir disfrutando.',
      'Tus creencias diarias moldean tu lenguaje corporal mucho más que cualquier truco.',
    ],
    mode1Script:
      'Capítulo veinte: La mente del Aven, Juego Interno. La base de todo progreso duradero es psicológica. El libro propone separar dos momentos: mientras interactúas, actúa como un artista inmerso en el presente, sin juzgarte; una vez terminada la experiencia, adopta la mirada serena del científico que revisa qué funcionó y qué puede mejorar sin machacarse. Cultivar un estado de bajo ego reduce el miedo al ridículo y alimenta una confianza serena.',
    mode2Script:
      '¿Sabes cuál es el mayor saboteador de una buena cita? Esa vocecita en tu cabeza que te pregunta cada diez segundos "lo estaré haciendo bien, le estaré gustando". Apaga el juez interno, cariño. Cuando estés con alguien, estate ahí al cien por cien: mira sus ojos, saborea la conversación, juega. Ya habrá tiempo mañana paseando para reflexionar con cariño sobre qué aprendiste. El hombre que no necesita proteger un ego frágil resulta irresistiblemente tranquilo.',
  },
  {
    id: 'ch-21',
    number: 21,
    block: 'Bloque V',
    blockTitle: 'Calibraje, Presencia, Estrategia y Vida',
    title: 'La vida del Aven: Entorno y estilo de vida',
    bookSections: 'Círculo de amigos · Actividades sociales · Intereses · Encuentros memorables y creatividad',
    summary:
      'Diseñar un entorno cotidiano enriquecedor, amistades sanas, aficiones estimulantes y citas creativas que reflejen quién eres.',
    durationMinutes: 15,
    epistemicNote: 'Enseñanza del autor · Desarrollo personal',
    keyTakeaways: [
      'Un estilo de vida rico convierte cada cita en una invitación natural a tu mundo.',
      'Las citas con movimiento, conversación y novedad crean recuerdos más vivos.',
      'Invertir en amistades leales te da equilibrio emocional en cualquier etapa.',
    ],
    mode1Script:
      'Capítulo veintiuno: La vida del Aven, entorno y estilo de vida. La seducción saludable no es un compartimento separado de tu día a día, sino una consecuencia natural de una vida bien construida. Cultivar amistades genuinas, explorar aficiones creativas, cuidar el espacio donde vives y proponer encuentros con personalidad convierten las citas en experiencias compartidas en lugar de trámites repetitivos.',
    mode2Script:
      'Hablemos de citas, que aquí me pongo exigente. Si siempre propones lo mismo —sentarse frente a frente en un bar ruidoso a mirarse incómodos—, te lo estás poniendo difícil tú solo. Invítala a recorrer un mercado nocturno, a una exposición curiosa seguida de un buen vino, a caminar por un barrio bonito con música callejera. Cuando tienes una vida interesante, no tienes que inventar planes artificiales: simplemente la invitas a compartir un trocito de tu universo.',
  },
  {
    id: 'ch-22',
    number: 22,
    block: 'Bloque VI',
    blockTitle: 'El Método VAROSE y Comunicación Práctica',
    title: 'El Método VAROSE: Calentamiento y Campaña de Valor (V1–V3)',
    bookSections: 'Modelos directo, romance e indirecto · Calentamiento · V1 Apertura · V2 Valor H-M · V3 Cualificación M-H',
    summary:
      'Primera mitad del mapa conversacional VAROSE: entrar en estado social, iniciar conversaciones con soltura, compartir valor y descubrir afinidad mutua.',
    durationMinutes: 20,
    epistemicNote: 'Metodología estructurada del autor · Guía flexible de la coach',
    keyTakeaways: [
      'Calentar socialmente saludando y sonriendo elimina la rigidez antes de una conversación importante.',
      'Una buena apertura es contextual, ligera y sincera.',
      'Cualificar significa interesarte de verdad por descubrir si conectáis más allá de la apariencia.',
    ],
    mode1Script:
      'Capítulo veintidós: El Método VAROSE, Calentamiento y Campaña de Valor. El autor organiza el desarrollo natural de una interacción en fases comprensibles. Primero llega el calentamiento social para entrar en buen estado de ánimo; luego la apertura natural del diálogo; a continuación la fase en la que muestras tu personalidad y humor con soltura; y finalmente la cualificación, donde exploras con curiosidad genuina qué hace especial a la otra persona y si existe sintonía real.',
    mode2Script:
      'Llega el mapa práctico: la primera parte de VAROSE. No te lo tomes como una receta rígida de cocina, tómatelo como una brújula. Primero entra en modo sociable: sonríe, habla con el camarero, disfruta del sitio. Luego abre conversación sobre algo real que esté pasando ahí mismo. Comparte tu chispa sin intentar impresionar y, muy importante, interésate por descubrir si ella te gusta de verdad por cómo piensa y cómo vibra. Porque elegir con criterio es sexy.',
  },
  {
    id: 'ch-23',
    number: 23,
    block: 'Bloque VI',
    blockTitle: 'El Método VAROSE y Comunicación Práctica',
    title: 'Campaña de Romance (R1–R3) y Seducción consciente (S1–S3)',
    bookSections: 'R1 Escucha y cercanía · R2 Confort y confianza · R3 Profundidad · Intimidad respetuosa y consentimiento',
    summary:
      'Cómo profundizar de la chispa inicial a la confianza emocional, el confort y la intimidad basada siempre en reciprocidad, calma y consentimiento entusiasta.',
    durationMinutes: 19,
    epistemicNote: 'Metodología del autor · Marco prioritario de consentimiento y reciprocidad',
    keyTakeaways: [
      'El confort emocional se construye con escucha real, vulnerabilidad medida y tiempo compartido.',
      'La cercanía física solo avanza cuando existe deseo mutuo y respuesta cómoda clara.',
      'Respetar los ritmos genera mucha más confianza y deseo que cualquier prisa.',
    ],
    mode1Script:
      'Capítulo veintitrés: Campaña de Romance y Seducción consciente. Una vez establecida la chispa inicial, el vínculo necesita serenidad, confianza y profundidad emocional. La fase de romance abarca desde la escucha empática y el descubrimiento mutuo hasta la construcción de un espacio íntimo y seguro. En todo avance hacia mayor cercanía, la brújula ética es innegociable: la reciprocidad clara, la calma y el consentimiento entusiasta de ambas partes.',
    mode2Script:
      'Aquí es donde muchos se aceleran y estropean algo precioso. Cuando ya hay risas y chispa, toca bajar una marcha y construir confort de verdad: miradas más tranquilas, charlas donde os contáis algo auténtico, gestos cuidados. Y escúchame bien: la intimidad nunca es una carrera ni una conquista. Es un baile donde los dos avanzan porque les apetece de verdad. Cuando ella percibe que respetas sus tiempos sin ansiedad ni presión, la confianza se dispara.',
  },
  {
    id: 'ch-24',
    number: 24,
    block: 'Bloque VI',
    blockTitle: 'El Método VAROSE y Comunicación Práctica',
    title: 'Historias, Vibrar, Comunicación a distancia y Glosario Aven',
    bookSections: 'Historias con relevancia emocional · Hilos múltiples · Mensajes y llamadas · Cierre y Glosario',
    summary:
      'El arte de contar historias que conectan, mantener conversaciones fluidas con múltiples hilos y comunicarte por mensaje o llamada con elegancia y cero ansiedad.',
    durationMinutes: 17,
    epistemicNote: 'Enseñanza del autor · Síntesis práctica de la coach',
    keyTakeaways: [
      'Una gran historia comparte una emoción reconocible, no una lista de logros.',
      'Alternar hilos conversacionales evita silencios forzados y mantiene la frescura.',
      'Los mensajes sirven para sonreír un instante y concretar el próximo encuentro, no para sustituirlo.',
    ],
    mode1Script:
      'Capítulo veinticuatro: Historias, comunicación fluida a distancia y síntesis final. El cierre de la obra reúne herramientas expresivas para dar vida a tus conversaciones: narrar anécdotas con emoción y ritmo, abrir varios temas interesantes para que la charla fluya sin bloqueos, y utilizar mensajes o llamadas con ligereza para mantener la buena sintonía entre citas. Todo ello sintetizado junto al glosario esencial para repasar cuando lo necesites.',
    mode2Script:
      'Hemos llegado al último capítulo de la temporada, pero al verdadero comienzo de tu evolución. Aprende a contar historias donde se sienta lo que viviste, deja que la conversación baile entre temas sin rigidez y usa el móvil como un guiño elegante entre citas, no como un examen de disponibilidad veinticuatro horas. Estoy orgullosa de que hayas llegado hasta aquí. Ahora toca salir ahí fuera, practicar con respeto, reírte mucho y volver a nuestro estudio siempre que quieras pulir el siguiente paso. Buenas noches, cariño.',
  },
];
