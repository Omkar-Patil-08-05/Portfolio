"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion/fade";

export function HeroVisual() {
  return (
    <motion.div 
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="relative w-full max-w-[340px] aspect-[3/4] flex items-center justify-center"
    >
      <div className="w-full h-full bg-surface-100/40 backdrop-blur-xl border border-white/5 rounded-2xl shadow-sm p-6 flex flex-col">
        {/* Simplified Static Visual */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-3 h-3 rounded-full bg-primary/80"></div>
          <div className="w-16 h-2 rounded-full bg-surface-300"></div>
        </div>
        <div className="space-y-4 w-full flex-1">
          <div className="w-full h-24 rounded-xl bg-surface-200/40 border border-white/5"></div>
          <div className="w-3/4 h-6 rounded-lg bg-surface-200/40 border border-white/5"></div>
          <div className="w-1/2 h-6 rounded-lg bg-surface-200/40 border border-white/5"></div>
        </div>
      </div>
    </motion.div>
  );
}
