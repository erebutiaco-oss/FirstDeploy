import React from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { Phone, Mail } from "lucide-react";

function Contact({ darkMode }) {
  return (
    <Container
      fluid
      className={`py-5 px-4 px-md-5 min-vh-100 ${
        darkMode ? "bg-dark text-light" : "bg-light text-dark"
      }`}
    >
      <Row className="justify-content-center text-center mb-5">
        <Col md={8}>
          <h1 className="fw-bold mb-3">Contact Me</h1>
          <p className="lead">
            Feel free to reach out for collaborations, project inquiries, or just to say hello!
          </p>
        </Col>
      </Row>

      {/* Contact Info Section */}
      <Row className="justify-content-center mb-5">
        <Col md={4} className="mb-3 d-flex align-items-center justify-content-center gap-3">
          <Phone size={28} />
          <div>
            <h5 className="mb-1">Call</h5>
            <p className="mb-0">0948 916 4180</p>
          </div>
        </Col>

        <Col md={4} className="mb-3 d-flex align-items-center justify-content-center gap-3">
          <Mail size={28} />
          <div>
            <h5 className="mb-1">Email</h5>
            <p className="mb-0">emmierebutiaco@gmail.com</p>
          </div>
        </Col>
      </Row>

      {/* Contact Form */}
      <Row className="justify-content-center">
        <Col md={8}>
          <Form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Message sent successfully!");
            }}
            className={`p-4 rounded shadow ${darkMode ? "bg-secondary" : "bg-white"}`}
          >
            <Form.Group className="mb-3" controlId="formName">
              <Form.Label>Name</Form.Label>
              <Form.Control type="text" placeholder="Enter your name" required />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formEmail">
              <Form.Label>Email</Form.Label>
              <Form.Control type="email" placeholder="Enter your email" required />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formMessage">
              <Form.Label>Message</Form.Label>
              <Form.Control as="textarea" rows={4} placeholder="Type your message..." required />
            </Form.Group>

            <div className="text-center">
              <Button variant={darkMode ? "light" : "dark"} type="submit">
                Send Message
              </Button>
            </div>
          </Form>
        </Col>
      </Row>
    </Container>
  );
}

export default Contact;
