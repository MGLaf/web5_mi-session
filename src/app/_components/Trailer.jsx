"use client";

function toEmbedSrc(url) {
  if (!url) return null;

  if (url.includes("youtube.com") && !url.includes("www.")) {
    url = url.replace("https://youtube.com", "https://www.youtube.com");
  }

  let id = null;
  const m1 = url.match(/[?&]v=([^&]+)/);
  const m2 = url.match(/youtu\.be\/([^?]+)/);
  const m3 = url.match(/embed\/([^?]+)/);
  if (m1) id = m1[1];
  else if (m2) id = m2[1];
  else if (m3) id = m3[1];

  return id ? `https://www.youtube.com/embed/${id}` : null;
}

export default function Trailer({ url }) {
  const src = toEmbedSrc(url);
  if (!src) return null;

  return (
    <div style={{ aspectRatio: "16/9", width: "100%", maxWidth: 960 }}>
      <iframe
        src={src}
        title="YouTube trailer"
        width="100%"
        height="100%"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>
  );
}
