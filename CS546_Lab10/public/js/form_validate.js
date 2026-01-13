// In this file, you must perform all client-side validation for every single form input (and the role dropdown) on your pages. The constraints for those fields are the same as they are for the data functions and routes. Using client-side JS, you will intercept the form's submit event when the form is submitted and If there is an error in the user's input or they are missing fields, you will not allow the form to submit to the server and will display an error on the page to the user informing them of what was incorrect or missing.  You must do this for ALL fields for the register form as well as the login form. If the form being submitted has all valid data, then you will allow it to submit to the server for processing. Don't forget to check that password and confirm password match on the registration form!
import helperFunctions from '../../helpers.js';

//Errors
const errorText = document.getElementById("error");

function displayError(text){
    errorText.innerHTML = text;
    errorText.style.display = 'block';
};

//Register Form
const registerForm = document.getElementById("signup-form");
const fnInput = document.getElementById("firstName");
const lnInput = document.getElementById("lastName");
const idInput = document.getElementById("userId");
const pwInput = document.getElementById("password");
const cpwInput = document.getElementById("confirmPassword");
const fqInput = document.getElementById("favoriteQuote");
const bcInput = document.getElementById("backgroundColor");
const fcInput = document.getElementById("fontColor");
const rlInput = document.getElementById("role");

registerForm.addEventListener("submit", (event) => {
    event.preventDefault();
    errorText.style.display = 'none';

    if(!fnInput || fnInput.value.trim().length === 0) return displayError("All Fields Must Be Supplied!");
    if(!lnInput || lnInput.value.trim().length === 0) return displayError("All Fields Must Be Supplied!");
    if(!idInput || idInput.value.trim().length === 0) return displayError("All Fields Must Be Supplied!");
    if(!pwInput || pwInput.value.trim().length === 0) return displayError("All Fields Must Be Supplied!");
    if(!cpwInput || cpwInput.value.trim().length === 0) return displayError("All Fields Must Be Supplied!");
    if(!fqInput || fqInput.value.trim().length === 0) return displayError("All Fields Must Be Supplied!");
    if(!bcInput || !bcInput.value) return displayError("All Fields Must Be Supplied!");
    if(!fcInput || !fcInput.value) return displayError("All Fields Must Be Supplied!");
    if(!rlInput || (rlInput.value !== 'User' && rlInput.value !== 'Super User')) return displayError("All Fields Must Be Supplied!");

    try{
        fnInput.value = helperFunctions.checkName(fnInput.value);
        lnInput.value = helperFunctions.checkName(lnInput.value);
        idInput.value = helperFunctions.checkId(idInput.value);
        pwInput.value = helperFunctions.checkPassword(pwInput.value);
        if(pwInput.value !== cpwInput.value) return displayError("Password and Confirm Password Must Match!");
        fqInput.value = helperFunctions.checkQuote(fqInput.value);
        bcInput.value = bcInput.value.trim();
        fcInput.value = fcInput.value.trim();
        if(!/^#[0-9A-Fa-f]{6}$/.test(bcInput.value)) return displayError("Background Color Must be a Valid Hex Color Code!");
        if(!/^#[0-9A-Fa-f]{6}$/.test(fcInput.value)) return displayError("Font Color Must be a Valid Hex Color Code!");
    } catch (e) {
        return displayError(e.message);
    };
    
    registerForm.submit();

});

//Login Form
const loginForm = document.getElementById("signin-form");
const loginId = document.getElementById("userId");
const loginPassword = document.getElementById("password");

loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    errorText.style.display = 'none';

    if(!loginId || loginId.value.trim().length === 0) return displayError("Both userId and Password Must Be Supplied!");
    if(!loginPassword || loginPassword.value.trim().length === 0) return displayError("Both userId and Password Must Be Supplied!");

    try{
        loginId.value = helperFunctions.checkId(loginId.value);
        loginPassword.value = helperFunctions.checkPassword(loginPassword.value);
    } catch (e) {
        return displayError(e.message);
    }

    loginForm.submit();

});