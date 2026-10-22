import Image from "next/image";
import { partners } from "@/lib/site";

type Partner = (typeof partners)[number];

/** The second pass is a visual duplicate that makes the loop seamless. */
function Track({ items, clone }: { items: readonly Partner[]; clone?: boolean }) {
  return (
    <ul className="partner-track" aria-hidden={clone || undefined}>
      {items.map(({ name, file, scale }) => (
        <li
          className="partner-logo"
          key={file}
          style={{ "--s": scale } as React.CSSProperties}
        >
          <Image
            src={`/partners/${file}.png`}
            alt={clone ? "" : name}
            width={260}
            height={110}
            sizes="150px"
            /* The rows keep moving, so off-screen logos must not pop in late. */
            loading="eager"
          />
        </li>
      ))}
    </ul>
  );
}

/**
 * Each pass travels its own width before the next one takes its place, so the
 * row needs enough passes to still cover the widest screens mid-cycle.
 * Three covers past 3600px; more only makes the animated row wider than
 * browsers can rasterise in one go, which is what made it blink.
 */
const PASSES = 3;

function Row({
  items,
  reverse,
}: {
  items: readonly Partner[];
  reverse?: boolean;
}) {
  return (
    <div className={`partner-row ${reverse ? "is-reverse" : ""}`}>
      {Array.from({ length: PASSES }, (_, i) => (
        <Track key={i} items={items} clone={i > 0} />
      ))}
    </div>
  );
}

export function Partners() {
  // Half the partners travel left, the other half right.
  const half = Math.ceil(partners.length / 2);
  const upper = partners.slice(0, half);
  const lower = partners.slice(half);

  return (
    <section className="partners-section" aria-labelledby="partners-title">
      <div className="container partner-heading">
        <h2 className="eyebrow" id="partners-title">
          Our network
        </h2>
        <span>Organizations and platforms we work alongside.</span>
      </div>
      <div className="partner-marquee">
        <Row items={upper} />
        <Row items={lower} reverse />
      </div>
    </section>
  );
}
