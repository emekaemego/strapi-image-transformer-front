import { STRAPI_URL } from "./api";

type StrapiLoaderOptions = {
  src: string;
  width?: number;
  height?: number;
  profile?: string;
  filters?: Record<string, string | number | boolean>;
};

function strapiLoader({
  src,
  width,
  height,
  profile,
  filters,
}: StrapiLoaderOptions) {
  const params = new URLSearchParams();

  if (width) params.set("w", width.toString());
  if (height) params.set("h", height.toString());
  if (profile) params.set("profile", profile);

  if (filters) {
    Object.entries(filters).forEach(([k, v]) => params.set(k, String(v)));
  }

  return `${STRAPI_URL}${src}?${params.toString()}`;
}

export default strapiLoader;
