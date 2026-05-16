/* =========================
   IMPORTS
========================= */

import express from "express";

import cors from "cors";

import dotenv from "dotenv";

/* ROUTES */

import analyzerRoutes
from "./routes/analyzerRoutes.js";

import firstAidRoutes
from "./routes/firstAidRoutes.js";

import uploadRoutes
from "./routes/uploadRoutes.js";

/* =========================
   CONFIG
========================= */

dotenv.config();

/* =========================
   APP
========================= */

const app =
  express();

/* =========================
   MIDDLEWARE
========================= */

app.use(

  cors({

    origin:
      process.env.FRONTEND_URL

  })

);

app.use(
  express.json()
);

app.use(
  express.urlencoded({

    extended:
      true

  })

);

/* =========================
   ROOT ROUTE
========================= */

app.get(

  "/",

  (req, res) => {

    res.json({

      success:
        true,

      message:
        "MediScan AI Backend Running"

    });

  }

);

/* =========================
   ROUTES
========================= */

app.use(
  "/api/analyzer",
  analyzerRoutes
);

app.use(
  "/api/firstaid",
  firstAidRoutes
);

app.use(
  "/api/upload",
  uploadRoutes
);

/* =========================
   PORT
========================= */

const PORT =
  process.env.PORT || 5000;

/* =========================
   START SERVER
========================= */

app.listen(

  PORT,

  () => {

    console.log(

      `Server running on port ${PORT}`

    );

  }

);