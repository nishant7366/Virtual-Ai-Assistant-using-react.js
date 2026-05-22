let apiKey = "AIzaSyB7FujsN3Deuu1u-gMkgBtfftEH29A4Lrs"

import { GoogleGenAI } from "@google/genai";

apiKey = apiKey;

async function main(prompt) {

  const ai = new GoogleGenAI({
    apiKey: apiKey,
  });

  // 👇 yaha prompt control add kiya
  const shortPrompt = `
  Answer in maximum 20 words only. Give a short, clear reply.
  Question: ${prompt}
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: shortPrompt,
  });

  return response.text;
}

export default main;