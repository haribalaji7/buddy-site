import { useEffect, useRef, useState } from 'react';
import Hero3D from './Hero3D';

const words = [
  'Digital Experiences',
  'Stunning Interfaces',
  'Robust Platforms',
  'Brand Identities',
];

export default function Hero() {
  const [text, setText] = useState('');
  const wrapperRef = useRef(null);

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
      <Hero3D />
      <div className="hero-content" ref={wrapperRef} style={{ position: 'relative', zIndex: 1 }}>
        <div className="badge reveal">
          <div className="dot"></div>
          Premium Creative & Tech Agency
        </div>

        <h1 className="hero-title reveal delay-1">
          We Craft <br />
          <span className="gradient-text">{text}</span>
          <span className="cursor">|</span>
        </h1>

        <p className="hero-subtitle font-space reveal delay-2">
          Elevating brands through high-end design, cutting-edge development, and
          strategic innovation. We don't just build websites — we create digital masterpieces.
        </p>

        <div className="hero-btns reveal delay-3">
          <a href="#contact" className="btn-primary">
            Start a Project <i className="fas fa-arrow-right" style={{marginLeft: '8px'}} />
          </a>
        </div>
      </div>
    </section>
  );
}
