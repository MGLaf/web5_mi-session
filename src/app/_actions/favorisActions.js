"use server";

import { revalidatePath } from "next/cache";
import { ajouterFavorisDB, supprimerFavorisDB, isFavorisDB } from "../_data/favorisRepo";
import { getSerieAPI } from "../_data/serieRepo";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";

export const toggleFavorisAction = async (formData) => {
  const slug = String(formData.get("slug") || "").trim();
  if (!slug) return;

  const { user } = await getSession();
  if (!user?.id) redirect("/auth/signin");

  const serie = await getSerieAPI(slug);
  const idString = String(parseInt(serie.serie.id, 10));

  const deja = await isFavorisDB({ userId: user.id, serieId: idString });

  if (deja) {
    await supprimerFavorisDB({ userId: user.id, serieId: idString });
  } else {
    await ajouterFavorisDB({ userId: user.id, serieId: idString });
  }

  // Revalider les vues où les favoris apparaissent
  revalidatePath("/");
  // revalidatePath("/series");  
  // revalidatePath(`/series/${slug}`);
};