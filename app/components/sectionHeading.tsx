import Eyebrow from "@/app/components/eyebrow";

type SectionHeadingProps = {
  eyebrow: string;
  children: React.ReactNode;
  className?: string;
};

/** Eyebrow + h2 pair used at the top of every section. */
export default function SectionHeading({
  eyebrow,
  children,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={className}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-3">{children}</h2>
    </div>
  );
}
