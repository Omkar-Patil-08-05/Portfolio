"use client";

import Link from "next/link";
import { NAV_LINKS, smoothScrollTo } from "./NavLinks";
import { motion } from "framer-motion";

interface DesktopNavProps {
  activeSection: string;
}

export function DesktopNav({ activeSection }: DesktopNavProps) {
  return (
    <nav className="hidden md:flex items-center gap-1 lg:gap-2">
      {NAV_LINKS.map((link) => {
        const isActive = activeSection === link.href.substring(1) || (activeSection === "" && link.href === "#home");
        
        return (
          <Link
            key={link.href}
            href={link.href}
            onClick={(e) => smoothScrollTo(e, link.href)}
            aria-current={isActive ? "page" : undefined}
            className={`relative px-4 py-2 rounded-md text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-primary ${
              isActive ? "text-foreground" : "text-foreground-muted hover:text-foreground hover:bg-surface-100/50"
            }`}
          >
            {link.label}
            {isActive && (
              <motion.div
                layoutId="activeNavIndicator"
                className="absolute inset-x-0 -bottom-[1px] h-0.5 bg-primary rounded-t-full"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </Link>
        );
      })}
      
      <a 
        href="/resume.pdf" 
        target="_blank" 
        rel="noopener noreferrer" 
        download
        aria-label="Download Resume"
        className="ml-2 h-9 px-4 inline-flex items-center justify-center rounded-lg bg-foreground text-background text-sm font-medium hover:scale-[1.02] active:scale-[0.98] transition-all focus-visible:outline-2 focus-visible:outline-primary"
      >
        Resume
      </a>
    </nav>
  );
}
