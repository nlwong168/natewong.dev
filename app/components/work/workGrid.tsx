"use client";

import { useState } from "react";
import Section from "@/app/components/section";
import Container from "@/app/components/container";
import WorkCard from "@/app/components/workcard";
import type { WorkItem } from "@/content/work";

type WorkGridProps = {
  items: WorkItem[];
};

const filters = [
  { label: "All", value: "all" },
  { label: "Case Study", value: "Case Study" },
  { label: "Projects", value: "Projects" },
];

export default function WorkGrid({ items }: WorkGridProps) {
  const [active, setActive] = useState("All");
  return (
    <>
      <div className="border-b border-ink/15">
        <Container className="flex flex-wrap items-center gap-2 py-4">
          {filters.map((f) => (
            <button
              key={f.value}
              type="button"
              onClick={() => setActive(f.value)}
              className="h-10 border border-ink/15 px-4 font-mono text-xs"
            >
              {f.label}
            </button>
          ))}
          <p className="font-mono text-xs">Selected: {active}</p>
        </Container>
      </div>

      <Section>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <li key={item.slug}>
              <WorkCard item={item} />
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
