import {VoyageAIClient} from "voyageai";
import "dotenv/config";

const voyage = new VoyageAIClient({
  apiKey: process.env.VOYAGE_API_KEY,
});

export async function createEmbeddings(chunks) {
const embeddings = await voyage.embed({
  input: chunks,
  model: "voyage-4",
  inputType: "document",
});

return embeddings.data.map((item) => item.embedding);

}

