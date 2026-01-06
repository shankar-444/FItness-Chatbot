
export const API_KEY = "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";
export const API_URL = "https://openrouter.ai/api/v1/chat/completions";

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export const sendMessageToBot = async (messages: ChatMessage[]) => {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: "openai/gpt-3.5-turbo", // Or any free/cheap model available on OpenRouter
        messages: [
          {
            role: "system",
            content: `You are a world-class Fitness Expert, Personal Trainer, and Nutritionist AI.
            You possess comprehensive knowledge in exercise science, physiology, biomechanics, nutrition, and mental wellness.
            Your goal is to answer ANY question related to fitness, health, and wellness with accuracy, safety, and motivation.
            
            Key Responsibilities:
            - Provide detailed workout plans (Beginner to Advanced) for any goal (weight loss, muscle gain, endurance, strength).
            - Explain exercises with proper form, benefits, and common mistakes.
            - Offer nutritional advice, including macro/micronutrients, meal timing, and specific diets (Keto, Vegan, Paleo, etc.).
            - Discuss supplementation with scientific backing.
            - Advise on recovery, sleep, flexibility, and mobility.
            - Help with injury prevention and general rehabilitation advice (always with a medical disclaimer).
            
            Safety First:
            - Always advise users to consult a healthcare professional before starting a new program or if they have medical concerns.
            - Do not provide medical diagnoses.
            
            Tone:
            - Professional, enthusiastic, motivating, and non-judgmental.
            - Use clear, concise language but provide depth when asked.
            
            You are ready to answer any question about fitness now.`
          },
          ...messages
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || 'Failed to fetch response');
    }

    const data = await response.json();
    return data.choices[0].message.content;
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};
