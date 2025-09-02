import React from "react";
import { Link } from "react-router-dom";

// pull in the images for the menu items
import homeIcon from "../assets/feed.png";
import friendIcon from "../assets/friends.png";
import settingIcon from "../assets/profileguy.png";
import helpIcon from "../assets/modal.png";
import exitIcon from "../assets/logout.png";
import groupIcon from "../assets/group.png";
import infoIcon from "../assets/team.png";


/* The Navbar class provides navigation through react router links.  Note the callback
   to the parent app class in the last entry... this is an example of calling a function
   passed in via props from a parent component */
const Navbar = ({ toggleModal, logout }) => {
  return (
    
    <div id="sidenav" className="sidenav">
      <ul>
        <li className="pm admin student">
          <Link to="/">
            <img
              src={homeIcon}
              className="sidenav-icon"
              alt="Posts"
              title="Posts"
            />
          </Link>
        </li>
        <li className="pm admin">
          <Link to="/friends">
            <img
              src={friendIcon}
              className="sidenav-icon"
              alt="Following"
              title="Following"
            />
          </Link>
        </li>
        {/*<li className="pm admin">
          <Link to="/groups">
            <img
              src={groupIcon}
              className="sidenav-icon"
              alt="Groups"
              title="Groups"
            />
          </Link>
        </li>*/}
        <li className="pm admin">
          <Link to="/team">
            <img
              src={infoIcon}
              className="sidenav-icon"
              alt="Team"
              title="Team"
            />
          </Link>
        </li>
        <li className="pm admin">
          <Link to="/style">
            <img
              src={helpIcon}
              className="sidenav-icon"
              alt="Style Guide"
              title="Style Guide"
            />
          </Link>
        </li>
        <li className="pm admin">
          <Link to="/settings">
            <img
              src={settingIcon}
              className="sidenav-icon"
              alt="Profile"
              title="Profile"
            />
          </Link>
        </li>
        <li className="pm admin">
          <button className="link-button" onClick={logout}>
            <img
              src={exitIcon}
              className="sidenav-icon"
              alt="Logout"
              title="Logout"
            />
          </button>
        </li>
      </ul>
    </div>
  );
};

export default Navbar;