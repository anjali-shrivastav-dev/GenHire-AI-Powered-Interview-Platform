import React, { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { POSITIVE_LOGOUT_MESSAGES } from "../logoutMessages"
import "../logout.thanks.scss"

const LogoutThanks = () => {
    const navigate = useNavigate()
    const [ message ] = useState(() => sessionStorage.getItem("logoutMessage") || POSITIVE_LOGOUT_MESSAGES[ 0 ])

    useEffect(() => {
        const timeoutId = window.setTimeout(() => {
            sessionStorage.removeItem("logoutMessage")
            navigate("/")
        }, 7000)

        return () => window.clearTimeout(timeoutId)
    }, [ navigate ])

    return (
        <main className="logout-thanks-page">
            <section className="logout-thanks-card">
                <Link className="logout-thanks-brand" to="/">GenHire</Link>
                <p className="logout-thanks-eyebrow">Session complete</p>
                <h1>Thank you for using GenHire.</h1>
                <p className="logout-thanks-message">{message}</p>
                <p className="logout-thanks-note">Redirecting to the landing page in 7 seconds.</p>
                <Link className="logout-thanks-button" to="/">Back to landing</Link>
            </section>
        </main>
    )
}

export default LogoutThanks
