"use client";

import { motion } from "framer-motion";
import { staggerContainer, staggerItem } from "@/lib/motion/stagger";
import { FiGithub } from "react-icons/fi";

const projects = [
  {
    title: "MARL-Based Drone Swarm Coordination",
    status: "Research / In Progress",
    description: "Developing a Multi-Agent Reinforcement Learning system to solve decentralized coordination challenges for autonomous drone swarms navigating dynamic search-and-rescue environments.",
    tech: ["Python", "PyTorch", "PettingZoo", "Gymnasium", "MARL", "Simulation"],
    github: "https://github.com/Omkar-Patil-08-05/Capstone_project"
  },
  {
    title: "PharmaGuard",
    status: "In Progress",
    description: "Architecting a secure supply chain tracking platform to solve traceability issues and prevent counterfeit pharmaceuticals using intelligent monitoring and data verification.",
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Python", "AI"],
    github: "https://github.com/Omkar-Patil-08-05/pharmaguard"
  }
];

export function Projects() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="grid grid-cols-1 md:grid-cols-2 gap-6"
    >
      {projects.map((project, i) => (
        <motion.div
          key={i}
          variants={staggerItem}
          className="p-6 rounded-2xl bg-surface-100 border border-border flex flex-col h-full hover:bg-surface-200/50 transition-colors"
        >
          <div className="mb-4 inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[10px] font-semibold text-primary uppercase tracking-wider self-start">
            {project.status}
          </div>
          
          <h4 className="text-xl font-heading font-semibold text-foreground mb-3">
            {project.title}
          </h4>
          
          <p className="text-foreground-muted text-sm leading-relaxed mb-6 flex-1">
            {project.description}
          </p>
          
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tech.map(tech => (
              <span key={tech} className="px-3 py-1.5 bg-surface-200 rounded-md text-sm font-medium text-foreground-muted">
                {tech}
              </span>
            ))}
          </div>
          
          <div className="flex gap-4 mt-auto">
            {project.github && project.github !== "#" ? (
              <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} on GitHub`} className="text-foreground-muted hover:text-foreground transition-colors flex items-center gap-1.5 text-sm font-medium focus-visible:outline-2 focus-visible:outline-primary rounded-md">
                <FiGithub size={16} /> GitHub
              </a>
            ) : null}
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
