/* =========================
   IMPORTS
========================= */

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
  query,
  where,
  getDocs

}

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

/* =========================
   AUTH CHECK
========================= */

onAuthStateChanged(

  auth,

  async (user) => {

    if (user) {

      loadCharts(user.uid);

    }

  }

);

/* =========================
   LOAD CHARTS
========================= */

async function loadCharts(uid) {

  try {

    const q = query(

      collection(db, "reports"),

      where("uid", "==", uid)

    );

    const querySnapshot =
      await getDocs(q);

    let monthlyData = {

      Jan: 0,
      Feb: 0,
      Mar: 0,
      Apr: 0,
      May: 0,
      Jun: 0,
      Jul: 0,
      Aug: 0,
      Sep: 0,
      Oct: 0,
      Nov: 0,
      Dec: 0

    };

    let riskData = {

      Low: 0,
      Medium: 0,
      High: 0

    };

    querySnapshot.forEach((docItem) => {

      const data =
        docItem.data();

      /* MONTH */

      if (data.createdAt) {

        const date =
          data.createdAt.toDate();

        const month =
          date.toLocaleString(

            "default",

            {

              month: "short"

            }

          );

        if (monthlyData[month] !== undefined) {

          monthlyData[month]++;

        }

      }

      /* RISK */

      if (data.riskLevel) {

        riskData[data.riskLevel]++;

      }

    });

    /* CREATE CHARTS */

    createHealthChart(monthlyData);

    createRiskChart(riskData);

  }

  catch (error) {

    console.error(error);

  }

}

/* =========================
   HEALTH LINE CHART
========================= */

function createHealthChart(monthlyData) {

  const ctx =
    document.getElementById("healthChart");

  if (!ctx) return;

  new Chart(ctx, {

    type: "line",

    data: {

      labels:
        Object.keys(monthlyData),

      datasets: [

        {

          label:
            "Reports Analyzed",

          data:
            Object.values(monthlyData),

          borderColor:
            "#58b7a8",

          backgroundColor:
            "rgba(88,183,168,0.18)",

          fill:
            true,

          tension:
            0.4,

          pointBackgroundColor:
            "#0f2747",

          pointRadius:
            5

        }

      ]

    },

    options: {

      responsive:
        true,

      plugins: {

        legend: {

          display:
            true

        }

      },

      scales: {

        y: {

          beginAtZero:
            true

        }

      }

    }

  });

}

/* =========================
   PIE CHART
========================= */

function createRiskChart(riskData) {

  const ctx =
    document.getElementById("reportChart");

  if (!ctx) return;

  new Chart(ctx, {

    type: "doughnut",

    data: {

      labels:
        Object.keys(riskData),

      datasets: [

        {

          data:
            Object.values(riskData),

          backgroundColor: [

            "#198754",
            "#d8a657",
            "#dc3545"

          ],

          borderWidth:
            0

        }

      ]

    },

    options: {

      responsive:
        true,

      cutout:
        "72%",

      plugins: {

        legend: {

          position:
            "bottom"

        }

      }

    }

  });

}