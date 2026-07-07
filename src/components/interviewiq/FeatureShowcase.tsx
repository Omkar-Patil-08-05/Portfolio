"use client";

import { motion } from "framer-motion";
import { staggerContainer, staggerItem } from "@/lib/motion/stagger";
import { FiCpu, FiMessageSquare, FiFileText, FiCode, FiTrendingUp, FiLock } from "react-icons/fi";

const features = [
  {
    icon: <FiCpu />,
    title: "AI Interview Simulation",
    description: "Realistic conversation flows powered by advanced LLMs acting as domain-specific hiring managers."
  },
  {
    icon: <FiMessageSquare />,
    title: "Intelligent Feedback",
    description: "Instant analysis of responses, evaluating clarity, technical accuracy, and communication style."
  },
  {
    icon: <FiFileText />,
    title: "Resume-Based Context",
    description: "Automatically generates personalized questions tailored to the candidate's uploaded resume."
  },
  {
    icon: <FiCode />,
    title: "Coding Practice",
    description: "Integrated technical environments for algorithmic problem solving and system design discussions."
  },
  {
    icon: <FiTrendingUp />,
    title: "Progress Tracking",
    description: "Comprehensive analytics dashboards to visualize improvement over time and identify weak points."
  },
  {
    icon: <FiLock />,
    title: "Secure Architecture",
    description: "Robust authentication and secure data handling ensuring user privacy and session integrity."
  }
];

export function FeatureShowcase() {
  return (
    <div className="mb-24">
      <motion.div 
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {features.map((feature, i) => (
          <motion.div
            key={i}
            variants={staggerItem}
            className="group p-6 rounded-2xl bg-surface-100 border border-white/5 hover:border-primary/30 transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-lg bg-surface-200 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform duration-300">
              <span className="text-xl">{feature.icon}</span>
            </div>
            <h4 className="text-lg font-heading font-semibold text-foreground mb-3">
              {feature.title}
            </h4>
            <p className="text-foreground-muted text-sm leading-relaxed">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
