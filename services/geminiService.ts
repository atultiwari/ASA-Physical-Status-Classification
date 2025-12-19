
import { GoogleGenAI, Type } from "@google/genai";
import { ASAResult } from "../types";
import { SYSTEM_INSTRUCTION } from "../constants";

export const analyzePatientHistory = async (text: string, apiKey: string): Promise<ASAResult> => {
  const ai = new GoogleGenAI({ apiKey });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze the following patient clinical notes and determine the ASA class. 
      Notes: ${text}`,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            asaClass: {
              type: Type.STRING,
              description: "The ASA class assigned (e.g. I, II, III, IV, V, VI, or with E suffix).",
            },
            identifiedComorbidities: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of identified medical conditions.",
            },
            justification: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Bullet points explaining the rationale.",
            },
            systemicImpact: {
              type: Type.STRING,
              description: "Brief summary of systemic impact.",
            }
          },
          required: ["asaClass", "identifiedComorbidities", "justification", "systemicImpact"],
        },
      },
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("Empty response from AI engine.");
    }

    return JSON.parse(resultText) as ASAResult;
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    if (error.message?.includes("API_KEY_INVALID")) {
      throw new Error("Invalid API key. Please check your settings.");
    }
    throw new Error(error.message || "Failed to analyze clinical data.");
  }
};
