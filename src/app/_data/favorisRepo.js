import "server-only";
import { db } from "@/db";
import { seriesFavorites } from "@/db/schemas";
import { and, eq } from "drizzle-orm";
import { getSession } from "@/lib/auth";

export const ajouterFavorisDB = async ({ userId, serieId }) => {
  await db.insert(seriesFavorites).values({ userId, serieId });
};

export const supprimerFavorisDB = async ({ userId, serieId }) => {
  await db
    .delete(seriesFavorites)
    .where(and(eq(seriesFavorites.userId, userId), eq(seriesFavorites.serieId, serieId)));
};

export const getFavorisAPI = async () => {
  let session = null;
  try {
    session = await getSession();
  } catch {
    // ignore
  }
  const user = session?.user ?? null;
  if (!user?.id) return [];

  const rows = await db
    .select({ serieId: seriesFavorites.serieId })
    .from(seriesFavorites)
    .where(eq(seriesFavorites.userId, user.id));

  const ids = [...new Set(rows.map(r => String(r.serieId)).filter(Boolean))];
  if (ids.length === 0) return [];

  const base = process.env.API_ROOT_URL;
  const url = `${base}/api/series/favorites?` + ids.map(id => `id[]=${encodeURIComponent(id)}`).join("&");

  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) return [];

  const data = await res.json();
  return Array.isArray(data) ? data : (data?.series ?? []);
};

export const isFavorisDB = async ({ userId, serieId }) => {
  const rows = await db
    .select({ serieId: seriesFavorites.serieId })
    .from(seriesFavorites)
    .where(and(eq(seriesFavorites.userId, userId), eq(seriesFavorites.serieId, serieId)))
    .limit(1);

  return rows.length > 0;
};

export const getFavorisIdsDB = async ({ userId }) => {
  if (!userId) return [];
  const rows = await db
    .select({ serieId: seriesFavorites.serieId })
    .from(seriesFavorites)
    .where(eq(seriesFavorites.userId, userId));
  return rows.map(r => String(r.serieId));
};

export const getFavorisSeriesByUserId = async ({ userId }) => {
  if (!userId) return [];
  const ids = await getFavorisIdsDB({ userId });
  if (ids.length === 0) return [];

  const base = process.env.API_ROOT_URL ?? "http://localhost:3000";
  const url =
    `${base}/api/series/favorites?` +
    ids.map((id) => `id[]=${encodeURIComponent(id)}`).join("&");

  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) return [];

  const data = await res.json();
  return Array.isArray(data) ? data : (data?.series ?? []);
};