/* =========================
   IMPORTS
========================= */

import express
from "express";

import fetch
from "node-fetch";

/* =========================
   ROUTER
========================= */

const router =
  express.Router();

/* =========================
   ANALYZE ROUTE
========================= */

router.post(

  "/",

  async (req, res) => {

    try {

      const {

        extractedText

      } = req.body;

      /* VALIDATION */

      if (!extractedText) {

        return res.status(400).json({

          success:
            false,

          message:
            "No extracted text provided"

        });

      }

      /* =========================
         GROQ API CALL
      ========================= */

      const response =
        await fetch(

          "https://api.groq.com/openai/v1/chat/completions",

          {

            method:
              "POST",

            headers: {

              "Content-Type":
                "application/json",

              "Authorization":
                `Bearer ${process.env.GROQ_API_KEY}`

            },

            body:
              JSON.stringify({

                model:
                  "llama-3.3-70b-versatile",

                messages: [

                  {

                    role:
                      "system",

                    content:

                      `
                      You are an AI medical report assistant.

                      Analyze reports carefully.

                      Mention:
                      - abnormalities
                      - possible concerns
                      - risk level
                      - recommendations

                      Explain everything in simple language.

                      Never provide definitive diagnosis.
                      `

                  },

                  {

                    role:
                      "user",

                    content:
                      extractedText

                  }

                ]

              })

          }

        );

      const data =
  await response.json();

console.log(data);

if (!data.choices) {

  return res.status(500).json({

    success: false,

    message:
      "Groq API failed",

    error:
      data

  });

}

const aiResponse =

  data.choices[0]
  .message.content;

      /* =========================
         RETURN RESPONSE
      ========================= */

      res.status(200).json({

        success:
          true,

        analysis:
          aiResponse

      });

    }

    catch (error) {

      console.error(error);

      res.status(500).json({

        success:
          false,

        message:
          "Analyzer failed"

      });

    }

  }

);

/* =========================
   EXPORT
========================= */

export default router;