import { ContactForm } from "@/components/contact-form";
import { company } from "@/lib/site";

export function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div className="container contact-layout">
        <div>
          <span className="eyebrow">Let’s connect</span>
          <h2>
            What’s your <em>next possibility?</em>
          </h2>
          <p>Tell us what you have in mind. Let’s find the right way forward, together.</p>
          <div className="contact-details">
            <a href={`mailto:${company.email}`}>
              <span>Write to us</span>
              <strong>{company.email}</strong>
            </a>
            <a href={`tel:${company.telephone}`}>
              <span>Give us a call</span>
              <strong>{company.phone}</strong>
            </a>
            <div>
              <span>Find us in</span>
              <strong>{company.locations}</strong>
            </div>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
