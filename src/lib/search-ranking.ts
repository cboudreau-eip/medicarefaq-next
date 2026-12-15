export interface SearchResult {
  id: string;
  title: string;
  description: string;
  category: string;
  categoryColor: string;
  type: "blog" | "coverage" | "guide" | "page";
  typeLabel: string;
  href: string;
  readTime?: string;
  author?: string;
  date?: string;
  /** Relevance score (higher = better match) */
  score: number;
}

export type SearchEntry = Omit<SearchResult, "score">;

/* ─── Search function ─── */
export function rankResults(searchIndex: readonly SearchEntry[], query: string): SearchResult[] {
  if (!query.trim()) return [];

  const terms = query
    .toLowerCase()
    .split(/\s+/)
    .filter((t) => t.length > 1);

  if (terms.length === 0) return [];

  const results: SearchResult[] = [];

  for (const item of searchIndex) {
    let score = 0;
    const titleLower = item.title.toLowerCase();
    const descLower = item.description.toLowerCase();
    const catLower = item.category.toLowerCase();
    const fullQuery = query.toLowerCase().trim();

    for (const term of terms) {
      // Title matches (highest weight)
      if (titleLower === fullQuery) {
        score += 100;
      } else if (titleLower.startsWith(term)) {
        score += 25;
      } else if (titleLower.includes(term)) {
        score += 15;
      }

      // Description matches
      if (descLower.includes(term)) {
        score += 8;
      }

      // Category matches
      if (catLower.includes(term)) {
        score += 5;
      }

      // Type label matches
      if (item.typeLabel.toLowerCase().includes(term)) {
        score += 3;
      }
    }

    // Bonus for matching all terms
    const allTermsMatch = terms.every(
      (t) => titleLower.includes(t) || descLower.includes(t) || catLower.includes(t)
    );
    if (allTermsMatch) {
      score += 10;
    }

    if (score > 0) {
      results.push({ ...item, score });
    }
  }

  // Sort by score descending, then by type priority (guides > coverage > blog > page)
  const typePriority: Record<string, number> = {
    guide: 4,
    coverage: 3,
    blog: 2,
    page: 1,
  };

  results.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return (typePriority[b.type] || 0) - (typePriority[a.type] || 0);
  });

  return results;
}

/** Get content type counts for a query */
export function getTypeCounts(results: SearchResult[]) {
  const counts: Record<string, number> = {
    all: results.length,
    blog: 0,
    coverage: 0,
    guide: 0,
    page: 0,
  };
  for (const r of results) {
    counts[r.type] = (counts[r.type] || 0) + 1;
  }
  return counts;
}
