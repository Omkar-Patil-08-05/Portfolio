import { Section } from "@/components/common/Section";
import { SectionHeader } from "@/components/common/SectionHeader";
import { SectionDivider } from "@/components/common/SectionDivider";
import { ProductHero } from "./ProductHero";
import { KeyMetrics } from "./KeyMetrics";
import { FeatureShowcase } from "./FeatureShowcase";
import { TechStack } from "./TechStack";
import { ImageGallery } from "./ImageGallery";

export function InterviewIQ() {
  return (
    <>
      <Section id="interviewiq" containerSize="standard" spacing="md" background="default">
        
        <SectionHeader 
          eyebrow="Flagship Product"
          title="InterviewIQ AI"
          description="A production-ready platform that simulates technical and behavioral interviews using generative AI, providing candidates with real-time feedback and actionable insights."
        />

        <ProductHero />
        
        <KeyMetrics />
        
        <ImageGallery />
        
        <FeatureShowcase />
        
        <TechStack />

      </Section>
      
      <SectionDivider />
    </>
  );
}
