import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import Grille from "@/app/_components/Grille";
import Favoris from "@/app/_components/Favoris";

const PagePopulaires = async () => {
  try { await getSession(); } catch { redirect("/auth/signin"); }

  return (
    <>
    <h2>Populaires</h2>
    <div>
      <Grille recherche={false} search="" url="/api/series/trending/" />
    </div>
    <Favoris currentUser/>
    </>
  );
};

export default PagePopulaires;
