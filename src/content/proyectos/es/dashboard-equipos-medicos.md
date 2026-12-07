---
title: 'Dashboard de mantenimiento para 2.000 equipos médicos'
category: 'BI · Pipeline de datos'
summary: 'Dashboard en Power BI sobre un modelo estrella y un pipeline reproducible en Python con tests y CI. Muestra que el 3,5 % de los equipos concentra el 51 % del costo.'
date: 2026-08-03
status: terminado
featured: true
order: 3
stack: ['Power BI', 'DAX', 'Python', 'pytest', 'ruff', 'GitHub Actions']
figure: '../../../assets/diagramas/dashboard-equipos-medicos.svg'
repo: 'https://github.com/wawa1806/hospital-equipment-dashboard'
cover: '../../../assets/proyectos/dashboard-resumen.png'
coverAlt: 'Página de resumen ejecutivo del dashboard: disponibilidad 99,4 %, avance del plan anual, costos de mantenimiento, órdenes por mes y costo por servicio clínico.'
metrics:
  - value: '2.000'
    label: 'equipos simulados'
  - value: '51 %'
    label: 'del costo en el 3,5 % de los equipos'
  - value: '27'
    label: 'tests y CI en verde'
---

## El problema

Los hospitales gestionan cientos de equipos médicos, y su información suele estar repartida en varias planillas. Eso hace difícil responder preguntas básicas: cuánto cuesta mantener cada tipo de equipo, si se está cumpliendo el plan preventivo o qué equipos convendría reemplazar. Lo vi de cerca en mi práctica en la Unidad de Equipos Médicos del Hospital Penco-Lirquén.

## Qué hice

- **Datos sintéticos y reproducibles.** Un pipeline en Python genera un hospital chileno ficticio de complejidad media-alta: 2.000 equipos, órdenes de trabajo y planes de mantención entre enero de 2023 y junio de 2026, con semilla fija.
- **Modelo estrella.** Dos tablas de hechos (órdenes de trabajo y plan de mantenimiento) y dimensiones de equipo, ubicación, técnico, tipo de mantenimiento y fecha.
- **Dashboard de cuatro páginas.** Resumen ejecutivo, confiabilidad (MTBF, MTTR, órdenes abiertas), costos y garantías, y un *drill-through* por clase funcional.
- **Ingeniería de software.** 27 tests con pytest, linting con ruff, CI en GitHub Actions y el modelo de Power BI versionado como PBIP.

## Hallazgos

- **Concentración de costos:** imagenología concentra el 51 % del costo con solo el 3,5 % de los equipos; dentro de esa clase, tomógrafos y resonadores suman el 71 %.
- **Garantías:** el 94 % de los equipos tiene la garantía vencida o sin registrar, así que el primer paso sería un catastro.
- **Estacionalidad:** en invierno suben los mantenimientos correctivos, lo que sugiere reforzar el preventivo antes.

## Decisiones de diseño

- **Cumplimiento sobre planes evaluables, no sobre el total.** Un plan cuya ventana aún no vence no está incumplido, sino pendiente.
- **MTBF de flota con numerador corregido.** Calcularlo como "promedio entre fallas consecutivas" ignora a los equipos más confiables (221 frente a 638 días). Además conté el tiempo operativo de cada equipo desde su fecha de adquisición: sin esa corrección, el MTBF se sobreestimaba un 12 %.

## Limitaciones

Los equipos dados de baja no tienen fecha asignada, no se modelan feriados y no hay seguridad por servicio (RLS).
