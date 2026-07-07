"use client";

import { motion } from "framer-motion";
import { staggerContainer, staggerItem } from "@/lib/motion/stagger";

const metrics = [
  { label: "AI Interview Domains", value: "Multiple" },
  { label: "Real-time Feedback", value: "< 2s" },
  { label: "Architecture", value: "Full-Stack" },
  { label: "Simulated Environments", value: "Realistic" },
];

export function KeyMetrics() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-24"
    >
      {metrics.map((metric) => (
        <motion.div
          key={metric.label}
          variants={staggerItem}
          className="p-6 rounded-2xl bg-surface-100/50 border border-border/50 text-center flex flex-col justify-center transition-colors hover:bg-surface-200/50"
        >
          <div className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-2">
            {metric.value}
          </div>
          <div className="text-sm font-medium text-foreground-muted uppercase tracking-wider">
            {metric.label}
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
