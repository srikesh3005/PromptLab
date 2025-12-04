import { useState } from 'react'

interface RunResult {
    model: string;
    output: string;
    tokens: number;
    latency_ms: number;
    cost_estimate: number;
}

export default function PromptEditor() {
    const [prompt, setPrompt] = useState('')
    const [results, setResults] = useState<RunResult[]>([])
    const [loading, setLoading] = useState(false)
    const [selectedModels, setSelectedModels] = useState<string[]>(['openai', 'claude', 'gemini'])

    const handleRun = async () => {
        setLoading(true)
        try {
            const response = await fetch('/api/run', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prompt, models: selectedModels }),
            })
            const data = await response.json()
            setResults(data)
        } catch (error) {
            console.error('Error running prompt:', error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="p-8 max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">PromptLab Editor</h1>

            <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Prompt</label>
                <textarea
                    className="w-full p-4 border rounded-lg shadow-sm h-32 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Enter your prompt here..."
                />
            </div>

            <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Models</label>
                <div className="flex gap-4">
                    {['openai', 'claude', 'gemini'].map(model => (
                        <label key={model} className="flex items-center space-x-2">
                            <input
                                type="checkbox"
                                checked={selectedModels.includes(model)}
                                onChange={(e) => {
                                    if (e.target.checked) setSelectedModels([...selectedModels, model])
                                    else setSelectedModels(selectedModels.filter(m => m !== model))
                                }}
                                className="rounded text-blue-600 focus:ring-blue-500"
                            />
                            <span className="capitalize">{model}</span>
                        </label>
                    ))}
                </div>
            </div>

            <button
                onClick={handleRun}
                disabled={loading || !prompt}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
                {loading ? 'Running...' : 'Run Experiment'}
            </button>

            {results.length > 0 && (
                <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                    {results.map((result, idx) => (
                        <div key={idx} className="border rounded-lg p-4 bg-white shadow-sm">
                            <h3 className="font-semibold text-lg mb-2 capitalize">{result.model}</h3>
                            <div className="bg-gray-50 p-3 rounded text-sm font-mono mb-3 whitespace-pre-wrap">
                                {result.output}
                            </div>
                            <div className="text-xs text-gray-500 flex justify-between">
                                <span>{result.latency_ms}ms</span>
                                <span>{result.tokens} tokens</span>
                                <span>${result.cost_estimate.toFixed(4)}</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
