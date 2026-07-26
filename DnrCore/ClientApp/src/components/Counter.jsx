import React from "react";
import Card from "react-bootstrap/Card";
import { BaseComponent } from "./base/BaseComponent";

export class Counter extends BaseComponent {
  displayName = Counter.name;

  constructor(props) {
    super(props);
    this.incrementCounter = this.incrementCounter.bind(this);
    const state = this.state;
    state.currentCount = 0;
  }

  incrementCounter() {
    const state = this.state;
    state.currentCount += 1;
    this.setState(state);
  }

  render() {
    return (
      <div>
        <Card>
          <Card.Header>Deep in the woods of Micanopy</Card.Header>
          <Card.Body>
            <video
              autoPlay
              controls
              width={this.state.width}
              height={this.state.height}
            >
              <source src="feathered.mp4" />
            </video>
          </Card.Body>
          <Card.Footer>
            We got a motion-activated camera and Joe put it in the yard.
          </Card.Footer>
        </Card>
      </div>
    );
  }
}
