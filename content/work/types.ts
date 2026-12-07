import type { StaticImageData } from "next/image";

/**
 * Field          Client Work   Personal Project   Shows as
 *   ─────────────  ───────────   ────────────────   ─────────────────────────────
 *   details        ✓             ✓                  label/value row in the header
 *                  Role · Client · Stack · Year      Type · Stack · Status · Year
 *   liveUrl        ✓             optional           "Visit the live site" button
 *   codeUrl        —             ✓                  "View the code" button
 *   problem        ✓             optional           "The problem" (first paragraph = larger)
 *   process        ✓             ✓                  "What I did" intro paragraphs
 *   steps          ✓             —                  numbered list (01, 02, 03) in "What I did"
 *   outcome        ✓             optional           result sentence under the steps
 *   screenshots    ✓             ✓                  two-column image grid
 *   testimonial    ✓             —                  client quote (add once they send it)
 *   learned        ✓             ✓                  "What I learned"
 */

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
  overview?: string[];
  highlights?: Step[];
  problem?: string[];
  process?: string[];
  steps?: Step[];
  screenshots?: {
    src: StaticImageData;
    alt: string;
    device?: "desktop" | "mobile";
    caption?: string;
  }[];
  outcome?: string;
  testimonial?: Testimonial;
  learned?: string;
};
