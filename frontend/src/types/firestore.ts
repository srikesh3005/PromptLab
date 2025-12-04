import { Timestamp } from 'firebase/firestore'

// ============================================
// Firestore Schema Types
// ============================================

// users/{uid}
export interface User {
    email: string
    name: string
    createdAt: Timestamp
    role: 'user' | 'admin'
    credits: number
}

// runs/{runId}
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

// plans/{planId}
export interface Plan {
    handle: string
    razorpay_plan_id: string
    price_in_paise: number
    interval: 'monthly' | 'yearly'
}

// subscriptions/{subscriptionId}
export interface Subscription {
    userId: string
    razorpay_subscription_id: string
    planId: string
    status: 'active' | 'cancelled' | 'paused' | 'expired'
    startAt: Timestamp
    nextBillingAt: Timestamp
}

// payments/{paymentId}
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
// Collection Names (constants)
// ============================================

export const COLLECTIONS = {
    USERS: 'users',
    RUNS: 'runs',
    PLANS: 'plans',
    SUBSCRIPTIONS: 'subscriptions',
    PAYMENTS: 'payments',
} as const
