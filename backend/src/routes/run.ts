import { Router } from 'express';
import { runPromptWithOpenAI } from '../adapters/openaiAdapter';
import { runPromptWithClaude } from '../adapters/claudeAdapter';
import { runPromptWithGemini } from '../adapters/geminiAdapter';

const router = Router();

router.post('/', async (req, res) => {
    const { prompt, models } = req.body;

    // Stubbed normalized array response
    // In a real implementation, we would call the adapters here based on 'models' array
    // e.g. await Promise.all(models.map(m => adapters[m](prompt)))

    const results = [
        { model: 'openai', output: 'This is a stubbed response from OpenAI.', tokens: 150, latency_ms: 450, cost_estimate: 0.002 },
        { model: 'claude', output: 'This is a stubbed response from Claude.', tokens: 145, latency_ms: 520, cost_estimate: 0.003 },
        { model: 'gemini', output: 'This is a stubbed response from Gemini.', tokens: 160, latency_ms: 380, cost_estimate: 0.001 },
    ];

    // Filter based on requested models if needed, or just return all stubs for now
    const filteredResults = results.filter(r => models.includes(r.model));

    res.json(filteredResults.length > 0 ? filteredResults : results);
});

export default router;
