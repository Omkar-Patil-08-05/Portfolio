import { HeroContent } from "./HeroContent";
import { HeroVisual } from "./HeroVisual";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen w-full flex items-center overflow-hidden bg-background selection:bg-primary selection:text-white">
      <div className="container-max relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-32 pb-24 lg:py-0 min-h-[100svh]">
        <div className="lg:col-span-7 flex flex-col justify-center">
          <HeroContent />
        </div>
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
