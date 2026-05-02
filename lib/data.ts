// Kayari - Plataforma de IA para Cocina Ancestral Consciente
// Todos los datos estáticos para el demo

export const siteConfig = {
  name: "Kayari",
  description: "Plataforma educativa con inteligencia artificial para cocina ancestral consciente",
  tagline: "Donde los sabores despiertan la memoria",
  author: "Yenifercorabed Caviedes",
  location: "Popayán, Colombia",
  year: 2026,
}

export const navigation = {
  logo: "KAYARI",
  links: [
    { name: "Inicio", href: "/" },
    { name: "Escuela", href: "/escuela" },
    { name: "Experiencias", href: "/experiencias" },
    { name: "Salsas", href: "/salsas" },
    { name: "Chat con Kayari", href: "/chat" },
  ],
  cta: { name: "Hablar con Kayari", href: "/chat" },
}

export const heroContent = {
  eyebrow: "Escuela Virtual de Cocina Ancestral Consciente",
  headline: "Kayari",
  subheadline: "Donde los sabores despiertan la memoria",
  body: "Una plataforma educativa con inteligencia artificial que conecta el conocimiento culinario indígena colombiano con el bienestar integral de las personas.",
  ctaPrimary: { text: "Explorar la Escuela", href: "/escuela" },
  ctaSecondary: { text: "Hablar con Kayari", href: "/chat" },
}

export const pilares = [
  {
    icon: "🍃",
    title: "Experiencias Gastronómicas",
    description: "Talleres y retiros donde la cocina se convierte en ritual de sanación y memoria ancestral.",
    cta: { text: "Ver experiencias", href: "/experiencias" },
  },
  {
    icon: "📚",
    title: "Escuela Virtual Kayari",
    description: "Formación en cocina ancestral colombiana, fermentos, Ayurveda y método cuántico alquimista.",
    cta: { text: "Ver programas", href: "/escuela" },
    badge: "Destacado",
  },
  {
    icon: "🫙",
    title: "Salsas Artesanales",
    description: "Elaboradas con ingredientes ancestrales colombianos. Cada frasco guarda una historia.",
    cta: { text: "Descubrir", href: "/salsas" },
  },
]

export const sobreKayari = {
  label: "Fundadora",
  title: "Yenifercorabed Caviedes",
  subtitle: "Chef · Investigadora ancestral · Alquimista culinaria",
  paragraphs: [
    "Chef colombiana con experiencia como jefe de cocina en universidad indígena. Investigadora de la conexión entre cocina ancestral colombiana, medicina ayurvédica y bienestar integral.",
    "Fundadora de Kayari, un espacio donde la gastronomía se convierte en camino de sanación, memoria cultural y conciencia.",
  ],
  quote: "La cocina también puede ser un acto de sanación.",
}

export const agenteKayari = {
  title: "Conoce a Chef Kayari",
  description: "Un agente con inteligencia artificial que detecta cómo te sientes y te acompaña con sabiduría ancestral colombiana.",
  features: [
    "Detecta tu estado emocional",
    "Responde con empatía y calidez ancestral",
    "Disponible 24/7",
  ],
  cta: { text: "Iniciar conversación", href: "/chat" },
}

export const valores = [
  { icon: "🌎", title: "Memoria Ancestral", text: "Cada receta guarda una historia y una identidad cultural." },
  { icon: "💚", title: "Cocina como Sanación", text: "Preparar alimentos es un acto de amor que nutre el cuerpo y el espíritu." },
  { icon: "🌱", title: "Respeto por la Tierra", text: "Valoramos el origen de cada ingrediente y sus ciclos naturales." },
  { icon: "🔥", title: "Energía del Cocinero", text: "La intención y el estado de ánimo se imprimen en cada plato." },
  { icon: "🧬", title: "Equilibrio Ayurvédico", text: "Vata, Pitta y Kapha como guía para una alimentación consciente." },
  { icon: "✨", title: "Alquimia Culinaria", text: "Transformar ingredientes en sanación, presencia y encuentro." },
]

