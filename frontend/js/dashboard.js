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
  getDocs,
  query,
  where
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

/* =========================
   ELEMENTS
========================= */

const reportsUploaded =
  document.getElementById("reportsUploaded");

const aiAnalyses =
  document.getElementById("aiAnalyses");

const healthScore =
  document.getElementById("healthScore");

const riskAlerts =
  document.getElementById("riskAlerts");

/* =========================
   AUTH
========================= */

onAuthStateChanged(

  auth,

  async (user) => {

    if (!user) {

      window.location.href =
        "login.html";

      return;

    }

    try {

      /* =========================
         FETCH REPORTS
      ========================= */

      const reportsRef =
        collection(db, "reports");

      const q =
        query(

          reportsRef,

          where(
            "uid",
            "==",
            user.uid
          )

        );

      const querySnapshot =
        await getDocs(q);

      /* =========================
         COUNTS
      ========================= */

      const totalReports =
        querySnapshot.size;

      let mediumRisk =
        0;

      querySnapshot.forEach(

        (doc) => {

          const data =
            doc.data();

          if (

            data.riskLevel ===
            "Medium"

          ) {

            mediumRisk++;

          }

        }

      );

      /* =========================
         UPDATE UI
      ========================= */

      reportsUploaded.innerText =
        totalReports;

      aiAnalyses.innerText =
        totalReports;

      riskAlerts.innerText =
        mediumRisk;

      /* HEALTH SCORE */

      let score = 100;

      score -=
        mediumRisk * 10;

      if (score < 0) {

        score = 0;

      }

      healthScore.innerText =
        `${score}%`;

      /* =========================
         CHART PLACEHOLDER
      ========================= */

      console.log(
        "Dashboard updated successfully"
      );

    }

    catch (error) {

      console.error(error);

    }

  }

);