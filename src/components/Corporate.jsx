const badges = [
  { icon: 'fa-rocket', label: 'Tech Startups' },
  { icon: 'fa-building', label: 'Corporate SMEs' },
  { icon: 'fa-box-open', label: 'Product Companies' },
  { icon: 'fa-globe', label: 'Global Enterprises' },
];

export default function Corporate() {
  return (
    <section id="corporate">
      <div className="corporate-box reveal">
        <h2>
          Built for <span className="gradient-text">Forward-Thinking</span> Companies
        </h2>
        <div className="corporate-highlight font-space" style={{
          background: 'rgba(255,255,255,0.05)',
          padding: '30px',
          borderRadius: '20px',
          borderLeft: '4px solid var(--accent-1)',
          fontSize: '1.25rem',
          maxWidth: '800px',
          margin: '0 auto',
          boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
          lineHeight: '1.8'
        }}>
          Buddy is equipped to handle complex corporate project work. We
          seamlessly integrate with your team to deliver enterprise-grade
          digital products that scale.
        </div>

        <div className="corp-badges">
          {badges.map((b) => (
            <div className="corp-badge" key={b.label}>
              <i className={`fas ${b.icon}`} /> <span className="font-space">{b.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