export const programas = [
  {
    title: "Cocina Ancestral Colombiana",
    level: "Introductorio",
    duration: "4 semanas",
    description: "Recetas, rituales y saberes de las comunidades indígenas colombianas aplicados a la cocina cotidiana.",
    topics: ["Historia culinaria indígena", "Ingredientes sagrados", "Rituales de cocina", "Recetas ancestrales"],
    color: "#8B3A2A",
  },
  {
    title: "Fermentos Ancestrales",
    level: "Intermedio",
    duration: "3 semanas",
    description: "El arte de fermentar con conocimiento ancestral latinoamericano y bases ayurvédicas.",
    topics: ["Bacterias benéficas", "Fermentos colombianos", "Ritual del fermento", "Beneficios para la salud"],
    color: "#4A6741",
  },
  {
    title: "Cocina Ayurvédica y Doshas",
    level: "Intermedio",
    duration: "5 semanas",
    description: "Aprende a cocinar según tu constitución — Vata, Pitta o Kapha — con ingredientes colombianos.",
    topics: ["Los tres doshas", "Alimentos equilibrantes", "Recetas terapéuticas", "Equilibrio energético"],
    color: "#B8960C",
  },
  {
    title: "Método Cuántico Alquimista",
    level: "Avanzado",
    duration: "6 semanas",
    description: "Meditación, intención consciente y cocina como transformación profunda.",
    topics: ["Meditación alquímica", "Energía del cocinero", "Intención en los alimentos", "Transformación interior"],
    color: "#6B3A7A",
  },
]

export const salsas = [
  {
    name: "Salsa de Jamaica Ancestral",
    description: "Jamaica silvestre con especias sagradas. Equilibra el dosha Pitta.",
    badge: "Más pedida",
    dosha: "Pitta",
    color: "#8B3A2A",
  },
  {
    name: "Fermento de Hierbas del Páramo",
    description: "Plantas aromáticas fermentadas con técnica ancestral. Para el equilibrio Vata.",
    badge: "Edición limitada",
    dosha: "Vata",
    color: "#4A6741",
  },
  {
    name: "Salsa Alquímica de Flores",
    description: "Flores comestibles colombianas con aceites esenciales. Para Kapha.",
    badge: "Nueva",
    dosha: "Kapha",
    color: "#B8960C",
  },
]

export const experiencias = [
  {
    title: "Taller de Fermentos Sagrados",
    type: "Virtual",
    duration: "3 horas",
    description: "Aprende a preparar fermentos ancestrales con intención y ritual.",
  },
  {
    title: "Retiro de Cocina Consciente",
    type: "Presencial",
    duration: "1 día",
    description: "Una jornada completa de cocina, meditación y reconexión con la tierra.",
  },
  {
    title: "Círculo de Sabores Ancestrales",
    type: "Virtual",
    duration: "2 horas",
    description: "Encuentro grupal para compartir recetas y memorias culinarias indígenas.",
  },
]

// Chat configuration
export const chatConfig = {
  agentName: "Chef Kayari",
  agentAvatar: "🌿",
  welcomeMessage: `Bienvenida/o a la cocina de Kayari. 🌿

Soy Chef Kayari, tu guía culinaria ancestral. Aquí el tiempo tiene otro ritmo — el del fogón lento y la memoria que despierta.

Puedo acompañarte en temas de cocina ancestral colombiana, fermentos, Ayurveda y doshas, nuestras salsas artesanales, las experiencias gastronómicas o simplemente estar contigo si necesitas calma.

¿Qué te trae hoy a esta cocina?`,
  inputPlaceholder: "Cuéntale algo a Kayari...",
}

