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
            key={job.role}
            className=" mb-8 pb-8 border-b border-ink/15 last:border-b-0"
          >
            {/* start of experience item container*/}
            <div className="flex flex-wrap flex-col">
              <p className="mb-2">{job.dates}</p>
              <div>
                <h3 className="mb-2">{job.role}</h3>
                <p className="mb-2 text-default">{job.description}</p>
                <p className="text-meta">{job.tags}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

// Experience Array
const experience = [
  {
    dates: "[YEAR] — Now",
    role: "Founder · Wong Media",
    description: "A small Chicago studio for web development and photography.",
    tags: "WordPress · React · Next.js · Photography",
  },
  {
    dates: "[YEAR] — [YEAR]",
    role: "Web manager · Cars.com",
    description: "[What you owned and one result you’re proud of.]",
    tags: "Team leadership · Web operations",
  },
  {
    dates: "[YEAR] — [YEAR]",
    role: "Frontend web developer · Cars.com",
    description: "[What you built and who used it.]",
    tags: "HTML · CSS · JavaScript",
  },
];
