// Genera detective-workflow.json a partir de ../SKILL.md.
// Uso: node detective-problemas/n8n/build-workflow.mjs
// Si cambiás SKILL.md, corré esto de nuevo y reimportá el workflow en n8n.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const skill = fs.readFileSync(path.join(here, "..", "SKILL.md"), "utf8");
const systemPrompt = skill.replace(/^---[\s\S]*?---\s*/, "").trim();

const schema = {
  type: "object",
  additionalProperties: false,
  required: [
    "problema_principal", "horas_semana", "clientes_mes", "pesos_mes",
    "detalle_calculo", "supuestos", "frase_textual", "veredicto",
    "motivo_veredicto", "por_donde_entrar", "preguntas_siguientes",
  ],
  properties: {
    problema_principal: { type: "string", description: "Una frase." },
    horas_semana: { type: "number", description: "Horas por semana que pierde." },
    clientes_mes: { type: "number", description: "Clientes o turnos perdidos por mes." },
    pesos_mes: { type: "number", description: "Costo total estimado en pesos uruguayos por mes." },
    detalle_calculo: { type: "string", description: "El cálculo en una o dos líneas." },
    supuestos: { type: "string", description: "Valores supuestos porque no estaban en las respuestas. Vacío si no hubo." },
    frase_textual: { type: "string", description: "Frase textual del dueño que muestra el dolor, o 'no hubo'." },
    veredicto: { type: "string", enum: ["verde", "amarillo", "rojo"] },
    motivo_veredicto: { type: "string", description: "Por qué, en una o dos frases." },
    por_donde_entrar: { type: "string", description: "Módulo o solución con la que abrir la venta." },
    preguntas_siguientes: { type: "array", items: { type: "string" }, description: "2 o 3 preguntas para la próxima charla." },
  },
};

// --- Código de los nodos Code (se guardan como texto dentro del JSON) ---
const armarPedido = `const SYSTEM = ${JSON.stringify(systemPrompt)};
const SCHEMA = ${JSON.stringify(schema)};

const f = $input.first().json;
const precio = f['Precio de tu sistema por mes ($)'] || 'no lo dijo (usá $3.000)';
const usuario = [
  'Analizá esta entrevista de descubrimiento.',
  '',
  'Negocio: ' + (f['Negocio'] || ''),
  'Rubro: ' + (f['Rubro'] || ''),
  '¿El que decide estuvo en la charla?: ' + (f['¿El que decide estuvo en la charla?'] || 'no se sabe'),
  'Ticket promedio ($): ' + (f['Ticket promedio ($)'] || 'no lo dijo'),
  'Precio de mi sistema por mes ($): ' + precio,
  '',
  'Respuestas / notas de la visita:',
  f['Respuestas y notas de la visita'] || '',
].join('\\n');

return [{ json: { body: {
  model: 'claude-opus-5-5',
  max_tokens: 16000,
  fallbacks: 'default',
  output_config: { effort: 'medium', format: { type: 'json_schema', schema: SCHEMA } },
  system: SYSTEM,
  messages: [{ role: 'user', content: usuario }],
} } }];`;

const interpretar = `const r = $input.first().json;
const form = $('Formulario de visita').first().json;

if (r.stop_reason === 'refusal') {
  throw new Error('Claude no quiso analizar esto: ' + JSON.stringify(r.stop_details));
}
if (r.stop_reason === 'max_tokens') {
  throw new Error('La respuesta se cortó (max_tokens). Acortá las notas o subí max_tokens.');
}
const texto = (r.content || []).filter(b => b.type === 'text').map(b => b.text).join('');
const a = JSON.parse(texto);

const semaforo = { verde: '🟢 Vendé', amarillo: '🟡 Esperá', rojo: '🔴 Soltalo' }[a.veredicto];
const pesos = n => '$' + Math.round(n).toLocaleString('es-UY');

return [{ json: {
  fecha: new Date().toISOString().slice(0, 10),
  negocio: form['Negocio'],
  rubro: form['Rubro'],
  contacto: form['Contacto (tel/WhatsApp)'] || '',
  veredicto: a.veredicto,
  semaforo,
  problema_principal: a.problema_principal,
  horas_semana: a.horas_semana,
  clientes_mes: a.clientes_mes,
  pesos_mes: a.pesos_mes,
  costo_texto: a.horas_semana + ' hs/semana · ' + a.clientes_mes + ' clientes/mes · ' + pesos(a.pesos_mes) + '/mes',
  detalle_calculo: a.detalle_calculo,
  supuestos: a.supuestos,
  frase_textual: a.frase_textual,
  motivo_veredicto: a.motivo_veredicto,
  por_donde_entrar: a.por_donde_entrar,
  preguntas_siguientes: a.preguntas_siguientes.map(p => '• ' + p).join('\\n'),
} }];`;

const resumen = (j) => `={{
'Problema principal: ' + ${j}.problema_principal + '\\n' +
'Cuánto le cuesta: ' + ${j}.costo_texto + '\\n' +
'  (' + ${j}.detalle_calculo + ')\\n' +
(${j}.supuestos ? 'Supuestos: ' + ${j}.supuestos + '\\n' : '') +
'Lo que dijo textual: ' + ${j}.frase_textual + '\\n' +
'¿Vale la pena? ' + ${j}.semaforo + ' — ' + ${j}.motivo_veredicto + '\\n' +
'Por dónde entrarle: ' + ${j}.por_donde_entrar + '\\n\\n' +
'Te falta averiguar:\\n' + ${j}.preguntas_siguientes }}`;

const J = "$('Interpretar respuesta').item.json";

