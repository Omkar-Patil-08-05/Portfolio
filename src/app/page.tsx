import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/about/About";
import { Education } from "@/components/education/Education";
import { InterviewIQ } from "@/components/interviewiq/InterviewIQ";
import { ProjectsSection } from "@/components/projects/ProjectsSection";
import { TechStackSection } from "@/components/tech/TechStackSection";
import { Contact } from "@/components/contact/Contact";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center">
      <Hero />
      <About />
      <Education />
      <InterviewIQ />
      <ProjectsSection />
      <TechStackSection />
      <Contact />
    </main>
  );
}
