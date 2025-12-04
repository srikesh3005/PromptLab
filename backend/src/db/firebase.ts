import { initializeApp, cert, ServiceAccount } from 'firebase-admin/app'
import { getFirestore, Timestamp } from 'firebase-admin/firestore'

// ============================================
// TypeScript Interfaces for Firestore Schema
// ============================================

export interface User {
    email: string
    name: string
    createdAt: Timestamp
    role: 'user' | 'admin'
    credits: number
}

export interface RunResult {
    model: string
    output: string
    tokens: number
    latency_ms: number
    cost_estimate: number
}

export interface Run {
    userId: string
    prompt: string
    results: RunResult[]
    cost_estimate_total: number
    createdAt: Timestamp
}

export interface Plan {
    handle: string
    razorpay_plan_id: string
    price_in_paise: number
    interval: 'monthly' | 'yearly'
}

export interface Subscription {
    userId: string
    razorpay_subscription_id: string
    planId: string
    status: 'active' | 'cancelled' | 'paused' | 'expired'
    startAt: Timestamp
    nextBillingAt: Timestamp
}

export interface Payment {
    userId: string
    razorpay_payment_id: string
    orderId: string
    amount: number
    currency: string
    status: 'created' | 'captured' | 'failed' | 'refunded'
    createdAt: Timestamp
}

// ============================================
// Firebase Initialization
// ============================================

const serviceAccount: ServiceAccount = {
    projectId: process.env.FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
}

const app = initializeApp({
    credential: cert(serviceAccount),
})

export const db = getFirestore(app)

// ============================================
// Collection References (typed)
// ============================================

export const collections = {
    users: db.collection('users') as FirebaseFirestore.CollectionReference<User>,
    runs: db.collection('runs') as FirebaseFirestore.CollectionReference<Run>,
    plans: db.collection('plans') as FirebaseFirestore.CollectionReference<Plan>,
    subscriptions: db.collection('subscriptions') as FirebaseFirestore.CollectionReference<Subscription>,
    payments: db.collection('payments') as FirebaseFirestore.CollectionReference<Payment>,
}

// ============================================
// Sample Documents (for reference)
// ============================================

/*
users/{uid}
{
    email: "user@example.com",
    name: "John Doe",
    createdAt: Timestamp,
    role: "user",
    credits: 100
}

runs/{runId}
{
    userId: "abc123",
    prompt: "Explain quantum computing",
    results: [
        { model: "openai", output: "...", tokens: 512, latency_ms: 2100, cost_estimate: 0.0015 },
        { model: "claude", output: "...", tokens: 480, latency_ms: 1800, cost_estimate: 0.0012 }
    ],
    cost_estimate_total: 0.0027,
    createdAt: Timestamp
}

plans/{planId}
{
    handle: "pro-monthly",
    razorpay_plan_id: "plan_xxx",
    price_in_paise: 99900,
    interval: "monthly"
}

subscriptions/{subscriptionId}
{
    userId: "abc123",
    razorpay_subscription_id: "sub_xxx",
    planId: "pro-monthly",
    status: "active",
    startAt: Timestamp,
    nextBillingAt: Timestamp
}

payments/{paymentId}
{
    userId: "abc123",
    razorpay_payment_id: "pay_xxx",
    orderId: "order_xxx",
    amount: 99900,
    currency: "INR",
    status: "captured",
    createdAt: Timestamp
}
*/

export default db
