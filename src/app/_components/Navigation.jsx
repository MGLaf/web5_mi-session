import React from "react";
import BoutonDeconnexion from "./BoutonDeconnexion";
import "./Navigation.css";
import { getSession } from "@/lib/auth";

const Navigation = async () => {
  let session = null;
  try {
    session = await getSession();
  } catch {
    // ignore
  }
  const user = session?.user ?? null;
  if (!user?.id) return [];
  const getInitiales = (u) => {
    if (!u) return "?";
    if (u.name) {
      return u.name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .substring(0, 2)
        .toUpperCase();
    }
  };

  const initiales = getInitiales(user);

  return (
    <div className="conteneurNav">
      <nav className="nav">
        <div className="navA">
          <a className="aNav" href={process.env.API_ROOT_URL}>
            Accueil
          </a>
          <a
            className="aNav"
            href={process.env.API_ROOT_URL + "/series/populaires/"}
          >
            Populaires
          </a>
          <a
            className="aNav"
            href={process.env.API_ROOT_URL + "/series/recherche/"}
          >
            Recherche
          </a>
        </div>

        <div className="navRight">
          <div className="avatar">
            <a href={process.env.API_ROOT_URL}>{initiales}</a>
          </div>
          <BoutonDeconnexion />
        </div>
      </nav>
    </div>
  );
};

export default Navigation;
