"use client";

import { motion } from "framer-motion";
import { fadeUp as fadeUpItem } from "@/lib/motion/fade";
import { staggerContainer } from "@/lib/motion/stagger";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  animate?: boolean;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  animate = true,
}: SectionHeaderProps) {
  const alignClass = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";
  
  const content = (
    <div className={`flex flex-col mb-12 md:mb-16 max-w-3xl ${alignClass}`}>
      {eyebrow && (
        <motion.span 
          variants={animate ? fadeUpItem : undefined}
          className="text-primary font-medium tracking-wide uppercase text-sm mb-3"
        >
          {eyebrow}
        </motion.span>
      )}
      
      <motion.h2 
        variants={animate ? fadeUpItem : undefined}
        className="text-section-title mb-4"
      >
        {title}
      </motion.h2>
      
      {description && (
        <motion.p 
          variants={animate ? fadeUpItem : undefined}
          className="text-subtitle"
        >
          {description}
        </motion.p>
      )}
    </div>
  );

  if (animate) {
    return (
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {content}
      </motion.div>
    );
  }

  return content;
}
