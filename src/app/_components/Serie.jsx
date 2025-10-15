import React from "react";
import Link from "next/link";
import { toggleFavorisAction } from "../_actions/favorisActions";

const Serie = async ({ titre, src, slug, isFavoris = false }) => {
  
  return (
    <div style={{ display: "grid", gap: 8 }}>
      <Link href={`/series/${slug}`}>
        <h3>{titre}</h3>
        <img src={src} alt={`Image de ${titre}`} />
      </Link>

      <form action={toggleFavorisAction}>
        <input type="hidden" name="slug" value={slug} />
        <button className="boutonAjouter" type="submit">
          {isFavoris ? "Supprimer des favoris" : "Ajouter aux favoris"}
        </button>
      </form>

    </div>
  );
};

export default Serie;
