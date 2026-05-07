export const generateSlug = (text: string): string =>
  text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

export const uniqueSlug = (base: string): string =>
  `${generateSlug(base)}-${Date.now().toString(36)}`;
