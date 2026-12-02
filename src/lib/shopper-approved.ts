export interface ShopperApprovedData {
  status: "live" | "unavailable";
  totalReviews: number | null;
  averageRating: number | null;
  stars: Record<1 | 2 | 3 | 4 | 5, number> | null;
}
export const SHOPPER_APPROVED_UNAVAILABLE: ShopperApprovedData = {
  status: "unavailable", totalReviews: null, averageRating: null, stars: null,
};
export function shopperApprovedUrl(siteId: string, token: string): URL | null {
  const site = siteId.trim();
  const credential = token.trim();
  if (!/^\d+$/.test(site) || !credential) return null;
  const url = new URL(`https://api.shopperapproved.com/aggregates/reviews/${site}`);
  url.searchParams.set("token", credential);
  url.searchParams.set("xml", "false");
  return url;
}
function number(value: unknown): number | null {
  if (typeof value !== "number" && typeof value !== "string") return null;
  if (typeof value === "string" && !value.trim()) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}
export function parseShopperApproved(data: unknown): ShopperApprovedData | null {
  if (!data || typeof data !== "object") return null;
  const raw = data as Record<string, unknown>;
  const total = number(raw.total_reviews);
  const rating = number(raw.average_rating);
  if (total === null || !Number.isSafeInteger(total) || total < 0 || rating === null || rating < 0 || rating > 5) return null;
  const values = [1, 2, 3, 4, 5].map(star => number(raw[`${star}_star`]));
  const validStars = values.every(n => n !== null && Number.isSafeInteger(n) && n >= 0);
  return { status: "live", totalReviews: total, averageRating: rating,
    stars: validStars ? Object.fromEntries(values.map((n, i) => [i + 1, n])) as ShopperApprovedData["stars"] : null };
}
