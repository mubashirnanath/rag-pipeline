import { QdrantClient } from "@qdrant/js-client-rest";
import * as dotenv from "dotenv";
dotenv.config();
import {randomUUID} from "node:crypto"

const qdrant = new QdrantClient({
    url: process.env.QDRANT_HOST,
    apiKey: process.env.QDRANT_API_KEY,
});

const { exists } = await qdrant.collectionExists("people");

if (!exists) {
    await qdrant.createCollection("people", {
        vectors: { size: 1024, distance: "Cosine" },
    });
}

export async function storeEmbeddings(filepath, chunks, embeddings) {
    const points = chunks.map((chunk, index) => ({
        id: randomUUID(),
        vector: embeddings[index],
        payload: { text: chunk, filePath: filepath, paragraphIndex: index+1 },
    }));

    await qdrant.upsert("people", { points });
}