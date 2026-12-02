/**
 * Experience timeline on the About page.
 * One row per job from the `experience` array, newest first.
 */

import Section from "@/app/components/section";
import SectionHeading from "../sectionHeading";

export default function AboutExperience() {
  return (
    <Section
      tone="chalk"
      className="grid gap-8 md:grid-cols-[1fr_2fr] md:gap-14"
    >
      {/* Header of experience section */}
      <SectionHeading eyebrow="// experience">Experience</SectionHeading>

      {/* Container of experience array mapping */}
      <div className="md:1-4/5">
        <ul>
          {/* start of experience array mapping */}
          {experience.map((job) => (
            <li
              key={job.role}
              className=" mb-4 pb-4 border-b border-grey-300 last:border-b-0"
            >
              {/* start of experience item container*/}
              <div className="flex">
                <p className="min-w-[150px] lg:min-w-[250px]">{job.dates}</p>
                <div>
                  <h3 className="mb-2">{job.role}</h3>
                  <p className="mb-2">{job.description}</p>
                  <p>{job.tags}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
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
