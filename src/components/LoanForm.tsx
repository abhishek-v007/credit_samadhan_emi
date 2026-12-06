"use client";

import { motion, useReducedMotion } from "motion/react";
import { LIMITS, type TenureUnit } from "@/utils/validation";
import type { EMICalculatorState } from "@/controllers/useEMICalculator";
import styles from "./LoanForm.module.css";

type LoanFormProps = Pick<
  EMICalculatorState,
  | "loanAmount"
  | "interestRate"
  | "tenure"
  | "tenureUnit"
  | "errors"
  | "setLoanAmount"
  | "setInterestRate"
  | "setTenure"
  | "setTenureUnit"
  | "setLoanAmountFromSlider"
  | "setInterestRateFromSlider"
  | "setTenureFromSlider"
  | "incrementTenure"
  | "decrementTenure"
  | "loanAmountNumeric"
  | "interestRateNumeric"
  | "tenureNumeric"
>;

function sliderFill(value: number, min: number, max: number): string {
  const pct = ((value - min) / (max - min)) * 100;
  return `linear-gradient(to right, var(--violet) 0%, var(--violet) ${pct}%, var(--slider-track) ${pct}%, var(--slider-track) 100%)`;
}

const fieldVariants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0 },
};

export default function LoanForm(props: LoanFormProps) {
  const reducedMotion = useReducedMotion();
  const tenureLimits =
    props.tenureUnit === "years" ? LIMITS.tenureYears : LIMITS.tenureMonths;

  const transition = reducedMotion
    ? { duration: 0 }
    : { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <motion.form
      className={styles.form}
      onSubmit={(e) => e.preventDefault()}
      initial="hidden"
      animate="show"
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: reducedMotion ? 0 : 0.08,
          },
        },
      }}
    >
      <motion.div
        className={styles.field}
        variants={fieldVariants}
        transition={transition}
      >
        <div className={styles.labelRow}>
          <label className={styles.label} htmlFor="loan-amount">
            Loan Amount
          </label>
        </div>
        <div className={styles.inputRow}>
          <div
            className={`${styles.inputWrap} ${
              props.errors.loanAmount ? styles.inputWrapError : ""
            }`}
          >
            <span className={styles.prefix}>₹</span>
            <input
              id="loan-amount"
              className={styles.input}
              type="text"
              inputMode="decimal"
              value={props.loanAmount}
              onChange={(e) => props.setLoanAmount(e.target.value)}
              aria-invalid={Boolean(props.errors.loanAmount)}
              aria-describedby="loan-amount-error"
            />
          </div>
        </div>
        <input
          className={styles.slider}
          type="range"
          min={LIMITS.loanAmount.min}
          max={LIMITS.loanAmount.max}
          step={1000}
          value={props.loanAmountNumeric}
          onChange={(e) =>
            props.setLoanAmountFromSlider(Number(e.target.value))
          }
          style={{
            background: sliderFill(
              props.loanAmountNumeric,
              LIMITS.loanAmount.min,
              LIMITS.loanAmount.max
            ),
          }}
          aria-label="Loan amount slider"
        />
        <div className={styles.rangeHints}>
          <span>₹1</span>
          <span>₹10 Cr</span>
        </div>
        <p id="loan-amount-error" className={styles.error} role="alert">
          {props.errors.loanAmount ?? ""}
        </p>
      </motion.div>

      <motion.div
        className={styles.field}
        variants={fieldVariants}
        transition={transition}
      >
        <div className={styles.labelRow}>
          <label className={styles.label} htmlFor="interest-rate">
            Annual Interest Rate
          </label>
        </div>
        <div className={styles.inputRow}>
          <div
            className={`${styles.inputWrap} ${
              props.errors.interestRate ? styles.inputWrapError : ""
            }`}
          >
            <input
              id="interest-rate"
              className={styles.input}
              type="text"
              inputMode="decimal"
              value={props.interestRate}
              onChange={(e) => props.setInterestRate(e.target.value)}
              aria-invalid={Boolean(props.errors.interestRate)}
              aria-describedby="interest-rate-error"
            />
            <span className={styles.suffix}>%</span>
          </div>
        </div>
        <input
          className={styles.slider}
          type="range"
          min={LIMITS.interestRate.min}
          max={LIMITS.interestRate.max}
          step={0.1}
          value={props.interestRateNumeric}
          onChange={(e) =>
            props.setInterestRateFromSlider(Number(e.target.value))
          }
          style={{
            background: sliderFill(
              props.interestRateNumeric,
              LIMITS.interestRate.min,
              LIMITS.interestRate.max
            ),
          }}
          aria-label="Interest rate slider"
        />
        <div className={styles.rangeHints}>
          <span>0.01%</span>
          <span>30%</span>
        </div>
        <p id="interest-rate-error" className={styles.error} role="alert">
          {props.errors.interestRate ?? ""}
        </p>
      </motion.div>

      <motion.div
        className={styles.field}
        variants={fieldVariants}
        transition={transition}
      >
        <div className={styles.labelRow}>
          <label className={styles.label} htmlFor="tenure">
            Loan Tenure
          </label>
          <div className={styles.unitToggle} role="group" aria-label="Tenure unit">
            {(["years", "months"] as TenureUnit[]).map((unit) => (
              <button
                key={unit}
                type="button"
                className={`${styles.unitBtn} ${
                  props.tenureUnit === unit ? styles.unitBtnActive : ""
                }`}
                onClick={() => props.setTenureUnit(unit)}
                aria-pressed={props.tenureUnit === unit}
              >
                {unit === "years" ? "Years" : "Months"}
              </button>
            ))}
          </div>
        </div>
        <div className={styles.inputRow}>
          <div
            className={`${styles.inputWrap} ${
              props.errors.tenure ? styles.inputWrapError : ""
            }`}
          >
            <input
              id="tenure"
              className={styles.input}
              type="text"
              inputMode="numeric"
              value={props.tenure}
              onChange={(e) => props.setTenure(e.target.value)}
              aria-invalid={Boolean(props.errors.tenure)}
              aria-describedby="tenure-error"
            />
            <span className={styles.suffix}>
              {props.tenureUnit === "years" ? "Years" : "Months"}
            </span>
          </div>
          <div className={styles.stepper} aria-label="Adjust tenure">
            <button
              type="button"
              className={styles.stepBtn}
              onClick={props.incrementTenure}
              aria-label="Increase tenure"
            >
              ▲
            </button>
            <button
              type="button"
              className={styles.stepBtn}
              onClick={props.decrementTenure}
              aria-label="Decrease tenure"
            >
              ▼
            </button>
          </div>
        </div>
        <input
          className={styles.slider}
          type="range"
          min={tenureLimits.min}
          max={tenureLimits.max}
          step={1}
          value={props.tenureNumeric}
          onChange={(e) => props.setTenureFromSlider(Number(e.target.value))}
          style={{
            background: sliderFill(
              props.tenureNumeric,
              tenureLimits.min,
              tenureLimits.max
            ),
          }}
          aria-label="Tenure slider"
        />
        <div className={styles.rangeHints}>
          <span>
            {tenureLimits.min} {props.tenureUnit}
          </span>
          <span>
            {tenureLimits.max} {props.tenureUnit}
          </span>
        </div>
        <p id="tenure-error" className={styles.error} role="alert">
          {props.errors.tenure ?? ""}
        </p>
      </motion.div>
    </motion.form>
  );
}
