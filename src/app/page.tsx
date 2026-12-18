import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Landscape } from "@/components/porto/landscape";
import UWLogo from "@/components/icons/UWLogo.png";
import { SOCIALS } from "@/components/porto/site-footer";
import { SpotifyNowPlaying } from "@/components/spotify-now-playing";
import { WRITING } from "@/lib/writing";
import { EXPERIENCE } from "@/lib/experience";
import { PROJECTS } from "@/lib/projects";

function Collection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <div className="flex items-baseline justify-between border-b pb-2">
        <h2 className="font-serif text-[34px] leading-tight">{title}</h2>
        <Link
          href={`/${title}`}
          aria-label={`View all ${title}`}
          className="inline-flex items-center gap-1.5 text-sm text-cobalt hover:underline"
        >
          view all <ArrowRight size={14} />
        </Link>
      </div>
      <ul className="divide-y">{children}</ul>
    </section>
  );
}

export default function Home() {
  return (
    <div className="space-y-10 sm:space-y-12">
      <section>
        <Landscape scene="lake" />
        <div className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-4">
          <h1 className="font-serif text-[clamp(2rem,11vw,4.5rem)] leading-none tracking-tight">
            <em className="text-cobalt">julian salvador</em>
          </h1>
          <Image
            src="/about-photo.jpg"
            alt="Julian Salvador"
            width={120}
            height={120}
            priority
            className="size-12 min-[360px]:size-14 rounded-full object-cover sm:row-span-3 sm:size-28"
          />
          <p className="col-span-full max-w-[32rem] leading-relaxed text-foreground/85 sm:col-span-1">
            i study computer engineering at{" "}
            <a
              className="porto-link whitespace-nowrap"
              href="https://uwaterloo.ca/electrical-computer-engineering/"
            >
              <Image
                src={UWLogo}
                alt=""
                width={18}
                height={18}
                className="mr-1 inline-block size-[18px] -translate-y-px object-contain"
              />
              uwaterloo
            </a>
            . i&apos;m interested in systems programming and performance
            engineering.
          </p>
          <div className="col-span-full flex flex-wrap gap-x-5 gap-y-2 text-sm sm:col-span-1">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-cobalt"
              >
                <s.icon size={16} /> {s.label.toLowerCase()}
              </a>
            ))}
          </div>
        </div>
      </section>

      <Collection title="experience">
        {EXPERIENCE.map((e) => (
          <li key={e.org}>
            <a
              href={e.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 py-4 text-[15px]"
            >
              {e.logo && (
                <Image
                  src={e.logo}
                  alt=""
                  width={24}
                  height={24}
                  className="size-6 rounded object-contain"
                />
              )}
              <span className="flex flex-1 flex-col sm:flex-row sm:items-center">
                <span className="w-32 font-medium group-hover:text-cobalt">
                  {e.org}
                </span>
                <span className="text-sm text-muted-foreground">{e.role}</span>
              </span>
              <span className="max-w-28 text-balance text-right font-mono text-xs text-muted-foreground sm:max-w-none">
                {e.dates}
              </span>
            </a>
          </li>
        ))}
      </Collection>

      <Collection title="projects">
        {PROJECTS.slice(0, 3).map((p) => (
          <li key={p.name}>
            <a
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 py-4"
            >
              <span className="flex flex-col sm:flex-row sm:items-center">
                <span className="w-[164px] text-[15px] font-medium group-hover:text-cobalt">
                  {p.name}
                </span>
                <span className="text-sm text-muted-foreground">
                  {p.description}
                </span>
              </span>
              <ArrowUpRight
                size={16}
                className="shrink-0 text-muted-foreground group-hover:text-cobalt"
              />
            </a>
          </li>
        ))}
      </Collection>

      <Collection title="writing">
        {WRITING.slice(0, 3).map((w) => (
          <li key={w.href}>
            <Link
              href={w.href}
              className="flex items-center justify-between gap-4 py-4 text-[15px] hover:text-cobalt"
            >
              {w.title}
              <span className="font-mono text-xs text-muted-foreground">
                {w.date}
              </span>
            </Link>
          </li>
        ))}
      </Collection>
      <SpotifyNowPlaying />
    </div>
  );
}
