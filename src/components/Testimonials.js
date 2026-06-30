import { Col, Container, Row } from 'react-bootstrap';
import { FiStar } from 'react-icons/fi';

const testimonials = [
  {
    quote: 'My Studio made our launch feel cinematic, focused, and instantly credible. The design quality was a clear step up.',
    name: 'Maya Chen',
    role: 'Founder, Lumio'
  },
  {
    quote: 'They translated a complex product into a brand and site people understood in seconds. Fast, thoughtful, premium.',
    name: 'Arjun Mehta',
    role: 'CEO, Northstar AI'
  },
  {
    quote: 'The team brought taste and structure at the same time. Our new identity finally matches the ambition of the company.',
    name: 'Elena Brooks',
    role: 'Marketing Director, Vanta Labs'
  }
];

function Testimonials() {
  return (
    <section className="section-padding">
      <Container>
        <div className="section-heading" data-aos="fade-up">
          <span className="eyebrow">Testimonials</span>
          <h2>Trusted by teams building what comes next.</h2>
        </div>
        <Row className="g-4">
          {testimonials.map((item, index) => (
            <Col md={6} lg={4} key={item.name} data-aos="fade-up" data-aos-delay={index * 100}>
              <div className="glass-card testimonial-card">
                <div className="stars">
                  <FiStar /><FiStar /><FiStar /><FiStar /><FiStar />
                </div>
                <p>"{item.quote}"</p>
                <h3>{item.name}</h3>
                <span>{item.role}</span>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Testimonials;
