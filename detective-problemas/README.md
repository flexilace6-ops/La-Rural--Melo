# Detective de problemas

Dos piezas:

- **`SKILL.md`**: la skill. Tiene las preguntas por rubro, las fórmulas de costo y los criterios para decidir si vale la pena venderle. Sirve como skill de Claude y además es el "cerebro" del workflow de n8n.
- **`n8n/detective-workflow.json`**: la automatización para importar en n8n.

## Qué hace la automatización

```
Formulario de visita → Claude analiza → Guarda en Google Sheets → Te muestra el veredicto en pantalla
                                       ↘ Si es 🟢 verde → Te manda un mail "Llamalo"
```

1. Volvés de la visita y completás un formulario desde el celular: negocio, rubro, contacto, si estuvo el que decide, ticket promedio, precio de tu sistema y las notas (podés pegar el audio transcrito).
2. Claude aplica la skill y devuelve el problema principal, cuánto le cuesta (horas, clientes y $ por mes), la frase textual, el semáforo y por dónde entrarle.
3. Queda guardado en una planilla de prospectos.
4. Ves el veredicto apenas mandás el formulario.
5. Si es verde, te llega un mail para que no se te enfríe.

## Cómo instalarla (unos 15 minutos)

1. **Importar:** en n8n, *Workflows → Import from File* y elegí `n8n/detective-workflow.json`.
2. **Clave de Claude:** sacá una API key en console.anthropic.com. En el nodo **Claude analiza** creá una credencial *Header Auth*:
   - Name: `x-api-key`
   - Value: tu clave
3. **Planilla:** creá un Google Sheet con una hoja llamada `Prospectos` y estos encabezados en la fila 1:
   `fecha, negocio, rubro, contacto, veredicto, semaforo, problema_principal, horas_semana, clientes_mes, pesos_mes, costo_texto, detalle_calculo, supuestos, frase_textual, motivo_veredicto, por_donde_entrar, preguntas_siguientes`
   En el nodo **Guardar en planilla** conectá tu cuenta de Google y pegá la URL de la planilla.
4. **Mail:** en **Avisarme por mail** conectá Gmail y cambiá `TU_EMAIL@gmail.com` por tu correo.
5. **Activar:** activá el workflow y abrí la *Production URL* del nodo **Formulario de visita**. Guardala como acceso directo en el celular.

## Probala con este caso

- Negocio: Estética Ana · Rubro: Clínica estética · Decide: Sí · Ticket: 1200 · Precio: 2500
- Notas: *"Somos 3. Agenda en cuaderno y WhatsApp. Se me caen 5 o 6 turnos por semana, no cobro seña. Vendo paquetes de 6 depilaciones y lo anoto en una libreta, ya tuve 2 peleas con clientas por sesiones. Contesto WhatsApp hasta las 11 de la noche, me vuelvo loca. Probé una app pero era en inglés y la dejé."*

Lo esperable: 🟢 verde, el problema son los turnos caídos sin seña (unos $26.000 por mes), y la forma de entrarle es con recordatorios automáticos más seña.

## Si cambiás la skill

Editá `SKILL.md`, corré `node detective-problemas/n8n/build-workflow.mjs` y volvé a importar el JSON. Así la skill y el workflow no se desfasan.

## Detalles técnicos

- Modelo: `claude-opus-5-5` con salida JSON estructurada (`output_config.format`), así que la respuesta siempre trae los mismos campos.
- Incluye `fallbacks: "default"`: si el modelo rechaza el pedido, la API lo reintenta sola con otro modelo.
- Reintenta 3 veces si falla la red. Si la respuesta viene rechazada o cortada, el nodo **Interpretar respuesta** frena con un error claro.
- Costo aproximado: menos de USD 0,10 por análisis.
