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
