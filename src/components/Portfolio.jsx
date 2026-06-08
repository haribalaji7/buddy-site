const projects = [
  {
    icon: 'fa-chart-network',
    tag: 'Web Platform',
    title: 'FinTech Dashboard Analytics',
    desc: 'A comprehensive analytics dashboard for a leading finance startup featuring real-time data visualization.',
  },
  {
    icon: 'fa-mobile-screen',
    tag: 'Mobile App',
    title: 'Health Tracker Pro',
    desc: 'Cross-platform wellness application with real-time biometric syncing and AI-driven insights.',
  },
  {
    icon: 'fa-shop',
    tag: 'E-Commerce',
    title: 'Luxe Fashion House',
    desc: 'High-end headless commerce experience designed for a premium international clothing brand.',
  },
  {
    icon: 'fa-robot',
    tag: 'SaaS Platform',
    title: 'Generative AI Workspace',
    desc: 'Complete UI/UX redesign and comprehensive design system for a powerful generative AI toolkit.',
  },
];

export default function Portfolio() {
  return (
    <section id="work">
      <div className="section-header reveal">
        <h2 className="section-title">
          Selected <span className="gradient-text">Work</span>
        </h2>
        <p className="section-subtitle font-space">
          A showcase of our premium digital craftsmanship and recent client
          success stories.
        </p>
      </div>

      <div className="portfolio-grid">
        {projects.map((p, i) => (
          <div
            className={`portfolio-card reveal delay-${(i % 2) + 1}`}
            key={p.title}
          >
            <div className="portfolio-img">
              <i className={`fas ${p.icon}`} />
            </div>
            <div className="portfolio-info">
              <span className="portfolio-tag font-space">{p.tag}</span>
              <h3>{p.title}</h3>
              <p className="font-space">{p.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
