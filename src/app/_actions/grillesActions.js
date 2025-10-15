"use server";

import { revalidatePath } from "next/cache";
import { getSeriesAPI, getPopulairesAPI } from "../_data/grillesRepo";
// import { saveCellToDb, deleteCellFromDb } from "../_data/cellsRepo";

// export const saveCellAction = async (formData) => {
//   const gridId = Number(formData.get("gridId"));
//   const x = Number(formData.get("x"));
//   const y = Number(formData.get("y"));
//   const color = String(formData.get("color") || "");

//   await saveCellToDb({ gridId, x, y, color });
//   revalidatePath("/");
// };

// export const deleteCellAction = async (formData) => {
//   const gridId = Number(formData.get("gridId"));
//   const x = Number(formData.get("x"));
//   const y = Number(formData.get("y"));

//   await deleteCellFromDb({ gridId, x, y });
//   revalidatePath("/");
// };

export const getSeriesAction = async (recherche, search, url) => {
  const isSearch = Boolean(recherche);

  if (!isSearch) {
    const populaires = await getPopulairesAPI();
    return Array.isArray(populaires) ? populaires : [];
  }

  const series = await getSeriesAPI(search, url);
  return Array.isArray(series) ? series : [];
};
