import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { FaEye , FaEyeSlash } from "react-icons/fa";


const RegisterForm = ({ setLoggedIn }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [passwordType, setPasswordType] = useState("password");
  // You can assign the user extra attributes for when they register an account.
  // As you can see on swagger, attributes is optional where its an object and you
  // can store extra attributes like profile picture, favorite color, etc.
  // to fill out when the user creates an account.
  const [attributes, setAttributes] = useState({});

  
  const navigate = useNavigate();

  const submitHandler = (event) => {
    // event.preventDefault() prevents the browser from performing its default action
    // In this instance, it will prevent the page from reloading
    // keeps the form from actually submitting as well
    event.preventDefault();

    fetch(process.env.REACT_APP_API_PATH + "/auth/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
        attributes,
      }),
    })
      .then((res) => res.json())
      .then((result) => {
        // Successfully registered an account
        console.log(result);
        // set the auth token and user ID in the session state
        sessionStorage.setItem("token", result.token);
        sessionStorage.setItem("user", result.userID);
        // call setLoggedIn hook from App.jsx to save the login state throughout the app
        setLoggedIn(true);
        // Reload the window for when the user logs in to show the posts
        navigate("/");
        window.location.reload();
      });
  };

  useEffect(() => {
    // If the user is logged in, make sure they cannot see the login form
    if (sessionStorage.getItem("token")) {
      navigate("/");
    }
  }, []);

  const conditionalButton = () => {
    if (showPassword) {
      return (
          <FaEye
              alt="Hide Password"
              title="Hide Password"
              onClick={() => {
                setShowPassword(false)
                setPasswordType("password")
              }
              }
          />
      );
    } else {
      return (
          <FaEyeSlash
              alt="Show Password"
              title="Show Password"
              onClick={() => {
                setShowPassword(true)
                setPasswordType("text")
              }
              }
          />
      );
    }
  };

  return (
    <div className="loginContainer">
    <div  className="loginDiv">
    <div className="center">
    <div className="loginTextboxDiv">
      <h1>Register</h1>
      <p className="loginText"><i>Please enter your email and password to create an account!</i></p>
      <form onSubmit={submitHandler}>
        <label className="loginText">
          Email
          <input
              type="email"
              // event.target refers to the DOM that is triggered from an event, such as onChange, onClick, etc.
              // event.target.value holds the value that is passed in to the input field from the onChange
              onChange={(event) => setEmail(event.target.value)}
              className="textbox-input"
              placeholder="Email"
          />
        </label>
        <br/>
        <label className="loginText">
          Username
          <input
              type="text"
              onChange={(event) => setAttributes({
                isPrivate: false,
                username: event.target.value,
                credits: 100,
              })}
              className="textbox-input"
              placeholder="Username"
          />
        </label>
        <label className="loginText">
          Password
          <input
              type={passwordType}
              value={password}
              className="textbox-input"
              placeholder="Password"
              onChange={(event) => setPassword(event.target.value)}
          />
          {conditionalButton()}
        </label>
        <input type="submit" className="register-button" value="Create Account"/>

      </form>

    </div>
    </div>
      <div>
        <p className="loginText">
          Login <Link to="/" className="link_style">here</Link>
        </p>
      </div>
      <div>
        <p className="loginText">
          Reset your password <Link to="/reset-password" className="link_style">here</Link>
        </p>
      </div>
    </div>
    </div>
  );
};

export default RegisterForm;
