const badges = [
  { icon: 'fa-rocket', label: 'Startups' },
  { icon: 'fa-building', label: 'SMEs' },
  { icon: 'fa-box-open', label: 'Product Companies' },
  { icon: 'fa-globe', label: 'Enterprises' },
];

export default function Corporate() {
  return (
    <section id="corporate">
      <div className="corporate-box reveal">
        <span className="section-label font-space" style={{ display: 'block', marginBottom: '16px' }}>
          Corporate Ready
        </span>
        <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', marginBottom: '20px' }}>
          Built for companies that move fast
        </h2>
        <p className="font-space" style={{
          color: 'var(--text-secondary)',
          fontSize: '1.05rem',
          maxWidth: '560px',
          margin: '0 auto',
          lineHeight: '1.75'
        }}>
          We work with teams of all sizes to deliver digital products
          that are ready for production — not just prototypes.
        </p>

        <div className="corp-badges">
          {badges.map((b) => (
            <div className="corp-badge font-space" key={b.label}>
              <i className={`fas ${b.icon}`} /> <span>{b.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
