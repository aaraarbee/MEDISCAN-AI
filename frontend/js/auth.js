/* =========================
   IMPORTS
========================= */

import {

  auth,
  db

} from "./firebase.js";

import {

  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup

}

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {

  doc,
  setDoc

}

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

/* =========================
   ELEMENTS
========================= */

const signupForm =
  document.getElementById("signupForm");

const loginForm =
  document.getElementById("loginForm");

const googleSignupBtn =
  document.getElementById("googleSignupBtn");

const googleLoginBtn =
  document.getElementById("googleLoginBtn");

const errorMessage =
  document.getElementById("errorMessage");

const successMessage =
  document.getElementById("successMessage");

/* =========================
   SHOW ERROR
========================= */

function showError(message) {

  if (!errorMessage) return;

  errorMessage.style.display =
    "block";

  errorMessage.innerText =
    message;

}

/* =========================
   SHOW SUCCESS
========================= */

function showSuccess(message) {

  if (!successMessage) return;

  successMessage.style.display =
    "block";

  successMessage.innerText =
    message;

}

/* =========================
   SIGNUP
========================= */

if (signupForm) {

  signupForm.addEventListener(
    "submit",

    async (e) => {

      e.preventDefault();

      const name =
        document.getElementById("name").value;

      const email =
        document.getElementById("email").value;

      const password =
        document.getElementById("password").value;

      const confirmPassword =
        document.getElementById("confirmPassword").value;

      /* VALIDATION */

      if (password !== confirmPassword) {

        showError(
          "Passwords do not match"
        );

        return;

      }

      try {

        const userCredential =
          await createUserWithEmailAndPassword(

            auth,
            email,
            password

          );

        const user =
          userCredential.user;

        /* STORE USER */

        await setDoc(

          doc(db, "users", user.uid),

          {

            uid:
              user.uid,

            name:
              name,

            email:
              email,

            createdAt:
              new Date()

          }

        );

        showSuccess(
          "Account created successfully"
        );

        setTimeout(() => {

          window.location.href =
            "dashboard.html";

        }, 1500);

      }

      catch (error) {

        showError(
          error.message
        );

      }

    }

  );

}

/* =========================
   LOGIN
========================= */

if (loginForm) {

  loginForm.addEventListener(

    "submit",

    async (e) => {

      e.preventDefault();

      const email =
        document.getElementById("email").value;

      const password =
        document.getElementById("password").value;

      try {

        await signInWithEmailAndPassword(

          auth,
          email,
          password

        );

        showSuccess(
          "Login successful"
        );

        setTimeout(() => {

          window.location.href =
            "dashboard.html";

        }, 1000);

      }

      catch (error) {

        showError(
          error.message
        );

      }

    }

  );

}

/* =========================
   GOOGLE AUTH
========================= */

const provider =
  new GoogleAuthProvider();

/* GOOGLE SIGNUP */

if (googleSignupBtn) {

  googleSignupBtn.addEventListener(

    "click",

    async () => {

      try {

        const result =
          await signInWithPopup(

            auth,
            provider

          );

        const user =
          result.user;

        await setDoc(

          doc(db, "users", user.uid),

          {

            uid:
              user.uid,

            name:
              user.displayName,

            email:
              user.email,

            createdAt:
              new Date()

          }

        );

        window.location.href =
          "dashboard.html";

      }

      catch (error) {

        showError(
          error.message
        );

      }

    }

  );

}

/* GOOGLE LOGIN */

if (googleLoginBtn) {

  googleLoginBtn.addEventListener(

    "click",

    async () => {

      try {

        await signInWithPopup(

          auth,
          provider

        );

        window.location.href =
          "dashboard.html";

      }

      catch (error) {

        showError(
          error.message
        );

      }

    }

  );

}