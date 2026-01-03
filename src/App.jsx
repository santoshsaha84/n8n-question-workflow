import { useState } from 'react'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import Login from './components/Login'

function Dashboard() {
  const [question, setQuestion] = useState('')
  const [response, setResponse] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const { currentUser, logout } = useAuth()

  const handleAsk = async () => {
    if (!question.trim()) return

    setLoading(true)
    setError(null)
    setResponse(null)

    try {
      // The proxy in vite.config.js forwards this to http://localhost:5678/webhook/CI-CD-Ask_AI
      const res = await fetch('/webhook/CI-CD-Ask_AI', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          // Optional: Send user ID if you want to track who asked what in n8n
          'X-User-ID': currentUser.uid,
          'X-User-Email': currentUser.email
        },
        body: JSON.stringify({
          question: question,
          body: {
            question: question
          }
        }),
      })

      if (!res.ok) {
        throw new Error(`Server responded with ${res.status}`)
      }

      const data = await res.json()
      setResponse(data.answer || JSON.stringify(data, null, 2) || "Request processed successfully (No content returned)")

    } catch (err) {
      console.error(err)
      setError(err.message || 'Failed to connect to AI service')
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleAsk()
    }
  }

  async function handleLogout() {
    try {
      await logout()
    } catch {
      setError("Failed to log out")
    }
  }

  return (
    <>
      <button className="logout-button" onClick={handleLogout}>
        Log Out ({currentUser.email})
      </button>
      <div className="card">
        <h1>AI Assistant</h1>
        <p className="subtitle">Ask any question and get an instant AI-powered response.</p>

        <div className="input-group">
          <label htmlFor="question-input">Your Question</label>
          <textarea
            id="question-input"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your question here (e.g., Explain Quantum Computing)..."
            disabled={loading}
          />
        </div>

        <button onClick={handleAsk} disabled={loading || !question.trim()}>
          {loading ? (
            <>
              <div className="spinner"></div>
              Processing...
            </>
          ) : (
            'Ask AI'
          )}
        </button>

        {error && <div className="error-message">Error: {error}</div>}

        {response && (
          <div className="result-area">
            <span className="result-label">AI Response</span>
            <div className="result-content">{response}</div>
          </div>
        )}
      </div>
    </>
  )
}

function PrivateRoute({ children }) {
  const { currentUser } = useAuth()
  return currentUser ? children : <Login />
}

function App() {
  return (
    <AuthProvider>
      <PrivateRoute>
        <Dashboard />
      </PrivateRoute>
    </AuthProvider>
  )
}

export default App
