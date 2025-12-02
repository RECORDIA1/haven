import { GoogleGenAI } from "@google/genai";

// Initialize the client with the API key from the environment
// The API key is guaranteed to be available in process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Optimizes a user's bio using Google Gemini.
 * It rewrites the text to be minimalist, professional, and inviting,
 * keeping it under 40 words, in the requested language.
 */
export const optimizeBio = async (currentBio: string, language: 'en' | 'fr'): Promise<string> => {
  if (!currentBio || !currentBio.trim()) return currentBio;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Rewrite this bio in ${language === 'en' ? 'English' : 'French'}: "${currentBio}"`,
      config: {
        systemInstruction: `You are an expert profile consultant for "Haven", a high-end roommate finder app.
Your task is to rewrite user bios to be minimalist, professional, yet warm and inviting.

Constraints:
1. Keep it strictly under 40 words.
2. Do not add quotation marks or conversational filler (e.g., "Here is the bio").
3. Maintain the original facts but significantly improve the style.
4. Output ONLY the rewritten text.`,
        temperature: 0.7, // Creativity balance
      },
    });

    const polishedText = response.text;
    return polishedText ? polishedText.trim() : currentBio;
  } catch (error) {
    console.error("Error optimizing bio:", error);
    // In case of error (e.g. quota, network), return the original bio so the user doesn't lose text.
    return currentBio;
  }
};