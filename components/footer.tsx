import Image from "next/image";
import { company, policies, solutions } from "@/lib/site";
export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <a className="footer-brand" href="#home">
          <Image
            src="/media/logo.png"
            width={1086}
            height={309}
            alt="Insight Buzz home"
          />
        </a>
        <div className="footer-columns">
          <div>
            <h3>Quick Links</h3>
            <a href="#solutions">What we serve</a>
            <a href="#about">About Insight Buzz</a>
            <a href="#products">Our products</a>
            <a href="#contact">Contact us</a>
          </div>
          <div>
            <h3>Security</h3>
            {policies.map(([label, href]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </div>
          <div>
            <h3>Services</h3>
            {[...solutions].reverse().map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.category}
              </a>
            ))}
          </div>
          <div>
            <h3>Connect Us</h3>
            <p>{company.locations}</p>
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <a href={`tel:${company.telephone}`}>{company.phone}</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {company.copyrightYear} Insight Buzz. All rights reserved.
          </span>
          <a
            href={company.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            aria-label="Insight Buzz on LinkedIn (opens in a new tab)"
          >
            <strong>in</strong>
            <span>LinkedIn ↗</span>
          </a>
          <a href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