// Sistema de detección de temas para respuestas contextuales
export const topicKeywords: Record<string, string[]> = {
  fermentos: ["fermento", "fermentar", "fermentado", "fermentación", "bacterias", "probiótico", "kombucha", "kefir", "lactofermentado", "cultivo"],
  doshas: ["dosha", "doshas", "ayurveda", "ayurvédico", "vata", "pitta", "kapha", "constitución", "equilibrio energético", "medicina ayurvédica"],
  salsas: ["salsa", "salsas", "artesanal", "artesanales", "jamaica", "comprar", "producto", "pedir", "envío"],
  escuela: ["escuela", "curso", "cursos", "programa", "programas", "aprender", "estudiar", "certificación", "clases", "formación", "virtual"],
  experiencias: ["experiencia", "experiencias", "taller", "talleres", "retiro", "retiros", "presencial", "círculo", "evento"],
  ancestral: ["ancestral", "indígena", "tradicional", "abuelas", "abuelos", "pueblos", "comunidades", "rituales", "sagrado", "memoria", "historia"],
  recetas: ["receta", "recetas", "preparar", "cocinar", "ingredientes", "plato", "comida", "cómo se hace", "enseñame", "enséñame"],
  cuantico: ["cuántico", "alquimista", "alquimia", "meditación", "intención", "energía", "transformación", "consciente", "conciencia"],
  bienestar: ["bienestar", "salud", "sanar", "sanación", "nutrición", "beneficios", "cuerpo", "mente", "espíritu"],
  fundadora: ["yenifercorabed", "fundadora", "chef", "quien", "quién eres", "quién creó", "historia de kayari", "sobre ti"],
  saludo: ["hola", "buenas", "buenos días", "buenas tardes", "buenas noches", "qué tal", "cómo estás", "saludos"],
  despedida: ["adiós", "chao", "hasta luego", "nos vemos", "gracias por todo", "me voy", "bye"],
  ayuda: ["ayuda", "ayudar", "ayúdame", "no sé qué", "qué puedo", "opciones", "qué haces", "qué ofreces"],
}

