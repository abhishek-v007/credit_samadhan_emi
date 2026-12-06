# Loan EMI Calculator

A client-side loan EMI calculator built with **Next.js** and an **MVC-inspired** architecture. Enter loan amount, annual interest rate, and tenure to see monthly EMI, total interest, and a principal vs interest breakdown — updated live as you type or drag the sliders.

> Hiring sample for Credit Samadhaan. No backend or database.

## Live demo

After enabling GitHub Pages on this repository:

**https://\<your-github-username\>.github.io/credit_samadhan/**

## Screenshot

![EMI Calculator UI](./public/screenshots/emi-calculator.png)

## Features

- Loan amount input with ₹ prefix and range slider
- Annual interest rate input with % suffix and slider
- Tenure in years or months (toggle + stepper + slider)
- Live recalculation on every valid input change
- Monthly EMI, total interest, principal, and total payment
- SVG donut chart: principal vs interest
- Input validation (required fields, ranges, invalid decimals)
- Responsive layout for desktop and mobile
- Static export ready for GitHub Pages

## Tech stack

- [Next.js 15](https://nextjs.org/) (App Router)
- React 19 + TypeScript
- CSS Modules
- GitHub Actions → GitHub Pages (`output: 'export'`)

## MVC architecture

Next.js does not enforce MVC, so the app uses a clear separation of concerns:

| Layer | Location | Role |
|-------|----------|------|
| **Model** | `src/models/emi.model.ts`, `src/utils/validation.ts` | EMI formula, currency helpers, field rules |
| **Controller** | `src/controllers/useEMICalculator.ts` | State, validation wiring, live recalculation |
| **View** | `src/components/*.tsx` | Form inputs, results panel, page shell |

```
View (LoanForm / EMIResult)
        │
        ▼
Controller (useEMICalculator)
        │
        ▼
Model (calculateEMI + validateLoanInputs)
```

## EMI formula

Reducing-balance EMI:

\[
EMI = \frac{P \times R \times (1+R)^N}{(1+R)^N - 1}
\]

Where:

- **P** = principal loan amount
- **R** = monthly interest rate (`annualRate / 12 / 100`)
- **N** = number of monthly instalments

Derived outputs:

1. **Monthly EMI**
2. **Total payment** = EMI × N
3. **Total interest** = Total payment − Principal

### Sample calculation

| Input | Value |
|-------|-------|
| Loan amount | ₹10,00,000 |
| Interest rate | 9% p.a. |
| Tenure | 5 years (60 months) |

Approximate results: monthly EMI ≈ **₹20,758**, total interest ≈ **₹2,45,501**, total payment ≈ **₹12,45,501**.

Default UI values (₹4,00,000 @ 12% for 5 years) match: EMI **₹8,898**, interest **₹1,33,867**, total **₹5,33,867**.

## Validation

| Input | Rules |
|-------|--------|
| Loan amount | Required, &gt; ₹0, max ₹10,00,00,000 |
| Interest rate | Required, &gt; 0, max 30% |
| Tenure (years) | Whole number, 1–30 |
| Tenure (months) | Whole number, 1–360 |
| Empty / invalid decimals | Field-level error messages |

Invalid input clears the result panel until values are valid again.

## Project structure

```
src/
├── app/
│   ├── page.tsx
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── LoanForm.tsx
│   ├── EMIResult.tsx
│   └── EMICalculator.tsx
├── controllers/
│   └── useEMICalculator.ts
├── models/
│   └── emi.model.ts
└── utils/
    └── validation.ts
```

## Getting started

### Prerequisites

- Node.js 18+ (20 recommended)
- npm

### Install

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build (static export)

```bash
npm run build
```

Static files are written to the `out/` directory.

### Lint

```bash
npm run lint
```

## Deploy to GitHub Pages

1. Push this repo to GitHub (name it `credit_samadhan`, or update `basePath` in `next.config.ts` to match).
2. In **Settings → Pages**, set source to **GitHub Actions**.
3. Push to `main`/`master` (or run the **Deploy to GitHub Pages** workflow manually).
4. Site URL: `https://<username>.github.io/credit_samadhan/`

The workflow in `.github/workflows/deploy.yml` builds the static export and deploys the `out/` folder.

If your repository name differs, change `repoName` in [`next.config.ts`](next.config.ts).

## License

MIT — sample assignment work; not for commercial use by Credit Samadhaan unless agreed separately.
