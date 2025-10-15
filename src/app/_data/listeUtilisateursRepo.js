import "server-only";
import { db } from "@/db";
import { user } from "@/db/schemas/auth-schema"; 
import { or, like, eq, sql } from "drizzle-orm";

export const getUtilisateursDB = async ({ q = "" }) => {
  // Normalise la recherche en lowercase
  const needle = `%${q.toLowerCase()}%`;

  // WHERE lower(name) LIKE ? OR lower(email) LIKE ?
  const rows = await db
    .select({
      id: user.id,
      name: user.name,
      email: user.email,
      image: user.image, // si tu l’as
    })
    .from(user)
    .where(
      q
        ? or(
            like(sql`lower(${user.name})`, needle),
            like(sql`lower(${user.email})`, needle)
          )
        : sql`1=1`
    )
    .limit(50);

  // Mappe vers un shape simple pour l’UI
  return rows.map((u) => ({
    id: u.id,
    name: u.name ?? "(Sans nom)",
    email: u.email ?? "",
    image: u.image ?? null,
  }));
};

export const getUtilisateurByIdDB = async ({ id }) => {
  if (!id) return null;

  const rows = await db
    .select({
      id: user.id,
      name: user.name,
      email: user.email,
      image: user.image,        // si présent dans ton schéma
      createdAt: user.createdAt // si présent dans ton schéma
    })
    .from(user)
    .where(eq(user.id, id))
    .limit(1);

  return rows[0] ?? null;
};