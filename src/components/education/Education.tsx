"use client";

import { Section } from "@/components/common/Section";
import { SectionHeader } from "@/components/common/SectionHeader";
import { SectionDivider } from "@/components/common/SectionDivider";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem } from "@/lib/motion/stagger";
import { FiBookOpen } from "react-icons/fi";

const educationData = [
  {
    institution: "PES University, Bengaluru",
    degree: "Bachelor of Technology (B.Tech)",
    program: "Computer Science Engineering",
    duration: "2023 – 2027",
    highlight: <>Current CGPA: <strong className="font-bold">8.28 / 10</strong></>,
    prominent: true,
  },
  {
    institution: "KLE's Independent PU Science College, Chikodi",
    program: "PCMC",
    duration: "2021 – 2023",
    highlight: "96.5% in Class XII",
    prominent: false,
  },
  {
    institution: "Sadalga English Medium CBSE School, Sadalga",
    program: "CBSE",
    duration: "Completed 2021",
    highlight: "96.6% in Class X",
    prominent: false,
  }
];

export function Education() {
  return (
    <>
      <Section id="education" containerSize="standard" spacing="md" background="surface-100">
        <SectionHeader 
          eyebrow="Education"
          title="Academic Background"
          description="A concise overview of my academic journey and foundation in computer science and mathematics."
        />
        
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {educationData.map((edu, index) => (
            <motion.div 
              key={index}
              variants={staggerItem}
              className={`p-6 rounded-2xl flex flex-col h-full transition-colors ${
                edu.prominent 
                  ? 'bg-primary/5 border border-primary/20 hover:bg-primary/10 hover:border-primary/30' 
                  : 'bg-surface-100 border border-border hover:bg-surface-200'
              }`}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`p-2.5 rounded-lg ${edu.prominent ? 'bg-primary/20 text-primary' : 'bg-surface-200 text-foreground-muted'}`}>
                  <FiBookOpen size={20} />
                </div>
                <div className="text-sm font-semibold text-foreground-muted tracking-wider">
                  {edu.duration}
                </div>
              </div>
              
              <h4 className="text-xl font-heading font-semibold text-foreground mb-3">
                {edu.institution}
              </h4>
              
              <div className="text-foreground-muted mb-8 flex-1">
                {edu.degree && <div className="font-medium text-foreground mb-1.5">{edu.degree}</div>}
                {edu.program && <div className="text-sm">{edu.program}</div>}
              </div>
              
              <div className={`inline-flex items-center self-start px-3.5 py-1.5 rounded-md text-sm font-medium ${
                edu.prominent ? 'bg-primary/10 text-primary' : 'bg-surface-200 text-foreground'
              }`}>
                {edu.highlight}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Section>
      <SectionDivider />
    </>
  );
}
