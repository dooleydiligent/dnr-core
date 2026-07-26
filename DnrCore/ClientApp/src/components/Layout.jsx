import React, { Component } from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { NavMenu } from "./NavMenu";

export class Layout extends Component {
  displayName = Layout.name;

  render() {
    return (
      <Container fluid>
        <Row>
          <Col sm={2} className="border-end">
            <NavMenu />
          </Col>
          <Col sm={10}>{this.props.children}</Col>
        </Row>
      </Container>
    );
  }
}
