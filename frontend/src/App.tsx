import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Layout from './components/Layout'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Signup from './pages/Signup'
import ForgotPassword from './pages/ForgotPassword'
import PromptEditor from './pages/PromptEditor'
import Collections from './pages/Collections'
import History from './pages/History'
import Settings from './pages/Settings'

function Experiments() {
    return (
        <div className="p-8">
            <h1 className="text-2xl font-semibold text-app-text-light mb-4">Experiments</h1>
            <p className="text-app-text">Run and manage experiments here.</p>
            <p className="text-app-text mt-2 text-sm">Coming soon: Batch testing, dataset evaluation, and performance metrics.</p>
        </div>
    )
}

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    {/* Public Routes */}
                    <Route path="/" element={<Landing />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                    <Route path="/forgot-password" element={<ForgotPassword />} />

                    {/* Protected Routes */}
                    <Route
                        path="/app"
                        element={
                            <ProtectedRoute>
                                <Layout />
                            </ProtectedRoute>
                        }
                    >
                        <Route index element={<PromptEditor />} />
                        <Route path="collections" element={<Collections />} />
                        <Route path="history" element={<History />} />
                        <Route path="experiments" element={<Experiments />} />
                        <Route path="settings" element={<Settings />} />
                    </Route>
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    )
}

export default App
