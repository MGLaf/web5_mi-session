"use server";

import { getUtilisateursDB } from "../_data/listeUtilisateursRepo";
import { getSession } from "@/lib/auth";

export const getUtilisateursAction = async (search = "") => {
  // (facultatif) s'assurer que l'utilisateur est connecté
  try { await getSession(); } catch { return []; }

  const q = String(search || "").trim();
  const users = await getUtilisateursDB({ q });
  return Array.isArray(users) ? users : [];
};
