// Datos del test de fortalezas + lógica de cálculo. Sin React, reutilizable.

export const C = {
  bg: "#F3F3F1",       // off-white con un poco de gris
  surface: "#FFFFFF",  // tarjetas blancas
  surface2: "#ECEBE6", // tracks de barras
  line: "#E4E2DC",     // bordes
  ink: "#1B1A1F",      // texto principal (negro suave)
  dim: "#59574F",      // subtexto gris fuerte
  faint: "#9C9A90",    // detalles tenues
  gold: "#A8842B",     // dorado para acentos
  goldSoft: "#8A6C1F", // dorado para texto/palabras
};

export const DOMAINS = {
  eje: { name: "Ejecución", stone: "Tanzanita", color: "#8E6FC9", blurb: "Hacer que las cosas pasen." },
  inf: { name: "Influencia", stone: "Turmalina", color: "#D45F84", blurb: "Mover, persuadir, tomar el mando." },
  rel: { name: "Relaciones", stone: "Esmeralda", color: "#1F9E72", blurb: "Unir y sostener al equipo." },
  est: { name: "Estrategia", stone: "Zafiro", color: "#3F72CE", blurb: "Analizar, idear y trazar el camino." },
};

export const TALENTS = [
  { id: "enfoque", dom: "eje", name: "Enfoque",
    items: ["Cuando empiezo algo, me cuesta dejarlo a medias hasta terminarlo.",
            "Trabajo mejor cuando tengo metas claras y sé qué priorizar.",
            "Me concentro fácil aunque haya distracciones alrededor."],
    desc: "Defines prioridades y diriges tu energía a lo que de verdad importa, sin perderte en el camino.",
    work: "Cumples objetivos y filtras el ruido; regresas al equipo al punto cuando se desvía.",
    blind: "Puedes parecer inflexible o impaciente con quien explora sin rumbo claro.",
    roles: ["Seguimiento de metas y KPIs", "Coordinar proyectos con fecha límite"] },
  { id: "responsabilidad", dom: "eje", name: "Responsabilidad",
    items: ["Si me comprometo a algo, lo cumplo aunque me cueste.",
            "Me siento mal si dejo a alguien colgado o no cumplo mi parte.",
            "La gente sabe que puede contar conmigo sin supervisarme."],
    desc: "Asumes lo que prometes como un compromiso personal: tu palabra vale.",
    work: "Eres el ancla de confianza del equipo; lo que cae en tus manos, se entrega.",
    blind: "Te sobrecargas por no soltar ni delegar, y te cuesta decir que no.",
    roles: ["Pedidos críticos y clientas clave", "Procesos donde no se puede fallar"] },
  { id: "organizacion", dom: "eje", name: "Organización",
    items: ["Me gusta tener todo ordenado y con un sistema claro.",
            "Acomodo tareas y recursos de forma natural para que todo fluya.",
            "Hago listas, agendas o planes para no dejar nada al azar."],
    desc: "Pones orden donde hay caos y diseñas sistemas para que todo fluya.",
    work: "Estructuras inventarios, agendas y flujos; haces que la operación no se trabe.",
    blind: "La rigidez del sistema puede chocar cuando toca improvisar.",
    roles: ["Logística e inventario", "Estandarizar procesos y plantillas"] },

  { id: "comunicacion", dom: "inf", name: "Comunicación",
    items: ["Se me da fácil explicar ideas para que los demás las entiendan.",
            "Disfruto contar historias o presentar frente a otras personas.",
            "Encuentro las palabras correctas para convencer o emocionar."],
    desc: "Encuentras las palabras para que una idea se entienda, se sienta y se recuerde.",
    work: "Brillas presentando, capacitando o dándole voz al mensaje de la marca.",
    blind: "Puedes hablar de más o acaparar el espacio en las juntas.",
    roles: ["Capacitación y onboarding", "Contenido, guiones y storytelling de marca"] },
  { id: "magnetismo", dom: "inf", name: "Magnetismo",
    items: ["Me resulta fácil romper el hielo con personas que acabo de conocer.",
            "Disfruto conocer gente nueva y hacer que se sientan cómodas.",
            "Caigo bien rápido y genero confianza casi al instante."],
    desc: "Conectas rápido con gente nueva y generas confianza casi al instante.",
    work: "Abres puertas, atraes clientas y rompes el hielo donde otras dudan.",
    blind: "Se te da mejor el primer contacto que el seguimiento profundo.",
    roles: ["Clienta nueva y piso de venta", "Eventos, expos y relaciones públicas"] },
  { id: "logro", dom: "inf", name: "Impulso de logro",
    items: ["Me motiva mucho cumplir metas y ver resultados medibles.",
            "Me gusta competir y dar más que los demás.",
            "Necesito sentir que lo que hago deja una marca o importa."],
    desc: "Te mueve cumplir metas y superar la marca: necesitas ver resultados.",
    work: "Empujas los números y contagias energía cuando hay que cerrar el mes.",
    blind: "Puedes vivir en estrés de meta y medir tu valor solo por resultados.",
    roles: ["Metas de venta y retos de equipo", "Proyectos con resultado medible"] },

  { id: "empatia", dom: "rel", name: "Empatía",
    items: ["Percibo cómo se siente la gente aunque no lo diga.",
            "Me afecta el estado de ánimo de las personas a mi alrededor.",
            "Suelo ser a quien acuden cuando alguien necesita desahogarse."],
    desc: "Percibes lo que sienten los demás aunque no lo digan, y respondes a ello.",
    work: "Lees a la clienta y al equipo; suavizas los momentos difíciles.",
    blind: "Cargas emociones ajenas y te desgastas; te cuesta poner límites.",
    roles: ["Clienta sensible o queja delicada", "Clima y bienestar del equipo"] },
  { id: "armonia", dom: "rel", name: "Armonía",
    items: ["Prefiero buscar acuerdos antes que entrar en conflicto.",
            "Me incomoda la tensión y trato de calmar los desacuerdos.",
            "Hago que todas se sientan incluidas y escuchadas."],
    desc: "Buscas acuerdos y bajas la tensión; prefieres sumar antes que confrontar.",
    work: "Mantienes la paz operativa y haces que todas se sientan parte.",
    blind: "Evitar el conflicto puede dejar problemas sin resolver.",
    roles: ["Mediación y coordinación entre áreas", "Integrar a quien va llegando"] },
  { id: "desarrollo", dom: "rel", name: "Desarrollo de otros",
    items: ["Me da satisfacción ver crecer y mejorar a las personas.",
            "Noto el potencial en los demás antes que ellos mismos.",
            "Disfruto enseñar, guiar o acompañar a quien va empezando."],
    desc: "Ves el potencial en las personas y disfrutas ayudarlas a crecer.",
    work: "Acompañas, enseñas y celebras avances; formas a las nuevas.",
    blind: "Inviertes en quien no responde o toleras bajo desempeño por apoyar.",
    roles: ["Mentoría de asesoras nuevas", "Planes de crecimiento del equipo"] },

  { id: "analisis", dom: "est", name: "Análisis",
    items: ["Antes de decidir, busco datos y razones que lo respalden.",
            "Me gusta entender el porqué de las cosas a fondo.",
            "Detecto fallas o inconsistencias que otras pasan por alto."],
    desc: "Buscas datos y razones antes de decidir; detectas lo que no cuadra.",
    work: "Aterrizas decisiones con números y encuentras la falla escondida.",
    blind: "Puedes paralizarte pidiendo más datos o sonar demasiado crítica.",
    roles: ["Reportes, precios y análisis de ventas", "Revisión de procesos y calidad"] },
  { id: "creatividad", dom: "est", name: "Creatividad",
    items: ["Se me ocurren ideas y soluciones nuevas con facilidad.",
            "Disfruto conectar conceptos que parecen no tener relación.",
            "Me aburre lo repetitivo; prefiero experimentar y proponer."],
    desc: "Generas ideas nuevas y conectas conceptos que otras no relacionan.",
    work: "Propones campañas, colecciones y soluciones fuera de lo obvio.",
    blind: "Saltas de idea en idea sin aterrizar ni terminar.",
    roles: ["Conceptos de campaña y producto", "Resolver problemas sin manual"] },
  { id: "vision", dom: "est", name: "Visión estratégica",
    items: ["Veo el panorama completo y hacia dónde van las cosas.",
            "Anticipo escenarios futuros y planeo en consecuencia.",
            "Encuentro rápido el mejor camino entre muchas opciones."],
    desc: "Ves el panorama completo y el mejor camino entre muchas opciones.",
    work: "Anticipas escenarios y trazas el plan a futuro del área.",
    blind: "Puedes adelantarte tanto que dejas al equipo atrás en el presente.",
    roles: ["Planeación de temporada y estrategia", "Decisiones de rumbo del negocio"] },
];

