import Section from "@/app/components/section";
import SectionHeading from "@/app/components/sectionHeading";

export default function AboutToolkit() {
  return (
    <Section tone="carbon">
      <SectionHeading eyebrow="// toolkit" className="mb-6">
        Toolkit
      </SectionHeading>

      {/* Experience Item */}
      {toolkit.map((item) => (
        <div
          key={item.type}
          className="py-4 flex items-center gap-1 border-t border-chalk/15 last:border-b"
        >
          <p className="text-chalk/70 font-mono text-meta uppercase min-w-[100px] md:min-w-[200px]">
            {item.type}
          </p>
          <p>{item.name}</p>
        </div>
      ))}
    </Section>
  );
}

const toolkit = [
  {
    type: "frontend",
    name: "HTML5 · CSS3 · JavaScript · TypeScript · React · Next.js",
  },
  {
    type: "styling & ui",
    name: "Tailwind CSS · SCSS/Sass · Bootstrap",
  },
  {
    type: "CMS & PLATFORMS",
    name: "WordPress · PHP · Advanced Custom Fields · Bricks",
  },
  {
    type: "DESIGN & PHOTO",
    name: "Figma · Lightroom Classic · Photoshop",
  },
  {
    type: "DEV & WORKFLOW",
    name: "Git · Bitbucket · GitHub · Docker · AWS · Jira",
  },
];
