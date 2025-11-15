import { GoogleGenAI } from "@google/genai";

// Fix: Per coding guidelines, assume API_KEY is always available from environment variables and remove the check.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export const generateCreativeReply = async (comment: string): Promise<string> => {
  try {
    // Fix: Refactored to use systemInstruction for better prompt structure, as per Gemini API best practices.
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `The visitor said: "${comment}".`,
      config: {
        systemInstruction: `You are a creative professional replying to comments on your online portfolio. Your replies should be short, friendly, and appreciative. Keep them brief, positive, and under 30 words.`,
      },
    });
    return response.text.trim();
  } catch (error) {
    console.error("Error generating content with Gemini:", error);
    // Provide a graceful fallback response
    return "Thank you for your kind words! I truly appreciate it.";
  }
};
