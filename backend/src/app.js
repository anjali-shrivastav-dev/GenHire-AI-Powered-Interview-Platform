const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")

const app = express()
const isLocalDevOrigin = (origin) => {
    if (!origin) {
        return true
    }

    try {
        const { hostname } = new URL(origin)
        return hostname === "localhost" || hostname === "127.0.0.1"
    } catch {
        return false
    }
}

app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: (origin, callback) => {
        if (isLocalDevOrigin(origin)) {
            return callback(null, true)
        }

        callback(new Error("Not allowed by CORS"))
    },
    credentials: true
}))

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "ok"
    })
})

/* require all the routes here */
const authRouter = require("./routes/auth.routes")
const interviewRouter = require("./routes/interview.routes")


/* using all the routes here */
app.use("/api/auth", authRouter)
app.use("/api/interview", interviewRouter)



module.exports = app
