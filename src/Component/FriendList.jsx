import React, {useEffect, useState} from "react";
import blockIcon from "../assets/block_white_216x216.png";
import unblockIcon from "../assets/thumbsup.png";
import messageIcon from "../assets/comment.svg";
import { useNavigate } from "react-router-dom";
import { socket } from "../App";

//Used for react icons
import { MdOutlineMessage } from "react-icons/md";
import { FaUser, FaUserSlash, FaUserCheck } from "react-icons/fa";
import {AiOutlineUser, AiOutlineUserDelete} from "react-icons/ai";
import { GrContactInfo } from "react-icons/gr";
import { CgProfile } from "react-icons/cg";
import FriendForm from "../Component/FriendForm"
import ConfirmProfileChangesDialog from "./ConfirmProfileChanges";
import anonPic from "../assets/anonymous.png"


const FriendList = (props) => {
  const navigate = useNavigate();
  const [showBlockUserPopup, setShowBlockUserPopup] = useState(false);
  const [showUnblockPopup, setShowUnblockPopup] = useState(false);


  useEffect(() => {
    props.loadFriends();
  }, []); // Empty dependency array ensures this effect runs once after the initial render

  const updateConnection = (id, status) => {
    console.log(`Attempting to update connection ${id} to status ${status}`);

    //make the api call to the user controller with a PATCH request for updating a connection with another user
    fetch(process.env.REACT_APP_API_PATH + "/connections/" + id, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + sessionStorage.getItem("token"),
      },
      body: JSON.stringify({
        attributes: { status: status, type: "friend" },
      }
      ),
    })
    
      .then((res) => res.json())
      .then(
        (result) => {
          props.setConnections([]);
          props.loadFriends();
        },
        (error) => {
          alert("error!");
        }
      );
  };

  // If the user is not blocked, show the block icon
  // Otherwise, show the unblock icon and update the connection
  // with the updateConnection function
  const conditionalAction = (status, id) => {
    console.log(`Rendering action based on status: ${status} for connection ${id}`);
    if (status === "active") {
      return (
        <FaUserSlash
          // src={blockIcon}
          className="delete_friend_icon_container message_icon_container_2"
          alt="Block User"
          title="Block User"
          onClick={() => {
            revealBlockUserPopup()
            updateConnection(id, "blocked")
            }
          }
        />
      );
    } else {
      return (
        <FaUserCheck
          // src={unblockIcon}
          className="message_icon_container message_icon_container_2"
          alt="Unblock User"
          title="Unblock User"
          onClick={() => {
            updateConnection(id, "active")
            revealUnblockPopup()
          }
          }
        />
      );
    }

  };

  //const Unfriend = (relation,id) => {
  //  if(relation == "friend"){
  //
  //  }
  //}

  useEffect(() => {
    // function for creating a room
    const handleCreateRoom = (data) => {
      console.log("Received data on /room-created event:", data);
      if (data && data.roomID) {
        console.log("Navigating to room:", data.roomID);
        // console.log("Room created:", data.roomID);
        navigate(`/messages/${data.roomID}`);
        sessionStorage.setItem("toUserID", props.userId);
      }
    };

    //Listen for a response after room creation
    // socket.on is used to listen for incoming events from the server.
    // it's used to set up a listener for room creation
    // if it is the first time, it will create a room between the two users, otherwise it will join a room
    // that has already been established
    socket.on("/room-created", handleCreateRoom);
    // cleanup
    return () => {

      // when the user leaves the component/page, this socket.off will be called which will turn off the listener
      // for room creation
      socket.off("/room-created", handleCreateRoom);
    };
  }, [navigate, props.userId]);

  const handleMessageClick = (connectionUser) => {
    // console.log("Message Clicked");
    console.log("Attempting to message user with ID:", connectionUser.id);
    console.log("Attempting to message user:", connectionUser);
    console.log("Session user ID:", sessionStorage.getItem("user"));
    console.log("Session token:", sessionStorage.getItem("token"));
    
    // Emit an event to create a room with the provided user IDs
    // socket.emit is used to send events from the client to the server.
    // it's used to create a room if it doesn't exist or join a room if one is already established
    socket.emit("/chat/join-room", {
      fromUserID: sessionStorage.getItem("user"),
      toUserID: connectionUser.id,
    });
    console.log("Join room event emitted for user ID:", connectionUser.id);

    console.log("Called join room");


    // Do stuff to join the room once it's actually created
    // before the effect hits the socket.once => 
    socket.once("/room-created", (data) => {
      console.log("Navigating to room with ID:", data.roomID);

      if (data && data.roomID) {
        console.log("Navigating to room with ID:", data.roomID);
        sessionStorage.setItem("toUserID", connectionUser.id);
        sessionStorage.setItem("roomID", data.roomID);
        navigate(`/messages/${data.roomID}`);
      }else {
        console.error("Room creation failed, no roomID received.");
      }
    });
  };



  function handleUnfollow(id){
    const newList = props.connections.filter( li => li.id !== id)
    props.setConnections(newList)
  }
  const deleteFollower = (id) => {
    fetch(process.env.REACT_APP_API_PATH + `/connections/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + sessionStorage.getItem("token"),
      },
    }).then((result) => {
      window.location.reload()
      props.loadFriends();
    });
  };

  const revealBlockUserPopup = () => {
    setShowBlockUserPopup(true);
  }

  const hideBlockUserPopup = () => {
    setShowBlockUserPopup(false);
  }

  const revealUnblockPopup = () => {
    setShowUnblockPopup(true);
  }

  const hideUnblockPopup = () => {
    setShowUnblockPopup(false);
  }

  if (props.error) {
    return <div> Error: {props.error.message} </div>;
  } else if (!props.isLoaded) {
    return <div> Loading... </div>;
  } else {
    return (
      <div className="post">
        <ul>
          {/* the list comes back in oldest first order, reverse so newest shows at the top */}
          {props.connections.reverse().map((connection) => (
            <div key={connection.id} className="userlist">
              <img
                  src={connection.toUser.attributes.picture?connection.toUser.attributes.picture:anonPic}
                  className="friend_image_resize"
              />
              <div className="realign_friend_name">
                <div className="friend_text_resize_bigger">
                  {connection.toUser.attributes.username}
                </div>
                <div className="friend_text_resize_smaller">
                  {connection.attributes.status}
                </div>
              </div>
              <br/>
              {/*<div className="move_down_friend_form">*/}
              {/*  /!*  {connection.attributes.status} *!/*/}
              {/*</div>*/}
              <div className="deletePost">
                <div className="friends-icons-container">
                {/* Set the id param dynamically to the user's id you want to specifically want to get */}
                  {/*<GrContactInfo*/}
                  {/*    className="message_icon_container message_icon_container_2" // Updated class name here*/}
                  {/*    alt="Message User"*/}
                  {/*    title="Message User"*/}
                  {/*    onClick={() => handleMessageClick(connection.toUser)}*/}
                  {/*/>*/}
                  <MdOutlineMessage
                      className="message_icon_container message_icon_container_2" // Updated class name here
                      alt="Message User"
                      title="Message User"
                      onClick={() => handleMessageClick(connection.toUser)}
                  />
                  {conditionalAction(
                      connection.attributes.status,
                      connection.id
                  )}
                  <AiOutlineUserDelete
                      className="delete_friend_icon_container message_icon_container_2" // Updated class name here
                      alt="Unfollow User"
                      title="Unfollow User"
                      onClick={() => deleteFollower(connection.id)}
                  />
                </div>
              </div>
            </div>
          ))}
        </ul>
        {showBlockUserPopup && <ConfirmProfileChangesDialog onClose={hideBlockUserPopup} show={showBlockUserPopup}
                                                            children={<h3>User blocked!</h3>}
        />
        }
        {showUnblockPopup && <ConfirmProfileChangesDialog onClose={hideUnblockPopup} show={showUnblockPopup}
                                                            children={<h3>Un-blocked user</h3>}
        />
        }
      </div>
    );
  }
};

export default FriendList;