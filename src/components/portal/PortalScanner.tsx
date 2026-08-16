"use client";

import { motion } from "framer-motion";

export default function PortalScanner() {
  return (
    <div
      style={{
        position: "relative",
        width: 360,
        height: 360,
        margin: "0 auto",
      }}
    >
      <motion.div
        animate={{
          rotate: 360,
        }}
        transition={{
          repeat: Infinity,
          duration: 6,
          ease: "linear",
        }}
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "50%",
          border: "2px solid rgba(124,58,237,.5)",
        }}
      />

      <motion.div
        animate={{
          scale: [1, 1.12, 1],
          opacity: [.3, .8, .3],
        }}
        transition={{
          repeat: Infinity,
          duration: 2,
        }}
        style={{
          position: "absolute",
          inset: 50,
          borderRadius: "50%",
          background:
            "radial-gradient(circle,#7c3aed 0%,transparent 70%)",
          filter: "blur(25px)",
        }}
      />

      <motion.div
        animate={{
          y: [-140, 140, -140],
        }}
        transition={{
          repeat: Infinity,
          duration: 2,
          ease: "easeInOut",
        }}
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          width: "100%",
          height: 5,
          background: "#8b5cf6",
          boxShadow: "0 0 25px #8b5cf6",
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 20,
          color: "#ddd",
          fontWeight: 600,
        }}
      >
        Scanning...
      </div>
    </div>
  );
}