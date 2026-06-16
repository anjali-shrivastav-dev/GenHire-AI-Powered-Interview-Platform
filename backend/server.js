const path = require("path")

require("dotenv").config({
    path: path.join(__dirname, ".env")
})
const app = require("./src/app")
const connectToDB = require("./src/config/database")

const PORT = process.env.PORT || 3000

async function logSampleAIResponse() {
    const { generateInterviewReport } = require("./src/services/ai.service")

    try {
        const report = await generateInterviewReport({
            resume: "JavaScript developer with Node.js experience.",
            selfDescription: "I like backend APIs and clean code.",
            jobDescription: "Backend developer role using Node.js and MongoDB."
        })

        console.log("AI_RESPONSE_OK")
        console.log(JSON.stringify(report, null, 2))
    }
    catch (error) {
        console.error("AI_RESPONSE_FAILED")
        console.error(error.stack || error.message || error)
    }
}

async function startServer() {
    await connectToDB()

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`)

        if (process.env.TEST_AI_ON_STARTUP === "true") {
            logSampleAIResponse()
        }
    })
}

startServer()
