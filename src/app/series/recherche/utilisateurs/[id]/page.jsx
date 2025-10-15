import { redirect, notFound } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getUtilisateurByIdDB } from "@/app/_data/listeUtilisateursRepo";
import Favoris from "@/app/_components/Favoris";

// (Optionnel) SEO dynamique
export async function generateMetadata({ params }) {
  const { id } = await params;
  return {
    title: `Utilisateur | ${id}`,
    description: `Profil de l'utilisateur ${id}`,
  };
}

const initials = (name = "", email = "") => {
  const src = (name?.trim() || email?.split("@")[0] || "?")
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
  return src || "?";
};

const PageUtilisateur = async ({ params }) => {
  // Auth guard
  try {
    await getSession();
  } catch {
    redirect("/auth/signin");
  }

  const { id } = await params;
  const u = await getUtilisateurByIdDB({ id });
  if (!u) notFound();

  const ini = initials(u.name, u.email);

  return (
    <>
      <main
        style={{
          maxWidth: 900,
          margin: "24px auto",
          padding: 16,
          background: "linear-gradient(180deg, #15171c, #0e0f12)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: 14,
          boxShadow: "0 8px 24px rgba(0,0,0,0.35)",
        }}
      >
        <header
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            marginBottom: 16,
          }}
        >
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: "50%",
              background:
                "linear-gradient(180deg, var(--accent, #8b5cf6), var(--accent-2, #22d3ee))",
              color: "var(--text, #e7eaf0)",
              fontWeight: 800,
              display: "grid",
              placeItems: "center",
              border: "1px solid rgba(255,255,255,0.12)",
              overflow: "hidden",
            }}
          >
            {u.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={u.image}
                alt={u.name ?? "Avatar"}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            ) : (
              <span>{ini}</span>
            )}
          </div>

          <div>
            <h1
              style={{
                margin: 0,
                fontSize: "1.6rem",
                fontWeight: 800,
                background:
                  "linear-gradient(90deg, var(--accent, #8b5cf6), var(--accent-2, #22d3ee))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                textShadow: "0 2px 8px rgba(0,0,0,0.45)",
              }}
            >
              {u.name || "(Sans nom)"}
            </h1>
            {u.email && (
              <div
                style={{
                  color: "var(--muted, #aeb6c2)",
                  marginTop: 4,
                  fontSize: ".95rem",
                }}
              >
                {u.email}
              </div>
            )}
          </div>
        </header>

        {/* Infos supplémentaires si dispo */}
        <section
          style={{
            display: "grid",
            gap: 8,
            paddingTop: 8,
            borderTop: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          {u.createdAt && (
            <div style={{ color: "var(--muted, #aeb6c2)" }}>
              <strong style={{ color: "var(--text, #e7eaf0)" }}>
                Compte créé :{" "}
              </strong>
              {new Date(u.createdAt).toLocaleString()}
            </div>
          )}
          {/* Ajoute ici d’autres champs si tu en as (bio, rôle, etc.) */}
        </section>
      </main>
      <Favoris currentUser={false} userId={id} title="Ses Favoris" />
      <Favoris currentUser />
    </>
  );
};

export default PageUtilisateur;
