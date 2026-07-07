"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";
import { NAV_LINKS, smoothScrollTo } from "./NavLinks";
import { easePremium } from "@/lib/motion/fade";

interface MobileNavProps {
  activeSection: string;
}

export function MobileNav({ activeSection }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Prevent background scrolling when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    smoothScrollTo(e, href);
    setIsOpen(false);
  };

  return (
    <div className="md:hidden flex items-center">
      <button
        onClick={() => setIsOpen(true)}
        aria-label="Open Menu"
        aria-expanded={isOpen}
        className="p-2 -mr-2 text-foreground focus-visible:outline-2 focus-visible:outline-primary rounded-md active:scale-95 transition-transform"
      >
        <FiMenu size={24} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-40 bg-background/80 backdrop-blur-md"
              aria-hidden="true"
              onClick={() => setIsOpen(false)}
            />

            {/* Menu overlay */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.5, ease: easePremium }}
              className="fixed inset-y-0 right-0 z-50 w-[85vw] max-w-[400px] bg-surface-100 border-l border-border/50 shadow-elevated flex flex-col p-6"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
            >
              <div className="flex justify-end mb-8">
                <button
                  onClick={() => setIsOpen(false)}
                  aria-label="Close Menu"
                  className="p-2 -mr-2 text-foreground focus-visible:outline-2 focus-visible:outline-primary rounded-md active:scale-95 transition-transform"
                >
                  <FiX size={24} />
                </button>
              </div>

              <nav className="flex flex-col gap-2">
                {NAV_LINKS.map((link, i) => {
                  const isActive = activeSection === link.href.substring(1) || (activeSection === "" && link.href === "#home");
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.05, duration: 0.4, ease: easePremium }}
                    >
                      <Link
                        href={link.href}
                        onClick={(e) => handleLinkClick(e, link.href)}
                        aria-current={isActive ? "page" : undefined}
                        className={`block px-4 py-4 rounded-lg text-lg font-medium transition-colors focus-visible:outline-2 focus-visible:outline-primary ${
                          isActive
                            ? "bg-primary/10 text-primary"
                            : "text-foreground-muted hover:bg-surface-200 hover:text-foreground"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>
              
              <div className="mt-auto mb-8">
                <motion.a 
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  aria-label="Download Resume"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.4, ease: easePremium }}
                  className="w-full h-14 flex items-center justify-center rounded-lg bg-foreground text-background font-medium hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-primary"
                >
                  Resume
                </motion.a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
