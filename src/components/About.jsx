export default function About() {
  return (
    <section id="about">
      <div className="section-header reveal">
        <span className="section-label font-space">Who We Are</span>
        <h2 className="section-title">
          Meet Buddy
        </h2>
        <p className="section-subtitle font-space">
          A small team with big ambitions — designing and building digital
          products that actually work.
        </p>
      </div>

      <div className="about-grid">
        <div className="about-text reveal">
          <h3>We build things<br />that matter.</h3>
          <p className="font-space">
            Buddy started with a simple idea: great design and solid engineering
            shouldn't be exclusive to big budgets. We bring that same quality to
            every project, big or small.
          </p>
          <p className="font-space">
            We specialize in websites, web apps, mobile apps, and brand identity.
            Our focus is on clarity, usability, and results — nothing more,
            nothing less.
          </p>
        </div>

        <div className="founders reveal delay-2">
          <div className="founder-card">
            <div className="founder-avatar">A</div>
            <div className="founder-info">
              <h4>S G L Alith Prabu</h4>
              <p>Founder</p>
              <span className="font-space" style={{color: 'var(--text-secondary)', fontSize: '0.85rem'}}>Design & Strategy</span>
            </div>
          </div>

          <div className="founder-card">
            <div className="founder-avatar">H</div>
            <div className="founder-info">
              <h4>V Hari Balaji</h4>
              <p>Founder</p>
              <span className="font-space" style={{color: 'var(--text-secondary)', fontSize: '0.85rem'}}>Development & Architecture</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
