import React, { useState, useEffect, useCallback } from "react";
import "../App.css";
import PropTypes from 'prop-types';
import award from "../assets/award.png";
import bomb from "../assets/bomb.png";
import censor from "../assets/censor.png";
import edit from "../assets/edit.png";

const Popup = ( props ) => {


  const buyItem = useCallback((itemType) => {
    if (props.userAttributes.credits >= 50) {
      // Deduct 50 credits from user's total
      const updatedCredits = props.userAttributes.credits - 50;
      props.setUserAttributes({ ...props.userAttributes, credits: updatedCredits })
      
    } else {
      alert("Insufficient credits to buy this item.");
    }
  }, [props.userAttributes.credits]);



    return (props.trigger) ? (
      
      <div id="myPopup" className="popup">
        <div className='popupInner'>
          <h2 className="popupTitle">Alterations</h2>
          <p className="credits">Credits: {props.userAttributes.credits}</p>
          <p className="credits">Cost: 50 Credits</p>
          <div className="boxes-container">
            <div className="box">
              <div className="icon-container">
                <img src={censor} alt="Censor" className="market-icon" style={{ width: "80%" }} />
                <p>Censor Post</p>
              </div>
            </div>
            <div className="box">
              <div className="icon-container">
                <img src={edit} alt="Edit" className="market-icon" />
                <p>Edit Post</p>
              </div>
            </div>
            <div className="buttons-row">
              <button className="buttonGreen" onClick={() => buyItem('Censor')}>Apply</button>
            </div>
            <div className="buttons-row">
              <button className="buttonGreen" onClick={() => buyItem('Edit')}>Apply</button>
            </div>
          </div>
          <div className="boxes-container">
            <div className="box">
              <div className="icon-container">
                <img src={award} alt="Award" className="market-icon" />
                <p>Award Post</p>
              </div>
            </div>
            <div className="box">
              <div className="icon-container">
                <img src={bomb} alt="Bomb" className="market-icon" />
                <p>Explode Post</p>
              </div>
            </div>
            <div className="buttons-row">
              <button className="buttonGreen" onClick={() => buyItem('Award')}>Apply</button>
            </div>
            <div className="buttons-row">
              <button className="buttonGreen" onClick={() => buyItem('Bomb')}>Apply</button>
            </div>
          </div>
          <button className="closeButton" alt="Close" title="Close" onClick={() => props.setTrigger(false)}>X</button>
          <p>{props.children}</p>
        </div>
      </div>
    ) : null;
  };

export default Popup;