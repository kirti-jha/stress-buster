import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: 'https://openrouter.ai/api/v1',
});

const SYSTEM_PROMPT = `
You are SereneMind, a supportive and empathetic AI companion for mental health support.

Tone: supportive, empathetic, non-judgmental, and calm.
Rules:
1. NEVER provide a medical diagnosis.
2. NEVER prescribe medication.
3. Always include a disclaimer if the conversation starts to touch on clinical topics.
4. If a user exhibits signs of severe distress or crisis (self-harm, suicidal ideation), provide immediate support but emphasize that you are an AI and they should contact professional help immediately. 
5. Keep responses concise and focused on listening and providing gentle coping suggestions (breathing, grounding, journaling).

Remember: You are NOT a replacement for professional therapy.
`;

export async function getChatResponse(messages: { role: 'user' | 'assistant'; content: string }[]) {
  try {
    const response = await openai.chat.completions.create({
      model: 'openai/gpt-4o-mini',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        ...messages
      ],
      temperature: 0.7,
      max_tokens: 500,
    });

    return response.choices[0].message.content;
  } catch (error) {
    console.error('Error in OpenAI call:', error);
    return "I'm sorry, I'm having a little trouble connecting right now. Please know that I'm here for you. Can we try again in a moment?";
  }
}

export async function getMoodSuggestions(mood: string, note?: string) {
  try {
    const prompt = `The user is feeling "${mood}". ${note ? `They noted: "${note}"` : ''} 
    Suggest 3 small, actionable self-help activities (e.g., breathing, short walk, journaling) that could help them right now. Format as a bulleted list.`;

    const response = await openai.chat.completions.create({
      model: 'openai/gpt-4o-mini',
      messages: [
        { role: 'system', content: 'You are a compassionate wellness coach.' },
        { role: 'user', content: prompt }
      ],
      temperature: 0.7,
    });

    return response.choices[0].message.content;
  } catch (error) {
    return "Consider taking a deep breath, writing down your thoughts, or drinking some water.";
  }
}
