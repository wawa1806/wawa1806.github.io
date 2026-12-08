---
title: 'Predicting heart disease without missing sick patients'
category: 'Classic ML · Healthcare'
summary: 'Classification with scikit-learn on 918 patients. The focus is on data quality, on choosing the threshold for screening, and on spotting a possible shortcut in the model.'
date: 2026-11-24
status: terminado
featured: true
order: 5
stack: ['Python', 'pandas', 'scikit-learn', 'matplotlib', 'uv']
figure: '../../../assets/diagramas/enfermedad-cardiaca.svg'
repo: 'https://github.com/wawa1806/ML-heart-failure'
cover: '../../../assets/proyectos/heart-tasa-categoricas.png'
coverAlt: 'Heart disease rate by category for six variables (sex, chest pain type, fasting blood sugar, resting ECG, exercise angina and ST slope), compared with the overall rate of 55%.'
metrics:
  - value: '0.96'
    label: 'recall for sick patients on test'
  - value: '0.94'
    label: 'ROC-AUC on test'
  - value: '10 → 4'
    label: 'missed sick patients (tuned threshold)'
home: true
---

## The problem

Predict whether a patient has heart disease from clinical data and an exercise test ([Heart Failure Prediction](https://www.kaggle.com/datasets/fedesoriano/heart-failure-prediction), 918 patients from 5 UCI databases). In a clinical problem, the worst error is a **false negative**: a sick patient classified as healthy. So the main metric is recall for the disease class, together with ROC-AUC.

## Data quality

- **`Cholesterol = 0` in 172 patients (19%).** It's an impossible value, so I treated it as missing. But it isn't missing at random: 88% of those patients are sick, versus 48% of the rest. Instead of dropping the rows, I imputed the median and added a column flagging the missing value.
- **`RestingBP = 0` in one patient:** removed.
- **Negative `Oldpeak` in 13 patients:** kept, because the ST segment can be depressed or elevated.

## Models

With stratified 5-fold cross-validation, logistic regression, Random Forest and Gradient Boosting were tied (differences smaller than the spread across folds). I chose **logistic regression** as the simplest and most interpretable.

## Choosing the threshold

I tuned the decision threshold with cross-validation **on the training set only**, looking for recall ≥ 0.95 with the highest possible precision. The result was 0.275, applied once to the test set:

| Threshold | Recall | Precision | Missed sick patients | Misclassified healthy patients |
|---|---|---|---|---|
| 0.5 (default) | 0.90 | 0.89 | 10 of 102 | 11 of 82 |
| **0.275** | **0.96** | **0.81** | **4 of 102** | **23 of 82** |

It's a reasonable trade-off for **screening** (deciding who gets further tests), not for a diagnosis.

## A possible shortcut

Cholesterol barely matters through its value, but **its absence does**: it is the second most important variable by permutation importance. Since the missing values probably come from specific hospitals, the model may be partly learning **which hospital the patient comes from** rather than a physiological effect. In a center that always measures cholesterol, that signal would disappear.

## Limitations

Small dataset, data from the 1980s across five centers with different protocols, and no external validation. These are associations, not causes, and it is not a clinical tool.
