import Section from "@/app/components/section";
import Eyebrow from "@/app/components/eyebrow";

type SectionHeadingProps = {
  eyebrow: string;
  header: string;
  intro?: string;
  className?: string;
  children?: React.ReactNode;
};

export default function PageHeader({
  eyebrow,
  header,
  intro,
  className = "",
  children,
}: SectionHeadingProps) {
  return (
    <Section tone="carbon" className={className}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="mt-3">{header}</h1>
      {intro && <p className="mt-6 max-w-140 text-lead opacity-75">{intro}</p>}
      {children}
    </Section>
  );
}
