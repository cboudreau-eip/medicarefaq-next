"use client";

import { useState, useEffect } from "react";

import { SHOPPER_APPROVED_UNAVAILABLE as FALLBACK, type ShopperApprovedData } from "@/lib/shopper-approved";

// Module-level cache so multiple components share the same fetch
let cachedData: ShopperApprovedData | null = null;
let fetchPromise: Promise<ShopperApprovedData> | null = null;

function fetchShopperApproved(): Promise<ShopperApprovedData> {
  if (fetchPromise) return fetchPromise;

  fetchPromise = fetch("/api/shopper-approved")
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then((data: ShopperApprovedData) => {
      cachedData = data;
      return data;
    })
    .catch(() => {
      // On error, use fallback but don't cache it so we retry next time
      fetchPromise = null;
      return FALLBACK;
    });

  return fetchPromise;
}

/**
 * Hook that returns live Shopper Approved aggregate data.
 * Keeps the review link available without inventing counts on failure.
 */
export function useShopperApproved(): ShopperApprovedData {
  const [data, setData] = useState<ShopperApprovedData>(cachedData ?? FALLBACK);

  useEffect(() => {
    if (cachedData) {
      setData(cachedData);
      return;
    }

    fetchShopperApproved().then(setData);
  }, []);

  return data;
}
