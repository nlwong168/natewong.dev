"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLinkProps = {
  href: string;
  children: React.ReactNode;
};

/** Nav link that marks itself as the current page, including child pages (/work/sugars-international). */
export default function NavLink({ href, children }: NavLinkProps) {
  const pathname = usePathname();
  const active = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className="hover:text-accent aria-[current=page]:font-semibold aria-[current=page]:text-accent"
    >
      {children}
    </Link>
  );
}
