import "server-only";

// Construit: http://.../api/series/search?q=evil
function buildApiUrl(root, url, search) {
  const base = (root ?? "").replace(/\/+$/, "");
  const path = (url ?? "/api/series/").replace(/\/+$/, "");
  const cleanSearch = (search ?? "")
    .replace(/^search\?q=/, "")
    .replace(/^q=/, "");

  return `${base}${path}/search?q=${encodeURIComponent(cleanSearch)}`;
}

export const getSeriesAPI = async (search, url) => {
  try {
    const fullUrl = buildApiUrl(process.env.API_ROOT_URL, url, search);
    const res = await fetch(fullUrl, { cache: "no-store" });
    if (!res.ok) return [];
    const data = await res.json();
    const series = Array.isArray(data) ? data : (data?.series ?? []);
    return Array.isArray(series) ? series : [];
  } catch {
    return [];
  }
};

export const getPopulairesAPI = async () => {
  try {
    const fullUrl = `${(process.env.API_ROOT_URL ?? "").replace(/\/+$/, "")}/api/series/trending/`;
    const res = await fetch(fullUrl, { cache: "no-store" });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : (data?.series ?? []);
  } catch {
    return [];
  }
};
