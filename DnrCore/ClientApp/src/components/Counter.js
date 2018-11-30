import React from "react";
import { Panel } from "react-bootstrap";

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
        <Panel>
          <Panel.Heading>Deep in the woods of Micanopy</Panel.Heading>
          <Panel.Body>
            <video
              autoPlay
              controls
              width={this.state.width}
              height={this.state.height}
            >
              <source src="feathered.mp4" />
            </video>
          </Panel.Body>
          <Panel.Footer>
            We got a motion-activated camera and Joe put it in the yard.
          </Panel.Footer>
        </Panel>
      </div>
    );
  }
}

//        <h1>Counter</h1>
//        <p>This is a simple example of a React component.</p>
//        <p>Current count: <strong>{this.state.currentCount}</strong></p>
//        <button onClick={this.incrementCounter}>Increment</button>
