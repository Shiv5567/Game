
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getRacingTip = async (score: number): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `The player just lost a car racing game with a score of ${score}. 
                 Give them a short, punchy, 1-sentence "pro tip" or trash talk in a futuristic racer persona. Keep it under 15 words.`,
      config: {
        thinkingConfig: { thinkingBudget: 0 }
      }
    });
    return response.text || "Eyes on the road, rookie.";
  } catch (error) {
    console.error("Gemini failed:", error);
    return "Don't blink next time.";
  }
};
