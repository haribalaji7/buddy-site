export default function About() {
  return (
    <section id="about">
      <div className="section-header reveal">
        <h2 className="section-title">
          Who is <span className="gradient-text">Buddy</span>
        </h2>
        <p className="section-subtitle font-space">
          A passionate creative tech agency delivering premium digital solutions for
          the modern web.
        </p>
      </div>

      <div className="about-grid">
        <div className="about-text reveal">
          <h3>We Build. We Design. We Deliver.</h3>
          <p className="font-space">
            Buddy was forged with a singular vision: to bridge the gap between
            stunning aesthetic design and robust technical functionality. We
            believe that every digital touchpoint should leave a lasting
            impression.
          </p>
          <p className="font-space">
            As a premium creative tech agency, we specialize in crafting bespoke
            websites, intuitive applications, and cohesive brand identities that
            not only look exceptional but perform flawlessly under the hood.
          </p>
        </div>

        <div className="founders reveal delay-2">
          <div className="founder-card">
            <div className="founder-avatar">A</div>
            <div className="founder-info">
              <h4>S G L Alith Prabu</h4>
              <p>Founder</p>
              <span className="font-space" style={{color: 'var(--text-secondary)', fontSize: '0.9rem'}}>Visionary Designer & Strategist</span>
            </div>
          </div>

          <div className="founder-card">
            <div className="founder-avatar">H</div>
            <div className="founder-info">
              <h4>V Hari Balaji</h4>
              <p>Founder</p>
              <span className="font-space" style={{color: 'var(--text-secondary)', fontSize: '0.9rem'}}>Lead Developer & Tech Architect</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
