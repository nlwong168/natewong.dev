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
          <p className="text-accent font-mono text-meta uppercase min-w-[100px] md:min-w-[200px]">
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
    name: "React · Next.js · TailwindCSS · TypeScript · JavaScript · HTML · CSS",
  },
  {
    type: "styling",
    name: "CSS · SCSS · Bootstrap · TailwindCSS",
  },
  {
    type: "styling 1",
    name: "CSS · SCSS · Bootstrap · TailwindCSS",
  },
  {
    type: "styling 2",
    name: "CSS · SCSS · Bootstrap · TailwindCSS",
  },
];