const workflow = {
  name: "Detective de problemas – Melo",
  nodes: [
    {
      id: "a1", name: "Formulario de visita", type: "n8n-nodes-base.formTrigger", typeVersion: 2.2,
      position: [0, 0], webhookId: "detective-problemas-form",
      parameters: {
        formTitle: "Detective de problemas",
        formDescription: "Cargá lo que te contó el dueño. En un minuto tenés el veredicto.",
        formFields: { values: [
          { fieldLabel: "Negocio", requiredField: true },
          { fieldLabel: "Rubro", fieldType: "dropdown", requiredField: true,
            fieldOptions: { values: [{ option: "Taller" }, { option: "Clínica dental" }, { option: "Clínica estética" }, { option: "Otro" }] } },
          { fieldLabel: "Contacto (tel/WhatsApp)" },
          { fieldLabel: "¿El que decide estuvo en la charla?", fieldType: "dropdown",
            fieldOptions: { values: [{ option: "Sí" }, { option: "No" }, { option: "No sé" }] } },
          { fieldLabel: "Ticket promedio ($)", fieldType: "number" },
          { fieldLabel: "Precio de tu sistema por mes ($)", fieldType: "number" },
          { fieldLabel: "Respuestas y notas de la visita", fieldType: "textarea", requiredField: true },
        ] },
        options: {},
      },
    },
    {
      id: "a2", name: "Armar pedido", type: "n8n-nodes-base.code", typeVersion: 2,
      position: [220, 0], parameters: { jsCode: armarPedido },
    },
    {
      id: "a3", name: "Claude analiza", type: "n8n-nodes-base.httpRequest", typeVersion: 4.2,
      position: [440, 0],
      parameters: {
        method: "POST",
        url: "https://api.anthropic.com/v1/messages",
        authentication: "genericCredentialType",
        genericAuthType: "httpHeaderAuth",
        sendHeaders: true,
        headerParameters: { parameters: [
          { name: "anthropic-version", value: "2023-06-01" },
          { name: "anthropic-beta", value: "server-side-fallback-2026-07-01" },
        ] },
        sendBody: true,
        specifyBody: "json",
        jsonBody: "={{ JSON.stringify($json.body) }}",
        options: { timeout: 300000 },
      },
      credentials: { httpHeaderAuth: { id: "", name: "Anthropic API key" } },
      retryOnFail: true, maxTries: 3, waitBetweenTries: 5000,
    },
    {
      id: "a4", name: "Interpretar respuesta", type: "n8n-nodes-base.code", typeVersion: 2,
      position: [660, 0], parameters: { jsCode: interpretar },
    },
    {
      id: "a5", name: "Guardar en planilla", type: "n8n-nodes-base.googleSheets", typeVersion: 4.5,
      position: [880, -100],
      parameters: {
        operation: "append",
        documentId: { __rl: true, mode: "url", value: "PEGÁ_ACÁ_LA_URL_DE_TU_PLANILLA" },
        sheetName: { __rl: true, mode: "name", value: "Prospectos" },
        columns: { mappingMode: "autoMapInputData", value: {} },
        options: {},
      },
      credentials: { googleSheetsOAuth2Api: { id: "", name: "Google Sheets" } },
    },
    {
      id: "a6", name: "Mostrar veredicto", type: "n8n-nodes-base.form", typeVersion: 1,
      position: [1100, -100],
      parameters: {
        operation: "completion",
        completionTitle: `={{ ${J}.semaforo + ' — ' + ${J}.negocio }}`,
        completionMessage: resumen(J),
        options: {},
      },
    },
    {
      id: "a7", name: "¿Es verde?", type: "n8n-nodes-base.if", typeVersion: 2,
      position: [880, 100],
      parameters: {
        conditions: {
          options: { caseSensitive: true, leftValue: "", typeValidation: "strict" },
          conditions: [{ id: "c1", leftValue: "={{ $json.veredicto }}", rightValue: "verde",
            operator: { type: "string", operation: "equals" } }],
          combinator: "and",
        },
        options: {},
      },
    },
    {
      id: "a8", name: "Avisarme por mail", type: "n8n-nodes-base.gmail", typeVersion: 2.1,
      position: [1100, 100],
      parameters: {
        sendTo: "TU_EMAIL@gmail.com",
        subject: "={{ '🟢 Llamalo: ' + $json.negocio + ' (' + $json.rubro + ') pierde $' + Math.round($json.pesos_mes).toLocaleString('es-UY') + '/mes' }}",
        emailType: "text",
        message: "={{ 'Contacto: ' + $json.contacto + '\\n\\n' + " + resumen("$json").slice(4, -3) + " }}",
        options: {},
      },
      credentials: { gmailOAuth2: { id: "", name: "Gmail" } },
    },
  ],
  connections: {
    "Formulario de visita": { main: [[{ node: "Armar pedido", type: "main", index: 0 }]] },
    "Armar pedido": { main: [[{ node: "Claude analiza", type: "main", index: 0 }]] },
    "Claude analiza": { main: [[{ node: "Interpretar respuesta", type: "main", index: 0 }]] },
    "Interpretar respuesta": { main: [[
      { node: "Guardar en planilla", type: "main", index: 0 },
      { node: "¿Es verde?", type: "main", index: 0 },
    ]] },
    "Guardar en planilla": { main: [[{ node: "Mostrar veredicto", type: "main", index: 0 }]] },
    "¿Es verde?": { main: [[{ node: "Avisarme por mail", type: "main", index: 0 }], []] },
  },
  settings: { executionOrder: "v1" },
  pinData: {},
};

const out = path.join(here, "detective-workflow.json");
fs.writeFileSync(out, JSON.stringify(workflow, null, 2) + "\n");
console.log("Escrito:", out);
