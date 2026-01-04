
import { GoogleGenAI, Type } from "@google/genai";
import { PredictionData } from "./types";

const API_KEY = process.env.API_KEY || "";

export const getCryptoPrediction = async (
  cryptoName: string,
  sources: string[]
): Promise<PredictionData> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const prompt = `Perform a simulated real-time sentiment analysis for ${cryptoName} based on these social media sources: ${sources.join(", ")}. 
  Evaluate recent trends, general market noise, and community sentiment.
  Provide a structured dashboard-ready prediction. Avoid specific financial advice; keep it educational.
  Include an analysis of specific emotions: Fear, Greed, Optimism, and Panic.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          crypto: { type: Type.STRING },
          overallSentiment: { type: Type.NUMBER, description: "0-100 scale" },
          platforms: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                positive: { type: Type.NUMBER },
                neutral: { type: Type.NUMBER },
                negative: { type: Type.NUMBER },
              },
              required: ["name", "positive", "neutral", "negative"]
            }
          },
          prediction: {
            type: Type.OBJECT,
            properties: {
              direction: { type: Type.STRING, enum: ["UP", "DOWN", "SIDEWAYS"] },
              change: { type: Type.STRING },
              confidence: { type: Type.NUMBER },
            },
            required: ["direction", "change", "confidence"]
          },
          reasonsUp: { type: Type.ARRAY, items: { type: Type.STRING } },
          reasonsDown: { type: Type.ARRAY, items: { type: Type.STRING } },
          summary: { type: Type.STRING },
          emotions: {
            type: Type.OBJECT,
            properties: {
              fear: { type: Type.NUMBER },
              greed: { type: Type.NUMBER },
              optimism: { type: Type.NUMBER },
              panic: { type: Type.NUMBER },
            },
            required: ["fear", "greed", "optimism", "panic"]
          },
          timestamp: { type: Type.STRING }
        },
        required: ["crypto", "overallSentiment", "platforms", "prediction", "reasonsUp", "reasonsDown", "summary", "emotions", "timestamp"]
      },
    },
  });

  try {
    const data = JSON.parse(response.text);
    return data as PredictionData;
  } catch (error) {
    console.error("Failed to parse Gemini response", error);
    throw new Error("Invalid response format from AI");
  }
};
