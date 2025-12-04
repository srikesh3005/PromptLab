const fs = require('fs');
const path = require('path');

// Stubbed experiment runner
// Usage: node run_experiment.sample.js

async function runExperiment() {
    const inputs = JSON.parse(fs.readFileSync(path.join(__dirname, 'inputs.sample.json'), 'utf8'));
    const results = [];

    console.log('Starting experiment with', inputs.length, 'prompts...');

    for (const prompt of inputs) {
        console.log(`Running prompt: "${prompt.substring(0, 30)}..."`);

        // In a real script, we would fetch from the running backend:
        // const response = await fetch('http://localhost:3000/api/run', {
        //   method: 'POST',
        //   headers: { 'Content-Type': 'application/json' },
        //   body: JSON.stringify({ prompt, models: ['openai', 'claude'] })
        // });
        // const data = await response.json();

        // Stubbed result
        results.push({
            prompt,
            openai_output: 'Stubbed OpenAI output',
            claude_output: 'Stubbed Claude output',
            timestamp: new Date().toISOString()
        });
    }

    const csvContent = 'Prompt,OpenAI Output,Claude Output,Timestamp\n' +
        results.map(r => `"${r.prompt}","${r.openai_output}","${r.claude_output}","${r.timestamp}"`).join('\n');

    fs.writeFileSync(path.join(__dirname, 'results.csv'), csvContent);
    console.log('Experiment complete. Results saved to results.csv');
}

runExperiment().catch(console.error);
