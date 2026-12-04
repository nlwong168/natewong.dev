import Link from "next/link";
import Image from "next/image";
import Section from "@/app/components/section";
import SectionHeading from "@/app/components/sectionHeading";

import nwpEx1 from "@/public/nw_photography/nwp_portraits_5.jpg";
import nwpEx2 from "@/public/nw_photography/nwp_portraits_3.jpg";
import nwpEx3 from "@/public/nw_photography/OSJ_White_Door_Centered.jpg";

export default function AboutOtherHalf() {
  return (
    <Section>
      <div className="grid gap-8 md:grid-cols-[1fr_2fr] md:items-center md:gap-14">
        <SectionHeading
          eyebrow="// photography"
          className="mb-6 md:mb-0 md:mr-10"
        >
          Behind the lens
        </SectionHeading>

        {/* Image Gallery & Text Container*/}
        <div className="grid items-center gap-6 sm:grid-cols-[3fr_2fr]">
          {/* Image Gallery Container*/}
          <div className="grid grid-cols-3 gap-2">
            {/* Image Item*/}
            {photos.map((photo) => (
              <div
                key={photo.alt}
                className="relative aspect-4/5 overflow-hidden"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 768px) 160px, 33vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          {/* Image Gallery Text */}
          <div className="flex flex-col gap-3">
            <p className="opacity-80">
              Outside of code, I shoot headshots, portraits, events, and real
              estate around Chicago. It keeps my eye sharp and gets me out from
              behind a screen.
            </p>
            <Link
              href="https://www.natewongphotography.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[13px] hover:underline hover:decoration-accent hover:decoration-2 hover:underline-offset-6"
            >
              See my photography <span aria-hidden="true">↗</span>{" "}
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}

const photos = [
  { src: nwpEx1, alt: "Baby in a milk bath with holiday decorations" },
  { src: nwpEx2, alt: "Man looking at a camera for a headshot" },
  { src: nwpEx3, alt: "Wooden door attached to a white building" },
];
