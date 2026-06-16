import React, { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../../auth/hooks/useAuth"
import "../style/landing.scss"

const Landing = () => {

    const {  handleStartGuest } = useAuth()

    const [showStartOptions, setShowStartOptions] = useState(false)

    const navigate = useNavigate()

    const openStartOptions = () => {
        console.log("Get Started Clicked")

    setShowStartOptions(true)

}

    const closeModal = () => {
        setShowStartOptions(false)
    }

    const continueAsGuest = () => {

        handleStartGuest()

        setShowStartOptions(false)

        navigate("/dashboard")
    }

    const continueToRegister = () => {

        setShowStartOptions(false)

        navigate("/register")
    }

    useEffect(() => {

        const handleEscape = (e) => {

            if (e.key === "Escape") {
                closeModal()
            }
        }

        window.addEventListener("keydown", handleEscape)

        return () => {
            window.removeEventListener("keydown", handleEscape)
        }

    }, [])

    return (

        <main className="landing-page">

            {/* NAVBAR */}

            <nav className="landing-nav" aria-label="Primary navigation">

                <Link className="landing-nav__brand" to="/">
                    GenHire
                </Link>

                <div className="landing-nav__actions">

                    <Link className="landing-link" to="/login">
                        Login
                    </Link>

                    <button
                        className="landing-button landing-button--small"
                        type="button"
                        onClick={openStartOptions}
                    >
                        Get started
                    </button>

                </div>

            </nav>

            {/* HERO */}

            <section className="landing-hero">

                <div className="landing-visual" aria-hidden="true">

                    <div className="mock-window mock-window--main">

                        <div className="mock-window__top">
                            <span />
                            <span />
                            <span />
                        </div>

                        <div className="mock-score">
                            <strong>92%</strong>
                            <span>Role match</span>
                        </div>

                        <div className="mock-list">
                            <span />
                            <span />
                            <span />
                            <span />
                        </div>

                    </div>

                    <div className="mock-window mock-window--side">
                        <div className="mock-chip">Node.js</div>
                        <div className="mock-chip mock-chip--green">MongoDB</div>
                        <div className="mock-chip mock-chip--amber">System Design</div>
                    </div>

                    <div className="mock-window mock-window--plan">
                        <span>Day 1</span>
                        <span>Day 2</span>
                        <span>Day 3</span>
                    </div>

                </div>

                <div className="landing-hero__content">

                    <p className="landing-eyebrow">
                        AI interview preparation
                    </p>

                    <h1>
                        Turn any job description into a focused interview plan.
                    </h1>

                    <p className="landing-copy">
                        Upload your resume, add the role you want,
                        and get technical questions, behavioral prompts,
                        skill gaps, and a practical prep roadmap.
                    </p>

                    <div className="landing-hero__actions">

                        <button
                            className="landing-button"
                            type="button"
                            onClick={openStartOptions}
                        >
                            Get started
                        </button>

                        <Link
                            className="landing-button landing-button--ghost"
                            to="/login"
                        >
                            Login
                        </Link>

                    </div>

                </div>

            </section>

            {/* MODAL */}

            {showStartOptions && (

                <div className="test-modal">

                    <div
                        className="test-modal__backdrop"
                        onClick={closeModal}
                    />

                    <div className="test-modal__box">

                        <button
                            className="test-close"
                            onClick={closeModal}
                        >
                            ×
                        </button>

                        <p className="landing-eyebrow">
                            Choose how to begin
                        </p>

                        <h2>
                            Start preparing your interview plan
                        </h2>

                        <p className="start-modal__copy">
                            Create an account to save reports,
                            or continue as a guest to explore the platform.
                        </p>

                        <div className="test-modal__buttons">

                            <button
                                className="landing-button"
                                onClick={continueToRegister}
                            >
                                Register
                            </button>

                            <button
                                className="landing-button landing-button--ghost"
                                onClick={continueAsGuest}
                            >
                                Continue as Guest
                            </button>

                        </div>

                        <p className="start-modal__login">
                            Already registered?{" "}

                            <Link to="/login">
                                Login
                            </Link>

                        </p>

                    </div>

                </div>

            )}

            {/* HIGHLIGHTS */}

            <section
                className="landing-strip"
                aria-label="Highlights"
            >

                <div>
                    <strong>Resume aware</strong>
                    <span>Personalized from your profile</span>
                </div>

                <div>
                    <strong>Role specific</strong>
                    <span>Built around the job description</span>
                </div>

                <div>
                    <strong>Actionable</strong>
                    <span>Questions, gaps, and daily prep</span>
                </div>

            </section>

        </main>
    )
}

export default Landing