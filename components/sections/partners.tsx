import Image from "next/image";
import { partners } from "@/lib/site";

export function Partners() {
  return (
    <section className="partners-section" aria-labelledby="partners-title">
      <div className="container">
        <div className="partner-heading">
          <h2 className="eyebrow" id="partners-title">
            Our network
          </h2>
          <span>Organizations and platforms we work alongside.</span>
        </div>
        <ul className="partner-grid">
          {partners.map(([name, file]) => (
            <li className="partner-logo" key={file}>
              <Image
                src={`/partners/${file}.png`}
                alt={name}
                width={260}
                height={110}
                sizes="(max-width: 600px) 110px, 150px"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
