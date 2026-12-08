import { QdrantClient } from "@qdrant/js-client-rest";
import * as dotenv from "dotenv";
dotenv.config();

const client = new QdrantClient({
  url: process.env.QDRANT_HOST,
  apiKey: process.env.QDRANT_API_KEY,
});

export async function retrieveChunks(embedding) {
  const results = await client.query("people", {
    query: embedding,
    with_payload: true,
    limit: 5, // top 2 relevant results
    score_threshold: 0.5,
  });

  return results.points;
}
