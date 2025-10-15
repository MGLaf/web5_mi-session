import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getSerieAction } from "@/app/_actions/serieActions";
import Trailer from "@/app/_components/Trailer";
import Favoris from "@/app/_components/Favoris";

const PageUneSerie = async ({ params }) => {
  try {
    const { user } = await getSession();
  } catch (err) {
    redirect("/auth/signin");
  }
  const { slug } = await params;
  const data = await getSerieAction(slug);
  const serie = data.serie;
  console.log(serie);

  return (
    <>
      <div
        style={{
          maxWidth: "900px",
          margin: "auto",
          padding: "2rem",
          color: "#f2f2f2",
          backgroundColor: "#111",
          borderRadius: "8px",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <h2
          style={{
            fontSize: "2.2rem",
            marginBottom: "0.5rem",
            fontWeight: "bold",
            color: "#ffcc00",
          }}
        >
          {serie.title}
        </h2>

        <p
          style={{
            fontSize: "1.1rem",
            marginBottom: "1rem",
            lineHeight: "1.5",
          }}
        >
          {serie.overview}
        </p>

        <p
          style={{
            fontStyle: "italic",
            opacity: "0.8",
            marginBottom: "2rem",
          }}
        >
          {serie.status}
        </p>

        <div
          style={{
            marginTop: "2rem",
            border: "2px solid #333",
            borderRadius: "6px",
            overflow: "hidden",
          }}
        >
          <Trailer url={serie.trailer} />
        </div>
      </div>
      <Favoris currentUser/>
    </>
  );
};

export default PageUneSerie;
