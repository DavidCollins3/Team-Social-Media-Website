import React, { useState, useEffect, useRef } from "react";
import "../App.css";
import CommentForm from "./CommentForm.jsx";
import helpIcon from "../assets/trash-can-solid.svg";
import editIcon from "../assets/pen-to-square-solid.svg";
import commentIcon from "../assets/comment-solid.svg";
import heartIcon from "../assets/heart.svg";
import interactIcon from "../assets/fire.svg";
import anonPic from "../assets/anonymous.png";
import Popup from "./Popup.jsx";
import DeleteConfirmation from "./DeleteConfirmation.jsx"
import EditPopup from "./EditPopup.jsx"

const Post = ({ post, type, loadPosts, abTest, userAttributes, setUserAttributes }) => {
  const [showModal, setShowModal] = useState(false);
  const [showTags, setShowTags] = useState(post.reactions.length > 0);
  const [comments, setComments] = useState(parseInt(post._count.children));
  const [buttonPopup, setButtonPopup] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false);
  const [postComments, setPostComments] = useState([]);
  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);
  const [showEditPopup, setShowEditPopup] = useState(false);

  const tagPost = (tag, thisPostID) => {
    //find the appropriate reaction to delete - namely, the one from the current user
    let userReaction = -1;
    post.reactions.forEach((reaction) => {
      if (reaction.reactorID === parseInt(sessionStorage.getItem("user"))) {
        userReaction = reaction.id;
      }
    });

    // if there is one, delete it.
    if (userReaction >= 0) {
      //make the api call to post
      fetch(
        process.env.REACT_APP_API_PATH + "/post-reactions/" + userReaction,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + sessionStorage.getItem("token"),
          },
        }
      ).then(
        (result) => {
          loadPosts();
        },
        (error) => {
          // alert("error!" + error);
        }
      );
    } else {
      //make the api call to post
      fetch(process.env.REACT_APP_API_PATH + "/post-reactions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + sessionStorage.getItem("token"),
        },
        body: JSON.stringify({
          reactorID: sessionStorage.getItem("user"),
          postID: thisPostID,
          name: "like",
        }),
      }).then(
        (result) => {
          loadPosts();
        },
        (error) => {
          // alert("error!" + error);
        }
      );
    }
  };

  function formatDateString(date) {
    const year = date.getFullYear().toString().slice(-2);
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    return `${month}/${day}/${year}`;
  }

  function timeFormatter(timestamp) {
    const date = new Date(timestamp);
    const now = new Date();
    const timeDiff = now - date;

    const seconds = Math.floor(timeDiff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 7) {
      return formatDateString(date);
    } else if (days > 0) {
      return days + "d"
    } else if (hours > 0) {
      return hours + "h";
    } else if (minutes > 0) {
      return minutes + "m";
    } else {
      return seconds + "s";
    }
  }


  // function used to update the classname of the comments on a post
  // if the showModal state is true, show the comments, otherwise hide the comments
  const showHideComments = () => {
    return showModal ? "comments show" : "comments hide";
  };


  // Function used to delete a post given a postID in the parameter
  // if the post successfully is deleted, call lostPosts to reload the posts
  // to show all the posts without the deleted post
  const postDeletionDialogue = () => {
    setShowDeleteConfirmation(true);
  };

  const handleDeleteCanceled = () => {
    setShowDeleteConfirmation(false);
  };

  const editPostPopup = () => {
    setShowEditPopup(true);
  };

  const handleEditCancel = () => {
    setShowEditPopup(false);
  };

  const deletePost = (postID) => {
    fetch(process.env.REACT_APP_API_PATH + "/posts/" + postID, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + sessionStorage.getItem("token"),
      },
    })
      .then((result) => {
        setShowDeleteConfirmation(false);
        loadPosts();
      })
      .catch((error) => {
        alert("error!" + error);
      });
  };

  const editPost = (postID, newContent) => {
    fetch(process.env.REACT_APP_API_PATH + "/posts/" + postID, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + sessionStorage.getItem("token"),
      },
      body: JSON.stringify({
        content: newContent,
      }),
    })
      .then((result) => {
        setShowEditPopup(false)
        loadPosts();
      })
      .catch((error) => {
        alert("error!" + error);
      });
  };


  // function used to load the comments of a post given the post id from the props
  const loadComments = () => {
    if (sessionStorage.getItem("token")) {
      let url = process.env.REACT_APP_API_PATH + "/posts?parentID=" + post.id;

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
            setIsLoaded(true);
            setPostComments(result[0]);
            setComments(result[0].length);
          }
        })
        .catch((err) => {
          setIsLoaded(true);

          console.log("ERROR loading posts");
        });
    }
  };

  // load the comments of the specific post clicked on
  // loadComments will run when showModal get turned to true when the user clicks on the comment icon
  useEffect(() => {
    loadComments();
  }, [showModal]);

  // Function to handle the display of comments and related functionality
  const commentDisplay = () => {
    return (
      <div className={showHideComments()}>
        <CommentForm
          parent={post.id}
          loadPosts={loadPosts}
          loadComments={loadComments}
        />

        {/* Display existing comments using the same Post component recursively */}
        <div className="posts">
          <div>
            {/* Check if there are comments before mapping through them */}
            {postComments.length > 0 &&
              postComments.map((comment) => (
                <Post
                  key={comment.id}
                  post={comment} // pass in the comment as the post to recursively get all the comments (comments of a comment)
                  type="commentlist" // Indicate that this is a comment of a post
                  loadPosts={loadComments} // Function to reload comments for this post
                />
              ))}
          </div>
        </div>
      </div>
    );
  };

  const interactButton = () => {
    if (abTest) {
      return (
        <button className="button" alt="Interact with Post" title="Interact with Post" onClick={() => setButtonPopup(true)}><div alt="interact" className="iconAB fire">Shop</div></button>
      )
    } else {
      return (
        <button className="button" alt="Interact with Post" title="Interact with Post" onClick={() => setButtonPopup(true)}><img src={interactIcon} alt="interact" className="icon fire" /></button>
      )
    }
  }
  
  const interactionDiv = () => {
    return (
      <div className="post-interaction-div">
        <button className="button" alt="Like Post" title="Like Post" onClick={(e) => tagPost("like", post.id)}> <img src={heartIcon} alt="like" className="icon" /> <span className="postNumber">{post.reactions.length}</span></button>
        {type === "postlist" && <>
          <button className="button" alt="View Comments" title="View Comments" onClick={(e) => { setShowModal((prev) => !prev); }}><img src={commentIcon} alt="comment" className="icon" /> <span className="postNumber">{comments}</span></button>
          {interactButton()}
          <Popup trigger={buttonPopup} setTrigger={setButtonPopup} userAttributes={userAttributes} setUserAttributes={setUserAttributes} >
          </Popup> </>}
      </div>
    )
  }

  const showEdit = (post) => {
    if (post.authorID === parseInt(sessionStorage.getItem("user"))) {
      return (
        <img
          src={editIcon}
          className="editicon"
          alt="Edit Post"
          title="Edit Post"
          onClick={() => editPostPopup(post.id)}
        />
      )
    }

  }

  // Function to display the delete icon if the user is the author of post
  const showDelete = (post) => {
    if (post.authorID === parseInt(sessionStorage.getItem("user"))) {
      return (
        <>
          <img
            src={helpIcon}
            className="trashicon deleteIcon"
            alt="Delete Post"
            title="Delete Post"
            onClick={() => postDeletionDialogue(post.id)}
          />

          {showDeleteConfirmation && (
            <DeleteConfirmation
              post={post}
              onCancel={handleDeleteCanceled}
              onConfirm={deletePost}
            />
          )}
          {showEditPopup && (
            <EditPopup
              post={post}
              onCancel={handleEditCancel}
              onConfirm={editPost}
            />
          )}

        </>
      );
    }
    return null;
  };

  // Render the main post body with author information, delete icon (if applicable),
  // post content, and the comment display section including tags, reactions, and comments.
  return (
    <div key={post.id} className={[type, "postbody"].join(" ")}>
      <div className="postHeader">
        {post.author.attributes ? (
          <>
            <img
              src={post.author.attributes.picture ? post.author.attributes.picture : anonPic}
              // alt="pic"
              className="profilePicImage"
            />
            <b>{post.author.attributes.username}</b> | {timeFormatter(post.created)}
          </>
        ) : (
          <>
            <img
              src={anonPic}
              alt="pic"
              className="profilePicImage"
            />
            <b>Anonymous</b> | {timeFormatter(post.created)}
          </>
        )}
        {showDelete(post)}
      </div>
      <hr className="customHr" />

      <div className="contentDiv">

        {post.content}
        <br></br>
        {showEdit(post)}


      </div>
      {type === "postlist" && interactionDiv()}
      {type === "postlist" && commentDisplay()}
    </div>
  );

};

export default Post;