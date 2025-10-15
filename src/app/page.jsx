import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import Favoris from "./_components/Favoris";

export const metadata = {
  title: "Web 5",
  description: "Gabarit de départ - Web 5",
};

const HomePage = async () => {
  try {
    const { user } = await getSession();
  } catch (err) {
    redirect("/auth/signin");
  }
  const { user } = await getSession();

  return (
    <>
      <main className="flex flex-col items-center justify-center gap-2 py-5">
        <h1
          style={{
            fontSize: "2rem",
            fontWeight: "700",
            background: "linear-gradient(90deg, #8b5cf6, #22d3ee)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textShadow: "0 2px 8px rgba(0,0,0,0.45)",
          }}
        >
          Bienvenue {user.name}
        </h1>
        {/* POUR ALLER CHERCHER LES SÉRIES DANS LA PLAYLIST DE L'UTILISATEUR :
         http://localhost:3000/api/series/favorites?id[]=188205&id[]=185699&id[]=1409 */}
      </main>
      <Favoris currentUser/> 
    </>
  );
};
export default HomePage;
