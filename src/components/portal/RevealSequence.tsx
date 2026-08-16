"use client";

import { motion } from "framer-motion";

const steps = [
  "Scanning your profile...",
  "Neural signature detected",
  "Aura calibrated",
  "Mint eligibility confirmed",
  "Opening portal...",
];

export default function RevealSequence({
  step,
}: {
  step: number;
}) {
  return (
    <div
      style={{
        minHeight: 320,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <motion.h2
        key={step}
        initial={{
          opacity: 0,
          y: 30,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        exit={{
          opacity: 0,
        }}
        transition={{
          duration: .35,
        }}
        style={{
          fontSize: "2rem",
          textAlign: "center",
        }}
      >
        {steps[step]}
      </motion.h2>
    </div>
  );
}