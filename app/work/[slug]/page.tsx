import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Button from "@/app/components/button";
import { notFound } from "next/navigation";
import Container from "@/app/components/container";
import Section from "@/app/components/section";
import SectionHeading from "@/app/components/sectionHeading";
import PageHeader from "@/app/components/pageHeader";
import { work } from "@/content/work";

/** Sets the browser tab title and search description for each project. */
export async function generateMetadata({
  params,
}: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = work.find((w) => w.slug === slug);

  if (!item) return {}; // no match: the page itself will 404

  return {
    title: `${item.title} · Nate Wong`,
    description: item.summary,
  };
}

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

  // Find the item's position in the list, then the item itself
  const index = work.findIndex((w) => w.slug === slug);
  const item = work[index];

  // No match (a typo'd URL, say): show the 404 page
  if (!item) notFound();

  //the next item in the list (wraps back to the first after the last)
  const next = work[(index + 1) % work.length];

  return (
    <main>
      <PageHeader
        eyebrow={`// ${item.type}`}
        header={item.title}
        intro={item.summary}
        back={{ href: "/work", label: "all work" }}
      >
        {item.type === "Personal Project" && (item.codeUrl || item.liveUrl) && (
          <div className="mt-8 flex flex-wrap gap-3">
            {item.codeUrl && (
              <Button href={item.codeUrl} external>
                View the code
              </Button>
            )}
            {item.liveUrl && (
              <Button href={item.liveUrl} variant="secondary" external>
                Live site
              </Button>
            )}
          </div>
        )}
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
      {item.overview && (
        <Section className="grid gap-8 md:grid-cols-[1fr_2fr] md:gap-14">
          <SectionHeading eyebrow="// overview">What it is</SectionHeading>
          <div className="flex max-w-170 flex-col gap-4">
            {item.overview.map((paragraph, i) => (
              <p key={i} className={i === 0 ? "text-lead" : "opacity-80"}>
                {paragraph}
              </p>
            ))}
          </div>
        </Section>
      )}
      {item.highlights && (
        <Section tone="chalk">
          <SectionHeading eyebrow="// highlights">What I built</SectionHeading>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {item.highlights.map((highlight, i) => (
              <li
                key={highlight.title}
                className="flex flex-col gap-2 border border-ink/15 bg-steel p-5.5"
              >
                <span className="font-mono text-meta text-accent-ink">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{highlight.title}</h3>
                <p className="text-small opacity-80">{highlight.text}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}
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
      {item.screenshots && (
        <Container className="pt-16 md:pt-24">
          <div className="grid items-start gap-6 md:grid-cols-[2fr_1fr]">
            {item.screenshots.map((shot) => (
              <figure
                key={shot.alt}
                className={
                  shot.device === "mobile" ? "mx-auto w-full max-w-75" : ""
                }
              >
                <div className="border border-ink/15 bg-chalk">
                  {/* Browser-window bar */}
                  <div
                    aria-hidden="true"
                    className="flex gap-1.5 border-b border-ink/15 px-3 py-2.5"
                  >
                    <span className="size-2 bg-ink/20" />
                    <span className="size-2 bg-ink/20" />
                    <span className="size-2 bg-ink/20" />
                  </div>

                  {/* The screenshot scrolls inside this box */}
                  <div
                    tabIndex={0}
                    role="region"
                    aria-label={`${shot.caption}, scrollable screenshot`}
                    className="h-120 overflow-y-auto focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent-ink"
                  >
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      placeholder="blur"
                      sizes={
                        shot.device === "mobile"
                          ? "300px"
                          : "(min-width: 768px) 740px, 100vw"
                      }
                      className="h-auto w-full"
                    />
                  </div>
                </div>
                <figcaption className="mt-3 font-mono text-label uppercase opacity-70">
                  {shot.caption} · scroll to explore
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      )}
      {item.testimonial && (
        <Container className="pt-16 md:pt-24">
          <figure className="border-y border-ink/15 py-10">
            <blockquote className="max-w-205 text-[1.25rem] italic leading-snug tracking-tight">
              <span className="text-accent">“ </span>
              {item.testimonial.quote}
              <span className="text-accent"> ”</span>
            </blockquote>
            <figcaption className="mt-4 font-mono text-label uppercase opacity-70">
              {item.testimonial.name}
            </figcaption>
          </figure>
        </Container>
      )}
      {item.learned && (
        <Section className="grid gap-8 md:grid-cols-[1fr_2fr] md:gap-14">
          <SectionHeading eyebrow="// takeaways">What I learned</SectionHeading>
          <p className="max-w-170 opacity-80">{item.learned}</p>
        </Section>
      )}
      <div className="border-t border-ink/15">
        <Container className="flex flex-wrap items-center justify-between gap-6 py-10">
          <div className="flex flex-wrap gap-3">
            {item.liveUrl && (
              <Button href={item.liveUrl} variant="secondary" external>
                Visit the live site
              </Button>
            )}
            {item.codeUrl && (
              <Button href={item.codeUrl} variant="secondary" external>
                View the code
              </Button>
            )}
          </div>

          {next.slug !== item.slug && (
            <Link
              href={`/work/${next.slug}`}
              className="group ml-auto text-right"
            >
              <span className="block font-mono text-label uppercase opacity-60">
                {"// next"}
              </span>
              <span className="mt-1 block text-h3 group-hover:underline group-hover:decoration-accent group-hover:decoration-2 group-hover:underline-offset-4">
                {next.title} →
              </span>
            </Link>
          )}
        </Container>
      </div>
    </main>
  );
}
