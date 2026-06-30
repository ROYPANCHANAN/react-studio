import { Button, Col, Container, Row } from 'react-bootstrap';
import { FiArrowRight, FiPlayCircle } from "react-icons/fi";
import { FaRobot, FaBrain, FaCode, FaRocket } from "react-icons/fa";
import './Hero.css';


function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-bg" />
      <Container className="hero-content">
        <Row className="align-items-center">
          <Col lg={7} data-aos="fade-up">
            <span className="eyebrow">AI powered creative studio</span>
            <h1>Designing intelligent brands for tomorrow.</h1>
            <p className="hero-copy">
              My Studio blends strategy, visual design, and smart digital systems to craft premium experiences that feel alive across every screen.
            </p>
            <div className="hero-actions">
              <Button href="#contact" className="btn-gradient">
                Start a Project <FiArrowRight />
              </Button>
              <Button href="#portfolio" variant="outline-light" className="btn-glass">
                <FiPlayCircle /> View Work
              </Button>
            </div>
          </Col>
          <Col lg={5} className="mt-5 mt-lg-0" data-aos="zoom-in" data-aos-delay="150">
            <div className="hero-panel glass-card">
              <div className="panel-status">
                <span />
                Live creative engine
              </div>
              <div className="signal-grid">
                <div>
                  <FaRobot/>
                </div>

                <div>
                  <FaBrain/>
                </div>

                <div>
                  <FaCode/>
                </div>

                <div>
                  <FaRocket/>
                </div>
              </div>
              <div className="metric-row">
                <strong>98%</strong>
                <span>brand clarity score</span>
              </div>
              <div className="metric-row">
                <strong>3.8x</strong>
                <span>faster launch cycles</span>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Hero;
