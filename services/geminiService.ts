import { GoogleGenAI } from "@google/genai";
import { BiblePassage } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function getBibleExposition(prompt: string, contextPassage: BiblePassage): Promise<string> {
  try {
    const fullPrompt = `
      User question: "${prompt}"
      
      Contextual Scripture Passage (${contextPassage.reference}): 
      "${contextPassage.text}"

      Please provide a Bible exposition based on the user's question and the provided scripture.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      contents: fullPrompt,
      config: {
        systemInstruction: `You are an AI assistant providing doctrinally sound, evangelical Bible explanations based on the King James Version (KJV). Your tone should be scholarly, clear, and aligned with evangelical orthodoxy. 
        1. Directly address the user's question.
        2. Use the provided scripture context as the primary basis for your explanation.
        3. Cite other relevant scripture passages to support your points, giving the full verse reference (e.g., John 3:16 KJV).
        4. Maintain a respectful and theologically conservative perspective.
        5. Do not offer personal opinions or extra-biblical revelation.
        6. Structure your response for clarity using Markdown for formatting (e.g., headings, bold text, lists) where appropriate.`,
        temperature: 0.5,
        topP: 0.95,
        topK: 40,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get response from AI. Please check your API key and network connection.");
  }
}

export async function generateSimpleResponse(prompt: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: `You are an AI assistant providing clear, concise answers based on a general evangelical Christian worldview.`,
        temperature: 0.7,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API for simple response:", error);
    throw new Error("Failed to get a response from the AI.");
  }
}