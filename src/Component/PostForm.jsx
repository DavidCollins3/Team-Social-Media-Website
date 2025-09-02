import React, { useState, useEffect } from "react";

const PostForm = ({ refresh, loadPosts }) => {
  const [postText, setPostText] = useState("");
  const [postMessage, setPostMessage] = useState("");
  const [username, setUsername] = useState("");
  const [isPrivate, setIsPrivate] = useState(false);
  // the handler for submitting a new post. This will call the API to create a new post.
  // while the test harness does not use images, if you had an image URL you would pass it
  // in the attributes field. Posts also does double duty as a message; if you want in-app messaging
  // you would add a recipientUserID for a direct message, or a recipientGroupID for a group chat message.
  // if the post is a comment on another post (or comment) you would pass in a parentID of the thing
  // being commented on. Attributes is an open ended name/value segment that you can use to add
  // whatever custom tuning you need, like category, type, rating, etc.


  // get if posts are privated or not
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
                setUsername(result.attributes.username);
                setIsPrivate(result.attributes.isPrivate);
                console.log(result.attributes.isPrivate)
            }
        })
        .catch((error) => {
            // alert("error!");
        });
}, []);


useEffect(() => {
  console.log("isPrivate changed:", isPrivate);
}, [isPrivate]);







  const submitHandler = (event) => {

    if (postText != "") {
      
    event.preventDefault();

    fetch(process.env.REACT_APP_API_PATH + "/posts", {
      method: "post",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + sessionStorage.getItem("token"),
      },
      body: JSON.stringify({
        authorID: sessionStorage.getItem("user"),
        content: postText,
      }),
    })
      .then((res) => res.json())
      .then(
        (result) => {
          
          // reload the posts so your new post is included
          loadPosts();

          // clear out the post text box, so you could make a new post
          setPostText("");

          // set a status message, and then set a timeout to clear it after a few seconds
          setPostMessage("Post Added!");
          setTimeout(setPostMessage, 3000, "");
        },
        (error) => {
          // alert("error!");
        }
      );
    }
  };
  
  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      submitHandler(event);
    }
  };

  return (
    <div>
      {postMessage}
      <form onSubmit={submitHandler}>
        <label>
          <textarea
          id="postTextArea"
          className="postTextarea"
          value={postText}
          onChange={(e) => setPostText(e.target.value)} 
          onKeyDown={handleKeyDown}
          placeholder={isPrivate ? "You have privated your posts, so you're unable post anything. Unprivate your posts in /accountsettings" : "Write something..."}
          disabled={isPrivate}
        >        
          </textarea>
        </label>
        {!isPrivate && ( // Render the button only if isPrivate is false
        <button disabled={!postText} type="submit" className="submitButton" alt="Post your post" title="Post">Post</button>
      )}
      </form>
    </div>
  );
};

export default PostForm;