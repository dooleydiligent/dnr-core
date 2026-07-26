import React, { Component } from "react";
import XMLParser from "react-xml-parser";
import * as THREE from "three";
import { CSS2DRenderer, CSS2DObject } from "three/examples/jsm/renderers/CSS2DRenderer";

export class Home extends Component {
  constructor(props) {
    super(props);
    this.state = {
      value1: "",
      value2: "",
      SOAPAction: "",
      result: null,
      showWsdl: false,
    };
    this.calculate = this.calculate.bind(this);
    this.generateSoap = this.generateSoap.bind(this);
    this.getResult = this.getResult.bind(this);
    this.genCalc = this.genCalc.bind(this);

    // 3D canvas ref
    this.canvasRef = React.createRef();
    this.mouse = { x: 0, y: 0 };
    this.raycaster = new THREE.Raycaster();
    this.buttonMeshes = new Map();
  }

  componentDidMount() {
    // Three.js setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 1.5, 5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    this.canvasRef.current.appendChild(renderer.domElement);

    // Lighting
    const hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 1.0);
    hemi.position.set(0, 20, 0);
    scene.add(hemi);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight.position.set(-3, 5, -3);
    scene.add(dirLight);

    // Calculator body: flat box
    const bodyGeo = new THREE.BoxGeometry(3, 1.5, 0.5);
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x222222,
      metalness: 0.6,
      roughness: 0.2,
    });
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    scene.add(body);

    // Display plane
    const displayGeo = new THREE.PlaneGeometry(2.4, 0.8);
    const displayMat = new THREE.MeshStandardMaterial({
      color: 0x000000,
      roughness: 1.0,
    });
    const display = new THREE.Mesh(displayGeo, displayMat);
    display.position.set(0, 0.4, 0.26);
    scene.add(display);

    // Create button grid (4x5)
    const buttonLabels = [
      ['7', '8', '9', '/'],
      ['4', '5', '6', '*'],
      ['1', '2', '3', '-'],
      ['0', '.', '=', '+'],
    ];
    const buttonSize = 0.4;
    const offsetX = -1.2;
    const offsetY = -0.4;
    const spacing = 0.05;
    buttonLabels.forEach((row, i) => {
      row.forEach((label, j) => {
        const geom = new THREE.BoxGeometry(buttonSize, 0.15, 0.1);
        const mat = new THREE.MeshStandardMaterial({
          color: 0x444444,
          metalness: 0.4,
          roughness: 0.3,
        });
        const btn = new THREE.Mesh(geom, mat);
        btn.position.set(
          offsetX + j * (buttonSize + spacing),
          offsetY - i * (0.15 + spacing),
          0.26
        );
        scene.add(btn);
        this.buttonMeshes.set(btn, label);

        // Button label
        const div = document.createElement("div");
        div.style.color = "white";
        div.style.fontSize = "14px";
        div.style.textShadow = "0 0 5px #000";
        div.style.fontFamily = "Arial, sans-serif";
        div.innerText = label;
        const obj = new CSS2DObject(div);
        obj.position.set(0, 0, 0.06);
        btn.add(obj);
      });
    });

    // Result overlay using CSS2DObject
    const resultDiv = document.createElement("div");
    resultDiv.style.color = "white";
    resultDiv.style.fontSize = "32px";
    resultDiv.style.textShadow = "0 0 10px #ff0000";
    resultDiv.style.fontFamily = "Arial, sans-serif";
    resultDiv.innerText = this.state.result ?? "0";
    const resultLabel = new CSS2DObject(resultDiv);
    resultLabel.position.set(0, 0.4, 0.31);
    scene.add(resultLabel);

    // CSS2DRenderer for overlay
    const labelRenderer = new CSS2DRenderer();
    labelRenderer.setSize(window.innerWidth, window.innerHeight);
    labelRenderer.domElement.style.position = "absolute";
    labelRenderer.domElement.style.top = "0";
    labelRenderer.domElement.style.pointerEvents = "none";
    this.canvasRef.current.appendChild(labelRenderer.domElement);

    // Event listeners
    window.addEventListener("resize", this.onWindowResize, false);
    window.addEventListener("mousemove", this.onMouseMove, false);
    window.addEventListener("click", this.onMouseClick, false);

    // Store for later
    this.scene = scene;
    this.camera = camera;
    this.renderer = renderer;
    this.labelRenderer = labelRenderer;
    this.resultLabel = resultLabel;

    this.animate();
  }

  componentWillUnmount() {
    window.removeEventListener("resize", this.onWindowResize);
    window.removeEventListener("mousemove", this.onMouseMove);
    window.removeEventListener("click", this.onMouseClick);
    cancelAnimationFrame(this.requestId);
  }

  onWindowResize = () => {
    const width = window.innerWidth;
    const height = window.innerHeight;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
    this.labelRenderer.setSize(width, height);
  };

  onMouseMove = (event) => {
    const rect = this.canvasRef.current.getBoundingClientRect();
    this.mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    this.mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.mouse, this.camera);
    const intersects = this.raycaster.intersectObjects(Array.from(this.buttonMeshes.keys()));
    if (intersects.length > 0) {
      document.body.style.cursor = "pointer";
    } else {
      document.body.style.cursor = "default";
    }
  };

  onMouseClick = (event) => {
    const rect = this.canvasRef.current.getBoundingClientRect();
    this.mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    this.mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.mouse, this.camera);
    const intersects = this.raycaster.intersectObjects(Array.from(this.buttonMeshes.keys()));
    if (intersects.length > 0) {
      const btn = intersects[0].object;
      const label = this.buttonMeshes.get(btn);
      // Simulate key press
      this.handleButton(label);
    }
  };

  handleButton = (label) => {
    // Map button labels to logic
    if (['+', '-', '*', '/', '='].includes(label)) {
      const key = label;
      const e = { key };
      this.onKeyPress(e);
    } else if (label === '0' || label === '.' || (label >= '1' && label <= '9')) {
      const key = label;
      const e = { key };
      this.onKeyPress(e);
    }
  };

  onKeyPress = (e) => {
    const key = e.key;
    const state = { ...this.state };
    const vkey = this.state.value1 ? 'value2' : 'value1';
    if (key === '=') {
      if (this.state.value1 && this.state.value2) {
        this.calculate();
      }
    } else if (['+', '-', '*', '/'].includes(key)) {
      state.SOAPAction = key === '+' ? 'Add' : key === '-' ? 'Subtract' : key === '*' ? 'Multiply' : 'Divide';
      if (!this.state.value1) {
        state.value1 = this.state.result;
      }
    } else {
      state[vkey] = key === '.' && state[vkey] === '' ? '0.' : state[vkey] + key;
    }
    this.setState(state, () => {
      if (this.resultLabel) {
        this.resultLabel.element.innerText = this.state.result ?? '0';
      }
    });
  };

  generateSoap = () => {
    return (
      '<?xml version="1.0" encoding="utf-8"?>' +
      '<s:Envelope xmlns:s="http://schemas.xmlsoap.org/soap/envelope/">' +
      '<s:Body>' +
      `<${this.state.SOAPAction} xmlns="http://joeandlane.com/">` +
      `<x>${this.state.value1}</x>` +
      `<y>${this.state.value2}</y>` +
      `</${this.state.SOAPAction}>` +
      '</s:Body>' +
      '</s:Envelope>'
    );
  };

  getResult = (xmlString) => {
    const xml = new XMLParser().parseFromString(xmlString);
    const result = xml.getElementsByTagName(this.state.SOAPAction + 'Result')[0];
    return result ? result.value : NaN;
  };

  calculate = async () => {
    const soapRequest = this.generateSoap();
    const options = {
      method: 'POST',
      body: soapRequest,
      headers: {
        'Content-type': 'text/xml',
        Accept: 'text/xml',
        SOAPAction: `http://joeandlane.com/ICalculatorService/${this.state.SOAPAction}`,
      },
    };
    const response = await fetch('/CalculatorService.svc', options);
    const responseText = await response.text();
    const result = this.getResult(responseText);
    this.setState({ result }, () => {
      if (this.resultLabel) {
        this.resultLabel.element.innerText = result;
      }
    });
  };

  animate = () => {
    this.requestId = requestAnimationFrame(this.animate);
    // subtle rotation
    this.scene.rotation.y += 0.001;
    this.renderer.render(this.scene, this.camera);
    this.labelRenderer.render(this.scene, this.camera);
  };

  genCalc() {
    return (
      <div
        id="calculator3d"
        style={{ width: "100%", height: "100vh", position: "relative" }}
        ref={this.canvasRef}
      >
        <div
          id="resultOverlay"
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            color: "white",
            fontSize: "2rem",
            pointerEvents: "none",
          }}
        >
          {this.state.result ?? 0}
        </div>
      </div>
    );
  }

  render() {
    return <div>{this.genCalc()}</div>;
  }
}
