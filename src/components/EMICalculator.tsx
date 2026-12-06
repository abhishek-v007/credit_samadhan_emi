"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEMICalculator } from "@/controllers/useEMICalculator";
import LoanForm from "./LoanForm";
import EMIResult from "./EMIResult";
import styles from "./EMICalculator.module.css";

export default function EMICalculator() {
  const calc = useEMICalculator();
  const reducedMotion = useReducedMotion();

  const enter = reducedMotion
    ? { duration: 0 }
    : { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <main className={styles.page}>
      <motion.header
        className={styles.header}
        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={enter}
      >
        <span className={styles.eyebrow}>Loan planner</span>
        <h1 className={styles.title}>EMI Calculator</h1>
        <p className={styles.subtitle}>
          Estimate your monthly instalment, interest cost, and total payout —
          updated instantly as you adjust amount, rate, or tenure.
        </p>
      </motion.header>

      <div className={styles.shell}>
        <motion.section
          className={styles.inputsCard}
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...enter, delay: reducedMotion ? 0 : 0.06 }}
          aria-labelledby="inputs-heading"
        >
          <h2 id="inputs-heading" className={styles.sectionLabel}>
            Loan details
          </h2>
          <LoanForm
            loanAmount={calc.loanAmount}
            interestRate={calc.interestRate}
            tenure={calc.tenure}
            tenureUnit={calc.tenureUnit}
            errors={calc.errors}
            setLoanAmount={calc.setLoanAmount}
            setInterestRate={calc.setInterestRate}
            setTenure={calc.setTenure}
            setTenureUnit={calc.setTenureUnit}
            setLoanAmountFromSlider={calc.setLoanAmountFromSlider}
            setInterestRateFromSlider={calc.setInterestRateFromSlider}
            setTenureFromSlider={calc.setTenureFromSlider}
            incrementTenure={calc.incrementTenure}
            decrementTenure={calc.decrementTenure}
            loanAmountNumeric={calc.loanAmountNumeric}
            interestRateNumeric={calc.interestRateNumeric}
            tenureNumeric={calc.tenureNumeric}
          />
        </motion.section>

        <motion.section
          className={styles.resultsCard}
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...enter, delay: reducedMotion ? 0 : 0.14 }}
          aria-labelledby="results-heading"
        >
          <h2 id="results-heading" className="sr-only">
            EMI results
          </h2>
          <EMIResult result={calc.result} />
        </motion.section>
      </div>
    </main>
  );
}
