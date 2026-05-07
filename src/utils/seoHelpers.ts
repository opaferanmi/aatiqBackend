export const buildCanonicalUrl = (baseUrl: string, path: string): string =>
  `${baseUrl.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;

export const truncate = (text: string, max: number): string =>
  text.length > max ? text.substring(0, max - 3) + "..." : text;

export const generateMetaDescription = (text: string, max = 160): string =>
  truncate(text.replace(/\s+/g, " ").trim(), max);
