import React, { useEffect, useState } from "react";
import EditPopup from "./EditPopup.jsx"
import DeleteAccountPopup from "./DeleteAccountPopup.jsx";
import { useNavigate } from "react-router-dom";




const AccountSettings = ({ setLoggedIn }) => {

    const navigate = useNavigate();
    const userToken = sessionStorage.getItem("token");

    useEffect(() => {
        console.log(userToken);
        if (!userToken) {
            navigate("/");
        }
    }, [userToken]);


    const [username, setUsername] = useState("");
    const [isPrivate, setIsPrivate] = useState(false);
    const [userAttributes, setUserAttributes] = useState(null);
    const [showDeletePopup, setShowDeletePopup] = useState(false);
    const [newUsername, setNewUsername] = useState("");


    const deleteAccountEvent = (event) => {
        //keep the form from actually submitting, since we are handling the action ourselves via
        //the fetch calls to the API

        //make the api call to the user controller, and update the user fields (username, firstname, lastname)
        fetch(
            `${process.env.REACT_APP_API_PATH}/users/${sessionStorage.getItem(
                "user"
            )}?relatedObjectsAction=delete`,
            {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${sessionStorage.getItem("token")}`,
                }
            }
        )
            .then((res) => res.json())
            .then((result) => {
                console.log("result: ", result)
            })
            .catch((error) => {
                // console.log("error: ", error)
            });
    };

    const handleDeleteAccountButton = () => {
        setShowDeletePopup(true);
    };

    const handleDeletePopupCancel = () => {
        setShowDeletePopup(false);
    };

    const deleteAccount = () => {
        // navigate user to login
        // log user out
        // delete data
        deleteAccountEvent()
        logout()
        console.log("delete click")
        setShowDeletePopup(false);
    };

    const logout = () => {
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("user");
        setLoggedIn(false);
        // reloads the window, so we get back to the login form
        window.location.reload();
    };


    // get current state of private profile 
    useEffect(() => {
        fetch(
            `${process.env.REACT_APP_API_PATH}/users/${sessionStorage.getItem(
                "user"
            )}`,
            {
                method: "get",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${sessionStorage.getItem("token")}`,
                },
            }
        )
            .then((res) => res.json())
            .then((result) => {
                if (result && result.attributes) {
                    setUserAttributes(result.attributes)
                    setUsername(result.attributes.username);
                    setIsPrivate(result.attributes.isPrivate);
                    console.log("get request result here", result.attributes)
                }
            })
            .catch((error) => {
                // alert("error!");
            });
    }, []);

    useEffect(() => {
        if (!userAttributes) {
            return
        }
        console.log("userAttributes changed:", userAttributes);
        setIsPrivate(userAttributes.isPrivate)

        fetch(
            `${process.env.REACT_APP_API_PATH}/users/${sessionStorage.getItem(
                "user"
            )}`,
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${sessionStorage.getItem("token")}`,
                },
                body: JSON.stringify({
                    attributes: userAttributes
                }),
            }
        )
            .then((res) => res.json())
            .then((result) => {
                //update front end
                // setIsPrivate(!isPrivate)
                // setUserAttributes({ ...userAttributes, isPrivate: !userAttributes.isPrivate });
                // console.log(userAttributes.isPrivate);
            })
            .catch((error) => {
                // alert("error!");
            });

    }, [userAttributes]);

    useEffect(() => {
        console.log("isprivate changed:", isPrivate);

    }, [isPrivate]);

    


    const handleSettingsSumbit = (event) => {

    };


    const profileSettingsModal = () => {
        return (
            <>
            <div className="privatePostDiv">
                <h3>Change Username</h3>
                <p>Your username is currently <b>{username}</b>.</p>
                <p>Enter your new username:</p>
                <input
                    type="text"
                    value={newUsername}
                    onChange={(e) => setNewUsername(e.target.value)} // Update newUsername state with input value
                    placeholder="New Username"
                    className="input_settings_account"
                />
                <button 
                    onClick={() => {
                        setUserAttributes({ ...userAttributes, username: newUsername }); // Set username to new value
                        setNewUsername(""); // Clear input field after submission
                        setUsername(newUsername)
                    }}
                    className="unPrivatePostButton"
                >
                    <b>Submit</b>
                </button>
            </div>
        </>
        )
    }

    // render component based on if private or not
    // if posts are private, then render this "unprivate your posts"
    const postPrivateModal = () => {
        if (isPrivate) {
            return (
                <>
                    <div className="privatePostDiv">
                        <h3>Private Profile</h3>
                        <p>Your posts are currently <b>private</b>.</p>
                        <p>Clicking this button will allow your posts to be seen by anyone.</p>
                        <button onClick={() => setUserAttributes({ ...userAttributes, isPrivate: false })} className="unPrivatePostButton"><b>Unprivate Your Posts</b></button>
                    </div>
                </>
            );

        } else {

            // ask user if they want to private their posts
            return (
                <>

                    <div className="privatePostDiv">
                        <h3>Private Profile</h3>
                        <p>Your posts are currently <b>public</b>.</p>
                        <p>Clicking this button will hide your posts so only you can see them.</p>
                        <button onClick={() => setUserAttributes({ ...userAttributes, isPrivate: true })} className="privatePostButton"><b>Private Your Posts</b></button>
                    </div>
                </>
            );
        }
    }

    // should open up a popup confimation window
    // deleting should return user to login page
    // maybe should have a countdown of 5 seconds before you can actually click the "delete" button
    const deleteAccountModal = () => {
        return (
            <>
                <div className="privatePostDiv">
                    <h3>Delete Account</h3>
                    <p>Deleting your account is permanent and <b>cannot be undone!</b></p>
                    <button className="privatePostButton" onClick={() => handleDeleteAccountButton()}><b>Delete Account</b></button>
                </div>
            </>
        );

    }


    return (
        <>
            <div className="navbarSpacingDiv">
                <h1>Account Settings</h1>
                <p>These settings are dangerous, take care!</p>
                {profileSettingsModal()}
                {postPrivateModal()}
                {deleteAccountModal()}
                {showDeletePopup && (
                    <DeleteAccountPopup
                        onCancel={handleDeletePopupCancel}
                        onConfirm={deleteAccount}
                    />)}
            </div>
        </>
    )



};

export default AccountSettings;
