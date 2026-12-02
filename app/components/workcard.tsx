/**
 * WorkCard component for displaying a single work item.
 * Utilized in the HomeSelectedWork component to showcase featured work items.
 */

import Link from "next/link";
import Image from "next/image";
import type { WorkItem } from "@/content/work";

export default function WorkCard({ item }: { item: WorkItem }) {
  return (
    <Link
      href={`/work/${item.slug}`}
      className="group flex h-full flex-col border border-ink/15 bg-chalk transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <div className="relative aspect-16/10 overflow-hidden">
        <Image
          src={item.photo}
          alt={item.alt}
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-col gap-2.5 p-5">
        <p className="font-mono text-meta uppercase text-accent-ink">
          {item.type}
        </p>
        <h3 className="group-hover:underline group-hover:decoration-accent group-hover:decoration-2 group-hover:underline-offset-4">
          {item.title}
        </h3>
        <p className="text-small opacity-80">{item.summary}</p>
        <ul className="flex flex-wrap font-mono text-meta lowercase opacity-70">
          {item.tags.map((tag) => (
            <li
              key={tag}
              className="not-last:after:mx-1.5 not-last:after:content-['·']"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
