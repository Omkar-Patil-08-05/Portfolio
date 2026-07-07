"use client";

import { Section } from "@/components/common/Section";
import { SectionHeader } from "@/components/common/SectionHeader";
import { SectionDivider } from "@/components/common/SectionDivider";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion/fade";

const stackGroups = [
  {
    category: "Frontend",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"]
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "Python", "REST APIs", "Prisma"]
  },
  {
    category: "AI / Machine Learning",
    items: ["OpenAI API", "LangChain", "PyTorch", "PettingZoo", "Gymnasium", "NumPy", "Pandas", "Scikit-learn"]
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "MongoDB", "MySQL", "Redis"]
  },
  {
    category: "Developer Tools",
    items: ["Git", "GitHub", "Docker", "Vercel", "VS Code"]
  }
];

const csFoundations = [
  "Data Structures & Algorithms",
  "Object-Oriented Programming",
  "Operating Systems",
  "Database Management Systems",
  "Software Engineering",
  "Computer Networks",
  "Machine Learning",
  "Data Analytics",
  "Big Data",
  "Robotics & Autonomous Systems",
  "Digital Twins"
];

export function TechStackSection() {
  return (
    <>
      <Section id="tech" containerSize="standard" spacing="md" background="default">
        <SectionHeader 
          title="Skills & Technologies" 
          description="Technologies I actively work with and core computer science areas I have studied." 
        />
        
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
        
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-12 flex flex-col"
        >
          <h4 className="text-sm font-semibold text-foreground-muted uppercase tracking-wider mb-5">
            Computer Science Foundations
          </h4>
          <div className="flex flex-wrap gap-2.5">
            {csFoundations.map(item => (
              <span key={item} className="px-2.5 py-1.5 rounded-md border border-border/60 bg-transparent text-xs font-medium text-foreground-muted transition-colors hover:text-foreground hover:border-border">
                {item}
              </span>
            ))}
          </div>
        </motion.div>
      </Section>
      <SectionDivider />
    </>
  );
}
