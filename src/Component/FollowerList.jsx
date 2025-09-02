import React, {useEffect, useState} from 'react'
import {AiOutlineUser, AiOutlineUserDelete, AiOutlineUserAdd} from "react-icons/ai";
import { CgProfile } from "react-icons/cg";
import { useNavigate } from "react-router-dom"




const FollowerList = (props) => {
    const [followers, setfollowers] = useState([]);
    const [allFollowersEver, setAllFollowersEver] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const historicalData = localStorage.getItem('allFollowersEver');
        if (historicalData) {
            setAllFollowersEver(JSON.parse(historicalData));
        }
        loadFollowers();
    }, []);


    //To update followers when some user opts to follow another

    const loadFollowers = () => {
        fetch(
            //If it doesn't work remove toUserID
            process.env.REACT_APP_API_PATH +
            "/connections?toUserID=" +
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
                    console.log("Fetched followers:", result)
                    setfollowers(result[0])
                    updateAllFollowersEver(result[0]);
                    //props.loadFriends()


                },
                (error) => {
                    console.error('Error loading followers:', error);

                }
            );
    };

    const updateAllFollowersEver = (newFollowers) => {
        const newHistory = new Set([...allFollowersEver.map(f => f.id), ...newFollowers.map(f => f.id)]);
        const updatedHistory = [...newHistory].map(id => newFollowers.find(f => f.id === id) || allFollowersEver.find(f => f.id === id));
        setAllFollowersEver(updatedHistory);
        localStorage.setItem('allFollowersEver', JSON.stringify(updatedHistory));
    };

    return (
        <div className="followers_container">
            <div className="follower_fix_label">
                <h1>Followers</h1>
            </div>
            <div className="captions">
                <div className="captions_content_1">
                    <h1>Followers List</h1>
                </div>
                <div className="captions_content_2">
                    <h1>See who follows you</h1>
                    <h2>Current Followers: {followers.length}</h2>
                </div>


            </div>

            {followers.length > 0 ? (
                followers.map((follower, index) => (
                    <div key={follower.id} className="subfollowers_container">
                        <div className="followerlist_image">
                            <CgProfile className="image_resize"/>
                            <div className="fix_name_again">
                                <h1>{follower.fromUser.attributes.username || 'No username'}</h1>
                                <p>{follower.fromUser.email || 'No email'}</p>
                            </div>
                        </div>
                    </div>
                ))
            ) : (
                <div className="NoFollowers">
                    NO FOLLOWERS FOUND
                    <div className="FindFollowRedirect">
                        <button onClick={()=>navigate("/friends")} className="styleredirect">
                            FOLLOW USERS
                        </button>
                    </div>
                </div> // Provide feedback if no followers
            )}

        </div>
    );
}

export default FollowerList


