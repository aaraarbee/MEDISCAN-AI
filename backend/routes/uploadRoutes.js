/* =========================
   IMPORTS
========================= */

import express
from "express";

import multer
from "multer";

import path
from "path";

/* =========================
   ROUTER
========================= */

const router =
  express.Router();

/* =========================
   STORAGE CONFIG
========================= */

const storage =
  multer.diskStorage({

    destination:

      (req, file, cb) => {

        cb(

          null,

          "uploads/"

        );

      },

    filename:

      (req, file, cb) => {

        cb(

          null,

          Date.now()
          +
          path.extname(file.originalname)

        );

      }

  });

/* =========================
   FILE FILTER
========================= */

const fileFilter =

  (req, file, cb) => {

    const allowedTypes = [

      "image/png",
      "image/jpeg",
      "application/pdf"

    ];

    if (

      allowedTypes.includes(
        file.mimetype
      )

    ) {

      cb(
        null,
        true
      );

    }

    else {

      cb(

        new Error(
          "Only PNG, JPG, and PDF allowed"
        ),

        false

      );

    }

  };

/* =========================
   MULTER CONFIG
========================= */

const upload =
  multer({

    storage,
    fileFilter,

    limits: {

      fileSize:
        10 * 1024 * 1024

    }

  });

/* =========================
   UPLOAD ROUTE
========================= */

router.post(

  "/",

  upload.single("report"),

  async (req, res) => {

    try {

      if (!req.file) {

        return res.status(400).json({

          success:
            false,

          message:
            "No file uploaded"

        });

      }

      /* RESPONSE */

      res.status(200).json({

        success:
          true,

        message:
          "File uploaded successfully",

        file: {

          filename:
            req.file.filename,

          path:
            req.file.path,

          mimetype:
            req.file.mimetype,

          size:
            req.file.size

        }

      });

    }

    catch (error) {

      console.error(error);

      res.status(500).json({

        success:
          false,

        message:
          "Upload failed"

      });

    }

  }

);

/* =========================
   EXPORT
========================= */

export default router;