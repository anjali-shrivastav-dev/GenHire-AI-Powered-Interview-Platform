import React, { useState, useRef } from 'react'
import "../style/home.scss"
import { useInterview } from '../hooks/useInterview.js'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../auth/hooks/useAuth.js'
import { POSITIVE_LOGOUT_MESSAGES } from '../../auth/logoutMessages.js'

const Home = () => {

    const { loading, generateReport, reports, error, setError } = useInterview()
    const { user, handleLogout } = useAuth()
    const [ jobDescription, setJobDescription ] = useState("")
    const [ selfDescription, setSelfDescription ] = useState("")
    const [ resumeFileName, setResumeFileName ] = useState("")
    const resumeInputRef = useRef()

    const navigate = useNavigate()

    const handleSignOut = async () => {
        try {
            const previousIndex = Number(sessionStorage.getItem("logoutMessageIndex") || -1)
            const nextIndex = (previousIndex + 1) % POSITIVE_LOGOUT_MESSAGES.length
            sessionStorage.setItem("logoutMessageIndex", String(nextIndex))
            sessionStorage.setItem("logoutMessage", POSITIVE_LOGOUT_MESSAGES[ nextIndex ])
            await handleLogout()
        } finally {
            navigate("/goodbye")
        }
    }

    const handleGenerateReport = async () => {
        try {
            const resumeFile = resumeInputRef.current?.files?.[ 0 ]

            if (!jobDescription.trim()) {
                setError("Please paste the target job description.")
                return
            }

            if (!resumeFile && !selfDescription.trim()) {
                setError("Please upload a PDF resume or enter a self-description.")
                return
            }

            if (resumeFile && resumeFile.type !== "application/pdf") {
                setError("Please upload a PDF resume.")
                return
            }

            const data = await generateReport({ jobDescription, selfDescription, resumeFile })
            navigate(`/interview/${data._id}`)
        }
        catch {
            // Error state is set in the interview context.
        }
    }

    if (loading) {
        return (
            <main className='loading-screen'>
                <h1>Loading your interview plan...</h1>
            </main>
        )
    }

    return (
        <div className='home-page'>

            <header className='dashboard-topbar'>
                <Link className='dashboard-brand' to='/'>GenHire</Link>
                <div className='dashboard-user'>
                    <span>{user?.isGuest ? "Guest mode" : user?.username || "Workspace"}</span>
                    <button type='button' onClick={handleSignOut}>Logout</button>
                </div>
            </header>

            <section className='dashboard-hero'>

    <div>

        <p className='dashboard-eyebrow'>
            Interview workspace
        </p>

        <h1>
            Create a custom interview plan.
        </h1>

        <p>
            Paste the target role, add your profile,
            and generate focused questions,
            skill gaps, and a day-by-day prep roadmap.
        </p>

        <div
            style={{
                marginTop: "1rem",
                display: "flex",
                gap: "1rem",
                flexWrap: "wrap"
            }}
        >

            <Link
                to="/voice-interview"
                className="landing-button"
            >
                🎤 Start AI Voice Interview
            </Link>

        </div>

    </div>

    <div
        className='dashboard-stats'
        aria-label='Dashboard stats'
    >

        <div>
            <strong>{reports.length}</strong>
            <span>Saved reports</span>
        </div>

        <div>
            <strong>{jobDescription.length}</strong>
            <span>Job chars</span>
        </div>

        <div>
            <strong>{resumeFileName ? "PDF" : "Text"}</strong>
            <span>Profile input</span>
        </div>

    </div>

</section>

            <section className='workspace-grid'>
                <div className='interview-card'>
                    <div className='interview-card__header'>
                        <div>
                            <p className='dashboard-eyebrow'>Generator</p>
                            <h2>Build your plan</h2>
                        </div>
                        <span>Approx 30s</span>
                    </div>
                    <div className='interview-card__body'>

                    {/* Left Panel - Job Description */}
                    <div className='panel panel--left'>
                        <div className='panel__header'>
                            <span className='panel__icon'>
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>
                            </span>
                            <h2>Target Job Description</h2>
                            <span className='badge badge--required'>Required</span>
                        </div>
                        <textarea
                            value={jobDescription}
                            onChange={(e) => { setJobDescription(e.target.value) }}
                            className='panel__textarea'
                            placeholder={`Paste the full job description here...\ne.g. 'Senior Frontend Engineer at Google requires proficiency in React, TypeScript, and large-scale system design...'`}
                            maxLength={5000}
                        />
                        <div className='char-counter'>{jobDescription.length} / 5000 chars</div>
                    </div>

                    {/* Vertical Divider */}
                    <div className='panel-divider' />

                    {/* Right Panel - Profile */}
                    <div className='panel panel--right'>
                        <div className='panel__header'>
                            <span className='panel__icon'>
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                            </span>
                            <h2>Your Profile</h2>
                        </div>

                        {/* Upload Resume */}
                        <div className='upload-section'>
                            <label className='section-label'>
                                Upload Resume
                                <span className='badge badge--best'>Best Results</span>
                            </label>
                            <label className='dropzone' htmlFor='resume'>
                                <span className='dropzone__icon'>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 16 12 12 8 16" /><line x1="12" y1="12" x2="12" y2="21" /><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" /></svg>
                                </span>
                                <p className='dropzone__title'>{resumeFileName || "Click to upload or drag & drop"}</p>
                                <p className='dropzone__subtitle'>PDF only (Max 3MB)</p>
                                <input
                                    ref={resumeInputRef}
                                    hidden
                                    type='file'
                                    id='resume'
                                    name='resume'
                                    accept='application/pdf,.pdf'
                                    onChange={(event) => setResumeFileName(event.target.files?.[ 0 ]?.name || "")}
                                />
                            </label>
                        </div>

                        {/* OR Divider */}
                        <div className='or-divider'><span>OR</span></div>

                        {/* Quick Self-Description */}
                        <div className='self-description'>
                            <label className='section-label' htmlFor='selfDescription'>Quick Self-Description</label>
                            <textarea
                                value={selfDescription}
                                onChange={(e) => { setSelfDescription(e.target.value) }}
                                id='selfDescription'
                                name='selfDescription'
                                className='panel__textarea panel__textarea--short'
                                placeholder="Briefly describe your experience, key skills, and years of experience if you don't have a resume handy..."
                            />
                        </div>

                        {/* Info Box */}
                        <div className='info-box'>
                            <span className='info-box__icon'>
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" stroke="#1a1f27" strokeWidth="2" /><line x1="12" y1="16" x2="12.01" y2="16" stroke="#1a1f27" strokeWidth="2" /></svg>
                            </span>
                            <p>Either a <strong>Resume</strong> or a <strong>Self Description</strong> is required to generate a personalized plan.</p>
                        </div>

                        {error && (
                            <div className='error-box'>
                                {error}
                            </div>
                        )}
                    </div>
                </div>

                {/* Card Footer */}
                <div className='interview-card__footer'>
                    <span className='footer-info'>AI-Powered Strategy Generation &bull; Approx 30s</span>
                    <button
                        onClick={handleGenerateReport}
                        disabled={loading}
                        className='generate-btn'>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" /></svg>
                        {loading ? "Generating..." : "Generate My Interview Strategy"}
                    </button>
                </div>
            </div>

            {/* Recent Reports List */}
                <aside className='dashboard-side-panel'>
                    <p className='dashboard-eyebrow'>How it works</p>
                    <h2>From role to roadmap</h2>
                    <div className='flow-list'>
                        <div>
                            <span>1</span>
                            <p>Add the role requirements.</p>
                        </div>
                        <div>
                            <span>2</span>
                            <p>Upload a resume or describe your background.</p>
                        </div>
                        <div>
                            <span>3</span>
                            <p>Review your questions, gaps, and preparation plan.</p>
                        </div>
                    </div>
                    {user?.isGuest && (
                        <div className='guest-note'>
                            Guest reports are not saved. Register to keep your plans.
                        </div>
                    )}
                </aside>
            </section>

            <section className='recent-reports'>
                <div className='recent-reports__header'>
                    <div>
                        <p className='dashboard-eyebrow'>History</p>
                        <h2>Recent interview plans</h2>
                    </div>
                    {!user?.isGuest && reports.length > 0 && <span>{reports.length} total</span>}
                </div>

                {reports.length > 0 ? (
                    <ul className='reports-list'>
                        {reports.map(report => (
                            <li key={report._id} className='report-item' onClick={() => navigate(`/interview/${report._id}`)}>
                                <h3>{report.title || 'Untitled Position'}</h3>
                                <p className='report-meta'>Generated on {new Date(report.createdAt).toLocaleDateString()}</p>
                                <p className={`match-score ${report.matchScore >= 80 ? 'score--high' : report.matchScore >= 60 ? 'score--mid' : 'score--low'}`}>Match Score: {report.matchScore}%</p>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <div className='empty-reports'>
                        <strong>No saved reports yet</strong>
                        <span>{user?.isGuest ? "Guest reports appear after generation but are not saved." : "Generate your first strategy and it will appear here."}</span>
                    </div>
                )}
            </section>

            {/* Page Footer */}
            <footer className='page-footer'>
                <a href='#'>Privacy Policy</a>
                <a href='#'>Terms of Service</a>
                <a href='#'>Help Center</a>
            </footer>
        </div>
    )
}

export default Home
