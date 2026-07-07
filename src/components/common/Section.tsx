import { ReactNode } from "react";
import { containerVariants, ContainerSize } from "@/lib/layout/container";
import { sectionSpacing, SectionSpacing } from "@/lib/layout/spacing";

interface SectionProps {
  id: string;
  children: ReactNode;
  containerSize?: ContainerSize;
  spacing?: SectionSpacing;
  className?: string;
  background?: "default" | "surface-100" | "surface-200" | "surface-300";
}

export function Section({
  id,
  children,
  containerSize = "standard",
  spacing = "md",
  className = "",
  background = "default",
}: SectionProps) {
  const bgClasses = {
    "default": "bg-transparent",
    "surface-100": "bg-surface-100",
    "surface-200": "bg-surface-200",
    "surface-300": "bg-surface-300",
  };

  return (
    <section
      id={id}
      className={`relative w-full scroll-mt-24 ${bgClasses[background]} ${sectionSpacing[spacing]} ${className}`}
    >
      <div className={containerVariants[containerSize]}>
        {children}
      </div>
    </section>
  );
}
