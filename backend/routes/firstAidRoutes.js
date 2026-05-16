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
   FIRST AID ROUTE
========================= */

router.post(

  "/",

  async (req, res) => {

    try {

      const {

        message

      } = req.body;

      /* VALIDATION */

      if (!message) {

        return res.status(400).json({

          success:
            false,

          message:
            "No message provided"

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
                      You are an emergency first aid AI assistant.

                      Give:
                      - immediate first aid steps
                      - emergency seriousness
                      - what not to do
                      - when to contact doctor/emergency services

                      Keep answers:
                      short,
                      practical,
                      simple.

                      Never provide definitive diagnosis.
                      `

                  },

                  {

                    role:
                      "user",

                    content:
                      message

                  }

                ]

              })

          }

        );

      const data =
        await response.json();

      const aiResponse =

        data.choices[0]
        .message.content;

      /* =========================
         RESPONSE
      ========================= */

      res.status(200).json({

        success:
          true,

        reply:
          aiResponse

      });

    }

    catch (error) {

      console.error(error);

      res.status(500).json({

        success:
          false,

        message:
          "First Aid AI failed"

      });

    }

  }

);

/* =========================
   EXPORT
========================= */

export default router;