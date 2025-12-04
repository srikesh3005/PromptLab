import {
    collection,
    addDoc,
    query,
    where,
    orderBy,
    getDocs,
    doc,
    getDoc,
    Timestamp,
    limit,
} from 'firebase/firestore'
import { db } from './firebase'
import { Run, RunResult, COLLECTIONS } from '../types/firestore'

// ============================================
// Run Service - Firestore Operations
// ============================================

export interface CreateRunInput {
    userId: string
    prompt: string
    results: RunResult[]
}

/**
 * Create a new run document in Firestore
 */
export async function createRun(input: CreateRunInput): Promise<string> {
    const costTotal = input.results.reduce((sum, r) => sum + r.cost_estimate, 0)

    const runData: Omit<Run, 'id'> = {
        userId: input.userId,
        prompt: input.prompt,
        results: input.results,
        cost_estimate_total: costTotal,
        createdAt: Timestamp.now(),
    }

    const docRef = await addDoc(collection(db, COLLECTIONS.RUNS), runData)
    return docRef.id
}

/**
 * Get all runs for a specific user
 */
export async function getUserRuns(userId: string, maxResults = 50): Promise<(Run & { id: string })[]> {
    const runsRef = collection(db, COLLECTIONS.RUNS)
    const q = query(
        runsRef,
        where('userId', '==', userId),
        orderBy('createdAt', 'desc'),
        limit(maxResults)
    )

    const snapshot = await getDocs(q)
    return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
    })) as (Run & { id: string })[]
}

/**
 * Get a single run by ID
 */
export async function getRunById(runId: string): Promise<(Run & { id: string }) | null> {
    const docRef = doc(db, COLLECTIONS.RUNS, runId)
    const snapshot = await getDoc(docRef)

    if (!snapshot.exists()) {
        return null
    }

    return {
        id: snapshot.id,
        ...snapshot.data(),
    } as Run & { id: string }
}
