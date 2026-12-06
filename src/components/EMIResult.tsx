"use client";

import { motion, useReducedMotion } from "motion/react";
import type { EMICalculationResult } from "@/models/emi.model";
import { formatINR } from "@/models/emi.model";
import AnimatedCurrency from "./AnimatedCurrency";
import styles from "./EMIResult.module.css";

type EMIResultProps = {
  result: EMICalculationResult | null;
};

function DonutChart({
  principal,
  interest,
  reducedMotion,
}: {
  principal: number;
  interest: number;
  reducedMotion: boolean | null;
}) {
  const total = principal + interest;
  const principalPct = total > 0 ? principal / total : 1;
  const interestPct = total > 0 ? interest / total : 0;

  const radius = 68;
  const stroke = 26;
  const circumference = 2 * Math.PI * radius;
  const principalLength = circumference * principalPct;
  const interestLength = circumference * interestPct;
  const duration = reducedMotion ? 0 : 0.55;

  return (
    <div className={styles.chartWrap}>
      <svg
        className={styles.chart}
        viewBox="0 0 200 200"
        role="img"
        aria-label={`Principal ${Math.round(principalPct * 100)} percent, Interest ${Math.round(interestPct * 100)} percent`}
      >
        <circle
          cx="100"
          cy="100"
          r={radius}
          fill="none"
          stroke="#ede9fe"
          strokeWidth={stroke}
        />
        <motion.circle
          cx="100"
          cy="100"
          r={radius}
          fill="none"
          stroke="#1e1b4b"
          strokeWidth={stroke}
          strokeLinecap="round"
          transform="rotate(-90 100 100)"
          initial={false}
          animate={{
            strokeDasharray: `${interestLength} ${circumference - interestLength}`,
            strokeDashoffset: 0,
          }}
          transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.circle
          cx="100"
          cy="100"
          r={radius}
          fill="none"
          stroke="#7c3aed"
          strokeWidth={stroke}
          strokeLinecap="round"
          transform="rotate(-90 100 100)"
          initial={false}
          animate={{
            strokeDasharray: `${principalLength} ${circumference - principalLength}`,
            strokeDashoffset: -interestLength,
          }}
          transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className={styles.chartCenter}>
        <span className={styles.chartCenterLabel}>Interest share</span>
        <span className={styles.chartCenterValue}>
          {Math.round(interestPct * 100)}%
        </span>
      </div>
    </div>
  );
}

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};

export default function EMIResult({ result }: EMIResultProps) {
  const reducedMotion = useReducedMotion();
  const transition = reducedMotion
    ? { duration: 0 }
    : { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const };

  if (!result) {
    return (
      <div className={styles.panel}>
        <p className={styles.empty}>
          Enter valid loan details to see your monthly EMI and payment
          breakdown.
        </p>
      </div>
    );
  }

  return (
    <motion.div
      className={styles.panel}
      initial="hidden"
      animate="show"
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: reducedMotion ? 0 : 0.09,
          },
        },
      }}
    >
      <motion.div
        className={styles.emiHero}
        variants={itemVariants}
        transition={transition}
      >
        <span className={styles.emiLabel}>Monthly EMI</span>
        <AnimatedCurrency
          value={result.monthlyEmi}
          className={styles.emiValue}
        />
        <span className={styles.emiHint}>Payable every month</span>
      </motion.div>

      <motion.div
        className={styles.breakdown}
        variants={itemVariants}
        transition={transition}
      >
        <div className={styles.statCard}>
          <span className={styles.statLabel}>Principal</span>
          <AnimatedCurrency
            value={result.principal}
            className={styles.statValue}
          />
        </div>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>Total Interest</span>
          <AnimatedCurrency
            value={result.totalInterest}
            className={`${styles.statValue} ${styles.interestValue}`}
          />
        </div>
        <div className={`${styles.statCard} ${styles.statCardWide}`}>
          <span className={styles.statLabel}>Total Payable</span>
          <AnimatedCurrency
            value={result.totalPayment}
            className={styles.statValue}
          />
        </div>
      </motion.div>

      <motion.div
        className={styles.chartSection}
        variants={itemVariants}
        transition={transition}
      >
        <div className={styles.legend}>
          <span className={styles.legendItem}>
            <span className={`${styles.dot} ${styles.dotPrincipal}`} />
            Principal
          </span>
          <span className={styles.legendItem}>
            <span className={`${styles.dot} ${styles.dotInterest}`} />
            Interest
          </span>
        </div>
        <DonutChart
          principal={result.principal}
          interest={result.totalInterest}
          reducedMotion={reducedMotion}
        />
        <span className={styles.statLabel}>
          Breakdown of ₹ {formatINR(result.totalPayment)}
        </span>
      </motion.div>
    </motion.div>
  );
}
