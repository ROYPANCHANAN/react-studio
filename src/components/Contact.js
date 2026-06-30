import { Button, Col, Container, Form, Row } from 'react-bootstrap';
import { FiMail, FiMapPin, FiSend } from 'react-icons/fi';

function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault();
    alert('Thank you! My Studio will contact you soon.');
    event.currentTarget.reset();
  };

  return (
    <section id="contact" className="section-padding section-band">
      <Container>
        <Row className="g-5 align-items-center">
          <Col lg={5} data-aos="fade-right">
            <span className="eyebrow">Contact</span>
            <h2>Ready to shape your next digital identity?</h2>
            <p>
              Tell us what you are building. We will help turn the idea into a premium brand and web experience.
            </p>
            <div className="contact-lines">
              <span><FiMail /> hello@mystudio.design</span>
              <span><FiMapPin /> Global remote studio</span>
            </div>
          </Col>
          <Col lg={7} data-aos="fade-left">
            <Form className="glass-card contact-form" onSubmit={handleSubmit}>
              <Row className="g-3">
                <Col md={6}>
                  <Form.Control required type="text" placeholder="Your name" />
                </Col>
                <Col md={6}>
                  <Form.Control required type="email" placeholder="Email address" />
                </Col>
                <Col md={12}>
                  <Form.Control type="text" placeholder="Project type" />
                </Col>
                <Col md={12}>
                  <Form.Control required as="textarea" rows={5} placeholder="Tell us about your project" />
                </Col>
                <Col md={12}>
                  <Button className="btn-gradient w-100" type="submit">
                    Send Message <FiSend />
                  </Button>
                </Col>
              </Row>
            </Form>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Contact;
