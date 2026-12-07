import NavLink from "@/app/components/navLink";

import Link from "next/link";
import Container from "@/app/components/container";

export default function Navbar() {
  return (
    <header>
      <Container className="flex flex-wrap items-center justify-between gap-4 py-5.5">
        <Link href="/" className="font-mono text-sm">
          nate wong
        </Link>

        <nav
          aria-label="Main"
          className="flex flex-wrap items-center gap-6 font-mono text-[13px]"
        >
          <NavLink href="/work">{"// work"}</NavLink>
          <NavLink href="/about">{"// about"}</NavLink>
          <a
            href="/Nate_Wong_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium underline decoration-accent decoration-2 underline-offset-6"
          >
            resume <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </Container>
    </header>
  );
}
