import { useState, useEffect } from 'react'
import { createRun, getUserRuns, CreateRunInput } from '../lib/runs'
import { callMultipleModels, MODEL_OPTIONS, ModelKey, LLMResponse } from '../lib/openrouter'
import { Run, RunResult } from '../types/firestore'
import { useAuth } from '../contexts/AuthContext'

export default function PromptEditor() {
    const { user } = useAuth()
    const [prompt, setPrompt] = useState('')
    const [environment, setEnvironment] = useState('Default Environment')
    const [selectedModels, setSelectedModels] = useState<ModelKey[]>(['kimi-k2'])
    const [results, setResults] = useState<LLMResponse[]>([])
    const [loading, setLoading] = useState(false)
    const [recentRuns, setRecentRuns] = useState<(Run & { id: string })[]>([])
    const [loadingRuns, setLoadingRuns] = useState(true)

    const userId = user?.uid || ''

    // Fetch recent runs on mount
    useEffect(() => {
        if (!userId) return
        async function fetchRuns() {
            try {
                const runs = await getUserRuns(userId, 10)
                setRecentRuns(runs)
            } catch (error) {
                console.error('Error fetching runs:', error)
            } finally {
                setLoadingRuns(false)
            }
        }
        fetchRuns()
    }, [])

    const toggleModel = (modelKey: ModelKey) => {
        setSelectedModels((prev) =>
            prev.includes(modelKey)
                ? prev.filter((m) => m !== modelKey)
                : [...prev, modelKey]
        )
    }

    const handleRun = async () => {
        if (!prompt.trim() || selectedModels.length === 0) return

        setLoading(true)
        setResults([])

        try {
            // Call all selected models in parallel
            const responses = await callMultipleModels(selectedModels, prompt)
            setResults(responses)

            // Convert to RunResult format and save to Firestore
            const runResults: RunResult[] = responses.map((r) => ({
                model: r.model,
                output: r.output,
                tokens: r.tokens,
                latency_ms: r.latency_ms,
                cost_estimate: r.cost_estimate,
            }))

            const runInput: CreateRunInput = {
                userId,
                prompt,
                results: runResults,
            }

            await createRun(runInput)

            // Refresh recent runs
            const updatedRuns = await getUserRuns(userId, 10)
            setRecentRuns(updatedRuns)
        } catch (error) {
            console.error('Error running prompt:', error)
        } finally {
            setLoading(false)
        }
    }

    const formatTime = (timestamp: any) => {
        if (!timestamp) return ''
        const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp)
        return date.toLocaleString()
    }

    return (
        <div className="flex h-screen">
            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Header */}
                <header className="flex items-center justify-between px-6 py-4 border-b border-app-border/30 shrink-0">
                    <div className="relative">
                        <select
                            value={environment}
                            onChange={(e) => setEnvironment(e.target.value)}
                            className="appearance-none bg-app-card text-app-text-light px-4 py-2.5 pr-10 rounded-lg border border-app-border/50 focus:border-brand-orange focus:outline-none cursor-pointer text-sm font-medium"
                        >
                            <option value="Default Environment">Default Environment</option>
                            <option value="Development">Development</option>
                            <option value="Staging">Staging</option>
                            <option value="Production">Production</option>
                        </select>
                        <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-app-text pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>

                    <div className="flex items-center gap-3">
                        <span className="text-sm text-app-text">
                            {selectedModels.length} model{selectedModels.length !== 1 ? 's' : ''} selected
                        </span>
                        <button
                            onClick={handleRun}
                            disabled={loading || !prompt || selectedModels.length === 0}
                            className="flex items-center gap-2 px-6 py-2.5 bg-brand-orange hover:bg-brand-orange-light text-white font-medium rounded-lg transition-colors duration-200 shadow-lg shadow-brand-orange/20 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M8 5v14l11-7z" />
                            </svg>
                            {loading ? 'Running...' : 'Run All'}
                        </button>
                    </div>
                </header>

                {/* Content */}
                <div className="flex-1 overflow-auto p-6">
                    {/* Editor Card */}
                    <div className="bg-app-card rounded-xl border border-app-border/30 p-5 mb-6">
                        <h2 className="text-lg font-semibold text-app-text-light mb-4">Editor</h2>

                        <div className="mb-4">
                            <label className="block text-sm font-medium text-app-text-light mb-2">Prompt</label>
                            <textarea
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                placeholder="// Type your prompt here..."
                                className="w-full h-32 px-4 py-3 bg-app-input text-app-text-light placeholder-app-text font-mono text-sm rounded-lg border border-app-border/50 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange focus:outline-none resize-none transition-all duration-200"
                            />
                        </div>

                        {/* Model Selection */}
                        <div>
                            <label className="block text-sm font-medium text-app-text-light mb-3">Select Models</label>
                            <div className="flex flex-wrap gap-2">
                                {MODEL_OPTIONS.map((model) => (
                                    <button
                                        key={model.key}
                                        onClick={() => toggleModel(model.key)}
                                        className={`px-3 py-1.5 text-xs font-medium rounded-full transition-all duration-200 ${selectedModels.includes(model.key)
                                            ? 'bg-brand-orange text-white'
                                            : 'bg-app-input text-app-text hover:bg-app-border/50 hover:text-app-text-light'
                                            }`}
                                    >
                                        {model.name}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Results Section */}
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-semibold text-app-text-light">Results</h2>
                            {results.length > 0 && (
                                <span className="text-sm text-app-text">
                                    {results.length} response{results.length !== 1 ? 's' : ''}
                                </span>
                            )}
                        </div>

                        {loading ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {selectedModels.map((key) => (
                                    <div key={key} className="bg-app-card rounded-xl border border-app-border/30 p-4 animate-pulse">
                                        <div className="h-4 bg-app-input rounded w-1/2 mb-3"></div>
                                        <div className="h-20 bg-app-input rounded"></div>
                                    </div>
                                ))}
                            </div>
                        ) : results.length === 0 ? (
                            <div className="bg-app-input rounded-lg p-8 text-center border border-app-border/30">
                                <p className="text-app-text">Select models and run a prompt to see results here.</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {results.map((result, index) => (
                                    <div
                                        key={index}
                                        className="bg-app-card rounded-xl border border-app-border/30 p-4 flex flex-col"
                                    >
                                        {/* Model Header */}
                                        <div className="flex items-center justify-between mb-3">
                                            <h3 className="font-semibold text-app-text-light text-sm">{result.model}</h3>
                                            <span className="text-xs text-brand-orange font-medium">Free</span>
                                        </div>

                                        {/* Stats */}
                                        <div className="flex gap-4 mb-3 text-xs text-app-text">
                                            <span>{(result.latency_ms / 1000).toFixed(1)}s</span>
                                            <span>{result.tokens} tokens</span>
                                        </div>

                                        {/* Output */}
                                        <div className="flex-1 bg-app-input rounded-lg p-3 overflow-auto max-h-60">
                                            <p className="text-app-text-light text-sm whitespace-pre-wrap font-mono">
                                                {result.output}
                                            </p>
                                        </div>

                                        {/* Copy Button */}
                                        <button
                                            onClick={() => navigator.clipboard.writeText(result.output)}
                                            className="mt-3 flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-app-text hover:text-app-text-light bg-app-input hover:bg-app-border/50 rounded-lg transition-colors duration-200"
                                        >
                                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                            </svg>
                                            Copy
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Recent Runs Sidebar */}
            <aside className="w-72 border-l border-app-border/30 bg-app-sidebar overflow-auto shrink-0">
                <div className="p-4 border-b border-app-border/30">
                    <h3 className="text-sm font-semibold text-app-text-light">Recent Runs</h3>
                </div>

                {loadingRuns ? (
                    <div className="p-4 text-center text-app-text text-sm">Loading...</div>
                ) : recentRuns.length === 0 ? (
                    <div className="p-4 text-center text-app-text text-sm">No runs yet</div>
                ) : (
                    <div className="divide-y divide-app-border/30">
                        {recentRuns.map((run) => (
                            <button
                                key={run.id}
                                onClick={() => {
                                    setPrompt(run.prompt)
                                    if (run.results?.length > 0) {
                                        setResults(run.results.map(r => ({
                                            model: r.model,
                                            output: r.output,
                                            tokens: r.tokens,
                                            latency_ms: r.latency_ms,
                                            cost_estimate: r.cost_estimate,
                                        })))
                                    }
                                }}
                                className="w-full p-4 text-left hover:bg-app-card transition-colors duration-200"
                            >
                                <p className="text-app-text-light text-sm font-medium truncate mb-1">
                                    {run.prompt.slice(0, 40)}...
                                </p>
                                <div className="flex items-center gap-2 text-xs text-app-text">
                                    <span>{run.results?.length || 0} models</span>
                                    <span>•</span>
                                    <span>{formatTime(run.createdAt)}</span>
                                </div>
                            </button>
                        ))}
                    </div>
                )}
            </aside>
        </div>
    )
}
