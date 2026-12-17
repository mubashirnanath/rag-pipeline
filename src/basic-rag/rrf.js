export function rrf(resultLists, k = 3) {
  const c = 60;
  const fused = new Map();

  for (const results of resultLists) {
    let rank = 0;
    for (const { payload } of results) {
      const key = `${payload.filePath}-${payload.paragraphIndex}`;

      rank = rank + 1;

      if (!fused.has(key)) fused.set(key, { payload, score: 0 });
      fused.get(key).score += 1 / (c + rank);
    }
  }
  return Array.from(fused.values()).sort((a, b) => b.score - a.score).slice(0, k);
}
