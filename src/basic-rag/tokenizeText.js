const STOPWORDS = new Set([
  'a', 'an', 'the', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 
  'of', 'with', 'by', 'is', 'are', 'was', 'were', 'be', 'been', 'this', 'that'
]);

export function tokenizeText(text, { removeStopwords = true } = {}) {
  if (!text) return [];

  // 1. Normalize accents (e.g., "café" -> "cafe") and lowercase
  const normalized = text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

  // 2. Match Unicode letters and numbers (keeps alphanumeric words intact)
  const tokens = normalized.match(/[\p{L}\p{N}]+/gu) || [];

  // 3. Filter stopwords (optional, as BM25 IDF naturally downweights common words)
  if (!removeStopwords) return tokens;
  return tokens.filter(token => !STOPWORDS.has(token) && token.length > 1);
}

// Example:
// tokenizeText("The café's Qdrant vector-DB takes 1024 dimensions!");
// -> ['cafe', 'qdrant', 'vector', 'db', 'takes', '1024', 'dimensions']
