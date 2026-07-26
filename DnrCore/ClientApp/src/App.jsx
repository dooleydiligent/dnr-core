import React from "react";
import { Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Home } from "./components/Home";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}> {/* Layout with sidebar */}
        <Route index element={<Home />} />
      </Route>
    </Routes>
  );
}
