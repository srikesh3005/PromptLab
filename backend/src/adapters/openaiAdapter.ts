export async function runPromptWithOpenAI(prompt: string) {
    // TODO: Implement OpenAI API call
    // import OpenAI from 'openai';
    // const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    // const completion = await openai.chat.completions.create({ ... });

    throw new Error('NotImplementedError: OpenAI adapter not yet implemented');

    // return {
    //   text: completion.choices[0].message.content,
    //   tokens: completion.usage.total_tokens,
    //   costEstimate: calculateCost(completion.usage)
    // };
}
