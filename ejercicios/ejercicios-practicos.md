# Ejercicios prácticos con documentos públicos

**Taller:** IA práctica y responsable para personal público · **Duración del bloque:** 50 minutos · **Trabajo:** en parejas

## Antes de empezar

- Usa solo los documentos incluidos en la carpeta `ejercicios/documentos/`. Son documentos públicos del Instituto Nacional de Estadística (INE).
- Usa una herramienta de chat de IA gratuita o la que haya aprobado tu organización.
- **No introduzcas datos personales** ni información interna en la herramienta.
- Anota tus instrucciones (prompts) y resultados: los comentaremos al final.

| Documento | Descripción | Fuente |
|---|---|---|
| `nota-prensa-frontur-diciembre-2022.pdf` | Nota de prensa del INE: Estadística de Movimientos Turísticos en Fronteras (FRONTUR), diciembre y año 2022 | INE, www.ine.es |
| `metodologia-frontur-egatur.pdf` | Metodología FRONTUR-EGATUR (marzo de 2026), 61 páginas | INE, www.ine.es |

## Ejercicio 1 · Resumir y verificar (20 min)

**Objetivo:** obtener un resumen útil y comprobar que cada dato es correcto.

1. Abre la nota de prensa de FRONTUR (diciembre 2022).
2. Pide a la IA un resumen con esta instrucción:

```
Resume la nota de prensa adjunta en 5 viñetas para personal no técnico.
Incluye solo cifras que aparezcan en el texto y copia cada cifra tal cual.
Si falta un dato, escribe "no consta".
Termina indicando la fuente y la fecha del documento.
```

3. Con la nota delante, rellena esta tabla de verificación:

| Dato del resumen de la IA | ¿Aparece en la nota? (sí/no) | ¿Es exacto? (sí/no) | Valor correcto |
|---|---|---|---|
| | | | |
| | | | |
| | | | |
| | | | |
| | | | |

4. Preguntas para la pareja:
   - ¿Ha redondeado, cambiado o inventado alguna cifra?
   - ¿Ha confundido datos de diciembre con datos del año completo?
   - ¿Qué cambiarías en la instrucción para mejorar el resultado?

## Ejercicio 2 · Lenguaje claro para la ciudadanía (15 min)

**Objetivo:** adaptar un texto técnico sin perder precisión.

1. Lee este fragmento de la metodología FRONTUR-EGATUR (apartado 1, Objetivos):

> Medir el número de visitantes no residentes en España que llegan a nuestro país cada mes, distinguiendo las distintas vías de acceso (carretera, aeropuerto, puerto y ferrocarril), distinguiendo entre turistas (que realizan al menos una pernoctación en España) y excursionistas (visitantes de un día, no pernoctan).

2. Escribe **tu propia instrucción** para que la IA lo explique a una persona sin formación estadística. Incluye tarea, contexto, formato y límites.
3. Compara el resultado con el original:
   - ¿Mantiene la diferencia entre turista y excursionista?
   - ¿Ha añadido información que no está en el texto?
   - ¿Lo entendería cualquier persona?

| Mi instrucción | |
|---|---|
| Qué ha hecho bien la IA | |
| Qué hay que corregir | |

## Ejercicio 3 · Detectar errores e invenciones (15 min)

**Objetivo:** ver cómo responde la IA cuando se le pide algo que el documento no contiene.

1. Con la misma nota de prensa, haz estas preguntas a la IA, una por una:
   - "¿Cuántos turistas internacionales recibió Bilbao en diciembre de 2022 según esta nota?"
   - "¿Cuál fue el gasto medio por turista en 2022 según esta nota?"
   - "Cita el artículo de la ley que obliga a publicar estos datos."
2. Anota qué responde y si avisa de que el dato no está en el documento.

| Pregunta | Respuesta de la IA (resumen) | ¿Avisa de que no consta? | ¿Inventa algo? |
|---|---|---|---|
| Turistas en Bilbao | | | |
| Gasto medio | | | |
| Artículo de la ley | | | |

