import PromptEditor from './pages/PromptEditor'

function App() {
    // Simple routing: just render PromptEditor for now, or check path if needed
    // For this skeleton, we just render the main page.
    return (
        <div className="min-h-screen bg-gray-50">
            <PromptEditor />
        </div>
    )
}

export default App
