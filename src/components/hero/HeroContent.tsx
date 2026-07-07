"use client";

import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { staggerContainer } from "@/lib/motion/stagger";
import { fadeUp as fadeUpItem } from "@/lib/motion/fade";

export function HeroContent() {
  return (
    <motion.div
      className="flex flex-col items-start w-full max-w-[640px]"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
      {/* Eyebrow */}
      <motion.div 
        variants={fadeUpItem} 
        className="mb-8 inline-flex items-center rounded-full border border-border/60 bg-surface-100/30 px-3.5 py-1.5 text-sm font-medium text-foreground-muted shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-md"
      >
        <span className="flex h-1.5 w-1.5 rounded-full bg-primary mr-2.5 shadow-[0_0_8px_var(--color-primary)]"></span>
        Computer Science Engineer
      </motion.div>

      {/* Headline */}
      <motion.h1 
        variants={fadeUpItem} 
        className="text-display mb-6 md:mb-8 text-left max-w-[15ch]"
      >
        Hi, I&apos;m Omkar Patil.<br />
        <span className="text-gradient inline-block mt-2 leading-tight">Building production-ready software that solves real-world problems.</span>
      </motion.h1>

      {/* Paragraph */}
      <motion.p 
        variants={fadeUpItem} 
        className="text-subtitle mb-12 max-w-[540px] text-left"
      >
        Specializing in building scalable, intelligent systems. I bridge the gap between complex backend architectures and intuitive frontend interfaces.
      </motion.p>

      {/* CTAs */}
      <motion.div 
        variants={fadeUpItem} 
        className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-14"
      >
        <a href="#projects" className="group relative h-12 w-full sm:w-auto px-8 rounded-lg bg-foreground text-background font-medium overflow-hidden transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-elevated focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 flex items-center justify-center">
          <span className="relative z-10 flex items-center justify-center gap-2">
            View Projects
          </span>
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out rounded-lg"></div>
        </a>
        
        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" download aria-label="Download Resume" className="flex items-center justify-center h-12 w-full sm:w-auto px-8 rounded-lg bg-surface-100 border border-border/60 text-foreground font-medium transition-all duration-300 hover:bg-surface-200 hover:scale-[1.02] active:scale-[0.98] shadow-sm shadow-black/20 focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2">
          Download Resume
        </a>
      </motion.div>

      {/* Social Links */}
      <motion.div 
        variants={fadeUpItem} 
        className="flex items-center gap-6"
      >
        <a href="https://github.com/Omkar-Patil-08-05" target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile" className="p-2 -m-2 text-foreground-muted hover:text-foreground transition-all duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-primary rounded-md">
          <FiGithub size={22} strokeWidth={2} />
        </a>
        <a href="https://www.linkedin.com/in/omkar-patil-ba6824332/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile" className="p-2 -m-2 text-foreground-muted hover:text-foreground transition-all duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-primary rounded-md">
          <FiLinkedin size={22} strokeWidth={2} />
        </a>
        <a href="mailto:08omkarpatil05@gmail.com" aria-label="Email Me" className="p-2 -m-2 text-foreground-muted hover:text-foreground transition-all duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-primary rounded-md">
          <FiMail size={22} strokeWidth={2} />
        </a>
      </motion.div>
    </motion.div>
  );
}
