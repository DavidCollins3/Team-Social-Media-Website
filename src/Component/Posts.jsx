import React, { useEffect, useState } from "react";
import PostForm from "./PostForm";
import PostingList from "./PostingList";
import errorIcon from "../assets/circle-exclamation-solid.svg";


const Posts = ({ doRefreshPosts, appRefresh, userAttributes, setUserAttributes }) => {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [showAllPosts, setShowAllPosts] = useState(true);
  const [friendsFilter, setFriendsFilter] = useState(false);
  const [isPrivate, setIsPrivate] = useState(true);


  const handleFriendsFilterButton = () => {
    setFriendsFilter(true);
    setShowAllPosts(false);
  };

  const handleShowAllPostsButton = () => {
    setFriendsFilter(false);
    setShowAllPosts(true);
  };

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
          setIsPrivate(result.attributes.isPrivate);
          // setUserAttributes(result.attributes)
          console.log(result.attributes)
          console.log("just triggered!")
        }
      })
      .catch((error) => {
        // alert("error!");
      });
  }, []);

  // get all users that have private profiles
  // this implementation is really stupid but i can't think of a better way with the api and without deleting all existing users

  const getPrivateUsers = () => {


    if (sessionStorage.getItem("token")) {
      let url = process.env.REACT_APP_API_PATH + "/users?attributes=%7B%0A%20%20%22path%22%3A%20%22isPrivate%22%2C%0A%20%20%22equals%22%3A%20true%0A%7D";

      fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + sessionStorage.getItem("token"),
        },
      })
        .then((res) => res.json())
        .then((result) => {
          if (result) {
            let privateUsers = result.flat().map(user => user.id);

            const filteredPrivateUsers = privateUsers.filter(userId => userId !== undefined);
            console.log("Private Users: ", filteredPrivateUsers)
            loadPosts(filteredPrivateUsers);
          }
        })
        .catch((err) => {
          console.log("error fetching users");
        });
    }
  };




  // load all the posts in the database to display on the screen in the home page
  const loadPosts = (privateUsers) => {
    // if the user is not logged in, we don't want to try loading posts, because it will just error out.
    if (sessionStorage.getItem("token")) {
      let url = process.env.REACT_APP_API_PATH + "/posts?parentID=";

      // make an api request to fetch all the posts which are original posts (not comments/don't have a parentId)
      fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + sessionStorage.getItem("token"),
        },
      })
        .then((res) => res.json())
        .then((allPosts) => {
          if (allPosts) {

            let posts = allPosts[0]

            const filteredPosts = privateUsers ? posts.filter(post => !privateUsers.includes(post.authorID)) : posts;

            setIsLoaded(true);
            setPosts(filteredPosts);
            console.log("Got Posts");
            console.log(filteredPosts)
          }
        })
        .catch((err) => {
          setIsLoaded(true);
          setError(err);
          console.log("ERROR loading posts");
        });
    }
  };

  useEffect(() => {
    // the first thing we do when the component is ready is load the posts.
    getPrivateUsers();

  }, []);

  return (
    <div className="verticalSpace center">
      <div className="mainPostFeedDiv">
        <h1>Dystopia</h1>
        {isPrivate ? (
          <div className="privateDiv">
            <p><img src={errorIcon} alt="No Posts!" className="iconError" />You are unable to create posts because your account is <b>private</b>. <a href="accountsettings">Click <b>here</b> to unprivate your account!</a></p>
          </div>
        ) : (
          <div>
            <h3>Create a Post</h3>
            <PostForm refresh={appRefresh} loadPosts={loadPosts} />
          </div>
        )}
        <hr className="customHr"></hr>
        <h2>{showAllPosts ? "All Posts" : "Following"}</h2>
        <div className="feedFilterContainer">
          <button className={showAllPosts ? "friendsFilterButtonSelected" : "friendsFilterButton"} onClick={handleShowAllPostsButton} alt="Show All Posts" title="Show All Posts">All Posts</button>
          <button className={showAllPosts ? "friendsFilterButton" : "friendsFilterButtonSelected"} onClick={handleFriendsFilterButton} alt="Show following only posts" title="Show Following Posts">Following</button>
        </div>
        <PostingList
          refresh={appRefresh}
          posts={posts}
          error={error}
          isLoaded={isLoaded}
          type="postlist"
          loadPosts={getPrivateUsers}
          filterByFriends={friendsFilter}
          userAttributes={userAttributes}
          setUserAttributes={setUserAttributes}
        />
      </div>
    </div>
  );
};

export default Posts;
