---
title: 'Maintenance dashboard for 2,000 medical devices'
category: 'BI · Data pipeline'
summary: 'A Power BI dashboard on a star schema, fed by a reproducible Python pipeline with tests and CI. It shows that 3.5% of the devices account for 51% of the cost.'
date: 2026-08-03
status: terminado
featured: true
order: 3
stack: ['Power BI', 'DAX', 'Python', 'pytest', 'ruff', 'GitHub Actions']
figure: '../../../assets/diagramas/dashboard-equipos-medicos.svg'
repo: 'https://github.com/wawa1806/hospital-equipment-dashboard'
cover: '../../../assets/proyectos/dashboard-resumen.png'
coverAlt: 'Executive summary page of the dashboard (in Spanish): 99.4% availability, annual plan progress, maintenance costs, monthly work orders and cost by clinical service.'
metrics:
  - value: '2,000'
    label: 'simulated devices'
  - value: '51%'
    label: 'of the cost in 3.5% of the devices'
  - value: '27'
    label: 'tests, green CI'
---

## The problem

Hospitals manage hundreds of medical devices, and their information is often spread across several spreadsheets. That makes basic questions hard to answer: how much each type of device costs to maintain, whether the preventive plan is being met, or which devices should be replaced. I saw this up close during my internship at the Medical Equipment Unit of Hospital Penco-Lirquén.

## What I did

- **Synthetic, reproducible data.** A Python pipeline generates a fictitious mid-to-high complexity Chilean hospital: 2,000 devices, work orders and maintenance plans from January 2023 to June 2026, with a fixed seed.
- **Star schema.** Two fact tables (work orders and maintenance plan) and dimensions for device, location, technician, maintenance type and date.
- **Four-page dashboard.** Executive summary, reliability (MTBF, MTTR, open orders), costs and warranties, and a drill-through by functional class.
- **Software engineering.** 27 pytest tests, ruff linting, CI on GitHub Actions and the Power BI model versioned as PBIP.

## Findings

- **Cost concentration:** imaging accounts for 51% of the cost with only 3.5% of the devices; within that class, CT and MRI scanners make up 71%.
- **Warranties:** 94% of devices have an expired or unregistered warranty, so the first step would be an inventory audit.
- **Seasonality:** corrective maintenance rises in winter, which suggests strengthening preventive maintenance beforehand.

## Design decisions

- **Compliance over plans that are due, not over all plans.** A plan whose window hasn't closed yet isn't missed, it's pending.
- **Fleet MTBF with a corrected numerator.** Computing it as the "average time between consecutive failures" ignores the most reliable devices (221 vs. 638 days). I also counted each device's operating time from its acquisition date: without that correction, MTBF was overestimated by 12%.

## Limitations

Decommissioned devices have no assigned date, holidays are not modeled, and there is no row-level security by service.
