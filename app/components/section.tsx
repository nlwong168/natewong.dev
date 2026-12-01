/**
 * Section - Component
 * Handles vertical spacing then adds Container component
 */

import Container from "@/app/components/container";

type SectionProps = {
  children: React.ReactNode;
  tone?: "steel" | "carbon";
  as?: "section" | "footer";
  className?: string;
  id?: string;
};

const tones = {
  steel: "bg-steel text-ink",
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
