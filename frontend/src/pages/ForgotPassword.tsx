import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function ForgotPassword() {
    const [email, setEmail] = useState('')
    const [error, setError] = useState('')
    const [success, setSuccess] = useState(false)
    const [loading, setLoading] = useState(false)
    const { resetPassword } = useAuth()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError('')
        setSuccess(false)
        setLoading(true)

        try {
            await resetPassword(email)
            setSuccess(true)
        } catch (err: any) {
            setError(err.message || 'Failed to send reset email')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-app-bg flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                <div className="bg-app-card rounded-2xl border border-app-border/30 p-8">
                    {/* Logo */}
                    <h1 className="text-2xl font-bold text-brand-orange text-center mb-8 italic">
                        PromptLab
                    </h1>

                    <h2 className="text-xl font-semibold text-app-text-light mb-2">Reset Password</h2>
                    <p className="text-app-text text-sm mb-6">
                        Enter your email and we'll send you a link to reset your password.
                    </p>

                    {error && (
                        <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
                            {error}
                        </div>
                    )}

                    {success ? (
                        <div className="mb-4 p-3 bg-green-500/10 border border-green-500/30 rounded-lg text-green-400 text-sm">
                            Check your email for password reset instructions.
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit}>
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-app-text-light mb-2">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter your email"
                                    className="w-full px-4 py-3 bg-app-input text-app-text-light placeholder-app-text rounded-lg border border-app-border/50 focus:border-brand-orange focus:outline-none"
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-3 bg-brand-orange hover:bg-brand-orange-light text-white font-semibold rounded-lg transition-colors duration-200 disabled:opacity-50"
                            >
                                {loading ? 'Sending...' : 'Send Reset Link'}
                            </button>
                        </form>
                    )}

                    <p className="text-center text-app-text mt-6">
                        <Link to="/login" className="text-brand-orange hover:text-brand-orange-light font-medium">
                            Back to Login
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    )
}
