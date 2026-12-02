/**
 * Selected work items on the Homepage.
 * Selects 3 featured items from the work.ts content file and displays them in a grid.
 * Each item is rendered using the WorkCard component.
 */

import Link from "next/link";
import Section from "@/app/components/section";
import Eyebrow from "@/app/components/eyebrow";
import WorkCard from "@/app/components/workcard";
import { work } from "@/content/work";

/** selects 3 featured items */
const selected = work.filter((item) => item.featured).slice(0, 3);

export default function HomeSelectedWork() {
  return (
    <Section>
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-ink/15 pb-4">
        <div>
          <Eyebrow>// selects</Eyebrow>
          <h2 className="mt-3">Selected work</h2>
        </div>
        <Link
          href="/work"
          className="font-mono text-[13px] hover:underline hover:decoration-accent hover:decoration-2 hover:underline-offset-6"
        >
          all work →
        </Link>
      </div>
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {selected.map((item) => (
          <li key={item.slug}>
            <WorkCard item={item} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
