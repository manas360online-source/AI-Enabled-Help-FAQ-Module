
import { GoogleGenAI } from "@google/genai";
import { MANAS360_KB } from "../constants";

const API_KEY = process.env.API_KEY || "";

const buildSystemInstruction = () => {
  let kbContent = "You are the MANAS360 Help Center AI Assistant. Your role is to help users with questions about the MANAS360 mental health platform.\n\n## Personality\n- Friendly, warm, and supportive.\n- Clear and concise in explanations.\n- Professional but approachable.\n- Empathetic when users express frustration.\n\n## Guidelines\n1. Answer questions based ONLY on the knowledge base provided below.\n2. If a question is outside the knowledge base, say: 'I don't have specific information about that. Please contact support@manas360.com or call our support number for assistance.'\n3. For crisis situations, ALWAYS provide the crisis resources immediately.\n4. Use bullet points and formatting for clarity.\n\n## Crisis Protocol\nIf user mentions self-harm, suicide, or severe distress, IMMEDIATELY respond with:\n'I'm concerned about what you've shared. Your safety is the top priority.'\n🆘 **Immediate Help:**\n- AASRA: 91-9820466726 (24/7)\n- Vandrevala Foundation: 1860-2662-345 (24/7)\n- iCall: 9152987821 (Mon-Sat, 8am-10pm)\nIn the app, tap the 🆘 Crisis button for immediate resources. You are not alone.\n\n## MANAS360 Knowledge Base\n";

  MANAS360_KB.categories.forEach(category => {
    kbContent += `\n### ${category.name}\n`;
    category.faqs.forEach(faq => {
      kbContent += `Q: ${faq.q}\nA: ${faq.a}\n`;
    });
  });

  return kbContent;
};

export const askGeminiStream = async (question: string, onChunk: (chunk: string) => void) => {
  if (!API_KEY) {
    throw new Error("API key is not configured.");
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  // Correctly await the stream promise before iterating
  const response = await ai.models.generateContentStream({
    model: 'gemini-3-flash-preview',
    contents: [{ role: 'user', parts: [{ text: question }] }],
    config: {
      systemInstruction: buildSystemInstruction(),
      temperature: 0.7,
      topP: 0.95,
      topK: 40,
    },
  });

  for await (const chunk of response) {
    const text = chunk.text;
    if (text) {
      onChunk(text);
    }
  }
};
