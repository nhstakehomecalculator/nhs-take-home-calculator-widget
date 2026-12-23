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
