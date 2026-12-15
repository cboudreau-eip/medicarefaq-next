"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { rankResults, type SearchEntry } from "./search-ranking";

// Share a single request across header variants, even during fast typing.
let pending: Promise<SearchEntry[]> | undefined;

function getIndex() {
  pending ??= fetch("/search/index.json")
    .then(async response => {
      if (!response.ok) throw new Error("Search index unavailable");
      const data = await response.json();
      if (!Array.isArray(data)) throw new Error("Invalid search index");
      return data as SearchEntry[];
    })
    .catch(error => {
      pending = undefined; // Allow a retry on the next focus.
      throw error;
    });
  return pending;
}

export function useSearchSuggestions(query: string, limit: number) {
  const [index, setIndex] = useState<SearchEntry[] | null>(null);
  const [failed, setFailed] = useState(false);
  const active = query.trim().length >= 2;
  const load = useCallback(() => {
    if (index) return;
    setFailed(false);
    getIndex().then(setIndex, () => setFailed(true));
  }, [index]);

  // Autofill can set a query without focusing the field first.
  useEffect(() => {
    if (active) load();
  }, [active, load]);

  const results = useMemo(
    () => active && index ? rankResults(index, query).slice(0, limit) : [],
    [active, index, query, limit]
  );
  const status = index ? null : failed
    ? "Suggestions unavailable. Press Enter to search."
    : "Loading suggestions…";
  return { results, status, load };
}
