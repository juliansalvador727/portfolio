import Link from "next/link";

export const metadata = { title: "2A ECE | Julian Salvador" };

const tiers = [
  {
    label: "S",
    color: "bg-red-500",
    items: ["ECE 205"],
  },
  {
    label: "A",
    color: "bg-orange-400",
    items: ["ECE 250", "ECE 204"],
  },
  {
    label: "B",
    color: "bg-yellow-400",
    items: ["ECE 240"],
  },
  {
    label: "C",
    color: "bg-green-500",
    items: ["ECE 222"],
  },
  {
    label: "D",
    color: "bg-blue-500",
    items: ["ECE 109"],
  },
];

function TierList() {
  return (
    <div className="w-full border border-border overflow-hidden rounded text-xs my-2">
      {tiers.map((tier) => (
        <div
          key={tier.label}
          className="flex items-stretch border-b border-border last:border-b-0"
        >
          <div
            className={`${tier.color} w-8 shrink-0 flex items-center justify-center font-bold text-white`}
          >
            {tier.label}
          </div>
          <div className="flex flex-wrap gap-1.5 p-2 min-h-8 items-center bg-muted/30">
            {tier.items.map((item) => (
              <span
                key={item}
                className="px-2 py-0.5 rounded bg-muted border border-border font-medium"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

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
          <TierList />
        </div>
        <Link href="/writing" className="underline text-sm">
          ← back
        </Link>
      </div>
    </main>
  );
}
