/**
 * EMI Model — reducing-balance formula
 *
 * EMI = P × R × (1+R)^N / ((1+R)^N − 1)
 * where R = annualRate / 12 / 100, N = number of months
 */

export type EMICalculationInput = {
  principal: number;
  annualRatePercent: number;
  tenureMonths: number;
};

export type EMICalculationResult = {
  monthlyEmi: number;
  totalPayment: number;
  totalInterest: number;
  principal: number;
};

export function calculateEMI(input: EMICalculationInput): EMICalculationResult {
  const { principal, annualRatePercent, tenureMonths } = input;

  if (principal <= 0 || tenureMonths <= 0) {
    return {
      monthlyEmi: 0,
      totalPayment: 0,
      totalInterest: 0,
      principal: 0,
    };
  }

  const monthlyRate = annualRatePercent / 12 / 100;
  let monthlyEmi: number;

  if (monthlyRate === 0) {
    monthlyEmi = principal / tenureMonths;
  } else {
    const factor = Math.pow(1 + monthlyRate, tenureMonths);
    monthlyEmi = (principal * monthlyRate * factor) / (factor - 1);
  }

  const totalPayment = monthlyEmi * tenureMonths;
  const totalInterest = totalPayment - principal;

  return {
    monthlyEmi,
    totalPayment,
    totalInterest,
    principal,
  };
}

/** Round to nearest rupee for display (matches common Indian EMI UIs). */
export function roundCurrency(value: number): number {
  return Math.round(value);
}

export function formatINR(value: number, withDecimals = false): string {
  const rounded = withDecimals
    ? Math.round(value * 100) / 100
    : roundCurrency(value);

  return rounded.toLocaleString("en-IN", {
    maximumFractionDigits: withDecimals ? 2 : 0,
    minimumFractionDigits: withDecimals ? 2 : 0,
  });
}