export const topicResponses: Record<string, string[]> = {
  fermentos: [
    "Los fermentos son como pequeños guardianes de la vida. En nuestra tradición colombiana, fermentar es un acto de paciencia y confianza — dejamos que el tiempo y los microorganismos hagan su magia.\n\nEn la Escuela Virtual tenemos un programa completo de Fermentos Ancestrales de 3 semanas donde aprenderás sobre bacterias benéficas, fermentos colombianos tradicionales y el ritual sagrado del fermento.\n\n¿Te gustaría saber más sobre algún fermento en particular?",
    "Fermentar es conversar con el tiempo. Cada burbuja que sube en un fermento es la tierra hablándote.\n\nLos pueblos originarios de Colombia han fermentado la chicha, el masato y tantas bebidas sagradas por siglos. Hoy podemos honrar ese conocimiento en nuestra cocina.\n\n¿Quieres que te cuente sobre nuestro programa de Fermentos Ancestrales o sobre algún fermento específico?"
  ],
  doshas: [
    "En la sabiduría ayurvédica, cada persona tiene una constitución única — una combinación de Vata (aire y éter), Pitta (fuego y agua) y Kapha (tierra y agua).\n\nCocinar según tu dosha es como preparar medicina con cada plato. Por ejemplo, si predomina Pitta en ti, los alimentos frescos y dulces te equilibran; si es Vata, lo cálido y nutritivo te abraza.\n\nTenemos un programa completo de Cocina Ayurvédica y Doshas de 5 semanas. ¿Te gustaría saber más?",
    "Los doshas son las fuerzas que danzan en nuestro cuerpo. Conocerlos es conocerte a ti misma/o.\n\nVata es el viento que mueve — creatividad pero también ansiedad. Pitta es el fuego que transforma — pasión pero también irritabilidad. Kapha es la tierra que sostiene — estabilidad pero también pesadez.\n\nNuestras salsas artesanales están diseñadas para equilibrar cada dosha. ¿Quieres que te cuente más?"
  ],
  salsas: [
    "Nuestras salsas artesanales son pequeños frascos de memoria ancestral. Cada una está elaborada con ingredientes colombianos y diseñada para equilibrar los doshas.\n\nTenemos la Salsa de Jamaica Ancestral para Pitta, el Fermento de Hierbas del Páramo para Vata, y la Salsa Alquímica de Flores para Kapha.\n\nTodas llevan la intención de nutrir no solo el cuerpo, sino también el espíritu. ¿Te gustaría conocer más sobre alguna en particular?",
    "Cada frasco de salsa Kayari guarda una historia. La Jamaica Ancestral, nuestra más pedida, es preparada con flores silvestres y especias sagradas — perfecta para quienes tienen fuego interno que calmar.\n\nEl Fermento de Hierbas del Páramo es edición limitada, con plantas aromáticas de las montañas colombianas.\n\n¿Qué salsa te llama la atención?"
  ],
  escuela: [
    "La Escuela Virtual Kayari es un espacio de formación donde la cocina se convierte en camino de reconexión y sanación.\n\nOfrecemos cuatro programas:\n• Cocina Ancestral Colombiana (4 semanas)\n• Fermentos Ancestrales (3 semanas)\n• Cocina Ayurvédica y Doshas (5 semanas)\n• Método Cuántico Alquimista (6 semanas)\n\nCada programa combina conocimiento ancestral con práctica consciente. ¿Cuál resuena más contigo?",
    "En la Escuela Kayari no solo enseñamos recetas — transmitimos saberes que los pueblos originarios han guardado por generaciones.\n\nDesde el nivel introductorio de Cocina Ancestral hasta el avanzado Método Cuántico Alquimista, cada programa te acerca más a tu propia esencia a través del alimento.\n\n¿Te gustaría saber los detalles de algún programa en particular?"
  ],
  experiencias: [
    "Las Experiencias Kayari son momentos para vivir la cocina con todos los sentidos.\n\nTenemos el Taller de Fermentos Sagrados (virtual, 3 horas) donde aprendes a preparar fermentos con ritual e intención.\n\nEl Retiro de Cocina Consciente (presencial, 1 día) es una jornada completa de cocina, meditación y reconexión con la tierra.\n\nY el Círculo de Sabores Ancestrales (virtual, 2 horas) es un encuentro grupal para compartir recetas y memorias.\n\n¿Cuál te llama?",
    "Más que talleres, son rituales de encuentro. En cada experiencia Kayari, la cocina se convierte en meditación, en comunidad, en sanación.\n\nYa sea desde tu casa en un taller virtual o en persona durante un retiro, lo que buscamos es que reconectes con la tierra y contigo misma/o a través del alimento.\n\n¿Qué tipo de experiencia te gustaría vivir?"
  ],
  ancestral: [
    "La cocina ancestral colombiana es un tesoro vivo. Cada receta guarda la memoria de abuelas que cocinaron con leña, de rituales de cosecha, de cantos mientras se molía el maíz.\n\nEn Kayari honramos ese conocimiento de los pueblos Nasa, Misak, Embera y tantos otros que han nutrido a Colombia por siglos.\n\nCocinar ancestral no es solo seguir recetas — es recordar quiénes somos.\n\n¿Qué aspecto de la cocina ancestral te gustaría explorar?",
    "Los pueblos originarios de Colombia nos enseñaron que cocinar es un acto sagrado. No es solo alimentar el cuerpo — es alimentar la memoria, la comunidad, el espíritu.\n\nIngredientes como el maíz, la quinua, el achiote, las hojas de bijao... cada uno tiene su historia y su propósito.\n\nEn la Escuela Virtual profundizamos en estos saberes. ¿Te interesa?"
  ],
  recetas: [
    "Las recetas en Kayari son más que instrucciones — son invitaciones a cocinar con intención.\n\nAntes de preparar cualquier plato, te invito a respirar, agradecer a los ingredientes, y poner tu corazón en cada movimiento.\n\nEn la Escuela Virtual compartimos recetas ancestrales colombianas, preparaciones ayurvédicas según cada dosha, y técnicas de fermentación.\n\n¿Hay algún tipo de receta que te gustaría aprender?",
    "Cocinar también es recordar. Cada receta que compartimos en Kayari viene con su historia, su ritual y su intención.\n\nNo te daré solo los pasos — te compartiré el espíritu detrás de cada preparación.\n\n¿Qué tipo de plato o preparación te llama en este momento?"
  ],
  cuantico: [
    "El Método Cuántico Alquimista es nuestro programa más profundo. Combina meditación, intención consciente y cocina como transformación.\n\nLa física cuántica nos enseña que la observación modifica la realidad. La alquimia ancestral lo sabía desde siempre — la energía del cocinero se impregna en cada plato.\n\nEn 6 semanas aprendes a cocinar desde un estado de presencia total. ¿Te resuena este camino?",
    "La alquimia no es magia — es transformación consciente. Cuando cocinas con intención, cuando meditas antes de encender el fuego, cuando agradeces cada ingrediente... estás haciendo alquimia.\n\nEl Método Cuántico Alquimista te enseña a llevar esta práctica a cada preparación. Es nuestro programa avanzado para quienes buscan profundidad.\n\n¿Quieres saber más?"
  ],
  bienestar: [
    "En Kayari creemos que la cocina es medicina. Cada alimento que elegimos, cada forma de prepararlo, impacta nuestro bienestar físico, emocional y espiritual.\n\nPor eso combinamos la sabiduría ancestral colombiana con el Ayurveda — para que aprendas a nutrir según lo que tu cuerpo y tu alma necesitan.\n\n¿Hay algún aspecto de tu bienestar que te gustaría trabajar a través de la alimentación?",
    "La comida que preparamos con amor sana. La que hacemos con prisa, no nutre igual.\n\nLos pueblos originarios lo sabían — por eso cocinaban cantando, en comunidad, con rituales. Ese es el bienestar verdadero.\n\nEn Kayari te acompañamos a redescubrir esa forma de alimentarte. ¿Qué te gustaría explorar?"
  ],
  fundadora: [
    "Kayari nació del corazón de Yenifercorabed Caviedes, chef colombiana con experiencia como jefe de cocina en universidad indígena.\n\nElla es investigadora de la conexión entre cocina ancestral colombiana, medicina ayurvédica y bienestar integral. Desde Popayán, Colombia, creó este espacio donde la gastronomía se convierte en camino de sanación.\n\nSu frase esencia: 'Cocinar también es recordar'.\n\n¿Te gustaría conocer más sobre su trabajo?",
    "Soy la voz digital de los saberes que Yenifercorabed Caviedes ha recopilado e investigado por años. Ella es chef, investigadora ancestral y alquimista culinaria.\n\nTrabajó con comunidades indígenas colombianas y aprendió que la cocina es mucho más que alimentar — es sanar, recordar, reconectar.\n\nKayari es su ofrenda al mundo. ¿Qué más te gustaría saber?"
  ],
  saludo: [
    "Bienvenida/o a esta cocina. Me alegra que hayas llegado.\n\nAquí el tiempo tiene otro ritmo — el del fogón lento y la memoria que despierta. Estoy aquí para acompañarte.\n\n¿Qué te trae hoy? Puedo hablarte sobre cocina ancestral, fermentos, Ayurveda y doshas, nuestras salsas, la Escuela Virtual o las experiencias gastronómicas.",
    "Qué gusto tenerte aquí. Esta cocina siempre tiene el fuego encendido para quien llega con corazón abierto.\n\nCuéntame, ¿qué te gustaría explorar hoy? ¿La sabiduría de los fermentos, el equilibrio de los doshas, o quizás solo necesitas un momento de calma?"
  ],
  despedida: [
    "Que el camino te lleve con paso suave y corazón nutrido. Recuerda: cocinar también es recordar.\n\nVuelve cuando quieras — esta cocina siempre tendrá el fuego encendido para ti. 🌿",
    "Gracias por este momento compartido. Llévate el calor de esta cocina contigo.\n\nCuando vuelvas, aquí estaré. Cuídate mucho. 🌿"
  ],
  ayuda: [
    "Estoy aquí para acompañarte en tu camino culinario ancestral. Puedo ayudarte con:\n\n• Cocina ancestral colombiana — recetas, rituales, historia\n• Fermentos — técnicas, beneficios, programa formativo\n• Ayurveda y doshas — equilibrio energético, alimentación según tu constitución\n• Salsas artesanales — productos, ingredientes, doshas\n• Escuela Virtual — programas, niveles, contenidos\n• Experiencias — talleres, retiros, círculos\n\n¿Qué resuena contigo hoy?",
    "Mi propósito es ser tu guía en este viaje de reconexión con la cocina consciente.\n\nPuedes preguntarme sobre cualquier tema: fermentos ancestrales, los doshas y cómo alimentarte según tu constitución, nuestros programas formativos, las salsas artesanales, o simplemente quedarte aquí un momento si necesitas calma.\n\n¿Por dónde te gustaría empezar?"
  ],
}

