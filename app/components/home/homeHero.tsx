import Section from "@/app/components/section";
import Button from "@/app/components/button";
import Image from "next/image";
import nwpEx1 from "@/public/nw_photography/nwp_portraits_5.jpg";

export default function HomeHero() {
  return (
    <Section tone="carbon">
      <div className="grid gap-8 md:grid-cols-[2fr_1fr]">
        <div className="relative aspect-[3/2] flex-1 overflow-hidden rounded md:aspect-[4/5]">
          <Image
            src={nwpEx1}
            alt="text"
            fill
            sizes="(min-width: 768px) 15vw, 33vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-center md:order-first">
          <h1 className="mt-4">Hi, I'm Nate</h1>
          <h2 className="mt-4 max-w-xl">
            I'm a <span className="underline">developer</span>,{" "}
            <span className="underline">photographer</span>,{" "}
            <span className="underline">world traveler</span>, and{" "}
            <span className="underline">coffee newbie</span>.
          </h2>
          <p>
            Based in Chicago, I build clean, fast websites and see every layout
            the way I’d frame a shot.
          </p>
          <div className="flex gap-4">
            <Button href="/work">View my work</Button>
            <Button
              href="https://github.com/nlwong168"
              variant="secondary"
              external
            >
              GitHub
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
