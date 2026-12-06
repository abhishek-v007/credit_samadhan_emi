"use client";

import { useMemo, useState, useCallback } from "react";
import {
  calculateEMI,
  roundCurrency,
  type EMICalculationResult,
} from "@/models/emi.model";
import {
  clamp,
  LIMITS,
  validateLoanInputs,
  type FieldErrors,
  type TenureUnit,
} from "@/utils/validation";

export type EMICalculatorState = {
  loanAmount: string;
  interestRate: string;
  tenure: string;
  tenureUnit: TenureUnit;
  errors: FieldErrors;
  result: EMICalculationResult | null;
  setLoanAmount: (value: string) => void;
  setInterestRate: (value: string) => void;
  setTenure: (value: string) => void;
  setTenureUnit: (unit: TenureUnit) => void;
  setLoanAmountFromSlider: (value: number) => void;
  setInterestRateFromSlider: (value: number) => void;
  setTenureFromSlider: (value: number) => void;
  incrementTenure: () => void;
  decrementTenure: () => void;
  loanAmountNumeric: number;
  interestRateNumeric: number;
  tenureNumeric: number;
};

const DEFAULTS = {
  loanAmount: "400000",
  interestRate: "12",
  tenure: "5",
  tenureUnit: "years" as TenureUnit,
};

export function useEMICalculator(): EMICalculatorState {
  const [loanAmount, setLoanAmount] = useState(DEFAULTS.loanAmount);
  const [interestRate, setInterestRate] = useState(DEFAULTS.interestRate);
  const [tenure, setTenure] = useState(DEFAULTS.tenure);
  const [tenureUnit, setTenureUnitState] = useState<TenureUnit>(
    DEFAULTS.tenureUnit
  );

  const { values, errors } = useMemo(
    () =>
      validateLoanInputs({ loanAmount, interestRate, tenure }, tenureUnit),
    [loanAmount, interestRate, tenure, tenureUnit]
  );

  const result = useMemo(() => {
    if (!values) return null;
    const raw = calculateEMI({
      principal: values.loanAmount,
      annualRatePercent: values.interestRate,
      tenureMonths: values.tenureMonths,
    });
    return {
      monthlyEmi: roundCurrency(raw.monthlyEmi),
      totalPayment: roundCurrency(raw.totalPayment),
      totalInterest: roundCurrency(raw.totalInterest),
      principal: roundCurrency(raw.principal),
    };
  }, [values]);

  const loanAmountNumeric = useMemo(() => {
    const n = Number(loanAmount);
    return Number.isFinite(n)
      ? clamp(n, LIMITS.loanAmount.min, LIMITS.loanAmount.max)
      : 400000;
  }, [loanAmount]);

  const interestRateNumeric = useMemo(() => {
    const n = Number(interestRate);
    return Number.isFinite(n)
      ? clamp(n, LIMITS.interestRate.min, LIMITS.interestRate.max)
      : 12;
  }, [interestRate]);

  const tenureLimits =
    tenureUnit === "years" ? LIMITS.tenureYears : LIMITS.tenureMonths;

  const tenureNumeric = useMemo(() => {
    const n = Number(tenure);
    return Number.isFinite(n)
      ? clamp(n, tenureLimits.min, tenureLimits.max)
      : tenureLimits.min;
  }, [tenure, tenureLimits.min, tenureLimits.max]);

  const setLoanAmountFromSlider = useCallback((value: number) => {
    setLoanAmount(String(Math.round(value)));
  }, []);

  const setInterestRateFromSlider = useCallback((value: number) => {
    const rounded = Math.round(value * 100) / 100;
    setInterestRate(String(rounded));
  }, []);

  const setTenureFromSlider = useCallback((value: number) => {
    setTenure(String(Math.round(value)));
  }, []);

  const setTenureUnit = useCallback(
    (unit: TenureUnit) => {
      setTenureUnitState((prev) => {
        if (prev === unit) return prev;
        const current = Number(tenure);
        if (!Number.isFinite(current) || current <= 0) {
          setTenure(unit === "years" ? "5" : "60");
          return unit;
        }
        if (unit === "months" && prev === "years") {
          setTenure(String(Math.round(current * 12)));
        } else if (unit === "years" && prev === "months") {
          setTenure(String(Math.max(1, Math.round(current / 12))));
        }
        return unit;
      });
    },
    [tenure]
  );

  const incrementTenure = useCallback(() => {
    const next = clamp(tenureNumeric + 1, tenureLimits.min, tenureLimits.max);
    setTenure(String(next));
  }, [tenureNumeric, tenureLimits.min, tenureLimits.max]);

  const decrementTenure = useCallback(() => {
    const next = clamp(tenureNumeric - 1, tenureLimits.min, tenureLimits.max);
    setTenure(String(next));
  }, [tenureNumeric, tenureLimits.min, tenureLimits.max]);

  return {
    loanAmount,
    interestRate,
    tenure,
    tenureUnit,
    errors,
    result,
    setLoanAmount,
    setInterestRate,
    setTenure,
    setTenureUnit,
    setLoanAmountFromSlider,
    setInterestRateFromSlider,
    setTenureFromSlider,
    incrementTenure,
    decrementTenure,
    loanAmountNumeric,
    interestRateNumeric,
    tenureNumeric,
  };
}
