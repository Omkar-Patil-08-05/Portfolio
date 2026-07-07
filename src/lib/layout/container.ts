export const containerVariants = {
  standard: "mx-auto w-full max-w-[1200px] px-6 sm:px-8",
  narrow: "mx-auto w-full max-w-[800px] px-6 sm:px-8",
  wide: "mx-auto w-full max-w-[1440px] px-6 sm:px-8",
  full: "w-full px-6 sm:px-8",
};

export type ContainerSize = keyof typeof containerVariants;
