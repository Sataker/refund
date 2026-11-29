<div align="center">

# Refund

**The agent that finds the money the government owes you.**

Lawful tax savings for Brazilian small businesses (Simples Nacional) and their owners,<br/>
with the calculation shown and the law article cited for every cent.

[**Live demo**](https://userefund.com.br/demo) · [**Live app**](https://userefund.com.br/app) · [**Video (3 min)**](#) · [**Engine and tests**](https://userefund.com.br/motor) · [Português](README.md)

Hack Brasil 2026 · **Payments & finance** track · The product's interface is in Portuguese.

<br/>

<img src=".github/readme/painel.png" alt="Refund dashboard for the Marina persona: R$ 62,318.92 less tax over the next 12 months, split between segregating exports in the PGDAS-D and adjusting the pró-labore" width="900"/>

<sub>Demo dashboard with the synthetic persona Marina Dev Ltda.</sub>

</div>

---

## In 30 seconds

Small businesses under Brazil's Simples Nacional regime overpay tax without knowing it: export revenue declared together with domestic revenue, a partner's salary (_pró-labore_) that keeps the company in the most expensive bracket, single-phase products (_monofásicos_) taxed twice. Large companies have tax specialists to find this. Small ones have, at best, an accountant with no time to look case by case.

**Refund** combines three sources:

1. **Public company data** (Receita Federal, through open databases);
2. **Bank statements of the company and of the owner**, through **Open Finance**;
3. **The law in force**, captured from the official source with date and hash.

A **deterministic engine** does every calculation, in integer cents, and returns each saving with the step-by-step math and the law article behind it. The AI only classifies what the rules did not resolve and writes the explanation, held by guards that reject any number or citation that does not come from the calculation. In the end, **the accountant reviews and approves** before anything changes.

> For the demo persona (Marina, a developer who exports software), Refund finds **R$ 62,318.92 less tax over the next 12 months**, all lawful, every cent with its math and article.

---

## For the judges: how to evaluate in 5 minutes

Nothing to install. Everything below works in the browser at `https://userefund.com.br`. The state of each integration (database, Open Finance, sign-in, payment) shows live at [/api/health](https://userefund.com.br/api/health).

### 1. The guided demo (2 min, no sign-up)

Open **[userefund.com.br/demo](https://userefund.com.br/demo)** → **Começar com a Marina**.

- Watch the analysis run: transactions organized, classified and calculated live (the server reruns the whole analysis every time the screen opens).
- Open any finding and click the calculation: each line shows the formula, the values and the law article.
- Move the _pró-labore_ slider: the same engine recalculates in your browser.
- Send the report to the "accountant" and approve it in the other tab.

### 2. The real app (3 min, no sign-up until payment)

Open **[userefund.com.br/app](https://userefund.com.br/app)**.

1. **Type the CNPJ of a real Simples Nacional company.** It is looked up in public Receita databases (without the shareholder list).
2. Answer the track's questions (revenue, employees, exports) and see the **estimate**.
3. **Connect the bank** with "Conectar banco real". The connection uses the **Pluggy sandbox** (test Open Finance):
   - bank: **Pluggy Bank Business CNPJ**
   - user: `user-ok` · password: `password-ok`
4. With the statement connected, the engine recalculates and shows the findings with the math open.
5. Under **Desbloquear** or **Planos**, sign in with **Google** (WorkOS) and generate a **test Pix** (AbacatePay sandbox). The plan changes when the payment is confirmed.

### 3. Where to look in the code

| To see…                                                    | Go to                                                                                                                                                           |
| ---------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The tax engine (no network, no database, no AI, no clock)  | [`packages/engine/src`](packages/engine/src) — rules in [`rules/`](packages/engine/src/rules)                                                                   |
| The check against official Receita examples                | [`packages/engine/test/golden`](packages/engine/test/golden)                                                                                                    |
| The guards that stop the AI from inventing numbers or laws | [`packages/ai/src/guards`](packages/ai/src/guards)                                                                                                              |
| The field whitelist (no shareholders, no plain CPF, no IP) | [`packages/sources/src`](packages/sources/src)                                                                                                                  |
| The Open Finance integration (Pluggy)                      | [`apps/web/src/server/financial/pluggy.ts`](apps/web/src/server/financial/pluggy.ts) and [`apps/web/src/features/connection`](apps/web/src/features/connection) |
| The statement → facts → engine pipeline                    | [`packages/pipeline/src`](packages/pipeline/src)                                                                                                                |
| Continuous integration (7 jobs, all required)              | [`.github/workflows/ci.yml`](.github/workflows/ci.yml)                                                                                                          |

---

## The problem

Small-business taxation in Brazil is full of legal choices that change the tax due, and almost nobody applies them:

- **Export revenue** has its own treatment in the Simples (LC 123/2006, art. 18, § 4º-A). Declared together with domestic revenue in the PGDAS-D, the company pays tax it does not owe.
- The **Fator R** decides whether a service company pays under Annex III or V. Sometimes raising the _pró-labore_ lowers the total tax (LC 123/2006, art. 18, § 5º-J).
- **Single-phase products** already had PIS and Cofins collected at the manufacturer; the reseller can exclude them from the base.
- Since **January 2026**, dividends above R$ 50,000 per month from the same company are withheld at source (Lei 15.270/2025), which changes the trade-off between _pró-labore_ and profit distribution.
- And the **tax reform** (CBS and IBS from 2027) will change everything again.

The owner cannot know what applies to them. The accountant has dozens of clients and little time to go through statements one by one. Refund does that reading and delivers the saving **ready for the accountant to approve**, with the proof attached.

---

## Impact

**For the business owner: money back in the till, lawfully.** For the demo persona, the tax cost of the next 12 months (company and owner combined) drops from **R$ 109,239.72 to R$ 46,920.80**, 57% less, through two changes the accountant applies in the Simples return (PGDAS-D) and the payroll. On top of that, Refund estimates between R$ 39,787.68 and R$ 198,938.40 overpaid in the last 5 years that can be recovered. That amount stays out of the total because it depends on documents.

**For the accountant: from data entry to advisory.** The finding arrives with the math, the law and the documents that prove it. The accountant does not dig through statements; they review, comment and approve. Tax planning, once viable only for large clients, fits into any firm's routine.

**For the financial system: Open Finance on the citizen's side.** Open Finance exists so people can use their own data to their benefit. Refund uses that read-only, consented access for something almost nobody does for a small business owner today: checking whether they pay the right tax.

**Why now.** Since January 2026 the dividend withholding (Lei 15.270/2025) changed the trade-off between _pró-labore_ and profits. In 2027 the CBS starts with the tax reform. Those without a tax specialist will go through this change without knowing how much they leave on the table.

**Accessible.** The estimate from the CNPJ is free and needs no sign-up. Paid plans start at R$ 24.90 per month.

---

## How it works

```
CNPJ ──► public Receita data ────────┐
                                     ├─► pipeline ──► engine ──► findings with math + law ──► accountant approves
Open Finance (PJ + PF) ──► statements┘     │
                                           └─► AI: only classifies what the rules did not resolve
```

1. **Type the CNPJ.** Refund queries public Receita databases (BrasilAPI and, if it fails, five others, one at a time) and finds the regime, CNAE and activity. From that, the engine says which rules may apply.
2. **Connect the company and owner accounts.** Open Finance, read-only. _Pró-labore_ and dividends link the two accounts: without the individual's account, the picture is half done.
3. **See the amount with the law.** Each finding comes with step-by-step math, the cited article and a certainty level: _Confirmado_ (statement data and an objective rule), _Estimado_ (relies on an assumption someone must confirm) or _Depende de norma_ (legal thesis, pending regulation or Supreme Court decision).
4. **The accountant approves.** The report goes to the accountant by link, who reviews, comments and approves before anything changes.

### Inside a finding

Each saving has its own page with what to do, when the effect starts, the full calculation and the text of the law.

<table>
  <tr>
    <td width="50%"><img src=".github/readme/achado.png" alt="Finding 'Separar a receita de exportação no PGDAS-D': R$ 34,002.40 over the next 12 months, with a plain-language explanation"/></td>
    <td width="50%"><img src=".github/readme/calculo.png" alt="The open calculation: for each month, the DAS paid compared with the expected DAS under each annex and export-segregation hypothesis"/></td>
  </tr>
  <tr>
    <td><sub><b>The finding.</b> Amount, what to do and from when, in plain language.</sub></td>
    <td><sub><b>The open calculation.</b> Month by month, the DAS paid against the expected one under each hypothesis. No number comes from a language model.</sub></td>
  </tr>
  <tr>
    <td><img src=".github/readme/lei.png" alt="The text of LC 123/2006, art. 18, § 4º-A, captured from the official source, with link and check date"/></td>
    <td><img src=".github/readme/simulador.png" alt="Pró-labore simulator: a margin slider above 28% and the chart of yearly cost by pró-labore, recalculated in the browser by the same engine"/></td>
  </tr>
  <tr>
    <td><sub><b>The law.</b> The cited provision, captured from the official source, with link and check date.</sub></td>
    <td><sub><b>The simulator.</b> The same engine runs in the browser: move the <i>pró-labore</i> and watch the tax change.</sub></td>
  </tr>
</table>

### The engine's rules

| Code    | Rule                            | What it finds                                                                                |
| ------- | ------------------------------- | -------------------------------------------------------------------------------------------- |
| R01     | Fator R and _pró-labore_        | When raising the _pró-labore_ moves the company from Annex V to III and lowers the total tax |
| R02     | Dividends above R$ 50k          | The effect of the 10% withholding on profit distribution (Lei 15.270/2025)                   |
| R03     | Simples and MEI ceiling         | How far the company is from the ceiling and what happens if it crosses it                    |
| R04     | Owner's income tax              | The individual's income tax on _pró-labore_ and profits                                      |
| R05     | Segregated exports              | Export revenue declared together with domestic revenue in the PGDAS-D                        |
| R05-REC | Recover overpayments            | The amount overpaid in PGDAS-D already filed, to amend and claim back                        |
| R06     | Single-phase products           | PIS and Cofins charged again on products already taxed at the manufacturer                   |
| A01     | Personal expense in the company | **Risk alert**, not a saving: personal spending paid by the company                          |
| A02     | _Pró-labore_ below the minimum  | **Risk alert**: a working partner with _pró-labore_ below the minimum wage (or none)         |

Only **lawful** planning becomes a saving. What is irregular becomes a **risk alert** (A01, A02), never a suggestion.

---

## Non-negotiable principles

**1. The AI does not calculate.** Every amount comes from the engine, which is pure code: no network, no database, no AI and no clock. The AI only classifies transactions the rules did not resolve. If that classification changes an amount, it becomes a question for the user and is never applied directly.

**2. Every citation comes from the rule.** The law article of each finding is metadata of the rule itself, and a test checks that every cited article exists in Refund's law corpus, captured from the official source with date and hash. The AI writes the explanation with **blanks**: numbers and citations are filled in by our code, and a guard rejects the text if a number or law appears that is not in the calculation. If rejected, a template text is used.

**3. Money in integer cents.** No `float`. Intermediate math uses exact decimal arithmetic (`decimal.js`, precision 34, half-up rounding). The same input always gives the same output, to the cent.

**4. The accountant decides.** Refund shows the saving with the proof; it does not act on the user's behalf.

**5. No real personal data in the demo.** Synthetic personas, persona CNPJs that do not exist at the Receita, Open Finance in sandbox only, CPF only as HMAC, shareholder list never stored.

---

## What is real and what is test

|                                      | Real                                                                               | Test                                                                                                                                  |
| ------------------------------------ | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| **Calculation engine**               | The same code in `/demo` and `/app`, with step-by-step math                        | —                                                                                                                                     |
| **Laws and tables**                  | Rates, brackets and limits from official sources, with the source recorded in code | —                                                                                                                                     |
| **CNPJ in `/app`**                   | Looked up in public Receita databases                                              | —                                                                                                                                     |
| **Classification**                   | Deterministic rules; the AI only handles what is left                              | —                                                                                                                                     |
| **Sign-in**                          | WorkOS AuthKit (Google, Microsoft, GitHub, Apple, e-mail code)                     | WorkOS staging environment                                                                                                            |
| **Payment**                          | Full Pix flow with a signed webhook                                                | AbacatePay sandbox: no real money                                                                                                     |
| **Bank accounts**                    | Full Open Finance integration (widget, sync, webhook)                              | Pluggy sandbox only: the window lists only test banks, and a real connection made anyway is deleted at once, without copying any data |
| **People and statements in `/demo`** | —                                                                                  | Made up; the persona's CNPJ does not exist at the Receita                                                                             |
| **Pace of the `/demo` analysis**     | The analysis really runs every time                                                | Only the interval between steps is controlled, to give time to read                                                                   |
| **AI**                               | In `/app`, when configured: classifies and explains, behind the guards             | Off in `/demo`: explanations are templates filled with the engine's numbers                                                           |

---

## Architecture

```mermaid
flowchart LR
  subgraph People
    J[Visitor<br/>/demo]
    D[Company owner + partner<br/>/app]
    C[Accountant<br/>report link]
  end
  R[Refund<br/>Next.js 16 on Vercel]
  J --> R
  D --> R
  C --> R
  R -->|Open Finance sandbox| P[Pluggy]
  R -->|public CNPJ| B[BrasilAPI<br/>+ 5 fallbacks]
  R -->|Selic| S[Central Bank SGS]
  R -->|sign-in| W[WorkOS AuthKit]
  R -->|Pix| A[AbacatePay]
  R -->|classify and explain| G[Vercel AI Gateway<br/>Claude]
  P -->|webhook item/* and transactions/*| R
  A -->|payment webhook| R
  R --> DB[(Postgres)]
```

### Monorepo

pnpm workspaces + Turborepo. Package boundaries are checked by `dependency-cruiser` on every commit: the engine and the law corpus import nothing from the rest of the project, and the pipeline does no I/O.

| Package                                 | Responsibility                                                                             |
| --------------------------------------- | ------------------------------------------------------------------------------------------ |
| [`apps/web`](apps/web)                  | Next.js 16 app (App Router, Node runtime): `/demo`, `/app`, accountant report, webhooks    |
| [`@refund/engine`](packages/engine)     | Pure tax engine: rules, law parameters, step-by-step math, integer cents                   |
| [`@refund/law`](packages/law)           | Corpus of cited laws and articles, with source, date and hash                              |
| [`@refund/sources`](packages/sources)   | External sources (Pluggy, CNPJ, Selic) with live and replay modes, and the field whitelist |
| [`@refund/pipeline`](packages/pipeline) | Normalizes statements, classifies, builds the facts and runs the engine                    |
| [`@refund/ai`](packages/ai)             | Classification and explanation with number and citation guards; template fallback          |
| [`@refund/personas`](packages/personas) | Synthetic personas, generated deterministically                                            |
| [`@refund/db`](packages/db)             | Postgres schema (Drizzle) and repositories                                                 |

### Stack

| Layer        | Technology                                                                               |
| ------------ | ---------------------------------------------------------------------------------------- |
| Language     | TypeScript 6 strict (`noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`), no `any` |
| Web          | Next.js 16 (App Router), React 19, Tailwind CSS 4                                        |
| Data         | Postgres (hosted on Supabase), Drizzle ORM; PGlite in tests                              |
| Math         | `decimal.js` (precision 34); `fast-check` for property tests                             |
| Open Finance | Pluggy (API + Pluggy Connect)                                                            |
| Sign-in      | WorkOS AuthKit                                                                           |
| Payment      | AbacatePay (Pix)                                                                         |
| AI           | Vercel AI SDK + AI Gateway, Claude model                                                 |
| Quality      | Vitest, Playwright (+ axe for accessibility), Biome, dependency-cruiser                  |
| Deploy       | Vercel, auto-deploy from `main`                                                          |

---

## Quality and tests

The engine is the part that cannot be wrong, so it is the most tested. The numbers below are counted straight from the repository and published at **[/motor](https://userefund.com.br/motor)**:

| Test type                       | Count | What it guarantees                                                                                                                                      |
| ------------------------------- | ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Checks against official sources | 39    | The engine redoes examples published by the Receita Federal (PGDAS-D manual, Lei 15.270 examples, income tax simulator table) and reaches the same cent |
| Rule reference cases            | 257   | Expected value computed by hand from the law, including the boundaries (Fator R at 27.99% and at 28%)                                                   |
| Properties                      | 12    | Random inputs (up to 1,000 per test in CI): tax never negative, more revenue never lowers the DAS, every amount is an integer cent                      |
| Full-analysis invariants        | 8     | End to end: the sum of the savings equals the total, nothing counted twice                                                                              |

Across the whole project there are **more than 2,100 tests** (unit, integration and golden), plus Playwright end-to-end tests (demo on desktop and phone, app against a real Postgres, security and accessibility).

**Continuous integration has 7 jobs, all required to reach `main`:**

1. Quality: lint, types, package boundaries, conventions
2. Unit and integration, with minimum coverage per package (engine ≥ 95% of lines)
3. Engine: golden, invariants and properties
4. Personal-data and secrets guard
5. Demo with **zero environment variables**: build and E2E, failing if any external call goes out
6. E2E of the live app, in replay, against Postgres 17
7. Final check ("CI ok")

### Classification accuracy

Measured by [`packages/pipeline/test/accuracy.test.ts`](packages/pipeline/test/accuracy.test.ts) against the answer key of the demo persona (174 transactions):

| Criterion                                              | Target                                            | Measured        |
| ------------------------------------------------------ | ------------------------------------------------- | --------------- |
| Transactions applied directly, without a question (98) | ≥ 98% right                                       | 100% (98 of 98) |
| Transactions that become a question for the user (76)  | right suggestion, never applied before the answer | 76 of 76        |
| After the answers: all 174 transactions                | 0 errors                                          | 0 errors        |

**Honest caveat:** we wrote the persona and the answer key, and the rules were built looking at that set. The number measures consistency, not accuracy on real statements. A second set, with noisy hand-labelled Pluggy sandbox transactions, has not been measured yet.

---

## Security and privacy

- **CPF** is never stored in plain text: only an HMAC code and a mask (`***.456.789-**`).
- The **shareholder list** is never stored: CNPJ data goes through a field whitelist before any cache, log or write.
- **IP** only as HMAC. **Accountant link** only as SHA-256.
- **Bank connection id, accountant e-mail** and other sensitive data are encrypted with **AES-256-GCM**.
- **Webhooks** (Pluggy, AbacatePay) are accepted only with a secret or HMAC signature checked before any action.
- **Session** in a cookie signed with HMAC-SHA256, `HttpOnly`, HTTPS only. Strict CSP, HSTS, framing protection.
- **Delete my data** available at `/app/conta`, effective immediately.

Details at [userefund.com.br/seguranca](https://userefund.com.br/seguranca) (Portuguese).

---

## Run locally

Requirements: **Node 24** and **pnpm 12.18** (no pnpm? run `corepack enable`).

```bash
git clone https://github.com/Sataker/refund.git
cd refund
pnpm install
pnpm dev
```

Open **http://localhost:3000/demo**. No key and no `.env` needed: the demo runs without a database and without calling any external service.

Every environment variable is optional. Without it, the matching feature turns itself off and the build still passes. The state of each one shows at `/api/health`.

### Commands

```bash
pnpm lint          # Biome
pnpm typecheck     # TypeScript across all packages
pnpm deps          # package boundaries
pnpm test          # unit + integration
pnpm test:golden   # engine: oracles, golden, invariants, properties
pnpm guard         # personal-data guard
pnpm e2e --project=demo-chromium
```

---

## Architecture decisions

| ADR     | Decision                                                                       |
| ------- | ------------------------------------------------------------------------------ |
| ADR-002 | The engine is pure and the AI does not calculate                               |
| ADR-004 | `/demo` without a database, with zero variables and data embedded in the build |
| ADR-005 | Sources with live and replay modes, and a field whitelist at the input         |
| ADR-013 | "The law changed" records an alert and never changes a parameter by itself     |
| ADR-016 | Explanations with blanks: the model writes no digits and no citations          |

---

## Known limitations

- In this version the engine calculates **Simples Nacional companies only**. Lucro Presumido and Lucro Real stop at the company confirmation, with the reason explained.
- Open Finance runs **in the Pluggy sandbox only**. Connections to real banks are blocked on purpose.
- Sign-in (WorkOS) and payment (AbacatePay) are in **test environments**.
- In this version's production, the AI, e-mail sending and the law-change monitor are **off**: the app works without them, with the rules classifying and the templates explaining.
- Refund is **not legal or accounting advice**. Every estimate is informative and must be validated with the accountant.

---

## About

Built during **Hack Brasil 2026** by **Enzo Vaccaro**, with [Claude Code](https://claude.com/claude-code) orchestrating development agents. All code was written from 14 Nov 2026 on, in this repository. Third-party code (such as the skeleton generated by `create-next-app`) went in its own commits citing the source.

**MIT** license: see [LICENSE](LICENSE).
