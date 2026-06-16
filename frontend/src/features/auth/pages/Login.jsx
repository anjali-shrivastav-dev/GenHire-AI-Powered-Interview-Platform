import React,{useState} from 'react'
import { useNavigate, Link } from 'react-router-dom'
import "../auth.form.scss"
import { useAuth } from '../hooks/useAuth'

const Login = () => {

    const { loading, handleLogin } = useAuth()
    const navigate = useNavigate()

    const [ email, setEmail ] = useState("")
    const [ password, setPassword ] = useState("")
    const [ error, setError ] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")
        try {
            await handleLogin({email,password})
            navigate('/dashboard')
        } catch (err) {
            setError(err.response?.data?.message || err.message || "Unable to login")
        }
    }

    if(loading){
        return (<main className="auth-page"><h1>Loading...</h1></main>)
    }


    return (
        <main className="auth-page">
            <section className="auth-shell">
                <div className="auth-brand-panel">
                    <Link className="auth-brand" to="/">GenHire</Link>
                    <div>
                        <p className="auth-eyebrow">Welcome back</p>
                        <h1>Pick up your interview prep exactly where you left it.</h1>
                        <p className="auth-copy">Sign in to view saved reports, download tailored resumes, and keep your role-specific preparation plans in one place.</p>
                    </div>
                    <div className="auth-preview" aria-hidden="true">
                        <span>Technical questions</span>
                        <strong>92% match</strong>
                        <small>5-day roadmap ready</small>
                    </div>
                </div>

                <div className="form-container">
                <p className="form-kicker">Account access</p>
                <h2>Login</h2>
                {error && <p className="form-error">{error}</p>}
                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label htmlFor="email">Email</label>
                        <input
                            onChange={(e) => { setEmail(e.target.value) }}
                            type="email" id="email" name='email' placeholder='Enter email address' />
                    </div>
                    <div className="input-group">
                        <label htmlFor="password">Password</label>
                        <input
                            onChange={(e) => { setPassword(e.target.value) }}
                            type="password" id="password" name='password' placeholder='Enter password' />
                    </div>
                    <button className='auth-submit' disabled={loading}>Login</button>
                </form>
                <p>Don't have an account? <Link to={"/register"} >Register</Link> </p>
            </div>
            </section>
        </main>
    )
}

export default Login
