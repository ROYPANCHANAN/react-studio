import { Col, Container, Row } from 'react-bootstrap';
import { FiActivity, FiShield, FiTarget } from 'react-icons/fi';

const reasons = [
  {
    icon: <FiTarget />,
    title: 'Strategy first',
    text: 'We turn fuzzy goals into sharp positioning, clean journeys, and measurable creative decisions.'
  },
  {
    icon: <FiActivity />,
    title: 'Fluid execution',
    text: 'Lean systems, reusable components, and rapid iteration keep your launch moving with momentum.'
  },
  {
    icon: <FiShield />,
    title: 'Premium polish',
    text: 'Every detail is tuned for trust, depth, responsiveness, and a memorable first impression.'
  }
];

function WhyChooseUs() {
  return (
    <section id="why-us" className="section-padding section-band">
      <Container>
        <Row className="align-items-center g-5">
          <Col lg={5} data-aos="fade-right">
            <span className="eyebrow">Why choose us</span>
            <h2>Built for brands that want the future to feel effortless.</h2>
            <p>
              Our process connects strategic thinking with refined production so every pixel has a reason to exist.
            </p>
          </Col>
          <Col lg={7}>
            <Row className="g-4">
              {reasons.map((reason, index) => (
                <Col md={4} key={reason.title} data-aos="fade-up" data-aos-delay={index * 100}>
                  <div className="glass-card reason-card">
                    <div className="icon-bubble">{reason.icon}</div>
                    <h3>{reason.title}</h3>
                    <p>{reason.text}</p>
                  </div>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default WhyChooseUs;
