export default function Footer() {
  return (
    <footer>
      <div className="footer-content reveal">
        <a href="#home" className="footer-logo">
          Bud<span>dy</span>
        </a>
        <p className="footer-tagline font-space">Design & engineering, done right.</p>

        <div className="footer-social">
          <a href="#" aria-label="LinkedIn"><i className="fab fa-linkedin-in" /></a>
          <a href="#" aria-label="Twitter"><i className="fab fa-twitter" /></a>
          <a href="#" aria-label="Instagram"><i className="fab fa-instagram" /></a>
        </div>
      </div>
      <p className="copyright reveal font-space">&copy; 2026 Buddy. All rights reserved.</p>
    </footer>
  );
}
