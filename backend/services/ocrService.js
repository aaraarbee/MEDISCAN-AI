/* =========================
   IMPORTS
========================= */

import Tesseract
from "tesseract.js";

/* =========================
   OCR EXTRACT FUNCTION
========================= */

export async function extractTextFromImage(

  imagePath

) {

  try {

    const result =
      await Tesseract.recognize(

        imagePath,

        "eng",

        {

          logger: (m) => {

            console.log(m);

          }

        }

      );

    const extractedText =

      result.data.text;

    return {

      success:
        true,

      text:
        extractedText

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