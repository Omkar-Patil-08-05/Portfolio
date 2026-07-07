"use client";

import { motion } from "framer-motion";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import { staggerContainer, staggerItem } from "@/lib/motion/stagger";
import { fadeUp } from "@/lib/motion/fade";

export function ProductHero() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center mb-24">
      {/* Content */}
      <motion.div 
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="flex flex-col items-start"
      >
        <motion.div variants={staggerItem} className="mb-6 inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary uppercase tracking-wider">
          <span className="flex h-1.5 w-1.5 rounded-full bg-primary mr-2"></span>
          Completed
        </motion.div>
        
        <motion.h3 variants={staggerItem} className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
          InterviewIQ AI
        </motion.h3>
        
        <motion.p variants={staggerItem} className="text-subtitle mb-8 max-w-[500px]">
          An intelligent platform redefining interview preparation. By leveraging generative AI, InterviewIQ simulates realistic technical and behavioral interviews, providing real-time feedback and actionable insights to candidates.
        </motion.p>
        
        <motion.div variants={staggerItem} className="flex flex-wrap gap-4">
          <a href="https://interview-iq-ai-blush.vercel.app/" target="_blank" rel="noopener noreferrer" aria-label="View InterviewIQ AI Live Demo" className="flex items-center gap-2 h-12 px-8 rounded-lg bg-foreground text-background font-medium hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-primary">
            Live Demo
            <FiExternalLink size={18} />
          </a>
          <a href="https://github.com/Omkar-Patil-08-05/InterviewIQ-AI" target="_blank" rel="noopener noreferrer" aria-label="View InterviewIQ AI GitHub Repository" className="flex items-center gap-2 h-12 px-8 rounded-lg bg-surface-200 border border-border hover:bg-surface-300 text-foreground font-medium hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-primary">
            <FiGithub size={18} />
            GitHub Repository
          </a>
        </motion.div>
      </motion.div>

      {/* Abstract Dashboard Visual */}
      <motion.div 
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="relative w-full aspect-[4/3] rounded-2xl bg-surface-100 border border-white/5 overflow-hidden shadow-elevated flex items-center justify-center p-6 md:p-8"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent"></div>
        
        {/* Mock UI Frame */}
        <div className="relative w-full h-full bg-background/50 backdrop-blur-md rounded-xl border border-white/5 shadow-inner overflow-hidden flex flex-col">
          {/* Header */}
          <div className="h-12 border-b border-white/5 flex items-center px-4 gap-4">
            <div className="w-8 h-8 rounded-full bg-surface-200"></div>
            <div className="w-24 h-4 rounded-full bg-surface-200"></div>
            <div className="ml-auto w-16 h-6 rounded-md bg-primary/20"></div>
          </div>
          
          {/* Body */}
          <div className="flex-1 p-4 grid grid-cols-3 gap-4">
            {/* Sidebar */}
            <div className="col-span-1 space-y-3">
              <div className="w-full h-8 rounded-md bg-surface-200/50"></div>
              <div className="w-3/4 h-6 rounded-md bg-surface-200/30"></div>
              <div className="w-5/6 h-6 rounded-md bg-surface-200/30"></div>
              <div className="w-full h-24 rounded-lg bg-surface-200/30 mt-4 border border-white/5"></div>
            </div>
            
            {/* Main Content area */}
            <div className="col-span-2 space-y-4">
              {/* Fake Video/Avatar */}
              <div className="w-full aspect-video rounded-xl bg-surface-200/50 border border-white/5 relative overflow-hidden flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
                  <div className="w-8 h-8 rounded-full bg-primary/40"></div>
                </div>
                {/* Audio wave abstract */}
                <div className="absolute bottom-4 left-4 right-4 h-8 flex items-center justify-center gap-1 opacity-50">
                  <div className="w-1 h-3 bg-primary rounded-full"></div>
                  <div className="w-1 h-6 bg-primary rounded-full"></div>
                  <div className="w-1 h-4 bg-primary rounded-full"></div>
                  <div className="w-1 h-7 bg-primary rounded-full"></div>
                  <div className="w-1 h-2 bg-primary rounded-full"></div>
                </div>
              </div>
              
              {/* Fake text / feedback */}
              <div className="w-full h-20 rounded-lg bg-surface-200/30 p-3 space-y-2">
                <div className="w-1/3 h-3 rounded-full bg-primary/40"></div>
                <div className="w-full h-2 rounded-full bg-surface-300"></div>
                <div className="w-4/5 h-2 rounded-full bg-surface-300"></div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
