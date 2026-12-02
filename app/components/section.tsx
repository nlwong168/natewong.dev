/**
 * Section - Component
 * Handles vertical spacing then adds Container component
 */

import Container from "@/app/components/container";

type SectionProps = {
  children: React.ReactNode;
  tone?: "steel" | "chalk" | "carbon";
  as?: "section" | "footer";
  className?: string;
  id?: string;
};

const tones = {
  steel: "bg-steel text-ink",
  chalk: "bg-chalk text-ink border-y border-ink/15",
  carbon: "bg-carbon motion-safe:animate-drift text-chalk",
};

/** Page section: standard vertical spacing, background tone, and a Container inside. */
export default function Section({
  children,
  tone = "steel",
  as: Tag = "section",
  className = "",
  id,
}: SectionProps) {
  return (
    <Tag id={id} className={`py-16 md:py-24 ${tones[tone]}`}>
      <Container className={className}>{children}</Container>
    </Tag>
  );
}
