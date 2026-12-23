/* NHS Take-Home Pay Calculator — embeddable widget (2026/27).
 * Free to embed with the credit link kept in place. MIT licensed.
 * Full calculators: https://nhstakehomecalculator.co.uk/ */
// NHS Take Home Calculator — verified 2026/27 data tables.
// Sources: NHS Employers pay scales 2026/27 (England), gov.scot PCS(AFC)2026/1
// (Scotland), NHSBSA pension tiers (England & Wales), SPPA circular 2026/03
// (Scotland, Table 2), HMRC tax/NI 2026/27, GOV.UK student loan thresholds.
// Northern Ireland: DoH (NI) circular HSC (AfC) 06/2025 (2025/26 scales — the
// 2026/27 award is not yet implemented in NI) and HSC Pension Scheme
// (Amendment) Regulations (NI) 2025 No. 17 (HSC member tiers).
// Checked 6-7 Nov 2026; NI checked 15 Nov 2026. Next check: April 2027 award.

const NHS_DATA = {
  // England Agenda for Change 2026/27 — annual FTE salary by band and step.
  englandPay: {
    "2":  { steps: ["Entry", "Top"],                         salaries: [25272, 25272] },
    "3":  { steps: ["Entry", "Top"],                         salaries: [25760, 27476] },
    "4":  { steps: ["Entry", "Top"],                         salaries: [28392, 31157] },
    "5":  { steps: ["Entry", "Intermediate", "Top"],          salaries: [32073, 34592, 39043] },
    "6":  { steps: ["Entry", "Intermediate", "Top"],          salaries: [39959, 42170, 48117] },
    "7":  { steps: ["Entry", "Intermediate", "Top"],          salaries: [49387, 51932, 56515] },
    "8a": { steps: ["Entry", "Intermediate", "Top"],          salaries: [57528, 60417, 64750] },
    "8b": { steps: ["Entry", "Intermediate", "Top"],          salaries: [66582, 70896, 77368] },
    "8c": { steps: ["Entry", "Intermediate", "Top"],          salaries: [79504, 84346, 91609] },
    "8d": { steps: ["Entry", "Intermediate", "Top"],          salaries: [94356, 100140, 108814] },
    "9":  { steps: ["Entry", "Intermediate", "Top"],          salaries: [112782, 119583, 129783] }
  },
  // Scotland Agenda for Change 2026/27 — annual FTE salary (36h full-time week).
  scotlandPay: {
    "2":  { steps: ["Point 1", "Point 2"],            salaries: [26696, 28988] },
    "3":  { steps: ["Point 1", "Point 2"],            salaries: [29103, 31409] },
    "4":  { steps: ["Point 1", "Point 2"],            salaries: [31537, 34303] },
    "5":  { steps: ["Point 1", "Point 2", "Point 3"], salaries: [34544, 36911, 43039] },
    "6":  { steps: ["Point 1", "Point 2", "Point 3"], salaries: [43231, 45135, 52679] },
    "7":  { steps: ["Point 1", "Point 2", "Point 3"], salaries: [52845, 54863, 61466] },
    "8a": { steps: ["Point 1", "Point 2"],            salaries: [65125, 70303] },
    "8b": { steps: ["Point 1", "Point 2"],            salaries: [76888, 82251] },
    "8c": { steps: ["Point 1", "Point 2"],            salaries: [90808, 97338] },
    "8d": { steps: ["Point 1", "Point 2"],            salaries: [107810, 112426] },
    "9":  { steps: ["Point 1", "Point 2"],            salaries: [127521, 133044] }
  },
  // Northern Ireland Agenda for Change — the 2025/26 scales are still in
  // payment (HSC (AfC) 06/2025; identical to England 2025/26). NI's 2026/27
  // award (3.3%, PRB-recommended) is NOT yet implemented — do not update this
  // table to 2026/27 figures until the DoH (NI) implements the award.
  niPay: {
    "2":  { steps: ["Entry", "Top"],                         salaries: [24465, 24465] },
    "3":  { steps: ["Entry", "Top"],                         salaries: [24937, 26598] },
    "4":  { steps: ["Entry", "Top"],                         salaries: [27485, 30162] },
    "5":  { steps: ["Entry", "Intermediate", "Top"],          salaries: [31049, 33487, 37796] },
    "6":  { steps: ["Entry", "Intermediate", "Top"],          salaries: [38682, 40823, 46580] },
    "7":  { steps: ["Entry", "Intermediate", "Top"],          salaries: [47810, 50273, 54710] },
    "8a": { steps: ["Entry", "Intermediate", "Top"],          salaries: [55690, 58487, 62682] },
    "8b": { steps: ["Entry", "Intermediate", "Top"],          salaries: [64455, 68631, 74896] },
    "8c": { steps: ["Entry", "Intermediate", "Top"],          salaries: [76965, 81652, 88682] },
    "8d": { steps: ["Entry", "Intermediate", "Top"],          salaries: [91342, 96941, 105337] },
    "9":  { steps: ["Entry", "Intermediate", "Top"],          salaries: [109179, 115763, 125637] }
  },
  // Wales Agenda for Change 2026/27 — Pay Letter AfC(W) 02/2026 (Welsh
  // Government, 12 Feb 2026): +3.3% on the AfC(W) 02/2025 scales from
  // 1 April 2026. Wales's base was already above England's (Living Wage
  // Foundation floor), so every Welsh point sits above the English one;
  // Bands 1-3 entry points share the GBP 26,300 floor.
  walesPay: {
    "2":  { steps: ["Entry", "Top"],                         salaries: [26300, 26300] },
    "3":  { steps: ["Entry", "Top"],                         salaries: [26300, 27890] },
    "4":  { steps: ["Entry", "Top"],                         salaries: [28819, 31626] },
    "5":  { steps: ["Entry", "Intermediate", "Top"],          salaries: [32557, 35114, 39631] },
    "6":  { steps: ["Entry", "Intermediate", "Top"],          salaries: [40559, 42805, 48841] },
    "7":  { steps: ["Entry", "Intermediate", "Top"],          salaries: [50129, 52712, 57365] },
    "8a": { steps: ["Entry", "Intermediate", "Top"],          salaries: [58379, 61317, 65723] },
    "8b": { steps: ["Entry", "Intermediate", "Top"],          salaries: [67583, 71952, 78530] },
    "8c": { steps: ["Entry", "Intermediate", "Top"],          salaries: [80698, 85611, 92984] },
    "8d": { steps: ["Entry", "Intermediate", "Top"],          salaries: [95773, 101643, 110448] },
    "9":  { steps: ["Entry", "Intermediate", "Top"],          salaries: [114475, 121377, 131732] }
  },
  fullTimeHours: { england: 37.5, scotland: 36, "northern-ireland": 37.5, wales: 37.5 },

  // High Cost Area Supplement 2026/27 — % of basic pay, clamped to min/max
  // (min/max pro-rata for part-time staff, per NHS Employers).
  hcas: {
    none:   { label: "No London weighting", rate: 0 },
    inner:  { label: "Inner London",  rate: 0.20, min: 5794, max: 8746 },
    outer:  { label: "Outer London",  rate: 0.15, min: 4870, max: 6137 },
    fringe: { label: "London Fringe", rate: 0.05, min: 1346, max: 2270 }
  },

  // Pension contribution tiers — one rate on the whole of ACTUAL pensionable
  // pay (not whole-time-equivalent), per NHSBSA / SPPA.
  // Each tier: [upper limit of pensionable pay, rate]
  pensionTiers: {
    england: [
      [13259, 0.052], [28854, 0.065], [35155, 0.083],
      [52778, 0.098], [67668, 0.107], [Infinity, 0.125]
    ],
    scotland: [
      [13330, 0.057], [28987, 0.064], [34302, 0.070], [43038, 0.087],
      [45134, 0.098], [54862, 0.105], [59369, 0.112], [83026, 0.116],
      [Infinity, 0.127]
    ],
    // HSC Pension Scheme (NI) — thresholds CPI-uprated for 2026/27 (same
    // thresholds as England), rates set by NI Regulations 2025 No. 17 and
    // HIGHER than England's above the entry tier. Tier on actual pay.
    "northern-ireland": [
      [13259, 0.052], [28854, 0.067], [35155, 0.085],
      [52778, 0.100], [67668, 0.109], [Infinity, 0.127]
    ],
    // Wales is in the same NHS Pension Scheme as England (NHSBSA) — the
    // tiers are identical to England's.
    wales: [
      [13259, 0.052], [28854, 0.065], [35155, 0.083],
      [52778, 0.098], [67668, 0.107], [Infinity, 0.125]
    ]
  },

  personalAllowance: 12570,

  // rUK (England/Wales/NI) income tax: slices of income ABOVE the personal
  // allowance — [slice width, rate].
  rukTaxSlices: [
    [37700, 0.20], [87440, 0.40], [Infinity, 0.45]
  ],
  // Scottish income tax: slices of income above the personal allowance.
  // Widths reproduce the official thresholds (£16,537 / £29,526 / £43,662 /
  // £75,000 / £125,140) against the £12,570 allowance, per the spec's
  // hand-checked example F. Pack 144 (10 Dec 2026): starter width corrected
  // 3,966 -> 3,967 per the Scottish Rate Resolution 2026/27 (mygov.scot:
  // starter band £12,571-£16,537).
  scotTaxSlices: [
    [3967, 0.19], [12989, 0.20], [14136, 0.21],
    [31338, 0.42], [50140, 0.45], [Infinity, 0.48]
  ],

  // National Insurance (UK-wide): 8% between the two thresholds, 2% above.
  ni: { lower: 12570, upper: 50270, mainRate: 0.08, upperRate: 0.02 },

  // Student loan 2026/27: rate applied to pensionable pay above threshold.
  studentLoans: {
    none:         { label: "No student loan",            threshold: Infinity, rate: 0 },
    plan1:        { label: "Plan 1",                     threshold: 26900,    rate: 0.09 },
    plan2:        { label: "Plan 2",                     threshold: 29385,    rate: 0.09 },
    plan4:        { label: "Plan 4 (Scotland)",          threshold: 33795,    rate: 0.09 },
    plan5:        { label: "Plan 5 (England, from 2023)", threshold: 25000,   rate: 0.09 },
    postgraduate: { label: "Postgraduate Loan",          threshold: 21000,    rate: 0.06 }
  },

  // Annex 21 of the NHS Terms and Conditions of Service Handbook —
  // arrangements for pay and banding of trainees (verified against the
  // handbook text on nhsemployers.org, 24 Nov 2026). Trainees who enter
  // the NHS and train on the job (paragraph 2(iii) in England, Wales and
  // Northern Ireland; paragraph 4(ii) in Scotland) are paid a percentage
  // of the MAXIMUM of the qualified band, set by the time left to
  // complete training: more than 3 years 60%, 2-3 years 65%, 1-2 years
  // 70%, the final 12 months 75%. Paragraph 4 floor (Scotland paragraph
  // 8): starting pay no less than the hourly minimum below, expressed
  // annually; where the minimum wage is the payable figure for year two
  // and beyond, an addition is made on top of the minimum equal to the
  // cash value of the difference between the percentages of maximum pay
  // in the year of payment and the previous year (the handbook's own
  // example: the year-two supplement is 65% minus 60% of the maximum).
  // Pay = the higher of the percentage amount and the topped-up minimum.
  // Floors: England/Wales/NI = National Living Wage
  // (main/adult rate) £12.71/hr from 1 Apr 2026 (GOV.UK rates page);
  // Scotland = the Scottish Living Wage, £13.45/hr for 2026/27
  // (PCS(AFC)2026/1, paragraph 7).
  annex21: {
    stagePercents: [0.60, 0.65, 0.70, 0.75], // years to completion: >3, 2-3, 1-2, <=1
    minWageHourly: {
      england: 12.71,
      wales: 12.71,
      "northern-ireland": 12.71,
      scotland: 13.45
    }
  },

  weeksPerYear: 52.143
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = NHS_DATA;
}
// NHS Take Home Calculator — calculation engine.
// Implements the spec's calculation order exactly:
//   gross -> +HCAS -> pension (before tax) -> income tax -> NI (pension does
//   NOT reduce NI) -> student loan (on pay before pension) -> take-home.
// Intermediates are kept unrounded; only displayed figures are rounded to
// the penny — this is what makes the outputs match the spec's hand-checked
// worked examples A-G to the penny.

