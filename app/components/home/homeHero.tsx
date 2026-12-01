import Section from "@/app/components/section";
import Button from "@/app/components/button";
import Eyebrow from "@/app/components/eyebrow";
// import Image from "next/image";
// import nwpEx1 from "@/public/nw_photography/nwp_portraits_5.jpg";

export default function HomeHero() {
  return (
    <Section tone="carbon">
      <div className="grid gap-8">
        {/* <div className="relative aspect-[3/2] flex-1 overflow-hidden rounded md:aspect-[4/5]">
          <Image
            src={nwpEx1}
            alt="text"
            fill
            sizes="(min-width: 768px) 15vw, 33vw"
            className="object-cover"
          />
        </div> */}
        <div className="flex flex-col justify-center md:order-first">
          <Eyebrow>NATE WONG · CHICAGO</Eyebrow>
          <h1 className="mt-4 mb-4 text-display">
            Clean code. <span className="text-accent">Sharp</span> frames.
          </h1>
          {/** Sub Hero content */}
          <div className="md:max-w-2/3 lg:max-w-1/2">
            <p className="mb-4">
              I’m a frontend developer who spent six years behind a camera. I
              build websites that load fast and feel considered down to the last
              pixel.
            </p>
            <div className="flex gap-4 border-b-1 border-chalk pb-8">
              <Button href="/work">View my work</Button>
              <Button
                href="https://github.com/nlwong168"
                variant="secondary"
                external
              >
                GitHub
              </Button>
            </div>
            {/** Accolades Container */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              {/** Accolades Item */}
              {accolades.map((accolade) => (
                <div key={accolade.title} className="flex flex-col gap-2">
                  <span className="text-small">{accolade.title}</span>
                  <span className="text-stat">{accolade.data}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

// Experience Array
const accolades = [
  {
    title: "WEB",
    data: "10+ yrs",
  },
  {
    title: "CAMERA",
    data: "6 yrs",
  },
  {
    title: "PREVIOUSLY",
    data: "CARS.COM",
  },
  {
    title: "COUNTRIES",
    data: "10",
  },
];
