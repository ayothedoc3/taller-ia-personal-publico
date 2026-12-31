# Guía de prompts para personal público

Una hoja de referencia para escribir instrucciones claras y revisar los resultados.

## La fórmula: tarea + contexto + formato + límites

| Parte | Pregunta que responde | Ejemplo |
|---|---|---|
| **Tarea** | ¿Qué quiero que haga? | "Resume…", "Clasifica…", "Redacta un borrador de…" |
| **Contexto** | ¿Para quién y para qué? | "…para personas mayores que solicitan una ayuda" |
| **Formato** | ¿Cómo quiero la respuesta? | "…en 5 viñetas, máximo 120 palabras, en español" |
| **Límites** | ¿Qué no debe hacer? | "Usa solo el texto adjunto; si no consta, dilo" |

## Seis reglas básicas

1. **Sin datos personales.** Sustituye nombres, DNI, direcciones o datos de salud por marcadores como [PERSONA] o [EXPEDIENTE].
2. **Adjunta la fuente.** Si necesitas exactitud, proporciona el documento y pide que use solo ese texto.
3. **Pide que admita lo que no sabe.** "Si no consta, escribe 'no consta'".
4. **Pide que cite.** "Indica de qué apartado del documento sale cada dato".
5. **Una tarea cada vez.** Divide trabajos largos en pasos.
6. **Revisa siempre.** La IA propone; tú decides y firmas.

## Plantillas

**Resumen de un documento público**
```
Resume el documento adjunto en [número] viñetas para [público destinatario].
Incluye solo información que aparezca en el texto y copia las cifras tal cual.
Si falta un dato importante, escribe "no consta".
Indica la fuente y la fecha del documento.
```

**Lenguaje claro**
```
Reescribe el texto adjunto en lenguaje claro para la ciudadanía.
Usa frases cortas, evita tecnicismos y mantén todos los requisitos y plazos.
No añadas información que no esté en el texto.
Devuelve primero el texto reescrito y después una lista de los cambios realizados.
```

**Respuesta a una consulta ciudadana (borrador)**
```
Redacta un borrador de respuesta a esta consulta: [consulta SIN datos personales].
Usa únicamente la información de este documento: [texto público del trámite].
Tono institucional y amable, máximo 150 palabras.
Si falta información para responder, indica qué habría que comprobar.
```

**Extraer requisitos o plazos**
```
Extrae del documento adjunto los requisitos y plazos.
Devuelve una tabla con las columnas: requisito | plazo | apartado de origen.
No completes celdas con suposiciones.
```

**Preguntas frecuentes**
```
A partir del documento adjunto, propón 8 preguntas frecuentes con sus respuestas.
Cada respuesta debe basarse en el documento e indicar el apartado.
No inventes requisitos, importes ni plazos.
```

**Traducción o adaptación**
```
Traduce el texto adjunto al [idioma].
Mantén el significado, los nombres oficiales y las cifras.
Marca entre corchetes cualquier término sin traducción clara.
```

**Revisión de un texto propio**
```
Revisa este texto (sin datos personales) y señala frases poco claras, repeticiones y errores de tono.
No cambies el contenido. Devuelve una lista de sugerencias con la frase original y la propuesta.
```

## Cómo mejorar una instrucción

| Problema | Qué añadir |
|---|---|
| Respuesta demasiado larga | "Máximo [n] palabras" |
| Inventa datos | "Usa solo el texto adjunto; si no consta, dilo" |
| Tono inadecuado | "Tono institucional, neutral, frases cortas" |
| Formato desordenado | "Devuelve una tabla con columnas…" |
| Mezcla idiomas | "Responde en español" |

## Lista rápida antes de usar el resultado

- [ ] Cada dato está en la fuente.
- [ ] Cifras, fechas y nombres coinciden.
- [ ] No hay datos personales.
- [ ] El tono es adecuado.
- [ ] Una persona responsable lo ha revisado.

<div class="pagebreak"></div>

# Prompt guide for public staff

A reference sheet for writing clear instructions and reviewing outputs.

## The formula: task + context + format + limits

| Part | Question it answers | Example |
|---|---|---|
| **Task** | What do I want done? | "Summarise…", "Classify…", "Draft a reply to…" |
| **Context** | For whom and for what? | "…for older people applying for a benefit" |
| **Format** | How do I want the answer? | "…in 5 bullet points, 120 words maximum, in Spanish" |
| **Limits** | What must it not do? | "Use only the attached text; if not stated, say so" |

## Six basic rules

1. **No personal data.** Replace names, ID numbers, addresses or health data with markers such as [PERSON] or [CASE].
2. **Attach the source.** When accuracy matters, provide the document and ask it to use only that text.
3. **Ask it to admit gaps.** "If it is not stated, write 'not stated'".
4. **Ask for citations.** "Say which section of the document each fact comes from".
5. **One task at a time.** Split long jobs into steps.
6. **Always review.** The AI proposes; you decide and sign.

## Templates

**Summary of a public document**
```
Summarise the attached document in [number] bullet points for [audience].
Include only information that appears in the text and copy figures exactly.
If an important fact is missing, write "not stated".
Give the source and the date of the document.
```

**Plain language**
```
Rewrite the attached text in plain language for citizens.
Use short sentences, avoid jargon and keep every requirement and deadline.
Do not add information that is not in the text.
Return the rewritten text first, then a list of the changes you made.
```

**Reply to a citizen enquiry (draft)**
```
Draft a reply to this enquiry: [enquiry WITHOUT personal data].
Use only the information in this document: [public text about the procedure].
Institutional, friendly tone, 150 words maximum.
If information is missing, say what would need to be checked.
```

**Extract requirements or deadlines**
```
Extract the requirements and deadlines from the attached document.
Return a table with the columns: requirement | deadline | source section.
Do not fill cells with assumptions.
```

**Frequently asked questions**
```
Based on the attached document, suggest 8 frequently asked questions with answers.
Each answer must be based on the document and cite the section.
Do not invent requirements, amounts or deadlines.
```

**Translation or adaptation**
```
Translate the attached text into [language].
Keep the meaning, official names and figures.
Mark any term without a clear translation in square brackets.
```

**Reviewing your own text**
```
Review this text (no personal data) and point out unclear sentences, repetition and tone problems.
Do not change the content. Return a list of suggestions with the original sentence and the proposal.
```

## How to improve an instruction

| Problem | What to add |
|---|---|
| Answer too long | "[n] words maximum" |
| Invents facts | "Use only the attached text; if not stated, say so" |
| Wrong tone | "Institutional, neutral tone, short sentences" |
| Messy format | "Return a table with columns…" |
| Mixes languages | "Answer in English" |

## Quick checklist before using an output

- [ ] Every fact is in the source.
- [ ] Figures, dates and names match.
- [ ] There is no personal data.
- [ ] The tone is appropriate.
- [ ] A responsible person has reviewed it.
