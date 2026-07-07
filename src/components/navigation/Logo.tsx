import Link from "next/link";

export function Logo() {
  return (
    <Link 
      href="#home"
      aria-label="Omkar Patil - Home"
      className="group relative flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
    >
      <div className="font-heading font-semibold text-xl tracking-tight text-foreground transition-colors group-hover:text-foreground">
        Omkar
      </div>
      <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1 shadow-[0_0_8px_var(--color-primary)] transition-transform duration-300 group-hover:scale-150"></div>
    </Link>
  );
}
