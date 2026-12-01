import Link from "next/link";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "accent" | "secondary";
  size?: "md" | "sm";
  external?: boolean;
  className?: string;
};

const variants = {
  accent: "bg-accent text-ink hover:bg-accent/85",
  secondary: "border border-current/30 hover:border-current",
};

const sizes = {
  md: "h-13 px-6",
  sm: "h-11 px-5",
};

/** Link styled as a button. Use `external` for other sites and files (opens a new tab). */
export default function Button({
  href,
  children,
  variant = "accent",
  size = "md",
  external = false,
  className = "",
}: ButtonProps) {
  return (
    <Link
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className={`inline-flex items-center gap-2 font-mono text-[13px] font-semibold rounded transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
      <span aria-hidden="true">{external ? "↗" : "→"}</span>
    </Link>
  );
}
