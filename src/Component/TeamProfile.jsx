import { func } from "prop-types";
import { Link } from "react-router-dom";
import helpIcon from "../assets/modal.png";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import davidPic from "../assets/catdriving.png";
import jonahPic from "../assets/capy.png";
import alexPic from "../assets/cat1.png";
import benPic from "../assets/catcrunch.png";


const Settings = () => {
    const navigate = useNavigate();
    // variable for userToken to check authorization
    // const isMobile = window.screen.width <= 1000

    const jonah = {
        profileImage: jonahPic,
        fullName: "Jonah Hoech",
        username: "jonahh",
        reputation: -122,
        points: 2,
        homeTown: "Austin, TX",
        education: "Computer Science BS",
        description: "Hello, I'm Jonah. I'm currently perusing a degree in Computer Science at the University at Buffalo. I'm interested in AI, machine learning, and video game design. I also play piano and guitar in my free time."
    };
    const ben = {
        profileImage: benPic,
        fullName: "Ben Dykes",
        username: "Burgdorf",
        reputation: -50345,
        points: 0,
        homeTown: "Denver, CO",
        education: "Computer Science BA",
        description: "I’m Ben, I’m currently pursuing my bachelors in Computer Science at University at Buffalo. I’m looking forward to graduating, working in the field and learning new things."
    }
    const alex = {
        profileImage: alexPic,
        fullName: "Alex Feng",
        username: "afeng",
        reputation: -900,
        points: 0,
        homeTown: "Brooklyn, NY",
        education: "Computer Science BS, Business Administration BS",
        description: "Hello I’m Alex and I’m from Brooklyn,NY. I’m currently double majoring in Computer Science and Finance. I’m interested in cybersecurity and am working towards getting my CompTIA Security+ Certification. I like to keep pets and have owned many planted aquariums."
    }
    const david = {
        profileImage: davidPic,
        fullName: "David Collins",
        username: "drcollin",
        reputation: -5200,
        points: 0,
        homeTown: "Buffalo, NY",
        education: "Computer Science BS",
        description: "I am a returning college student in search of opportunities and pursuing new skills. I am completing my degree with a focus on UI/UX, cybersecurity, and AI."    
    }

    const [currentTeamMember, setCurrentTeamMember] = useState(jonah);
    // variable and setvariable for current teammember

  return (
    <>
    <div className="teamProfileContainer">
        <div className="teamProfile">
            <img src={currentTeamMember.profileImage} className="teamProfileImage"></img>

            <h2>{currentTeamMember.fullName}</h2>

        </div>
        <div className="teamProfile">
        <p><b>Hometown:</b> &nbsp;{currentTeamMember.homeTown}</p>

        <p><b>Education:</b> &nbsp;{currentTeamMember.education}</p>

        <p><b>Biography:</b> &nbsp;{currentTeamMember.description}</p>
        </div>
    </div>
    <div className="buttonContainer">
    <button onClick={() => setCurrentTeamMember(jonah)} className="teamButton"><b>Jonah</b></button>
    <button onClick={() => setCurrentTeamMember(ben)} className="teamButton"><b>Ben</b></button>
    <button onClick={() => setCurrentTeamMember(alex)} className="teamButton"><b>Alex</b></button>
    <button onClick={() => setCurrentTeamMember(david)} className="teamButton"><b>David</b></button>
    </div>
    </>
  );
};

export default Settings;
