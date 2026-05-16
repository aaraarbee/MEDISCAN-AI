/* =========================
   IMPORTS
========================= */

import fs
from "fs";

import pdfParse
from "pdf-parse";

/* =========================
   PDF TEXT EXTRACT
========================= */

export async function extractTextFromPDF(

  pdfPath

) {

  try {

    /* READ FILE */

    const dataBuffer =
      fs.readFileSync(pdfPath);

    /* PARSE PDF */

    const pdfData =
      await pdfParse(dataBuffer);

    /* EXTRACT TEXT */

    return {

      success:
        true,

      text:
        pdfData.text

    };

  }

  catch (error) {

    console.error(error);

    return {

      success:
        false,

      text:
        ""

    };

  }

}