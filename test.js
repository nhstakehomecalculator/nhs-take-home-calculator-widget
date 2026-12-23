// QA: hand-checked worked examples against the bundled engine.
// Run: node test.js
const { computeTakeHome } = require("./src/calculator.js");
const cases = [
  ["A Band 5 entry England FT", { nation:"england", band:"5", stepIndex:0, hours:37.5, hcas:"none", pension:true, studentLoan:"none" }, 2040.21],
  ["B Band 6 entry England FT", { nation:"england", band:"6", stepIndex:0, hours:37.5, hcas:"none", pension:true, studentLoan:"none" }, 2429.77],
  ["C Band 7 entry England FT", { nation:"england", band:"7", stepIndex:0, hours:37.5, hcas:"none", pension:true, studentLoan:"none" }, 2933.86],
  ["D Band 5 Inner London", { nation:"england", band:"5", stepIndex:0, hours:37.5, hcas:"inner", pension:true, studentLoan:"none" }, 2351.10],
  ["E Band 5 part-time 22.5h", { nation:"england", band:"5", stepIndex:0, hours:22.5, hcas:"none", pension:true, studentLoan:"none" }, 1364.54],
  ["F Band 5 Scotland 36h", { nation:"scotland", band:"5", stepIndex:0, hours:36, hcas:"none", pension:true, studentLoan:"none" }, 2167.21],
  ["G Band 6 Plan 2 loan", { nation:"england", band:"6", stepIndex:0, hours:37.5, hcas:"none", pension:true, studentLoan:"plan2" }, 2350.47]
];
let fail = 0;
for (const [name, input, expect] of cases) {
  const got = computeTakeHome(input).takeHomeMonthly;
  const ok = got === expect;
  if (!ok) fail++;
  console.log((ok ? "PASS" : "FAIL") + " " + name + ": £" + got.toFixed(2) +
    (ok ? "" : " (expected £" + expect.toFixed(2) + ")"));
}
if (fail) { console.error(fail + " failing"); process.exit(1); }
console.log("All " + cases.length + " cases pass.");
