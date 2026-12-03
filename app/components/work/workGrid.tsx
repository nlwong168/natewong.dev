"use client";

import { useState } from "react";
import Section from "@/app/components/section";
import Container from "@/app/components/container";
import WorkCard from "@/app/components/workcard";
import type { WorkItem } from "@/content/work";

type WorkGridProps = {
  items: WorkItem[];
};

type Filter = "All" | WorkItem["type"];

const filters: { label: string; value: Filter }[] = [
  { label: "All", value: "All" },
  { label: "Client Work", value: "Client Work" },
  { label: "Personal Project", value: "Personal Project" },
];

export default function WorkGrid({ items }: WorkGridProps) {
  const [active, setActive] = useState<Filter>("All");

  const shown =
    active === "All" ? items : items.filter((item) => item.type === active);

  return (
    <>
      <div className="border-b border-ink/15">
        <Container className="flex flex-wrap items-center gap-2 py-4">
          {filters.map((f) => (
            <button
              key={f.value}
              type="button"
              onClick={() => setActive(f.value)}
              aria-pressed={active === f.value}
              className="h-10 border border-ink/15 px-4 font-mono text-xs transition-colors hover:border-ink/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-chalk"
            >
              {f.label}
            </button>
          ))}
          <p
            aria-live="polite"
            className="ml-auto font-mono text-xs opacity-70"
          >
            {shown.length} {shown.length === 1 ? "item" : "items"}
          </p>{" "}
        </Container>
      </div>

      <Section>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((item) => (
            <li key={item.slug}>
              <WorkCard item={item} />
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
