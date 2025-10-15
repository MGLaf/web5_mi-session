import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import Grille from "@/app/_components/Grille";
import BarreRechercheDynamique from "@/app/_components/BarreRechercheDynamique";
import Favoris from "@/app/_components/Favoris";
import ListeUtilisateurs from "@/app/_components/ListeUtilisateurs";

const PageRecherche = async ({ searchParams }) => {
  try {
    await getSession();
  } catch {
    redirect("/auth/signin");
  }

  const sp = await searchParams;
  const q = typeof sp?.q === "string" ? sp.q : "";
  const t = sp?.t === "users" ? "users" : "series";
  const url = t === "series" ? "/api/series/" : "/api/users/";

  return (
    <>
      <div>
        <BarreRechercheDynamique
          defaultValue={q}
          defaultType={t}
          inputStyle={{ backgroundColor: "purple" }}
        />
        <h2>Résultats :</h2>
        {t === "series" ? (
          <Grille recherche={true} search={q} url={url} />
        ) : (
          <p style={{ padding: "2rem", opacity: 0.6 }}>
            <ListeUtilisateurs search={q} />
          </p>
        )}
      </div>
      <Favoris currentUser />
    </>
  );
};

export default PageRecherche;
