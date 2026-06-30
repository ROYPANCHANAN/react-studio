import { Col, Container, Row } from 'react-bootstrap';
import { FiArrowUpRight } from 'react-icons/fi';

const projects = [
  {
    image: '/images/design.jpg',
    title: 'Neural Design Lab',
    type: 'Creative Direction'
  },
  {
    image: '/images/branding.jpg',
    title: 'Astra Brand System',
    type: 'Identity Design'
  },
  {
    image: '/images/web.jpg',
    title: 'Orbit Web Platform',
    type: 'Web Experience'
  }
];

function Portfolio() {
  return (
    <section id="portfolio" className="section-padding">
      <Container>
        <div className="section-heading" data-aos="fade-up">
          <span className="eyebrow">Portfolio</span>
          <h2>Selected work with high-signal visual impact.</h2>
        </div>
        <Row className="g-4">
          {projects.map((project, index) => (
            <Col md={6} lg={4} key={project.title} data-aos="fade-up" data-aos-delay={index * 100}>
              <article className="portfolio-card">
                <img src={project.image} alt={project.title} />
                <div className="portfolio-overlay">
                  <span>{project.type}</span>
                  <h3>{project.title}</h3>
                  <FiArrowUpRight />
                </div>
              </article>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Portfolio;
