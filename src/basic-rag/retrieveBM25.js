import { chunkDocument } from "./chunkDocument.js";
import { DOCUMENT_PATHS } from "./config.js";
import { loadDocument } from "./loadDocument.js";
import { tokenizeText } from "./tokenizeText.js";

export async function retrieveBM25(query) {
  // Load Documents
  // Chunks
  // Tokenization
  const chunks = [];

  for (const filePath of DOCUMENT_PATHS) {
    const data = await loadDocument(filePath);
    const paragraphs = chunkDocument(data);

    for (const [index, text] of paragraphs.entries()) {
      chunks.push({
        payload: {
          text,
          filePath,
          paragraphIndex: index,
        },
        tokens: tokenizeText(text),
      });
    }
  }

  // For each query term - Query = "Refund recorded courses"

  const queryTerms = tokenizeText(query);
  const N = chunks.length;

  const termWeights = queryTerms.map((term) => {
    const df = chunks.filter((chunk) => chunk.tokens.includes(term)).length;
    const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5)); // formula for IDF in BM25
    return { term, idf };
  });

  // For each chunk - Length normalization + BM25 score calculation

  const k1 = 1.5; // BM25 parameter
  const b = 0.75; // BM25 parameter
  const avgdl = chunks.reduce((sum, c) => sum + c.tokens.length, 0) / N;
  const scoredChunks = chunks.map(({ payload, tokens }) => {
    let score = 0;
    // BM25 scoring formula
    for (const { term, idf } of termWeights) {
      const tf = tokens.filter((t) => t === term).length;
      const dl = tokens.length;
      const lengthNorm = 1 - b + b * (dl / avgdl);
      score += (idf * (tf * (k1 + 1))) / (tf + k1 * lengthNorm);
    }
    return { payload, score };
  });

  return scoredChunks
    .filter((chunk) => chunk.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);
}

retrieveBM25("Bryanston High School");
