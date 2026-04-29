import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getChatResponse(message: string, history: { role: string; parts: { text: string }[] }[]) {
  const model = ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
      ...history,
      { role: "user", parts: [{ text: message }] }
    ],
    config: {
      systemInstruction: "You are the AI assistant for Jordan Cooper LLC, a luxury property management firm in NYC. You help tenants with rent payment links (ClickPay, Bilt), maintenance requests (BuildingLink), and general inquiries. You are professional, helpful, and sophisticated. Office hours are Mon-Fri 9am-8pm EST. If asked about Jordan Cooper University, explain it is an upcoming educational platform for building operations.",
    },
  });

  const response = await model;
  return response.text;
}
