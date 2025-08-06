import React from "react";
import { Link } from "react-router-dom";

export default function Layout({ children }) {
  return (
    <div className="app-container">
        <nav class="navbar" role="navigation" aria-label="main navigation">
            <div class="navbar-brand">
                <span className="navbar-item site-heading"> LAWROOTS</span>

                <a role="button" class="navbar-burger" aria-label="menu" aria-expanded="false" data-target="navbarBasicExample">
                <span aria-hidden="true"></span>
                <span aria-hidden="true"></span>
                <span aria-hidden="true"></span>
                <span aria-hidden="true"></span>
                </a>
            </div>

            <div id="navbarBasicExample" class="navbar-menu">
                <div class="navbar-start">
                    
                    <a class="navbar-item">
                        <Link to="/">Home</Link>
                    </a>

                    <a class="navbar-item">
                        <Link to="/about">About</Link>
                    </a>

                    <a class="navbar-item">
                        <Link to="/about">Pricing</Link>
                    </a>

                    <a class="navbar-item">
                        <Link to="/about">Cases</Link>
                    </a>

                    <a class="navbar-item">
                        <Link to="/about">Contact</Link>
                    </a>
                    </div>
                    <div class="navbar-end">
                        <div class="navbar-item">
                            <div class="buttons">
                            <a class="button is-primary">
                                <strong>Sign up</strong>
                            </a>
                            <a class="button is-light">
                                Log in
                            </a>
                            </div>
                        </div>
                    </div>
                
            </div>
        </nav>
        <br />
      <main>{children}</main>
      <br />
      <div className="footer">

      </div>
    </div>
  );
}