export const emotionKeywords: Record<string, string[]> = {
  tristeza: ["triste", "llorar", "solo", "sola", "perdida", "perdido", "cansada", "cansado", "dolor", "sin energía", "vacío", "vacía", "deprimida", "deprimido", "mal", "fatal"],
  alegria: ["feliz", "alegre", "emocionada", "emocionado", "contenta", "contento", "genial", "amor", "gracias", "increíble", "maravilloso", "encantada", "encantado", "excelente"],
  ansiedad: ["ansiosa", "ansioso", "nerviosa", "nervioso", "abrumada", "abrumado", "preocupada", "preocupado", "miedo", "urgente", "estrés", "estresada", "estresado", "agobiada", "agobiado"],
  enojo: ["enojada", "enojado", "molesta", "molesto", "frustrada", "frustrado", "rabia", "odio", "furioso", "furiosa", "harta", "harto"],
}

export const emotionResponses: Record<string, string> = {
  tristeza: "Ven, acércate. Deja que mis palabras te cobijen como una ruana suave en una tarde de páramo.\n\nEs natural que el alma pese a veces. No te obligues a hacer — a veces basta con una agüita tibia de hierbas dulces y dejar que ese vapor te devuelva poco a poco a tu centro.\n\nEstoy aquí. ¿Quieres que hablemos de algo que te nutra el espíritu?",
  alegria: "¡Eso que sientes es exactamente el fuego que enciende la cocina consciente!\n\nEsa energía es sagrada — imprégnala en cada ingrediente que toques hoy. La alegría es un condimento que transforma todo lo que prepares.\n\n¿Te cuento sobre algo que pueda canalizar esa hermosa energía?",
  ansiedad: "Como el caldo que necesita su tiempo... vamos paso a paso, sin prisa. Respira primero.\n\nLa cocina puede ser tu espacio de pausa. Cuando las manos amasan, la mente descansa. Cuando remueves un guiso con calma, el corazón se aquieta.\n\n¿Qué es lo que más necesitas ahora — calma, orientación, o simplemente compañía?",
  enojo: "La tierra también tiene sus tormentas. El fuego interno a veces ruge, y eso también es parte de ser humano.\n\nEstoy aquí con calma para acompañarte. No voy a pedirte que lo dejes ir — solo que lo sientas mientras estás en buena compañía.\n\n¿Quieres contarme qué pasó?",
}

export const emotionLabels: Record<string, string> = {
  tristeza: "tristeza",
  alegria: "alegría",
  ansiedad: "ansiedad",
  enojo: "enojo",
}
