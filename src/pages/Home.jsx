import React from "react";
import { Container, Row, Col, Card, Image, Badge } from "react-bootstrap";

function Home({ darkMode }) {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning ☀️";
    else if (hour < 18) return "Good afternoon 🌤️";
    else return "Good evening 🌙";
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100vw",
        backgroundColor: darkMode ? "#121212" : "#ffffff",
        color: darkMode ? "#f8f9fa" : "#212529",
        transition: "all 0.3s ease",
        overflowX: "hidden",
        paddingTop: "70px",
      }}
    >
      <Container className="py-5 text-center text-md-start">
        <Row className="align-items-center">
          <Col md={6}>
            <h1>{getGreeting()}!</h1>
            <h2>
              I'm <span style={{ color: "#0d6efd" }}>Emmie Rebutiaco</span>
            </h2>
            <p className="lead mt-3">
              An IT student from <strong>Naga College Foundation, Inc.</strong>{" "}
              who loves exploring new technologies and creating interactive web
              experiences.
            </p>
            <p>Let's collaborate and build something amazing together 🚀</p>
          </Col>

          <Col md={6} className="text-center mt-4 mt-md-0">
            <Image
              src="/profilepic.jpg"
              alt="Profile"
              roundedCircle
              width="200"
              className="shadow"
            />
          </Col>
        </Row>

        <hr className="my-5" />

        <h3 className="text-center mb-4">My Projects</h3>
        <Row className="justify-content-center">
          <Col lg={4} md={6} sm={12} className="mb-4">
            <Card
              className="h-100 shadow-sm"
              style={{
                backgroundColor: darkMode ? "#1e1e1e" : "#f8f9fa",
                color: darkMode ? "#f8f9fa" : "#212529",
                border: "1px solid var(--bs-border-color)",
                transition: "all 0.3s ease",
              }}
            >
              <Card.Body>
                <Card.Title>🧠 Sigma Solve</Card.Title>
                <Card.Text>
                  A smart platform that helps students practice problem-solving
                  and critical thinking through interactive challenges.
                </Card.Text>
                <Badge bg="info" text="dark">HTML</Badge>{" "}
                <Badge bg="info" text="dark">CSS</Badge>{" "}
                <Badge bg="info" text="dark">JavaScript</Badge>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={4} md={6} sm={12} className="mb-4">
            <Card
              className="h-100 shadow-sm"
              style={{
                backgroundColor: darkMode ? "#1e1e1e" : "#f8f9fa",
                color: darkMode ? "#f8f9fa" : "#212529",
                border: "1px solid var(--bs-border-color)",
                transition: "all 0.3s ease",
              }}
            >
              <Card.Body>
                <Card.Title>💻 Portfolio Website</Card.Title>
                <Card.Text>
                  Personal portfolio showcasing my skills, projects, and
                  experience.
                </Card.Text>
                <Badge bg="info" text="dark">React</Badge>{" "}
                <Badge bg="info" text="dark">Bootstrap</Badge>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Home;
