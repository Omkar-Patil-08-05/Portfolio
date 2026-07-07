import { Section } from "@/components/common/Section";
import { SectionHeader } from "@/components/common/SectionHeader";
import { SectionDivider } from "@/components/common/SectionDivider";

export function About() {
  return (
    <>
      <Section id="about" containerSize="narrow" spacing="md" background="default">
        <SectionHeader 
          title="About"
        />
        <div className="prose prose-invert max-w-none text-foreground-muted">
          <p className="mb-6 leading-relaxed">
            I am a Computer Science Engineer passionate about building scalable, intelligent systems. My core interests lie at the intersection of Artificial Intelligence, Machine Learning, Data Analytics, Intelligent Systems, and Full-Stack Software Engineering.
          </p>
          <p className="mb-8 leading-relaxed">
            My engineering approach is driven by the practical implementation of complex ideas—whether that involves developing autonomous algorithms in simulated environments or architecting robust, production-ready software systems across multiple domains.
          </p>
          
          <h4 className="text-foreground font-semibold mb-4 font-heading text-lg">Current Work</h4>
          <ul className="space-y-4 mb-6 list-none p-0">
            <li className="flex items-start">
              <span className="text-primary mr-3 mt-1">•</span>
              <div>
                <strong className="text-foreground block font-medium">InterviewIQ AI (Completed)</strong>
                An AI-powered interview platform simulating technical and behavioral rounds with real-time feedback.
              </div>
            </li>
            <li className="flex items-start">
              <span className="text-primary mr-3 mt-1">•</span>
              <div>
                <strong className="text-foreground block font-medium">MARL-Based Drone Swarm Coordination (Research / In Progress)</strong>
                A multi-agent reinforcement learning system for autonomous drone swarm coordination in search-and-rescue scenarios.
              </div>
            </li>
            <li className="flex items-start">
              <span className="text-primary mr-3 mt-1">•</span>
              <div>
                <strong className="text-foreground block font-medium">PharmaGuard (In Progress)</strong>
                A pharmaceutical supply chain platform focused on traceability, intelligent monitoring, and counterfeit prevention.
              </div>
            </li>
          </ul>
        </div>
      </Section>
      <SectionDivider />
    </>
  );
}
