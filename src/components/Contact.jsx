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
        <h2 className="section-title">
          Let's <span className="gradient-text">Collaborate</span>
        </h2>
        <p className="section-subtitle font-space">
          Ready to elevate your digital presence? Reach out to us and let's
          build something extraordinary together.
        </p>
      </div>

      <div className="contact-container reveal">
        <div className="contact-info">
          <h3>Get In Touch</h3>
          <p className="font-space">
            Whether you have a clear vision or just a rough idea, we're here to
            help you bring it to life. Drop us a message.
          </p>

          <div className="social-links">
            <a href="mailto:haribalajiox@gmail.com" className="social-link">
              <i className="fas fa-envelope" />
              <span className="font-space">haribalajiox@gmail.com</span>
            </a>
            <a href="mailto:lalithprabu1@gmail.com" className="social-link">
              <i className="fas fa-envelope" />
              <span className="font-space">lalithprabu1@gmail.com</span>
            </a>
            <a href="https://www.linkedin.com/in/lalith-prabu-802638332" target="_blank" rel="noreferrer" className="social-link">
              <i className="fab fa-linkedin" />
              <span className="font-space">Lalith Prabu</span>
            </a>
            <a href="https://wa.me/916374746651" target="_blank" rel="noreferrer" className="social-link">
              <i className="fab fa-whatsapp" />
              <span className="font-space">+91 63747 46651</span>
            </a>
            <a href="https://wa.me/919344734456" target="_blank" rel="noreferrer" className="social-link">
              <i className="fab fa-whatsapp" />
              <span className="font-space">+91 93447 34456</span>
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
              <input type="text" name="subject" placeholder="Project Subject" required />
          </div>
          <div className="form-group">
              <textarea name="message" placeholder="Tell us about your project vision..." required />
          </div>
          <button type="submit" className="submit-btn font-space" disabled={isSubmitting}>
            {isSubmitting ? (
              <>Sending... <i className="fas fa-spinner fa-spin" /></>
            ) : submitted ? (
              <>Message Sent! <i className="fas fa-check" /></>
            ) : (
              <>Send Request <i className="fas fa-paper-plane" /></>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
