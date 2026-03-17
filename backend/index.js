const express = require("express")
const cors = require("cors")
const axios = require("axios")
require("dotenv").config()

const app = express()

app.use(cors())
app.use(express.json())

app.post("/generate-reply", async (req, res) => {
  try {
    const { email, tone } = req.body

    if (!email) {
      return res.status(400).json({ error: "Email is required" })
    }

    const prompt = `
    Generate a professional email reply.

    Tone: ${tone}

    Email:
    ${email}
    `

    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }]
      },
      {
        headers: {
          "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    )

    const reply = response.data.choices?.[0]?.message?.content

    if (!reply) {
      return res.status(500).json({ error: "No reply from AI" })
    }

    res.json({ reply })

  } catch (error) {
    console.error("🔥 ERROR:", error.response?.data || error.message)

    res.status(500).json({
      error: "Something went wrong"
    })
  }
})

app.listen(5000, () => {
  console.log("Server running on port 5000")
})