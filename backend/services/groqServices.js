/* =========================
   IMPORTS
========================= */

import fetch
from "node-fetch";

/* =========================
   GROQ MEDICAL ANALYZER
========================= */

export async function analyzeMedicalReport(

  extractedText

) {

  try {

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
                    You are a professional medical AI assistant.

                    Analyze medical reports carefully.

                    Mention:
                    - abnormalities
                    - possible health concerns
                    - precautions
                    - recommendations
                    - risk level

                    Explain everything simply.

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

    return {

      success:
        true,

      response:

        data.choices[0]
        .message.content

    };

  }

  catch (error) {

    console.error(error);

    return {

      success:
        false,

      response:
        "Groq analysis failed"

    };

  }

}

/* =========================
   GROQ FIRST AID
========================= */

export async function generateFirstAid(

  message

) {

  try {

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
                    You are an AI emergency first aid assistant.

                    Provide:
                    - immediate first aid steps
                    - emergency seriousness
                    - what not to do
                    - when to contact medical help

                    Keep answers:
                    concise,
                    simple,
                    practical.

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

    return {

      success:
        true,

      response:

        data.choices[0]
        .message.content

    };

  }

  catch (error) {

    console.error(error);

    return {

      success:
        false,

      response:
        "First Aid AI failed"

    };

  }

}