export const sectionSpacing = {
  sm: "py-8 md:py-12",
  md: "py-12 md:py-16", // standard compact
  lg: "py-16 md:py-24", // reduced from 24/32
  none: "py-0",
};

export type SectionSpacing = keyof typeof sectionSpacing;

export const gridSpacing = {
  sm: "gap-4 md:gap-6",
  md: "gap-6 md:gap-8",
  lg: "gap-8 md:gap-12",
};