export const ARCHETYPE = {
  eje: { name: "La Hacedora", line: "Conviertes la intención en resultado." },
  inf: { name: "La Impulsora", line: "Mueves a las personas y enciendes la energía." },
  rel: { name: "La Tejedora", line: "Unes al equipo y sostienes los vínculos." },
  est: { name: "La Estratega", line: "Ves el panorama y trazas el camino." },
};

export const LEADERSHIP = {
  eje: "Lideras con el ejemplo y la entrega: tu equipo confía en que las cosas se hacen. Tu siguiente nivel está en delegar y dar espacio a otras formas de trabajar.",
  inf: "Lideras inspirando y moviendo: atraes y energizas a quienes te rodean. Tu siguiente nivel está en escuchar más y dar seguimiento a lo que prometes.",
  rel: "Lideras cuidando a las personas y tejiendo equipo: generas lealtad genuina. Tu siguiente nivel está en sostener las conversaciones difíciles sin evitarlas.",
  est: "Lideras con visión y criterio: ves antes que las demás. Tu siguiente nivel está en traducir tus ideas en pasos claros para el equipo.",
};

export const SCALE = [
  { v: 1, label: "Nada como yo" },
  { v: 2, label: "Poco" },
  { v: 3, label: "A veces" },
  { v: 4, label: "Bastante" },
  { v: 5, label: "Totalmente" },
];

