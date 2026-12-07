type EyebrowProps = {
  children: React.ReactNode;
  className?: string;
};

/** Small mono label above a heading, e.g. "// about". */
export default function Eyebrow({ children, className = "" }: EyebrowProps) {
  return (
    <p className={`font-mono text-label uppercase opacity-70 ${className}`}>
      {children}
    </p>
  );
}
