import React, { useEffect, useMemo, useRef, useState } from "react"
import { useParams } from "react-router-dom"
import { useInterview } from "../../interview/hooks/useInterview"

const VoiceInterview = () => {

    const { interviewId } = useParams()

    const {
        report,
        loading,
        getReportById
    } = useInterview()

    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)

    const [transcript, setTranscript] = useState("")

    const [, setAllAnswers] = useState([])

    const [isListening, setIsListening] = useState(false)

    const [interviewStarted, setInterviewStarted] = useState(false)

    const [technicalScore, setTechnicalScore] = useState(0)

const [communicationScore, setCommunicationScore] = useState(0)

const [confidenceScore, setConfidenceScore] = useState(0)

    const recognitionRef = useRef(null)

    useEffect(() => {

        if (interviewId) {
            getReportById(interviewId)
        }

    }, [interviewId, getReportById])

    const questions = useMemo(() => {

        if (!report) return []

        return [

            ...(report.technicalQuestions || []),

            ...(report.behavioralQuestions || []),

            ...(report.hrQuestions || [])

        ]

    }, [report])

    const currentQuestion =
        questions[currentQuestionIndex]

    const speak = (text) => {

        if (!text) return

        speechSynthesis.cancel()

        const utterance =
            new SpeechSynthesisUtterance(text)

        utterance.rate = 1

        utterance.pitch = 1

        speechSynthesis.speak(utterance)
    }

    const evaluateAnswer = (answer) => {

    if (!answer) return

    const words = answer
        .toLowerCase()
        .split(/\s+/)

    const technicalKeywords = [
        "react",
        "node",
        "mongodb",
        "express",
        "javascript",
        "python",
        "java",
        "sql",
        "api",
        "frontend",
        "backend"
    ]

    const fillerWords = [
        "um",
        "uh",
        "like",
        "basically",
        "actually"
    ]

    const technicalMatches =
        technicalKeywords.filter(keyword =>
            answer.toLowerCase().includes(keyword)
        ).length

    const fillerCount =
        words.filter(word =>
            fillerWords.includes(word)
        ).length

    const technical =
        Math.min(10, technicalMatches * 2)

    const communication =
        Math.min(
            10,
            Math.floor(words.length / 10)
        )

    const confidence =
        Math.max(
            1,
            10 - fillerCount
        )

    setTechnicalScore(technical)

    setCommunicationScore(
        communication
    )

    setConfidenceScore(
        confidence
    )
}

    const startInterview = () => {

        

    setInterviewStarted(true)

    speak(currentQuestion?.question)

}

    useEffect(() => {

    speechSynthesis.cancel()

}, [currentQuestion])

    useEffect(() => {

    return () => {

        speechSynthesis.cancel()

        if (recognitionRef.current) {
            recognitionRef.current.stop()
        }

    }

}, [])

    const stopListening = () => {

    if (recognitionRef.current) {

        recognitionRef.current.stop()

        setIsListening(false)

    }

}

