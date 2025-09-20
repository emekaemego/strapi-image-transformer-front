export const STRAPI_URL = "http://localhost:1337";

export async function fetchAPI(path: string) {
  const res = await fetch(`${STRAPI_URL}/api${path}?populate=*`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch Strapi API");
  return res.json();
}
