import React from "react";
import { NavLink } from "react-router-dom";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import Container from "react-bootstrap/Container";
import "./NavMenu.css";

export const NavMenu = () => (
  <Navbar bg="dark" variant="dark" expand="lg" fixed="top">
    <Container fluid>
      <Navbar.Brand href="/">.NET + React</Navbar.Brand>
      <Navbar.Toggle aria-controls="basic-navbar-nav" />
      <Navbar.Collapse id="basic-navbar-nav">
        <Nav className="me-auto">
          <Nav.Link as={NavLink} to="/d3">D3</Nav.Link>
          <Nav.Link as={NavLink} to="/">Home</Nav.Link>
          <Nav.Link as={NavLink} to="/video">Our Backyard</Nav.Link>
          <Nav.Link as={NavLink} to="/resume">A Resume</Nav.Link>
        </Nav>
      </Navbar.Collapse>
    </Container>
  </Navbar>
);
