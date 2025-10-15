import React from "react";
import { getSeriesAction } from "../_actions/grillesActions";
import Serie from "./Serie";
import { getSession } from "@/lib/auth";
import { getFavorisIdsDB } from "../_data/favorisRepo";

const Grille = async ({ recherche, search, url }) => {
  const series = await getSeriesAction(recherche, search, url);

  let favorisIds = [];
  let session = null;
  try {
    session = await getSession();
  } catch {
    // ignore
  }
  const user = session?.user ?? null;
  if (!user?.id) return [];
  if (user?.id) {
    favorisIds = await getFavorisIdsDB({ userId: user.id });
  }
  const favorisSet = new Set(favorisIds);

  return (
    <div className="Grille">
      {series.map((s) => (
        <div key={s.id + s.slug} className="uneSerie">
          <Serie
            titre={s.title}
            src={s.poster}
            slug={s.slug}
            isFavoris={favorisSet.has(String(s.id))}
          />
        </div>
      ))}
    </div>
  );
};

export default Grille;
