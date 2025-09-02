import React, { useState, useEffect, useRef } from "react";

const DeleteAccountPopup = ({ onCancel, onConfirm }) => {
    const dialogRef = useRef(null);
    const [countdown, setCountdown] = useState(9); 
    const [isButtonDisabled, setIsButtonDisabled] = useState(true);
    

    useEffect(() => {
        dialogRef.current.focus();
    }, []);

    useEffect(() => {
        dialogRef.current.focus();

        const countdownInterval = setInterval(() => {
            setCountdown((prevCountdown) => {
                if (prevCountdown === 1) {
                    clearInterval(countdownInterval);
                    setIsButtonDisabled(false); 
                }
                return prevCountdown - 1;
            });
        }, 1000);

        return () => clearInterval(countdownInterval);
    }, []);

    useEffect(() => {
        console.log("isButtonDisabled changed:", isButtonDisabled);
    }, [isButtonDisabled]);


    const handleKeyDown = (event) => {
        if (event.key === "Escape" && !event.shiftKey) {
            event.preventDefault();
            onCancel();
        }
    };

    return (
        <div id="deleteAccountPopup" className="deleteAccountPopup" onKeyDown={handleKeyDown} ref={dialogRef} tabIndex={0}>
            <div className="deletePopupInner">
                <h2>Delete Account?</h2>
                <p>You are about to <b>permanently</b> delete your account. Are you sure?</p>
                <p>Press <b>Escape</b> to cancel</p>
                <button className="editButtonGreen" alt="Cancel Deletion" title="Cancel Deletion" onClick={onCancel}>
                    Cancel
                </button>
                <button
                    className={`deleteButtonRed ${isButtonDisabled ? 'disabled' : ''}`}
                    alt="Delete Account"
                    title="Delete Account"
                    disabled={isButtonDisabled}
                    onClick={onConfirm}
                >
                    {isButtonDisabled ? `Delete Account (${countdown})` : 'Delete Account'}
                </button>
            </div>
        </div>
    );
};

export default DeleteAccountPopup;
