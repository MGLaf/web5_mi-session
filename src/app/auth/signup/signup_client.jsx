"use client";
import AuthForm from "@/app/_components/AuthForm";
import { authClient } from "@/lib/auth-client";

const SignupClient = () => {
  const formAction = async (formData) => {
    const name = formData.get("name");
    const email = formData.get("email");
    const password = formData.get("password");

    const result = await authClient.signUp.email({
      email,
      name,
      password,
      callbackURL: "/",
    });
    window.location.replace("/");
  };

  return (
    <AuthForm
      formAction={formAction}
      titre={"Inscription"}
      ctaTitre={"S'inscrire"}
      montrerNom={true}
    >
      <p className="text-center text-sm text-gray-600">
        Vous avez déjà un compte ?{" "}
        <a href="/auth/signin" className="text-blue-600 hover:underline">
          Connectez-vous
        </a>
      </p>
    </AuthForm>
  );
};
export default SignupClient;
