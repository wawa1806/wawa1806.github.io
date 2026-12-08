---
title: 'Clasificación de cáncer de mama (Wisconsin Diagnostic)'
category: 'ML clásico · Salud'
summary: 'Clasificador maligno/benigno sobre 569 muestras de aspiración con aguja fina, con un pipeline de scikit-learn que evita fuga de datos y prioriza el recall de la clase maligna.'
date: 2025-12-01
status: terminado
order: 4
stack: ['Python', 'scikit-learn', 'pandas', 'matplotlib']
repo: 'https://github.com/wawa1806/Ds-Project-breast-cancer-wisconsin'
cover: '../../../assets/proyectos/cancer-mama-infografia.png'
coverAlt: 'Infografía del proyecto: recall maligno 97,6 %, ROC-AUC 0,998, accuracy 99,1 %, 1 falso negativo y 0 falsos positivos, matriz de confusión y curva ROC en test.'
metrics:
  - value: '97,6 %'
    label: 'recall de la clase maligna'
  - value: '0,998'
    label: 'ROC-AUC en test'
  - value: '1 / 0'
    label: 'falsos negativos / positivos'
featured: true
home: true
figure: '../../../assets/diagramas/cancer-mama.svg'
---

## Enfoque

Un falso negativo (un tumor maligno etiquetado como benigno) cuesta más que un falso positivo, así que la métrica principal es el **recall de la clase maligna**.

1. Partición 80/20 **estratificada** antes de cualquier transformación.
2. `Pipeline` de scikit-learn con `StandardScaler` + modelo, para que el escalado se ajuste solo en train.
3. `GridSearchCV` con `StratifiedKFold(5)` sobre train, optimizando el recall de maligno.
4. El test se evalúa una sola vez.

## Resultado

| Modelo | Accuracy | Recall (maligno) | ROC-AUC |
|---|---|---|---|
| Dummy (clase mayoritaria) | 0,632 | 0,000 | 0,500 |
| **Regresión logística** | **0,991** | **0,976** | **0,998** |
| Random forest | 0,965 | 0,929 | 0,996 |

La regresión logística regularizada fue la elegida: más simple y con mejor recall (1 falso negativo y 0 falsos positivos en 114 casos de test).

## Limitaciones

569 muestras de un solo centro, con variables ya diseñadas (no hay imagen cruda). Las variables de tamaño están casi duplicadas, así que los coeficientes no se leen como efectos independientes. No reemplaza un diagnóstico clínico.
