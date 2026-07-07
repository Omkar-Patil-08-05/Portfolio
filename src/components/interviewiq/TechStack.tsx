"use client";

import { motion } from "framer-motion";
import { staggerContainer, staggerItem } from "@/lib/motion/stagger";

const stack = [
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Prisma",
  "PostgreSQL",
  "OpenAI API",
  "Clerk Auth",
  "Framer Motion",
  "Vercel"
];

export function TechStack() {
  return (
    <div className="mb-24 flex flex-col items-center">
      <motion.h4 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-2xl font-heading font-semibold mb-8 text-center"
      >
        Core Technologies
      </motion.h4>
      
      <motion.div 
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="flex flex-wrap justify-center gap-3 max-w-3xl"
      >
        {stack.map((tech) => (
          <motion.div
            key={tech}
            variants={staggerItem}
            className="px-3 py-1.5 rounded-md bg-surface-200 border border-white/5 text-sm font-medium text-foreground-muted hover:text-foreground hover:bg-surface-300 transition-colors"
          >
            {tech}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
