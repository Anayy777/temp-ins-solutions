const services = [
  { title: "Performance Monitoring", icon: "◷" },
  { title: "Data Driven Results", icon: "▥" },
  { title: "Social Media Strategy", icon: "◎" },
  { title: "Programmatic Solutions", icon: "⌘" },
  { title: "Digital Advertising", icon: "◈" },
  { title: "Workflow Automation", icon: "⤳" },
  { title: "Document Intelligence", icon: "▤" },
  { title: "Business Intelligence", icon: "⌕" },
];

function ChipRow() {
  const items = [...services, ...services];
  return (
    <div className="service-motion-track">
      {items.map((service, index) => (
        <span className="service-motion-chip" key={`${service.title}-${index}`}>
          <span aria-hidden="true">{service.icon}</span>
          {service.title}
        </span>
      ))}
    </div>
  );
}

export function ServiceMotion() {
  return (
    <section className="service-motion" aria-label="Our capabilities">
      <div className="service-motion-row"><ChipRow /></div>
    </section>
  );
}
