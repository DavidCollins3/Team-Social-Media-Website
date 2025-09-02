import React, { useState, useEffect, useCallback } from "react";
import Post from "./Post.jsx";
import errorIcon from "../assets/circle-exclamation-solid.svg";

/*
  The PostingList is going to load all the posts in the system. This model won't work well if you have a lot of 
  posts - you would want to find a way to limit the posts shown.
*/
const PostingList = ({ refresh, posts, error, isLoaded, type, loadPosts, filterByFriends, userAttributes, setUserAttributes }) => {
  const [friendIdList, setFriendIdList] = useState([]);
  const [abTest, setABTest] = useState(false);
  const [blockedList, setBlockedList] = useState([]);
  const [blockingList, setBlockingList] = useState([]);
  

  const handleKeyPress = useCallback((event) => {
    if (event.ctrlKey && event.shiftKey && event.key === "H") {
      console.log("A/B Test: " + abTest);
      if (abTest) {
        setABTest(false)
      } else {
        setABTest(true)
      }
    }
  }, [abTest]);


  useEffect(() => {
    document.addEventListener('keydown', handleKeyPress);

    return () => {
      document.removeEventListener('keydown', handleKeyPress);
    };
  }, [handleKeyPress]);

  // trigger friends list generation on page load
  useEffect(() => {
    setFriendIdList(friendIdList => []);
    loadFriends();
    console.log(friendIdList)
  }, friendIdList);

  // trigger blocked list generation on page load
  useEffect(() => {
    setBlockedList(blockedList => []);
    loadBlocks();
    loadBlockingUsers();
    console.log("Blocked the following users: ", blockedList)
  }, blockedList);

  // generate additional block list (users blocking you)
  useEffect(() => {
    setBlockedList(blockingList => []);
    loadBlockingUsers();
    console.log("Blocked the following users: ", blockingList)
  }, blockingList);

  // modified loadFriends function
  const loadFriends = () => {
    fetch(
      process.env.REACT_APP_API_PATH +
      "/connections?fromUserID=" +
      sessionStorage.getItem("user"),
      {
        method: "get",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + sessionStorage.getItem("token"),
        },
      }
    )
      .then((res) => res.json())
      .then(
        (result) => {
          setFriendIdList(friendIdList => [...friendIdList, parseInt(sessionStorage.getItem("user"))]);
          for (let [id, friend] of Object.entries(result[0])) {
            setFriendIdList(friendIdList => [...friendIdList, friend["toUserID"]]);
          }
        },
        (error) => {
        }
      );
  };


// creates a list of blocked users; modified from loadFriends function
  const loadBlocks = () => {
      fetch(
          process.env.REACT_APP_API_PATH +
          "/connections?fromUserID=" +
          sessionStorage.getItem("user"),
          {
              method: "GET",
              headers: {
                  "Content-Type": "application/json",
                  Authorization: "Bearer " + sessionStorage.getItem("token"),
              },
          }
      )
          .then((res) => res.json())
          .then(
              (result) => {
                  if (result) {
                      let blockedUsers = [];
                      result[0].forEach((connection) => {
                           if (connection.attributes.status === "blocked") {
                               blockedUsers.push(connection.toUserID);
                              console.log("connection is:",connection);
                          }
                      })
                   console.log("blocked users:",blockedUsers)
                      setBlockedList(blockedUsers);
                  }
              },
              (error) => {
              })
            };

// load a list of users who are blocking the logged-in user
  const loadBlockingUsers = () => {
    fetch(
        process.env.REACT_APP_API_PATH +
        "/connections?toUserID=" +
        sessionStorage.getItem("user"),
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + sessionStorage.getItem("token"),
          },
        }
    )
        .then((res) => res.json())
        .then(
            (result) => {
              if (result) {
                let blockingUsers = [];
                result[0].forEach((connection) => {
                  if (connection.attributes.status === "blocked") {
                    blockingUsers.push(connection.fromUserID);
                    console.log("connection is:",connection);
                  }
                })
                console.log("blocking users:",blockingUsers)
                setBlockingList(blockingUsers);
              }
            },
            (error) => {
            })
  };

  if (!sessionStorage.getItem("token")) {
    return <div>Please Log In...</div>;
  } else if (error) {
    return <div>Error: {error.message}</div>;
  } else if (!isLoaded) {
    return <div>Loading...</div>;
  } else if (posts.length > 0) {
    if (filterByFriends) {
      // filter posts by friends


      const filteredPosts = posts.filter(post => friendIdList.includes(post.authorID));
      console.log("filtered posts: ", filteredPosts)
      if (filteredPosts == false) {
        return (
          <div className="posts center">
            <div className="postsMessage">
              <img src={errorIcon} alt="No Posts!" className="iconError" />
              <i>The people you follow haven't posted anything yet!</i>
            </div>
          </div>
        )
      }


      // if post.id in friends id list, add to list of posts, else ignore
      return (
        <div className="posts">
          {posts
            .filter(post => friendIdList.includes(post.authorID) && !(blockedList.includes(post.authorID)) && !(blockingList.includes(post.authorID)))
            .map(post => (
              <Post key={post.id} post={post} type={type} loadPosts={loadPosts} abTest={abTest} userAttributes={userAttributes} setUserAttributes={setUserAttributes} />
            ))
          }
        </div>
      );
    } else {
      // No filtering applied to posts
      return (
        <div className="posts">
          {posts
              .filter(post => !(blockedList.includes(post.authorID)) && !(blockingList.includes(post.authorID)))
              .map((post) => (

            <Post key={post.id} post={post} type={type} loadPosts={loadPosts} abTest={abTest} userAttributes={userAttributes} setUserAttributes={setUserAttributes}/>
          ))}
        </div>
      );
    }


  } else {
    return <div>No Posts Found</div>;
  }
};

export default PostingList;
