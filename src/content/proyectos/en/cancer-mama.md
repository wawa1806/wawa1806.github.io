---
title: 'Breast cancer classification (Wisconsin Diagnostic)'
category: 'Classic ML · Healthcare'
summary: 'A malignant/benign classifier on 569 fine-needle aspiration samples, with a leakage-safe scikit-learn pipeline that prioritizes recall for the malignant class.'
date: 2025-12-01
status: terminado
order: 4
stack: ['Python', 'scikit-learn', 'pandas', 'matplotlib']
repo: 'https://github.com/wawa1806/Ds-Project-breast-cancer-wisconsin'
cover: '../../../assets/proyectos/cancer-mama-infografia.png'
coverAlt: 'Project infographic (in Spanish): malignant recall 97.6%, ROC-AUC 0.998, accuracy 99.1%, 1 false negative and 0 false positives, confusion matrix and ROC curve on test.'
metrics:
  - value: '97.6%'
    label: 'recall for the malignant class'
  - value: '0.998'
    label: 'ROC-AUC on test'
  - value: '1 / 0'
    label: 'false negatives / positives'
featured: true
home: true
figure: '../../../assets/diagramas/cancer-mama.svg'
---

## Approach

A false negative (a malignant tumor labeled benign) costs more than a false positive, so the main metric is **recall for the malignant class**.

1. **Stratified** 80/20 split before any transformation.
2. scikit-learn `Pipeline` with `StandardScaler` + model, so scaling is fitted on train only.
3. `GridSearchCV` with `StratifiedKFold(5)` on train, optimizing malignant recall.
4. The test set is evaluated once.

## Result

| Model | Accuracy | Recall (malignant) | ROC-AUC |
|---|---|---|---|
| Dummy (majority class) | 0.632 | 0.000 | 0.500 |
| **Logistic regression** | **0.991** | **0.976** | **0.998** |
| Random forest | 0.965 | 0.929 | 0.996 |

Regularized logistic regression was chosen: simpler and with better recall (1 false negative and 0 false positives on 114 test cases).

## Limitations

569 samples from a single center, with pre-engineered features (no raw images). The size features are nearly duplicated, so the coefficients can't be read as independent effects. It does not replace a clinical diagnosis.
