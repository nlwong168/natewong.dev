import Link from "next/link";
import Section from "@/app/components/section";
import Eyebrow from "@/app/components/eyebrow";

type PageHeadingProps = {
  eyebrow: string;
  header: string;
  intro?: string;
  back?: { href: string; label: string };
  className?: string;
  children?: React.ReactNode;
};

export default function PageHeader({
  eyebrow,
  header,
  intro,
  back,
  className = "",
  children,
}: PageHeadingProps) {
  return (
    <Section tone="carbon" className={className}>
      {back && (
        <Link
          href={back.href}
          className="mb-7 inline-block font-mono text-[13px] opacity-75 hover:opacity-100"
        >
          ← {back.label}
        </Link>
      )}
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="mt-3">{header}</h1>
      {intro && <p className="mt-6 max-w-140 text-lead opacity-75">{intro}</p>}
      {children}
    </Section>
  );
}
