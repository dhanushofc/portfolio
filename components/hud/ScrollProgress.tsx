"use client";

import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-ctp-surface0/30 backdrop-blur-sm pointer-events-none">
      <motion.div
        className="h-full bg-gradient-to-r from-ctp-blue via-ctp-mauve to-ctp-pink origin-left"
        style={{ scaleX }}
      />
    </div>
  );
}
