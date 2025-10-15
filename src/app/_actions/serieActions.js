"use server";

import { revalidatePath } from "next/cache";
import { getSerieAPI } from "../_data/serieRepo";

export const getSerieAction = async (slug) => {
  if (!slug) return null;
  return getSerieAPI(slug);
};