import type { WorkItem } from "../types";

import desktopImage from "./SI_desktop.png";
import desktopScroll from "./SI_desktopScroll.png";
import mobileScroll from "./SI_mobileScroll.png";

export const sugarsInternational: WorkItem = {
  // Details for the Work Card
  photo: desktopImage,
  alt: "Screenshot of Sugars International LLC Homepage",
  slug: "sugars-international",
  type: "Client Work",
  title: "Sugars International: a fresh look and tighter structure",
  date: "2026-11-20",
  summary:
    "A full-site WordPress redesign built in Bricks Builder with updated consultants and blog features.",
  tags: ["WordPress", "Bricks", "ACF", "Web Design"],
  featured: true,

  // Details for the Work Page
  details: [
    { label: "Role", value: "Development" },
    { label: "Client", value: "Sugars International, LLC" },
    { label: "Stack", value: "WordPress · Bricks Builder · ACF" },
    { label: "Year", value: "2026" },
  ],
  liveUrl: "https://sugarsonline.com",
  problem: [
    "Sugars International builds process modeling and simulation software for the sugar industry, along with the engineering support behind it. They wanted a fresh, more polished look for sugarsonline.com: a full-site facelift that also streamlined how their content was organized.",
    "They started with around a dozen pages and decided to tighten the whole site down to five, putting more weight on the homepage while giving the consultants and blog sections the heaviest lift with fresh styling and new functionality.",
  ],
  process: [
    "I worked from an agreed reference design and translated it into their existing WordPress setup using Bricks Builder. Along the way, the site shifted from roughly twelve pages to five, which meant refreshing the entire site, packing key information cleanly into the homepage, and building out updated styling and new functionality for the consultants and blog areas.",
    "For the consultants page, I used Advanced Custom Fields (ACF) to set up a Consultants custom post type and a Region taxonomy. Each consultant is its own entry with fields for name, organization and title, and the page groups them into tabs by region automatically.",
  ],
  steps: [
    {
      title: "Platform, scope & functionality check",
      text: "Reviewed the reference design and confirmed requested functionality against WordPress and Bricks Builder so we had a clear plan before building.",
    },
    {
      title: "Base structure & homepage build",
      text: "Set up the base theme styles, reusable sections, and a fuller homepage to carry more of the core story across the streamlined five-page structure.",
    },
    {
      title: "Internal pages, consultants & blog",
      text: "Built out the remaining internal pages following the style guide and reference design. For the consultants section, I modeled the data with an ACF custom post type and region taxonomy, then built the tabbed regional layout in Bricks so it fills itself from those entries.",
    },
    {
      title: "Client revisions & launch prep",
      text: "Worked through a few rounds of client revisions, optimized image assets for the web, and wrapped up staging review for launch.",
    },
  ],
  screenshots: [
    {
      src: desktopScroll,
      alt: "Sugars International homepage on desktop",
      device: "desktop",
      caption: "Desktop homepage",
    },
    {
      src: mobileScroll,
      alt: "Sugars International homepage on a phone",
      device: "mobile",
      caption: "Mobile homepage",
    },
  ],
  outcome:
    "The site went from about a dozen pages to five, with a stronger homepage and rebuilt consultants and blog sections. Consultants are now managed as their own entries, so adding a partner or a region doesn’t mean editing the page layout. It’s live at sugarsonline.com.",
  learned:
    "This was also my first time working with Bricks Builder, and it was a great reminder of how much fun it is to pick up a new tool on a real project. Having a clear reference design and defined scope upfront made it easy to focus on learning the builder and shipping clean layouts without second guessing the plan.",
  testimonial: {
    quote:
      "Working with Nate on our website redesign was a great experience from start to finish. He was incredibly organized, punctual, and communicative throughout the entire process. He took the time to understand our vision and what we wanted to accomplish, and was thoughtful in bringing those ideas to life. The project was completed on time, and we truly appreciated his professionalism, attention to detail, and commitment to making sure we were happy with the final result.",
    name: "Amanda",
  },
};
