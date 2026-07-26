import React from "react";
import { Outlet } from "react-router-dom";
import { NavMenu } from "./NavMenu";

export const Layout = () => (
  <div className="app-container">
    <NavMenu />
    <main className="content">
      <Outlet />
    </main>
  </div>
);

