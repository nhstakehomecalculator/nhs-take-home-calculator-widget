# NHS Take-Home Pay Calculator — Embeddable Widget (2026/27)

A free, self-contained widget that works out NHS Agenda for Change
take-home pay by band, step point and nation — after NHS pension
contributions, income tax, National Insurance and student loan
repayments. Built and maintained by
[NHS Take Home Calculator](https://nhstakehomecalculator.co.uk/), where
the full set of calculators and pay guides lives.

**Live tools:** [NHS take-home pay calculator](https://nhstakehomecalculator.co.uk/)
· [NHS pay bands 2026/27](https://nhstakehomecalculator.co.uk/nhs-pay-bands/)
· [NHS pension calculator](https://nhstakehomecalculator.co.uk/nhs-pension-calculator/)

## Embed it on your site

Paste this where you want the calculator to appear. Please keep the
credit link in place — it is how the widget stays free.

```html
<div data-nhs-take-home-widget></div>
<script src="https://cdn.jsdelivr.net/gh/nhstakehomecalculator/nhs-take-home-calculator-widget@main/embed.js" defer></script>
<p>Calculator by <a href="https://nhstakehomecalculator.co.uk/">NHS take-home pay calculator</a></p>
```

(or self-host `embed.js` — it is a single file with no dependencies and
makes no network calls).

## What it covers

- All four nations: England, Scotland (36-hour week and Scottish tax
  bands), Wales and Northern Ireland pay scales for 2026/27
  (Northern Ireland on the 2025/26 scales still in force).
- Bands 2–9 including 8a–8d, every step point, part-time hours.
- London weighting (HCAS: Inner, Outer, Fringe) with the official
  minimum/maximum clamps, pro-rata for part-time staff.
- NHS Pension Scheme contribution tiers on actual pensionable pay,
  income tax with the £100,000 personal-allowance taper, National
  Insurance, and student loans (Plans 1, 2, 4, 5 and Postgraduate).
- Runs entirely in the visitor's browser. No data is collected, stored
  or sent anywhere.

Example: a Band 5 nurse at the entry step in England, full time, in
the pension scheme, takes home **£2,040.21 a month** on a £32,073
salary. The widget opens on exactly that preset.

## Data sources

Figures come from official sources only: NHS Employers Agenda for
Change pay scales 2026/27 (England), PCS(AFC)2026/1 (Scotland),
AfC(W) 02/2026 (Wales), HSC (AfC) 06/2025 (Northern Ireland), NHSBSA
and SPPA pension contribution tiers, and HMRC/GOV.UK tax, National
Insurance and student loan thresholds for 2026/27. The data tables in
`src/data.js` carry their source notes. Next scheduled check: the
April 2027 pay award.

## Use the engine directly

```js
const { computeTakeHome } = require("./src/calculator.js");
const result = computeTakeHome({
  nation: "england", band: "5", stepIndex: 0, hours: 37.5,
  hcas: "none", pension: true, studentLoan: "none"
});
console.log(result.takeHomeMonthly); // 2040.21
```

## Files

- `embed.js` — the single-file widget (data + engine + UI).
- `src/data.js` — verified 2026/27 pay, pension, tax and loan tables.
- `src/calculator.js` — the calculation engine (also powers
  [nhstakehomecalculator.co.uk](https://nhstakehomecalculator.co.uk/)).
- `demo.html` — a minimal page showing the embed.
- `test.js` — hand-checked worked examples; run `node test.js`.

## Disclaimer

Estimates for guidance only, based on standard Agenda for Change terms.
Actual pay varies with enhancements, arrears, salary sacrifice, tax
code and local arrangements — check your payslip or payroll team for
your exact figure. Not affiliated with the NHS.

## Licence

MIT — see [LICENSE](LICENSE). If you embed the widget, please keep the
credit link to [nhstakehomecalculator.co.uk](https://nhstakehomecalculator.co.uk/).
