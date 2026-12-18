import { Landscape, type Scene } from "./landscape";

const landscapes: Partial<Record<string, Scene>> = {
  experience: "experience",
  projects: "projects",
  writing: "writing",
  music: "music",
};

export function Page({
  title,
  description,
  children,
}: {
  title: string;
  description?: React.ReactNode;
  children: React.ReactNode;
}) {
  const landscape = landscapes[title];
  return (
    <div className="pt-3">
      <header className="mb-10">
        {landscape && <Landscape scene={landscape} />}
        <h1 className="font-serif text-5xl sm:text-6xl leading-none tracking-tight">
          {title}
        </h1>
        {description && (
          <p className="mt-3 text-muted-foreground">{description}</p>
        )}
      </header>
      {children}
    </div>
  );
}
