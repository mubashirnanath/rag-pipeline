import { GoogleGenAI } from "@google/genai";
import "dotenv/config";

const ai = new GoogleGenAI(process.env.GEMINI_API_KEY);

export async function generateResponse(useQuery, context) {
  const promptWithContext = `Context:\n${context}\n\nUser Query:\n${useQuery}`;

  const interaction = await ai.interactions.create({
    model: "gemini-2.5-flash",
    system_instruction:
      "You are a helpful assistant that provides accurate and concise answers based on the provided context. If the answer is not present in the context, respond with 'I don't know.'",
    input: promptWithContext,
  });

  return interaction.output_text;
}