export const PER_PAGE = 6;

export function buildQuestions() {
  const flat = [];
  TALENTS.forEach((t) => t.items.forEach((text, i) => flat.push({ text, talent: t.id, key: t.id + i })));
  let seed = 7;
  const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  for (let i = flat.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [flat[i], flat[j]] = [flat[j], flat[i]];
  }
  return flat;
}

// Acepta { [talentId+idx]: 1..5 }. Devuelve análisis completo.
export function analyze(answers) {
  const tScore = {}, tPct = {};
  TALENTS.forEach((t) => {
    const raw = t.items.reduce((s, _, i) => s + (answers[t.id + i] || 0), 0); // 3..15
    tScore[t.id] = raw;
    tPct[t.id] = Math.round(((raw - 3) / 12) * 100);
  });
  const pcts = Object.values(tPct);
  const mean = pcts.reduce((a, b) => a + b, 0) / pcts.length;
  const sd = Math.sqrt(pcts.reduce((a, b) => a + (b - mean) ** 2, 0) / pcts.length) || 1;
  const tZ = {};
  TALENTS.forEach((t) => (tZ[t.id] = (tPct[t.id] - mean) / sd));

  const ranked = [...TALENTS].map((t) => ({ ...t, pct: tPct[t.id], z: tZ[t.id] }))
    .sort((a, b) => b.pct - a.pct || a.name.localeCompare(b.name));

  const domScore = {}, domPct = {};
  Object.keys(DOMAINS).forEach((d) => {
    const ts = TALENTS.filter((t) => t.dom === d);
    const raw = ts.reduce((s, t) => s + tScore[t.id], 0); // 9..45
    domScore[d] = raw;
    domPct[d] = Math.round(((raw - 9) / 36) * 100);
  });
  const domRank = Object.keys(DOMAINS).sort((a, b) => domPct[b] - domPct[a]);
  const totalDom = Object.values(domScore).reduce((a, b) => a + b, 0);
  const domShare = {};
  Object.keys(DOMAINS).forEach((d) => (domShare[d] = Math.round((domScore[d] / totalDom) * 100)));

  return { tPct, tZ, ranked, domPct, domRank, domShare, mean: Math.round(mean) };
}

// Reconstruye el ranking a partir de t_pct guardado (para el panel de gerencia).
export function rankFromPct(tPct) {
  const pcts = Object.values(tPct);
  const mean = pcts.reduce((a, b) => a + b, 0) / pcts.length;
  const sd = Math.sqrt(pcts.reduce((a, b) => a + (b - mean) ** 2, 0) / pcts.length) || 1;
  return {
    mean: Math.round(mean),
    ranked: [...TALENTS].map((t) => ({ ...t, pct: tPct[t.id] ?? 0, z: ((tPct[t.id] ?? 0) - mean) / sd }))
      .sort((a, b) => b.pct - a.pct || a.name.localeCompare(b.name)),
  };
}
