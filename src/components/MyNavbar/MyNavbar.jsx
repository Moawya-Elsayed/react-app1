import React from "react";
import { Navbar, Container, Nav } from "react-bootstrap";
import { NavLink } from "react-router-dom";

export default function MyNavbar() {
  return (
    <Navbar expand="lg" className="Nav py-4">
      <Container>
        <Navbar.Brand as={NavLink} to="/" className="start text-white fs-2 fw-bold">
          START FRAMEWORK
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto fw-bold gap-3">
            <Nav.Link as={NavLink} to="/about">
              ABOUT
            </Nav.Link>
            <Nav.Link as={NavLink} to="/portfolio">
              PORTFOLIO
            </Nav.Link>
            <Nav.Link as={NavLink} to="/contact">
              CONTACT
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
