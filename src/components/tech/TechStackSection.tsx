"use client";

import { Section } from "@/components/common/Section";
import { SectionHeader } from "@/components/common/SectionHeader";
import { SectionDivider } from "@/components/common/SectionDivider";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion/fade";

const stackGroups = [
  {
    category: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"]
  },
  {
    category: "Backend",
    items: ["Node.js", "Python", "Next.js API", "tRPC", "REST APIs"]
  },
  {
    category: "AI / Machine Learning",
    items: ["OpenAI API", "PyTorch", "PettingZoo", "Gymnasium", "LangChain"]
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "Prisma", "Redis"]
  },
  {
    category: "Developer Tools",
    items: ["Git", "Docker", "Vercel", "ESLint", "Turbopack"]
  }
];

export function TechStackSection() {
  return (
    <>
      <Section id="tech" containerSize="standard" spacing="md" background="default">
        <SectionHeader title="Tech Stack" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stackGroups.map((group, i) => (
            <motion.div 
              key={group.category}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col"
            >
              <h4 className="text-sm font-semibold text-foreground-muted uppercase tracking-wider mb-4">
                {group.category}
              </h4>
              <div className="flex flex-wrap gap-2">
                {group.items.map(item => (
                  <span key={item} className="px-3 py-1.5 rounded-md bg-surface-100 border border-border text-sm font-medium text-foreground transition-colors hover:border-primary/50">
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Section>
      <SectionDivider />
    </>
  );
}
