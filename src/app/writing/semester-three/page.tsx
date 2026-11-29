import Link from "next/link";

export const metadata = { title: "2A ECE | Julian Salvador" };

export default function SemesterThree() {
  return (
    <main>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="font-semibold">2A ECE</h1>
          <span className="text-muted-foreground text-sm">Dec 2026</span>
        </div>
        <div className="space-y-3 text-sm leading-relaxed">
          <p>TBA</p>
        </div>
        <Link href="/writing" className="underline text-sm">
          ← back
        </Link>
      </div>
    </main>
  );
}
