import React from "react";
import Serie from "./Serie";
import { getSession } from "@/lib/auth";
import { getFavorisIdsDB, getFavorisSeriesByUserId } from "../_data/favorisRepo";

const Favoris = async ({ currentUser = true, userId = null, title = null }) => {
  // 1) Récupère le user connecté (pour savoir qui est l'auteur du toggle + badge isFavori)
  let sessionUser = null;
  try {
    const s = await getSession();
    sessionUser = s?.user ?? null;
  } catch {
    // pas connecté
  }

  // 2) Détermine quel user cible on affiche
  const targetUserId = currentUser ? sessionUser?.id : userId;
  if (!targetUserId) {
    // Rien à afficher (pas de session pour currentUser, ou pas d'userId fourni)
    return null;
  }

  // 3) Récupère les séries favorites du user cible
  const favoris = await getFavorisSeriesByUserId({ userId: targetUserId });

  // 4) Calcule l'état "déjà en favoris" pour le user connecté (pour le libellé du bouton)
  const sessionFavIds = sessionUser?.id
    ? await getFavorisIdsDB({ userId: sessionUser.id })
    : [];
  const sessionFavSet = new Set(sessionFavIds.map(String));

  const heading =
    title ??
    (currentUser
      ? "Mes Favoris"
      : (sessionUser?.id === userId ? "Mes Favoris" : "Ses Favoris"));

  return (
    <>
      <h2>{heading}</h2>
      <div className="Grille">
        {favoris.map((s) => (
          <div key={s.id + s.slug} className="uneSerie">
            <Serie
              titre={s.title}
              src={s.poster}
              slug={s.slug}
              // important: isFavori indique si *le user connecté* a déjà cette série
              isFavoris={sessionFavSet.has(String(s.id))}
            />
          </div>
        ))}
        {favoris.length === 0 && (
          <div style={{ opacity: 0.7, padding: "12px 8px" }}>
            Aucun favori pour le moment.
          </div>
        )}
      </div>
    </>
  );
};

export default Favoris;
