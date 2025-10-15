// app/_components/ListeUtilisateurs.jsx
import React from "react";
import Link from "next/link";
import { getUtilisateursAction } from "../_actions/listeUtilisateursActions";
import "./ListeUtilisateurs.css"

const initials = (name = "", email = "") => {
  const src = name?.trim() || email?.split("@")[0] || "?";
  return src
    .split(/\s+/)
    .slice(0, 2)
    .map(w => w[0])
    .join("")
    .toUpperCase() || "?";
};

const ListeUtilisateurs = async ({ search = "" }) => {
  const users = await getUtilisateursAction(search);

  return (
    <div className="ListeUtilisateurs">
      {users.length === 0 && (
        <div className="usersEmpty">Aucun utilisateur trouvé.</div>
      )}

      {users.map((u) => (
        <Link
          key={u.id}
          className="unUtilisateur"
          href={`/series/recherche/utilisateurs/${u.id}/`}
        >
          <div className="avatarUser">
            {u.image ? (
              <img src={u.image} alt={u.name} />
            ) : (
              <span>{initials(u.name, u.email)}</span>
            )}
          </div>
          <div className="userInfos">
            <div className="userName">{u.name}</div>
            {u.email && <div className="userEmail">{u.email}</div>}
          </div>
        </Link>
      ))}
    </div>
  );
};

export default ListeUtilisateurs;
