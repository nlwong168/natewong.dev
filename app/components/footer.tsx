import Section from "@/app/components/section";
import Button from "@/app/components/button";
import SectionHeading from "./sectionHeading";

export default function Footer() {
  return (
    <Section tone="carbon" as="footer" id="contact">
      <SectionHeading eyebrow={"// contact"}>
        Let’s build something together.
      </SectionHeading>
      <p className="mt-6 max-w-140 opacity-75">
        I’m currently looking for frontend roles in Chicago or remote, and I
        also take on select freelance projects. Reach out anytime.
      </p>
      <p className="mt-4 font-mono text-sm opacity-75">nlwong168@gmail.com</p>
      <div className="mt-8 flex flex-wrap gap-3">
        {/** Footer Links */}
        {links.map((link) => (
          <Button
            key={link.name}
            href={link.link}
            external={link.external}
            variant={link.variant}
          >
            {link.name}
          </Button>
        ))}
      </div>
      <div className="mt-12 flex flex-wrap justify-between gap-3 border-t border-chalk/15 pt-5 font-mono text-meta opacity-60">
        <span>© 2026 Nate Wong</span>
      </div>
    </Section>
  );
}

type FooterLink = {
  name: string;
  link: string;
  variant: "accent" | "secondary";
  external?: boolean;
};

const links: FooterLink[] = [
  {
    name: "Email me",
    link: "mailto:nlwong168@gmail.com",
    variant: "accent",
    external: false,
  },
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/nathaniel-wong-634770b4/",
    variant: "secondary",
    external: true,
  },
  {
    name: "GitHub",
    link: "https://github.com/nlwong168",
    variant: "secondary",
    external: true,
  },
];
