import { loadDocument } from "./loadDocument.js";
import { chunkDocument } from "./chunkDocument.js";
import { createEmbeddings } from "./createEmbeddings.js";
import { storeEmbeddings } from "./storeEmbeddings.js";

await indexDocument("./src/docs/sam.txt");
await indexDocument("./src/docs/musk.txt");
await indexDocument("./src/docs/dario.txt");


async function indexDocument(filePath) {
  const data = await loadDocument(filePath);
  const chunks = chunkDocument(data);
  const embeddings = await createEmbeddings(chunks);
  await storeEmbeddings(filePath, chunks, embeddings);
}
