/**
 * Experience timeline on the About page.
 * One row per job from the `experience` array, newest first.
 */

import Section from "@/app/components/section";
import SectionHeading from "@/app/components/sectionHeading";

export default function AboutExperience() {
  return (
    <Section
      tone="chalk"
      className="grid gap-8 md:grid-cols-[1fr_2fr] md:gap-14"
    >
      {/* Header of experience section */}
      <SectionHeading eyebrow="// experience">Experience</SectionHeading>

      {/* Container of experience array mapping */}
      <ul>
        {/* start of experience array mapping */}
        {experience.map((job) => (
          <li
            key={job.company}
            className="mb-8 border-b border-ink/15 pb-8 last:mb-0 last:border-b-0 last:pb-0"
          >
            <p className="mb-2 font-mono text-label uppercase opacity-70">
              {job.dates}
            </p>
            <h3>{job.company}</h3>

            <ol className="mt-4 flex flex-col gap-5 border-l border-ink/15 pl-5">
              {job.roles.map((role) => (
                <li key={role.title}>
                  <p className="font-semibold">
                    {role.title}
                    {role.dates && (
                      <span className="ml-2 font-mono text-meta font-normal opacity-60">
                        {role.dates}
                      </span>
                    )}
                  </p>
                  <p className="mt-1 opacity-80">{role.description}</p>
                </li>
              ))}
            </ol>

            {job.tags && (
              <p className="mt-5 font-mono text-meta lowercase opacity-70">
                {job.tags}
              </p>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}

type Role = {
  title: string;
  dates?: string;
  description?: string;
};

type ExperienceItem = {
  dates: string;
  company: string;
  roles: Role[];
  tags?: string;
};

// Experience Array
const experience: ExperienceItem[] = [
  {
    dates: "2026 – Present",
    company: "Wong Media LLC",
    roles: [
      {
        title: "Founder",
        description:
          "A small Chicago studio for web development and photography.",
      },
    ],
    tags: "WordPress · React · Next.js · Photography",
  },
  {
    dates: "2015 – 2026",
    company: "Dealer Inspire / Cars Commerce",
    roles: [
      {
        title: "Web Development Manager (2023 – 2026)",
        description:
          "Led a team of frontend developers and contractors supporting 6,000+ live dealership websites, 27 OEM brand templates, and 20 to 50 complex monthly launches.",
      },
      {
        title: "Web Development Supervisor (2018 – 2023)",
        description:
          "Oversaw daily production workflows, mentored frontend developers, and kept high-volume site launches running on schedule.",
      },
      {
        title: "Frontend Web Developer (2015 – 2018)",
        description:
          "Built and launched custom, responsive dealership websites and reusable UI components used across hundreds of dealerships nationwide.",
      },
    ],
    tags: "Team leadership · Web operations · HTML/SCSS · JavaScript · WordPress",
  },
];
