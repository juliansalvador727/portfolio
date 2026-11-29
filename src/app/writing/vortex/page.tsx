import Image from "next/image";
import Link from "next/link";

export const metadata = { title: "Vortex | Julian Salvador" };

const stanzas = [
  [
    "Cirrus spilling in from Greenland makes landfall",
    "Over Connemara, glides in over the city, observes",
    "Water plunging from darkest Connaught which",
    "Finally arrives, sluiced through canals, and lock gates.",
  ],
  [
    "But all it finds is sea searching upstream",
    "At high tide every day asking the same question,",
    "Nudging at little clues behind the waterfall.",
    "Around midnight the swans venture past the weir",
  ],
  [
    "Towards O’Brien’s Bridge perceiving something.",
    "Here I begin to know water for the first time,",
    "Harnessed it yields up its secrets in the escaping,",
    "The heron on one leg filters awareness.",
  ],
  [
    "As halcyon days clot in the throat you are the vortex",
    "Calling me home from the abyss of thin indifference,",
    "Coming in the Headford road you will always be",
    "Anticipation almost overflowing, imminent.",
  ],
];

export default function Vortex() {
  return (
    <main>
      <div className="space-y-4">
        <h1 className="font-semibold">Vortex</h1>
        <div className="space-y-4 text-sm leading-relaxed">
          {stanzas.map((stanza, i) => (
            <p key={i}>
              {stanza.map((line, j) => (
                <span key={j} className="block">
                  {line}
                </span>
              ))}
            </p>
          ))}
          <p className="text-muted-foreground">Gerard Reidy</p>
          <Image
            src="/writing/vortex.jpg"
            alt="The poem Vortex by Gerard Reidy carved into a stone slab beside an iron railing"
            width={1500}
            height={2000}
            className="w-full h-auto rounded"
          />
          <p className="text-muted-foreground">July 4, 2026</p>
        </div>
        <Link href="/writing" className="underline text-sm">
          ← back
        </Link>
      </div>
    </main>
  );
}
