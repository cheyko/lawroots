import React from "react";
import { Link } from "react-router-dom";
import withContext from "../withContext";
import { useNavigate } from "react-router-dom";

const Layout = props => {
  
    let navigate = useNavigate();
  
    const logout = e => {
        console.log("test");
        props.context.logout(e).then((res) => {
            if (res === true){
                navigate("/");
            }
        });
    }

    return (
        <div className="app-container">
            <nav className="navbar" role="navigation" aria-label="main navigation">
                <div className="navbar-brand">
                    <span className="navbar-item site-heading"> LAWROOTS</span>

                    <span role="button" className="navbar-burger" aria-label="menu" aria-expanded="false" data-target="navbarBasicExample">
                    <span aria-hidden="true"></span>
                    <span aria-hidden="true"></span>
                    <span aria-hidden="true"></span>
                    <span aria-hidden="true"></span>
                    </span>
                </div>

                <div id="navbarBasicExample" className="navbar-menu">
                    <div className="navbar-start">
                        
                        <span className="navbar-item">
                            <Link to="/">Home</Link>
                        </span>

                        <span className="navbar-item">
                            <Link to="/about">About</Link>
                        </span>

                        <span className="navbar-item">
                            <Link to="/about">Pricing</Link>
                        </span>

                        <span className="navbar-item">
                            <Link to="/about">Cases</Link>
                        </span>

                        <span className="navbar-item">
                            <Link to="/about">Contact</Link>
                        </span>

                        <span className="navbar-item">
                            <Link to="/upload">Upload</Link>
                        </span>
                    </div>
                    <div className="navbar-end">
                        <div className="navbar-item">
                            {!props.context.user ? 
                            (
                                <div className="buttons">
                                    <span className="button is-primary">
                                        <Link to="/signup"><strong>Sign up</strong></Link>
                                    </span>
                                    <span className="button is-light">
                                        <Link to="/login">Login</Link>
                                    </span>
                                </div>
                            ):(
                                <span onClick={e => logout(e)} className="button is-light">
                                    Logout
                                </span>
                                 
                            )
                            }
                        </div>
                    </div>
                    
                </div>
            </nav>
            <br />
        <main>{props.children}</main>
        <br />
        <div className="footer">

        </div>
        </div>
    );
}
export default withContext(Layout);