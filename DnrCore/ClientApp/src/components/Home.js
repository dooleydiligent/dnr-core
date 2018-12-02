import React, { Component } from "react";
import XMLParser from "react-xml-parser";
import { Col } from "react-bootstrap";
import { Panel } from "react-bootstrap";

export class Home extends Component {
  static defaultProps = {
    className: "layout",
    isDraggable: false,
    isResizable: false,
    items: 5,
    rowHeight: 20,

    onLayoutChange: () => {},
    cols: 4
  };
  displayName = Home.name;
  constructor(props) {
    super(props);
    this.calculate = this.calculate.bind(this);
    this.generateSoap = this.generateSoap.bind(this);
    this.onChangeOperation = this.onChangeOperation.bind(this);
    this.onValueChange = this.onValueChange.bind(this);
    this.getResult = this.getResult.bind(this);
    this.genCalc = this.genCalc.bind(this);
    this.state = { showWsdl: false };
  }

  submitkey = e => {
    e.preventDefault();
    const key = e.target.innerText;
    const state = this.state;
    let vkey = "value1";
    if (state.SOAPAction) {
      vkey = "value2";
    }

    switch (key) {
      case "=":
        if (this.state.value1 && this.state.value2) {
          this.calculate();
        }
        break;
      case "+":
        state.SOAPAction = "Add";
        if (!this.state.value1) {
          state.value1 = this.state.result;
        }
        break;
      case "-":
        state.SOAPAction = "Subtract";
        if (!this.state.value1) {
          state.value1 = this.state.result;
        }
        break;
      case "*":
        state.SOAPAction = "Multiply";
        if (!this.state.value1) {
          state.value1 = this.state.result;
        }
        break;
      case "/":
        state.SOAPAction = "Divide";
        if (!this.state.value1) {
          state.value1 = this.state.result;
        }
        break;
      default:
        state[vkey] =
          key === "." && state[vkey] === "" ? "0." : state[vkey] + key;
        break;
    }
    this.setState(state);
  };
  genCalc() {
    return (
      <div id="calculator" ref="calculator" onKeyPress={this.cKeyPress}>
        <div id="answerArea">
          <p id="answer">
            {this.state.result
              ? this.state.result
              : this.state.value2
              ? this.state.value1
              : 0}
          </p>
        </div>

        <div id="inputArea">
          {this.state.value2 ? this.state.value2 : this.state.value1}
        </div>
        <table id="calcButtons" cellSpacing="0" cellPadding="0">
          <tbody>
            <tr>
              <td onClick={this.submitkey}>7</td>
              <td onClick={this.submitkey}>8</td>
              <td onClick={this.submitkey}>9</td>
              <td className="operator" onClick={this.submitkey}>
                /
              </td>
            </tr>
            <tr>
              <td onClick={this.submitkey}>4</td>
              <td onClick={this.submitkey}>5</td>
              <td onClick={this.submitkey}>6</td>
              <td className="operator" onClick={this.submitkey}>
                *
              </td>
            </tr>
            <tr>
              <td onClick={this.submitkey}>1</td>
              <td onClick={this.submitkey}>2</td>
              <td onClick={this.submitkey}>3</td>
              <td className="operator" onClick={this.submitkey}>
                -
              </td>
            </tr>
            <tr>
              <td onClick={this.submitkey}>0</td>
              <td onClick={this.submitkey}>.</td>
              <td
                id="equals"
                className={
                  this.state.value1 && this.state.value2 ? "equals" : "disabled"
                }
                onClick={this.submitkey}
              >
                =
              </td>
              <td className="operator" onClick={this.submitkey}>
                +
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  }

  componentWillMount() {
    let state = this.state;
    state.value1 = "";
    state.value2 = "";
    state.SOAPAction = "";
    this.setState(state);
  }
  componentDidMount() {
    let options = {
      method: "Get",
      headers: {
        "Content-type": "text/xml",
        Accept: "text/xml"
      }
    };
    fetch("/CalculatorService.svc?wsdl", options)
      .then(response => {
        return response.text();
      })
      .then(data => {
        this.wsdl = data;
      });
  }
  onValueChange = e => {
    let state = this.state;
    state[e.target.name] = e.target.value;
    this.setState(state);
  };
  generateSoap() {
    return (
      '<?xml version="1.0" encoding="utf-8"?>' +
      '<s:Envelope xmlns:s="http://schemas.xmlsoap.org/soap/envelope/">' +
      "<s:Body>" +
      `<${this.state.SOAPAction} xmlns="http://joeandlane.com/">` +
      `<x>${this.state.value1}</x>` +
      `<y>${this.state.value2}</y>` +
      `</${this.state.SOAPAction}>` +
      "</s:Body>" +
      "</s:Envelope>"
    );
  }
  getResult(xmlString) {
    console.log(`parsing ${xmlString}`);
    let xml = new XMLParser().parseFromString(xmlString);
    let result = xml.getElementsByTagName(this.state.SOAPAction + "Result")[0];
    if (!!result) {
      console.log(`result is ${result}`);
      return result.value;
    } else {
      return NaN;
    }
  }
  calculate = e => {
    // Method: POST
    // content-type: text/xml
    // accept: text/xml
    // SOAPAction = this.state.SOAPAction
    let soapRequest = this.generateSoap();
    let options = {
      method: "POST",
      body: soapRequest,
      headers: {
        "Content-type": "text/xml",
        Accept: "text/xml",
        SOAPAction: `http://joeandlane.com/ICalculatorService/${
          this.state.SOAPAction
        }`
      }
    };
    console.log(`Outgoing request: ${JSON.stringify(options)}`);
    fetch("/CalculatorService.svc", options)
      .then(response => {
        console.log(`received a response`);
        return response.text();
      })
      .then(data => {
        let state = this.state;
        state.result = this.getResult(data);
        state.value1 = "";
        state.value2 = "";
        state.SOAPAction = "";
        this.setState(state);
      });
  };
  showHideWsdl = e => {
    const state = this.state;
    state.showWsdl = !state.showWsdl;
    this.setState(state);
  };
  onChangeOperation = e => {
    let index = e.nativeEvent.target.selectedIndex;
    let state = this.state;
    state.SOAPAction = e.nativeEvent.target[index].text;
    this.setState(state);
  };

  render() {
    return (
      <div>
        <Panel>
          <Panel.Heading>A SOAP based application</Panel.Heading>
          <Panel.Body>
            <div>
              <Col sm={6}>
                <h1>Calculator</h1>
                <p>Demonstrates SOAP client/server</p>
              </Col>
              <Col sm={6}> {this.genCalc()} </Col>
            </div>
          </Panel.Body>
          <Panel.Footer>
            <input
              type="checkbox"
              onChange={this.showHideWsdl}
              defaultChecked={this.state.showWsdl}
            />
            &nbsp;
            <label>Show WSDL</label>
            <div>{!!this.state.showWsdl ? this.wsdl : ""}</div>
          </Panel.Footer>
        </Panel>
      </div>
    );
  }
}
