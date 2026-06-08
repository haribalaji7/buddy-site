import { useState } from 'react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.target);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      subject: formData.get('subject'),
      message: formData.get('message')
    };

    try {
      const response = await fetch('http://localhost:5000/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
        e.target.reset();
      } else {
        console.error('Failed to send message');
        alert('Failed to send message. Please try again.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred while sending the message.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact">
      <div className="section-header reveal">
        <span className="section-label font-space">Contact</span>
        <h2 className="section-title">
          Get in Touch
        </h2>
        <p className="section-subtitle font-space">
          Have a project in mind? We'd love to hear about it.
        </p>
      </div>

      <div className="contact-container reveal">
        <div className="contact-info">
          <h3>Let's talk</h3>
          <p className="font-space" style={{ color: 'var(--text-secondary)', lineHeight: '1.75' }}>
            Whether you have a clear vision or just a rough idea, drop us a line
            and we'll figure it out together.
          </p>

          <div className="social-links">
            <a href="mailto:haribalajiox@gmail.com" className="social-link font-space">
              <i className="fas fa-envelope" />
              <span>haribalajiox@gmail.com</span>
            </a>
            <a href="mailto:lalithprabu1@gmail.com" className="social-link font-space">
              <i className="fas fa-envelope" />
              <span>lalithprabu1@gmail.com</span>
            </a>
            <a href="https://www.linkedin.com/in/lalith-prabu-802638332" target="_blank" rel="noreferrer" className="social-link font-space">
              <i className="fab fa-linkedin" />
              <span>Lalith Prabu</span>
            </a>
            <a href="https://wa.me/916374746651" target="_blank" rel="noreferrer" className="social-link font-space">
              <i className="fab fa-whatsapp" />
              <span>+91 63747 46651</span>
            </a>
            <a href="https://wa.me/919344734456" target="_blank" rel="noreferrer" className="social-link font-space">
              <i className="fab fa-whatsapp" />
              <span>+91 93447 34456</span>
            </a>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <input type="text" name="name" placeholder="Your Name" required />
            </div>
            <div className="form-group">
              <input type="email" name="email" placeholder="Your Email" required />
            </div>
          </div>
          <div className="form-group">
              <input type="text" name="subject" placeholder="Subject" required />
          </div>
          <div className="form-group">
              <textarea name="message" placeholder="Tell us about your project..." required />
          </div>
          <button type="submit" className="submit-btn font-space" disabled={isSubmitting}>
            {isSubmitting ? (
              <>Sending... <i className="fas fa-spinner fa-spin" /></>
            ) : submitted ? (
              <>Sent! <i className="fas fa-check" /></>
            ) : (
              <>Send Message <i className="fas fa-arrow-right" /></>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
