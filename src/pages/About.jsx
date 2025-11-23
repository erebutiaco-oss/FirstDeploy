import React from "react";
import { Container } from "react-bootstrap";

function About({ darkMode }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100vw",
        backgroundColor: darkMode ? "#121212" : "#ffffff",
        color: darkMode ? "#f8f9fa" : "#212529",
        transition: "all 0.3s ease",
        paddingTop: "70px",
      }}
    >
      <Container fluid className="py-5 px-4 px-md-5">
        <h2 className="mb-4 text-center">About Me</h2>
        <p className="lead">
          Hello! I'm <strong>Emmie Rebutiaco</strong>, an IT student at
          <strong> Naga College Foundation, Inc.</strong> who is passionate about exploring
          new ideas, technology, and improving my coding and design skills.
        </p>
        <p>
          My interests include front-end design, user experience (UX), and creative
          web layouts. I enjoy turning ideas into interactive and attractive websites.
        </p>
        <p>
          Beyond coding, I'm a team player who enjoys collaboration, sharing knowledge,
          and continuous learning. My goal is to become a skilled web developer who
          creates meaningful and user-friendly digital experiences.
        </p>
      </Container>
    </div>
  );
}

export default About;
