import React, { useEffect, useRef } from "react";

const DeleteConfirmationDialog = ({ post, onCancel, onConfirm }) => {

    const dialogRef = useRef(null);

    useEffect(() => {
        dialogRef.current.focus();
    }, []);

    const handleConfirm = () => {
        onConfirm(post.id);
    };

    const handleKeyDown = (event) => {
        if (event.key === "Escape" && !event.shiftKey) {
            event.preventDefault();
            onCancel();
          }
      };
    
    
    function timeFormatter(timestamp) {
        const date = new Date(timestamp);
        const year = date.getFullYear().toString().slice(-2);
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const day = date.getDate().toString().padStart(2, '0');
        return `${month}/${day}/${year}`;
    }

    return (
        <div id="deletePopup" className="deletePopup" onKeyDown={handleKeyDown} ref={dialogRef} tabIndex={0}>
            <div className="deletePopupInner">
                <h2>Delete Post?</h2>
                <p>You posted: <i>"{post.content}"</i> on {timeFormatter(post.created)}</p>
                <p>Are you sure want to delete this post? Press <b>Escape</b> to cancel</p>
                <button className="deleteButtonGreen" alt="Cancel Deletion" title="Cancel Deletion" onClick={onCancel}>
                    Cancel
                </button>
                <button className="deleteButtonRed" alt="Delete Post" title="Delete Post" onClick={handleConfirm}>
                    Delete
                </button>
            </div>
        </div>
    );
};

export default DeleteConfirmationDialog;
