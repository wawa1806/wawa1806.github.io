---
title: 'LLM local que clasifica y justifica el riesgo de mortalidad en lista de espera quirúrgica'
category: 'LLMs · Machine learning'
summary: 'Memoria de título: fine-tuning con LoRA de Qwen3.5-4B en una GPU de consumo, con datos sintéticos. Clasifica el riesgo (Bajo, Medio, Alto), justifica cada decisión y supera a dos modelos de más de 100B parámetros.'
date: 2026-08-01
status: terminado
order: 1
stack: ['Python', 'PyTorch', 'HuggingFace', 'LoRA / PEFT', 'LLM Evaluation', 'pandas', 'XGBoost']
figure: '../../../assets/experiencia/udec.jpg'
metrics:
  - value: '0,37 → 0,88'
    label: 'F1-macro (modelo base → ajustado)'
  - value: '0,81'
    label: 'Cohen’s κ en test'
  - value: '< 10 GB'
    label: 'VRAM para correrlo'
  - value: '99,1 %'
    label: 'justificaciones sin alucinación'
type: experiencia
privateRepo: true
report: '/docs/memoria-lukas-estay.pdf'
home: true
---

Memoria de título de Ingeniería Civil Biomédica (Universidad de Concepción, 2026), calificada con nota 7,0.

## El problema

En una lista de espera quirúrgica, no todos los pacientes tienen el mismo riesgo de empeorar o morir mientras esperan. Priorizar bien exige estimar ese riesgo y, en salud, **explicar por qué**: un clínico no va a confiar en una etiqueta sin razones. Además, los datos clínicos son sensibles, así que un modelo que **corra localmente**, sin enviar datos a una API externa, tiene una ventaja práctica clara.

La pregunta fue: ¿puede un LLM pequeño, ajustado en hardware de consumo, clasificar el riesgo y justificarlo mejor que modelos mucho más grandes?

## Qué hice

1. **Gold Standard con expertos (método Delphi).** Tres rondas con expertos clínicos para acordar qué variables pesan en el riesgo y cuánto. De ahí salió una ecuación de puntaje.
2. **Dataset sintético.** Generé pacientes sintéticos estructurados con Python (pandas, NumPy), los validé estadísticamente y los etiqueté con la ecuación del Delphi. **No se usaron datos de pacientes reales.**
3. **Razonamientos de referencia.** Un modelo profesor (Gemma 4 31B) escribió para cada paciente de entrenamiento un razonamiento clínico de 10 secciones que termina en la clase.
4. **Fine-tuning supervisado con LoRA.** Ajusté Qwen3.5-4B (r = 16, α = 32, capas q/k/v/o, bf16) en una RTX 4070 de 12 GB, para que aprendiera a razonar y clasificar como el profesor.
5. **Evaluación.** Comparé contra el modelo base con distintas estrategias de prompting y contra dos modelos de más de 100B parámetros vía API, en 441 pacientes de test (215 Bajo, 183 Medio, 43 Alto). La calidad de las justificaciones la evaluó un **LLM-as-a-Judge** (DeepSeek-V4-Pro) con rúbricas que diseñé.

## Resultados

| Modelo | Estrategia | F1-macro | Cohen’s κ |
|---|---|---|---|
| Qwen3.5-4B | Zero-shot | 0,368 | 0,187 |
| Qwen3.5-4B | Few-shot estructurado | 0,596 | 0,438 |
| Qwen3.5-122B-A10B | Zero-shot | 0,533 | 0,390 |
| GPT-OSS-120B | Zero-shot estructurado | 0,676 | 0,512 |
| **Qwen3.5-4B + LoRA** | — | **0,877** | **0,809** |

- El modelo ajustado llega a 0,889 de accuracy y sus errores son solo entre **clases adyacentes**: nunca confunde Bajo con Alto.
- Según el juez, el 99,1 % de sus justificaciones no tiene alucinaciones, la tasa más alta de todas las configuraciones evaluadas.
- Corre localmente con menos de 10 GB de VRAM.

## Lo que aprendí al revisarlo con honestidad

- **Un clasificador clásico es una buena vara.** Un XGBoost sobre las mismas variables (con Optuna) llega a 0,899 de F1-macro, algo más que el LLM, pero no explica nada. El aporte del LLM no es solo clasificar, sino **clasificar y justificar** con un rendimiento comparable.
- **El razonamiento no es decorativo.** En una ablación le quité al modelo partes de su propio razonamiento antes de pedirle la clase: con las 8 secciones de evaluación, el F1-macro es 0,877; sin ninguna, cae a 0,665. La clasificación depende de lo que razona.

## Limitaciones

Todos los pacientes son sintéticos, y las etiquetas vienen de una ecuación construida por consenso de expertos. Antes de pensar en un uso clínico haría falta validar con datos reales y con evaluación prospectiva.

El repositorio es privado por ahora.
