
const pptxgen = require("pptxgenjs");
const LANG = process.argv[2] || "es";

const C = {
  ink: "14213D", navy: "1B3A5B", teal: "0F766E", tealLight: "D9EFEB",
  sand: "F6F3EC", amber: "C2410C", amberLight: "FBE8DC", grey: "5B6472",
  line: "D6D3CB", white: "FFFFFF", red: "9F1239", redLight: "FCE7EE", green: "166534", greenLight: "DCFCE7",
};
const FH = "Lora", FB = "Carlito";

const T = {
es: {
  label: "Proyecto demo de Ayokunle Ademola-John – no es un contrato con un cliente",
  short: "IA práctica y responsable para personal público",
  file: "diapositivas/taller-ia-personal-publico-ES.pptx",
  title: "IA práctica y responsable\npara personal público",
  subtitle: "Taller de 3 horas · Material de demostración",
  author: "Ayokunle Ademola-John",
  agendaTitle: "Tres horas, de los conceptos a la práctica",
  agenda: [
    ["0:00", "15 min", "Bienvenida y punto de partida", "Qué esperamos y qué herramientas usaremos"],
    ["0:15", "30 min", "1. Qué hace (y qué no) la IA generativa", "Cómo funciona, errores frecuentes y límites"],
    ["0:45", "35 min", "2. Uso responsable: RGPD, ética y AI Act", "Datos personales, transparencia y supervisión humana"],
    ["1:20", "10 min", "Pausa", ""],
    ["1:30", "50 min", "3. Práctica con documentos públicos", "Tres ejercicios con notas de prensa y metodología del INE"],
    ["2:20", "25 min", "4. Revisar, mejorar y decidir", "Lista de comprobación y puesta en común"],
    ["2:45", "15 min", "Cierre y evaluación", "Compromisos personales y formulario de valoración"],
  ],
  goalsTitle: "Al terminar sabrás usar la IA como ayuda, sin perder el control",
  goals: [
    ["Explicar", "qué hace un modelo de lenguaje y por qué puede inventar datos."],
    ["Redactar", "instrucciones claras con tarea, contexto, formato y límites."],
    ["Proteger", "los datos personales y la información reservada de tu organización."],
    ["Verificar", "cada resultado antes de usarlo en un documento o una respuesta a la ciudadanía."],
  ],
  s1: "1 · Qué hace (y qué no) la IA generativa",
  howTitle: "Un modelo de lenguaje predice texto probable, no consulta la verdad",
  how: [
    ["Entrada", "Escribes una instrucción (prompt), a veces con un documento adjunto."],
    ["Predicción", "El modelo calcula, palabra a palabra, la continuación más probable según lo aprendido."],
    ["Salida", "Obtienes un texto fluido que puede ser correcto… o parecerlo sin serlo."],
  ],
  howNote: "Por eso puede redactar muy bien y, a la vez, equivocarse en una cifra, una fecha o una norma.",
  goodTitle: "Funciona bien como borrador, resumen o cambio de formato",
  good: ["Resumir un documento público largo", "Pasar un texto técnico a lenguaje claro", "Proponer un esquema o una estructura", "Traducir o adaptar el tono de un texto", "Extraer plazos, requisitos o cifras para revisarlos", "Generar preguntas frecuentes a partir de un texto"],
  badTitle: "Falla cuando hace falta exactitud, actualidad o criterio",
  bad: ["Inventa datos, citas o artículos de normas (“alucinaciones”)", "Puede no conocer cambios recientes ni normas locales", "No sabe qué información es reservada", "Puede reflejar sesgos presentes en sus datos", "No asume responsabilidad: la decisión sigue siendo tuya"],
  s2: "2 · Uso responsable: RGPD, ética y AI Act",
  dataTitle: "Si no lo publicarías en un tablón, no lo pegues en una herramienta de IA",
  dataCols: ["Nunca", "Solo con autorización y herramienta aprobada", "Sí, con normalidad"],
  dataItems: [
    ["Datos de salud, expedientes, DNI, datos de menores, denuncias", "Documentos internos no publicados", "Normas y documentos publicados (BOE, boletines)"],
    ["Contraseñas, claves, información reservada", "Borradores con nombres de personas", "Notas de prensa y estadísticas oficiales"],
    ["Datos personales de la ciudadanía o del personal", "Contratos y pliegos aún no publicados", "Preguntas generales sin datos personales"],
  ],
  dataNote: "Regla práctica: anonimiza o sustituye nombres por [PERSONA] antes de usar cualquier texto.",
  gdprTitle: "El RGPD sigue aplicándose cuando usas IA",
  gdpr: [
    ["Minimización", "Usa solo los datos necesarios; mejor ninguno."],
    ["Base jurídica y finalidad", "No reutilices datos recogidos para otra finalidad."],
    ["Encargado del tratamiento", "La herramienta debe estar aprobada por tu organización y, si trata datos, con contrato."],
    ["Transferencias", "Comprueba dónde se almacenan y procesan los datos."],
    ["Derechos", "Las personas pueden pedir acceso, rectificación o supresión."],
  ],
  aiactTitle: "El Reglamento Europeo de IA añade deberes de transparencia y formación",
  aiact: [
    ["Alfabetización en IA", "Las organizaciones que usan IA deben procurar que su personal tenga un nivel suficiente de conocimientos (art. 4)."],
    ["Transparencia", "Si un sistema interactúa con personas o genera contenido, hay que informar de ello cuando corresponda (art. 50)."],
    ["Supervisión humana", "Una persona revisa y decide; la IA no firma ni resuelve."],
    ["Usos de alto riesgo", "Algunos usos públicos (por ejemplo, acceso a prestaciones) tienen requisitos reforzados."],
  ],
  aiactNote: "Resumen divulgativo para formación; no es asesoramiento jurídico. Consulta siempre las instrucciones de tu organización.",
  humanTitle: "La persona que firma es responsable del contenido, no la herramienta",
  human: [["Borrador", "La IA propone un texto"], ["Revisión", "Compruebas datos, tono y normas con la fuente"], ["Decisión", "Aceptas, corriges o descartas"], ["Registro", "Anotas que se usó IA si tu organización lo pide"]],
  s3: "3 · Práctica con documentos públicos",
  promptTitle: "Una buena instrucción tiene cuatro partes: tarea, contexto, formato y límites",
  promptParts: [["Tarea", "Qué quieres que haga, con un verbo concreto"], ["Contexto", "Para quién es y para qué se usará"], ["Formato", "Longitud, estructura, idioma, tono"], ["Límites", "Qué no debe hacer: no inventar, citar la fuente"]],
  promptExample: "Resume la nota de prensa adjunta en 5 viñetas para personal no técnico.\nIncluye solo cifras que aparezcan en el texto y copia cada cifra tal cual.\nSi falta un dato, escribe “no consta”.\nTermina indicando la fuente y la fecha del documento.",
  exTitle: "Tres ejercicios con documentos públicos del INE",
  ex: [
    ["Ejercicio 1", "20 min", "Resumir y verificar", "Resume una nota de prensa del INE y comprueba cada cifra con el original."],
    ["Ejercicio 2", "15 min", "Lenguaje claro", "Convierte un fragmento de la metodología FRONTUR-EGATUR en una explicación para la ciudadanía."],
    ["Ejercicio 3", "15 min", "Detectar errores", "Pide a la IA datos que no están en el documento y observa si los inventa."],
  ],
  exNote: "Trabajo en parejas. Usa solo los documentos facilitados y una herramienta de chat de IA gratuita o la aprobada por tu organización.",
  s4: "4 · Revisar, mejorar y decidir",
  reviewTitle: "Antes de usar un resultado, pasa estas seis comprobaciones",
  review: [["Fuente", "¿Cada dato está en el documento original?"], ["Cifras", "¿Coinciden números, fechas y unidades?"], ["Normas", "¿Las referencias legales existen y dicen eso?"], ["Datos personales", "¿Se ha colado algún dato personal?"], ["Tono", "¿Es claro, neutral y adecuado para la ciudadanía?"], ["Responsable", "¿Quién revisa y firma el resultado final?"]],
  improveTitle: "Si el resultado no sirve, mejora la instrucción antes de repetir",
  improve: [["Demasiado largo", "“Máximo 120 palabras”"], ["Inventa datos", "“Usa solo el texto adjunto; si no consta, dilo”"], ["Tono inadecuado", "“Tono institucional, frases cortas, sin tecnicismos”"], ["Formato libre", "“Devuelve una tabla con columnas: requisito, plazo, fuente”"]],
  closeTitle: "Llévate tres compromisos para tu puesto",
  close: ["Usaré la IA para borradores, nunca como decisión final.", "No introduciré datos personales ni información reservada.", "Verificaré cada cifra y cada referencia con la fuente."],
  closeEnd: "Gracias · Formulario de valoración al final",
  sources: "Fuentes: Reglamento (UE) 2016/679 (RGPD); Reglamento (UE) 2024/1689 (Reglamento de IA); AEPD, guías sobre IA.",
},
en: {
  label: "Demo project by Ayokunle Ademola-John – not a client contract",
  short: "Practical and responsible AI for public staff",
  file: "diapositivas/ai-workshop-public-staff-EN.pptx",
  title: "Practical and responsible AI\nfor public staff",
  subtitle: "3-hour workshop · Demonstration material",
  author: "Ayokunle Ademola-John",
  agendaTitle: "Three hours, from concepts to hands-on practice",
  agenda: [
    ["0:00", "15 min", "Welcome and starting point", "What we expect and which tools we will use"],
    ["0:15", "30 min", "1. What generative AI does (and doesn't)", "How it works, common errors and limits"],
    ["0:45", "35 min", "2. Responsible use: GDPR, ethics and the AI Act", "Personal data, transparency and human oversight"],
    ["1:20", "10 min", "Break", ""],
    ["1:30", "50 min", "3. Practice with public documents", "Three exercises with INE press releases and methodology"],
    ["2:20", "25 min", "4. Review, improve and decide", "Checklist and group discussion"],
    ["2:45", "15 min", "Close and evaluation", "Personal commitments and feedback form"],
  ],
  goalsTitle: "By the end you will use AI as an assistant without losing control",
  goals: [
    ["Explain", "what a language model does and why it can invent facts."],
    ["Write", "clear instructions with task, context, format and limits."],
    ["Protect", "personal data and your organisation's restricted information."],
    ["Verify", "every output before using it in a document or a reply to citizens."],
  ],
  s1: "1 · What generative AI does (and doesn't)",
  howTitle: "A language model predicts likely text; it does not look up the truth",
  how: [
    ["Input", "You write an instruction (a prompt), sometimes with an attached document."],
    ["Prediction", "The model works out, word by word, the most likely continuation based on what it learned."],
    ["Output", "You get fluent text that may be correct… or may only look correct."],
  ],
  howNote: "That is why it can write very well and still get a figure, a date or a rule wrong.",
  goodTitle: "It works well for drafts, summaries and reformatting",
  good: ["Summarising a long public document", "Turning technical text into plain language", "Suggesting an outline or structure", "Translating or adjusting the tone of a text", "Extracting deadlines, requirements or figures for checking", "Drafting FAQs from a source text"],
  badTitle: "It fails when accuracy, recency or judgement matter",
  bad: ["It invents facts, quotes or legal articles (“hallucinations”)", "It may not know recent changes or local rules", "It does not know which information is restricted", "It can reflect biases present in its training data", "It takes no responsibility: the decision is still yours"],
  s2: "2 · Responsible use: GDPR, ethics and the AI Act",
  dataTitle: "If you wouldn't pin it on a noticeboard, don't paste it into an AI tool",
  dataCols: ["Never", "Only with authorisation and an approved tool", "Yes, as normal"],
  dataItems: [
    ["Health data, case files, ID numbers, data on minors, complaints", "Unpublished internal documents", "Published laws and documents (official gazettes)"],
    ["Passwords, keys, restricted information", "Drafts containing people's names", "Press releases and official statistics"],
    ["Personal data of citizens or staff", "Contracts and tender documents not yet published", "General questions with no personal data"],
  ],
  dataNote: "Rule of thumb: anonymise or replace names with [PERSON] before using any text.",
  gdprTitle: "The GDPR still applies when you use AI",
  gdpr: [
    ["Data minimisation", "Use only the data you need; preferably none."],
    ["Legal basis and purpose", "Do not reuse data collected for a different purpose."],
    ["Processor", "The tool must be approved by your organisation and, if it processes data, covered by a contract."],
    ["Transfers", "Check where the data is stored and processed."],
    ["Rights", "People can request access, rectification or erasure."],
  ],
  aiactTitle: "The EU AI Act adds duties on transparency and training",
  aiact: [
    ["AI literacy", "Organisations using AI must support a sufficient level of AI literacy among their staff (Art. 4)."],
    ["Transparency", "Where a system interacts with people or generates content, people must be informed where applicable (Art. 50)."],
    ["Human oversight", "A person reviews and decides; the AI does not sign or decide."],
    ["High-risk uses", "Some public-sector uses (for example access to benefits) carry stricter requirements."],
  ],
  aiactNote: "Plain-language summary for training; not legal advice. Always follow your organisation's instructions.",
  humanTitle: "The person who signs is responsible for the content, not the tool",
  human: [["Draft", "The AI proposes a text"], ["Review", "You check facts, tone and rules against the source"], ["Decision", "You accept, correct or discard"], ["Record", "You note that AI was used if your organisation requires it"]],
  s3: "3 · Practice with public documents",
  promptTitle: "A good instruction has four parts: task, context, format and limits",
  promptParts: [["Task", "What you want done, with a concrete verb"], ["Context", "Who it is for and what it will be used for"], ["Format", "Length, structure, language, tone"], ["Limits", "What it must not do: no inventing, cite the source"]],
  promptExample: "Summarise the attached press release in 5 bullet points for non-technical staff.\nInclude only figures that appear in the text and copy each figure exactly.\nIf a fact is missing, write “not stated”.\nEnd by giving the source and the date of the document.",
  exTitle: "Three exercises with public INE documents",
  ex: [
    ["Exercise 1", "20 min", "Summarise and verify", "Summarise an INE press release and check every figure against the original."],
    ["Exercise 2", "15 min", "Plain language", "Turn an extract from the FRONTUR-EGATUR methodology into an explanation for citizens."],
    ["Exercise 3", "15 min", "Spot errors", "Ask the AI for facts that are not in the document and see whether it invents them."],
  ],
  exNote: "Work in pairs. Use only the documents provided and a free AI chat tool or the one approved by your organisation.",
  s4: "4 · Review, improve and decide",
  reviewTitle: "Before using an output, run these six checks",
  review: [["Source", "Is every fact in the original document?"], ["Figures", "Do numbers, dates and units match?"], ["Rules", "Do the legal references exist and say that?"], ["Personal data", "Has any personal data slipped in?"], ["Tone", "Is it clear, neutral and suitable for citizens?"], ["Owner", "Who reviews and signs off the final result?"]],
  improveTitle: "If the output is not usable, improve the instruction before retrying",
  improve: [["Too long", "“120 words maximum”"], ["Invents facts", "“Use only the attached text; if not stated, say so”"], ["Wrong tone", "“Institutional tone, short sentences, no jargon”"], ["Loose format", "“Return a table with columns: requirement, deadline, source”"]],
  closeTitle: "Take three commitments back to your job",
  close: ["I will use AI for drafts, never as the final decision.", "I will not enter personal data or restricted information.", "I will verify every figure and reference against the source."],
  closeEnd: "Thank you · Feedback form at the end",
  sources: "Sources: Regulation (EU) 2016/679 (GDPR); Regulation (EU) 2024/1689 (AI Act); AEPD guidance on AI.",
},
};
const t = T[LANG];
const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.333 x 7.5
pres.author = "Ayokunle Ademola-John";
pres.title = t.short;
pres.subject = t.label;
const W = 13.333;
let page = 0;

