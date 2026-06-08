import { useEffect } from 'react';
import ParticleCanvas from './components/ParticleCanvas';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Stats from './components/Stats';
import Corporate from './components/Corporate';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  /* Scroll-reveal with Intersection Observer */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  /* Re-observe after each render (new elements from components) */
  useEffect(() => {
    const timeout = setTimeout(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('active');
            }
          });
        },
        { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
      );

      document.querySelectorAll('.reveal:not(.active)').forEach((el) =>
        observer.observe(el)
      );

      return () => observer.disconnect();
    }, 100);

    return () => clearTimeout(timeout);
  });

  return (
    <>
      <ParticleCanvas />
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Stats />
      <Corporate />
      <Contact />
      <Footer />
    </>
  );
}
