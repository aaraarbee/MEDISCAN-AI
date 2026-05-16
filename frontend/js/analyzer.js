import {
  auth,
  db
} from "./firebase.js";

import {
  onAuthStateChanged
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
  collection,
  addDoc
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

/* =========================
   ELEMENTS
========================= */

const reportFile =
  document.getElementById("reportFile");

const analyzeBtn =
  document.getElementById("analyzeBtn");

const loadingCard =
  document.getElementById("loadingCard");

const analysisContainer =
  document.getElementById("analysisContainer");

const analysisResult =
  document.getElementById("analysisResult");

const riskBadge =
  document.getElementById("riskBadge");

const abnormalTableBody =
  document.getElementById("abnormalTableBody");

const recommendationList =
  document.getElementById("recommendationList");

/* =========================
   USER
========================= */

let currentUser = null;

onAuthStateChanged(

  auth,

  (user) => {

    if (user) {

      currentUser = user;

    }

    else {

      window.location.href =
        "login.html";

    }

  }

);

/* =========================
   ANALYZE REPORT
========================= */

analyzeBtn.addEventListener(

  "click",

  async () => {

    try {

      const file =
        reportFile.files[0];

      if (!file) {

        alert(
          "Upload a report first"
        );

        return;

      }

      /* =========================
         SHOW LOADER
      ========================= */

      loadingCard.style.display =
        "block";

      analysisContainer.style.display =
        "none";

      console.log(
        "STEP 1: Starting analysis"
      );

      /* =========================
         API CALL
      ========================= */

      const response =
        await fetch(

          "http://localhost:5002/api/analyzer",

          {

            method:
              "POST",

            headers: {

              "Content-Type":
                "application/json"

            },

            body:
              JSON.stringify({

                extractedText:

                  `
                  Blood Sugar: 145
                  Cholesterol: High
                  Vitamin D: Low
                  `

              })

          }

        );

      console.log(
        "STEP 2: Backend response received"
      );

      const data =
        await response.json();

      console.log(
        "AI DATA:",
        data
      );

      /* =========================
         HIDE LOADER
      ========================= */

      loadingCard.style.display =
        "none";

      analysisContainer.style.display =
        "block";

      /* =========================
         SHOW AI RESULT
      ========================= */

      analysisResult.innerText =

        data.analysis ||

        "AI analysis generated successfully.";

      /* =========================
         RISK BADGE
      ========================= */

      riskBadge.innerHTML = `

        <span class="badge-medium">

          Medium Risk

        </span>

      `;

      /* =========================
         ABNORMAL TABLE
      ========================= */

      abnormalTableBody.innerHTML = `

        <tr>

          <td>Blood Sugar</td>

          <td>145</td>

          <td>

            <span class="badge-medium">

              High

            </span>

          </td>

        </tr>

        <tr>

          <td>Vitamin D</td>

          <td>Low</td>

          <td>

            <span class="badge-high">

              Low

            </span>

          </td>

        </tr>

      `;

      /* =========================
         RECOMMENDATIONS
      ========================= */

      recommendationList.innerHTML = `

        <li>
          Exercise regularly
        </li>

        <li>
          Maintain healthy diet
        </li>

        <li>
          Drink enough water
        </li>

        <li>
          Consult a doctor if symptoms continue
        </li>

      `;

      /* =========================
         SAVE TO FIRESTORE
      ========================= */

      try {

        console.log(
          "STEP 3: Trying Firestore save..."
        );

        const docRef =

          await addDoc(

            collection(db, "reports"),

            {

              uid:
                currentUser?.uid || "guest",

              reportName:
                file.name || "Medical Report",

              aiSummary:
                data.analysis ||

                "AI analysis generated",

              riskLevel:
                "Medium",

              createdAt:
                new Date()

            }

          );

        console.log(
          "FIRESTORE SUCCESS:",
          docRef.id
        );

      }

      catch (dbError) {

        console.error(
          "FIRESTORE ERROR:",
          dbError
        );

        alert(
          "Firestore save failed. Check console."
        );

      }

    }

    catch (error) {

      console.error(
        "FULL ERROR:",
        error
      );

      loadingCard.style.display =
        "none";

      alert(
        "AI analysis failed"
      );

    }

  }

);