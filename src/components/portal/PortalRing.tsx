"use client";

import { motion } from "framer-motion";

export default function PortalRing() {
  return (
    <motion.div
      className="portal"
      animate={{
        rotate: 360,
      }}
      transition={{
        duration: 35,
        repeat: Infinity,
        ease: "linear",
      }}
    />
  );
}