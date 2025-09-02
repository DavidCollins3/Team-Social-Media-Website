import React, { useEffect, useState, useRef  } from "react";
import Popup from "./Popup";
import copyIcon from "../assets/copy-solid.svg";
import desktopLayout from "../assets/desktopLayout.png";


const Settings = () => {
    const [userAttributes, setUserAttributes] = useState({credits: 100});

    const inputRefs = useRef([]);

    const handleConfirmButtonClick = (index) => {
        // Change border color of the input field at the given index
        if (index == 0) {
            inputRefs.current[index].style.border = '3px solid rgb(123, 230, 113)';
        }
        else {
            inputRefs.current[index].style.border = '3px solid rgb(230, 113, 113)';
        }
    };

    const handleOnBlurButtonClick = (index) => {
        // Change border color back to default at the given index
        if (index == 0) {
            inputRefs.current[index].style.border = '3px solid rgb(44, 44, 44)';
        }
        else {
            inputRefs.current[index].style.border = '3px solid rgb(44, 44, 44)';
        }
    };


    const codeStringHeaders = `
<h1>Header 1</h1>

<h2>Header 2</h2>

<h3>Header 3</h3>

<h4>Header 4</h4>

<p>Normal Paragraph Text</p>
`;
const codeStringButtons = `
<button type="button" className="buttonGreen">Confirm</button>

<button type="button" className="buttonRed">Cancel</button>

<button type="button" className="buttonInfo">Info</button>

<button type="button" className="buttonDisabled" disabled>Disabled</button>
`;
const codeStringHelp = `
<div className="flex center">
    <h3>Inline Help</h3>
    <div class="helpTip">
        <p>This is an inline help tip! You can explain to your users what this section of your web app does. <b>Use bold for emphasis!</b></p>
    </div>
</div>

<div class="helpTip">
    <p>This is an inline help tip! You can explain to your users what this section of your web app does. <b>Use bold for emphasis!</b></p>
</div>
`;

const codeStringPopup = `
// Make sure to import useState from react as well!
import React, { useEffect, useState, useRef  } from "react";

const [buttonPopup, setButtonPopup] = useState(false)

return (
    // This should be within your return statement!
    <button type="button" className="buttonInfo" onClick={() => setButtonPopup(true)}>Important Popup (click me)</button>
    <Popup trigger={buttonPopup} setTrigger={setButtonPopup}>
        <h2>This is an important popup!</h2>
        <p>Use this for telling the user very important things! Don't overuse this type of popup.</p>
    </Popup>
)
`
const codeStringFeedback = `
// Make sure to import useRef from react!
import React, { useEffect, useState, useRef  } from "react";
const inputRefs = useRef([]);

const handleConfirmButtonClick = (index) => {
    // Change border color of the input field at the given index
    if (index == 0) {
        inputRefs.current[index].style.border = '3px solid rgb(123, 230, 113)';
    }
    else {
        inputRefs.current[index].style.border = '3px solid rgb(230, 113, 113)';
    }
};

const handleOnBlurButtonClick = (index) => {
    // Change border back to default at the given index
    if (index == 0) {
        inputRefs.current[index].style.border = '3px solid rgb(44, 44, 44)';
    }
    else {
        inputRefs.current[index].style.border = '3px solid rgb(44, 44, 44)';
    }
};


return (
    //Positive User Feedback
    <div className="flex center"> 
        <label className="loginText">
        <input ref={(input) => (inputRefs.current[0] = input)} type="email" placeholder="Valid Email" className="styleInput"/>
        <button type="button" className="buttonGreen" onClick={() => handleConfirmButtonClick(0)} onBlur={() => handleOnBlurButtonClick(0)}>Click Me!</button>
        </label>
    </div>
    
    //Negative User Feedback
    <div className="flex center"> 
        <label className="loginText">
        <input ref={(input) => (inputRefs.current[1] = input)} type="email" placeholder="Invalid Email" className="styleInput"/>
        <button type="button" className="buttonGreen" onClick={() => handleConfirmButtonClick(1)} onBlur={() => handleOnBlurButtonClick(1)}>Click Me!</button>
        </label>
    </div>
)
`

const [buttonPopup, setButtonPopup] = useState(false)

  return (
    <>
    <div className="verticalSpace center">
    <div className="styleGuideContainer">
        <div className="styleGuideHeader">
            <h1>Dystopia Style Guide</h1>
            <p>A general purpose style guide for use around the website</p>
        </div>
        <div className="styleGuideComponent1">
            <h1>Header 1</h1><p>- Use for page headings and large text that needs to stand out.</p>
            <h2>Header 2</h2><p>- Use for the website title in the Navbar component.</p>
            <h3>Header 3</h3><p>- Use for window headings/popups.</p>
            <h4>Header 4</h4><p>- Use for usernames and small information that needs to stand out from normal text.</p>
            <p>Normal Paragraph Text</p> <p><i>- Normal text should be used for everything else!</i> </p>
        </div>

        <div className="styleGuideComponent2">
            <h3>Text React Code</h3>
            <p>Make sure to use the default website font (Helvetica Neue) for all text components (you shouldn't ever need to use the font-family css option since all fonts are inherited from the body).</p>
            <div className="codeSnippet">
                <pre>
                    <code>
                        {codeStringHeaders.trim()}
                    </code>
                </pre>
            </div>
        </div>
        <div className="styleGuideComponent3">
            <h3>Buttons</h3>
            <div className="buttonContainerStyle">
                <p>Use the green confirm button color for "yes" options</p>
                <button type="button" className="buttonGreen">Confirm</button>
                <p>Use the red cancel button color for "no/warning" options</p>

                <button type="button" className="buttonRed">Cancel</button>
                <p>Use the blue information button color for "options/info" buttons</p>

                <button type="button" className="buttonInfo">Info</button>

                <p>Use the gray disabled button color for when a button isn't able to be pressed</p>
                <button type="button" className="buttonDisabled" disabled>Disabled</button>
            </div>

        </div>
        <div className="styleGuideComponent4">
        <h3>Button React Code</h3>
        <p>These colors of buttons should be consistent on every page in the website. The text within buttons should aim to be as understandable as possible, so a user can understand exactly what a button is going to do without thinking about it. </p>
            <div className="codeSnippet">
                <pre>
                    <code>
                        {codeStringButtons.trim()}
                    </code>
                </pre>
            </div>
            
        </div>
        <div className="styleGuideComponent5">
            <h3>Color Guide</h3>
            <p>These colors should be consistent throughout the website.</p>
            <div className="colorDiv" style={{background: "#4ADE80"}}>
                <div className="colorTextDiv">
                <b>#4ADE80</b>
                <button title="Copy Color to Clipboard" className="copyButton" onClick={() => {navigator.clipboard.writeText("#4ADE80")}}><img src={copyIcon}></img></button>
                <p>Use this light green color to signify "yes/confirm/okay" elements.</p>
                </div>
            </div>
            <div className="colorDiv" style={{background: "#8BAAFF"}}>
                <div className="colorTextDiv">
                <b>#8BAAFF</b>
                <button title="Copy Color to Clipboard" className="copyButton" onClick={() => {navigator.clipboard.writeText("#8BAAFF")}}><img src={copyIcon}></img></button>
                <p>Use this light blue color to signify information or help elements.</p>
                </div>
            </div>
            <div className="colorDiv" style={{background: "#d8594b"}}>
                <div className="colorTextDiv">
                <b>#D8594B</b>
                <button title="Copy Color to Clipboard" className="copyButton" onClick={() => {navigator.clipboard.writeText("#D8594B")}}><img src={copyIcon}></img></button>
                <p>Use this light red color to signify "no/warning" elements.</p>
                </div>
            </div>
            <div className="colorDiv" style={{background: "#F77740"}}>
                <div className="colorTextDiv">
                <b>#F77740</b>
                <button title="Copy Color to Clipboard" className="copyButton" onClick={() => {navigator.clipboard.writeText("#F77740")}}><img src={copyIcon}></img></button>
                <p>Use this orange/yellow color for the main "interaction" elements of Dystopia.</p>
                </div>
            </div>
            <div className="colorDiv" style={{background: "#282e43"}}>
                <div className="colorTextDiv">
                <b>#282E43</b>
                <button title="Copy Color to Clipboard" className="copyButton" onClick={() => {navigator.clipboard.writeText("#282E43")}}><img src={copyIcon}></img></button>
                <p>Use this dark blue/purple color for the background of the website</p>
                </div>
            </div>
            <div className="colorDiv" style={{background: "#3f4050"}}>
                <div className="colorTextDiv">
                <b>#3F4050</b>
                <button title="Copy Color to Clipboard" className="copyButton" onClick={() => {navigator.clipboard.writeText("#3F4050")}}><img src={copyIcon}></img></button>
                <p>Use this gray color for the background text boxes</p>
                </div>
            </div>
        </div>
        <div className="styleGuideComponent6">
            <div className="flex center">
                <h3>Inline Help</h3>
                <div class="helpTip">
				        <p>This is an inline help tip! You can explain to your users what this section of your web app does. <b>Use bold for emphasis!</b></p>
			    </div>
            </div>
            <div className="colorDiv center" style={{background: "#3f4050"}}>
            <p>The question mark icon to the right is an inline help tip! Hover over it for more information!</p>
			<div class="helpTip">
				<p>This is an inline help tip! You can explain to your users what this section of your web app does. <b>Use bold for emphasis!</b></p>
			</div>
            </div>
            <h3>Inline Help React Code</h3>
            <p>If an element may lead to confusion, or if clarification is needed, use this inline help nearby to make the element function clear.</p>
            <div className="codeSnippet">
                <pre>
                    <code>
                        {codeStringHelp.trim()}
                    </code>
                </pre>
            </div>
        </div>
        <div className="styleLayoutTab">
            <h3>Layout and Navigation</h3>
            <p>An example of how page layouts should be spaced on desktop and mobile screens.</p>
            <h4>Desktop</h4>
            <img src={desktopLayout} style={{borderRadius:"10px", objectFit:"contains", maxWidth:"100%", maxHeight:"100%"}}></img>
            {/* <h4>Mobile</h4>
            <img src={desktopLayout} style={{borderRadius:"10px"}}></img> */}
        </div>
        <div className="styleGuideComponent7">
            <h3>Pop Ups</h3>
            <p><b>Click the button below</b> to open a popup example</p>
               
                <button type="button" className="buttonInfo" onClick={() => setButtonPopup(true)}>Important Popup (click me)</button>
                <Popup trigger={buttonPopup} setTrigger={setButtonPopup} userAttributes={userAttributes} setUserAttributes={setUserAttributes}>
                    <h2>This is an important popup!</h2>
                    <p>Use this for telling the user very important things! Don't overuse this type of popup.</p>
                </Popup>
                <p>
                    <li>Use this important pop up for important messages that should stop the entire screen.</li>
                    <li>The content of the popup shouldn't take up more than 50% of the page.</li>
                    <li>The content within the popup should be easily readable so users don't close the popup immediately without at least skimming the content.</li>
                </p>
        </div>
        <div className="styleGuideComponent8">
            <h3>Pop Up React Code</h3>
            <p>Pop ups should <b>only</b> be used for giving important feedback to the user. <b>Be sure not to over use them!</b></p>
            <div className="codeSnippet">
                <pre>
                    <code>
                        {codeStringPopup.trim()}
                    </code>
                </pre>
            </div>
        </div>
        <div className="styleGuideComponent9">
            <h3>User Feedback</h3>
            <p>In general, use light greens for when a user has done something correctly, and light reds to highlight any errors that the user may have made. These colors should be used to highlight where the user needs to look to fix their error.</p>
            <h4>Positive User Feedback</h4>
            <p>Use this type of feedback when the user correctly does something (green color)</p>

            <div className="flex center"> 
                <label className="loginText">
                <input ref={(input) => (inputRefs.current[0] = input)} type="email" placeholder="Valid Email" className="styleInput"/>
                    <button type="button" className="buttonGreen" onClick={() => handleConfirmButtonClick(0)} onBlur={() => handleOnBlurButtonClick(0)}>Click Me!</button>
                </label>
            </div>

            <h4>Negative User Feedback</h4>
            <p>Use this type of feedback when the user does something incorrect such as entering their login incorrectly (red color)</p>
            <div className="flex center"> 
                <label className="loginText">
                    <input ref={(input) => (inputRefs.current[1] = input)} type="email" placeholder="Invalid Email" className="styleInput"/>
                    <button type="button" className="buttonGreen" onClick={() => handleConfirmButtonClick(1)} onBlur={() => handleOnBlurButtonClick(1)}>Click Me!</button>
                </label>
            </div>

        </div>
        <div className="styleGuideComponent10">
            <h3>User Feedback React Code</h3>
            <div className="codeSnippet">
                <pre>
                    <code>
                        {codeStringFeedback.trim()}
                    </code>
                </pre>
            </div>
        </div>
        {/* <div className="styleGuideComponent11">
            <h3>Inline Help</h3>
            <p>A general purpose guide for styles to use around the website.</p>
        </div>
        <div className="styleGuideComponent12">
            <h3>Inline Help React Code</h3>
            <p>A general purpose guide for styles to use around the website.</p>
        </div> */}
    </div>
    </div>
    </>
  );
};

export default Settings;