(function (global) {
  "use strict";

  var DATA = (typeof NHS_DATA !== "undefined") ? NHS_DATA
    : (typeof require !== "undefined" ? require("./data.js") : null);

  function round2(n) { return Math.round((n + Number.EPSILON) * 100) / 100; }

  function pensionRate(tiers, pensionablePay) {
    for (var i = 0; i < tiers.length; i++) {
      if (pensionablePay <= tiers[i][0]) return tiers[i][1];
    }
    return tiers[tiers.length - 1][1];
  }

  function taxFromSlices(taxableAboveAllowance, slices) {
    var tax = 0, remaining = taxableAboveAllowance;
    for (var i = 0; i < slices.length && remaining > 0; i++) {
      var inSlice = Math.min(remaining, slices[i][0]);
      tax += inSlice * slices[i][1];
      remaining -= inSlice;
    }
    return tax;
  }

  // input: { nation: 'england'|'scotland', band: '5', stepIndex: 0,
  //          hours: 37.5, hcas: 'none'|'inner'|'outer'|'fringe',
  //          pension: true|false, studentLoan: 'none'|'plan1'|... }
  function resolveNation(n) {
    return n === "scotland" ? "scotland"
      : n === "northern-ireland" ? "northern-ireland"
      : n === "wales" ? "wales" : "england";
  }

  function computeTakeHome(input) {
    var nation = resolveNation(input.nation);
    var payTable = nation === "scotland" ? DATA.scotlandPay
      : nation === "northern-ireland" ? DATA.niPay
      : nation === "wales" ? DATA.walesPay : DATA.englandPay;
    var bandInfo = payTable[input.band];
    if (!bandInfo) throw new Error("Unknown band: " + input.band);
    var stepIndex = Math.min(input.stepIndex || 0, bandInfo.salaries.length - 1);

    var ftHours = DATA.fullTimeHours[nation];
    var hours = Math.min(Math.max(Number(input.hours) || ftHours, 1), ftHours);
    var wte = hours / ftHours;

    // 1-2. FTE gross, then actual gross for contracted hours.
    var fteGross = bandInfo.salaries[stepIndex];
    var actualGross = fteGross * wte;

    // 3. HCAS: % of basic (actual) pay, clamped (bounds pro-rata), pensionable.
    var zone = DATA.hcas[input.hcas] || DATA.hcas.none;
    var hcasAmount = 0;
    if (zone.rate > 0) {
      hcasAmount = Math.min(
        Math.max(actualGross * zone.rate, zone.min * wte),
        zone.max * wte
      );
    }
    var pensionablePay = actualGross + hcasAmount;

    // 4. Pension: single tier rate on the whole of actual pensionable pay.
    var pRate = input.pension
      ? pensionRate(DATA.pensionTiers[nation], pensionablePay) : 0;
    var pension = pensionablePay * pRate;

    // 5. Income tax on (pensionable pay - pension), personal allowance with
    //    the £100k taper (£1 of allowance lost per £2 of adjusted net income).
    var adjustedNetIncome = pensionablePay - pension;
    var allowance = DATA.personalAllowance;
    if (adjustedNetIncome > 100000) {
      allowance = Math.max(0, allowance - Math.floor((adjustedNetIncome - 100000) / 2));
    }
    var taxableAboveAllowance = Math.max(0, adjustedNetIncome - allowance);
    var slices = nation === "scotland" ? DATA.scotTaxSlices : DATA.rukTaxSlices;
    var incomeTax = taxFromSlices(taxableAboveAllowance, slices);

    // 6. NI on gross including HCAS. Pension does NOT reduce NI.
    var ni = DATA.ni;
    var niAmount =
      Math.max(0, Math.min(pensionablePay, ni.upper) - ni.lower) * ni.mainRate +
      Math.max(0, pensionablePay - ni.upper) * ni.upperRate;

    // 7. Student loan on pensionable pay BEFORE the pension deduction.
    var loan = DATA.studentLoans[input.studentLoan] || DATA.studentLoans.none;
    var studentLoan = Math.max(0, pensionablePay - loan.threshold) * loan.rate;

    // 8. Take-home.
    var takeHomeAnnual = pensionablePay - pension - incomeTax - niAmount - studentLoan;

    // 9. Rates.
    var grossHourly = fteGross / DATA.weeksPerYear / ftHours;
    var takeHomeHourly = takeHomeAnnual / DATA.weeksPerYear / hours;

    return {
      band: input.band,
      stepLabel: bandInfo.steps[stepIndex],
      fteGross: round2(fteGross),
      actualGross: round2(actualGross),
      hcas: round2(hcasAmount),
      pensionablePay: round2(pensionablePay),
      pensionRate: pRate,
      pension: round2(pension),
      incomeTax: round2(incomeTax),
      nationalInsurance: round2(niAmount),
      studentLoan: round2(studentLoan),
      takeHomeAnnual: round2(takeHomeAnnual),
      takeHomeMonthly: round2(takeHomeAnnual / 12),
      takeHomeWeekly: round2(takeHomeAnnual / DATA.weeksPerYear),
      grossHourly: round2(grossHourly),
      takeHomeHourly: round2(takeHomeHourly)
    };
  }

  // computeFromPay: same pipeline as computeTakeHome, but starting from an
  // explicit pensionable annual pay figure plus optional non-pensionable
  // extra pay (e.g. Statutory Sick Pay, which is taxable and NI-able but is
  // not pensionable pay and carries no pension contribution in this model).
  // Used by the sick-pay calculator for its full / half / SSP-only phases.
  // Pension tier is set on the pensionable figure passed in, so a reduced
  // (half-pay) phase re-tiers exactly as payroll does on actual pay.
  // input: { nation, pensionableAnnual, extraAnnual, pension, studentLoan }
  function computeFromPay(input) {
    var nation = resolveNation(input.nation);
    var pensionablePay = Math.max(0, Number(input.pensionableAnnual) || 0);
    var extraPay = Math.max(0, Number(input.extraAnnual) || 0);
    var totalPay = pensionablePay + extraPay;

    var pRate = input.pension
      ? pensionRate(DATA.pensionTiers[nation], pensionablePay) : 0;
    var pension = pensionablePay * pRate;

    var adjustedNetIncome = totalPay - pension;
    var allowance = DATA.personalAllowance;
    if (adjustedNetIncome > 100000) {
      allowance = Math.max(0, allowance - Math.floor((adjustedNetIncome - 100000) / 2));
    }
    var taxableAboveAllowance = Math.max(0, adjustedNetIncome - allowance);
    var slices = nation === "scotland" ? DATA.scotTaxSlices : DATA.rukTaxSlices;
    var incomeTax = taxFromSlices(taxableAboveAllowance, slices);

    var ni = DATA.ni;
    var niAmount =
      Math.max(0, Math.min(totalPay, ni.upper) - ni.lower) * ni.mainRate +
      Math.max(0, totalPay - ni.upper) * ni.upperRate;

    var loan = DATA.studentLoans[input.studentLoan] || DATA.studentLoans.none;
    var studentLoan = Math.max(0, totalPay - loan.threshold) * loan.rate;

    var takeHomeAnnual = totalPay - pension - incomeTax - niAmount - studentLoan;

    return {
      pensionablePay: round2(pensionablePay),
      extraPay: round2(extraPay),
      totalPay: round2(totalPay),
      pensionRate: pRate,
      pension: round2(pension),
      incomeTax: round2(incomeTax),
      nationalInsurance: round2(niAmount),
      studentLoan: round2(studentLoan),
      takeHomeAnnual: round2(takeHomeAnnual),
      takeHomeMonthly: round2(takeHomeAnnual / 12),
      takeHomeWeekly: round2(takeHomeAnnual / DATA.weeksPerYear)
    };
  }

  // computeApprentice: Annex 21 trainee pay (NHS Terms and Conditions of
  // Service Handbook). The trainee's FTE gross is a percentage of the
  // MAXIMUM of the qualified band, the percentage set by the time left to
  // complete training during the programme year in question:
  //   more than 3 years to go -> 60% | 2-3 years -> 65% | 1-2 years -> 70%
  //   | the final 12 months -> 75%.
  // Paragraph 4 floor (Scotland paragraph 8): pay no less than the
  // national minimum — England, Wales and NI: the National Living Wage
  // main (adult) rate; Scotland: the Scottish Living Wage. Where the
  // minimum wage is the payable figure for year two and beyond, the
  // paragraph's supplement is added on top of it: the cash value of the
  // difference between the percentages of maximum pay in the year of
  // payment and the previous year (the handbook's own example: the
  // year-two supplement is 65% minus 60% of the maximum — one 5% step).
  // The trainee is paid the higher of the percentage amount and the
  // topped-up minimum in every year. Scotland Band 2 exception: NHS
  // Scotland Guidance Note 25 pays trainees at that band the normal
  // Band 2 salary from the minimum of the scale, because the topped-up
  // minimum would overtake the qualified salary itself. HCAS, where it
  // applies, is calculated on the
  // trainee's actual basic pay exactly as in computeTakeHome and is
  // pensionable. The deduction pipeline is computeFromPay, unchanged.
  // input: { nation, band, programmeYears: 1-4, programmeYear: 1..N,
  //          hours, hcas: 'none'|'inner'|'outer'|'fringe',
  //          pension: true|false, studentLoan }
  function computeApprentice(input) {
    var nation = resolveNation(input.nation);
    var payTable = nation === "scotland" ? DATA.scotlandPay
      : nation === "northern-ireland" ? DATA.niPay
      : nation === "wales" ? DATA.walesPay : DATA.englandPay;
    var bandInfo = payTable[input.band];
    if (!bandInfo) throw new Error("Unknown band: " + input.band);
    var bandMax = bandInfo.salaries[bandInfo.salaries.length - 1];

    var a21 = DATA.annex21;
    var programmeYears = Math.min(Math.max(parseInt(input.programmeYears, 10) || 1, 1), 4);
    var programmeYear = Math.min(Math.max(parseInt(input.programmeYear, 10) || 1, 1), programmeYears);

    // The stage percentage for a programme year is set by the time left
    // to complete training during that year.
    function stagePercent(year) {
      var yearsLeft = programmeYears - year + 1;
      return yearsLeft > 3 ? a21.stagePercents[0]
        : yearsLeft > 2 ? a21.stagePercents[1]
        : yearsLeft > 1 ? a21.stagePercents[2]
        : a21.stagePercents[3];
    }
    var percent = stagePercent(programmeYear);
    var percentageAmount = percent * bandMax;

    var ftHours = DATA.fullTimeHours[nation];
    var hours = Math.min(Math.max(Number(input.hours) || ftHours, 1), ftHours);
    var wte = hours / ftHours;

    // Floor: the hourly minimum expressed as an FTE annual amount. From
    // year two, the paragraph 4 supplement — this year's percentage step
    // over last year's, in cash — is added on top of the minimum.
    var floorHourly = a21.minWageHourly[nation];
    var floorFTE = floorHourly * ftHours * DATA.weeksPerYear;
    var supplement = programmeYear > 1
      ? (percent - stagePercent(programmeYear - 1)) * bandMax : 0;
    var toppedUpFloor = floorFTE + supplement;

    // Scotland Band 2: Guidance Note 25 rule (see header comment).
    var band2Rule = nation === "scotland" && input.band === "2";
    var fteGross = band2Rule ? bandInfo.salaries[0]
      : Math.max(percentageAmount, toppedUpFloor);
    var floorApplied = !band2Rule && toppedUpFloor > percentageAmount;

    var actualGross = fteGross * wte;

    // HCAS on actual basic pay, clamped pro-rata — as computeTakeHome.
    var zone = DATA.hcas[input.hcas] || DATA.hcas.none;
    var hcasAmount = 0;
    if (zone.rate > 0) {
      hcasAmount = Math.min(Math.max(actualGross * zone.rate, zone.min * wte), zone.max * wte);
    }

    var r = computeFromPay({
      nation: nation,
      pensionableAnnual: actualGross + hcasAmount,
      extraAnnual: 0,
      pension: input.pension,
      studentLoan: input.studentLoan
    });

    return {
      band: input.band,
      bandMax: round2(bandMax),
      programmeYears: programmeYears,
      programmeYear: programmeYear,
      percent: percent,
      percentageAmount: round2(percentageAmount),
      floorHourly: floorHourly,
      floorFTE: round2(floorFTE),
      floorApplied: floorApplied,
      band2Rule: band2Rule,
      fteGross: round2(fteGross),
      actualGross: round2(actualGross),
      hcas: round2(hcasAmount),
      pensionablePay: r.pensionablePay,
      pensionRate: r.pensionRate,
      pension: r.pension,
      incomeTax: r.incomeTax,
      nationalInsurance: r.nationalInsurance,
      studentLoan: r.studentLoan,
      takeHomeAnnual: r.takeHomeAnnual,
      takeHomeMonthly: r.takeHomeMonthly,
      takeHomeWeekly: r.takeHomeWeekly,
      grossHourly: round2(fteGross / DATA.weeksPerYear / ftHours),
      takeHomeHourly: round2(r.takeHomeAnnual / DATA.weeksPerYear / hours)
    };
  }

  var api = { computeTakeHome: computeTakeHome, computeFromPay: computeFromPay, computeApprentice: computeApprentice };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.NHSCalculator = api;
})(typeof window !== "undefined" ? window : globalThis);
// Shared calculator UI for the embeddable widget and the Chrome extension.
// Expects NHS_DATA (data.js) and NHSCalculator (calculator.js) to be loaded.
// Renders into a container element; all calculation happens locally.
(function (global) {
  "use strict";

  var SITE = "https://nhstakehomecalculator.co.uk/";
  var BANDS = ["2", "3", "4", "5", "6", "7", "8a", "8b", "8c", "8d", "9"];
  var NATIONS = [
    ["england", "England"], ["scotland", "Scotland"],
    ["wales", "Wales"], ["northern-ireland", "Northern Ireland"]
  ];
  var LOANS = [
    ["none", "No student loan"], ["plan1", "Plan 1"], ["plan2", "Plan 2"],
    ["plan4", "Plan 4 (Scotland)"], ["plan5", "Plan 5 (England, from 2023)"],
    ["postgraduate", "Postgraduate Loan"]
  ];

  function money(n) {
    return "£" + n.toLocaleString("en-GB", {
      minimumFractionDigits: 2, maximumFractionDigits: 2
    });
  }

  function payTable(nation) {
    return nation === "scotland" ? NHS_DATA.scotlandPay
      : nation === "wales" ? NHS_DATA.walesPay
      : nation === "northern-ireland" ? NHS_DATA.niPay
      : NHS_DATA.englandPay;
  }

  function options(list, selected) {
    return list.map(function (o) {
      return '<option value="' + o[0] + '"' +
        (o[0] === selected ? " selected" : "") + ">" + o[1] + "</option>";
    }).join("");
  }

  // render(container, opts) — opts.onChange(state) optional (extension storage).
  function render(container, opts) {
    opts = opts || {};
    var state = Object.assign({
      nation: "england", band: "5", stepIndex: 0, hours: 37.5,
      hcas: "none", pension: true, studentLoan: "none"
    }, opts.initial || {});

    container.innerHTML =
      '<div class="nhs-thc">' +
      "<style>" +
      ".nhs-thc{font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;" +
      "color:#17202a;background:#fff;border:1px solid #d8dee6;border-radius:12px;" +
      "padding:16px;max-width:380px;box-sizing:border-box}" +
      ".nhs-thc h2{font-size:17px;margin:0 0 4px}" +
      ".nhs-thc .sub{font-size:12.5px;color:#5b6b7c;margin:0 0 12px}" +
      ".nhs-thc label{display:block;font-size:12.5px;font-weight:600;margin:10px 0 4px}" +
      ".nhs-thc select,.nhs-thc input[type=number]{width:100%;padding:8px;" +
      "border:1px solid #b9c4d0;border-radius:8px;font-size:14px;box-sizing:border-box;background:#fff}" +
      ".nhs-thc .row{display:flex;gap:10px}.nhs-thc .row>div{flex:1}" +
      ".nhs-thc .check{display:flex;align-items:center;gap:8px;font-weight:600;" +
      "font-size:13px;margin-top:12px}" +
      ".nhs-thc .result{margin-top:14px;background:#eef4fb;border-radius:10px;padding:12px}" +
      ".nhs-thc .result .big{font-size:26px;font-weight:800;color:#0b4f8a}" +
      ".nhs-thc .result table{width:100%;font-size:13px;border-collapse:collapse;margin-top:8px}" +
      ".nhs-thc .result td{padding:3px 0}.nhs-thc .result td:last-child{text-align:right}" +
      ".nhs-thc .credit{font-size:12px;color:#5b6b7c;margin:12px 0 0}" +
      ".nhs-thc .credit a{color:#0b4f8a;font-weight:600}" +
      "</style>" +
      "<h2>NHS Take-Home Pay Calculator 2026/27</h2>" +
      '<p class="sub">Agenda for Change pay after pension, tax, National ' +
      "Insurance and student loan.</p>" +
      '<div class="row"><div><label for="nhs-nation">Nation</label>' +
      '<select id="nhs-nation">' + options(NATIONS, state.nation) + "</select></div>" +
      '<div><label for="nhs-band">Band</label><select id="nhs-band">' +
      options(BANDS.map(function (b) { return [b, "Band " + b]; }), state.band) +
      "</select></div></div>" +
      '<div class="row"><div><label for="nhs-step">Step point</label>' +
      '<select id="nhs-step"></select></div>' +
      '<div><label for="nhs-hours">Hours per week</label>' +
      '<input id="nhs-hours" type="number" min="1" max="37.5" step="0.5" value="' +
      state.hours + '"></div></div>' +
      '<label for="nhs-hcas">London weighting (HCAS)</label>' +
      '<select id="nhs-hcas">' + options([
        ["none", "None"], ["inner", "Inner London"], ["outer", "Outer London"],
        ["fringe", "London Fringe"]
      ], state.hcas) + "</select>" +
      '<label for="nhs-loan">Student loan</label><select id="nhs-loan">' +
      options(LOANS, state.studentLoan) + "</select>" +
      '<label class="check"><input id="nhs-pension" type="checkbox"' +
      (state.pension ? " checked" : "") + "> In the NHS Pension Scheme</label>" +
      '<div class="result" aria-live="polite"></div>' +
      '<p class="credit">Free full calculators, guides and pay tables: ' +
      '<a href="' + SITE + '" target="_blank" rel="noopener">' +
      "NHS take-home pay calculator</a> at nhstakehomecalculator.co.uk</p>" +
      "</div>";

    var $ = function (id) { return container.querySelector("#" + id); };
    var nationEl = $("nhs-nation"), bandEl = $("nhs-band"), stepEl = $("nhs-step"),
      hoursEl = $("nhs-hours"), hcasEl = $("nhs-hcas"), loanEl = $("nhs-loan"),
      pensionEl = $("nhs-pension"), resultEl = container.querySelector(".result");

    function fillSteps() {
      var info = payTable(state.nation)[state.band];
      stepEl.innerHTML = info.steps.map(function (label, i) {
        return '<option value="' + i + '"' +
          (i === state.stepIndex ? " selected" : "") + ">" + label +
          " — " + money(info.salaries[i]) + "</option>";
      }).join("");
      if (state.stepIndex > info.steps.length - 1) {
        state.stepIndex = info.steps.length - 1;
        stepEl.value = String(state.stepIndex);
      }
    }

    function update() {
      state.nation = nationEl.value;
      state.band = bandEl.value;
      state.stepIndex = Number(stepEl.value) || 0;
      state.hours = Number(hoursEl.value) || NHS_DATA.fullTimeHours[state.nation];
      state.hcas = state.nation === "england" ? hcasEl.value : "none";
      state.studentLoan = loanEl.value;
      state.pension = pensionEl.checked;
      hcasEl.disabled = state.nation !== "england";

      var r = NHSCalculator.computeTakeHome(state);
      resultEl.innerHTML =
        '<div class="big">' + money(r.takeHomeMonthly) +
        ' <span style="font-size:14px;font-weight:600">take-home / month</span></div>' +
        "<table>" +
        "<tr><td>Gross pay</td><td>" + money(r.pensionablePay) + " / year</td></tr>" +
        (r.hcas ? "<tr><td>of which London weighting</td><td>" +
          money(r.hcas) + "</td></tr>" : "") +
        "<tr><td>NHS pension (" + (r.pensionRate * 100).toFixed(1) +
        "%)</td><td>−" + money(r.pension) + "</td></tr>" +
        "<tr><td>Income tax</td><td>−" + money(r.incomeTax) + "</td></tr>" +
        "<tr><td>National Insurance</td><td>−" +
        money(r.nationalInsurance) + "</td></tr>" +
        (r.studentLoan ? "<tr><td>Student loan</td><td>−" +
          money(r.studentLoan) + "</td></tr>" : "") +
        "<tr><td>Take-home</td><td>" + money(r.takeHomeAnnual) +
        " / year · " + money(r.takeHomeWeekly) + " / week</td></tr>" +
        "</table>";
      if (opts.onChange) opts.onChange(Object.assign({}, state));
    }

    nationEl.addEventListener("change", function () {
      state.nation = nationEl.value;
      hoursEl.value = NHS_DATA.fullTimeHours[state.nation];
      hoursEl.max = NHS_DATA.fullTimeHours[state.nation];
      fillSteps(); update();
    });
    bandEl.addEventListener("change", function () {
      state.band = bandEl.value; state.stepIndex = 0; fillSteps(); update();
    });
    [stepEl, hoursEl, hcasEl, loanEl, pensionEl].forEach(function (el) {
      el.addEventListener("change", update);
      el.addEventListener("input", update);
    });

    fillSteps();
    update();
    return { getState: function () { return Object.assign({}, state); } };
  }

  global.NHSTakeHomeUI = { render: render, SITE: SITE };
})(typeof window !== "undefined" ? window : globalThis);
// Auto-initialise any embed placeholders on the host page.
(function () {
  if (typeof document === "undefined") return;
  function init() {
    var nodes = document.querySelectorAll(
      "[data-nhs-take-home-widget], #nhs-take-home-widget");
    nodes.forEach(function (node) {
      if (!node.dataset.nhsRendered) {
        node.dataset.nhsRendered = "1";
        NHSTakeHomeUI.render(node);
      }
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else { init(); }
})();