function footer(slide, dark = false) {
  page++;
  slide.addText(t.label, { x: 0.6, y: 7.08, w: 9.5, h: 0.3, fontFace: FB, fontSize: 10, italic: true, color: dark ? "C9D3DF" : C.grey, margin: 0 });
  slide.addText(String(page), { x: 11.8, y: 7.08, w: 0.9, h: 0.3, fontFace: FB, fontSize: 10, align: "right", color: dark ? "C9D3DF" : C.grey, margin: 0 });
}
function title(slide, text, kicker) {
  if (kicker) slide.addText(kicker, { x: 0.6, y: 0.38, w: 12, h: 0.32, fontFace: FB, fontSize: 13, bold: true, color: C.teal, margin: 0, charSpacing: 1 });
  slide.addText(text, { x: 0.6, y: kicker ? 0.72 : 0.5, w: 12.1, h: 0.95, fontFace: FH, fontSize: 28, bold: true, color: C.ink, margin: 0, valign: "top" });
}
function section(kicker, name) {
  const s = pres.addSlide();
  s.background = { color: C.navy };
  s.addShape(pres.shapes.RECTANGLE, { x: 0.6, y: 2.6, w: 1.2, h: 0.12, fill: { color: "5EEAD4" } });
  s.addText(name, { x: 0.6, y: 2.9, w: 11.5, h: 1.6, fontFace: FH, fontSize: 40, bold: true, color: C.white, margin: 0 });
  footer(s, true);
  return s;
}

