"use client";

import { useEffect, useState } from "react";
import { animate, useMotionValue, useReducedMotion } from "motion/react";
import { formatINR } from "@/models/emi.model";

type AnimatedCurrencyProps = {
  value: number;
  className?: string;
  prefix?: string;
};

export default function AnimatedCurrency({
  value,
  className,
  prefix = "₹",
}: AnimatedCurrencyProps) {
  const reducedMotion = useReducedMotion();
  const motionValue = useMotionValue(value);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (reducedMotion) {
      motionValue.set(value);
      setDisplay(value);
      return;
    }

    const controls = animate(motionValue, value, {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });

    return () => controls.stop();
  }, [value, reducedMotion, motionValue]);

  return (
    <span className={className}>
      {prefix} {formatINR(display)}
    </span>
  );
}
