import "server-only";
import { db } from "@/db";

export const getSerieAPI = async (slug) => {
  const res = await fetch(`http://localhost:3000/api/series/${slug}`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`API /series/${slug} a échoué`);
  return res.json();
};