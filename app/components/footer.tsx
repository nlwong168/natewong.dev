import Section from "@/app/components/section";
import Button from "@/app/components/button";

export default function Footer() {
  return (
    <Section tone="carbon">
      <div>
        <p className="mb-4">// contact</p>
        <h2 className="mb-6">let's build something.</h2>
        <p className="mb-8">
          I’m looking for frontend roles in Chicago or remote, and I take on a
          few freelance projects at a time.
        </p>
        <div className="flex gap-4 flex-wrap mb-14 md:mb-20">
          {/** Footer Links */}
          {links.map((link) => (
            <div key={link.name}>
              <Button
                href={link.link}
                external
                variant={link.variant}
                className="mt-8"
              >
                {link.name}
              </Button>
            </div>
          ))}
        </div>
      </div>
      <hr className="mb-4" />
      <div>
        <span>© 2026 Nate Wong · Chicago</span>
      </div>
    </Section>
  );
}

type FooterLink = {
  name: string;
  link: string;
  variant: "accent" | "secondary";
};

const links: FooterLink[] = [
  { name: "Email Me", link: "/", variant: "accent" },
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/nathaniel-wong-634770b4/",
    variant: "secondary",
  },
  {
    name: "Github",
    link: "https://github.com/nlwong168",
    variant: "secondary",
  },
];
