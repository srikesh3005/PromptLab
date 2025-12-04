// OpenRouter API Service
// Unified API for accessing multiple LLM models (Free tier)

const OPENROUTER_API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY
const OPENROUTER_BASE_URL = import.meta.env.VITE_OPENROUTER_BASE_URL || 'https://openrouter.ai/api/v1'

// Free models available on OpenRouter
export const MODELS = {
    'nova-2-lite': { id: 'amazon/nova-2-lite-v1:free', name: 'Amazon Nova 2 Lite' },
    'trinity-mini': { id: 'arcee-ai/trinity-mini:free', name: 'Arcee Trinity Mini' },
    'chimera': { id: 'tngtech/tng-r1t-chimera:free', name: 'TNG Chimera' },
    'olmo-3': { id: 'allenai/olmo-3-32b-think:free', name: 'AllenAI OLMo 3 32B' },
    'kat-coder': { id: 'kwaipilot/kat-coder-pro:free', name: 'Kat Coder Pro' },
    'nemotron-vl': { id: 'nvidia/nemotron-nano-12b-v2-vl:free', name: 'Nvidia Nemotron 12B VL' },
    'tongyi': { id: 'alibaba/tongyi-deepresearch-30b-a3b:free', name: 'Alibaba Tongyi 30B' },
    'longcat': { id: 'meituan/longcat-flash-chat:free', name: 'Meituan Longcat Flash' },
    'nemotron-9b': { id: 'nvidia/nemotron-nano-9b-v2:free', name: 'Nvidia Nemotron 9B' },
    'gpt-oss': { id: 'openai/gpt-oss-20b:free', name: 'OpenAI GPT OSS 20B' },
    'glm-4.5': { id: 'z-ai/glm-4.5-air:free', name: 'GLM 4.5 Air' },
    'qwen3-coder': { id: 'qwen/qwen3-coder:free', name: 'Qwen3 Coder' },
    'kimi-k2': { id: 'moonshotai/kimi-k2:free', name: 'Moonshot Kimi K2' },
    'dolphin-mistral': { id: 'cognitivecomputations/dolphin-mistral-24b-venice-edition:free', name: 'Dolphin Mistral 24B' },
} as const

export type ModelKey = keyof typeof MODELS

// Get model list for dropdown
export const MODEL_OPTIONS = Object.entries(MODELS).map(([key, value]) => ({
    key: key as ModelKey,
    id: value.id,
    name: value.name,
}))

export interface LLMResponse {
    model: string
    output: string
    tokens: number
    latency_ms: number
    cost_estimate: number
}

/**
 * Call a single model via OpenRouter
 */
export async function callModel(modelKey: ModelKey, prompt: string): Promise<LLMResponse> {
    const startTime = Date.now()
    const model = MODELS[modelKey]

    const response = await fetch(`${OPENROUTER_BASE_URL}/chat/completions`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
            'HTTP-Referer': 'https://promptlab.app',
            'X-Title': 'PromptLab',
        },
        body: JSON.stringify({
            model: model.id,
            messages: [{ role: 'user', content: prompt }],
            max_tokens: 1024,
        }),
    })

    const latency_ms = Date.now() - startTime

    if (!response.ok) {
        const error = await response.text()
        throw new Error(`OpenRouter API error: ${error}`)
    }

    const data = await response.json()

    const tokens = data.usage?.total_tokens || 0
    // Free models have zero cost
    const cost_estimate = 0

    return {
        model: model.name,
        output: data.choices?.[0]?.message?.content || 'No response',
        tokens,
        latency_ms,
        cost_estimate,
    }
}

/**
 * Call multiple models in parallel
 */
export async function callMultipleModels(modelKeys: ModelKey[], prompt: string): Promise<LLMResponse[]> {
    const promises = modelKeys.map((key) => callModel(key, prompt))
    const results = await Promise.allSettled(promises)

    return results.map((result, index) => {
        if (result.status === 'fulfilled') {
            return result.value
        } else {
            return {
                model: MODELS[modelKeys[index]].name,
                output: `Error: ${result.reason?.message || 'Unknown error'}`,
                tokens: 0,
                latency_ms: 0,
                cost_estimate: 0,
            }
        }
    })
}
