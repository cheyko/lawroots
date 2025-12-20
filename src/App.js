import React, { Component } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import Layout from "./components/Layout";
import Login from "./components/Login";

import axios from "axios";
import Context from "./Context";

import './App.css';
import Signup from "./components/Signup";
import Upload from "./components/Upload";

export default class App extends Component {

  constructor(props){
    super(props);
    let user = localStorage.getItem("user-context");

    user = user ? JSON.parse(user) : null;
    this.state = {
      user
    }

    /// Create Router reference 
    this.routerRef = React.createRef();
  }

  async componentDidMount(){
    const time = await axios.get(process.env.REACT_APP_PROXY+'/api/time');
    console.log(time);
  }

  login = async (email, password) => {
    const formData = new FormData();
    formData.append('email',email);
    formData.append('password',password);
    console.log(email);
    const res = await axios.post(`${process.env.REACT_APP_PROXY}/api/login`,formData).catch(
      (res) => { 
        if (res.status !== 200) { return { status: res.status, message: 'Not successful' } }
      }
    )
    if (res.status === 200){
      let user = {
        "id": res.data.id,
        "displayname":res.data.displayname,
      }
      localStorage.setItem("user-context", JSON.stringify(user));
      this.setState({user});
      return true;
    }else if (res.status === 201){
      return null;
    }else{
      return false;
    }

  }

  //sign-up
  signUp = async (fullname,email,password,phonenumber) => {
    const formData = new FormData();
    formData.append('fullname',fullname);
    formData.append('email',email);
    formData.append('password',password);
    formData.append('phonenumber',phonenumber);

    const res = await axios.post(`${process.env.REACT_APP_PROXY}/api/signup`, formData).catch((res) => {
      return { status: 401, message: 'Unauthorized' }
    });

    if (res.status === 200){
      let user = {
        "id": res.data.id,
        "displayname":res.data.displayname,
      }
      localStorage.setItem("user-context", JSON.stringify(user));
      this.setState({user});
      return true;
    }else{
      return false;
    }
  }

  logout = async(e) => {
    this.setState({user : null})
    localStorage.removeItem("user-context");
    return true;
  }

  render() {
    return (
      <Context.Provider value={{ 
        ...this.state,
        login: this.login,
        logout: this.logout,
        signUp: this.signUp,
      }}>
        <Router>
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/upload" element={<Upload />} />
            </Routes>
          </Layout>
        </Router>
      </Context.Provider>
    );
  }
}

