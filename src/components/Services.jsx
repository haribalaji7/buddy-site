const services = [
  {
    icon: 'fa-wand-magic-sparkles',
    title: 'UI/UX Design',
    desc: 'Clean wireframes, Figma prototypes, and design systems that prioritize usability and clarity.',
  },
  {
    icon: 'fa-code',
    title: 'Web Development',
    desc: 'Fast, responsive websites and web apps built with modern tools like React, Next.js, and Vite.',
  },
  {
    icon: 'fa-mobile-screen',
    title: 'Mobile Apps',
    desc: 'Cross-platform iOS and Android apps with smooth performance and intuitive interfaces.',
  },
  {
    icon: 'fa-chart-pie',
    title: 'Digital Marketing',
    desc: 'SEO, social media, and ad campaigns grounded in real data — not guesswork.',
  },
  {
    icon: 'fa-server',
    title: 'Backend Systems',
    desc: 'Reliable APIs and databases designed to scale with your business.',
  },
  {
    icon: 'fa-briefcase',
    title: 'Corporate Projects',
    desc: 'End-to-end execution for complex projects — we integrate with your team seamlessly.',
  },
];

export default function Services() {
  return (
    <section id="services">
      <div className="section-header reveal">
        <span className="section-label font-space">Our Expertise</span>
        <h2 className="section-title">
          What We Do
        </h2>
        <p className="section-subtitle font-space">
          Straightforward digital solutions — designed with care,
          built with precision.
        </p>
      </div>

      <div className="services-grid">
        {services.map((s, i) => (
          <div
            className={`service-card reveal delay-${(i % 3) + 1}`}
            key={s.title}
          >
            <div className="service-icon">
              <i className={`fas ${s.icon}`} />
            </div>
            <h3>{s.title}</h3>
            <p className="font-space">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
