import { buildContext } from "./buildContext.js";
import { createEmbeddings } from "./createEmbeddings.js";
import { generateResponse } from "./generateResponse.js";
import { retrieveBM25 } from "./retrieveBM25.js";
import { retrieveChunks } from "./retrieveChunks.js";
import { rrf } from "./rrf.js";

const query = "who studied at Bryanston High School?";

const [embedding] = await createEmbeddings([query]);

const vectorChunks = await retrieveChunks(embedding); // Dense Retrieval (vector similarity search) - retrieveChunks.js

//Keyword Search - retrieveBM25.js
const bm25Chunks = await retrieveBM25(query); // sparse retrieval (BM25) - keyword search - retrieveBM25.js

const relevantChunks = rrf([vectorChunks, bm25Chunks], 3);

const context = buildContext(relevantChunks);

const response = await generateResponse(query, context);

console.log("Response:\n", response);