import {
  auth
} from "./firebase.js";

import {
  onAuthStateChanged
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

/* =========================
   ELEMENTS
========================= */

const chatContainer =
  document.getElementById("chatContainer");

const firstAidInput =
  document.getElementById("firstAidInput");

const sendBtn =
  document.getElementById("sendBtn");

/* =========================
   AUTH CHECK
========================= */

onAuthStateChanged(

  auth,

  (user) => {

    if (!user) {

      window.location.href =
        "login.html";

    }

  }

);

/* =========================
   ADD MESSAGE
========================= */

function addMessage(

  message,
  sender = "bot"

) {

  const div =
    document.createElement("div");

  div.classList.add(
    "chat-message"
  );

  if (sender === "user") {

    div.classList.add(
      "user-message"
    );

  }

  else {

    div.classList.add(
      "bot-message"
    );

  }

  div.innerHTML = `
  
    <p>${message}</p>
  
  `;

  chatContainer.appendChild(
    div
  );

  chatContainer.scrollTop =
    chatContainer.scrollHeight;

}

/* =========================
   SEND MESSAGE
========================= */

async function sendMessage() {

  const message =
    firstAidInput.value.trim();

  if (!message) {

    return;

  }

  /* USER MESSAGE */

  addMessage(
    message,
    "user"
  );

  firstAidInput.value = "";

  /* LOADING */

  addMessage(
    "Analyzing emergency...",
    "bot"
  );

  try {

    /* =========================
       BACKEND CALL
    ========================= */

    const response =
      await fetch(

        "http://localhost:5002/api/firstaid",

        {

          method:
            "POST",

          headers: {

            "Content-Type":
              "application/json"

          },

          body:
            JSON.stringify({

              message

            })

        }

      );

    const data =
      await response.json();

    /* REMOVE LOADING */

    const loadingMessage =

      document.querySelectorAll(
        ".bot-message"
      );

    loadingMessage[
      loadingMessage.length - 1
    ].remove();

    /* AI RESPONSE */

    addMessage(

      data.reply ||

      "Unable to generate first aid response.",

      "bot"

    );

  }

  catch (error) {

    console.error(error);

    const loadingMessage =

      document.querySelectorAll(
        ".bot-message"
      );

    loadingMessage[
      loadingMessage.length - 1
    ].remove();

    addMessage(

      "Something went wrong. Please try again.",

      "bot"

    );

  }

}

/* =========================
   BUTTON
========================= */

sendBtn.addEventListener(

  "click",

  sendMessage

);

/* =========================
   ENTER KEY
========================= */

firstAidInput.addEventListener(

  "keypress",

  (e) => {

    if (e.key === "Enter") {

      sendMessage();

    }

  }

);