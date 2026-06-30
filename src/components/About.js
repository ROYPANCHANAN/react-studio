import { Col, Container, Row } from 'react-bootstrap';
import { FiCpu, FiPenTool } from 'react-icons/fi';

function About() {
  return (
    <section id="about" className="section-padding">
      <Container>
        <Row className="align-items-center g-4">
          <Col lg={6} data-aos="fade-right">
            <span className="eyebrow">About studio</span>
            <h2>Creative direction with a sharper digital brain.</h2>
            <p>
              We are a strategy-led digital agency building premium identities, immersive websites, and AI-ready product experiences for ambitious brands.
            </p>
            <p>
              Every project is shaped around clarity, speed, and emotional pull, from the first concept to the final launch.
            </p>
          </Col>
          <Col lg={6} data-aos="fade-left">
            <div className="about-grid">
              <div className="glass-card feature-card">
                <FiPenTool />
                <h3>Design Systems</h3>
                <p>Distinctive visual languages that scale cleanly across campaigns, apps, and product teams.</p>
              </div>
              <div className="glass-card feature-card">
                <FiCpu />
                <h3>AI Workflows</h3>
                <p>Smart creative processes that help brands prototype faster without losing craft.</p>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default About;
