import { Section } from "@/components/common/Section";
import { SectionHeader } from "@/components/common/SectionHeader";
import { SectionDivider } from "@/components/common/SectionDivider";
import { Projects as ProjectsList } from "./Projects";

export function ProjectsSection() {
  return (
    <>
      <Section id="projects" containerSize="standard" spacing="md" background="surface-100">
        <SectionHeader 
          title="Other Projects"
        />
        <ProjectsList />
      </Section>
      <SectionDivider />
    </>
  );
}
