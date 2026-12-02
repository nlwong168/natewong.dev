import Section from "@/app/components/section";
import SectionHeading from "../sectionHeading";

export default function AboutStory() {
  return (
    <Section className="grid gap-8 md:grid-cols-[1fr_2fr] md:gap-14">
      <SectionHeading eyebrow="// story">My story</SectionHeading>
      <div className="flex max-w-170 flex-col gap-4">
        <p className="text-lead">
          I’ve been building for the web for over a decade, and I’ve spent just
          as long learning to see like a photographer.
        </p>
        <p className="opacity-80">
          I started out writing HTML, CSS, PHP, and JavaScript, then worked as a
          frontend developer and later web manager at Cars.com, where I learned
          how real teams ship and maintain big sites.
        </p>
        <p className="opacity-80">
          My photography started during the Disney College Program at
          Disneyland, and I’ve trained in portraiture ever since. It taught me
          to notice what people feel before they see it: spacing, light, rhythm.
          I bring that to every interface I build.
        </p>
        <p className="opacity-80">
          Today I run Wong Media, a small photo and web studio, and I’m
          sharpening my React and Next.js skills one shipped project at a time.
        </p>
      </div>
    </Section>
  );
}
