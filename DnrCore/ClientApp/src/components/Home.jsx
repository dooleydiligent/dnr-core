import React, { Component } from "react";
import XMLParser from "react-xml-parser";

export class Home extends Component {
  constructor(props) {
    super(props);
    this.state = {
      value1: "",
      value2: "",
      SOAPAction: "",
      result: null,
      showWsdl: false
    };
    this.calculate = this.calculate.bind(this);
    this.generateSoap = this.generateSoap.bind(this);
    this.onChangeOperation = this.onChangeOperation.bind(this);
    this.onValueChange = this.onValueChange.bind(this);
    this.getResult = this.getResult.bind(this);
    this.genCalc = this.genCalc.bind(this);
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
      <div id="calculator">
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

  onValueChange = e => {
    const state = this.state;
    state[e.target.name] = e.target.value;
    this.setState(state);
  };

  generateSoap() {
    return (
      "<?xml version=\"1.0\" encoding=\"utf-8\"?>" +
      "<s:Envelope xmlns:s=\"http://schemas.xmlsoap.org/soap/envelope/\">" +
      "<s:Body>" +
      `<${this.state.SOAPAction} xmlns=\"http://joeandlane.com/\">` +
      `<x>${this.state.value1}</x>` +
      `<y>${this.state.value2}</y>` +
      `</${this.state.SOAPAction}>` +
      "</s:Body>" +
      "</s:Envelope>"
    );
  }

  getResult(xmlString) {
    const xml = new XMLParser().parseFromString(xmlString);
    const result = xml.getElementsByTagName(this.state.SOAPAction + "Result")[0];
    return result ? result.value : NaN;
  }

  calculate = e => {
    const soapRequest = this.generateSoap();
    const options = {
      method: "POST",
      body: soapRequest,
      headers: {
        "Content-type": "text/xml",
        Accept: "text/xml",
        SOAPAction: `http://joeandlane.com/ICalculatorService/${this.state.SOAPAction}`
      }
    };
    fetch("/CalculatorService.svc", options)
      .then(r => r.text())
      .then(data => {
        const state = this.state;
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
    const index = e.nativeEvent.target.selectedIndex;
    const state = this.state;
    state.SOAPAction = e.nativeEvent.target[index].text;
    this.setState(state);
  };

  render() {
    return (
      <div>
        <h3>A SOAP based application</h3>
        <div>{this.genCalc()}</div>
      </div>
    );
  }
}
