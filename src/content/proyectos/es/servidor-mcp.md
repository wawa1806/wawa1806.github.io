---
title: 'Servidor MCP con confirmación humana para operaciones bancarias simuladas'
category: 'Agentes de IA · MCP'
summary: 'Servidor Model Context Protocol en Python que deja a un agente de IA consultar saldos y transferir dinero entre cuentas ficticias, pero solo después de que una persona lo confirma.'
date: 2026-10-15
status: terminado
featured: true
order: 2
stack: ['Python', 'MCP SDK', 'pytest', 'anyio', 'uv']
figure: '../../../assets/diagramas/servidor-mcp.svg'
repo: 'https://github.com/wawa1806/AprenderMCP'
metrics:
  - value: '15'
    label: 'tests con un cliente MCP en memoria'
  - value: 'Human-in-the-loop'
    label: 'confirmación antes de mover dinero'
---

## El problema

Conectar un agente de IA a operaciones reales tiene un riesgo obvio: que ejecute algo irreversible por error. Quise aprender MCP de punta a punta con un caso donde ese riesgo importa, mover dinero, y resolverlo bien: **el agente propone, la persona confirma**.

Los datos son ficticios y viven en memoria (dos cuentas de ejemplo). No hay conexión con ningún banco.

## Qué hice

El servidor expone las cuatro piezas de MCP:

| Tipo | Nombre | Qué hace |
|---|---|---|
| Tool (solo lectura) | `consultar_saldo` | Devuelve el titular y el saldo de una cuenta. |
| Tool (destructiva) | `transferir` | Mueve dinero entre dos cuentas, solo si el usuario lo confirma. |
| Resource | `banco://reglamento` | Reglas del banco: límite por transferencia, prohibido transferir a la misma cuenta, confirmación obligatoria. |
| Prompt | `planificar_transferencia` | Guía al agente para revisar saldo y reglas y proponer un plan antes de transferir. |

Las tools llevan *annotations* (`readOnlyHint`, `destructiveHint`…) para que el cliente sepa cuáles modifican datos.

## Decisiones de diseño

- **Validar antes de preguntar.** Si el monto supera el límite, una cuenta no existe o no hay fondos, el servidor responde con el error de inmediato y nunca le muestra el formulario de confirmación al usuario.
- **La confirmación es de la persona, no del agente.** Se pide con *elicitation* en medio de la llamada, y el formulario muestra el titular de destino para que se sepa a quién se le transfiere.
- **Errores pensados para el agente.** Cada error dice qué falló y qué hacer: el formato esperado del ID, el saldo disponible o "no lo reintentes a menos que el usuario lo indique".
- **Una sola fuente de verdad.** El límite por transferencia es una constante que usan la validación, la descripción de la tool, el reglamento y el prompt.

## Tests

15 tests con pytest usan un **cliente MCP en memoria** conectado directo al servidor, con un usuario simulado que acepta, rechaza o cancela. Cubren, entre otras cosas, que **no se mueva dinero** si el usuario no confirma y que las validaciones fallen sin mostrar el formulario.
