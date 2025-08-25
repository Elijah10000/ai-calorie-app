import OpenAI from 'openai';

const MOCK_MODE = !process.env.GROQ_API_KEY;

console.log('Environment Debug:');
console.log('GROQ_API_KEY exists:', !!process.env.GROQ_API_KEY);
console.log('GROQ_API_KEY value:', process.env.GROQ_API_KEY ? 'SET (hidden)' : 'NOT SET');
console.log('MOCK_MODE:', MOCK_MODE);

const openai = MOCK_MODE
  ? null
  : new OpenAI({
      apiKey: process.env.GROQ_API_KEY,
      baseURL: process.env.GROQ_BASE_URL || 'https://api.groq.com/openai/v1',
    });

type Breakdown = { ingredient: string; calories: number };
type Payload = { meal: string; totalCalories: number; breakdown: Breakdown[] };

function mockResponse(input: string): Payload {
  const tokens = input.split(/[,+&\s]+/).map(s => s.trim()).filter(Boolean);
  
  const breakdown = tokens.map(ingredient => ({
    ingredient: ingredient.charAt(0).toUpperCase() + ingredient.slice(1),
    calories: Math.floor(Math.random() * 200) + 50 + (ingredient.length * 10)
  }));
  
  const totalCalories = breakdown.reduce((sum, item) => sum + item.calories, 0);
  
  return { meal: input, totalCalories, breakdown };
}

export async function estimateCalories(input: string): Promise<Payload> {
  if (MOCK_MODE) {
    console.log("⚠️ Running in MOCK MODE");
    return mockResponse(input);
  }

  const prompt = `Estimate the calorie content for: "${input}".
Return ONLY strict JSON like:
{"meal":"...","totalCalories":123,"breakdown":[{"ingredient":"...","calories":45}]}`;

  try {
    const resp = await openai!.chat.completions.create({
      model: 'llama3-8b-8192',
      temperature: 0.2,
      messages: [
        { role: 'system', content: 'Return only valid JSON, no prose.' },
        { role: 'user', content: prompt }
      ]
    });

    const text = resp.choices?.[0]?.message?.content ?? '';
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) throw new Error('AI did not return JSON.');
    return JSON.parse(match[0]) as Payload;
  } catch (error: any) {
    return mockResponse(input);
  }
}