const startListening = () => {

    

        const SpeechRecognition =
            window.SpeechRecognition ||
            window.webkitSpeechRecognition

        if (!SpeechRecognition) {

            alert(
                "Speech Recognition is not supported. Please use Chrome."
            )

            return
        }

        const recognition =
            new SpeechRecognition()

        recognition.continuous = true

        recognition.interimResults = true

        recognition.lang = "en-US"

        recognition.onstart = () => {

            setIsListening(true)

        }

        recognition.onend = () => {

            setIsListening(false)

        }

        recognition.onresult = (event) => {

    let finalTranscript = ""

    for (
        let i = 0;
        i < event.results.length;
        i++
    ) {

        finalTranscript +=
            event.results[i][0].transcript + " "
    }

    setTranscript(finalTranscript)

    evaluateAnswer(finalTranscript)
}

        recognition.onerror = () => {

            setIsListening(false)

        }

        recognitionRef.current = recognition

        recognition.start()
    }

    const nextQuestion = () => {

        setAllAnswers(prev => [
            ...prev,
            {
                question:
                    currentQuestion?.question,
                answer: transcript
            }
        ])

        if (
            currentQuestionIndex >=
            questions.length - 1
        ) {

            alert(
                "Interview Completed Successfully!"
            )

            return
        }

        setTranscript("")

const nextIndex = currentQuestionIndex + 1

setCurrentQuestionIndex(nextIndex)

if (interviewStarted) {

    setTimeout(() => {

        speak(
            questions[nextIndex]?.question
        )

    }, 500)

}
    }
    if (loading || !report) {

        return (
            <div
                style={{
                    minHeight: "100vh",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    background: "#0d1117",
                    color: "white"
                }}
            >
                Loading Interview...
            </div>
        )
    }

    return (

        <div
            style={{
                minHeight: "100vh",
                background: "#0d1117",
                color: "white",
                padding: "2rem"
            }}
        >

            <div
                style={{
                    maxWidth: "1000px",
                    margin: "0 auto"
                }}
            >

                <h1>
                    🎤 AI Voice Interview
                </h1>

                {!interviewStarted && (
    <button
        onClick={startInterview}
        style={{
            padding: "1rem 2rem",
            border: "none",
            borderRadius: "12px",
            background: "#22c55e",
            color: "white",
            cursor: "pointer",
            marginTop: "1rem"
        }}
    >
        ▶ Start Interview
    </button>
)}

                <p
                    style={{
                        color: "#94a3b8"
                    }}
                >
                    {report.title}
                </p>

                <div
                    style={{
                        background: "#161b22",
                        padding: "1.5rem",
                        borderRadius: "16px",
                        marginTop: "2rem"
                    }}
                >

                    <h2>

                        Question {" "}
                        {currentQuestionIndex + 1}

                        {" / "}

                        {questions.length}

                    </h2>

                    <p
                        style={{
                            fontSize: "1.2rem",
                            lineHeight: "1.8"
                        }}
                    >
                        {
                            currentQuestion?.question
                        }
                    </p>

                </div>

                

                    <div
    style={{
        display: "flex",
        gap: "1rem",
        marginTop: "2rem",
        flexWrap: "wrap"
    }}
>

    <button
        onClick={startListening}
        disabled={isListening}
        style={{
            padding: "1rem 2rem",
            border: "none",
            borderRadius: "12px",
            background: "#ff2d78",
            color: "white",
            cursor: "pointer"
        }}
    >
        {isListening
            ? "🎙 Listening..."
            : "🎤 Start Speaking"}
    </button>

    {isListening && (
        <button
            onClick={stopListening}
            style={{
                padding: "1rem 2rem",
                border: "none",
                borderRadius: "12px",
                background: "#ef4444",
                color: "white",
                cursor: "pointer"
            }}
        >
            🛑 Stop Recording
        </button>
    )}

    <button
        onClick={() =>
            speak(currentQuestion?.question)
        }
        style={{
            padding: "1rem 2rem",
            border: "none",
            borderRadius: "12px",
            background: "#3b82f6",
            color: "white",
            cursor: "pointer"
        }}
    >
        🔊 Repeat Question
    </button>

    <button
        onClick={nextQuestion}
        style={{
            padding: "1rem 2rem",
            border: "none",
            borderRadius: "12px",
            background: "#22c55e",
            color: "white",
            cursor: "pointer"
        }}
    >
        Next Question →
    </button>

</div>

                

                    <div
    style={{
        background: "#161b22",
        padding: "1.5rem",
        borderRadius: "16px",
        marginTop: "2rem"
    }}
>
    <h2>Your Answer</h2>

    <p
        style={{
            lineHeight: "1.8",
            color: "#cbd5e1"
        }}
    >
        {transcript || "Start speaking..."}
    </p>
</div>

<div
    style={{
        background: "#161b22",
        padding: "1.5rem",
        borderRadius: "16px",
        marginTop: "2rem"
    }}
>
    <h2>Interview Scores</h2>

    <p>Technical Score: {technicalScore}/10</p>

    <p>Communication Score: {communicationScore}/10</p>

    <p>Confidence Score: {confidenceScore}/10</p>
</div>

<div
    style={{
        marginTop: "2rem",
        color: "#94a3b8"
    }}
>
    Total Questions: {questions.length}
</div>

            </div>

        </div>
    )
}

export default VoiceInterview