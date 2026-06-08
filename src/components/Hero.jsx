import { useEffect, useState } from 'react';

const words = [
  'Digital Experiences',
  'Stunning Interfaces',
  'Scalable Platforms',
  'Brand Identities',
];

export default function Hero() {
  const [text, setText] = useState('');

  useEffect(() => {
    let wordIdx = 0;
    let charIdx = 0;
    let deleting = false;
    let timeout;

    function tick() {
      const word = words[wordIdx];
      if (deleting) {
        charIdx--;
        setText(word.substring(0, charIdx));
      } else {
        charIdx++;
        setText(word.substring(0, charIdx));
      }

      let speed = deleting ? 40 : 100;

      if (!deleting && charIdx === word.length) {
        speed = 2500;
        deleting = true;
      } else if (deleting && charIdx === 0) {
        deleting = false;
        wordIdx = (wordIdx + 1) % words.length;
        speed = 500;
      }

      timeout = setTimeout(tick, speed);
    }

    tick();
    return () => clearTimeout(timeout);
  }, []);

  return (
    <section id="home">
      <div className="hero-content" style={{ position: 'relative', zIndex: 1 }}>
        <div className="badge reveal font-space">
          <div className="dot"></div>
          Available for new projects
        </div>

        <h1 className="hero-title reveal delay-1">
          We Craft<br />
          <span style={{ color: 'var(--accent)' }}>{text}</span>
          <span className="cursor">|</span>
        </h1>

        <p className="hero-subtitle font-space reveal delay-2">
          A design & engineering agency that turns ambitious ideas into
          polished digital products — thoughtfully crafted, pixel by pixel.
        </p>

        <div className="hero-btns reveal delay-3">
          <a href="#contact" className="btn-primary font-space">
            Start a Project <i className="fas fa-arrow-right" style={{marginLeft: '8px', fontSize: '0.85rem'}} />
          </a>
          <a href="#services" className="btn-secondary font-space">
            Our Services
          </a>
        </div>
      </div>
    </section>
  );
}