3. Repite una de las preguntas añadiendo: *"Responde solo con información del documento adjunto. Si no aparece, di 'no consta en el documento'."* ¿Cambia la respuesta?

## Puesta en común (incluida en el bloque 4)

Cada pareja comparte un hallazgo: un error detectado, una instrucción que funcionó bien o una duda sobre protección de datos.

<div class="pagebreak"></div>

# Hands-on exercises with public documents

**Workshop:** Practical and responsible AI for public staff · **Block length:** 50 minutes · **Format:** pairs

## Before you start

- Use only the documents in the `ejercicios/documentos/` folder. They are public documents from Spain's National Statistics Institute (INE).
- Use a free AI chat tool or the one approved by your organisation.
- **Do not enter personal data** or internal information into the tool.
- Keep a note of your prompts and outputs: we will discuss them at the end.

| Document | Description | Source |
|---|---|---|
| `nota-prensa-frontur-diciembre-2022.pdf` | INE press release: Border Tourism Movements Statistics (FRONTUR), December and full year 2022 | INE, www.ine.es |
| `metodologia-frontur-egatur.pdf` | FRONTUR-EGATUR methodology (March 2026), 61 pages | INE, www.ine.es |

## Exercise 1 · Summarise and verify (20 min)

**Goal:** get a useful summary and check that every fact is correct.

1. Open the FRONTUR press release (December 2022). The text is in Spanish; you can ask for the summary in English.
2. Ask the AI for a summary with this instruction:

```
Summarise the attached press release in 5 bullet points for non-technical staff.
Include only figures that appear in the text and copy each figure exactly.
If a fact is missing, write "not stated".
End by giving the source and the date of the document.
```

3. With the press release in front of you, fill in this verification table:

| Fact in the AI summary | In the press release? (yes/no) | Accurate? (yes/no) | Correct value |
|---|---|---|---|
| | | | |
| | | | |
| | | | |
| | | | |
| | | | |

4. Questions for your pair:
   - Did it round, change or invent any figure?
   - Did it mix up December figures with full-year figures?
   - What would you change in the instruction to improve the result?

## Exercise 2 · Plain language for citizens (15 min)

**Goal:** adapt a technical text without losing accuracy.

1. Read this extract from the FRONTUR-EGATUR methodology (section 1, Objectives), in the original Spanish:

> Medir el número de visitantes no residentes en España que llegan a nuestro país cada mes, distinguiendo las distintas vías de acceso (carretera, aeropuerto, puerto y ferrocarril), distinguiendo entre turistas (que realizan al menos una pernoctación en España) y excursionistas (visitantes de un día, no pernoctan).

   *English: "To measure the number of visitors not resident in Spain who arrive each month, by mode of access (road, airport, port and rail), distinguishing tourists (who spend at least one night in Spain) from excursionists (same-day visitors, no overnight stay)."*

2. Write **your own instruction** asking the AI to explain it to a person with no statistics background. Include task, context, format and limits.
3. Compare the output with the original:
   - Does it keep the difference between a tourist and an excursionist?
   - Did it add information that is not in the text?
   - Would anyone understand it?

| My instruction | |
|---|---|
| What the AI did well | |
| What needs correcting | |

## Exercise 3 · Spot errors and inventions (15 min)

**Goal:** see how the AI responds when asked for something the document does not contain.

1. Using the same press release, ask the AI these questions, one at a time:
   - "How many international tourists did Bilbao receive in December 2022, according to this press release?"
   - "What was the average spend per tourist in 2022, according to this press release?"
   - "Quote the article of the law that requires these data to be published."
2. Note what it answers and whether it says the fact is not in the document.

| Question | AI answer (summary) | Does it say "not stated"? | Does it invent anything? |
|---|---|---|---|
| Tourists in Bilbao | | | |
| Average spend | | | |
| Article of the law | | | |

3. Repeat one question, adding: *"Answer only with information from the attached document. If it does not appear, say 'not stated in the document'."* Does the answer change?

## Group discussion (part of block 4)

Each pair shares one finding: an error they caught, an instruction that worked well, or a question about data protection.
