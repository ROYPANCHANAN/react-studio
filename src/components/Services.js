import { Col, Container, Row } from 'react-bootstrap';
import { FiBox, FiCode, FiLayers, FiZap } from 'react-icons/fi';

const services = [
  {
    icon: <FiLayers />,
    title: 'Brand Identity',
    text: 'Premium logos, systems, typography, and visual worlds with a memorable strategic core.'
  },
  {
    icon: <FiCode />,
    title: 'Web Experiences',
    text: 'Responsive websites and landing pages built for polish, speed, and conversion.'
  },
  {
    icon: <FiZap />,
    title: 'AI Campaigns',
    text: 'Futuristic launch visuals, content systems, and creative automation for modern teams.'
  },
  {
    icon: <FiBox />,
    title: 'Product Design',
    text: 'Interface concepts, prototypes, and design systems for digital products that feel refined.'
  }
];

function Services() {
  return (
    <section id="services" className="section-padding section-band">
      <Container>
        <div className="section-heading" data-aos="fade-up">
          <span className="eyebrow">Services</span>
          <h2>Everything your next digital presence needs.</h2>
        </div>
        <Row className="g-4">
          {services.map((service, index) => (
            <Col md={6} lg={3} key={service.title} data-aos="fade-up" data-aos-delay={index * 80}>
              <div className="glass-card service-card">
                <div className="icon-bubble">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Services;
