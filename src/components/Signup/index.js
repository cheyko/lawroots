import React, { useState } from "react";
import withContext from "../../withContext";
import { Navigate, useNavigate } from "react-router-dom";
import axios from "axios";

import "./index.css";

const Signup = props => {

    let navigate = useNavigate();
    const [fullname, setFname] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [phonenumber, setPhone] = useState("");
    const [re_password, setRePassword] = useState("");
    const [error, setError] = useState("");

    function handleChange(e){
        if(e.target.name === "fullname"){ setFname(e.target.value); }
        else if(e.target.name === "email"){ setEmail(e.target.value); }
        else if(e.target.name === "password"){ setPassword(e.target.value); }
        else if(e.target.name === "phonenumber"){ setPhone(e.target.value); }
        else if(e.target.name === "re_password"){ setRePassword(e.target.value); }
        setError("");
    }

    const signUp = e => {
        e.preventDefault();
        setError("");
        if (!fullname || !email || !password || !phonenumber || !re_password){
            setError("Fill all Fields !");
            return false;
        }

        if (!phonenumber.match(/^\d+$/)){
            setError("Not a valid phone number.");
            return false;
        }

        if (password !== re_password){
            setError("Passwords Do not match.");
            return false;
        }          

        var regex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
        if (email.match(regex)){
            axios.post('/api/check-email', {email}).then( response => {
                if (response.status === 200){
                    props.context.signUp(fullname,email,password,phonenumber).then(
                    (res) => {
                        if (res === true){
                            navigate('/');
                            return true;
                        }else{
                            setError("There was some issue signing up.");
                            return false;
                        }
        
                    });
                    return true;
                }else{
                    setError("Email already registered.");
                    return false;
                }
            }).catch(error => {
                console.log(error)
            });
        }else{
            setError("Please enter a valid email address : (exmaple@domain.com)");
            return false;
        }
    
    }

    return(
        !props.context.user ? (
            <div className="container">
                <div className="login-box">
                    <div className="box">
                        <h1>Signup</h1>
                        <form onSubmit={e => signUp(e)} action="/signup" method="POST">
                            <div className="rows">
                                <div className="row" style={{margin:"1rem"}}>
                                    <div className="field">
                                        <label className="label">Fullname: </label>
                                        <input
                                        className="input"
                                        type="text"
                                        name="fullname"
                                        value={fullname}
                                        onChange={e => handleChange(e)}
                                        />
                                    </div>
                                
        
                                    <div className="field">
                                        <label className="label">Phone Number: </label>
                                        <input
                                        className="input"
                                        type="tel"
                                        name="phonenumber"
                                        value={phonenumber}
                                        pattern="[0-9]*"
                                        onChange={e => handleChange(e)}
                                        />
                                        <small>Format: 18769871234</small>
                                    </div>
                                    <div className="field">
                                        <label className="label">Email: </label>
                                        <input
                                        className="input"
                                        id="email"
                                        type="email"
                                        name="email"
                                        value={email}
                                        onChange={e => handleChange(e)}
                                        />
                                    </div>
                                    <div className="field">
                                        <label className="label">Password: </label>
                                        <input
                                        className="input"
                                        type="password"
                                        name="password"
                                        value={password}
                                        onChange={e => handleChange(e)}
                                        />
                                    </div>
                                    <div className="field">
                                        <label className="label">Re-Type Password: </label>
                                        <input
                                        className="input"
                                        type="password"
                                        name="re_password"
                                        value={re_password}
                                        onChange={e => handleChange(e)}
                                        />
                                    </div>
                                    {error && (
                                        <div className="has-text-danger">{error}</div>
                                    )}
                                    <div className="field is-clearfix has-text-centered">
                                        <button type="submit" className="button is-large is-success is-fullwidth">
                                            Signup 
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        ) : (
            <Navigate to="/" />
        )
    )
}
export default withContext(Signup);