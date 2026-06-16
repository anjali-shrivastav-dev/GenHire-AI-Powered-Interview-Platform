import React,{useState} from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import "../auth.form.scss"

const Register = () => {

    const navigate = useNavigate()
    const [ username, setUsername ] = useState("")
    const [ email, setEmail ] = useState("")
    const [ password, setPassword ] = useState("")
    const [ error, setError ] = useState("")

    const {loading,handleRegister} = useAuth()
    
    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")
        try {
            await handleRegister({username,email,password})
            navigate("/login")
        } catch (err) {
            setError(err.response?.data?.message || err.message || "Unable to register")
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
                        <p className="auth-eyebrow">Create your workspace</p>
                        <h1>Save every AI-generated plan and come back prepared.</h1>
                        <p className="auth-copy">Register to keep interview reports, skill gaps, preparation plans, and tailored resume downloads attached to your account.</p>
                    </div>
                    <div className="auth-preview" aria-hidden="true">
                        <span>Resume aware</span>
                        <strong>Smart prep</strong>
                        <small>Questions, gaps, roadmap</small>
                    </div>
                </div>

                <div className="form-container">
                <p className="form-kicker">New account</p>
                <h2>Register</h2>
                {error && <p className="form-error">{error}</p>}

                <form onSubmit={handleSubmit}>

                    <div className="input-group">
                        <label htmlFor="username">Username</label>
                        <input
                            onChange={(e) => { setUsername(e.target.value) }}
                            type="text" id="username" name='username' placeholder='Enter username' />
                    </div>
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

                    <button className='auth-submit' disabled={loading}>Register</button>

                </form>

                <p>Already have an account? <Link to={"/login"} >Login</Link> </p>
            </div>
            </section>
        </main>
    )
}

export default Register
