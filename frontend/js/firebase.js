/* =========================
   FIREBASE IMPORTS
========================= */

import { initializeApp }

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {

  getAuth

}

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {

  getFirestore

}

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

import {

  getStorage

}

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";

/* =========================
   FIREBASE CONFIG
========================= */

const firebaseConfig = {
  apiKey: "AIzaSyAeXfN3X5mw3nMmjGJqesCMpJFxl9qOxMo",
  authDomain: "mediscan-ai-69d37.firebaseapp.com",
  projectId: "mediscan-ai-69d37",
  storageBucket: "mediscan-ai-69d37.firebasestorage.app",
  messagingSenderId: "423307148305",
  appId: "1:423307148305:web:f28541238261c116a185b0",
  measurementId: "G-VF62YBJHNB"
};

/* =========================
   INITIALIZE FIREBASE
========================= */

const app =
  initializeApp(firebaseConfig);

/* =========================
   SERVICES
========================= */

const auth =
  getAuth(app);

const db =
  getFirestore(app);

const storage =
  getStorage(app);

/* =========================
   EXPORTS
========================= */

export {

  auth,
  db,
  storage

};