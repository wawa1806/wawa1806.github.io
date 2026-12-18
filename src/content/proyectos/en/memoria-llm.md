---
title: 'A local LLM that classifies and explains mortality risk on a surgical waiting list'
category: 'LLMs · Machine learning'
summary: 'Undergraduate thesis: LoRA fine-tuning of Qwen3.5-4B on a consumer GPU using synthetic data. It classifies risk (Low, Medium, High), justifies each decision, and outperforms two models with more than 100B parameters.'
date: 2026-08-01
status: terminado
order: 1
stack: ['Python', 'PyTorch', 'HuggingFace', 'LoRA / PEFT', 'LLM Evaluation', 'pandas', 'XGBoost']
figure: '../../../assets/experiencia/udec.jpg'
metrics:
  - value: '0.37 → 0.88'
    label: 'Macro-F1 (base → fine-tuned)'
  - value: '0.81'
    label: 'Cohen’s κ on test'
  - value: '< 10 GB'
    label: 'VRAM to run it'
  - value: '99.1%'
    label: 'justifications without hallucinations'
type: experiencia
privateRepo: true
report: '/docs/memoria-lukas-estay.pdf'
home: true
---

Undergraduate thesis in Biomedical Engineering (Universidad de Concepción, Chile, 2026), graded 7.0 out of 7.0.

## The problem

On a surgical waiting list, not every patient has the same risk of getting worse or dying while they wait. Prioritizing well requires estimating that risk and, in healthcare, **explaining why**: a clinician won't trust a label without reasons. Clinical data is also sensitive, so a model that **runs locally**, without sending data to an external API, has a clear practical advantage.

The question was: can a small LLM, fine-tuned on consumer hardware, classify the risk and justify it better than much larger models?

## What I did

1. **Gold Standard with experts (Delphi method).** Three rounds with clinical experts to agree on which variables drive the risk and how much. The result was a scoring equation.
2. **Synthetic dataset.** I generated structured synthetic patients in Python (pandas, NumPy), validated them statistically and labeled them with the Delphi equation. **No real patient data was used.**
3. **Reference reasoning.** A teacher model (Gemma 4 31B) wrote a 10-section clinical reasoning for each training patient, ending in the class.
4. **Supervised fine-tuning with LoRA.** I fine-tuned Qwen3.5-4B (r = 16, α = 32, q/k/v/o layers, bf16) on an RTX 4070 with 12 GB, so it learned to reason and classify like the teacher.
5. **Evaluation.** I compared it against the base model with several prompting strategies and against two models with more than 100B parameters via API, on 441 test patients (215 Low, 183 Medium, 43 High). The quality of the justifications was scored by an **LLM-as-a-Judge** (DeepSeek-V4-Pro) using rubrics I designed.

## Results

| Model | Strategy | Macro-F1 | Cohen’s κ |
|---|---|---|---|
| Qwen3.5-4B | Zero-shot | 0.368 | 0.187 |
| Qwen3.5-4B | Structured few-shot | 0.596 | 0.438 |
| Qwen3.5-122B-A10B | Zero-shot | 0.533 | 0.390 |
| GPT-OSS-120B | Structured zero-shot | 0.676 | 0.512 |
| **Qwen3.5-4B + LoRA** | — | **0.877** | **0.809** |

- The fine-tuned model reaches 0.889 accuracy, and its errors are only between **adjacent classes**: it never confuses Low with High.
- According to the judge, 99.1% of its justifications contain no hallucinations, the highest rate of all evaluated setups.
- It runs locally with less than 10 GB of VRAM.

## What I learned by looking at it honestly

- **A classic classifier is a good yardstick.** An XGBoost model on the same variables (tuned with Optuna) reaches 0.899 macro-F1, slightly above the LLM, but it explains nothing. The LLM's value is not just classifying, but **classifying and justifying** with comparable performance.
- **The reasoning is not decorative.** In an ablation I removed parts of the model's own reasoning before asking for the class: with all 8 assessment sections, macro-F1 is 0.877; with none, it drops to 0.665. The classification depends on what it reasons.

## Limitations

All patients are synthetic, and the labels come from an equation built by expert consensus. Any clinical use would first require validation on real data and prospective evaluation.

The repository is private for now.
