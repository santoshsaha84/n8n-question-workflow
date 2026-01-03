import React, { useRef, useState } from "react"
import { useAuth } from "../contexts/AuthContext"

export default function Login() {
    const emailRef = useRef()
    const passwordRef = useRef()
    const { signup, login, googleSignIn } = useAuth()
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)
    const [isLogin, setIsLogin] = useState(true)

    async function handleSubmit(e) {
        e.preventDefault()

        try {
            setError("")
            setLoading(true)
            if (isLogin) {
                await login(emailRef.current.value, passwordRef.current.value)
            } else {
                await signup(emailRef.current.value, passwordRef.current.value)
            }
        } catch (err) {
            console.error(err)
            setError("Failed to " + (isLogin ? "log in" : "create an account") + ": " + err.message)
        }

        setLoading(false)
    }

    async function handleGoogleSignIn() {
        try {
            setError("")
            setLoading(true)
            await googleSignIn()
        } catch (err) {
            console.error(err)
            setError("Failed to log in with Google: " + err.message)
        }
        setLoading(false)
    }

    return (
        <div className="card login-card">
            <h1>{isLogin ? "Welcome Back" : "Sign Up"}</h1>
            <p className="subtitle">{isLogin ? "Log in to continue asking questions" : "Create an account to get started"}</p>

            {error && <div className="error-message">{error}</div>}

            <form onSubmit={handleSubmit} className="input-group">
                <label>Email</label>
                <input type="email" ref={emailRef} required className="auth-input" />

                <label>Password</label>
                <input type="password" ref={passwordRef} required className="auth-input" />

                <button disabled={loading} type="submit" className="auth-button">
                    {isLogin ? "Log In" : "Sign Up"}
                </button>
            </form>

            <div className="divider">
                <span>or</span>
            </div>

            <button disabled={loading} onClick={handleGoogleSignIn} className="google-button">
                Sign in with Google
            </button>

            <div className="auth-toggle">
                {isLogin ? "Need an account? " : "Already have an account? "}
                <span onClick={() => setIsLogin(!isLogin)} className="link-text">
                    {isLogin ? "Sign Up" : "Log In"}
                </span>
            </div>
        </div>
    )
}
