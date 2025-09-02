import React, { useState, useEffect, useRef } from "react";


const EditPopup = ({ post, onCancel, onConfirm }) => {

    const [postText, setPostText] = useState(post.content);
    const postTextAreaRef = useRef(null);

    useEffect(() => {
        postTextAreaRef.current.focus();
        postTextAreaRef.current.setSelectionRange(postText.length, postText.length);
    }, []);




    const handleConfirm = () => {
        if (postText != "") {
            onConfirm(post.id, postText);
        }
    };

    const handleKeyDown = (event) => {
        if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            handleConfirm();
        }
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
        <div id="deletePopup" className="deletePopup" >
            <div className="deletePopupInner">
                <h2>Edit Post?</h2>
                <p>Original Text: <i>"{post.content}"</i></p>
                <textarea
                    ref={postTextAreaRef}
                    id="postTextArea"
                    className="postTextareaEdit"
                    value={postText}
                    onChange={(e) => setPostText(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Update your post"
                >   </textarea>
                <p>Press <b>Escape</b> to cancel • Press <b>Enter</b> to save</p>
                <button className="deleteButtonGreen" alt="Cancel Deletion" title="Cancel Deletion" onClick={onCancel}>
                    Cancel
                </button>
                <button className="editButtonGreen" alt="Confirm Edit" title="Confirm Edit" onClick={handleConfirm}>
                    Save
                </button>
            </div>
        </div>
    );
};

export default EditPopup;
