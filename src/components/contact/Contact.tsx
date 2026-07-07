import { Section } from "@/components/common/Section";
import { SectionHeader } from "@/components/common/SectionHeader";
import { FiMail, FiGithub, FiLinkedin, FiFileText } from "react-icons/fi";

export function Contact() {
  return (
    <Section id="contact" containerSize="narrow" spacing="lg" background="surface-100">
      <SectionHeader 
        title="Get in Touch"
        description="I'm currently open to new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!"
        align="center"
      />
      
      <div className="flex flex-wrap justify-center gap-4 mt-8">
        <a href="mailto:08omkarpatil05@gmail.com" className="flex items-center gap-2 h-12 px-6 rounded-lg bg-foreground text-background font-medium hover:scale-[1.02] active:scale-[0.98] transition-all focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2">
          <FiMail size={18} />
          Email
        </a>
        <a href="https://github.com/Omkar-Patil-08-05" target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile" className="flex items-center gap-2 h-12 px-6 rounded-lg bg-surface-200 border border-border hover:bg-surface-300 text-foreground transition-all text-sm font-medium focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2">
          <FiGithub size={18} />
          GitHub
        </a>
        <a href="https://www.linkedin.com/in/omkar-patil-ba6824332/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile" className="flex items-center gap-2 h-12 px-6 rounded-lg bg-surface-200 border border-border hover:bg-surface-300 text-foreground transition-all text-sm font-medium focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2">
          <FiLinkedin size={18} />
          LinkedIn
        </a>
        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" aria-label="View Resume" className="flex items-center gap-2 h-12 px-6 rounded-lg bg-surface-200 border border-border hover:bg-surface-300 text-foreground transition-all text-sm font-medium focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2">
          <FiFileText size={18} />
          Resume
        </a>
      </div>
    </Section>
  );
}
