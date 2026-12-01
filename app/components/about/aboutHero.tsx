import Image from "next/image";
import headshot from "@/public/nate-headshot.jpg";

import Section from "@/app/components/section";
import Eyebrow from "@/app/components/eyebrow";
import Button from "@/app/components/button";

export default function AboutHero() {
  return (
    <Section tone="carbon">
      <div className="flex gap-12 items-center justify-center flex-wrap md:flex-row-reverse md:flex-nowrap md:justify-between">
        <Image
          src={headshot}
          alt="Nate Wong headshot"
          sizes="(min-width: 768px) 480px, 100vw"
          className="h-auto w-full max-w-[480px]"
          placeholder="blur"
          priority
        />
        <div className="md:max-w-1/2 lg:max-w-2/3">
          <Eyebrow>// about</Eyebrow>
          <h1 className="mt-3 text-h1">
            Ten years on the web. Six behind the camera.
          </h1>
          <p className="mt-3 max-w-xl">
            I’m a frontend developer in Chicago. I care about websites that load
            fast, read clearly, and feel considered down to the last pixel.
          </p>
          <Button
            href="/2026 Nate Wong Resume.pdf"
            external
            variant="secondary"
            className="mt-8"
          >
            Download resume
          </Button>
        </div>
      </div>
    </Section>
  );
}
