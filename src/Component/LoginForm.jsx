import React, { useEffect, useState } from "react";
import "../App.css";
import { Link, useNavigate } from "react-router-dom";
import ConfirmProfileChangesDialog from "./ConfirmProfileChanges";


//react icons
import { FaEye , FaEyeSlash } from "react-icons/fa";

const LoginForm = ({ setLoggedIn }) => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [sessionToken, setSessionToken] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [passwordType, setPasswordType] = useState("password");
    const [showFailedLogin, setShowFailedLogin] = useState(false);
    const [showRequiredLogin, setShowRequiredLogin] = useState(false);
    const navigate = useNavigate();

    const submitHandler = (event) => {
        // event.preventDefault() prevents the browser from performing its default action
        // In this instance, it will prevent the page from reloading
        // keeps the form from actually submitting as well
        event.preventDefault();

        fetch(process.env.REACT_APP_API_PATH + "/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                email,
                password,
            }),
        })
            .then((res) => res.json())
            .then((result) => {
                if (result.userID) {
                    // Successfully logged in
                    console.log(result);
                    // set the auth token and user ID in the session state
                    sessionStorage.setItem("token", result.token);
                    sessionStorage.setItem("user", result.userID);
                    // call setLoggedIn hook from App.jsx to save the login state throughout the app
                    setLoggedIn(true);
                    setSessionToken(result.token);
                    console.log(sessionToken, " SESSION TOKEN");
                    // go to the homepage
                    navigate("/");
                    window.location.reload();
                }
            })
            .catch((err) => {
                console.log(err);
                revealFailedLogin();
            });
    };

    const revealFailedLogin = () => {
        setShowFailedLogin(true);
        setShowRequiredLogin(true);
    }

    const hideFailedLogin = () => {
        setShowFailedLogin(false);
    }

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
        <>
            <div className="userlogin_container">


                <div className="wrapper_login">
                    <div className = "change_size">
                        <h1>Welcome Back</h1>
                        <div className = "move_up_shrink">
                            <p>Enter your credentials to log in</p>
                        </div>
                    </div>

                    <form onSubmit={submitHandler}>
                        <label>
                            Email
                            <br/>
                            <input
                                type="email"
                                // event.target refers to the DOM that is triggered from an event, such as onChange, onClick, etc.
                                // event.target.value holds the value that is passed in to the input field from the onChange
                                onChange={(event) => setEmail(event.target.value)}
                                size = "30"
                                className = "input_login"
                                placeholder="Enter your email"
                            />
                            <br/>
                        </label>
                        Password
                        <br />
                        <div className="password_container">
                        <label>
                            <input
                                type={passwordType}
                                onChange={(event) => setPassword(event.target.value)}
                                size = "30"
                                className = "input_login"
                                placeholder="Enter your password"
                            />
                            {conditionalButton()}
                        </label>
                        </div>
                        <br />
                        <input
                            type="submit"
                            className="submitbutton texture_button2"
                            value="Login"
                        />


                    </form>
                </div>
                <div className="font_change">
                    <div>
                        <br></br>
                        <p align="center">
                            <Link to="/register" className="align_fix link_style">Don't have an account?</Link>
                            <Link to="/reset-password" className="resize_forgot_password link_style">Forgot your password?</Link>
                        </p>

                    </div>

                </div>
            </div>
            {showFailedLogin && <ConfirmProfileChangesDialog onClose={hideFailedLogin} show={showFailedLogin}
                                                                children={<h3>Incorrect username or password</h3>}
            />
            }
        </>
    );
};

export default LoginForm;
