export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "InterviewIQ", href: "#interviewiq" },
  { label: "Projects", href: "#projects" },
  { label: "Stack", href: "#tech" },
  { label: "Contact", href: "#contact" },
];

export function smoothScrollTo(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
  if (href.startsWith("#")) {
    e.preventDefault();
    const targetId = href.substring(1);
    const element = document.getElementById(targetId);
    if (element) {
      // Offset for sticky navigation
      const y = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: "smooth" });
      
      // Update URL hash without jumping
      history.pushState(null, "", href);
    }
  }
}
