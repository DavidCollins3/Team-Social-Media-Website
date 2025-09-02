import React, { useEffect, useState, useCallback } from "react";
import LoginForm from "./LoginForm";
import Posts from "./Posts";

const HomePage = ({ isLoggedIn, setLoggedIn, doRefreshPosts, appRefresh }) => {
  // state variable for userToken, intiially set to an empty string
  const [userToken, setUserToken] = useState("");
  const [userAttributes, setUserAttributes] = useState(null);

  useEffect(() => {
    if (!userAttributes) {
        return
    }
    console.log("userAttributes changed:", userAttributes);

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

  // Function to update credits every 5 seconds
  const fetchUserData = () => {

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
                console.log("get request result here", result.attributes)
                if (!result.attributes.credits) {
                  setUserAttributes({ ...userAttributes, credits: 100 })
                }
            }
        })
}

const updateCredits = (creditsToAdd) => {
  setUserAttributes({ ...userAttributes, credits: userAttributes.credits += creditsToAdd })
  console.log("test")
};

  // Increment time on home page every second


  // Update credits every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      updateCredits(10);
    }, 5000);

    return () => {
      clearInterval(timer);
    };
  }, [updateCredits]);



  useEffect(() => {
    setUserToken(sessionStorage.getItem("token"));
    fetchUserData()
  }, []);

  // if the user is not logged in, show the login form.  Otherwise, show the post form
  return (
    <div>
      {!userToken ? (
        <>
          <LoginForm setLoggedIn={setLoggedIn} />
        </>
      ) : (
        <Posts doRefreshPosts={doRefreshPosts} appRefresh={appRefresh} userAttributes={userAttributes} setUserAttributes={setUserAttributes}/>
      )}
    </div>
  );
};

export default HomePage;
