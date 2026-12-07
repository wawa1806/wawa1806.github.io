---
title: 'MCP server with human confirmation for simulated banking operations'
category: 'AI agents · MCP'
summary: 'A Model Context Protocol server in Python that lets an AI agent check balances and transfer money between fictitious accounts, but only after a person confirms.'
date: 2026-10-15
status: terminado
featured: true
order: 2
stack: ['Python', 'MCP SDK', 'pytest', 'anyio', 'uv']
figure: '../../../assets/diagramas/servidor-mcp.svg'
repo: 'https://github.com/wawa1806/AprenderMCP'
metrics:
  - value: '15'
    label: 'tests with an in-memory MCP client'
  - value: 'Human-in-the-loop'
    label: 'confirmation before moving money'
---

## The problem

Connecting an AI agent to real operations has an obvious risk: it might run something irreversible by mistake. I wanted to learn MCP end to end with a case where that risk matters, moving money, and handle it properly: **the agent proposes, the person confirms**.

The data is fictitious and lives in memory (two sample accounts). There is no connection to any bank.

## What I did

The server exposes the four MCP building blocks:

| Type | Name | What it does |
|---|---|---|
| Tool (read-only) | `consultar_saldo` | Returns the holder and balance of an account. |
| Tool (destructive) | `transferir` | Moves money between two accounts, only if the user confirms. |
| Resource | `banco://reglamento` | Bank rules: per-transfer limit, no transfers to the same account, mandatory confirmation. |
| Prompt | `planificar_transferencia` | Guides the agent to check balance and rules and propose a plan before transferring. |

The tools carry *annotations* (`readOnlyHint`, `destructiveHint`…) so the client knows which ones modify data.

## Design decisions

- **Validate before asking.** If the amount exceeds the limit, an account doesn't exist or funds are insufficient, the server returns the error immediately and never shows the confirmation form to the user.
- **Confirmation belongs to the person, not the agent.** It is requested through *elicitation* in the middle of the call, and the form shows the destination holder so the user knows who receives the money.
- **Errors written for the agent.** Each error says what failed and what to do: the expected ID format, the available balance, or "don't retry unless the user says so".
- **A single source of truth.** The per-transfer limit is one constant used by the validation, the tool description, the rules resource and the prompt.

## Tests

15 pytest tests use an **in-memory MCP client** connected directly to the server, with a simulated user who accepts, declines or cancels. Among other things, they check that **no money moves** unless the user confirms, and that validations fail without showing the form.
