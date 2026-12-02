import PageHeader from "@/app/components/pageHeader";
import Section from "@/app/components/section";
import WorkCard from "@/app/components/workcard";
import { work } from "@/content/work";

export const metadata = {
  title: "Work · Nate Wong",
};

export default function Work() {
  return (
    <main>
      <PageHeader
        eyebrow="// work"
        header="Work"
        intro="Client work and personal projects I’ve designed and built."
      />
      <Section>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {work.map((item) => (
            <li key={item.slug}>
              <WorkCard item={item} />
            </li>
          ))}
        </ul>
      </Section>
    </main>
  );
}
