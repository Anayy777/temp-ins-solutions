import Image from "next/image";
import { partners } from "@/lib/site";

type Partner = (typeof partners)[number];

/** The second pass is a visual duplicate that makes the loop seamless. */
function Track({ items, clone }: { items: readonly Partner[]; clone?: boolean }) {
  return (
    <ul className="partner-track" aria-hidden={clone || undefined}>
      {items.map((partner) => {
        const { name, file, scale } = partner;
        const alt = clone ? "" : name;
        const image = {
          width: 260,
          height: 110,
          sizes: "150px",
          // The rows keep moving, so off-screen logos must not pop in late.
          loading: "eager",
        } as const;
        return (
          <li
            className="partner-logo"
            key={file}
            style={{ "--s": scale } as React.CSSProperties}
          >
            {"dark" in partner ? (
              <>
                <Image
                  className="logo-light"
                  src={`/partners/${file}.png`}
                  alt={alt}
                  {...image}
                />
                <Image
                  className="logo-dark"
                  src={`/partners/dark/${file}.png`}
                  alt={alt}
                  {...image}
                />
              </>
            ) : (
              <Image src={`/partners/${file}.png`} alt={alt} {...image} />
            )}
          </li>
        );
      })}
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
      <div className="partner-sky" aria-hidden="true">
        <i /><i /><i /><i /><i /><i />
      </div>
      <div className="container partner-heading">
        <div>
          <h2 className="eyebrow" id="partners-title">
            Our network
          </h2>
          <p className="partner-title">
            Organizations and platforms we <em>work alongside.</em>
          </p>
        </div>
      </div>
      <div className="partner-marquee">
        <div className="partner-wire" aria-hidden="true" />
        <Row items={upper} />
        <Row items={lower} reverse />
      </div>
    </section>
  );
}
