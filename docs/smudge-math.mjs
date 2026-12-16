/**
 * MIT Thermal Carbon Wax Smudge Area & Unpaid Procreate Tracing Loss Formulas
 * Companion open-source math for https://www.tattoostencilmakerai.com/thermal-stencil-smudge-checker
 */
export const THERMAL_SPECS = {
  dpi203: { dpi: 203, dotsPerIn2: 41209, minGapMm: 0.65, maxSolidSpanMm: 4.0 },
  dpi300: { dpi: 300, dotsPerIn2: 90000, minGapMm: 0.42, maxSolidSpanMm: 4.0 },
  ecotank: { dpi: 300, dotsPerIn2: 90000, minGapMm: 0.22, maxSolidSpanMm: 7.0 },
};

export function inspectSmudgeRisk(cavityWidthMm, cavityHeightMm, lineGapMm, chamferMm = 3.0, hwKey = "dpi203") {
  const hw = THERMAL_SPECS[hwKey] || THERMAL_SPECS.dpi203;
  const w = Math.max(1, Number(cavityWidthMm));
  const h = Math.max(1, Number(cavityHeightMm));
  const gap = Math.max(0.05, Number(lineGapMm));
  const c = Math.max(0.8, Number(chamferMm));
  const grossAreaMm2 = w * h;
  const hollowedVoidMm2 = Math.max(0, w - 2 * c) * Math.max(0, h - 2 * c);
  const heatReductionPct = grossAreaMm2 > 0 ? Math.round((hollowedVoidMm2 / grossAreaMm2) * 100) : 0;
  const smearRisk = Math.min(w, h) > hw.maxSolidSpanMm || gap < hw.minGapMm;
  return { grossAreaMm2, hollowedVoidMm2, heatReductionPct, smearRisk, hw };
}

export function computeTracingLoss(piecesPerWeek, traceMinsPerPiece, hourlyChairUsd) {
  const annualPieces = Math.max(1, Number(piecesPerWeek)) * 50;
  const manualHoursYr = (annualPieces * Math.max(5, Number(traceMinsPerPiece))) / 60;
  const savedHoursYr = Math.max(0, manualHoursYr - (annualPieces * 0.5) / 60);
  const opportunityValueUsd = Math.round(savedHoursYr * Math.max(20, Number(hourlyChairUsd)));
  return { annualPieces, manualHoursYr: Math.round(manualHoursYr), savedHoursYr: Math.round(savedHoursYr), opportunityValueUsd };
}
