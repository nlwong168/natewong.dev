import Link from "next/link";
import Container from "@/app/components/container";

export default function Navbar() {
  return (
    <header>
      <Container>
        <div className="flex justify-between py-7 px-8">
          <Link href="/" className="text-sm">
            nate wong
          </Link>
          <nav className="grid grid-flow-col gap-6 text-sm">
            <Link href="/">// work</Link>
            <Link href="/about">// about</Link>
            <Link
              href="/2026 Nate Wong Resume.pdf"
              target="_blank"
              className="text-accent font-semibold"
            >
              Resume ↗
            </Link>
          </nav>
        </div>
      </Container>
    </header>
  );
}
