import { Container } from 'react-bootstrap';
import { FiAperture, FiDribbble, FiGithub, FiInstagram, FiLinkedin } from 'react-icons/fi';

function Footer() {
  return (
    <footer className="footer">
      <Container>
        <div className="footer-inner">
          <div>
            <a href="#home" className="brand-mark">
              <span className="brand-icon"><FiAperture /></span>
              My Studio
            </a>
            <p>Premium creative direction, branding, and AI-ready digital experiences.</p>
          </div>
          <div className="footer-links">
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#portfolio">Work</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="social-links">
            <a href="#home" aria-label="Instagram"><FiInstagram /></a>
            <a href="#home" aria-label="LinkedIn"><FiLinkedin /></a>
            <a href="#home" aria-label="Dribbble"><FiDribbble /></a>
            <a href="#home" aria-label="GitHub"><FiGithub /></a>
          </div>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
