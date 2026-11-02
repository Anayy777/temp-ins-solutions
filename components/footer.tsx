import Image from "next/image";
import { ProductLink } from "@/components/product-selection";
import { SocialIcon } from "@/components/social-icon";
import { orderedProducts } from "@/lib/product-order";
import { company, policies, socials } from "@/lib/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <a className="footer-brand" href="#home">
          <Image
            className="logo-light"
            src="/media/logo.png"
            width={1086}
            height={309}
            alt="Insight Buzz, back to top"
          />
          <Image
            className="logo-dark"
            src="/media/logo-dark.png"
            width={1086}
            height={309}
            alt="Insight Buzz, back to top"
          />
        </a>
        <div className="footer-columns">
          <div>
            <h2>Quick Links</h2>
            <a href="#about">About Insight Buzz</a>
            <a href="#why-us">Why us</a>
            <a href="#solutions">Solutions</a>
            <a href="#contact">Contact us</a>
          </div>
          <div>
            <h2>Legal</h2>
            {policies.map(([label, href]) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer">
                {label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </div>
          <div>
            <h2>Services</h2>
            {orderedProducts(null).map((item) => (
              <ProductLink key={item.id} id={item.id}>
                {item.category}
              </ProductLink>
            ))}
          </div>
          <div>
            <h2>Connect Us</h2>
            <p>{company.locations}</p>
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <a href={`tel:${company.telephone}`}>{company.phone}</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {company.copyrightYear} Insight Buzz. All rights reserved.
          </span>
          <ul className="socials" aria-label="Insight Buzz on social media">
            {socials.map(({ name, href }) => (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label={`Insight Buzz on ${name} (opens in a new tab)`}
                  title={name}
                >
                  <SocialIcon name={name} />
                </a>
              </li>
            ))}
          </ul>
          <a href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
