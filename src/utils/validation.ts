export type TenureUnit = "years" | "months";

export const LIMITS = {
  loanAmount: { min: 1, max: 100_000_000 },
  interestRate: { min: 0.01, max: 30 },
  tenureYears: { min: 1, max: 30 },
  tenureMonths: { min: 1, max: 360 },
} as const;

export type FieldErrors = {
  loanAmount?: string;
  interestRate?: string;
  tenure?: string;
};

export type LoanInputStrings = {
  loanAmount: string;
  interestRate: string;
  tenure: string;
};

/** Reject empty, non-numeric, or malformed decimal strings. */
export function parsePositiveNumber(raw: string): number | null {
  const trimmed = raw.trim();
  if (trimmed === "") return null;
  if (!/^\d+(\.\d+)?$/.test(trimmed)) return null;
  const value = Number(trimmed);
  if (!Number.isFinite(value)) return null;
  return value;
}

export function validateLoanInputs(
  inputs: LoanInputStrings,
  tenureUnit: TenureUnit
): { values: { loanAmount: number; interestRate: number; tenureMonths: number } | null; errors: FieldErrors } {
  const errors: FieldErrors = {};

  const amountRaw = inputs.loanAmount.trim();
  const rateRaw = inputs.interestRate.trim();
  const tenureRaw = inputs.tenure.trim();

  if (amountRaw === "") {
    errors.loanAmount = "Loan amount is required";
  } else {
    const amount = parsePositiveNumber(amountRaw);
    if (amount === null) {
      errors.loanAmount = "Enter a valid number";
    } else if (amount <= 0) {
      errors.loanAmount = "Loan amount must be greater than ₹0";
    } else if (amount > LIMITS.loanAmount.max) {
      errors.loanAmount = `Maximum loan amount is ₹${LIMITS.loanAmount.max.toLocaleString("en-IN")}`;
    }
  }

  if (rateRaw === "") {
    errors.interestRate = "Interest rate is required";
  } else {
    const rate = parsePositiveNumber(rateRaw);
    if (rate === null) {
      errors.interestRate = "Enter a valid number";
    } else if (rate <= 0) {
      errors.interestRate = "Interest rate must be greater than 0";
    } else if (rate > LIMITS.interestRate.max) {
      errors.interestRate = `Interest rate cannot exceed ${LIMITS.interestRate.max}%`;
    }
  }

  const tenureLimits =
    tenureUnit === "years" ? LIMITS.tenureYears : LIMITS.tenureMonths;

  if (tenureRaw === "") {
    errors.tenure = "Tenure is required";
  } else {
    const tenure = parsePositiveNumber(tenureRaw);
    if (tenure === null) {
      errors.tenure = "Enter a valid number";
    } else if (!Number.isInteger(tenure)) {
      errors.tenure = "Tenure must be a whole number";
    } else if (tenure < tenureLimits.min) {
      errors.tenure = `Minimum tenure is ${tenureLimits.min} ${tenureUnit}`;
    } else if (tenure > tenureLimits.max) {
      errors.tenure = `Maximum tenure is ${tenureLimits.max} ${tenureUnit}`;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { values: null, errors };
  }

  const loanAmount = parsePositiveNumber(amountRaw)!;
  const interestRate = parsePositiveNumber(rateRaw)!;
  const tenureValue = parsePositiveNumber(tenureRaw)!;
  const tenureMonths =
    tenureUnit === "years" ? tenureValue * 12 : tenureValue;

  return {
    values: { loanAmount, interestRate, tenureMonths },
    errors: {},
  };
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}
