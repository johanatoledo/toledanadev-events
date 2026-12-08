
"use client";

import { motion, useReducedMotion } from "motion/react";

export default function AnimatedSection({
  children,
  className = "",
  delay = 0,
  id,
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      id={id}
      initial={false}
      whileInView={{
        opacity: 1,
        y: shouldReduceMotion ? 0 : [24, 0],
      }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.8,
        delay: shouldReduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.section>
  );
}
