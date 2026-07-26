import React, { Component } from "react";
import { Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Home } from "./components/Home";
import { Resume } from "./components/Resume";
import { Counter } from "./components/Counter";

export default class App extends Component {
  displayName = App.name;

  render() {
    return (
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/video" element={<Counter />} />
          <Route path="/resume" element={<Resume />} />
        </Routes>
      </Layout>
    );
  }
}
