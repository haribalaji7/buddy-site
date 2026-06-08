const services = [
  {
    icon: 'fa-wand-magic-sparkles',
    title: 'UI/UX Design',
    desc: 'Bespoke wireframing, high-fidelity Figma prototypes, and scalable design systems built for seamless user experiences.',
  },
  {
    icon: 'fa-code',
    title: 'Web Development',
    desc: 'Custom high-performance web applications, animated landing pages, and interactive portfolios crafted with React & Vite.',
  },
  {
    icon: 'fa-mobile-screen',
    title: 'Mobile App Dev',
    desc: 'Cross-platform iOS and Android applications delivering native-like performance and intuitive interfaces.',
  },
  {
    icon: 'fa-chart-pie',
    title: 'Digital Marketing',
    desc: 'Data-driven SEO, engaging social media campaigns, targeted paid ads, and comprehensive brand strategy.',
  },
  {
    icon: 'fa-server',
    title: 'Backend Systems',
    desc: 'Robust, scalable APIs and database architectures ensuring your digital product runs flawlessly under heavy load.',
  },
  {
    icon: 'fa-briefcase',
    title: 'Corporate Project Work',
    desc: 'End-to-end execution of complex corporate projects, seamlessly integrating with enterprise teams to build products that scale.',
  },
];

export default function Services() {
  return (
    <section id="services">
      <div className="section-header reveal">
        <h2 className="section-title">
          Our <span className="gradient-text">Expertise</span>
        </h2>
        <p className="section-subtitle font-space">
          End-to-end digital solutions meticulously crafted to elevate your business and
          outshine the competition.
        </p>
      </div>

      <div className="services-grid">
        {services.map((s, i) => (
          <div
            className={`service-card reveal delay-${(i % 3) + 1}`}
            key={s.title}
          >
            <i className={`fas ${s.icon} service-icon`} />
            <h3>{s.title}</h3>
            <p className="font-space">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
