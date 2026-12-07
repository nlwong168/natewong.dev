import Section from "@/app/components/section";
import SectionHeading from "../sectionHeading";

export default function AboutStory() {
  return (
    <Section className="grid gap-8 md:grid-cols-[1fr_2fr] md:gap-14">
      <SectionHeading eyebrow="// story">My story</SectionHeading>
      <div className="flex max-w-170 flex-col gap-4">
        <p className="text-lead">
          I originally got into web development because I wanted to help make
          the internet a better-looking, more creative place.
        </p>
        <p className="opacity-80">
          Growing up, I loved the arts, especially painting, music, and
          photography. Studying computer science at NIU (Go Huskies!) gave me
          the technical foundation to build things, and picking up a camera
          around the same time taught me how to pay close attention to framing,
          light, and small visual details. After college, I spent eleven years
          at Dealer Inspire, growing from a frontend developer into leading a
          team across thousands of live sites and brand templates.
        </p>
        <p className="opacity-80">
          One of my favorite parts of the job is talking with people and turning
          their ideas into something real. As nerdy as it sounds, I genuinely
          love discovery calls. Digging into what isn’t working, solving the
          puzzle, and building an interface that feels right to use never gets
          old.
        </p>
        <p className="opacity-80">
          When I’m not writing code or out with my camera, you can usually find
          me eating my way around Chicago with my husband, cooking at home with
          a glass of wine, playing video games, or catching up on way too much
          reality TV. If you’re looking for a frontend developer who cares
          deeply about craft, communicates openly, and sweats the details, let’s
          chat. Reach out anytime to grab a coffee in Chicago or jump on a video
          call!
        </p>
      </div>
    </Section>
  );
}
