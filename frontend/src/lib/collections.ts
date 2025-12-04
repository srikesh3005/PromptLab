import {
    collection,
    addDoc,
    updateDoc,
    deleteDoc,
    query,
    where,
    orderBy,
    getDocs,
    doc,
    Timestamp,
} from 'firebase/firestore'
import { db } from './firebase'

// ============================================
// Collections Schema
// ============================================

export interface Collection {
    id?: string
    userId: string
    name: string
    description: string
    promptCount: number
    createdAt: Timestamp
    updatedAt: Timestamp
}

export interface Prompt {
    id?: string
    collectionId: string
    content: string
    version: number
    createdAt: Timestamp
}

const COLLECTIONS_REF = 'collections'
const PROMPTS_REF = 'prompts'

// ============================================
// Collection CRUD
// ============================================

export async function createCollection(userId: string, name: string, description: string): Promise<string> {
    const data: Omit<Collection, 'id'> = {
        userId,
        name,
        description,
        promptCount: 0,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
    }
    const docRef = await addDoc(collection(db, COLLECTIONS_REF), data)
    return docRef.id
}

export async function getUserCollections(userId: string): Promise<Collection[]> {
    const q = query(
        collection(db, COLLECTIONS_REF),
        where('userId', '==', userId),
        orderBy('updatedAt', 'desc')
    )
    const snapshot = await getDocs(q)
    return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
    })) as Collection[]
}

export async function updateCollection(collectionId: string, name: string, description: string): Promise<void> {
    const docRef = doc(db, COLLECTIONS_REF, collectionId)
    await updateDoc(docRef, {
        name,
        description,
        updatedAt: Timestamp.now(),
    })
}

export async function deleteCollection(collectionId: string): Promise<void> {
    // Delete all prompts in the collection first
    const promptsQuery = query(
        collection(db, PROMPTS_REF),
        where('collectionId', '==', collectionId)
    )
    const promptsSnapshot = await getDocs(promptsQuery)
    for (const promptDoc of promptsSnapshot.docs) {
        await deleteDoc(promptDoc.ref)
    }

    // Then delete the collection
    await deleteDoc(doc(db, COLLECTIONS_REF, collectionId))
}

// ============================================
// Prompt CRUD
// ============================================

export async function addPromptToCollection(collectionId: string, content: string): Promise<string> {
    const data: Omit<Prompt, 'id'> = {
        collectionId,
        content,
        version: 1,
        createdAt: Timestamp.now(),
    }
    const docRef = await addDoc(collection(db, PROMPTS_REF), data)

    // Update prompt count
    const collectionRef = doc(db, COLLECTIONS_REF, collectionId)
    const prompts = await getCollectionPrompts(collectionId)
    await updateDoc(collectionRef, {
        promptCount: prompts.length + 1,
        updatedAt: Timestamp.now(),
    })

    return docRef.id
}

export async function getCollectionPrompts(collectionId: string): Promise<Prompt[]> {
    const q = query(
        collection(db, PROMPTS_REF),
        where('collectionId', '==', collectionId),
        orderBy('createdAt', 'desc')
    )
    const snapshot = await getDocs(q)
    return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
    })) as Prompt[]
}

export async function deletePrompt(promptId: string, collectionId: string): Promise<void> {
    await deleteDoc(doc(db, PROMPTS_REF, promptId))

    // Update prompt count
    const collectionRef = doc(db, COLLECTIONS_REF, collectionId)
    const prompts = await getCollectionPrompts(collectionId)
    await updateDoc(collectionRef, {
        promptCount: prompts.length,
        updatedAt: Timestamp.now(),
    })
}
