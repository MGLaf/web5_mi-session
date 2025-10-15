// app/_components/BarreRechercheDynamique.jsx
"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function BarreRechercheDynamique({
  defaultValue = "",
  defaultType = "series",
  inputStyle = {},
}) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const [q, setQ] = useState(defaultValue);
  const [t, setT] = useState(defaultType);

  // Met à jour l'URL à chaque changement (simple et immédiat)
  useEffect(() => {
    const query = new URLSearchParams(params.toString());
    q ? query.set("q", q) : query.delete("q");
    t ? query.set("t", t) : query.delete("t");
    router.replace(`${pathname}?${query.toString()}`);
  }, [q, t]); // eslint-disable-line

  return (
    <div style={{ display: "grid", gap: 8, marginBottom: 16 }}>
      <input
        className="champRecherche"
        type="text"
        placeholder={t === "series" ? "Rechercher une série" : "Rechercher un utilisateur"}
        value={q}
        onChange={(e) => setQ(e.target.value)}
        style={{
          padding: "10px 12px",
          borderRadius: 10,
          border: "1px solid #ddd",
          ...inputStyle, // ← ta couleur "purple" arrive d’en haut
        }}
      />

      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <input
            type="radio"
            name="t"
            value="series"
            checked={t === "series"}
            onChange={() => setT("series")}
          />
          Séries
        </label>
        <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <input
            type="radio"
            name="t"
            value="users"
            checked={t === "users"}
            onChange={() => setT("users")}
          />
          Utilisateurs
        </label>
      </div>
    </div>
  );
}
