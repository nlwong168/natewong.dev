import type { StaticImageData } from "next/image";
import nwpEx1 from "@/public/nw_photography/nwp_portraits_5.jpg";

type Detail = { label: string; value: string };
type Step = { title: string; text: string };
type Testimonial = { quote: string; name: string };

// Work Type Layout
export type WorkItem = {
  // Details for Work Cards
  photo: StaticImageData;
  alt: string;
  slug: string;
  type: "Client Work" | "Personal Project";
  title: string;
  date: string;
  summary: string;
  tags: string[];
  featured?: boolean;

  // Details for Work Page
  details?: Detail[];
  liveUrl?: string;
  codeUrl?: string;
  problem?: string[];
  process?: string[];
  steps?: Step[];
  outcome?: string;
  testimonial?: Testimonial;
  learned?: string;
};

// The Work
export const work: WorkItem[] = [
  // Sugar international
  {
    // Details for the Work Card
    photo: nwpEx1,
    alt: "test image",
    slug: "sugars-international",
    type: "Client Work",
    title: "Sugars International: a cleaner site that loads faster",
    date: "2026-11-20",
    summary:
      "A small-business redesign in WordPress, plus a performance audit.",
    tags: ["WordPress", "Bricks", "Performance"],
    featured: true,

    // Details for the Work Page
    details: [
      { label: "Role", value: "Redesign and development" },
      { label: "Client", value: "Sugars International, LLC" },
      { label: "Stack", value: "WordPress · Bricks Builder" },
      { label: "Year", value: "2026" },
    ],
    liveUrl: "https://sugarsonline.com",
    problem: [
      "The existing site looked dated and felt slow, especially on phones.",
      "[What the client told you they wanted, and who visits their site.]",
    ],
    process: [
      "I redesigned the site in WordPress with Bricks Builder, then ran a performance audit to find what was slowing it down. Three issues stood out:",
    ],
    steps: [
      {
        title: "Slow server response.",
        text: "The server took too long to send the first byte of each page.",
      },
      {
        title: "Oversized images.",
        text: "Photos were far larger than they needed to be on screen.",
      },
      { title: "No caching.", text: "Every visit rebuilt pages from scratch." },
    ],
    outcome:
      "[The new site now scores XX on Google PageSpeed for mobile, with images about X× smaller.]",
    learned:
      "[What surprised you, what you’d do differently, what you’d build next.]",
    testimonial: { quote: "This is a quote", name: "Nate Wong" },
  },

  // Another Example project
  {
    // Details for the Work Card
    photo: nwpEx1,
    alt: "test image",
    slug: "property-listing-site",
    type: "Personal Project",
    title: "A property listing site, built with WordPress",
    date: "2026-11-25",
    summary: "Custom post types, ACF fields, and a JavaScript filter.",
    tags: ["WordPress", "ACF", "Bootstrap", "JavaScript"],
    featured: true,
    // Details for the Work Page
    details: [
      { label: "Role", value: "Redesign and development" },
      { label: "Client", value: "Sugars International, LLC" },
      { label: "Stack", value: "WordPress · Bricks Builder" },
      { label: "Year", value: "2026" },
    ],
    liveUrl: "https://sugarsonline.com",
    problem: [
      "The existing site looked dated and felt slow, especially on phones.",
      "[What the client told you they wanted, and who visits their site.]",
    ],
    process: [
      "I redesigned the site in WordPress with Bricks Builder, then ran a performance audit to find what was slowing it down. Three issues stood out:",
    ],
    steps: [
      {
        title: "Slow server response.",
        text: "The server took too long to send the first byte of each page.",
      },
      {
        title: "Oversized images.",
        text: "Photos were far larger than they needed to be on screen.",
      },
      { title: "No caching.", text: "Every visit rebuilt pages from scratch." },
    ],
    outcome:
      "[The new site now scores XX on Google PageSpeed for mobile, with images about X× smaller.]",
    learned:
      "[What surprised you, what you’d do differently, what you’d build next.]",
    testimonial: { quote: "…", name: "…" },
  },
  {
    // Details for the Work Card
    photo: nwpEx1,
    alt: "test image",
    slug: "property-listing-site2",
    type: "Personal Project",
    title: "A property listing site, built with WordPress",
    date: "2026-11-25",
    summary: "Custom post types, ACF fields, and a JavaScript filter.",
    tags: ["WordPress", "ACF", "Bootstrap", "JavaScript"],
    featured: true,

    // Details for the Work Page
    details: [
      { label: "Role", value: "Redesign and development" },
      { label: "Client", value: "Sugars International, LLC" },
      { label: "Stack", value: "WordPress · Bricks Builder" },
      { label: "Year", value: "2026" },
    ],
    liveUrl: "https://sugarsonline.com",
    problem: [
      "The existing site looked dated and felt slow, especially on phones.",
      "[What the client told you they wanted, and who visits their site.]",
    ],
    process: [
      "I redesigned the site in WordPress with Bricks Builder, then ran a performance audit to find what was slowing it down. Three issues stood out:",
    ],
    steps: [
      {
        title: "Slow server response.",
        text: "The server took too long to send the first byte of each page.",
      },
      {
        title: "Oversized images.",
        text: "Photos were far larger than they needed to be on screen.",
      },
      { title: "No caching.", text: "Every visit rebuilt pages from scratch." },
    ],
    outcome:
      "[The new site now scores XX on Google PageSpeed for mobile, with images about X× smaller.]",
    learned:
      "[What surprised you, what you’d do differently, what you’d build next.]",
    testimonial: { quote: "…", name: "…" },
  },
  {
    // Details for the Work Card
    photo: nwpEx1,
    alt: "test image",
    slug: "property-listing-site3",
    type: "Personal Project",
    title: "A property listing site, built with WordPress",
    date: "2026-11-25",
    summary: "Custom post types, ACF fields, and a JavaScript filter.",
    tags: ["WordPress", "ACF", "Bootstrap", "JavaScript"],
    featured: false,

    // Details for the Work Page
    details: [
      { label: "Role", value: "Redesign and development" },
      { label: "Client", value: "Sugars International, LLC" },
      { label: "Stack", value: "WordPress · Bricks Builder" },
      { label: "Year", value: "2026" },
    ],
    liveUrl: "https://sugarsonline.com",
    problem: [
      "The existing site looked dated and felt slow, especially on phones.",
      "[What the client told you they wanted, and who visits their site.]",
    ],
    process: [
      "I redesigned the site in WordPress with Bricks Builder, then ran a performance audit to find what was slowing it down. Three issues stood out:",
    ],
    steps: [
      {
        title: "Slow server response.",
        text: "The server took too long to send the first byte of each page.",
      },
      {
        title: "Oversized images.",
        text: "Photos were far larger than they needed to be on screen.",
      },
      { title: "No caching.", text: "Every visit rebuilt pages from scratch." },
    ],
    outcome:
      "[The new site now scores XX on Google PageSpeed for mobile, with images about X× smaller.]",
    learned:
      "[What surprised you, what you’d do differently, what you’d build next.]",
    testimonial: { quote: "…", name: "…" },
  },
  {
    // Details for the Work Card
    photo: nwpEx1,
    alt: "test image",
    slug: "property-listing-site4",
    type: "Personal Project",
    title: "A property listing site, built with WordPress",
    date: "2026-11-25",
    summary: "Custom post types, ACF fields, and a JavaScript filter.",
    tags: ["WordPress", "ACF", "Bootstrap", "JavaScript"],
    featured: false,

    // Details for the Work Page
    details: [
      { label: "Role", value: "Redesign and development" },
      { label: "Client", value: "Sugars International, LLC" },
      { label: "Stack", value: "WordPress · Bricks Builder" },
      { label: "Year", value: "2026" },
    ],
    liveUrl: "https://sugarsonline.com",
    problem: [
      "The existing site looked dated and felt slow, especially on phones.",
      "[What the client told you they wanted, and who visits their site.]",
    ],
    process: [
      "I redesigned the site in WordPress with Bricks Builder, then ran a performance audit to find what was slowing it down. Three issues stood out:",
    ],
    steps: [
      {
        title: "Slow server response.",
        text: "The server took too long to send the first byte of each page.",
      },
      {
        title: "Oversized images.",
        text: "Photos were far larger than they needed to be on screen.",
      },
      { title: "No caching.", text: "Every visit rebuilt pages from scratch." },
    ],
    outcome:
      "[The new site now scores XX on Google PageSpeed for mobile, with images about X× smaller.]",
    learned:
      "[What surprised you, what you’d do differently, what you’d build next.]",
    testimonial: { quote: "…", name: "…" },
  },
];
