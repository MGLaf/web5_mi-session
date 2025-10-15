"use client";

import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

const BoutonDeconnexion = () => {
  const router = useRouter();

  const handleLogout = async () => {
    await authClient.signOut();
    router.push("/auth/signin");
  };

  return (
    <button
      onClick={handleLogout}
      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
    >
      Déconnexion
    </button>
  );
};

export default BoutonDeconnexion;