// 1 Cover
{
  const s = pres.addSlide();
  s.background = { color: C.navy };
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 0.35, h: 7.5, fill: { color: "5EEAD4" } });
  s.addText(t.label, { x: 0.9, y: 0.6, w: 11.5, h: 0.45, fontFace: FB, fontSize: 15, bold: true, color: "5EEAD4", margin: 0 });
  s.addText(t.title, { x: 0.9, y: 2.1, w: 11.5, h: 2.3, fontFace: FH, fontSize: 48, bold: true, color: C.white, margin: 0 });
  s.addText(t.subtitle, { x: 0.9, y: 4.6, w: 11, h: 0.5, fontFace: FB, fontSize: 22, color: "D6E4F0", margin: 0 });
  s.addText(t.author, { x: 0.9, y: 6.3, w: 11, h: 0.4, fontFace: FB, fontSize: 18, color: C.white, margin: 0 });
  page++;
}
// 2 Goals
{
  const s = pres.addSlide(); s.background = { color: C.white };
  title(s, t.goalsTitle);
  t.goals.forEach((g, i) => {
    const x = 0.6 + (i % 2) * 6.2, y = 2.0 + Math.floor(i / 2) * 2.3;
    s.addText(String(i + 1).padStart(2, "0"), { x, y, w: 1.2, h: 0.8, fontFace: FH, fontSize: 36, bold: true, color: C.teal, margin: 0 });
    s.addText(g[0], { x: x + 1.3, y, w: 4.6, h: 0.5, fontFace: FB, fontSize: 22, bold: true, color: C.ink, margin: 0 });
    s.addText(g[1], { x: x + 1.3, y: y + 0.55, w: 4.6, h: 1.2, fontFace: FB, fontSize: 17, color: C.grey, margin: 0 });
  });
  footer(s);
}
// 3 Agenda
{
  const s = pres.addSlide(); s.background = { color: C.white };
  title(s, t.agendaTitle);
  const rows = t.agenda.map((a, i) => {
    const brk = a[3] === "" ;
    const fill = brk ? C.sand : C.white;
    return [
      { text: a[0], options: { bold: true, color: C.teal, fill: { color: fill } } },
      { text: a[1], options: { color: C.grey, fill: { color: fill } } },
      { text: a[2], options: { bold: true, color: C.ink, fill: { color: fill } } },
      { text: a[3], options: { color: C.grey, fill: { color: fill } } },
    ];
  });
  s.addTable(rows, { x: 0.6, y: 1.75, w: 12.1, colW: [1.1, 1.2, 5.3, 4.5], fontFace: FB, fontSize: 16, border: [{ pt: 0.5, color: C.line }, { pt: 0, color: C.white }, { pt: 0.5, color: C.line }, { pt: 0, color: C.white }], rowH: 0.62, valign: "middle", margin: [4, 6, 4, 6] });
  footer(s);
}
section("1", t.s1);
// How it works
{
  const s = pres.addSlide(); s.background = { color: C.white };
  title(s, t.howTitle);
  t.how.forEach((h, i) => {
    const x = 0.6 + i * 4.2;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 2.1, w: 3.6, h: 3.2, fill: { color: i === 1 ? C.tealLight : C.sand }, rectRadius: 0.1 });
    s.addText(h[0], { x: x + 0.3, y: 2.35, w: 3.0, h: 0.6, fontFace: FH, fontSize: 24, bold: true, color: C.teal, margin: 0 });
    s.addText(h[1], { x: x + 0.3, y: 3.1, w: 3.0, h: 2.0, fontFace: FB, fontSize: 18, color: C.ink, margin: 0 });
    if (i < 2) s.addText("→", { x: x + 3.6, y: 3.3, w: 0.6, h: 0.6, fontFace: FB, fontSize: 28, color: C.grey, align: "center", margin: 0 });
  });
  s.addText(t.howNote, { x: 0.6, y: 5.7, w: 12.1, h: 0.6, fontFace: FB, fontSize: 18, italic: true, color: C.navy, margin: 0 });
  footer(s);
}
// Good / bad
{
  const s = pres.addSlide(); s.background = { color: C.white };
  title(s, t.goodTitle);
  s.addShape(pres.shapes.RECTANGLE, { x: 0.6, y: 1.95, w: 0.12, h: 4.6, fill: { color: C.teal } });
  s.addText(t.good.map(g => ({ text: g, options: { bullet: true, breakLine: true } })), { x: 0.95, y: 1.95, w: 5.6, h: 4.6, fontFace: FB, fontSize: 19, color: C.ink, paraSpaceAfter: 10, margin: 0 });
  s.addShape(pres.shapes.RECTANGLE, { x: 6.95, y: 1.95, w: 5.8, h: 4.6, fill: { color: C.amberLight } });
  s.addText(t.badTitle, { x: 7.25, y: 2.1, w: 5.3, h: 0.9, fontFace: FH, fontSize: 20, bold: true, color: C.amber, margin: 0 });
  s.addText(t.bad.map(g => ({ text: g, options: { bullet: true, breakLine: true } })), { x: 7.25, y: 3.05, w: 5.2, h: 3.4, fontFace: FB, fontSize: 17, color: C.ink, paraSpaceAfter: 8, margin: 0 });
  footer(s);
}
section("2", t.s2);
// Data traffic light
{
  const s = pres.addSlide(); s.background = { color: C.white };
  title(s, t.dataTitle);
  const fills = [C.redLight, C.amberLight, C.greenLight], heads = [C.red, C.amber, C.green];
  for (let c = 0; c < 3; c++) {
    const x = 0.6 + c * 4.15;
    s.addShape(pres.shapes.RECTANGLE, { x, y: 1.95, w: 3.95, h: 0.75, fill: { color: heads[c] } });
    s.addText(t.dataCols[c], { x: x + 0.15, y: 1.95, w: 3.65, h: 0.75, fontFace: FB, fontSize: 17, bold: true, color: C.white, align: "center", valign: "middle", margin: 0 });
    s.addShape(pres.shapes.RECTANGLE, { x, y: 2.7, w: 3.95, h: 3.3, fill: { color: fills[c] } });
    s.addText(t.dataItems.map(r => ({ text: r[c], options: { bullet: true, breakLine: true } })), { x: x + 0.2, y: 2.85, w: 3.6, h: 3.05, fontFace: FB, fontSize: 16, color: C.ink, paraSpaceAfter: 10, margin: 0 });
  }
  s.addText(t.dataNote, { x: 0.6, y: 6.2, w: 12.1, h: 0.5, fontFace: FB, fontSize: 18, italic: true, color: C.navy, margin: 0 });
  footer(s);
}
// GDPR
{
  const s = pres.addSlide(); s.background = { color: C.white };
  title(s, t.gdprTitle);
  t.gdpr.forEach((g, i) => {
    const y = 1.9 + i * 0.98;
    s.addText(g[0], { x: 0.6, y, w: 3.6, h: 0.8, fontFace: FB, fontSize: 20, bold: true, color: C.teal, margin: 0, valign: "middle" });
    s.addText(g[1], { x: 4.4, y, w: 8.3, h: 0.8, fontFace: FB, fontSize: 19, color: C.ink, margin: 0, valign: "middle" });
    if (i < t.gdpr.length - 1) s.addShape(pres.shapes.LINE, { x: 0.6, y: y + 0.88, w: 12.1, h: 0, line: { color: C.line, width: 0.75 } });
  });
  footer(s);
}
// AI Act
{
  const s = pres.addSlide(); s.background = { color: C.white };
  title(s, t.aiactTitle);
  t.aiact.forEach((g, i) => {
    const x = 0.6 + (i % 2) * 6.2, y = 1.95 + Math.floor(i / 2) * 2.25;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 5.95, h: 2.05, fill: { color: C.sand }, rectRadius: 0.08 });
    s.addText(g[0], { x: x + 0.3, y: y + 0.2, w: 5.4, h: 0.45, fontFace: FB, fontSize: 20, bold: true, color: C.navy, margin: 0 });
    s.addText(g[1], { x: x + 0.3, y: y + 0.7, w: 5.4, h: 1.25, fontFace: FB, fontSize: 16, color: C.ink, margin: 0 });
  });
  s.addText(t.aiactNote, { x: 0.6, y: 6.5, w: 12.1, h: 0.4, fontFace: FB, fontSize: 13, italic: true, color: C.grey, margin: 0 });
  footer(s);
}
// Human oversight
{
  const s = pres.addSlide(); s.background = { color: C.white };
  title(s, t.humanTitle);
  t.human.forEach((h, i) => {
    const x = 0.6 + i * 3.15;
    s.addShape(pres.shapes.OVAL, { x: x + 1.05, y: 2.3, w: 0.9, h: 0.9, fill: { color: i === 3 ? C.navy : C.teal } });
    s.addText(String(i + 1), { x: x + 1.05, y: 2.3, w: 0.9, h: 0.9, fontFace: FH, fontSize: 24, bold: true, color: C.white, align: "center", valign: "middle", margin: 0 });
    if (i < 3) s.addShape(pres.shapes.LINE, { x: x + 2.05, y: 2.75, w: 2.05, h: 0, line: { color: C.line, width: 2 } });
    s.addText(h[0], { x, y: 3.45, w: 3.0, h: 0.5, fontFace: FB, fontSize: 21, bold: true, color: C.ink, align: "center", margin: 0 });
    s.addText(h[1], { x: x + 0.1, y: 4.0, w: 2.8, h: 1.4, fontFace: FB, fontSize: 16, color: C.grey, align: "center", margin: 0 });
  });
  footer(s);
}
section("3", t.s3);
// Prompt anatomy
{
  const s = pres.addSlide(); s.background = { color: C.white };
  title(s, t.promptTitle);
  t.promptParts.forEach((p, i) => {
    const y = 1.95 + i * 1.2;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.6, y, w: 1.9, h: 0.95, fill: { color: C.teal }, rectRadius: 0.08 });
    s.addText(p[0], { x: 0.6, y, w: 1.9, h: 0.95, fontFace: FB, fontSize: 18, bold: true, color: C.white, align: "center", valign: "middle", margin: 0 });
    s.addText(p[1], { x: 2.7, y, w: 3.6, h: 0.95, fontFace: FB, fontSize: 16, color: C.ink, valign: "middle", margin: 0 });
  });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 6.6, y: 1.95, w: 6.1, h: 4.55, fill: { color: C.ink }, rectRadius: 0.08 });
  s.addText(t.promptExample, { x: 6.9, y: 2.2, w: 5.6, h: 4.1, fontFace: "Liberation Mono", fontSize: 14, color: "E6F4F1", margin: 0, valign: "top" });
  footer(s);
}
// Exercises
{
  const s = pres.addSlide(); s.background = { color: C.white };
  title(s, t.exTitle);
  t.ex.forEach((e, i) => {
    const x = 0.6 + i * 4.15;
    s.addShape(pres.shapes.RECTANGLE, { x, y: 2.0, w: 3.95, h: 0.08, fill: { color: C.teal } });
    s.addText([{ text: e[0], options: { bold: true, color: C.teal } }, { text: "   " + e[1], options: { color: C.grey } }], { x, y: 2.2, w: 3.95, h: 0.4, fontFace: FB, fontSize: 16, margin: 0 });
    s.addText(e[2], { x, y: 2.65, w: 3.95, h: 0.6, fontFace: FH, fontSize: 24, bold: true, color: C.ink, margin: 0 });
    s.addText(e[3], { x, y: 3.4, w: 3.8, h: 1.8, fontFace: FB, fontSize: 17, color: C.ink, margin: 0 });
  });
  s.addText(t.exNote, { x: 0.6, y: 5.8, w: 12.1, h: 0.7, fontFace: FB, fontSize: 16, italic: true, color: C.navy, margin: 0 });
  footer(s);
}
section("4", t.s4);
// Review checklist
{
  const s = pres.addSlide(); s.background = { color: C.white };
  title(s, t.reviewTitle);
  t.review.forEach((r, i) => {
    const x = 0.6 + (i % 3) * 4.15, y = 2.05 + Math.floor(i / 3) * 2.35;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 0.5, h: 0.5, fill: { color: C.white }, line: { color: C.teal, width: 2 }, rectRadius: 0.05 });
    s.addText(r[0], { x: x + 0.7, y, w: 3.2, h: 0.5, fontFace: FB, fontSize: 21, bold: true, color: C.teal, margin: 0, valign: "middle" });
    s.addText(r[1], { x, y: y + 0.7, w: 3.8, h: 1.2, fontFace: FB, fontSize: 17, color: C.ink, margin: 0 });
  });
  footer(s);
}
// Improve
{
  const s = pres.addSlide(); s.background = { color: C.white };
  title(s, t.improveTitle);
  const hdr = LANG === "es" ? ["Si el resultado…", "Añade a la instrucción…"] : ["If the output…", "Add to the instruction…"];
  const rows = [[
    { text: hdr[0], options: { bold: true, color: C.white, fill: { color: C.navy } } },
    { text: hdr[1], options: { bold: true, color: C.white, fill: { color: C.navy } } },
  ]].concat(t.improve.map((r, i) => [
    { text: r[0], options: { bold: true, color: C.ink, fill: { color: i % 2 ? C.sand : C.white } } },
    { text: r[1], options: { color: C.ink, fontFace: "Liberation Mono", fill: { color: i % 2 ? C.sand : C.white } } },
  ]));
  s.addTable(rows, { x: 0.6, y: 2.0, w: 12.1, colW: [4.0, 8.1], fontFace: FB, fontSize: 19, rowH: 0.85, valign: "middle", border: { pt: 0.5, color: C.line }, margin: [4, 10, 4, 10] });
  footer(s);
}
// Close
{
  const s = pres.addSlide(); s.background = { color: C.navy };
  s.addText(t.closeTitle, { x: 0.6, y: 0.7, w: 12, h: 0.9, fontFace: FH, fontSize: 32, bold: true, color: C.white, margin: 0 });
  t.close.forEach((c, i) => {
    const y = 2.1 + i * 1.25;
    s.addText(String(i + 1), { x: 0.6, y, w: 0.8, h: 0.8, fontFace: FH, fontSize: 34, bold: true, color: "5EEAD4", margin: 0 });
    s.addText(c, { x: 1.6, y, w: 10.8, h: 0.8, fontFace: FB, fontSize: 24, color: C.white, margin: 0, valign: "middle" });
  });
  s.addText(t.closeEnd, { x: 0.6, y: 6.0, w: 8, h: 0.5, fontFace: FB, fontSize: 18, color: "D6E4F0", margin: 0 });
  s.addText(t.sources, { x: 0.6, y: 6.55, w: 12, h: 0.4, fontFace: FB, fontSize: 12, color: "C9D3DF", margin: 0 });
  footer(s, true);
}
pres.writeFile({ fileName: t.file }).then(f => console.log("wrote", f, "slides", page));
