export function getSafeRedirectPath(value: unknown, fallback = "/") {
  const path = Array.isArray(value) ? value[0] : value;

  if (typeof path !== "string") {
    return fallback;
  }

  if (!path.startsWith("/") || path.startsWith("//")) {
    return fallback;
  }

  return path;
}
