import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
    Collection,
    Prompt,
    getUserCollections,
    createCollection,
    updateCollection,
    deleteCollection,
    getCollectionPrompts,
    addPromptToCollection,
    deletePrompt,
} from '../lib/collections'

const DEMO_USER_ID = 'demo-user-123'

export default function Collections() {
    const [collections, setCollections] = useState<Collection[]>([])
    const [loading, setLoading] = useState(true)
    const [showNewModal, setShowNewModal] = useState(false)
    const [showPromptsModal, setShowPromptsModal] = useState<Collection | null>(null)
    const [prompts, setPrompts] = useState<Prompt[]>([])
    const [newName, setNewName] = useState('')
    const [newDescription, setNewDescription] = useState('')
    const [newPrompt, setNewPrompt] = useState('')
    const [editingCollection, setEditingCollection] = useState<Collection | null>(null)
    const navigate = useNavigate()

    useEffect(() => {
        fetchCollections()
    }, [])

    const fetchCollections = async () => {
        try {
            const data = await getUserCollections(DEMO_USER_ID)
            setCollections(data)
        } catch (error) {
            console.error('Error fetching collections:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleCreate = async () => {
        if (!newName.trim()) return
        try {
            await createCollection(DEMO_USER_ID, newName, newDescription)
            setNewName('')
            setNewDescription('')
            setShowNewModal(false)
            fetchCollections()
        } catch (error) {
            console.error('Error creating collection:', error)
        }
    }

    const handleUpdate = async () => {
        if (!editingCollection || !newName.trim()) return
        try {
            await updateCollection(editingCollection.id!, newName, newDescription)
            setEditingCollection(null)
            setNewName('')
            setNewDescription('')
            fetchCollections()
        } catch (error) {
            console.error('Error updating collection:', error)
        }
    }

    const handleDelete = async (id: string) => {
        if (!confirm('Delete this collection and all its prompts?')) return
        try {
            await deleteCollection(id)
            fetchCollections()
        } catch (error) {
            console.error('Error deleting collection:', error)
        }
    }

    const openPromptsModal = async (collection: Collection) => {
        setShowPromptsModal(collection)
        try {
            const data = await getCollectionPrompts(collection.id!)
            setPrompts(data)
        } catch (error) {
            console.error('Error fetching prompts:', error)
        }
    }

    const handleAddPrompt = async () => {
        if (!newPrompt.trim() || !showPromptsModal) return
        try {
            await addPromptToCollection(showPromptsModal.id!, newPrompt)
            setNewPrompt('')
            const data = await getCollectionPrompts(showPromptsModal.id!)
            setPrompts(data)
            fetchCollections()
        } catch (error) {
            console.error('Error adding prompt:', error)
        }
    }

    const handleDeletePrompt = async (promptId: string) => {
        if (!showPromptsModal) return
        try {
            await deletePrompt(promptId, showPromptsModal.id!)
            const data = await getCollectionPrompts(showPromptsModal.id!)
            setPrompts(data)
            fetchCollections()
        } catch (error) {
            console.error('Error deleting prompt:', error)
        }
    }

    const loadPromptToEditor = (content: string) => {
        navigate('/', { state: { prompt: content } })
    }

    if (loading) {
        return (
            <div className="p-8">
                <h1 className="text-2xl font-semibold text-app-text-light mb-6">Collections</h1>
                <div className="flex items-center justify-center h-64">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-orange"></div>
                </div>
            </div>
        )
    }

    return (
        <div className="p-8">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-2xl font-semibold text-app-text-light">Collections</h1>
                <button
                    onClick={() => setShowNewModal(true)}
                    className="flex items-center gap-2 px-5 py-2.5 bg-brand-orange hover:bg-brand-orange-light text-white font-medium rounded-lg transition-colors duration-200 shadow-lg shadow-brand-orange/20"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    New Collection
                </button>
            </div>

            {/* Collections Grid */}
            {collections.length === 0 ? (
                <div className="bg-app-card rounded-xl border border-app-border/30 p-8 text-center">
                    <p className="text-app-text mb-4">No collections yet. Create one to organize your prompts.</p>
                    <button
                        onClick={() => setShowNewModal(true)}
                        className="text-brand-orange hover:text-brand-orange-light font-medium"
                    >
                        Create your first collection
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {collections.map((col) => (
                        <div
                            key={col.id}
                            className="bg-app-card rounded-xl border border-app-border/30 p-5 hover:border-app-border/50 transition-all duration-200"
                        >
                            <div className="flex items-start justify-between mb-3">
                                <div>
                                    <h3 className="text-lg font-semibold text-app-text-light">{col.name}</h3>
                                    <p className="text-sm text-app-text">{col.promptCount} prompts</p>
                                </div>
                                <div className="flex items-center gap-1">
                                    <button
                                        onClick={() => {
                                            setEditingCollection(col)
                                            setNewName(col.name)
                                            setNewDescription(col.description)
                                        }}
                                        className="p-2 text-app-text hover:text-app-text-light hover:bg-app-input rounded-lg transition-colors"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                        </svg>
                                    </button>
                                    <button
                                        onClick={() => handleDelete(col.id!)}
                                        className="p-2 text-app-text hover:text-red-400 hover:bg-app-input rounded-lg transition-colors"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                            <p className="text-sm text-app-text mb-4 line-clamp-2">{col.description || 'No description'}</p>
                            <button
                                onClick={() => openPromptsModal(col)}
                                className="inline-flex items-center gap-1 text-brand-orange hover:text-brand-orange-light font-medium text-sm"
                            >
                                View Prompts
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </button>
                        </div>
                    ))}
                </div>
            )}

            {/* New/Edit Collection Modal */}
            {(showNewModal || editingCollection) && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-app-card rounded-xl border border-app-border/30 p-6 w-full max-w-md">
                        <h2 className="text-lg font-semibold text-app-text-light mb-4">
                            {editingCollection ? 'Edit Collection' : 'New Collection'}
                        </h2>
                        <input
                            type="text"
                            placeholder="Collection name"
                            value={newName}
                            onChange={(e) => setNewName(e.target.value)}
                            className="w-full px-4 py-2.5 bg-app-input text-app-text-light placeholder-app-text rounded-lg border border-app-border/50 focus:border-brand-orange focus:outline-none mb-3"
                        />
                        <textarea
                            placeholder="Description (optional)"
                            value={newDescription}
                            onChange={(e) => setNewDescription(e.target.value)}
                            className="w-full px-4 py-2.5 bg-app-input text-app-text-light placeholder-app-text rounded-lg border border-app-border/50 focus:border-brand-orange focus:outline-none resize-none h-24 mb-4"
                        />
                        <div className="flex justify-end gap-3">
                            <button
                                onClick={() => {
                                    setShowNewModal(false)
                                    setEditingCollection(null)
                                    setNewName('')
                                    setNewDescription('')
                                }}
                                className="px-4 py-2 text-app-text hover:text-app-text-light"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={editingCollection ? handleUpdate : handleCreate}
                                className="px-4 py-2 bg-brand-orange hover:bg-brand-orange-light text-white rounded-lg"
                            >
                                {editingCollection ? 'Save' : 'Create'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Prompts Modal */}
            {showPromptsModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-app-card rounded-xl border border-app-border/30 p-6 w-full max-w-2xl max-h-[80vh] overflow-hidden flex flex-col">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-semibold text-app-text-light">{showPromptsModal.name}</h2>
                            <button
                                onClick={() => setShowPromptsModal(null)}
                                className="p-2 text-app-text hover:text-app-text-light"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        {/* Add new prompt */}
                        <div className="flex gap-2 mb-4">
                            <input
                                type="text"
                                placeholder="Add a new prompt..."
                                value={newPrompt}
                                onChange={(e) => setNewPrompt(e.target.value)}
                                className="flex-1 px-4 py-2.5 bg-app-input text-app-text-light placeholder-app-text rounded-lg border border-app-border/50 focus:border-brand-orange focus:outline-none"
                            />
                            <button
                                onClick={handleAddPrompt}
                                className="px-4 py-2 bg-brand-orange hover:bg-brand-orange-light text-white rounded-lg"
                            >
                                Add
                            </button>
                        </div>

                        {/* Prompts list */}
                        <div className="flex-1 overflow-auto">
                            {prompts.length === 0 ? (
                                <p className="text-app-text text-center py-8">No prompts in this collection yet.</p>
                            ) : (
                                <div className="space-y-2">
                                    {prompts.map((prompt) => (
                                        <div
                                            key={prompt.id}
                                            className="bg-app-input rounded-lg p-3 flex items-start justify-between gap-3"
                                        >
                                            <p className="text-sm text-app-text-light flex-1">{prompt.content}</p>
                                            <div className="flex items-center gap-1 shrink-0">
                                                <button
                                                    onClick={() => loadPromptToEditor(prompt.content)}
                                                    className="px-2 py-1 text-xs text-brand-orange hover:bg-brand-orange/10 rounded"
                                                >
                                                    Use
                                                </button>
                                                <button
                                                    onClick={() => handleDeletePrompt(prompt.id!)}
                                                    className="p-1 text-app-text hover:text-red-400"
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                                                    </svg>
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
