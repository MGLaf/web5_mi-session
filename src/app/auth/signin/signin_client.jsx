"use client";
import AuthForm from "@/app/_components/AuthForm";
import { authClient } from "@/lib/auth-client";

const SigninClient = () => {
  const formAction = async (formData) => {
    const email = formData.get("email");
    const password = formData.get("password");

    const result = await authClient.signIn.email({
      email,
      password,
      callbackURL: "/",
    });
  };

  return (
    <AuthForm
      titre={"Connexion"}
      ctaTitre={"Se connecter"}
      montrerNom={false}
      formAction={formAction}
    >
      <p className="text-center text-sm text-gray-600">
        Vous n'avez pas de compte ?{" "}
        <a href="/auth/signup" className="text-blue-600 hover:underline">
          Inscrivez-vous
        </a>
      </p>
    </AuthForm>
  );
};
export default SigninClient;
