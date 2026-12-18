"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = ["experience", "projects", "writing", "music"];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="flex items-center justify-between gap-3 pt-7 pb-5 sm:pt-10">
      <Link
        href="/"
        aria-label="Julian Salvador home"
        className="-m-1 flex size-11 shrink-0 items-center justify-center rounded-sm focus-visible:outline-2 focus-visible:outline-cobalt"
      >
        <Image
          src="/julian-mark.svg"
          alt=""
          width={40}
          height={36}
          priority
          className="w-8 motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 sm:w-10"
        />
      </Link>
      <nav className="flex flex-wrap gap-x-2 min-[360px]:gap-x-3 text-xs min-[360px]:text-[13px] sm:gap-x-7 sm:text-sm">
        {NAV.map((name) => (
          <Link
            key={name}
            href={`/${name}`}
            aria-current={pathname.split("/")[1] === name ? "page" : undefined}
            className="py-2 transition-colors hover:text-cobalt aria-[current]:text-cobalt aria-[current]:underline underline-offset-6"
          >
            {name}
          </Link>
        ))}
      </nav>
    </header>
  );
}
