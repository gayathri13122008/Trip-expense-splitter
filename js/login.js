import { auth } from "./firebase.js";

import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

const form = document.getElementById("login-form");
const loginStatus = document.getElementById("login-status");

form.addEventListener("submit", async function (event) {

    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const buttons = form.querySelectorAll("button");
    buttons.forEach(button => button.disabled = true);
    try {

        if (event.submitter.value === "register") {

            await createUserWithEmailAndPassword(auth, email, password);

        } else {

            await signInWithEmailAndPassword(auth, email, password);

        }

        window.location.href = "../trialledger/index.htm";

    } catch (error) {

        alert(error.message);
        buttons.forEach(button => button.disabled = false);

    }

});

try {
    await auth.authStateReady();
    if (auth.currentUser) {
        window.location.href = "../trialledger/index.htm";
    } else {
        loginStatus.textContent = "";
        form.querySelectorAll("button").forEach(button => button.disabled = false);
    }
} catch (error) {
    loginStatus.textContent = "Unable to connect to Firebase: " + error.message;
}
