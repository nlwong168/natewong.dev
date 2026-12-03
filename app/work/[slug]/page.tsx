import Image from "next/image";
import { notFound } from "next/navigation";
import Container from "@/app/components/container";
import Section from "@/app/components/section";
import SectionHeading from "@/app/components/sectionHeading";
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
        back={{ href: "/work", label: "all work" }}
      >
        {item.details && (
          <dl className="mt-10 grid grid-cols-2 gap-5 border-t border-chalk/15 pt-5 font-mono text-sm md:grid-cols-4">
            {item.details.map((detail) => (
              <div key={detail.label}>
                <dt className="text-meta uppercase opacity-60">
                  {detail.label}
                </dt>
                <dd className="mt-1">{detail.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </PageHeader>
      <Container className="pt-16">
        <div className="relative aspect-video overflow-hidden border border-ink/15">
          <Image
            src={item.photo}
            alt={item.alt}
            fill
            priority
            sizes="(min-width: 1180px) 1116px, 100vw"
            className="object-cover"
          />
        </div>
      </Container>
      {item.problem && (
        <Section className="grid gap-8 md:grid-cols-[1fr_2fr] md:gap-14">
          <SectionHeading eyebrow="// problem">The problem</SectionHeading>
          <div className="flex max-w-170 flex-col gap-4">
            {item.problem.map((paragraph, i) => (
              <p key={i} className={i === 0 ? "text-lead" : "opacity-80"}>
                {paragraph}
              </p>
            ))}
          </div>
        </Section>
      )}
      {(item.process || item.steps) && (
        <Section
          tone="chalk"
          className="grid gap-8 md:grid-cols-[1fr_2fr] md:gap-14"
        >
          <SectionHeading eyebrow="// process">What I did</SectionHeading>
          <div className="flex max-w-170 flex-col gap-4">
            {item.process?.map((paragraph, i) => (
              <p key={i} className="opacity-80">
                {paragraph}
              </p>
            ))}

            {item.steps && (
              <ol className="border-b border-ink/15">
                {item.steps.map((step, i) => (
                  <li
                    key={step.title}
                    className="grid grid-cols-[2.75rem_1fr] border-t border-ink/15 py-4"
                  >
                    <span className="pt-1 font-mono text-meta text-accent-ink">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p>
                      <strong className="font-semibold">{step.title}</strong>{" "}
                      <span className="opacity-80">{step.text}</span>
                    </p>
                  </li>
                ))}
              </ol>
            )}

            {item.outcome && <p className="opacity-80">{item.outcome}</p>}
          </div>
        </Section>
      )}
    </main>
  );
}
