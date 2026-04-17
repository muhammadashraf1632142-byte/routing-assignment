import React from "react";
import { NavLink } from "react-router";

export default function NavBar() {
  return (
    <nav className="navbar position-fixed  position-fixed top-0 start-0 w-100 z-3 navbar-expand-lg bg-body-tertiary">
      <div className="container bg-danger-subtle d-flex flex-row flex-wrap align-items-center justify-content-center justify-content-lg-start">
        <NavLink className="navbar-brand fw-bold text-info " to="/home">
          test
        </NavLink>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink className="nav-link " aria-current="page" to="/home">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link " aria-current="page" to="/about">
                About
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link " aria-current="page" to="/details">
                Products
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link " aria-current="page" to="/projecto">
                Projecto
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
