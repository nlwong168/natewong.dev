import Section from "@/app/components/section";
import WorkCard from "@/app/components/workcard";
import type { WorkItem } from "@/content/work";

type WorkGridProps = {
  items: WorkItem[];
};

export default function WorkGrid({ items }: WorkGridProps) {
  return (
    <Section>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={item.slug}>
            <WorkCard item={item} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
