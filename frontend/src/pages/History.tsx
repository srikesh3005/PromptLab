import { useState, useEffect, useMemo } from 'react'
import { getUserRuns } from '../lib/runs'
import { Run } from '../types/firestore'
import { useNavigate } from 'react-router-dom'

const DEMO_USER_ID = 'demo-user-123'

export default function History() {
    const [runs, setRuns] = useState<(Run & { id: string })[]>([])
    const [loading, setLoading] = useState(true)
    const [searchQuery, setSearchQuery] = useState('')
    const [selectedModel, setSelectedModel] = useState<string>('all')
    const [expandedRun, setExpandedRun] = useState<string | null>(null)
    const navigate = useNavigate()

    useEffect(() => {
        async function fetchHistory() {
            try {
                const data = await getUserRuns(DEMO_USER_ID, 100)
                setRuns(data)
            } catch (error) {
                console.error('Error fetching history:', error)
            } finally {
                setLoading(false)
            }
        }
        fetchHistory()
    }, [])

    // Get unique models from all runs
    const uniqueModels = useMemo(() => {
        const models = new Set<string>()
        runs.forEach((run) => {
            run.results?.forEach((r) => models.add(r.model))
        })
        return Array.from(models).sort()
    }, [runs])

    // Filter runs based on search and model filter
    const filteredRuns = useMemo(() => {
        return runs.filter((run) => {
            const matchesSearch = searchQuery === '' ||
                run.prompt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                run.results?.some(r => r.output.toLowerCase().includes(searchQuery.toLowerCase()))

            const matchesModel = selectedModel === 'all' ||
                run.results?.some(r => r.model === selectedModel)

            return matchesSearch && matchesModel
        })
    }, [runs, searchQuery, selectedModel])

    const formatTime = (timestamp: any) => {
        if (!timestamp) return ''
        const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp)
        return date.toLocaleString()
    }

    const handleRerun = (run: Run & { id: string }) => {
        // Navigate to prompt editor with the prompt pre-filled
        navigate('/', { state: { prompt: run.prompt } })
    }

    if (loading) {
        return (
            <div className="p-8">
                <h1 className="text-2xl font-semibold text-app-text-light mb-6">History</h1>
                <div className="flex items-center justify-center h-64">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-orange"></div>
                </div>
            </div>
        )
    }

    return (
        <div className="p-8">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-semibold text-app-text-light">History</h1>
                    <p className="text-sm text-app-text mt-1">{filteredRuns.length} runs found</p>
                </div>
            </div>

            {/* Filters */}
            <div className="flex gap-4 mb-6">
                {/* Search */}
                <div className="flex-1 relative">
                    <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-app-text" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <input
                        type="text"
                        placeholder="Search prompts or outputs..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 bg-app-input text-app-text-light placeholder-app-text rounded-lg border border-app-border/50 focus:border-brand-orange focus:outline-none text-sm"
                    />
                </div>

                {/* Model Filter */}
                <div className="relative">
                    <select
                        value={selectedModel}
                        onChange={(e) => setSelectedModel(e.target.value)}
                        className="appearance-none bg-app-input text-app-text-light px-4 py-2.5 pr-10 rounded-lg border border-app-border/50 focus:border-brand-orange focus:outline-none cursor-pointer text-sm min-w-[180px]"
                    >
                        <option value="all">All Models</option>
                        {uniqueModels.map((model) => (
                            <option key={model} value={model}>{model}</option>
                        ))}
                    </select>
                    <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-app-text pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </div>
            </div>

            {/* History List */}
            {filteredRuns.length === 0 ? (
                <div className="bg-app-card rounded-xl border border-app-border/30 p-8 text-center">
                    <p className="text-app-text">No runs match your filters.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {filteredRuns.map((run) => (
                        <div
                            key={run.id}
                            className="bg-app-card rounded-xl border border-app-border/30 overflow-hidden"
                        >
                            {/* Run Header */}
                            <div
                                className="p-4 cursor-pointer hover:bg-app-input/30 transition-colors duration-200"
                                onClick={() => setExpandedRun(expandedRun === run.id ? null : run.id)}
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                        <p className="text-app-text-light font-medium mb-2">
                                            {run.prompt.length > 100 ? `${run.prompt.slice(0, 100)}...` : run.prompt}
                                        </p>
                                        <div className="flex items-center gap-4 text-xs text-app-text">
                                            <span>{run.results?.length || 0} model{(run.results?.length || 0) !== 1 ? 's' : ''}</span>
                                            <span>•</span>
                                            <span>{run.results?.reduce((sum, r) => sum + r.tokens, 0) || 0} total tokens</span>
                                            <span>•</span>
                                            <span>{formatTime(run.createdAt)}</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2 ml-4">
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation()
                                                handleRerun(run)
                                            }}
                                            className="px-3 py-1.5 text-xs font-medium text-brand-orange hover:bg-brand-orange/10 rounded-lg transition-colors duration-200"
                                        >
                                            Re-run
                                        </button>
                                        <svg
                                            className={`w-5 h-5 text-app-text transition-transform duration-200 ${expandedRun === run.id ? 'rotate-180' : ''}`}
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </div>
                                </div>
                            </div>

                            {/* Expanded Results */}
                            {expandedRun === run.id && run.results && (
                                <div className="border-t border-app-border/30 p-4 bg-app-bg/50">
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                        {run.results.map((result, idx) => (
                                            <div key={idx} className="bg-app-input rounded-lg p-3">
                                                <div className="flex items-center justify-between mb-2">
                                                    <span className="text-sm font-medium text-app-text-light">{result.model}</span>
                                                    <span className="text-xs text-app-text">{result.tokens} tokens</span>
                                                </div>
                                                <p className="text-sm text-app-text-light font-mono whitespace-pre-wrap max-h-40 overflow-auto">
                                                    {result.output}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
