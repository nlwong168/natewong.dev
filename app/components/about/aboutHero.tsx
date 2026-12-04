import Image from "next/image";
import headshot from "@/public/nate-headshot.jpg";

import Section from "@/app/components/section";
import Eyebrow from "@/app/components/eyebrow";
import Button from "@/app/components/button";

export default function AboutHero() {
  return (
    <Section tone="carbon">
      <div className="flex gap-12 items-center justify-center flex-wrap md:flex-nowrap md:justify-between">
        <div className="md:max-w-1/2 lg:max-w-2/3">
          <Eyebrow>{"// about"}</Eyebrow>
          <h1 className="mt-3">
            Over a decade on the web. A lens on everything else.
          </h1>
          <p className="mt-6 text-lead max-w-xl">
            I’m a frontend developer in Chicago who loves bringing design and
            code together into interfaces that hold up across every screen. For
            me, good frontend work comes down to everyday usability, clear
            layout, and sweating the small details.
          </p>
          <Button href="/2026_Nate_Wong_Resume.pdf" external className="mt-8">
            Download resume
          </Button>
        </div>
        <Image
          src={headshot}
          alt="Nate Wong headshot"
          sizes="(min-width: 768px) 480px, 100vw"
          className="h-auto w-full max-w-[480px]"
          placeholder="blur"
          priority
        />
      </div>
    </Section>
  );
}
