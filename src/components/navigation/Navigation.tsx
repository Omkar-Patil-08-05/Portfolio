"use client";

import { useState, useEffect } from "react";
import { Logo } from "./Logo";
import { DesktopNav } from "./DesktopNav";
import { MobileNav } from "./MobileNav";
import { ScrollProgress } from "./ScrollProgress";
import { useActiveSection } from "@/hooks/useActiveSection";

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  
  // Track sections by their standard IDs
  const activeSection = useActiveSection(["home", "about", "skills", "projects", "experience", "contact"]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Check on initial load

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <ScrollProgress />
      
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ease-out ${
          isScrolled 
            ? "py-4 bg-background/80 backdrop-blur-lg border-b border-white/[0.08] shadow-sm" 
            : "py-6 bg-transparent border-transparent"
        }`}
      >
        <div className="container-max flex items-center justify-between">
          <Logo />
          
          <DesktopNav activeSection={activeSection} />
          
          <div className="flex items-center gap-4">
            <button className="hidden md:flex h-10 px-6 rounded-lg bg-foreground text-background font-medium hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-primary items-center justify-center">
              Resume
            </button>
            <MobileNav activeSection={activeSection} />
          </div>
        </div>
      </header>
    </>
  );
}
