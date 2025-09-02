import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { socket } from "../App";
import styled from 'styled-components'
import {element} from "prop-types";


const add_button = styled.div`
    
`
const resize_text = styled.div`
    font-size: 4rem;
`
const fix_button = styled.div`
    font-size: 1.7rem;
    font-weight: bold;
    padding: 10px 20px;
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    transition: background-color 0.5 ease;
`




function AddFriend(){
    const [friends, addfriend] = useState([""]);
    const [newfriend, addnewfriend] = useState("");

    function handleInputChange(event){
        addnewfriend(event.target.value);

    }
    function addafriend(){
        addfriend(t=> [...friends,newfriend]);
        addnewfriend("")

    }
    function deleteafriend(index){
        const updatedFriends = friends.filter((_, i)=>i!==index);
        addfriend(updatedFriends);


    }
    function movefriendup(index){
        if(index>0){
            const updatedFriends = [...friends];
            [updatedFriends[index],updatedFriends[index-1]] = [updatedFriends[index-1],updatedFriends[index]]
            addfriend(updatedFriends);
        }

    }
    function movefrienddown(index){
        if(index<friends.length-1){
            const updatedFriends = [...friends];
            [updatedFriends[index],updatedFriends[index+1]] = [updatedFriends[index+1],updatedFriends[index]]
            addfriend(updatedFriends);
        }

    }
    return(
        <div className="friends_list">
            <resize_text>
            <h1>My Friends</h1>
            </resize_text>
            <div>
                <input
                type="text"
                placeholder="Find your friend..."
                value={newfriend}
                onChange={handleInputChange}/>
                <div className="fix_friend_button">
                <button
                    className="add_friend_button"
                    onClick={addafriend}
                >


                    Add Friend
                </button>
                </div>

                <div className="friends_list_container">
                <div className="ordered_list">
                <o1>
                    {friends.map((friend,index)=>
                        <div className="fix_li">
                        <li key={index}>
                            <span className="friend_text">
                                {friends}
                            </span>
                            <div className="fix_friend_button">
                            <button
                                className="delete_friend_button"
                                onClick={() => deleteafriend(index)}
                            >
                                Unfriend
                            </button>
                            </div>
                            <div className="fix_friend_button">
                            <button
                                className="move_up_friend"
                                onClick={() => movefriendup(index)}
                            >
                                UP
                            </button>
                            </div>
                            <div className="fix_friend_button">
                            <button
                                className="move_down_friend"
                                onClick={() => movefrienddown(index)}
                            >
                                DOWN
                            </button>
                            </div>


                        </li>
                        </div>
                    )}
                </o1>
                </div>
                </div>

            </div>
        </div>


    );

}

export default AddFriend