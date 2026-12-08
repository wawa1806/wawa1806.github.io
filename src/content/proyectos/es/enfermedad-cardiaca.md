---
title: 'Predicción de enfermedad cardíaca sin perder enfermos'
category: 'ML clásico · Salud'
summary: 'Clasificación con scikit-learn sobre 918 pacientes. El foco está en la calidad de los datos, en elegir el umbral para un uso de screening y en detectar un posible atajo del modelo.'
date: 2026-11-24
status: terminado
featured: true
order: 5
stack: ['Python', 'pandas', 'scikit-learn', 'matplotlib', 'uv']
figure: '../../../assets/diagramas/enfermedad-cardiaca.svg'
repo: 'https://github.com/wawa1806/ML-heart-failure'
cover: '../../../assets/proyectos/heart-tasa-categoricas.png'
coverAlt: 'Tasa de enfermedad cardíaca por categoría de seis variables (sexo, tipo de dolor torácico, glicemia en ayunas, ECG en reposo, angina de ejercicio y pendiente del ST), comparada con la tasa global de 55 %.'
metrics:
  - value: '0,96'
    label: 'recall de enfermos en test'
  - value: '0,94'
    label: 'ROC-AUC en test'
  - value: '10 → 4'
    label: 'enfermos no detectados (umbral ajustado)'
home: true
---

## El problema

Predecir si un paciente tiene enfermedad cardíaca a partir de datos clínicos y de una prueba de esfuerzo ([Heart Failure Prediction](https://www.kaggle.com/datasets/fedesoriano/heart-failure-prediction), 918 pacientes de 5 bases del UCI). En un problema clínico, el error más grave es el **falso negativo**: un enfermo clasificado como sano. Por eso la métrica principal es el recall de la clase enfermo, acompañado del ROC-AUC.

## Calidad de los datos

- **`Cholesterol = 0` en 172 pacientes (19 %).** Es un valor imposible, así que lo traté como faltante. Pero no falta al azar: el 88 % de esos pacientes está enfermo, contra el 48 % del resto. En vez de eliminar las filas, imputé la mediana y agregué una columna que indica el faltante.
- **`RestingBP = 0` en un paciente:** eliminado.
- **`Oldpeak` negativo en 13 pacientes:** se mantuvieron, porque el segmento ST puede deprimirse o elevarse.

## Modelos

Con validación cruzada estratificada de 5 folds, la regresión logística, Random Forest y Gradient Boosting quedaron empatados (diferencias menores que la desviación entre folds). Elegí la **regresión logística** por ser la más simple e interpretable.

## Elegir el umbral

Ajusté el umbral de decisión con validación cruzada **solo en train**, buscando recall ≥ 0,95 con la mayor precisión posible. Salió 0,275 y lo apliqué una sola vez al test:

| Umbral | Recall | Precisión | Enfermos no detectados | Sanos mal clasificados |
|---|---|---|---|---|
| 0,5 (por defecto) | 0,90 | 0,89 | 10 de 102 | 11 de 82 |
| **0,275** | **0,96** | **0,81** | **4 de 102** | **23 de 82** |

Es un compromiso razonable para **screening** (decidir a quién hacerle más exámenes), no para un diagnóstico.

## Un posible atajo

El colesterol casi no influye por su valor, pero **su ausencia sí**: es la segunda variable más importante según *permutation importance*. Como los faltantes probablemente vienen de hospitales específicos, el modelo podría estar aprendiendo en parte **de qué hospital viene el paciente** y no un efecto fisiológico. En un centro donde siempre se mide el colesterol, esa señal desaparecería.

## Limitaciones

Dataset pequeño, datos de los años 80 de cinco centros con protocolos distintos y sin validación externa. Son asociaciones, no causas, y no es una herramienta clínica.
