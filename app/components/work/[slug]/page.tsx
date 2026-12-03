import { notFound } from "next/navigation";
import PageHeader from "@/app/components/pageHeader";
import { work } from "@/content/work";

type WorkPageProps = {
  params: Promise<{ slug: string }>;
};

/** Tells Next.js every slug to build a page for, ahead of time. */
export function generateStaticParams() {
  return work.map((item) => ({ slug: item.slug }));
}

/** One page for each work item, at /work/[slug]. */
export default async function WorkItemPage({ params }: WorkPageProps) {
  const { slug } = await params;

  // Find the work item whose slug matches the URL
  const item = work.find((w) => w.slug === slug);

  // No match (a typo'd URL, say): show the 404 page
  if (!item) notFound();

  return (
    <main>
      <PageHeader
        eyebrow={`// ${item.type}`}
        header={item.title}
        intro={item.summary}
      />
    </main>
  );
}
